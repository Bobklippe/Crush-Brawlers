import { describe, expect, it } from 'vitest';
import { ARENEN, type ArenaName } from '../src/regeln/arena';
import { etage, orte } from '../src/regeln/etage';
import { stelle } from '../src/regeln/leuchtturm';
import { Lage, neuesSpiel, Phase, rechneSchritt } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

const NAMEN = Object.keys(ARENEN) as ArenaName[], still = { x: 0, y: 0, tasten: 0 }, W = [FIGUREN.tilda, FIGUREN.onno];
const neu = (n: ArenaName) => { const z = neuesSpiel(ARENEN[n], 5, 2, { wind: false }); while (z.phase !== Phase.Kampf) rechneSchritt(z, [still, still], ARENEN[n], W); return z; };

describe('Obere Etagen', () => {
  it('liegen in jeder Arena über der höchsten festen Fläche und nur in ganzen Zahlen', () => {
    for (const n of NAMEN) for (let s = 0; s < 6000; s += 7) for (const o of orte(n, s)) {
      expect([o.x, o.y, o.z].every(Number.isInteger), `${n} ${s}`).toBe(true);
      expect(o.y + 2500).toBeLessThan(ARENEN[n].grenze.oben);
    }
    for (const n of NAMEN) expect(Math.max(...orte(n, 0).map((o) => o.y))).toBeGreaterThan(Math.max(...ARENEN[n].plattformen.map((p) => p.oben)) + 2500);
  });
  it('fahren ohne Sprünge und tragen nie, solange sie hinten sind', () => {
    for (const n of NAMEN) for (let s = 1; s < 8000; s++) {
      const p = etage(n, s);
      orte(n, s).forEach((o, i) => {
        if (o.z) { expect(p[i]!.links).toBeGreaterThan(500000); return; }
        expect(Math.abs(p[i]!.fahrt!.x), `${n} ${i} ${s}`).toBeLessThan(60);
        expect(Math.abs(p[i]!.fahrt!.y), `${n} ${i} ${s}`).toBeLessThan(60);
      });
    }
  });
  it('nehmen mit, wer darauf steht, und lassen ihn los, wenn sie verschwinden', () => {
    for (const n of NAMEN) {
      const z = neu(n), nr = 0;
      // Ohne Nachbarn in der Nähe, sonst hält er sich an deren Kante fest
      const passt = () => { const [a, ...rest] = orte(n, z.schritt); return a!.z === 0 && (a!.rest ?? 999) > 200 && rest.every((q) => q.z !== 0 || Math.abs(q.x - a!.x) > 3000); };
      while (!passt()) rechneSchritt(z, [still, still], ARENEN[n], W);
      const o = orte(n, z.schritt)[nr]!, k = z.kaempfer[0]!;
      Object.assign(k, { x: o.x, y: o.y + 80, vx: 0, vy: 0, boden: -1, kante: -1, lage: Lage.Luft });
      for (let i = 0; i < 100; i++) rechneSchritt(z, [still, still], ARENEN[n], W);
      const p = orte(n, z.schritt)[nr]!;
      expect(stelle(ARENEN[n], z).plattformen[k.boden]?.hoch, n).toBe(true);
      expect([Math.abs(k.x - p.x) < 60, Math.abs(k.y - p.y) < 60], n).toEqual([true, true]);
    }
  });
});
