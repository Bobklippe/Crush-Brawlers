import '@fontsource/orbitron/latin-900.css';
import '@fontsource/pirata-one/latin-400.css';
import '@fontsource/permanent-marker/latin-400.css';
import '@fontsource/press-start-2p/latin-400.css';

/** Kürzel eines Clans. Es steht überall links vom Namen, in der Farbe und Schrift, die der Clan gewählt hat. */
export interface Kuerzel { kuerzel: string; farbe: number; schrift: number }

/** Alle auf Dunkel gut lesbar. Anzahl und Reihenfolge kennt auch `server/liste.js`. */
export const CLANFARBEN = ['#ffc861', '#ff6b57', '#ff8f3f', '#fff06a', '#8df26d', '#35e0b0', '#4fd8ff', '#7fa8ff', '#b78bff', '#ff7ae0', '#ffffff', '#c9d2e3'] as const;
/** Die Schriften lädt der Browser erst, wenn jemand sie wirklich benutzt. Fehlt ein Zeichen, springt die normale ein. */
export const CLANSCHRIFTEN = ['fett', 'technik', 'gotisch', 'pinsel', 'pixel', 'schlicht'] as const;

export function kuerzel(c: Kuerzel): HTMLElement {
  const e = document.createElement('b');
  e.className = `kuerzel s-${CLANSCHRIFTEN[c.schrift] ?? 'fett'}`;
  e.style.color = CLANFARBEN[c.farbe] ?? CLANFARBEN[0];
  e.textContent = c.kuerzel;
  return e;
}

/** Schreibt einen Spielernamen samt Kürzel. Namen dürfen fast alles enthalten, deshalb immer als reiner Text. */
export function schreibeName<E extends HTMLElement>(e: E, name: string, clan?: Kuerzel | null): E {
  delete e.dataset.text;
  const n = document.createElement('bdi');
  n.textContent = name;
  e.replaceChildren(...(clan ? [kuerzel(clan)] : []), n);
  return e;
}

/** Setzt Namen in einen Satz ein. Als Funktion, weil Zeichen wie `$&` sonst eine Sonderbedeutung hätten. */
export const einsetzen = (satz: string, ...namen: string[]): string => satz.replace(/\{\}/g, () => namen.shift() ?? '');
