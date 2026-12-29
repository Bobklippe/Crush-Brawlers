// Misst, wie stark die Schwierigkeitsgrade gegen nachgestellte Menschen sind. Zum Benutzen als `tests/zz_staerke.test.ts`
// kopieren, `npx vitest run tests/zz_staerke.test.ts` starten, Ergebnis steht in `.werkzeuge/staerke.txt`. Danach löschen.
import { it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke, KOENNEN } from '../src/regeln/computer';
import { beobachte, LERNEN, neuesGedaechtnis, wurf, type Staerke } from '../src/regeln/lernen';
import { neuesSpiel, Phase, rechneSchritt } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';
import { greifer, mauerer, seitschlag, sprungtritt, traege, uppercut, werfer, type Masche } from './maschen';

/** Wechselt alle zwei Sekunden die Spielweise, reagiert verspätet und steht manchmal nur da. */
const mensch = (spaet: number, pause: number, saat: number): Masche => {
  const arten = [seitschlag, sprungtritt, uppercut, greifer, seitschlag, mauerer, werfer].map((m) => traege(m, spaet));
  return (z, a) => {
    const e = arten.map((m) => m(z, a))[wurf((z.schritt / 96 | 0) + saat, 3, arten.length)]!;
    const k = z.kaempfer[0]!;
    return k.boden >= 0 && wurf((z.schritt / 24 | 0) + saat, 5, 100) < pause ? { x: 0, y: 0, tasten: 0 } : e;
  };
};
export const MENSCHEN = { anfaenger: [18, 50], geuebt: [12, 20] } as const;
function miss(stufe: Staerke, wer: keyof typeof MENSCHEN, runden: number) {
  let teilt = 0, steckt = 0, zeit = 0, siege = 0;
  for (let r = 0; r < runden; r++) {
    const s = 300 + r * 41, [spaet, pause] = MENSCHEN[wer], m = mensch(spaet, pause, s);
    const W = [r & 1 ? FIGUREN.onno : FIGUREN.tilda, r & 2 ? FIGUREN.onno : FIGUREN.tilda], g = neuesGedaechtnis(stufe), z = neuesSpiel(DACHGARTEN, s, 2);
    for (let i = 0; i < 20000 && z.phase !== Phase.Vorbei; i++) {
      const e = rechneSchritt(z, [m(z, DACHGARTEN), denke(z, 1, DACHGARTEN, s, g, W[1])], DACHGARTEN, W);
      for (const x of e) if (x.art === 'treffer') { if (x.von === 1) teilt += x.schaden; else steckt += x.schaden; }
      beobachte(g, z, e, 1);
      if (z.phase === Phase.Kampf) zeit++;
    }
    if (z.sieger === 0) siege++;
  }
  return { teilt: teilt * 2880 / zeit, steckt: steckt * 2880 / zeit, mensch: siege * 100 / runden };
}
type K = (typeof KOENNEN)['leicht'];
const ALT = structuredClone(KOENNEN), ALTL = structuredClone(LERNEN);
/** Abschwächung zum Ausprobieren: Faktor auf Können und Lernen, zusätzliches Stehenbleiben. */
const FASSUNGEN: Record<string, (k: K, l: (typeof LERNEN)['leicht'], s: Staerke) => void> = {
  jetzt: () => undefined,
};
it('staerke', () => {
  const aus: string[] = [];
  for (const [name, f] of Object.entries(FASSUNGEN)) for (const s of ['sehrleicht', 'leicht', 'mittel', 'schwer'] as const) {
    Object.assign(KOENNEN[s], ALT[s]); Object.assign(LERNEN[s], ALTL[s]);
    f(KOENNEN[s], LERNEN[s], s);
    aus.push(`${name.padEnd(12)} ${s.padEnd(7)}` + (Object.keys(MENSCHEN) as (keyof typeof MENSCHEN)[]).map((w) => { const m = miss(s, w, 60); return `${w}: teilt ${m.teilt.toFixed(0)} steckt ${m.steckt.toFixed(0)} Mensch gewinnt ${m.mensch.toFixed(0)}%`; }).join(' | '));
  }
  writeFileSync('.werkzeuge/staerke.txt', aus.join('\n') + '\n');
}, 110000);
