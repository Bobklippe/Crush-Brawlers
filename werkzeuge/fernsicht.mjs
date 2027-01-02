// Porträts am Rand, kleine Karte, Warnung vor Geschossen und Kamera bei weit entfernten Gegnern. Aufruf: node werkzeuge/fernsicht.mjs [adresse] [arena]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', arena = 'dachgarten'] = process.argv.slice(2), br = await starteBrowser(true);
let schlecht = 0; const pruefe = (n, ok, mehr = '') => { if (!ok) schlecht++; console.log(ok ? 'ok  ' : 'NEIN', n, ok ? '' : mehr); };
for (const [name, w, h, touch] of [['pc', 1280, 720, false], ['handy', 844, 390, true]]) {
  const s = await (await br.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch })).newPage();
  s.on('pageerror', (e) => { schlecht++; console.log('FEHLER', e.message); });
  await s.addInitScript((a) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: 'mittel', sprache: 'de', arena: a, wind: false })), arena);
  await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForTimeout(1500);
  await s.evaluate(() => { const p = window.pruefung; p.starte('computer'); p.lauf(230, {}, false); });
  // Beide festhalten und die Kamera in Ruhe laufen lassen
  const stelle = (a, b, n) => s.evaluate(([a, b, n]) => { const p = window.pruefung; for (let i = 0; i < n; i++) { [a, b].forEach((x, j) => Object.assign(p.zustand().kaempfer[j], { x, y: 60, vx: 0, vy: 0, leben: 3, prozent: 43 })); p.lauf(1, {}, true); p.zustand().kaempfer.forEach((k, j) => { k.x = [a, b][j]; }); } const q = p.welt.sicht(); return { breit: q.rechts - q.links, lupe: [...document.querySelectorAll('.lupe')].filter((e) => e.style.opacity === '1').length, karte: +document.querySelector('.fernkarte').style.opacity }; }, [a, b, n]);
  const nah = await stelle(-2000, 1500, 200); pruefe(`${name}: nah ohne Lupe und Karte`, nah.lupe === 0 && nah.karte === 0, JSON.stringify(nah));
  const mittel = await stelle(-5000, 5000, 200); pruefe(`${name}: mittlerer Abstand, beide im Bild`, mittel.lupe === 0 && mittel.breit > nah.breit, JSON.stringify(mittel));
  const fern = await stelle(-11500, 11500, 300); await s.screenshot({ path: `pruefbilder/fern_${name}.png` }); pruefe(`${name}: weit weg, Lupe und Karte da, Kamera wieder nah`, fern.lupe === 1 && fern.karte > 0.9 && fern.breit < mittel.breit + 2000, JSON.stringify(fern));
  const warnt = await s.evaluate(() => { const p = window.pruefung, z = p.zustand(), q = p.welt.sicht(); z.geschosse.push({ art: 0, wer: 1, x: q.rechts + 2500, y: 1000, vx: -160, vy: 0, zeit: 60, staerke: 100, liegt: -1, gross: 100, getroffen: 0 }); p.stand(); return [...document.querySelectorAll('.schusswarnung')].filter((e) => e.style.opacity === '1').length; });
  await s.screenshot({ path: `pruefbilder/fern_${name}_schuss.png` }); pruefe(`${name}: Warnung vor Geschoss von draußen`, warnt === 1, warnt);
  await s.close();
}
await br.close(); console.log(schlecht ? `${schlecht} Fehler` : 'alles gut'); process.exit(schlecht ? 1 : 0);
