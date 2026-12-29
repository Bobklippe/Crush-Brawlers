// Rechenkern fürs Balancing: spielt einen Kampf ohne Bild durch. Wird von `werkzeuge/balance.mjs` gebündelt und auf mehreren Kernen zugleich benutzt.
import { ARENEN, type ArenaName } from '../../src/regeln/arena';
import { denke } from '../../src/regeln/computer';
import { stelle } from '../../src/regeln/leuchtturm';
import { beobachte, neuesGedaechtnis, type Staerke } from '../../src/regeln/lernen';
import { merkeBild, neuerRueckblick, sieht } from '../../src/regeln/mensch';
import { neuesSpiel, Phase, rechneSchritt } from '../../src/regeln/spiel';
import { FIGUREN, type FigurWerte } from '../../src/regeln/werte';
import { kombo, stur, VARIANTEN } from './maschen';

export { kombo, VARIANTEN };

export const EIFER: Record<ArenaName, keyof FigurWerte> = { dachgarten: 'eiferDach', leuchtturm: 'eiferTurm', traummond: 'eiferMond', traeger: 'eiferSchiff', burgruine: 'eiferBurg' };
export const MODI: Record<string, number[]> = { duell: [0, 1], alle3: [0, 1, 2], alle4: [0, 1, 2, 3], alle5: [0, 1, 2, 3, 4], alle6: [0, 1, 2, 3, 4, 5], '2g2': [0, 0, 1, 1], '3g3': [0, 0, 0, 1, 1, 1], '2g2g2': [0, 0, 1, 1, 2, 2] };
export type Aenderung = Record<string, Partial<FigurWerte>>;
export interface Auftrag { a: ArenaName; m: string; w: string[]; st: Staerke; s: number; gleich: boolean; /** Wer davon wie ein Mensch verzögert sieht. Ohne Angabe alle, wenn `gleich`. */ mensch?: boolean[]; /** Der erste spielt stur diese Masche. */ stur?: string }
const HAERTE: Record<Staerke, 0 | 1 | 2 | 3> = { sehrleicht: 0, leicht: 1, mittel: 2, schwer: 3 };
const LAENGSTENS = 24000;

const lager = new Map<string, FigurWerte>();
let geaendert: Aenderung = {};
export function setze(x: Aenderung): void { geaendert = x; lager.clear(); }
/** `gleich`: Der Computer ist mit jeder Figur gleich angriffslustig. Nur so sieht man, wie stark die Figur selbst ist. */
function werte(f: string, gleich: boolean): FigurWerte {
  const k = f + gleich; let w = lager.get(k);
  if (!w) {
    const neu = { ...(FIGUREN[f as keyof typeof FIGUREN] as FigurWerte), ...geaendert[f] } as FigurWerte & Record<string, unknown>;
    if (gleich) { for (const e of Object.values(EIFER)) delete neu[e]; neu.eifer = 100; }
    lager.set(k, w = neu);
  }
  return w;
}

/** Spielt einen Kampf. `p` ist die siegreiche Partei, -1 heißt: nicht fertig geworden. */
export function kampf(q: Auftrag): { p: number; n: number } {
  const arena = ARENEN[q.a], teams = MODI[q.m]!, W = q.w.map((f) => werte(f, q.gleich)), z = neuesSpiel(arena, q.s, teams.length, { wind: true, teams, haerte: HAERTE[q.st] }), m = teams.map(() => neuesGedaechtnis(q.st));
  let n = 0;
  const r = neuerRueckblick(), schaut = teams.map((_, k) => q.mensch?.[k] ?? q.gleich);
  for (; n < LAENGSTENS && z.phase !== Phase.Vorbei; n++) {
    merkeBild(r, z);
    const e = rechneSchritt(z, teams.map((_, k) => {
      const v = schaut[k] ? sieht(r, z, k, q.st) : z, x = denke(v, k, arena, (q.s % 997) + k * 5, m[k], W[k], W);
      return k || !q.stur || z.phase !== 1 ? x : stur(q.stur, v, 0, stelle(arena, z), x);
    }), arena, W);
    m.forEach((g, k) => beobachte(g, z, e, k));
  }
  return { p: z.phase === Phase.Vorbei && z.sieger >= 0 ? teams[z.sieger]! : -1, n };
}

/** Alles, was die Voranalyse zum Vergleichen braucht. */
export function daten(): { figuren: Record<string, Record<string, unknown>>; arenen: Record<string, unknown> } {
  const figuren: Record<string, Record<string, unknown>> = {};
  for (const [f, w] of Object.entries(FIGUREN) as [string, FigurWerte][]) {
    const teile: Record<string, unknown> = { steckt: w.steckt }, koerper: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(w)) {
      if (k.startsWith('eifer')) teile[k] = v;
      else if (['angriffe', 'wuerfe', 'spezial'].includes(k)) (v as unknown[]).forEach((x, i) => { teile[`${k} ${i}`] = x; });
      else if (k !== 'steckt') koerper[k] = v;
    }
    figuren[f] = { ...teile, koerper };
  }
  return { figuren, arenen: ARENEN };
}
