// Bilder der Blitze und beider Superangriffe, Bild für Bild. Aufruf: node werkzeuge/gewalten.mjs [adresse] [stufe] [breite] [hoehe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720'] = process.argv.slice(2);
const br = await starteBrowser(true);
let s;
async function oeffne(figuren) {
  s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
  s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 900)); });
  await s.addInitScript(([q, figuren]) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren, fassung: 2, qualitaet: q, sprache: 'de' })), [stufe, figuren]);
  await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  await s.evaluate(() => { const p = window.pruefung; p.starte('computer'); p.lauf(230, {}, false); p.lauf(60, {}, true); });
  await s.waitForTimeout(900);
}
await oeffne(['tilda', 'onno']);
const bild = (n) => s.screenshot({ path: `pruefbilder/gew_${n}.png` });
/** `n` Schritte, danach ein Bild. Der Gegner bekommt keine Eingaben. */
const lauf = (n, tasten = 0) => s.evaluate(([n, tasten]) => { window.pruefung.lauf(n, { tasten }, true); }, [n, tasten]);
const stelle = (x0, x1, mehr = {}) => s.evaluate(([x0, x1, mehr]) => {
  const z = window.pruefung.zustand();
  z.geschosse = [];
  z.kaempfer.forEach((k, i) => Object.assign(k, { x: [x0, x1][i], y: 0, vx: 0, vy: 0, boden: 0, lage: 0, zeit: 0, prozent: 20, leben: 3, blick: i ? -1 : 1, schutz: 0, starre: 0, super: 1000, ...mehr }));
}, [x0, x1, mehr]);
// Blitz: Warnung früh und spät, Einschlag auf Onno
await stelle(-2600, 2200);
await s.evaluate(() => Object.assign(window.pruefung.zustand(), { windLage: 1, windRest: 1, windRichtung: 1 }));
await lauf(60); await stelle(-2600, 2200, { super: 400 });
await s.evaluate(() => Object.assign(window.pruefung.zustand(), { blitzRest: 83, blitzX: 2200 }));
await lauf(30); await bild('a1warnung');
await lauf(46); await bild('a2gleich');
await s.evaluate(() => { const z = window.pruefung.zustand(); Object.assign(z.kaempfer[0], { x: -2600, vx: 0 }); Object.assign(z.kaempfer[1], { x: 2200, vx: 0 }); });
await lauf(8); await bild('a3einschlag'); await lauf(3); await bild('a4danach'); await lauf(10); await bild('a5spaeter');
await s.evaluate(() => Object.assign(window.pruefung.zustand(), { windLage: 0, windRest: 9999, blitzRest: 0 }));
await lauf(420);
// Tildas Dachlawine und Onnos Leuchtfeuer
for (const [name, wer, orte, teile] of [['b', 'tilda', [-3000, 1500], [16, 13, 28, 20, 16, 16, 16, 6, 12]], ['c', 'onno', [-3500, 1500], [3, 14, 14, 9, 8, 14, 14, 10, 14]]]) {
  if (wer === 'onno') await oeffne(['onno', 'tilda']);
  await stelle(...orte); await lauf(25); await bild(`${name}0bereit`);
  await stelle(...orte);
  await lauf(1, 12);
  for (const [i, n] of teile.entries()) { await lauf(n); await bild(`${name}${i + 1}`); }
}
await br.close();
