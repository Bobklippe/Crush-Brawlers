// Eine Meldung von Claude unter einen freigegebenen Wunsch schreiben, sichtbar für alle im Clan HenSoKai. Wirkt sofort, frühere Meldungen bleiben stehen.
// Aufruf: node werkzeuge/antwort.mjs <Postnummer> "Deutsch" "English" [fertig|offen] [neu]   fertig setzt den Haken, offen nimmt ihn, neu ersetzt alle früheren   (Postnummer steht bei „Editor-Post 2 von …“)
import { existsSync, readFileSync } from 'node:fs';
const geheim = readFileSync(existsSync('server/.dev.vars') ? 'server/.dev.vars' : '../../server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
const [post, de, en, ...dazu] = process.argv.slice(2), S = process.env.SERVER ?? 'https://raum.crush-brawlers.workers.dev';
if (!Number(post) || !de || !en) { console.log('Aufruf: node werkzeuge/antwort.mjs <Postnummer> "Deutsch" "English"'); process.exit(1); }
const r = await fetch(`${S}/antwort`, { method: 'POST', headers: { Authorization: `Bearer ${geheim}` }, body: JSON.stringify({ post: Number(post), de, en, ...(dazu.includes('fertig') ? { fertig: true } : dazu.includes('offen') ? { fertig: false } : {}), neu: dazu.includes('neu') }) });
console.log(r.status, await r.text()); process.exit(r.ok ? 0 : 1);
