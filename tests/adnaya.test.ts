import { describe, expect, it } from 'vitest';
import { Schlag } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { fussVon, kopiere, Lage, mondRadius, neuesSpiel, Phase, pruefsumme, rechneSchritt, reitet, Taste, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN, MOND, SUPER, type FigurWerte } from '../src/regeln/werte';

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
  const steigAuf = (x0: number, x1: number) => { const r = runde(x0, x1); r.k.super = SUPER.voll; r.lauf(1, { tasten: Taste.Schild | Taste.Spezial }); while (!reitet(r.k)) r.lauf(1); r.lauf(12); return r; };
  it('reitet auf dem Mond und überrollt, wer im Weg steht', () => {
    const r = steigAuf(-3000, 0); r.lauf(60, { x: 100 });
    expect(r.o.prozent).toBeGreaterThan(0);
    expect(r.e.some((x) => x.art === 'treffer' && x.von === 0 && x.angriff === Schlag.Super)).toBe(true);
    expect(fussVon(r.k)).toBe(r.k.y + 2 * mondRadius(r.k));
  });
  it('macht den Mond größer und kleiner, klein trifft er härter', () => {
    const schaden = (y: number) => { const r = steigAuf(-5000, 5000); r.lauf(50, { y }); const g = r.k.zielGross; r.o.x = r.k.x + 300; r.lauf(3); return [g, r.o.prozent] as const; };
    const klein = schaden(-100), gross = schaden(100);
    expect(klein[0]).toBe(MOND.kleinster); expect(gross[0]).toBe(MOND.groesster);
    expect(gross[1]).toBeGreaterThan(0); expect(klein[1]).toBeGreaterThan(gross[1]);
  });
  it('platzt auf Knopfdruck und spätestens nach sieben Sekunden, danach kann sie wieder springen', () => {
    const r = steigAuf(-3000, 6000); r.lauf(8); r.lauf(1, { tasten: Taste.Angriff }); r.lauf(1);
    expect(r.e.filter((x) => x.art === 'mond').length).toBe(1);
    expect(reitet(r.k)).toBe(false); expect(r.k.y).toBeGreaterThan(1500); expect(r.k.doppelsprungFrei).toBe(FIGUREN.adnaya.luftspruenge);
    const q = steigAuf(-3000, 6000); q.lauf(200); expect(reitet(q.k)).toBe(true); q.lauf(228);
    expect(q.e.filter((x) => x.art === 'mond').length).toBe(1); expect(q.k.angriff).toBe(-1); expect(q.k.lage).toBe(Lage.Stehen);
  });
  it('rettet sich mit dem Mond: bleibt am Rand stehen, hüpft in der Luft zweimal und platzt beim dritten Mal nach oben', () => {
    const rand = DACHGARTEN.plattformen[0]!.rechts, r = steigAuf(rand - 150, -3000);
    r.lauf(100);
    expect(r.k.boden).toBe(0);
    r.k.x = rand - 50; r.lauf(12, { x: 100 });
    expect(r.k.boden).toBe(-1); expect(reitet(r.k)).toBe(true);
    for (let i = 0; i < 2; i++) { r.lauf(1, { x: -100, tasten: Taste.Springen }); expect(r.k.vy).toBeGreaterThan(200); expect(reitet(r.k)).toBe(true); r.lauf(3, { x: -100 }); }
    const y = r.k.y; r.lauf(1, { x: -100, tasten: Taste.Springen }); r.lauf(1);
    expect(reitet(r.k)).toBe(false); expect(r.k.y).toBeGreaterThan(y + 1000);
    r.lauf(120, { x: -100 }); expect(r.k.leben).toBe(3); expect(r.k.boden).toBeGreaterThanOrEqual(0);
  });
  it('wer sie oben trifft, holt sie herunter', () => {
    const r = steigAuf(-3000, 6000); Object.assign(r.o, { x: r.k.x + 450, y: fussVon(r.k) + 350, boden: -1, lage: Lage.Luft, vy: 0, vx: 0, blick: -1, schutz: 0 });
    for (let i = 0; i < 30 && r.k.prozent === 0; i++) r.e.push(...rechneSchritt(r.z, [nichts, { ...nichts, tasten: Taste.Angriff }], DACHGARTEN, W));
    expect(r.k.prozent).toBeGreaterThan(0); expect(reitet(r.k)).toBe(false); expect(r.k.lage).toBe(Lage.Getroffen);
  });
  it('der Ritt gehört zum Stand, den beide Geräte vergleichen', () => {
    const r = steigAuf(-3000, 6000), c = kopiere(r.z), p = pruefsumme(r.z);
    expect(pruefsumme(c)).toBe(p);
    c.kaempfer[0]!.zielX++;
    expect(pruefsumme(c)).not.toBe(p);
  });
});

describe('Klein sein schützt nicht', () => {
  it('jeder Crush ist mindestens so groß zu treffen wie Tilda', () => {
    for (const [n, w] of Object.entries(FIGUREN) as [string, FigurWerte][]) { expect(w.hoehe, n).toBeGreaterThanOrEqual(1800); expect(w.trefferHalb ?? w.halbeBreite, n).toBeGreaterThanOrEqual(330); }
  });
  it('jeder Schlag am Boden, der Tilda trifft, trifft auch Adnaya', () => {
    const trifft = (wer: keyof typeof FIGUREN, schlag: number, ziel: 'tilda' | 'adnaya', weit: number) => {
      const W = [FIGUREN[wer], FIGUREN[ziel]], a = { ...DACHGARTEN, flach: true }, z = neuesSpiel(a, 7, 2, { wind: false }), n = { x: 0, y: 0, tasten: 0 };
      while (z.phase !== Phase.Kampf) rechneSchritt(z, [n, n], a, W);
      Object.assign(z.kaempfer[0]!, { x: 0, y: 0, vx: 0, vy: 0, boden: 0, blick: 1, lage: Lage.Angriff, angriff: schlag, zeit: 0, schutz: 0 });
      Object.assign(z.kaempfer[1]!, { x: weit, y: 0, vx: 0, vy: 0, boden: 0, blick: -1, lage: Lage.Stehen, zeit: 0, schutz: 0 });
      for (let i = 0; i < 40; i++) { rechneSchritt(z, [n, n], a, W); if (z.kaempfer[1]!.prozent > 0) return true; }
      return false;
    };
    let geprueft = 0;
    for (const wer of Object.keys(FIGUREN) as (keyof typeof FIGUREN)[]) for (let s = 0; s < FIGUREN[wer].angriffe.length; s++) for (const weit of [500, 1000, 1500, 2000, 2500]) {
      if (!trifft(wer, s, 'tilda', weit)) continue;
      geprueft++; expect(trifft(wer, s, 'adnaya', weit), `${wer} Schlag ${s} auf ${weit}`).toBe(true);
    }
    expect(geprueft).toBeGreaterThan(60);
  });
});
