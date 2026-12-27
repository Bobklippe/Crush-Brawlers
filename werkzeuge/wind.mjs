// Bilder einer Sturmböe: Ruhe, Warnung, mitten drin, beide Richtungen. Aufruf: node werkzeuge/wind.mjs [adresse] [stufe] [breite] [hoehe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 900)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: q, sprache: 'de' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
const bild = (n) => s.screenshot({ path: `pruefbilder/wind_${n}.png` });
await s.evaluate(() => { const p = window.pruefung; p.starte('computer'); p.lauf(230, {}, false); const z = p.zustand(); z.kaempfer[0].x = -2200; z.kaempfer[1].x = 1500; p.lauf(60, {}, true); });
await bild('0ruhig');
for (const [name, r] of [['rechts', 1], ['links', -1]]) {
  await s.evaluate((r) => { const p = window.pruefung, z = p.zustand(); Object.assign(z, { windLage: 0, windRest: 1 }); p.lauf(1, {}, true); z.windRichtung = p.zustand().windRichtung = r; p.lauf(40, {}, true); }, r);
  await bild(`1warnung_${name}`);
  await s.evaluate(() => { const p = window.pruefung, z = p.zustand(); z.kaempfer[0].x = -2200; z.kaempfer[1].x = 1500; z.windRest = 1; p.lauf(70, {}, true); });
  await bild(`2boe_${name}`);
  await s.evaluate(() => { const p = window.pruefung, k = p.zustand().kaempfer[0]; Object.assign(k, { y: 1500, vy: 120, boden: -1, lage: 5, doppelsprungFrei: 1 }); p.lauf(14, {}, true); });
  await bild(`3sprung_${name}`);
}
await s.evaluate(() => { const p = window.pruefung, z = p.zustand(); Object.assign(z, { windLage: 0, windRest: 9999 }); z.kaempfer[0].x = -2200; z.kaempfer[1].x = 1500; p.lauf(130, {}, true); });
await bild('4danach');
await br.close();
