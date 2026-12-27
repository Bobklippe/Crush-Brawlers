// Wortfilter für Namen, Clans und Chats. Läuft nur auf dem Server, damit ihn niemand umgehen kann. Neue Wörter unten eintragen.
// Fluchen wie „Mist“ oder „Scheiße“ bleibt erlaubt. Heraus fallen Beleidigungen, Hass und rechtsextreme Parolen.

/** Buchstaben anderer Schriften, die aussehen wie unsere. */
const DOPPELGAENGER = Object.fromEntries([...'аaеeоoрpсcуyхxіiјjѕsкkмmтtнhвbԁdոnαaοoρpνvιiκkτtυuεe'].reduce((l, z, i, a) => (i % 2 ? l : [...l, [z, a[i + 1]]]), []));
const LEET = { 1: 'i', 3: 'e', 0: 'o', 4: 'a', 5: 's', 7: 't', $: 's', '@': 'a', '!': 'i', '|': 'i', '€': 'e' };
export const wieLatein = (t) => [...t.normalize('NFKC').toLowerCase()].map((z) => DOPPELGAENGER[z] ?? z).join('');

/** Schlimm, wo immer es steht, auch mitten im Wort. */
const TEIL = new RegExp(['nigg(?!em)', 'neger', 'hitler', 'nazi(?![mrf])', 'himmler', 'goebbels', 'siegheil', 'heilhitl', 'hakenkreuz', 'swastika', 'untermensch', 'judensau', 'saujud', 'judenschwein', 'whitepower', 'whitepride', 'kukluxklan', 'waffenss',
  'auslanderraus', 'auslaenderraus', 'vergast', 'vergasen', 'gaskammer', 'fotze', 'hurensohn', 'hurensoehne', 'hurensohne', 'wichser', 'wixer', 'missgeburt', 'arschloch', 'arschgeige', 'schwuchtel', 'schlampe', 'spasti(?!s)', 'mongo(?=$|s$)', 'kanak', 'zigeuner', 'vergewalt',
  'fickdich', 'bringdichum', 'faggot', 'motherfuck', 'asshole', 'bitch', 'whore', 'rapist', 'retarded', 'killyourself', 'fuckyou', 'fuckoff', 'tranny'].join('|'));
/** Nur als ganzes Wort schlimm. Sonst träfe es Unschuldige wie „Marsch“ oder „Scunthorpe“. */
const WORT = new Set(['cunt', 'cunts', 'slut', 'sluts', 'fag', 'fags', 'nutte', 'nutten', 'hure', 'huren', 'spast', 'spasten', 'retard', 'retards', 'kike', 'kikes', 'bastard', 'bastarde', 'kkk', 'nsdap', 'nsu', 'kys', 'tschusch', 'tschuschen', 'untermenschen', 'idiot', 'idioten', 'vollidiot', 'depp', 'trottel', 'penner', 'drecksau', 'schweinehund']);
const PAROLE = /^(siegheil|heilhitler|whitepower|whitepride|kukluxklan|waffenss|auslanderraus|auslaenderraus|fickdich|bringdichum|killyourself|fuckyou|fuckoff)$/;
const ZEICHEN = /[卐卍࿕࿖࿗࿘ᛋ]/u;
const ZAHL = /(?<!\d)14\W{0,2}88(?!\d)|(?<![a-z0-9])hh\W?88(?!\d)/i;

const nurBuchstaben = (t) => t.normalize('NFD').replace(/[^a-z]/g, '');
/** Verschiedene Lesarten: mit Ziffern als Buchstaben, ohne sie, und mit in die Länge gezogenen Buchstaben. */
function lesarten(t) {
  const roh = wieLatein(t).replace(/ß/g, 'ss'), ohneRand = roh.replace(/[^\p{L}\p{N}]+$/u, '');
  const l = [nurBuchstaben(roh), nurBuchstaben([...roh].map((z) => LEET[z] ?? z).join('')), nurBuchstaben([...ohneRand].map((z) => LEET[z] ?? z).join(''))];
  return [...new Set(l.flatMap((x) => [x, x.replace(/(.)\1{2,}/g, '$1'), x.replace(/(.)\1{2,}/g, '$1$1')]))];
}
const schlimm = (t) => ZEICHEN.test(t) || ZAHL.test(t) || lesarten(t).some((l) => TEIL.test(l) || WORT.has(l));

/** Für Namen: Leerzeichen und Zeichen dazwischen helfen nicht. */
export const anstoessig = (name) => schlimm(name) || name.split(/[^\p{L}\p{N}$@!|€]+/u).some((w) => w && schlimm(w));

/** Für Chats: Schlimme Wörter werden zu Sternen, der Rest bleibt stehen. */
export function saeubere(text) {
  let t = text.replace(ZAHL, '***');
  // Einzeln getippte Buchstaben zählen als ein Wort: „h i t l e r“
  t = t.replace(/(?<![\p{L}\p{N}])(?:[\p{L}\p{N}$@!|][ .,*_-]+){2,}[\p{L}\p{N}$@!|](?![\p{L}\p{N}])/gu, (x) => (schlimm(x) ? '***' : x));
  const worte = t.split(/(\s+)/);
  // Parolen aus zwei oder drei Wörtern
  for (const n of [3, 2]) for (let i = 0; i + 2 * (n - 1) < worte.length; i += 2) {
    const teil = worte.slice(i, i + 2 * n - 1), eins = teil.join('');
    if (lesarten(eins).some((l) => PAROLE.test(l))) for (let j = 0; j < teil.length; j += 2) worte[i + j] = '***';
  }
  return worte.map((w) => (/\S/.test(w) && w !== '***' && (schlimm(w) || w.split(/[^\p{L}\p{N}$@!|€]+/u).some((x) => x && schlimm(x))) ? '***' : w)).join('');
}

export const CHAT_LAENGE = 200;
/** Nachricht für den Chat reinigen. `null` heißt: nichts zu sagen. */
export function pruefeText(roh) {
  if (typeof roh !== 'string' || roh.length > 1000) return null;
  const t = roh.normalize('NFC').replace(/\s+/g, ' ').replace(/[^\p{L}\p{M}\p{N}\p{P}\p{S} \u200d]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').trim();
  return t ? saeubere([...t].slice(0, CHAT_LAENGE).join('')) : null;
}
