// Misst die Bildrate im laufenden Spiel. Aufruf: node werkzeuge/tempo.mjs <adresse> <stufe> [breite hoehe dichte] [drossel] [arena]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'mittel', b = '851', h = '393', d = '2.6', drossel = '1', arena = 'dachgarten'] = process.argv.slice(2);
const br = await starteBrowser(false, true);
const s = await (await br.newContext({ viewport: { width: +b, height: +h }, deviceScaleFactor: +d })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify(q)), { qualitaet: stufe, arena });
await s.goto(adresse);
await s.waitForSelector('.titel.bereit', { timeout: 40000 });
if (+drossel > 1) await (await s.context().newCDPSession(s)).send('Emulation.setCPUThrottlingRate', { rate: +drossel });
await s.click('.titel .computer'); await s.click('.staerke .mittel'); await s.click('.kampflos'); await s.waitForTimeout(3000);
await s.waitForTimeout(4000);
await s.keyboard.down('KeyD');
const t = await s.evaluate(() => new Promise((f) => { const l = []; let a = performance.now(); const e = a + 6000; const g = (n) => { l.push(n - a); a = n; n < e ? requestAnimationFrame(g) : f(l.slice(1)); }; requestAnimationFrame(g); }));
t.sort((x, y) => x - y);
const c = await s.evaluate(() => { const c = document.querySelector('#bild'); return `${c.width}x${c.height}`; });
console.log(stufe, 'Drossel', drossel, '| Bilder/s', (1000 * t.length / t.reduce((x, y) => x + y, 0)).toFixed(1), '| 95 %', t[Math.floor(t.length * .95)].toFixed(1), 'ms | Auflösung', c);
await br.close();
