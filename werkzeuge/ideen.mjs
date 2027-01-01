// Claudes Ideen für das Fenster „Ideen“ im Clan-Fenster. Die Datei ist die ganze Liste: Was dort fehlt, verschwindet auch im Spiel. Ideen der Spieler bleiben unberührt. Wirkt sofort, ohne Veröffentlichung.
// Lesen: node werkzeuge/ideen.mjs   Abgleichen: node werkzeuge/ideen.mjs datei .werkzeuge/ideen.txt
// Je Zeile eine Idee: Stichwort: kurz|Keyword: short|Langform|long form|2026-12-31 01:00   Langform bis 3000 Zeichen je Sprache, der Zeitpunkt darf fehlen. Ohne Doppelpunkt heißt das Stichwort „Idee“.
// Eine Idee wird an ihrer deutschen Zeile erkannt: Wer die ändert, legt sie neu an.
import { existsSync, readFileSync } from 'node:fs';
const geheim = readFileSync(existsSync('server/.dev.vars') ? 'server/.dev.vars' : '../../server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
const S = process.env.SERVER ?? 'https://raum.crush-brawlers.workers.dev', [was, pfad] = process.argv.slice(2);
if (was && (was !== 'datei' || !pfad)) throw new Error('Aufruf: node werkzeuge/ideen.mjs [datei .werkzeuge/ideen.txt]');
const zeile = (t, sonst) => { const i = t.indexOf(': '); return i >= 2 && i <= 24 ? `${t.slice(0, i)}|${t.slice(i + 2)}` : `${sonst}|${t}`; };
const ideen = was && readFileSync(pfad, 'utf8').split(/\r?\n/).filter((z) => z.trim()).map((z) => {
  const [de, en, mehrDe, mehrEn, kam] = z.split('|').map((t) => t.trim()), zeit = kam ? new Date(kam.replace(' ', 'T')).getTime() : 0;
  if (!de || !en || !mehrDe || !mehrEn || Number.isNaN(zeit)) throw new Error(`Nicht verstanden: ${z.slice(0, 80)}`);
  return { de: zeile(de, 'Idee'), en: zeile(en, 'Idea'), mehrDe, mehrEn, ...(zeit && { kam: zeit }) };
});
const r = await fetch(`${S}/ideen`, { headers: { Authorization: `Bearer ${geheim}` }, ...(ideen && { method: 'POST', body: JSON.stringify(ideen) }) }), d = await r.json().catch(() => null);
console.log(r.status, r.ok ? `${d.length} Ideen` : JSON.stringify(d)); if (r.ok) for (const i of d) console.log('-', i.de.replace('|', ': '), i.fertig ? '(erledigt)' : '');
if (ideen && r.ok && d.length !== ideen.length) { console.log('FEHLER: Anzahl stimmt nicht'); process.exit(1); }
process.exit(r.ok ? 0 : 1);
