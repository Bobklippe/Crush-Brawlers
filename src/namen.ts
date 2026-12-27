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

/** Kleiner als gut die Hälfte wird die Schrift nicht, sonst liest es niemand mehr. Dann kürzen drei Punkte. */
const KLEINSTE = 0.55;
/** Macht die Schrift eines Namens so klein, dass er in eine Zeile passt. */
function passeEin(e: HTMLElement): void {
  const n = e.querySelector<HTMLElement>(':scope > bdi');
  if (!n) return;
  n.style.fontSize = '';
  if (n.clientWidth && n.scrollWidth > n.clientWidth) n.style.fontSize = `${Math.max(KLEINSTE, Math.floor((n.clientWidth / n.scrollWidth) * 97) / 100)}em`;
  breite.set(e, e.clientWidth);
}
const breite = new WeakMap<Element, number>();
const waechter = new ResizeObserver((l) => { for (const { target } of l) if (breite.get(target) !== target.clientWidth) passeEin(target as HTMLElement); });
// Lädt eine Schrift erst später, stimmen die Breiten nicht mehr
document.fonts.addEventListener('loadingdone', () => document.querySelectorAll<HTMLElement>('.schild').forEach(passeEin));

/**
 * Schreibt einen Namen, immer in eine Zeile, das Kürzel darüber. Mit `neben` steht es links davor, für Clannamen und Chats.
 * Namen dürfen fast alles enthalten, deshalb immer als reiner Text.
 */
export function schreibeName<E extends HTMLElement>(e: E, name: string, clan?: Kuerzel | null, neben = false): E {
  delete e.dataset.text;
  e.classList.add('schild');
  e.classList.toggle('neben', neben);
  const n = document.createElement('bdi');
  n.textContent = name;
  e.replaceChildren(...(clan ? [kuerzel(clan)] : []), n);
  // Neu beobachten heißt: gleich einmal messen, sobald es im Bild steht
  breite.delete(e);
  waechter.unobserve(e);
  waechter.observe(e);
  return e;
}

/** Setzt Namen in einen Satz ein. Als Funktion, weil Zeichen wie `$&` sonst eine Sonderbedeutung hätten. */
export const einsetzen = (satz: string, ...namen: string[]): string => satz.replace(/\{\}/g, () => namen.shift() ?? '');
