// Bilder der Arena Traummond: ruhig, weit, schwerelos, Brocken, Warnung, Absturz. Aufruf: node werkzeuge/traummond.mjs [adresse] [stufe] [breite] [hoehe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 900)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'traummond' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
const bild = (n) => s.screenshot({ path: `pruefbilder/mond_${n}.png` });
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, false); });
const setze = (orte, n = 20, ein = {}) => s.evaluate(([o, n, ein]) => { const p = window.pruefung; o.forEach(([x, y], i) => Object.assign(p.zustand().kaempfer[i], { x, y, vx: 0, vy: 0, boden: -1, kante: -1, lage: 5, leben: 3, prozent: 0, gerissen: 0 })); p.lauf(n, ein, true); }, [orte, n, ein]);
const lage = (schwebeLage, schwebeRest) => s.evaluate((q) => Object.assign(window.pruefung.zustand(), q), { schwebeLage, schwebeRest });
await setze([[-2300, 450], [2300, 350]], 40); await s.waitForTimeout(700); await bild('1ruhig');
await setze([[-9500, 600], [3400, 4600]], 40); await s.waitForTimeout(700); await bild('2weit');
await lage(2, 1153); await setze([[-2300, 450], [2500, 350]], 240); await bild('3schwebt');
await setze([[-3000, 3500], [3500, 6500]], 40, { x: 100, y: 60 }); await bild('4brocken');
await setze([[-3500, 8500], [3500, 7800]], 90); await bild('5brocken');
await lage(2, 200); await setze([[-3500, 8800], [3500, 50]], 60); await bild('6warnung');
await lage(2, 3); await setze([[-3500, 9500], [3500, 50]], 17); await bild('7absturz');
await br.close();
