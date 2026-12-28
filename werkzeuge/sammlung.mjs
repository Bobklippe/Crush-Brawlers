// Prüft Hauptbildschirm und Charaktersammlung: Figur wechseln, Design anziehen, mit dem Finger drehen, merken.
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); if (!ok) fehler++; };
const br = await starteBrowser(true);
for (const [n, o, f] of [['pc', { viewport: { width: 1280, height: 720 } }, 'tilda'], ['handy', { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, 'adnaya'], ['tablet', { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }, 'onno']]) {
  const s = await (await br.newContext(o)).newPage(); s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); s.on('console', (m) => { if (m.type() === 'error') pruefe('Keine Meldung', false, m.text().slice(0, 200)); });
  await s.goto(`${adresse}?beobachten&pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForTimeout(2500);
  await s.screenshot({ path: `pruefbilder/held_${n}_1.png` });
  await s.click('.sammlungsknopf'); await s.click(`.sammlung .karte.${f}`); await s.waitForTimeout(600); const steht = () => s.evaluate(() => window.pruefung?.welt.figuren[0].fest); const vorher = await steht(); await s.click('.sammlung .design:nth-of-type(4)'); await s.waitForTimeout(900); await s.screenshot({ path: `pruefbilder/held_${n}_2.png` });
  pruefe(`${n}: Umziehen dreht die Figur nicht`, typeof vorher === 'number' && Math.abs((await steht()) - vorher) < 0.001, `${vorher} ${await steht()}`);
  const b = await s.locator('.held').boundingBox(); await s.mouse.move(b.x + 80, b.y + 150); await s.mouse.down(); await s.mouse.move(b.x + 260, b.y + 150, { steps: 8 }); await s.waitForTimeout(150); await s.mouse.up();
  pruefe(`${n}: Alles in der Sammlung ist zu sehen`, await s.evaluate(() => [...document.querySelectorAll('.sammlung button')].every((k) => { const r = k.getBoundingClientRect(); return r.width > 24 && r.top >= 0 && r.bottom <= innerHeight; })));
  await s.click('.sammlung .kampflos'); await s.waitForTimeout(800); await s.screenshot({ path: `pruefbilder/held_${n}_3.png` });
  const merkt = () => s.evaluate(() => { const e = JSON.parse(localStorage.getItem('crush-brawlers-einstellungen')); return `${e.figuren[0]} ${e.kleid[e.figuren[0]]}`; });
  pruefe(`${n}: Wahl ist gemerkt`, (await merkt()) === `${f} 3`, await merkt());
  pruefe(`${n}: Name steht am Knopf`, (await s.textContent('.sammlungsknopf b')).toLowerCase() === f);
  await s.click('.titel .ueben'); await s.click('.kampflos:visible'); await s.waitForTimeout(900);
  pruefe(`${n}: So geht sie auch in den Kampf`, (await s.evaluate(() => document.querySelector('.tafel.t1 .bildnis').style.backgroundImage)).includes(`${f}4`)); await s.screenshot({ path: `pruefbilder/held_${n}_4.png` });
}
await br.close(); process.exit(fehler ? 1 : 0);
