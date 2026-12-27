import { describe, expect, it } from 'vitest';
import { Wurfding } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { Lage, neuesSpiel, Phase, rechneSchritt, Taste, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

type Name = keyof typeof FIGUREN;
const nichts: Eingabe = { x: 0, y: 0, tasten: 0 }, K = Taste.Spezial;
/** Beide stehen sich gegenüber, `abstand` auseinander. */
function stelle(a: Name, b: Name, abstand: number) {
  const W = [FIGUREN[a], FIGUREN[b]], z = neuesSpiel(DACHGARTEN, 7, 2);
  while (z.phase !== Phase.Kampf) rechneSchritt(z, [nichts, nichts], DACHGARTEN, W);
  const [k, o] = z.kaempfer as [NonNullable<typeof z.kaempfer[0]>, NonNullable<typeof z.kaempfer[0]>];
  for (const f of [k, o]) Object.assign(f, { y: 0, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0 });
  Object.assign(k, { x: -3000, blick: 1 });
  Object.assign(o, { x: -3000 + abstand, blick: -1 });
  const ereignisse: Ereignis[] = [];
  /** Drückt im ersten Schritt, danach nichts mehr. */
  const spiele = (schritte: number, e0: Eingabe = nichts, e1: Eingabe = nichts) => {
    for (let i = 0; i < schritte; i++) ereignisse.push(...rechneSchritt(z, i ? [nichts, nichts] : [e0, e1], DACHGARTEN, W));
  };
  return { z, k, o, W, ereignisse, spiele, zahl: (art: Ereignis['art']) => ereignisse.filter((e) => e.art === art).length };
}
const druck = (x: number, y: number): Eingabe => ({ x, y, tasten: K });

describe('Spezialangriffe', () => {
  it('Dachziegel und Lichtstoß treffen aus der Ferne', () => {
    for (const wer of ['tilda', 'onno'] as const) {
      const s = stelle(wer, 'tilda', 3600);
      s.spiele(70, druck(0, 0));
      expect(s.zahl('geworfen'), wer).toBe(1);
      expect(s.o.prozent, wer).toBeGreaterThan(0);
      expect(s.k.prozent, wer).toBe(0);
    }
  });
  it('Tildas Blech wirft den Lichtstoß auf Onno zurück', () => {
    const s = stelle('onno', 'tilda', 4200);
    for (const wann of [22, 26, 30]) {
      const t = stelle('onno', 'tilda', 4200);
      t.spiele(wann, druck(0, 0));
      t.spiele(40, nichts, druck(0, -100));
      expect(t.zahl('gespiegelt'), `Blech nach ${wann}`).toBe(1);
    }
    s.spiele(24, druck(0, 0));
    s.spiele(90, nichts, druck(0, -100));
    expect(s.zahl('gespiegelt')).toBe(1);
    expect(s.o.prozent).toBe(0);
    expect(s.k.prozent).toBeGreaterThan(0);
  });
  it('Schlittern taucht unter dem Lichtstoß durch', () => {
    const steht = stelle('onno', 'tilda', 3600), rutscht = stelle('onno', 'tilda', 3600);
    steht.spiele(60, druck(0, 0));
    expect(steht.o.prozent).toBeGreaterThan(0);
    rutscht.spiele(14, druck(0, 0));
    rutscht.spiele(22, nichts, druck(-100, 0));
    expect(rutscht.o.prozent).toBe(0);
  });
  it('Onnos Laternensturm steckt einen leichten Schlag weg', () => {
    const s = stelle('onno', 'tilda', 1000);
    s.spiele(9, druck(100, 0));
    s.spiele(12, nichts, { x: 0, y: 0, tasten: Taste.Angriff });
    expect(s.zahl('panzer')).toBe(1);
    expect(s.k.prozent).toBeGreaterThan(0);
    expect(s.k.lage).toBe(Lage.Angriff);
  });
  it('die abgestellte Laterne trifft erst, wenn jemand hineinläuft, und nie Onno selbst', () => {
    const s = stelle('onno', 'tilda', 5000);
    s.spiele(120, druck(0, -100));
    expect(s.z.geschosse.map((g) => g.art)).toEqual([Wurfding.Laterne]);
    expect(s.k.prozent + s.o.prozent).toBe(0);
    s.o.x = s.z.geschosse[0]!.x;
    s.spiele(10);
    expect(s.o.prozent).toBeGreaterThan(0);
    expect(s.k.prozent).toBe(0);
    expect(s.z.geschosse).toHaveLength(0);
  });
  it('Seilhaken und Nebelhorn tragen hoch, danach ist man bis zur Landung hilflos', () => {
    const hoehen = (['tilda', 'onno'] as const).map((wer) => {
      const s = stelle(wer, 'tilda', 9000);
      let hoch = 0, hilflos = 0;
      s.spiele(1, druck(0, 100));
      for (let i = 0; i < 60; i++) { s.spiele(1); hoch = Math.max(hoch, s.k.y); hilflos = Math.max(hilflos, s.k.hilflos); if (s.k.hilflos) s.spiele(1, druck(0, 100)); }
      expect(hilflos, wer).toBe(1);
      s.spiele(200);
      expect(s.k.hilflos, wer).toBe(0);
      expect(s.zahl('hub'), wer).toBe(1);
      return hoch;
    });
    expect(hoehen[1]).toBeGreaterThan(2000);
    expect(hoehen[0], 'Onno kommt schwerer zurück').toBeGreaterThan(hoehen[1]!);
  });
  it('beide Figuren gewinnen etwa gleich oft, und gleiche Eingaben ergeben gleiche Runden', () => {
    let onno = 0;
    const runde = (r: number) => {
      const sitz = r % 2, W = sitz ? [FIGUREN.tilda, FIGUREN.onno] : [FIGUREN.onno, FIGUREN.tilda], z = neuesSpiel(DACHGARTEN, 900 + r * 37, 2);
      const g = [neuesGedaechtnis('mittel'), neuesGedaechtnis('mittel')];
      for (let i = 0; i < 28000 && z.phase < Phase.Vorbei; i++) rechneSchritt(z, g.map((q, k) => denke(z, k, DACHGARTEN, r * 91, q, W[k])), DACHGARTEN, W);
      return z;
    };
    for (let r = 0; r < 60; r++) { const z = runde(r); if (z.sieger === r % 2) onno++; }
    expect(runde(3)).toEqual(runde(3));
    expect(onno).toBeGreaterThan(18);
    expect(onno).toBeLessThan(42);
  }, 60000);
});
