// Prüfwerkzeuge melden nur Fehler und eine Schlusszeile, das spart Tokens. Alles sehen: ALLES=1 davor setzen.
// Benutzen: `import './knapp.mjs';` genügt, Zeilen mit „ok“, „FEHLER“ oder „FEHLT“ am Anfang werden gezählt.
import { writeSync } from 'node:fs';
let gut = 0, schlecht = 0;
const zeige = console.log.bind(console);
console.log = (...a) => {
  const wort = typeof a[0] === 'string' ? a[0].trim() : '';
  if (wort === 'FEHLER' || wort === 'FEHLT') schlecht++;
  else if (wort === 'ok' && a.length > 1) { gut++; if (!process.env.ALLES) return; }
  zeige(...a);
};
process.on('exit', (code) => {
  if (gut + schlecht || code) writeSync(1, `Schluss: ${gut} ok, ${schlecht} Fehler${code && !schlecht ? `, ABGEBROCHEN mit Code ${code}` : ''}\n`);
});
