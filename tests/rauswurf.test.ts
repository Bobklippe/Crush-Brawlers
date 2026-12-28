import { describe, expect, it } from 'vitest';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { kopiere, Lage, neuesSpiel, Phase, rechneSchritt, type Ereignis, type Zustand } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.tilda], VOLL = FIGUREN.tilda.rauswurfAb;
const ruhe = { x: 0, y: 0, tasten: 0 };

/** Spieler 1 trifft Spieler 2 mit einem bestimmten Schlag, der danach mit aller Kraft gegenlenkt. */
function triff(angriff: number, x: number, y: number, prozent: number, blick = 1): { z: Zustand; e: Ereignis[] } {
  const z = neuesSpiel(DACHGARTEN, 1, 2), [k, o] = z.kaempfer as [Zustand['kaempfer'][0], Zustand['kaempfer'][0]];
  z.phase = Phase.Kampf;
  const boden = y === 0 && Math.abs(x) <= 9000 ? 0 : -1;
  const hoehe = angriff === 9 || angriff === 12 ? -1500 : angriff === 10 ? 900 : 0;
  Object.assign(o, { x, y, boden, prozent, lage: boden < 0 ? Lage.Luft : Lage.Stehen });
  Object.assign(k, { x: x - blick * (angriff === 8 ? -600 : 600), y: Math.max(y + hoehe, boden === 0 ? 0 : -9000), boden: -1, blick, lage: Lage.Angriff, angriff, zeit: FIGUREN.tilda.angriffe[angriff]!.anlauf });
  if (angriff === 10) k.x = x;
  if (k.y === 0 && Math.abs(k.x) <= 9000) k.boden = 0;   // sonst landet er, bevor er trifft
  const e: Ereignis[] = [];
  for (let i = 0; i < 90; i++) e.push(...rechneSchritt(z, [ruhe, { x: o.x > 0 ? -100 : 100, y: 0, tasten: i % 2 }], DACHGARTEN, W));
  return { z, e };
}

describe('Voller Balken', () => {
  it('jeder Schlag wirft von überall sicher hinaus', () => {
    let geprueft = 0;
    for (let a = 0; a < 14; a++) for (const [x, y] of [[0, 0], [-8500, 0], [8500, 0], [4500, 3100], [0, 5000], [9700, -1500], [-9700, -1500]] as const) for (const blick of [1, -1]) {
      const { z, e } = triff(a, x, y, VOLL, blick);
      const t = e.find((q) => q.art === 'treffer' && q.wer === 1);
      if (!t) continue;   // dieser Schlag reicht aus dieser Lage nicht heran
      geprueft++;
      expect(t.art === 'treffer' && t.raus).toBe(true);
      expect(e.some((q) => q.art === 'hinaus' && q.wer === 1), `Schlag ${a} bei ${x}/${y}, Blick ${blick}`).toBe(true);
      expect(z.kaempfer[1]!.leben).toBe(2);
      expect(z.kaempfer[1]!.amEnde).toBe(0);
    }
    expect(geprueft).toBeGreaterThan(100);
  });

  it('der Treffer, der den Balken füllt, wirft noch nicht hinaus', () => {
    const { z, e } = triff(0, 0, 0, VOLL - 1);
    expect(e.some((q) => q.art === 'hinaus')).toBe(false);
    expect(z.kaempfer[1]!.amEnde).toBe(1);
    expect(z.kaempfer[1]!.leben).toBe(3);
  });

  it('in ganzen Runden überlebt niemand einen Treffer mit vollem Balken', () => {
    let raus = 0;
    for (let r = 0; r < 12; r++) {
      const z = neuesSpiel(DACHGARTEN, r * 31, 2);
      for (let i = 0; i < 20000 && z.phase !== Phase.Vorbei; i++) {
        const vor = kopiere(z);
        for (const e of rechneSchritt(z, [denke(z, 0, DACHGARTEN, r), denke(z, 1, DACHGARTEN, r * 9)], DACHGARTEN, W)) {
          if (e.art !== 'treffer') continue;
          // Zwei Ziegel der Lawine können im selben Schritt treffen, dann zählt der erste schon mit
          expect(e.raus).toBe(vor.kaempfer[e.wer]!.prozent >= VOLL);
          vor.kaempfer[e.wer]!.prozent += e.schaden;
          if (e.raus) raus++;
        }
        for (const k of z.kaempfer) if (k.amEnde === 2) expect(k.lage).toBe(Lage.Getroffen);
      }
      expect(z.phase).toBe(Phase.Vorbei);
    }
    expect(raus).toBeGreaterThan(20);
  });
});
