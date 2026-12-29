import { describe, expect, it } from 'vitest';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis, type Staerke } from '../src/regeln/lernen';
import { neuesSpiel, Phase, rechneSchritt } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

/** Zwei Computer gegeneinander, Seiten im Wechsel. Zählt die Siege des ersten. */
function siege(a: Staerke, b: Staerke, runden: number): number {
  let n = 0;
  for (let r = 0; r < runden; r++) {
    const wer = r % 2, g = (wer ? [b, a] : [a, b]).map((s) => neuesGedaechtnis(s));
    const z = neuesSpiel(DACHGARTEN, 900 + r * 53, 2);
    for (let i = 0; i < 40000 && z.phase !== Phase.Vorbei; i++) {
      const e = rechneSchritt(z, g.map((q, k) => denke(z, k, DACHGARTEN, r * 71, q)), DACHGARTEN, [FIGUREN.tilda, FIGUREN.tilda]);
      g.forEach((q, k) => beobachte(q, z, e, k));
    }
    if (z.sieger === wer) n++;
  }
  return n;
}

describe('Schwierigkeitsgrade', () => {
  it('Leicht schlägt Sehr leicht deutlich', () => expect(siege('leicht', 'sehrleicht', 12)).toBeGreaterThanOrEqual(10), 30000);
  it('Mittel schlägt Leicht deutlich', () => expect(siege('mittel', 'leicht', 12)).toBeGreaterThanOrEqual(10), 30000);
  it('Schwer schlägt Mittel deutlich', () => expect(siege('schwer', 'mittel', 24)).toBeGreaterThanOrEqual(14), 30000);
});
