// Sucht Kombos, die der Gegner nicht mehr unterbrechen kann, auch wenn er im Flug gegenlenkt.
// Aufruf: nach tests/zz_kombos.test.ts kopieren, mit vitest laufen lassen, danach wieder löschen. Ergebnis: pruefbilder/kombos.txt
import { writeFileSync } from 'node:fs';
import { it } from 'vitest';
import { spieleKombo, STARTER, FOLGEN } from './kombos';
const FIGUR = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'] as const;
it('kombos', () => {
  for (const figur of FIGUR) for (const gegen of FIGUR) {
  let aus = 'Je Zeile: Prozent des Gegners vor dem ersten Treffer, Zahl = Anteil der 9 Fälle (3 Lenkungen, 3 Reaktionszeiten)\n';
  const P = [0, 15, 30, 45, 60, 75, 90, 105];
  aus += ' '.repeat(28) + P.map((p) => String(p).padStart(5)).join('') + '\n';
  const quote = (s: string, f: string[], p: number) => { let n = 0; for (const l of [-1, 0, 1]) for (const r of [0, 3, 6]) if (spieleKombo(s, f, p, l, r, false, figur, gegen) === f.length) n++; return n; };
  const zeile = (s: string, f: string[]) => { const q = P.map((p) => quote(s, f, p)); if (Math.max(...q) >= 5) aus += [s, ...f].join(' > ').padEnd(28) + q.map((n) => String(n).padStart(5)).join('') + '\n'; return Math.max(...q); };
  for (const s of Object.keys(STARTER)) for (const f of Object.keys(FOLGEN)) if (zeile(s, [f]) >= 5) for (const g of Object.keys(FOLGEN)) zeile(s, [f, g]);
  writeFileSync(`pruefbilder/kombos-${figur}-${gegen}.txt`, aus);
  }
}, 600000);
