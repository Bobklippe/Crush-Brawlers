// Misst die Siege einer Figur (FIG=sojina) gegen alle anderen. Aufruf: nach tests/zz_paar.test.ts kopieren, dann ARENA=dach,turm,mond,schiff,burg N=150 npx vitest run tests/zz_paar.test.ts
// D=1 zeigt die Treffer je Angriff, X='{"eiferDach":[90,90,90]}' probiert Werte aus. Ergebnis: .werkzeuge/paar_*.txt, die Kopie danach löschen
import { it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { BURGRUINE, DACHGARTEN, LEUCHTTURM, TRAUMMOND, TRAEGER } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis } from '../src/regeln/lernen';
import { neuesSpiel, Phase, rechneSchritt } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';
const N = Number(process.env.N ?? 40), A = { dach: DACHGARTEN, turm: LEUCHTTURM, mond: TRAUMMOND, schiff: TRAEGER, burg: BURGRUINE }, nur = (process.env.ARENA ?? 'dach').split(',') as (keyof typeof A)[];
const FIG = (process.env.FIG ?? 'sojina') as keyof typeof FIGUREN, GEGNER = (['tilda', 'onno', 'adnaya', 'kai', 'sojina'] as const).filter((f) => f !== FIG);
const X = JSON.parse(process.env.X ?? '{}'); Object.assign(FIGUREN[FIG], X);
// ALLE='{"tilda":{"eiferBurg":[90,90,90]}}' ändert mehrere Figuren zugleich
for (const [f, w] of Object.entries(JSON.parse(process.env.ALLE ?? '{}'))) Object.assign(FIGUREN[f as keyof typeof FIGUREN], w);
it('paar', () => {
  const aus: string[] = [];
  for (const ort of nur) for (const s of ['leicht', 'mittel', 'schwer'] as const) {
    const teile: string[] = [];
    for (const g of GEGNER) {
      let siege = 0, zeit = 0, flug = 0; const tod = [[0, 0, 0], [0, 0, 0]]; const d: Record<number, number> = {}, d2: Record<number, number> = {}, raus: Record<number, number> = {}, raus2: Record<number, number> = {}; let letzt = [-1, -1];
      for (let r = 0; r < N; r++) {
        const ich = r & 1, W = ich ? [FIGUREN[g], FIGUREN[FIG]] : [FIGUREN[FIG], FIGUREN[g]], z = neuesSpiel(A[ort], 900 + r * 37, 2, { wind: true, haerte: { leicht: 1, mittel: 2, schwer: 3 }[s] }), m = [neuesGedaechtnis(s), neuesGedaechtnis(s)];
        const zul = [-999, -999], leb = [0, 0], vor = [0, 0];
        for (let i = 0; i < 24000 && z.phase !== Phase.Vorbei; i++) {
          const e = rechneSchritt(z, [denke(z, 0, A[ort], r, m[0], W[0]), denke(z, 1, A[ort], r, m[1], W[1])], A[ort], W);
          for (const x of e) if (x.art === 'treffer' && x.von === ich) d[x.angriff] = (d[x.angriff] ?? 0) + 1;
          for (const x of e) if (x.art === 'treffer') { zul[x.wer] = i; letzt[x.wer] = x.angriff; if (x.von === 1 - ich) d2[x.angriff] = (d2[x.angriff] ?? 0) + 1; }
          z.kaempfer.forEach((k, w) => { if (k.leben < leb[w]!) { const t = tod[w === ich ? 0 : 1]!; t[0]!++; { const r = w === ich ? raus2 : raus; r[letzt[w]!] = (r[letzt[w]!] ?? 0) + 1; } t[1]! += vor[w]!; if (i - zul[w]! > 100) t[2]!++; } leb[w] = k.leben; vor[w] = k.prozent; });
          beobachte(m[0]!, z, e, 0); beobachte(m[1]!, z, e, 1); zeit++; flug += z.kaempfer[ich]!.fliegt;
        }
        if (z.sieger === ich) siege++;
      }
      teile.push(`${g} ${(siege * 100 / N).toFixed(0)}% (${(zeit / N / 48).toFixed(0)}s, tot ${tod.map((t) => `${t[0]}/${(t[1]! / t[0]!).toFixed(0)}%/selbst${t[2]}`).join(' gegen ')}, Flug ${(flug * 100 / zeit).toFixed(0)}%${process.env.D ? ' ' + JSON.stringify(d) + ' ER ' + JSON.stringify(d2) + ' RAUS ' + JSON.stringify(raus) + ' ER ' + JSON.stringify(raus2) : ''})`);
    }
    aus.push(`${ort} ${s.padEnd(6)} ${teile.join(' | ')}`); writeFileSync(`.werkzeuge/paar_${process.env.NAME ?? ''}${nur.join('-')}.txt`, aus.join('\n') + '\n');
  }
}, 1800000);
