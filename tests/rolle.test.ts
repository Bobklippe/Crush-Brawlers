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
  it('kostet auf keiner Fläche zu keiner Zeit ein Leben, auch bei Aufzügen, Drehscheibe und Etagen', () => {
    let runter = 0;
    for (const n of Object.keys(ARENEN) as ArenaName[]) {
      const anzahl = stelle(ARENEN[n], neuesSpiel(ARENEN[n], 5, 2)).plattformen.length;
      for (let nr = 0; nr < anzahl; nr++) for (const s of [-1, 1]) for (let t = 0; t < 1500; t += 137) {
        const r = rolle(n, WER[(nr + t) % WER.length]!, nr, s, t);
        // Manche Etage verschwindet unter den Füßen, das zählt nicht
        if (!r?.rollte) continue;
        runter++;
        expect(r.hinaus || r.k.y < -4000, `${n} ${nr} ${s} ${t}`).toBe(false);
      }
    }
    expect(runter).toBeGreaterThan(100);
  });
});
