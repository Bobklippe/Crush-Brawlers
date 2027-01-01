// Öffnet einen Wunsch aus dem Arena-Editor genau so, wie er eingekreist wurde, und macht ein Bild (mit Kreis) und eine Übersicht.
// Aufruf: node werkzeuge/arenawunsch.mjs '<Zeile aus der Post, ab #{>' [name] [adresse]    Die Zeile darf auch in einer Datei stehen.
// Gehört ein Kampf aus dem Rückblick dazu ("r":5), liegt er in .werkzeuge/wunschkaempfe/5.kampf, `post.mjs` holt ihn. Anderer Ordner: KAEMPFE=…
import { existsSync, readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const [roh = '', name = 'wunsch', adresse = 'http://localhost:5173/'] = process.argv.slice(2);
const zeilen = (existsSync(roh) ? readFileSync(roh, 'utf8') : roh).split(/\r?\n|\\n/).map((z) => z.slice(z.indexOf('#{') + 1).replace(/\\"/g, '"')).filter((z) => z.startsWith('{'));
if (!zeilen.length) throw new Error('Keine Zeile mit #{ gefunden');
const br = await starteBrowser(true);
for (const [i, z] of zeilen.entries()) {
  const daten = JSON.parse(z.slice(0, z.lastIndexOf('}') + 1));
  const kampf = `${process.env.KAEMPFE ?? '.werkzeuge/wunschkaempfe'}/${daten.r}.kampf`;
  if (daten.r && !existsSync(kampf)) console.log(`Kampf ${daten.r} fehlt, holen mit: node .werkzeuge/post.mjs kampf ${daten.r}`);
  const s = await (await br.newContext({ viewport: { width: 1600, height: 900 } })).newPage(); s.on('pageerror', (e) => console.log('FEHLER', e.message));
  if (daten.r && existsSync(kampf)) await s.addInitScript((k) => { window.kampfdatei = k; }, readFileSync(kampf).toString('base64'));
  await s.goto(`${adresse}arena.html#${encodeURIComponent(JSON.stringify(daten))}`);
  await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(5000);
  await s.locator('.buehne').screenshot({ path: `pruefbilder/${name}${i + 1}.png` });
  await s.click('[data-tu=uebersicht]'); await s.waitForTimeout(600); await s.locator('.buehne').screenshot({ path: `pruefbilder/${name}${i + 1}_ganz.png` });
  const hinweis = await s.locator('.melde').textContent(); if (hinweis) console.log(hinweis);
  console.log(`pruefbilder/${name}${i + 1}.png`, daten.o, 'Schritt', daten.z, 'Kreis um', [0, 1, 2].map((a) => { const n = daten.l.filter((_, j) => j % 3 === a); return (n.reduce((x, y) => x + y, 0) / n.length).toFixed(1); }).join(' / '));
}
await br.close();
