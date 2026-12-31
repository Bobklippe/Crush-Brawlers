import { describe, expect, it } from 'vitest';
import { ARENEN, hoeheBei, type ArenaName } from '../src/regeln/arena';
import { stelle } from '../src/regeln/leuchtturm';
import { Lage, neuesSpiel, Phase, rechneSchritt, Taste, type Eingabe } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

type FigurName = keyof typeof FIGUREN;
const still: Eingabe = { x: 0, y: 0, tasten: 0 }, schild: Eingabe = { x: 0, y: 0, tasten: Taste.Schild };
/** Stellt jemanden nah an eine Ecke der Fläche `nr` und lässt ihn darüber rollen. `haelt`: Der Stick bleibt danach gedrückt. */
function rolle(n: ArenaName, wer: FigurName, nr: number, seite: number, warte = 0, haelt = false) {
  const arena = ARENEN[n], W = [FIGUREN[wer], FIGUREN.tilda], z = neuesSpiel(arena, 5, 2, { wind: false });
  z.phase = Phase.Kampf;
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  const schritt = (e: Eingabe) => { o.schutz = 99; const l = rechneSchritt(z, [e, still], arena, W); return l.some((q) => q.art === 'hinaus' && q.wer === 0); };
  for (let i = 0; i < warte; i++) schritt(still);
  const p = stelle(arena, z).plattformen[nr]!;
  if (p.weg) return null;
  const x = seite > 0 ? p.rechts - 900 : p.links + 900;
  Object.assign(k, { x, y: hoeheBei(p, x), vx: 0, vy: 0, boden: nr, kante: -1, angriff: -1, lage: Lage.Stehen, zeit: 0 });
  for (let i = 0; i < 3; i++) schritt(schild);
  const drueben = { x: seite * 100, y: 0, tasten: Taste.Schild };
  let verlaesst = false, rollte = false, hinaus = false;
  for (let i = 0; i < 110; i++) {
    hinaus = schritt(i < 4 ? drueben : haelt && k.boden < 0 ? { x: seite * 100, y: 0, tasten: 0 } : still) || hinaus;
    verlaesst ||= k.boden !== nr;
    rollte ||= k.boden < 0 && k.lage === Lage.Rolle;
    if (verlaesst && k.boden >= 0) break;
  }
  return { k, verlaesst, rollte, hinaus, oben: p.oben };
}
const WER = Object.keys(FIGUREN) as FigurName[];

describe('Rolle über Kanten', () => {
  it('rollt von festen höheren Ebenen herunter und landet darunter, auch mit gehaltenem Stick', () => {
    for (const [n, flaechen] of [['dachgarten', [1, 2]], ['traeger', [3, 4]], ['burgruine', [3, 4]]] as const) {
      for (const wer of WER) for (const nr of flaechen) for (const s of [-1, 1]) for (const haelt of [false, true]) {
        const r = rolle(n, wer, nr, s, 0, haelt)!, was = `${n} ${wer} ${nr} ${s} ${haelt}`;
        // Innen am Träger liegt die Brückenmitte frei, außen das Deck
        expect(r.verlaesst, was).toBe(true);
        expect(r.hinaus, was).toBe(false);
        expect(r.k.boden, was).toBeGreaterThanOrEqual(0);
        expect(r.k.y, was).toBeLessThan(r.oben);
      }
    }
  });
  it('bleibt an Schluchten, Löchern und am Rand stehen', () => {
    for (const [n, ecken] of [
      ['dachgarten', [[0, -1], [0, 1]]], ['leuchtturm', [[1, -1], [2, 1]]], ['traummond', [[0, 1], [1, -1], [2, -1], [3, 1]]],
      ['traeger', [[1, -1], [2, 1]]], ['burgruine', [[0, -1], [0, 1], [1, -1]]],
    ] as const) for (const wer of WER) for (const [nr, s] of ecken) {
      const r = rolle(n, wer, nr, s)!, was = `${n} ${wer} ${nr} ${s}`;
      // Unter der Mondmitte kann gerade ein Bauklotz schweben, der auffängt
      if (r.verlaesst) expect([n, r.k.boden >= 0], was).toEqual(['traummond', true]);
      expect(r.hinaus, was).toBe(false);
    }
  });
  it('rollt auch hinaus, wo nur Bewegliches vorbeifährt: im richtigen Moment landet man, im falschen nicht', () => {
    for (const [n, ecken] of [['traeger', [[0, 1], [0, -1], [1, 1], [2, -1]]], ['leuchtturm', [[1, 1], [2, -1]]]] as const) for (const wer of WER) for (const [nr, s] of ecken) {
      let gut = 0, runter = 0;
      for (let t = 0; t < 600; t += 25) { const r = rolle(n, wer, nr, s, t)!; if (r.verlaesst) runter++; if (r.verlaesst && !r.hinaus && r.k.boden >= 0) gut++; }
      expect(runter, `${n} ${wer} ${nr} ${s}`).toBe(24);
      expect(gut, `${n} ${wer} ${nr} ${s} landet`).toBeGreaterThan(0);
      expect(gut, `${n} ${wer} ${nr} ${s} Risiko`).toBeLessThan(24);
    }
  });
  it('lässt sich nach einem verpassten Aufzug retten: zurücklenken, springen, Spezial nach oben', () => {
    const arena = ARENEN.traeger, tot: string[] = [];
    for (const wer of WER) {
      let versuche = 0, gerettet = 0;
      for (let start = 0; start < 580; start += 40) {
        const W = [FIGUREN[wer], FIGUREN.tilda], z = neuesSpiel(arena, 5, 2, { wind: false }), k = z.kaempfer[0]!;
        z.phase = Phase.Kampf;
        const schritt = (e: Eingabe) => { z.kaempfer[1]!.schutz = 99; return rechneSchritt(z, [e, still], arena, W).some((q) => q.art === 'hinaus' && q.wer === 0); };
        for (let i = 0; i < start; i++) schritt(still);
        const p = stelle(arena, z).plattformen[0]!;
        Object.assign(k, { x: p.rechts - 900, y: 0, vx: 0, vy: 0, boden: 0, kante: -1, angriff: -1, lage: Lage.Stehen, zeit: 0 });
        for (let i = 0; i < 3; i++) schritt(schild);
        let frei = 0, hinaus = false, oben = false;
        for (let i = 0; i < 260 && !hinaus && !oben; i++) {
          frei = k.boden < 0 && k.lage !== Lage.Rolle ? frei + 1 : 0;
          const e: Eingabe = i < 4 ? { x: 100, y: 0, tasten: Taste.Schild } : !frei ? still : frei < 3 ? { x: -100, y: 0, tasten: 0 } : frei < 28 ? { x: -100, y: 0, tasten: Taste.Springen } : { x: -60, y: 100, tasten: i % 8 < 4 ? Taste.Spezial : 0 };
          hinaus = schritt(e);
          oben = i > 25 && (k.boden >= 0 || k.kante >= 0);
        }
        versuche++;
        if (oben) gerettet++;
      }
      if (gerettet < versuche * 0.8) tot.push(`${wer} ${gerettet}/${versuche}`);
    }
    expect(tot).toEqual([]);
  });
});
