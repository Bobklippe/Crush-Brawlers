// Hängen und Hochziehen aus dem laufenden Spiel als Bilderbogen. Aufruf: node werkzeuge/kante.mjs <adresse>
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/'] = process.argv.slice(2);
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 960, height: 640 } })).newPage();
await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ qualitaet: 'hoch' })));
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
await s.evaluate(() => { window.pruefung.starte(); document.querySelector('.titel').remove(); });
const lauf = (n, e = {}) => s.evaluate(([a, b]) => window.pruefung.lauf(a, b), [n, e]);
let k = await lauf(200);
const seite = process.argv[3] === 'links' ? -1 : 1;
while (Math.abs(k.x) < 9350 && k.boden >= 0) k = await lauf(1, { x: 100 * seite });
for (let i = 0; i < 90 && k.lage !== 8; i++) k = await lauf(1, { x: -70 * seite });
console.log('hängt:', k.lage === 8, k.x, k.y);
const bild = (n) => s.screenshot({ path: `pruefbilder/kante_${n}.png` });
await lauf(30); await bild(0);
await s.evaluate(() => { const w = window.pruefung.welt, m = w.tilda.mitte; w.fest = { auge: m.clone().add({ x: 0, y: .9, z: 6.4 }), ziel: m.clone().add({ x: 0, y: .9, z: 0 }) }; });
await lauf(1); await bild(1);
await lauf(1, { y: 100 });
for (let i = 2; i < 6; i++) { k = await lauf(9); await bild(i); }
console.log('steht oben:', k.boden >= 0, k.x, k.y);
await br.close();
