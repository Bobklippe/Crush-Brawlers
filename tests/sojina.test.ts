import { describe, expect, it } from 'vitest';
import { Schlag, Wurfding } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN, SUPER } from '../src/regeln/werte';

const nichts: Eingabe = { x: 0, y: 0, tasten: 0 }, ORT = { ...DACHGARTEN, flach: true };
function runde(x0: number, x1: number, gegner: keyof typeof FIGUREN = 'tilda') {
  const W = [FIGUREN.sojina, FIGUREN[gegner]], z = neuesSpiel(ORT, 7, 2, { wind: false }), e: Ereignis[] = [];
  const lauf = (n: number, a: Partial<Eingabe> = {}, b: Partial<Eingabe> = {}) => { for (let i = 0; i < n; i++) e.push(...rechneSchritt(z, [{ ...nichts, ...a }, { ...nichts, ...b }], ORT, W)); };
  while (z.phase !== Phase.Kampf) lauf(1);
  z.kaempfer.forEach((k, i) => Object.assign(k, { x: i ? x1 : x0, y: 0, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0, blick: i ? -1 : 1, prozent: 0 }));
  e.length = 0;
  return { z, e, lauf, k: z.kaempfer[0]!, o: z.kaempfer[1]! };
}
const S = { tasten: Taste.Spezial }, A = { tasten: Taste.Angriff };

describe('Sojina', () => {
  it('die Königswache springt hervor, trifft einmal und verschwindet', () => {
    const r = runde(0, 2200); r.lauf(1, S); r.lauf(60);
    expect(r.e.filter((x) => x.art === 'geworfen').length).toBe(1);
    expect(r.e.filter((x) => x.art === 'treffer').length).toBe(1);
    expect(r.o.prozent).toBe(6); expect(r.o.x).toBeGreaterThan(2200); expect(r.z.geschosse.length).toBe(0);
  });
  it('trifft auch, wer direkt vor ihr steht', () => {
    const r = runde(0, 800); r.lauf(1, S); r.lauf(40); expect(r.o.prozent).toBe(6);
  });
  it('gehalten läuft sie weiter und trifft härter', () => {
    const kurz = runde(0, 3200); kurz.lauf(1, S); kurz.lauf(70); expect(kurz.o.prozent).toBe(0);
    const lang = runde(0, 3200); lang.lauf(70, S); expect(lang.o.prozent).toBeGreaterThan(6);
    const fern = runde(0, 3900); fern.lauf(70, S); expect(fern.o.prozent).toBe(0);
  });
  it('stößt durch alle hindurch, jeden nur einmal', () => {
    const W = [FIGUREN.sojina, FIGUREN.tilda, FIGUREN.onno], z = neuesSpiel(ORT, 7, 3, { wind: false }), e: Ereignis[] = [];
    while (z.phase !== Phase.Kampf) rechneSchritt(z, [nichts, nichts, nichts], ORT, W);
    z.kaempfer.forEach((k, i) => Object.assign(k, { x: [0, 1100, 2000][i], y: 0, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0, blick: i ? -1 : 1, prozent: 0 }));
    for (let i = 0; i < 60; i++) e.push(...rechneSchritt(z, [i ? nichts : { ...nichts, ...S }, nichts, nichts], ORT, W));
    expect(e.filter((x) => x.art === 'treffer').map((x) => (x as { wer: number }).wer).sort()).toEqual([1, 2]);
  });
  it('wer Sojina vorher trifft, verhindert sie, und der Schild hält sie auf', () => {
    const frueh = runde(0, 900); frueh.lauf(1, S, A); frueh.lauf(40); expect(frueh.e.some((x) => x.art === 'geworfen')).toBe(false); expect(frueh.k.prozent).toBeGreaterThan(0);
    const schild = runde(0, 2000); schild.lauf(1, S, { tasten: Taste.Schild }); schild.lauf(50, {}, { tasten: Taste.Schild }); expect(schild.o.prozent).toBe(0);
  });
  it('ruft acht Geisterritter und ihren König, jeder trifft höchstens einmal', () => {
    const r = runde(-3000, 2000); r.k.super = SUPER.voll; r.lauf(1, { tasten: Taste.Schild | Taste.Spezial }); r.lauf(30);
    expect(r.z.geschosse.filter((g) => g.art === Wurfding.Ritter).length).toBe(8);
    expect(r.z.geschosse.filter((g) => g.art === Wurfding.Koenig).length).toBe(1);
    let schaden = 0; for (let i = 0; i < 260; i++) { r.lauf(1); schaden = Math.max(schaden, r.o.prozent); }
    expect(r.z.geschosse.length).toBe(0); expect(schaden).toBeGreaterThan(20); expect(schaden).toBeLessThan(60);
    expect(r.e.filter((x) => x.art === 'treffer').length).toBeLessThanOrEqual(9);
  });
  it('der Kronenschlag schickt nach beiden Seiten Splitter', () => {
    const r = runde(0, 9000); Object.assign(r.k, { y: 2600, boden: -1, lage: Lage.Luft }); r.lauf(1, { y: -100, ...S });
    for (let i = 0; i < 80 && !r.z.geschosse.length; i++) r.lauf(1);
    expect(r.z.geschosse.map((g) => Math.sign(g.vx)).sort()).toEqual([-1, 1]);
  });
  it('der Aufwärtshieb bringt sie über den Abgrund zurück', () => {
    const rand = DACHGARTEN.plattformen[0]!.rechts, r = runde(0, -5000); Object.assign(r.k, { x: rand + 1500, y: -1800, boden: -1, lage: Lage.Luft, doppelsprungFrei: 0 });
    r.lauf(1, { y: 100, ...S }); expect(r.k.angriff).toBe(Schlag.SpezialHoch);
    for (let i = 0; i < 120 && r.k.boden < 0 && r.k.kante < 0; i++) r.lauf(1, { x: -100 });
    expect(r.k.boden >= 0 || r.k.kante >= 0).toBe(true);
  });
  it('rechnet ab jedem Zwischenstand gleich weiter', () => {
    const W = [FIGUREN.sojina, FIGUREN.sojina], z = neuesSpiel(DACHGARTEN, 3, 2); let q = kopiere(z);
    const e = (i: number, w: number): Eingabe => ({ x: ((i * 7 + w * 31) % 3 - 1) * 100, y: ((i >> 4) + w) % 3 * 100 - 100, tasten: i % 9 < 2 ? (i >> 3) % 2 ? Taste.Spezial : Taste.Angriff : i % 23 < 2 ? Taste.Springen : 0 });
    for (let i = 0; i < 1500; i++) { if (i % 100 === 0) { z.kaempfer[0]!.super = SUPER.voll; q = kopiere(z); } for (const s of [z, q]) rechneSchritt(s, [e(i, 0), e(i, 1)], DACHGARTEN, W); expect(pruefsumme(q)).toBe(pruefsumme(z)); }
  });
});
