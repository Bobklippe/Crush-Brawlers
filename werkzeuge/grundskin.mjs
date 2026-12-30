// Macht aus einem freigegebenen Skin-Vorschlag einen Grundskin für alle Spieler: Code nach src/grundskins.json, Bild nach public/skins/.
// Aufruf: node werkzeuge/grundskin.mjs <datei mit dem Text des Vorschlags, ab „Skin „…“ für …“> "<Name deutsch>" "<Name englisch>"
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const [datei, de, en] = process.argv.slice(2), H = process.env.SEITE ?? 'http://localhost:5173/', L = 'src/grundskins.json';
if (!datei || !de || !en) { console.log('Aufruf: node werkzeuge/grundskin.mjs <datei> "<deutsch>" "<englisch>"'); process.exit(1); }
const br = await starteBrowser(), s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
await s.goto(`${H}diashow.html?pruefen#skin=${encodeURIComponent(JSON.stringify({ von: '', text: readFileSync(datei, 'utf8').trim() }))}`);
await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(1500);
const { figur, code, bild, offen } = await s.evaluate(() => window.skineditor.auskunft());
await br.close();
if (!code) { console.log('In diesem Vorschlag steckt kein gebautes Teil.'); process.exit(1); }
if (offen.length) console.log('Achtung, noch nicht als Modell gebaut:', offen.join(' | '));
const id = `${figur}-${en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, liste = JSON.parse(readFileSync(L, 'utf8')).filter((g) => g.id !== id);
liste.push({ id, figur, de, en, code }); mkdirSync('public/skins', { recursive: true });
writeFileSync(`public/skins/${id}.webp`, Buffer.from(bild.split(',')[1], 'base64')); writeFileSync(L, `${JSON.stringify(liste, null, 2)}\n`);
console.log(id, code);
