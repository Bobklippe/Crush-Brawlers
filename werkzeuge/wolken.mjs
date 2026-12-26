// Aufruf: node werkzeuge/wolken.mjs <breite> <hoehe> <ziel.png>
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { starteBrowser } from './browser.mjs';
const [b, h, ziel] = process.argv.slice(2);
const br = await starteBrowser(true);
const s = await br.newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message));
const t = Date.now();
await s.goto(`${pathToFileURL(resolve('werkzeuge/wolken.html'))}?b=${b}&h=${h}`);
await s.waitForFunction('window.fertig', null, { timeout: 280000 });
console.log(await s.evaluate('window.karte'), Date.now() - t, 'ms');
const d = await s.evaluate(`document.getElementById('c').toDataURL('image/png')`);
writeFileSync(ziel, Buffer.from(d.split(',')[1], 'base64'));
await br.close();
