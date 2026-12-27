import { anstoessig, wieLatein } from './filter.js';

// Punktzahl für die Spielstärke nach Elo. Jede Figur hat ihre eigene, alle beginnen bei 1000.
export const START = 1000;
export const TIEFSTE = 100;

/** Neue Punktzahlen nach einem Kampf. `heute`: so oft haben die beiden heute schon gewertet gespielt. */
export function werte(sieger, verlierer, heute = 0) {
  // Immer wieder derselbe Gegner bringt weniger, damit sich niemand Punkte zuschieben kann
  const mal = heute >= 10 ? 0 : heute >= 5 ? 0.5 : 1;
  const erwartet = 1 / (1 + 10 ** ((verlierer.punkte - sieger.punkte) / 400));
  const k = (s) => (s.siege + s.niederlagen < 10 ? 48 : 32) * mal;
  const plus = Math.round(k(sieger) * (1 - erwartet)), minus = Math.round(k(verlierer) * (1 - erwartet));
  return [sieger.punkte + plus, Math.max(TIEFSTE, verlierer.punkte - minus)];
}

const GESPERRT = ['admin', 'administrator', 'moderator', 'system', 'server', 'crushbrawlers', 'hensokai', 'hensokaigames', 'bobklippe', 'computer', 'gegner', 'opponent', 'you', 'du'];
const KUERZEL_GESPERRT = ['kkk', 'nsu', 'ss', 'sa'];
/** Die eigene Firma dürfen Clans im Namen tragen, einzelne Spieler nicht. */
const FIRMA = ['hensokai', 'hensokaigames'];
export const NAME_LAENGE = 24;
/** Heißt dieser Clan wie die Firma? Davon gibt es nur einen, das ist das Entwicklerteam. */
export const istFirma = (name) => FIRMA.includes(schlicht(name));
/** Vergebene Begriffe: nicht anstößig, aber niemand soll sich als Spielleitung oder Firma ausgeben. */
export const istGesperrt = (roh, clan = false) => typeof roh === 'string' && roh.length <= 200 && GESPERRT.includes(schlicht(roh)) && !(clan && istFirma(roh));

/** Einheitliche Form zum Vergleichen: „Max 1“, „max1“ und „MAX1“ gelten als derselbe Name, „=Max1=“ ist ein anderer. */
export const gleichform = (name) => wieLatein(name).replace(/\s/g, '');
/** Nur Buchstaben und Ziffern. So findet man „→Max←“ auch, wenn man „Max“ tippt. */
export const schlicht = (name) => wieLatein(name).replace(/[^\p{L}\p{N}]/gu, '');

/** Erlaubt ist alles, was man sieht: Buchstaben aller Schriften, Ziffern, Zeichen und Emojis. Nichts Unsichtbares, keine Türme aus Akzenten. */
function sichtbar(t) {
  return !/[^\p{L}\p{M}\p{N}\p{P}\p{S} ]/u.test(t) && !/[\u115f\u1160\u2800\u3164\uffa0\u034f\u17b4\u17b5]/.test(t) && !/^\p{M}|\p{M}{3}/u.test(t) && /[^\p{M} ]/u.test(t);
}
/** Gibt den gereinigten Namen zurück oder null. Ein bis 24 Zeichen, damit er auf jedes Schild passt. */
export function pruefeName(roh, clan = false) {
  if (typeof roh !== 'string' || roh.length > 200) return null;
  const name = roh.normalize('NFC').trim().replace(/ +/g, ' ');
  return [...name].length > NAME_LAENGE || !sichtbar(name) || istGesperrt(name, clan) || anstoessig(name) ? null : name;
}
/** Kürzel eines Clans: genau drei sichtbare Zeichen. */
export function pruefeKuerzel(roh) {
  if (typeof roh !== 'string' || roh.length > 40) return null;
  const k = roh.normalize('NFC').trim();
  return [...k].length !== 3 || k.includes(' ') || /\p{M}/u.test(k) || !sichtbar(k) || KUERZEL_GESPERRT.includes(schlicht(k)) || anstoessig(k) ? null : k;
}
