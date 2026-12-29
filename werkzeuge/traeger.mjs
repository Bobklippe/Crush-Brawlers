// Bilder der Arena Trägerschiff: ruhig, weit, Landung, Start, Sonne, Schräglage. Aufruf: node werkzeuge/traeger.mjs [adresse] [stufe] [breite] [hoehe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 900)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'traeger' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
const bild = (n) => s.screenshot({ path: `pruefbilder/traeger_${n}.png` });
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, false); });
const setze = (orte, n = 20, ein = {}) => s.evaluate(([o, n, ein]) => { const p = window.pruefung; o.forEach(([x, y], i) => Object.assign(p.zustand().kaempfer[i], { x, y, vx: 0, vy: 0, boden: -1, kante: -1, lage: 5, leben: 3, prozent: 0, gerissen: 0 })); p.lauf(n, ein, true); }, [orte, n, ein]);
/** Springt in einen Abschnitt aus `ABLAUF` in `src/regeln/traeger.ts`. */
const teil = (ablauf, ablaufRest, jaegerSeite = 1, ablaufRichtung = 1) => s.evaluate((q) => Object.assign(window.pruefung.zustand(), { windAn: 1 }, q), { ablauf, ablaufRest, jaegerSeite, ablaufRichtung, jaegerTraf: 0 });
await teil(0, 480); await setze([[-1500, 50], [1500, 50]], 40); await s.waitForTimeout(900); await bild('1ruhig');
await setze([[-9500, 50], [4900, 4600]], 40); await bild('2weit');
await teil(2, 60); await setze([[-1500, 50], [6900, 50]], 30); await bild('3landet');
await teil(7, 40); await setze([[-1500, 50], [2500, 2750]], 30); await bild('4startet');
await teil(5, 780, 1); await setze([[-1500, 50], [2500, 50]], 60); await bild('5sonne');
await teil(5, 520, 1); await setze([[-1000, 50], [8800, 50]], 60); await bild('6sonne');
await teil(11, 880, 1); await setze([[-3000, 50], [-1500, 2750]], 60, { x: -60, y: 0 }); await bild('7schraeg');
await br.close();
