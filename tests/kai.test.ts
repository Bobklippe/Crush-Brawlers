import { describe, expect, it } from 'vitest';
import { GESCHOSSE, Schlag, Wurfding } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN, STRAHL, SUPER } from '../src/regeln/werte';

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
  const lade = (x0: number, x1: number) => { const r = runde(x0, x1); r.k.super = SUPER.voll; r.lauf(1, { tasten: Taste.Schild | Taste.Spezial }); r.lauf(29); expect(r.k.strahlRest).toBeGreaterThan(0); return r; };
  it('der Dauerstrahl feuert ohne Halten von selbst, bis die Energie leer ist', () => {
    const r = lade(-2000, 2000); r.lauf(30); expect(r.o.prozent).toBeGreaterThan(4); expect(r.k.strahlt).toBe(1);
    let n = 0; while (r.k.strahlt && n < 400) { r.lauf(1); n++; }
    expect(n).toBeLessThan(STRAHL.energie); r.lauf(5); expect(r.k.strahlRest).toBe(0); expect(r.k.lage).toBe(Lage.Stehen);
    expect(r.e.filter((x) => x.art === 'strahl').map((x) => x.art === 'strahl' && x.was)).toEqual(['bereit', 'an', 'ende']);
  });
  it('nach einem Treffer feuert er am Boden von selbst weiter, in der Luft nur mit gehaltenem Spezial', () => {
    const r = lade(-2000, 9000); r.lauf(20); const rest = r.k.strahlEnergie;
    Object.assign(r.k, { lage: Lage.Stehen, angriff: -1, zeit: 0, strahlt: 0 }); r.lauf(8); expect(r.k.strahlt).toBe(1); expect(r.k.strahlEnergie).toBeLessThan(rest);
    Object.assign(r.k, { lage: Lage.Luft, angriff: -1, zeit: 0, strahlt: 0, boden: -1, y: 6000 }); r.lauf(8); expect(r.k.strahlt).toBe(0);
    r.lauf(8, { tasten: Taste.Spezial }); expect(r.k.strahlt).toBe(1);
  });
  it('Springen hebt ihn beim Feuern ab, gehalten schwebt er', () => {
    const r = lade(-2000, 9000); r.lauf(5); r.lauf(50, { tasten: flieg }); expect(r.k.strahlt).toBe(1); expect(r.k.fliegt).toBe(1); expect(r.k.y).toBeGreaterThan(1000);
  });
  it('ohne Rückstoß: dicht an der Kante bleibt er stehen, in der Luft sinkt er nur langsam', () => {
    const r = lade(DACHGARTEN.plattformen[0]!.links + 300, 9000), x = r.k.x; r.lauf(STRAHL.energie - 10);
    expect(r.k.strahlt).toBe(1); expect(r.k.x).toBe(x); expect(r.k.boden).toBe(0);
    const l = lade(-2000, 9000); Object.assign(l.k, { y: 6000, boden: -1, lage: Lage.Luft }); l.lauf(1, { tasten: Taste.Spezial }); l.lauf(39, { tasten: Taste.Spezial, y: 100 });
    expect(l.k.strahlt).toBe(1); expect(l.k.vy).toBe(STRAHL.sinkt); expect(l.k.vx).toBe(0);
  });
  it('er zielt rundherum dahin, wohin der Stick zeigt, schnell, aber mit sichtbarem Weg', () => {
    const r = lade(-2000, 9000), z = (x: number, y: number, n = 9) => { r.lauf(n, { tasten: Taste.Spezial, x, y }); return r.k.strahlWinkel; };
    expect(z(0, 0, 8)).toBe(0); expect(z(0, 100, 1)).toBeLessThan(45); expect(z(0, 100)).toBe(90); expect(z(-100, 0)).toBe(180); expect(r.k.blick).toBe(-1);
    expect(z(0, -100)).toBe(270); expect(z(97, 26)).toBe(15); expect(r.k.blick).toBe(1); expect(z(0, 0)).toBe(15);
  });
  it('senkrecht nach oben trifft er, wer über ihm ist, und niemanden daneben', () => {
    const trifft = (x: number, y: number) => { const r = lade(-2000, 9000); let n = 0, vor = 0; for (let i = 0; i < 40; i++) { Object.assign(r.o, { x, y, vx: 0, vy: 0, boden: -1, lage: Lage.Luft, schutz: 0, starre: 0, betaeubt: 0 }); r.lauf(1, { tasten: Taste.Spezial, y: 100 }); if (i === 12) vor = r.o.prozent; n = r.o.prozent - vor; } return n; };
    expect(trifft(-2000, 6000)).toBeGreaterThan(2); expect(trifft(1500, 6000)).toBe(0);
  });
  it('im Flug mit gehaltener Sprungtaste feuert er im Schweben', () => {
    const r = lade(-2000, 9000); Object.assign(r.k, { y: 3000, boden: -1 }); r.lauf(20, { tasten: flieg }); const y = r.k.y; r.lauf(40, { tasten: flieg | Taste.Spezial, y: 100 });
    expect(r.k.strahlt).toBe(1); expect(r.k.strahlWinkel).toBe(90); expect(r.k.y).toBeGreaterThan(y - 300);
  });
  it('der Stick schwenkt ihn, nach der Zeit ist er weg', () => {
    const r = lade(-2000, 9000); r.lauf(16, { tasten: Taste.Spezial, y: 100 }); expect(r.k.strahlWinkel).toBe(90);
    r.lauf(STRAHL.dauer); expect(r.k.strahlRest).toBe(0); expect(r.k.strahlEnergie).toBe(0);
    expect(r.e.filter((x) => x.art === 'strahl' && x.was === 'ende').length).toBe(1);
    r.lauf(1, { tasten: Taste.Spezial }); r.lauf(20); expect(r.e.some((x) => x.art === 'geworfen')).toBe(true);
  });
  it('mit hoch bleibt in der Luft der rettende Raketenstart', () => {
    const r = lade(-2000, 9000); Object.assign(r.k, { y: 2500, boden: -1, lage: Lage.Luft }); r.lauf(1, { y: 100, tasten: Taste.Spezial }); expect(r.k.angriff).toBe(Schlag.SpezialHoch);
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
