// Eine Meldung von Claude unter einen freigegebenen Wunsch schreiben, sichtbar für alle im Clan HenSoKai. Wirkt sofort, frühere Meldungen bleiben stehen.
// Aufruf: node werkzeuge/antwort.mjs <Postnummer> "Deutsch" "English" [fertig|offen] [neu]   fertig setzt den Haken, offen nimmt ihn, neu ersetzt alle früheren   (Postnummer steht bei „Editor-Post 2 von …“)
// Nur die Zeile für den eingeklappten Wunsch: node werkzeuge/antwort.mjs <Postnummer> kurz "Stichwort|ganz kurze Zusammenfassung" "Keyword|very short summary"   Bei jedem neuen Wunsch als Erstes setzen
import { existsSync, readFileSync } from 'node:fs';
const geheim = readFileSync(existsSync('server/.dev.vars') ? 'server/.dev.vars' : '../../server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
const nurKurz = process.argv[3] === 'kurz', [post, de, en, ...dazu] = process.argv.slice(2).filter((_, i) => !(nurKurz && i === 1)), S = process.env.SERVER ?? 'https://raum.crush-brawlers.workers.dev';
if (!Number(post) || !de || !en) { console.log('Aufruf: node werkzeuge/antwort.mjs <Postnummer> "Deutsch" "English"'); process.exit(1); }
const r = await fetch(`${S}/antwort`, { method: 'POST', headers: { Authorization: `Bearer ${geheim}` }, body: JSON.stringify(nurKurz ? { post: Number(post), kurz: { de, en } } : { post: Number(post), de, en, ...(dazu.includes('fertig') ? { fertig: true } : dazu.includes('offen') ? { fertig: false } : {}), neu: dazu.includes('neu') }) });
console.log(r.status, await r.text()); process.exit(r.ok ? 0 : 1);
