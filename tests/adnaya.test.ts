import { describe, expect, it } from 'vitest';
import { Schlag, Wurfding } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN, MOND, SUPER } from '../src/regeln/werte';

const W = [FIGUREN.adnaya, FIGUREN.tilda], nichts: Eingabe = { x: 0, y: 0, tasten: 0 };
function runde(x0 = -3000, x1 = 1500) {
  const z = neuesSpiel(DACHGARTEN, 7, 2, { wind: false });
  const e: Ereignis[] = [];
  const lauf = (n: number, a: Partial<Eingabe> = {}) => { for (let i = 0; i < n; i++) e.push(...rechneSchritt(z, [{ ...nichts, ...a }, nichts], DACHGARTEN, W)); };
  while (z.phase !== Phase.Kampf) lauf(1);
  z.kaempfer.forEach((k, i) => Object.assign(k, { x: i ? x1 : x0, y: 0, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0, blick: i ? -1 : 1, prozent: 0 }));
  e.length = 0;
  return { z, e, lauf, k: z.kaempfer[0]!, o: z.kaempfer[1]! };
}

describe('Adnaya', () => {
  it('springt in der Luft genau zweimal', () => {
    const { lauf, e } = runde();
    for (let i = 0; i < 6; i++) { lauf(2, { tasten: Taste.Springen }); lauf(9); }
    expect(e.filter((x) => x.art === 'doppelsprung').length).toBe(2);
  });
  it('schreit mit langem Atem lauter', () => {
    const schaden = (halten: number) => { const r = runde(-1500, 1200); r.lauf(1 + halten, { tasten: Taste.Spezial }); r.lauf(80); return r.o.prozent; };
    expect(schaden(0)).toBeGreaterThan(0);
    expect(schaden(50)).toBeGreaterThan(schaden(0));
  });
  it('lässt den Mond auf das Zielkreuz fallen, klein trifft er härter als groß', () => {
    const schaden = (y: number) => {
      const r = runde(); r.k.super = SUPER.voll;
      r.lauf(1, { tasten: Taste.Schild | Taste.Spezial });
      while (r.k.zielRest === 0) r.lauf(1);
      r.lauf(60, { y }); r.lauf(1, { tasten: Taste.Angriff });
      expect(r.k.zielRest).toBe(0);
      const gross = r.k.zielGross; r.lauf(90);
      expect(r.e.some((x) => x.art === 'mond')).toBe(true);
      return [gross, r.o.prozent] as const;
    };
    const klein = schaden(-100), gross = schaden(100);
    expect(klein[0]).toBe(MOND.kleinster); expect(gross[0]).toBe(MOND.groesster);
    expect(gross[1]).toBeGreaterThan(0);
    expect(klein[1]).toBeGreaterThan(gross[1]);
  });
  it('zielt höchstens drei Sekunden, dann fällt der Mond von selbst', () => {
    const r = runde(); r.k.super = SUPER.voll;
    r.lauf(1, { tasten: Taste.Schild | Taste.Spezial }); r.lauf(220);
    expect(r.e.filter((x) => x.art === 'geworfen' && x.was === Wurfding.Mond).length).toBe(1);
    expect(r.k.super).toBeLessThan(SUPER.voll);
    expect(r.k.angriff === Schlag.Super).toBe(false);
  });
  it('Zielkreuz und Mond gehören zum Stand, den beide Geräte vergleichen', () => {
    const r = runde(); r.k.super = SUPER.voll;
    r.lauf(1, { tasten: Taste.Schild | Taste.Spezial }); r.lauf(40, { x: 60 });
    const c = kopiere(r.z), p = pruefsumme(r.z);
    expect(pruefsumme(c)).toBe(p);
    c.kaempfer[0]!.zielX++;
    expect(pruefsumme(c)).not.toBe(p);
    expect(pruefsumme(r.z)).toBe(p);
  });
});
