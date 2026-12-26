// Jeder Angriff aus der Nähe, genau beim Treffer. Aufruf: node werkzeuge/schlaege.mjs <adresse>
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 640, height: 400 } })).newPage();
s.on('pageerror', (e) => console.log('Fehler:', e.message));
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
await s.evaluate(() => { const p = window.pruefung; p.starte('ueben'); document.querySelector('.titel').remove(); p.lauf(130); });
for (let nr = 0; nr < 14; nr++) {
  await s.evaluate((n) => {
    const p = window.pruefung, w = p.welt, k = p.zustand().kaempfer[0];
    w.fest = null; p.lauf(50);
    const luft = n >= 6 && n <= 10, a = [4, 4, 6, 5, 4, 6, 5, 7, 7, 5, 10, 13, 13, 11][n];
    Object.assign(k, { x: 0, y: luft ? 1500 : 0, vx: 0, vy: luft ? 90 : 0, boden: luft ? -1 : 0, blick: n % 2 ? -1 : 1, lage: luft ? 5 : 0, zeit: 0, angriff: -1, ladung: 0 });
    p.lauf(luft ? 1 : 12);
    Object.assign(k, { lage: 10, angriff: n, zeit: 0, ladung: n > 10 ? 9 : 0, getroffen: 0 });
    p.lauf(a + (n > 10 ? 2 : 1));
    const m = w.tilda.mitte;
    w.fest = { auge: m.clone().add({ x: 0, y: .7, z: 7.4 }), ziel: m.clone().add({ x: 0, y: .25, z: 0 }) };
    p.lauf(1);
  }, nr);
  await s.screenshot({ path: `pruefbilder/schlag_${String(nr).padStart(2, '0')}.png` });
}
await br.close();
