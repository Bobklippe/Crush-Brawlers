// Claudes Antwort unter einen freigegebenen Wunsch schreiben, sichtbar für alle im Clan HenSoKai. Wirkt sofort, eine neue Antwort ersetzt die alte.
// Aufruf: node werkzeuge/antwort.mjs <Postnummer> "Deutsch" "English"   (Postnummer steht bei „Editor-Post 2 von …“)
import { existsSync, readFileSync } from 'node:fs';
const geheim = readFileSync(existsSync('server/.dev.vars') ? 'server/.dev.vars' : '../../server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
const [post, de, en] = process.argv.slice(2), S = process.env.SERVER ?? 'https://raum.crush-brawlers.workers.dev';
if (!Number(post) || !de || !en) { console.log('Aufruf: node werkzeuge/antwort.mjs <Postnummer> "Deutsch" "English"'); process.exit(1); }
const r = await fetch(`${S}/antwort`, { method: 'POST', headers: { Authorization: `Bearer ${geheim}` }, body: JSON.stringify({ post: Number(post), de, en }) });
console.log(r.status, await r.text()); process.exit(r.ok ? 0 : 1);
