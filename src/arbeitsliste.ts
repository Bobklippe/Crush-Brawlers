import type { Dauer } from './restzeit';

/** Ein Punkt unter „In Bearbeitung“. `kam`: wann die Idee oder der Umbau dazukam. Ein älterer Server schickt `art` und `kam` nicht. */
export interface Arbeitspunkt { de: string; en: string; mehrDe?: string; mehrEn?: string; dauer?: Dauer; art?: 'idee' | 'umbau' | 'news'; kam?: number; /** Vom Clan-Chef angeheftet, steht bei jeder Ordnung oben. */ fest?: boolean; /** Eine PDF auf dem Team-Server mit ihrem Titel. */ blatt?: { pfad: string; de: string; en: string } }
/** Jede Ordnung in beide Richtungen, `ab` ist die umgekehrte. */
export const ORDNUNGEN = ['zeit', 'zeitab', 'art', 'artab', 'dauer', 'dauerab'] as const;
export type Ordnung = (typeof ORDNUNGEN)[number];

/** Sucht in Zeile und Langform der gezeigten Sprache, jedes Wort muss vorkommen. Danach sortiert, bei Gleichstand gilt der Zeitpunkt. */
export function ordne(punkte: readonly Arbeitspunkt[], suche: string, ordnung: Ordnung, sprache: 'de' | 'en'): Arbeitspunkt[] {
  const worte = suche.toLocaleLowerCase(sprache).split(/\s+/).filter(Boolean);
  const treffer = punkte.filter((p) => { const t = `${p[sprache]} ${(sprache === 'de' ? p.mehrDe : p.mehrEn) ?? ''}`.toLocaleLowerCase(sprache); return worte.every((w) => t.includes(w)); });
  const r = ordnung.endsWith('ab') ? -1 : 1, zeit = (p: Arbeitspunkt) => p.kam ?? 0;
  // Ohne Schätzung in beiden Richtungen ans Ende. Eine feste große Zahl, denn Unendlich minus Unendlich lässt sich nicht vergleichen
  const wert = (p: Arbeitspunkt) => (ordnung.startsWith('art') ? (p.art === 'idee' ? r : p.art === 'news' ? 0 : -r) : ordnung.startsWith('dauer') ? (p.dauer ? r * p.dauer.bis : 1e9) : r * zeit(p));
  return treffer.sort((a, b) => Number(!!b.fest) - Number(!!a.fest) || wert(a) - wert(b) || zeit(a) - zeit(b));
}
