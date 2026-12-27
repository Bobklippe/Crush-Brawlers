// Bilder und Prüfungen in echten Handygrößen, mitten im Kampf. Aufruf: node werkzeuge/handybilder.mjs <adresse>
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/'] = process.argv.slice(2);
const GROESSEN = { klein: [667, 375, 2], schmal: [740, 320, 3], gross: [915, 412, 2.6], tablet: [1080, 810, 2] };
const br = await starteBrowser(true);
await Promise.all(Object.entries(GROESSEN).map(async ([name, [width, height, deviceScaleFactor]]) => {
  const s = await (await br.newContext({ viewport: { width, height }, deviceScaleFactor, hasTouch: true, isMobile: true })).newPage();
  s.on('pageerror', (e) => console.log('FEHLER', name, e.message));
  await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 60000 });
  await s.evaluate(() => { const p = window.pruefung; p.starte('computer'); p.touch.zeige(true); const k = p.zustand().kaempfer; p.lauf(240, {}, false); for (let i = 0; i < 420; i++) p.lauf(1, p.denke(0), i > 400, p.denke(1)); });
  await s.waitForTimeout(500);
  await s.screenshot({ path: `pruefbilder/handy_${name}_kampf.png` });
  // Kämpfer ganz außen: Liegen Tasten über ihnen?
  await s.evaluate(() => { const p = window.pruefung, k = p.zustand().kaempfer; k[0].x = 6800; k[1].x = -6800; k[0].prozent = 62; k[1].prozent = 95; p.lauf(150); });
  await s.waitForTimeout(500);
  await s.screenshot({ path: `pruefbilder/handy_${name}_rand.png` });
  console.log(name, JSON.stringify(await s.evaluate(() => { const i = window.pruefung.welt.info(); return { stufe: i.stufe, aufrufe: i.aufrufe, dreiecke: i.dreiecke, pixel: i.pixel }; })));
}));
await br.close();
