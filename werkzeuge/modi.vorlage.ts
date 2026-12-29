// Misst, wie oft jede Figur in jedem Modus gewinnt, geteilt durch das, was fair wäre (100 = genau fair).
// Aufruf: nach tests/zz_modi.test.ts kopieren, dann ARENA=dach N=200 STUFE=mittel npx vitest run tests/zz_modi.test.ts
// Ergebnis: .werkzeuge/modi_<arena>.txt, die Kopie danach löschen. X='{"tilda":[100,90,95,100,100]}' probiert `steckt` aus
import { it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { BURGRUINE, DACHGARTEN, LEUCHTTURM, TRAUMMOND, TRAEGER } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis } from '../src/regeln/lernen';
import { neuesSpiel, Phase, rechneSchritt } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';
const A = { dach: DACHGARTEN, turm: LEUCHTTURM, mond: TRAUMMOND, schiff: TRAEGER, burg: BURGRUINE }, ort = (process.env.ARENA ?? 'dach') as keyof typeof A;
const N = Number(process.env.N ?? 100), stufe = (process.env.STUFE ?? 'mittel') as 'leicht' | 'mittel' | 'schwer', F = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'] as const;
const MODI: Record<string, number[]> = { alle2: [0, 1], alle3: [0, 1, 2], alle4: [0, 1, 2, 3], alle5: [0, 1, 2, 3, 4], alle6: [0, 1, 2, 3, 4, 5], '2g2': [0, 0, 1, 1], '3g3': [0, 0, 0, 1, 1, 1], '2g2g2': [0, 0, 1, 1, 2, 2] };
for (const [f, steckt] of Object.entries(JSON.parse(process.env.X ?? '{}'))) Object.assign(FIGUREN[f as keyof typeof FIGUREN], { steckt });
it('modi', () => {
  const aus: string[] = [], nur = process.env.MODI?.split(',');
  for (const [name, teams] of Object.entries(MODI)) {
    if (nur && !nur.includes(name)) continue;
    const da: Record<string, number> = {}, siege: Record<string, number> = {}; let zeit = 0, offen = 0;
    for (let r = 0; r < N; r++) {
      // Reihum gemischt: Jede Figur kommt gleich oft vor und steht auf jedem Platz
      let s = r * 7919 + 13; const topf = [...F]; for (let i = topf.length - 1; i > 0; i--) { s = (s * 1103 + 12345) % 1000003; const j = s % (i + 1); [topf[i], topf[j]] = [topf[j]!, topf[i]!]; }
      const wer = teams.map((_, i) => topf[i % 5]!), W = wer.map((f) => FIGUREN[f]), z = neuesSpiel(A[ort], 500 + r * 37, teams.length, { wind: true, teams, haerte: { leicht: 1, mittel: 2, schwer: 3 }[stufe] }), m = teams.map(() => neuesGedaechtnis(stufe));
      let i = 0;
      for (; i < 24000 && z.phase !== Phase.Vorbei; i++) { const e = rechneSchritt(z, teams.map((_, k) => denke(z, k, A[ort], r + k * 5, m[k], W[k])), A[ort], W); m.forEach((g, k) => beobachte(g, z, e, k)); }
      zeit += i; if (z.phase !== Phase.Vorbei || z.sieger < 0) { offen++; continue; }
      wer.forEach((f, k) => { da[f] = (da[f] ?? 0) + 1; if (teams[k] === teams[z.sieger]) siege[f] = (siege[f] ?? 0) + 1; });
    }
    const fair = 1 / new Set(teams).size;
    aus.push(`${ort} ${name.padEnd(6)} ${F.map((f) => `${f} ${Math.round((siege[f] ?? 0) / (da[f] ?? 1) / fair * 100)}`).join(' ')} | ${(zeit / N / 48).toFixed(0)}s offen ${offen}`);
    writeFileSync(`.werkzeuge/modi_${ort}.txt`, aus.join('\n') + '\n');
  }
}, 3600000);
