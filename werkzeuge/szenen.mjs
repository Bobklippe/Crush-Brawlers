// Nahaufnahmen und Randlagen aus dem laufenden Spiel. Aufruf: node werkzeuge/szenen.mjs <adresse> [stufe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch'] = process.argv.slice(2);
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ qualitaet: q })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
await s.evaluate(() => { window.pruefung.starte(); document.querySelector('.titel').remove(); });
const lauf = (n, e = {}) => s.evaluate(([a, b]) => window.pruefung.lauf(a, b), [n, e]);
const nah = (d = 5, h = 1.3) => s.evaluate(([a, b]) => { const w = window.pruefung.welt, m = w.tilda.mitte; w.fest = { auge: m.clone().add({ x: 0, y: b - .6, z: a }), ziel: m.clone().add({ x: 0, y: .1, z: 0 }) }; }, [d, h]);
const frei = () => s.evaluate(() => { window.pruefung.welt.fest = null; });
const bild = (n) => s.screenshot({ path: `pruefbilder/szene_${n}.png` });
await lauf(200); await nah(); await lauf(1); await bild('stehen_nah'); await frei();
await lauf(34, { x: 100 }); await nah(6); await lauf(1, { x: 100 }); await bild('rennen_nah'); await frei();
await lauf(4, { x: -100 }); await nah(6); await lauf(1, { x: -100 }); await bild('wende_nah'); await frei();
await lauf(30); await lauf(20, { tasten: 1 }); await lauf(2); await lauf(9, { tasten: 1 }); await nah(7); await lauf(1, { tasten: 1 }); await bild('salto_nah'); await frei();
await lauf(28); await lauf(1, { y: -100 });
for (let i = 0; i < 90; i++) { const k = await lauf(1, { y: -100 }); if (k.lage === 6) break; }
await lauf(3); await nah(7); await lauf(1); await bild('landung_nah'); await frei();
await lauf(60); await lauf(72, { x: 100 }); await bild('rand_rechts');
await lauf(75, { x: 60 }); await bild('erscheinen');
await br.close();
