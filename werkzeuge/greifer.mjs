// Der Drache schnappt zu: Schatten, Sturz, Griff, Tragen, Abflug. Aufruf: node werkzeuge/greifer.mjs [adresse] [stufe] [x des Opfers] [y] [Fläche]
import { starteBrowser } from './browser.mjs';

const [adresse = 'http://localhost:5173/', stufe = 'hoch', x = '-3300', y = '0', boden = '0'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext(process.env.HANDY ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1280, height: 720 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 1200)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'burgruine' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, true); }); if (process.env.HANDY) await s.touchscreen.tap(700, 200); await s.waitForTimeout(2500);
await s.evaluate(([x, y, b]) => { const p = window.pruefung, z = p.zustand(); Object.assign(z.kaempfer[0], { x, y, boden: b, vx: 0, vy: 0 }); Object.assign(z.kaempfer[1], { x: x + (x > -3600 && x < 0 ? -2100 : 1500), y, boden: b }); z.dracheWen = 1; z.drachePause = 1; p.lauf(1, {}, true); }, [+x, +y, +boden]);
let war = 0; const wann = [50, 88, 100, 106, 112, 130, 160, 190, 214, 236, 260];
for (const t of wann) {
  await s.evaluate((n) => { const p = window.pruefung; for (let i = 0; i < n; i++) p.lauf(1, { tasten: i % 9 < 3 && p.zustand().drache > 170 ? 2 : 0 }, true); }, t - war); war = t;
  await s.waitForTimeout(120); await s.screenshot({ path: `pruefbilder/greif_${String(t).padStart(3, '0')}.png` });
  console.log(t, await s.evaluate(() => { const z = window.pruefung.zustand(); return `Beute ${z.beute}, Balken ${z.befreit}, Höhe ${z.kaempfer[0].y}`; }));
}
await br.close();
