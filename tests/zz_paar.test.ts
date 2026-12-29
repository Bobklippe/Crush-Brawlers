import { it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { DACHGARTEN, LEUCHTTURM, TRAUMMOND, TRAEGER } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis } from '../src/regeln/lernen';
import { neuesSpiel, Phase, rechneSchritt } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';
const N = Number(process.env.N ?? 40), A = { dach: DACHGARTEN, turm: LEUCHTTURM, mond: TRAUMMOND, schiff: TRAEGER }, nur = (process.env.ARENA ?? 'dach').split(',') as (keyof typeof A)[];
it('paar', () => {
  const aus: string[] = [];
  for (const ort of nur) for (const s of ['leicht', 'mittel', 'schwer'] as const) {
    const teile: string[] = [];
    for (const g of ['tilda', 'onno', 'adnaya'] as const) {
      let siege = 0, zeit = 0, flug = 0; const d: Record<number, number> = {};
      for (let r = 0; r < N; r++) {
        const ich = r & 1, W = ich ? [FIGUREN[g], FIGUREN.kai] : [FIGUREN.kai, FIGUREN[g]], z = neuesSpiel(A[ort], 900 + r * 37, 2, { wind: true }), m = [neuesGedaechtnis(s), neuesGedaechtnis(s)];
        for (let i = 0; i < 24000 && z.phase !== Phase.Vorbei; i++) {
          const e = rechneSchritt(z, [denke(z, 0, A[ort], r, m[0], W[0]), denke(z, 1, A[ort], r, m[1], W[1])], A[ort], W);
          for (const x of e) if (x.art === 'treffer' && x.von === ich) d[x.angriff] = (d[x.angriff] ?? 0) + 1;
          beobachte(m[0]!, z, e, 0); beobachte(m[1]!, z, e, 1); zeit++; flug += z.kaempfer[ich]!.fliegt;
        }
        if (z.sieger === ich) siege++;
      }
      teile.push(`${g} ${(siege * 100 / N).toFixed(0)}% (${(zeit / N / 48).toFixed(0)}s, Flug ${(flug * 100 / zeit).toFixed(0)}%${process.env.D ? ' ' + JSON.stringify(d) : ''})`);
    }
    aus.push(`${ort} ${s.padEnd(6)} ${teile.join(' | ')}`); writeFileSync(`.werkzeuge/paar_${nur.join('-')}.txt`, aus.join('\n') + '\n');
  }
}, 1800000);
