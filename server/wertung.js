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

const GESPERRT = ['admin', 'administrator', 'moderator', 'system', 'server', 'crushbrawlers', 'bobklippe', 'computer', 'gegner', 'opponent', 'you', 'du'];
const SCHIMPF = /nigg|neger|hitler|nazi|fotze|hurensohn|faggot|schwuchtel|kanak|vergewalt|rapist|cunt/;

/** Einheitliche Form zum Vergleichen: „Max_1“, „max 1“ und „MAX1“ gelten als derselbe Name. */
export const gleichform = (name) => name.toLowerCase().replace(/[ _.-]/g, '');

/** Gibt den gereinigten Namen zurück oder null. */
export function pruefeName(roh) {
  const name = String(roh ?? '').normalize('NFKC').trim().replace(/ +/g, ' ');
  if (!/^[A-Za-z0-9ÄÖÜäöüß][A-Za-z0-9ÄÖÜäöüß _.-]{1,12}[A-Za-z0-9ÄÖÜäöüß]$/.test(name)) return null;
  const g = gleichform(name), z = g.replace(/1/g, 'i').replace(/3/g, 'e').replace(/0/g, 'o').replace(/4/g, 'a');
  return g.length < 3 || GESPERRT.includes(g) || SCHIMPF.test(g) || SCHIMPF.test(z) ? null : name;
}
