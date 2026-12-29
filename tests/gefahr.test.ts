import { describe, expect, it } from 'vitest';
import { BURGRUINE, DACHGARTEN, LEUCHTTURM, TRAEGER, TRAUMMOND, type Arena } from '../src/regeln/arena';
import { istNacht } from '../src/regeln/burg';
import { neuesSpiel, rechneSchritt } from '../src/regeln/spiel';
import { Teil, teilVon } from '../src/regeln/traeger';
import { FIGUREN } from '../src/regeln/werte';

const ARTEN: Record<string, [Arena, (z: ReturnType<typeof neuesSpiel>) => boolean]> = {
  Dachgarten: [DACHGARTEN, (z) => z.windLage === 2], Leuchtturm: [LEUCHTTURM, (z) => z.flutLage === 2], Traummond: [TRAUMMOND, (z) => z.schwebeLage === 2],
  Schiff: [TRAEGER, (z) => teilVon(z) === Teil.Sonne || teilVon(z) === Teil.Rollt], Burgruine: [BURGRUINE, istNacht],
};
/** Sechs Minuten Kampf: wie viel Prozent der Zeit Gefahr herrscht, wie oft sie kam und wie lange sie im Schnitt dauerte. */
function miss([arena, da]: (typeof ARTEN)[string], haerte: number): { anteil: number; oft: number; lang: number } {
  const z = neuesSpiel(arena, 77, 2, { wind: true, haerte }), n = 48 * 360; let summe = 0, oft = 0, vor = false;
  for (let i = 0; i < n; i++) {
    z.kaempfer.forEach((k, j) => Object.assign(k, { leben: 3, prozent: 0, schutz: 9, x: j ? 3500 : -3500, y: arena.mond ? 3000 : 6500, vx: 0, vy: 0, amEnde: 0 }));
    rechneSchritt(z, [], arena, [FIGUREN.tilda, FIGUREN.onno]);
    const jetzt = da(z); if (jetzt) summe++; if (jetzt && !vor) oft++; vor = jetzt;
  }
  return { anteil: (summe * 100) / n, oft, lang: summe / Math.max(1, oft) / 48 };
}

describe('Gefahren je Schwierigkeitsgrad', () => {
  for (const [name, a] of Object.entries(ARTEN)) it(`${name}: auch ganz leicht oft und lange, nach oben mehr`, () => {
    const m = [0, 1, 2, 3].map((h) => miss(a, h));
    if (process.env.ZEIG) console.log(name, m.map((q) => `${q.anteil.toFixed(0)}% ${q.oft}x ${q.lang.toFixed(0)}s`).join(' | '));
    expect(m[0]!.anteil).toBeGreaterThan(25); expect(m[0]!.lang).toBeGreaterThan(18); expect(m[0]!.oft).toBeGreaterThanOrEqual(3);
    for (let h = 1; h < 4; h++) expect(m[h]!.anteil).toBeGreaterThan(m[h - 1]!.anteil);
    expect(m[3]!.anteil).toBeLessThan(68);
  }, 30000);
});
