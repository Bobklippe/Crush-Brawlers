import { describe, expect, it } from 'vitest';
import { GESCHOSSE, Schlag, Wurfding } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, strahlt, Taste, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN, SUPER } from '../src/regeln/werte';

const W = [FIGUREN.kai, FIGUREN.tilda], F = FIGUREN.kai.flug, nichts: Eingabe = { x: 0, y: 0, tasten: 0 };
function runde(x0 = -3000, x1 = 6000) {
  const z = neuesSpiel({ ...DACHGARTEN, flach: true }, 7, 2, { wind: false }), e: Ereignis[] = [];
  const lauf = (n: number, a: Partial<Eingabe> = {}) => { for (let i = 0; i < n; i++) e.push(...rechneSchritt(z, [{ ...nichts, ...a }, nichts], { ...DACHGARTEN, flach: true }, W)); };
  while (z.phase !== Phase.Kampf) lauf(1);
  z.kaempfer.forEach((k, i) => Object.assign(k, { x: i ? x1 : x0, y: 0, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0, blick: i ? -1 : 1, prozent: 0 }));
  e.length = 0;
  return { z, e, lauf, k: z.kaempfer[0]!, o: z.kaempfer[1]! };
}
const flieg = Taste.Springen;

describe('Beepbob', () => {
  it('fliegt mit gehaltener Sprungtaste nur so lange, wie die Energie reicht', () => {
    const r = runde(); let geflogen = 0;
    for (let i = 0; i < 400; i++) { r.lauf(1, { tasten: flieg }); geflogen += r.k.fliegt; }
    expect(geflogen).toBe(F.voll);
    expect(r.k.boden).toBeGreaterThanOrEqual(0);
    expect(r.e.filter((x) => x.art === 'flug').length).toBe(1);
  });
  it('steuert im Flug hoch und runter und lädt am Boden wieder auf', () => {
    const hoehe = (y: number) => { const r = runde(); r.lauf(30, { tasten: flieg }); const vorher = r.k.y; r.lauf(20, { tasten: flieg, y }); return r.k.y - vorher; };
    expect(hoehe(100)).toBeGreaterThan(hoehe(0)); expect(hoehe(0)).toBeGreaterThan(hoehe(-100));
    const r = runde(); r.lauf(80, { tasten: flieg }); expect(r.k.flugWeg).toBeGreaterThan(20); r.lauf(160); expect(r.k.flugWeg).toBe(0);
  });
  it('schaut im Flug immer dahin, wohin der Stick zeigt, und schießt auch dorthin', () => {
    const r = runde(0, 9000); r.lauf(40, { tasten: flieg }); expect(r.k.fliegt).toBe(1); expect(r.k.blick).toBe(1);
    r.lauf(2, { tasten: flieg, x: -100 }); expect(r.k.blick).toBe(-1); r.lauf(2, { tasten: flieg, x: 100 }); expect(r.k.blick).toBe(1);
    r.lauf(2, { tasten: flieg, x: -100 }); r.lauf(1, { tasten: flieg | Taste.Spezial }); r.lauf(16, { tasten: flieg });
    expect(r.z.geschosse.filter((g) => g.vx < 0).length).toBe(1);
  });
  it('ein Treffer beendet den Flug, und ohne Taste fällt er ganz normal', () => {
    const r = runde(); r.lauf(60, { tasten: flieg }); expect(r.k.fliegt).toBe(1); r.lauf(1); expect(r.k.fliegt).toBe(0); r.lauf(8); expect(r.k.vy).toBeLessThan(-80);
  });
  it('schießt im Schweben weiter und bleibt dabei oben', () => {
    const r = runde(-3000, 9000); r.lauf(50, { tasten: flieg }); const y = r.k.y;
    r.lauf(1, { tasten: flieg | Taste.Spezial }); r.lauf(16, { tasten: flieg });
    expect(r.e.some((x) => x.art === 'geworfen' && x.was === Wurfding.Plasma)).toBe(true);
    expect(r.k.y).toBeGreaterThan(y - 100);
  });
  it('aufgeladen trifft der Plasmaschuss härter', () => {
    const schaden = (halten: number) => { const r = runde(-3000, 1500); r.lauf(1 + halten, { tasten: Taste.Spezial }); r.lauf(80); return r.o.prozent; };
    expect(schaden(0)).toBe(5); expect(schaden(60)).toBeGreaterThan(schaden(0));
  });
  const lade = (x0: number, x1: number, vorher: (r: ReturnType<typeof runde>) => void = () => {}) => { const r = runde(x0, x1); r.k.super = SUPER.voll; vorher(r); r.lauf(1, { tasten: Taste.Schild | Taste.Spezial }); expect(r.k.angriff).toBe(Schlag.Super); return r; };
  const SUPERZEIT = FIGUREN.kai.spezial[4]!;
  it('der Plasmastrahl feuert ohne Halten geradeaus, trifft mehrmals und ist dann vorbei', () => {
    const r = lade(-6000, 6000); r.lauf(SUPERZEIT.anlauf + 15); expect(strahlt(r.k, FIGUREN.kai)).toBe(true); expect(r.o.prozent).toBeGreaterThan(0); const frueh = r.o.prozent;
    r.lauf(SUPERZEIT.aktiv); expect(r.o.prozent).toBeGreaterThan(frueh); expect(strahlt(r.k, FIGUREN.kai)).toBe(false);
    r.lauf(SUPERZEIT.ende + 4); expect(r.k.lage).toBe(Lage.Stehen); expect(r.k.super).toBeLessThan(SUPER.voll);
    expect(r.e.filter((x) => x.art === 'strahl').map((x) => x.art === 'strahl' && x.was)).toEqual(['an', 'ende']);
  });
  it('der Stick lenkt ihn nicht, und er bleibt am Fleck, auch in der Luft', () => {
    const r = lade(-2000, 9000), x = r.k.x; r.lauf(90, { x: -100, y: 100 }); expect(r.k.blick).toBe(1); expect(r.k.x).toBe(x);
    const l = lade(-2000, 9000, (q) => { q.k.y = 4000; q.k.boden = -1; q.k.lage = Lage.Luft; }); l.lauf(30); const y = l.k.y; l.lauf(60, { x: -100, tasten: Taste.Springen });
    expect(strahlt(l.k, FIGUREN.kai)).toBe(true); expect(l.k.y).toBe(y); expect(l.k.blick).toBe(1);
  });
  it('wer darüber oder dahinter ist, wird nicht getroffen', () => {
    const trifft = (x: number, y: number) => { const r = lade(0, 9000); for (let i = 0; i < 100; i++) { Object.assign(r.o, { x, y, vx: 0, vy: 0, boden: -1, lage: Lage.Luft }); r.lauf(1); } return r.o.prozent; };
    expect(trifft(5000, 800)).toBeGreaterThan(5); expect(trifft(5000, 3000)).toBe(0); expect(trifft(-3000, 800)).toBe(0);
  });
  it('der Triebwerksstampfer schickt nach beiden Seiten eine Welle, die am Rand vergeht', () => {
    const r = runde(0, 9000); r.k.y = 2600; r.k.boden = -1; r.k.lage = Lage.Luft;
    r.lauf(1, { y: -100, tasten: Taste.Spezial }); while (!r.z.geschosse.length) r.lauf(1);
    expect(r.z.geschosse.map((g) => Math.sign(g.vx)).sort()).toEqual([-1, 1]);
    r.lauf(GESCHOSSE[Wurfding.Welle]!.dauer); expect(r.z.geschosse.length).toBe(0);
  });
  it('kommt mit dem Flug über den Abgrund zurück', () => {
    const rand = DACHGARTEN.plattformen[0]!.rechts, r = runde(); Object.assign(r.k, { x: rand + 3500, y: -600, boden: -1, lage: Lage.Luft, doppelsprungFrei: 0 });
    for (let i = 0; i < 170 && r.k.boden < 0 && r.k.kante < 0; i++) r.lauf(1, { x: r.k.x > rand - 600 ? -100 : 0, y: r.k.y < 200 ? 100 : 0, tasten: r.k.x > rand - 600 ? flieg : 0 });
    expect(r.k.boden >= 0 || r.k.kante >= 0).toBe(true);
  });
  it('Energie und Düsen stehen in Kopie und Prüfsumme', () => {
    const r = runde(); r.lauf(60, { tasten: flieg }); const c = kopiere(r.z);
    expect(pruefsumme(c)).toBe(pruefsumme(r.z)); c.kaempfer[0]!.flugWeg++; expect(pruefsumme(c)).not.toBe(pruefsumme(r.z));
  });
});
