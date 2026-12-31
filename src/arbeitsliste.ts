import type { Dauer } from './restzeit';

/** Ein Punkt unter „In Bearbeitung“. `kam`: wann die Idee oder der Umbau dazukam. Ein älterer Server schickt `art` und `kam` nicht. */
export interface Arbeitspunkt { de: string; en: string; mehrDe?: string; mehrEn?: string; dauer?: Dauer; art?: 'idee' | 'umbau'; kam?: number }
export const ORDNUNGEN = ['zeit', 'art', 'dauer'] as const;
export type Ordnung = (typeof ORDNUNGEN)[number];

/** Sucht in Zeile und Langform der gezeigten Sprache, jedes Wort muss vorkommen. Danach sortiert, bei Gleichstand gilt der Zeitpunkt. */
export function ordne(punkte: readonly Arbeitspunkt[], suche: string, ordnung: Ordnung, sprache: 'de' | 'en'): Arbeitspunkt[] {
  const worte = suche.toLocaleLowerCase(sprache).split(/\s+/).filter(Boolean);
  const treffer = punkte.filter((p) => { const t = `${p[sprache]} ${(sprache === 'de' ? p.mehrDe : p.mehrEn) ?? ''}`.toLocaleLowerCase(sprache); return worte.every((w) => t.includes(w)); });
  // Ohne Schätzung ans Ende. Eine feste große Zahl, denn Unendlich minus Unendlich lässt sich nicht vergleichen
  const wert = (p: Arbeitspunkt) => (ordnung === 'art' ? (p.art === 'idee' ? 1 : 0) : ordnung === 'dauer' ? p.dauer?.bis ?? 1e9 : 0);
  return treffer.sort((a, b) => wert(a) - wert(b) || (a.kam ?? 0) - (b.kam ?? 0));
}
