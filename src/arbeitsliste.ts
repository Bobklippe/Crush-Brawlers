import type { Dauer } from './restzeit';

/** Ein Punkt unter „In Bearbeitung“. `kam`: wann die Idee oder der Umbau dazukam. Ein älterer Server schickt `art` und `kam` nicht. */
export interface Arbeitspunkt { de: string; en: string; mehrDe?: string; mehrEn?: string; dauer?: Dauer; art?: 'idee' | 'umbau' | 'news'; kam?: number; /** Vom Clan-Chef angeheftet, steht bei jeder Ordnung oben. */ fest?: boolean; /** Eine PDF auf dem Team-Server mit ihrem Titel. */ blatt?: { pfad: string; de: string; en: string } }
/** Das Stichwort eines Punkts für die Überzeile: ohne „Neu:“ davor und ohne Erklärung dahinter. */
export const stichwort = (kurz: string): string => kurz.replace(/^(Neu|New|Fertig|Done|Danach|Next|Bitte testen|Please test): /, '').split(/: |, /)[0]!;
/** Angeheftetes steht frei oben, alles andere unter „Fortschritt“ oder „Ideen“. Die Ordnung der Punkte bleibt, nur „Art“ dreht auch die Gruppen. */
export function gruppiere(geordnet: readonly Arbeitspunkt[], ordnung: Ordnung): { frei: Arbeitspunkt[]; gruppen: { art: 'umbau' | 'idee'; punkte: Arbeitspunkt[] }[] } {
  const frei = geordnet.filter((p) => p.fest), rest = geordnet.filter((p) => !frei.includes(p));
  const arten: ('umbau' | 'idee')[] = ordnung === 'artab' ? ['idee', 'umbau'] : ['umbau', 'idee'];
  return { frei, gruppen: arten.map((art) => ({ art, punkte: rest.filter((p) => (p.art === 'idee') === (art === 'idee')) })).filter((g) => g.punkte.length > 0) };
}
/** Das grüne Feld „Jetzt gerade“: was gerade besprochen wird und läuft, darunter die letzten Schritte, der neueste zuerst. */
export interface Jetzt { lage: 'laeuft' | 'wartet' | 'pause'; de: string; en: string; zeit: number; mehrDe?: string; mehrEn?: string; dauer?: Dauer; verlauf: { de: string; en: string; zeit: number }[] }
/** „gerade eben“, „vor 5 Minuten“, „vor 3 Stunden“ */
export function vorWieLange(zeit: number, sprache: 'de' | 'en', jetzt: number): string {
  const m = Math.floor(Math.max(0, jetzt - zeit) / 60_000);
  if (m < 1) return sprache === 'de' ? 'gerade eben' : 'just now';
  const f = new Intl.RelativeTimeFormat(sprache);
  return m < 60 ? f.format(-m, 'minute') : m < 1440 ? f.format(-Math.floor(m / 60), 'hour') : f.format(-Math.floor(m / 1440), 'day');
}
/** Eine Anleitung mit Bildern als PDF auf dem Team-Server, für das Fenster „Anleitungen“. */
export interface Anleitung { de: string; en: string; mehrDe: string; mehrEn: string; pfad: string }
/** Jede Ordnung in beide Richtungen, `ab` ist die umgekehrte. */
export const ORDNUNGEN = ['zeit', 'zeitab', 'art', 'artab', 'dauer', 'dauerab'] as const;
export type Ordnung = (typeof ORDNUNGEN)[number];

/** Sucht in Zeile und Langform der gezeigten Sprache, jedes Wort muss vorkommen. Danach sortiert, bei Gleichstand gilt der Zeitpunkt. */
export function ordne(punkte: readonly Arbeitspunkt[], suche: string, ordnung: Ordnung, sprache: 'de' | 'en'): Arbeitspunkt[] {
  const worte = suche.toLocaleLowerCase(sprache).split(/\s+/).filter(Boolean);
  const treffer = punkte.filter((p) => { const t = `${p[sprache]} ${(sprache === 'de' ? p.mehrDe : p.mehrEn) ?? ''}`.toLocaleLowerCase(sprache); return worte.every((w) => t.includes(w)); });
  const r = ordnung.endsWith('ab') ? -1 : 1, zeit = (p: Arbeitspunkt) => p.kam ?? 0;
  // Ohne Schätzung in beiden Richtungen ans Ende. Eine feste große Zahl, denn Unendlich minus Unendlich lässt sich nicht vergleichen
  const wert = (p: Arbeitspunkt) => (ordnung.startsWith('art') ? (p.art === 'idee' ? r : -r) : ordnung.startsWith('dauer') ? (p.dauer ? r * p.dauer.bis : 1e9) : r * zeit(p));
  return treffer.sort((a, b) => Number(!!b.fest) - Number(!!a.fest) || wert(a) - wert(b) || zeit(a) - zeit(b));
}
