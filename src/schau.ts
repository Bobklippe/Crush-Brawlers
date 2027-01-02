/** „Nur Computer“: Besetzung eines Kampfes, bei dem alle nur zuschauen. Gespeichert mit den Einstellungen, angezeigt in `oberflaeche.ts`. */
import { LERNEN, type Staerke } from './regeln/lernen';

export const SCHAU_MIN = 2, SCHAU_MAX = 6, SCHAUTEAMS = 3;
/** Zuschautempo in Prozent. */
export const SCHAUTEMPI = [100, 200, 300, 50] as const;
export interface Schauplatz<F extends string = string> { figur: F; staerke: Staerke; team: number }
/** Es bleiben immer sechs Plätze gemerkt, auch wenn gerade weniger kämpfen. */
export interface Schau<F extends string = string> { zahl: number; teams: boolean; plaetze: Schauplatz<F>[] }

export function neueSchau<F extends string>(figuren: readonly F[]): Schau<F> {
  return { zahl: 4, teams: false, plaetze: Array.from({ length: SCHAU_MAX }, (_, i) => ({ figur: figuren[i % figuren.length]!, staerke: 'mittel', team: i % 2 })) };
}

/** In Teams müssen sich mindestens zwei Seiten gegenüberstehen, sonst wäre der Kampf sofort vorbei. */
export function ordneTeams<F extends string>(s: Schau<F>): Schau<F> {
  const t = s.plaetze.slice(0, s.zahl).map((p) => p.team);
  if (new Set(t).size > 1) return s;
  return { ...s, plaetze: s.plaetze.map((p, i) => (i === s.zahl - 1 ? { ...p, team: (p.team + 1) % SCHAUTEAMS } : p)) };
}

export function stelleZahl<F extends string>(s: Schau<F>, zahl: number): Schau<F> {
  return ordneTeams({ ...s, zahl: Math.min(SCHAU_MAX, Math.max(SCHAU_MIN, zahl)) });
}

/** Der Platz kommt ins nächste Team, bei dem noch zwei Seiten übrig bleiben. */
export function wechsleTeam<F extends string>(s: Schau<F>, platz: number): Schau<F> {
  for (let n = 1; n < SCHAUTEAMS; n++) {
    const plaetze = s.plaetze.map((p, i) => (i === platz ? { ...p, team: (p.team + n) % SCHAUTEAMS } : p));
    if (new Set(plaetze.slice(0, s.zahl).map((p) => p.team)).size > 1) return { ...s, plaetze };
  }
  return s;
}

/** Farbe je Kämpfer: in Teams die des Teams, sonst für jeden eine eigene. */
export const schaufarben = (s: Schau): number[] => s.plaetze.slice(0, s.zahl).map((p, i) => (s.teams ? p.team : i));

/** Gleiche Crushes werden durchgezählt: Tilda 1, Tilda 2. */
export function schaunamen(namen: readonly string[]): string[] {
  return namen.map((n, i) => (namen.filter((m) => m === n).length > 1 ? `${n} ${namen.slice(0, i + 1).filter((m) => m === n).length}` : n));
}

/** Gespeichertes prüfen, Unbrauchbares durch die Vorgabe ersetzen. */
export function gueltigeSchau<F extends string>(roh: unknown, figuren: readonly F[]): Schau<F> {
  const neu = neueSchau(figuren), r = roh as Partial<Schau> | null | undefined;
  if (!r || typeof r !== 'object' || !Array.isArray(r.plaetze)) return neu;
  const alt: unknown[] = r.plaetze;
  const plaetze = neu.plaetze.map((p, i) => {
    const q = alt[i] as Partial<Schauplatz> | null | undefined;
    return {
      figur: figuren.find((f) => f === q?.figur) ?? p.figur,
      staerke: (Object.keys(LERNEN) as Staerke[]).find((s) => s === q?.staerke) ?? p.staerke,
      team: Number.isInteger(q?.team) && q!.team! >= 0 && q!.team! < SCHAUTEAMS ? q!.team! : p.team,
    };
  });
  return stelleZahl({ zahl: 0, teams: r.teams === true, plaetze }, Number.isInteger(r.zahl) ? r.zahl! : neu.zahl);
}
