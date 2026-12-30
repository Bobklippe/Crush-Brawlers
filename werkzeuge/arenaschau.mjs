// Prüft den Arena-Editor im Browser: Arenen, Spulen, Kämpfer, Kampf, Einkreisen, Handy. Aufruf: node werkzeuge/arenaschau.mjs [adresse]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1440, height: 810 } })).newPage();
let fehler = 0;
const pruefe = (was, gut, mehr = '') => { if (!gut) fehler++; console.log(gut ? 'gut   ' : 'FEHLER', was, mehr); };
s.on('pageerror', (e) => pruefe(`Seite: ${e.message}`, false)); s.on('console', (m) => { if (m.type() === 'error') pruefe(`Konsole: ${m.text().slice(0, 600)}`, false); });
const stand = () => s.evaluate(() => { const { wuensche, ...r } = window.arenaschau.stand; return { ...r, wuensche: wuensche.map((w) => ({ ...w, bild: w.bild.length })) }; });
const bild = (n) => s.screenshot({ path: `pruefbilder/schau_${n}.png` });
const kreis = async (x, y, r) => { await s.mouse.move(x + r, y); await s.mouse.down(); for (let i = 1; i <= 24; i++) await s.mouse.move(x + r * Math.cos(i * Math.PI / 12), y + r * 0.7 * Math.sin(i * Math.PI / 12)); await s.mouse.up(); };
await s.goto(`${adresse}arena.html`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(3000);
for (const o of ['dachgarten', 'leuchtturm', 'traummond', 'traeger', 'burgruine']) {
  await s.selectOption('.ortwahl', o); await s.waitForTimeout(6000);
  await bild(o);
}
const nacht = s.locator('.streifen button[title*="Geisterhände"]').first(); await nacht.click(); await s.waitForTimeout(2500); await bild('nacht');
pruefe('Sprung zur Gefahr', (await s.textContent('.jetzt')).includes('Geisterhände'));
await s.selectOption('.ortwahl', 'dachgarten');
for (const f of ['tilda', 'onno', 'sojina', 'kai', 'adnaya']) await s.click(`[data-neu=${f}]`);
await s.click('[data-tu=kampf]'); await s.waitForTimeout(9000);
const a = await stand(); pruefe('Kampf läuft', a.kampf && a.stelle > 250, a.stelle);
await s.click('[data-tu=kreisen]'); await s.waitForTimeout(600); await bild('kampf');
const vor = await stand(); await s.waitForTimeout(800); pruefe('Zeit steht', (await stand()).stelle === vor.stelle && !vor.laeuft);
await kreis(560, 330, 70); await s.keyboard.type('Diese Plattform mit Blumen schmücken'); await s.waitForTimeout(400);
await s.click('[data-tu=flaechen]'); await kreis(380, 420, 50); await s.keyboard.type('Test zwei'); await s.waitForTimeout(400); await bild('wunsch');
const w = (await stand()).wuensche; pruefe('Zwei Wünsche mit Text und Bild', w.length === 2 && w.every((x) => x.text && x.bild > 2000), JSON.stringify(w.map((x) => x.erkannt)));
await s.fill('input[type=range]', '20'); await s.waitForTimeout(400); await s.locator('.wunsch img').first().click(); await s.waitForTimeout(2200);
const z = await stand(); pruefe('Hinspringen', z.stelle === w[0].zeit, `${z.stelle} ${w[0].zeit}`); await bild('zurueck');
const zeile = JSON.stringify({ o: w[0].ort, z: w[0].zeit, f: w[0].figuren, k: w[0].kaempfe, a: w[0].auge, b: w[0].ziel, l: w[0].kreis }); pruefe('Nachricht passt in den Briefkasten', zeile.length < 750, zeile.length);
await s.reload(); await s.waitForSelector('.bereit', { timeout: 90000 }); pruefe('Wünsche bleiben nach Neuladen', (await stand()).wuensche.length === 2);
const h = await (await br.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 })).newPage();
await h.goto(`${adresse}arena.html#${encodeURIComponent(zeile)}`); await h.waitForSelector('.bereit', { timeout: 90000 }); await h.waitForTimeout(2500); await h.screenshot({ path: 'pruefbilder/schau_handy.png' });
await h.click(".griff"); await h.waitForTimeout(500); await h.screenshot({ path: 'pruefbilder/schau_handy2.png' });
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'Alles gut'); process.exitCode = fehler ? 1 : 0;
