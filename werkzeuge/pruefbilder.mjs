// Macht Bilder aus dem laufenden Spiel. Aufruf: node werkzeuge/pruefbilder.mjs <adresse> <pc|handy> [stufe]
import { mkdirSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';

const [adresse = 'http://localhost:5173/', geraet = 'pc', stufe = ''] = process.argv.slice(2);
mkdirSync('pruefbilder', { recursive: true });
const br = await starteBrowser(geraet === 'pc');
const s = await (await br.newContext(geraet === 'pc'
  ? { viewport: { width: 1600, height: 900 } }
  : { viewport: { width: 851, height: 393 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true })).newPage();
s.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log(m.type(), m.text().slice(0, 900)); });
s.on('pageerror', (e) => console.log('FEHLER', e.message));
if (stufe) await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ qualitaet: q })), stufe);
await s.goto(`${adresse}?pruefen`);
await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
const lauf = (n, e = {}) => s.evaluate(([a, b]) => window.pruefung.lauf(a, b), [n, e]);
const bild = (n) => s.screenshot({ path: `pruefbilder/${geraet}_${n}.png` });
await lauf(20); await s.waitForTimeout(1000); await bild('1_titel');
await s.evaluate(() => { window.pruefung.starte(); if (matchMedia('(pointer: coarse)').matches) window.pruefung.touch.zeige(true); });
await lauf(150); await s.waitForTimeout(700); await bild('2_stehen');
await lauf(26, { x: 100 }); await bild('3_rennen');
await lauf(18, { x: 100, tasten: 1 }); await bild('4_sprung');
await lauf(2, { x: 60 }); await lauf(13, { x: 60, tasten: 1 }); await bild('5_doppelsprung');
await lauf(60); await lauf(40, { x: -100 }); await lauf(26, { x: -20, tasten: 1 }); await lauf(8);
await s.evaluate(() => window.pruefung.welt.himmelbild.blitz()); await lauf(4); await bild('6_oben');
console.log(JSON.stringify(await s.evaluate(() => window.pruefung.welt.info())));
await br.close();
