// Bilder der Arena Leuchtturm: Scheibe kommt, Scheibe vorn, Warnung, Welle, Flut, Wasser sinkt. Aufruf: node werkzeuge/leuchtturm.mjs [adresse] [stufe] [breite] [hoehe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 900)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'leuchtturm' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
const bild = (n) => s.screenshot({ path: `pruefbilder/turm_${n}.png` });
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, false); });
// Spult bis zu dieser Stellung der Scheibe vor
const bis = (u) => s.evaluate((u) => { const p = window.pruefung; for (let i = 0; i < 1200 && p.zustand().dreh % 720 !== u % 720; i++) p.lauf(1, {}, false); }, u);
const setze = (orte) => s.evaluate((o) => { const p = window.pruefung; o.forEach(([x, y], i) => Object.assign(p.zustand().kaempfer[i], { x, y, vx: 0, vy: 0, boden: -1, kante: -1, lage: 5, leben: 3 })); p.lauf(45, {}, true); }, orte);
await s.evaluate(() => { window.pruefung.zustand().flutRest = 9; });
await bis(80); await setze([[-2000, 50], [1500, 50]]); await bild('1scheibe_kommt');
await bis(420); await setze([[-1500, 5900], [2200, 5900]]); await bild('2scheibe_vorn');
await bis(700); await setze([[-9000, 1000], [5700, 4200]]); await bild('3klippe_aufzug');
await s.evaluate(() => { window.pruefung.zustand().flutRest = 1; });
await bis(940); await setze([[-2000, 50], [1500, 50]]); await s.evaluate(() => window.pruefung.lauf(40, {}, true)); await bild('4warnung');
await bis(120); await setze([[5500, 5900], [6800, 5900]]); await bild('5welle');
await bis(400); await setze([[-1500, 5900], [2200, 5900]]); await bild('6flut');
await bis(930); await setze([[-5000, 5900], [-3500, 5900]]); await bild('7sinkt');
await br.close();
