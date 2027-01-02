import { describe, expect, it } from 'vitest';
import { formfeld, gemischt, malerei, masse, NULLKOPF, pruefeKopf, REGLER, STILE, TEILE, type Kopf, type Marken, type Punkt, type Stil } from '../src/bild/gesichtsform';
import { STELLEN } from '../src/gesichtschau/vorlagen';

// Gemessen an den fünf Modellen, in Augenabständen: Mundhöhe, Mundtiefe, Hals
const KOEPFE: Record<string, Marken> = Object.fromEntries(Object.entries({ tilda: [-0.87, 0.18, -2.03], onno: [-0.81, 0.15, -1.85], sojina: [-0.95, 0.18, -1.95], adnaya: [-0.75, 0.23, -1.3], kai: [-1, 0.55, -1.73] })
  .map(([n, [y, z, h]]) => [n, { links: [0.5, 0, 0], rechts: [-0.5, 0, 0], mund: [0, y!, z!], hals: h! }]));
const kopf = (werte: Record<string, number>, stil: Stil | '' = '', staerke = 100): Kopf => ({ ...NULLKOPF, werte, stil, staerke });
/** Kleinster Rauminhalt, auf den ein Würfelchen schrumpft. Null oder weniger heißt: Die Haut faltet sich um. */
function enge(k: Kopf, m: Marken): number {
  const f = formfeld(k, masse(m)), d = 0.01; let klein = 9;
  for (let x = 0.02; x < 1.7; x += 0.14) for (let y = m.hals; y < 1.8; y += 0.12) for (let z = -2.2; z < 0.9; z += 0.16) {
    const p = f([x, y, z]), [a, b, c] = ([[x + d, y, z], [x, y + d, z], [x, y, z + d]] as Punkt[]).map((q) => f(q).map((t, i) => (t - p[i]!) / d)) as [Punkt, Punkt, Punkt];
    klein = Math.min(klein, a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]));
  }
  return klein;
}

describe('Gesichtsform', () => {
  it('hat je Teil fünf Vorschläge, die nur eigene Regler in gültigen Grenzen stellen', () => {
    for (const t of TEILE) {
      expect(STELLEN[t].vorlagen.length, t).toBe(5);
      for (const v of STELLEN[t].vorlagen) { expect(pruefeKopf(v).werte, v.name).toEqual(v.werte); for (const id of Object.keys(v.werte)) expect(REGLER.find((r) => r.id === id)?.teil, `${v.name} ${id}`).toBe(t); }
    }
  });
  it('faltet auch bei keinem Vorschlag die Haut um', () => {
    const eng: string[] = [];
    for (const [n, m] of Object.entries(KOEPFE)) for (const t of TEILE) for (const v of STELLEN[t].vorlagen) { const e = enge(kopf({ ...v.werte }), m); if (e < 0.1) eng.push(`${n} ${t} ${v.name}: ${e.toFixed(2)}`); }
    expect(eng).toEqual([]);
  }, 90000);
  it('hat zu jedem Teil Regler, jeden nur einmal und in beiden Sprachen', () => {
    expect(new Set(REGLER.map((r) => r.id)).size).toBe(REGLER.length);
    for (const t of TEILE) expect(REGLER.some((r) => r.teil === t && r.einfach), t).toBe(true);
    for (const r of REGLER) { expect(r.de && r.en, r.id).toBeTruthy(); expect(!!r.feld, r.id).toBe(['ganz', 'gross', 'klein'].includes(r.art)); expect(!!r.maske, r.id).toBe(r.art === 'kante'); }
    for (const s of Object.values(STILE)) for (const id of Object.keys(s.werte)) expect(REGLER.some((r) => r.id === id), id).toBe(true);
  });
  it('lässt den Kopf ohne Regler genau so, wie er ist', () => {
    const m = masse(KOEPFE.tilda!);
    expect(formfeld(NULLKOPF, m)([0.3, -0.4, 0.5])).toEqual([0.3, -0.4, 0.5]);
    expect(malerei(NULLKOPF, m)).toBeNull();
  });
  it('faltet bei keinem Regler am Anschlag die Haut um, bei allen fünf Köpfen', () => {
    const eng: string[] = [];
    for (const [n, m] of Object.entries(KOEPFE)) for (const r of REGLER) if (r.feld) for (const w of [-100, 100]) { const e = enge(kopf({ [r.id]: w }), m); if (e < 0.1) eng.push(`${n} ${r.id} ${w}: ${e.toFixed(2)}`); }
    expect(eng).toEqual([]);
  }, 90000);
  it('faltet bei keinem Stil in voller Stärke die Haut um', () => {
    const eng: string[] = [];
    for (const [n, m] of Object.entries(KOEPFE)) for (const s of Object.keys(STILE) as Stil[]) { const e = enge(kopf({}, s), m); if (e < 0.1) eng.push(`${n} ${s}: ${e.toFixed(2)}`); }
    expect(eng).toEqual([]);
  }, 90000);
  it('bewegt unterhalb des Halses nichts, sonst reißt die Naht', () => {
    for (const m of Object.values(KOEPFE)) expect(formfeld(kopf(Object.fromEntries(REGLER.map((r) => [r.id, 100]))), masse(m))([0.3, m.hals - 0.001, -0.9])).toEqual([0.3, m.hals - 0.001, -0.9]);
  });
  it('formt links und rechts gleich', () => {
    const f = formfeld(kopf(Object.fromEntries(REGLER.map((r, i) => [r.id, i % 2 ? 70 : -70]))), masse(KOEPFE.sojina!));
    for (const q of [[0.5, 0.1, 0.1], [0.9, -0.7, -0.4], [1.3, -0.2, -0.8]] as Punkt[]) { const a = f(q), b = f([-q[0], q[1], q[2]]); [-a[0], a[1], a[2]].forEach((t, i) => expect(b[i]).toBeCloseTo(t, 9)); }
  });
  it('schiebt den Mund als Ganzes, wenn das Gesicht kürzer wird', () => {
    const m = KOEPFE.tilda!, f = formfeld(kopf({ gesichtLang: -100 }), masse(m)), y = m.mund[1];
    expect(f([0, y + 0.05, 0.4])[1] - f([0, y - 0.05, 0.4])[1]).toBeCloseTo(0.1, 3);
    expect(f([0, y, 0.4])[1]).toBeGreaterThan(y + 0.1);
  });
  it('legt den Stil über die eigenen Werte, ohne sie zu ändern und ohne über den Anschlag zu gehen', () => {
    const k = kopf({ nasenschatten: 60, kinnBreit: -100 }, 'kantig'), e = gemischt(k);
    expect(e.nasenschatten).toBe(100); expect(e.kinnBreit).toBe(-50);
    expect(k.werte).toEqual({ nasenschatten: 60, kinnBreit: -100 });
    expect(gemischt({ ...k, staerke: 0 })).toEqual(k.werte);
  });
  it('wirft Unsinn aus fremden Köpfen hinaus', () => {
    expect(pruefeKopf({ werte: { augeGross: 9999, nasenschatten: -50, boese: 5, kinnLang: NaN, kalt: -300, mundBreit: '7' }, stil: 'toString', staerke: 1e9 })).toEqual({ fassung: 1, werte: { augeGross: 100, kalt: -100 }, stil: '', staerke: 100 });
    for (const x of [null, 5, 'x', [], { werte: null }]) expect(pruefeKopf(x)).toEqual(NULLKOPF);
  });
  it('malt den Nasenschatten neben die Nase und lässt den Hinterkopf in Ruhe', () => {
    const f = malerei(kopf({ nasenschatten: 100, kalt: 100 }), masse(KOEPFE.tilda!))!;
    expect(f([0.17, -0.3, 0.5], 0)[1]).toBeLessThan(0.7);
    expect(f([0.17, -0.3, -2], 0)).toEqual([1, 1, 1]);
  });
});
