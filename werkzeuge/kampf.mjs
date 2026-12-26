// Bilder aus einem laufenden Kampf, Computer gegen Computer. Aufruf: node werkzeuge/kampf.mjs <adresse> [pc|handy] [stufe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', geraet = 'pc', stufe = 'hoch'] = process.argv.slice(2);
const br = await starteBrowser(geraet === 'pc');
const s = await (await br.newContext(geraet === 'pc' ? { viewport: { width: 1280, height: 720 } } : { viewport: { width: 851, height: 393 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true })).newPage();
s.on('console', (m) => { if (m.type() === 'error') console.log('Konsole:', m.text()); });
s.on('pageerror', (e) => console.log('Fehler:', e.message));
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ qualitaet: q })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung && document.querySelector(".titel.bereit")', null, { timeout: 40000 });
const bild = (n) => s.screenshot({ path: `pruefbilder/kampf_${geraet}_${n}.png` });
await s.evaluate(() => window.pruefung.lauf(30)); await bild('0_titel');
await s.evaluate((h) => { const p = window.pruefung; p.starte('zwei'); if (h) p.touch.zeige(true); }, geraet !== 'pc');
await s.evaluate(() => {
  // Beide denken selbst; hält an, sobald die Bedingung stimmt
  window.bis = (f, max = 9000, nach = 0) => {
    const p = window.pruefung; let n = 0, vorher = 0;
    for (; n < max; n++) {
      const e = [0, 1].map((i) => p.denke(i));
      p.lauf(1, e[0], n > max - 3 || vorher > 0 || (n % 3 === 0), e[1]);
      if (vorher === 0 && f(p.zustand())) { vorher = 1; max = n + nach + 1; }
    }
    return p.zustand().phaseZeit;
  };
});
await s.evaluate(() => window.pruefung.lauf(75)); await s.waitForTimeout(250); await bild('1_bereit');
const wann = async (name, f, nach) => { await s.evaluate(`window.bis(${f}, 7000, ${nach})`); await bild(name); };
await wann('2_treffer', '(z) => z.kaempfer.some((k) => k.lage === 11 && k.starre > 0)', 1);
await wann('3_hammer', '(z) => z.kaempfer.some((k) => k.lage === 10 && k.angriff === 2 && k.zeit === 8)', 0);
await wann('4_laden', '(z) => z.kaempfer.some((k) => k.laedt && k.ladung > 8)', 0);
await wann('5_wucht', '(z) => z.kaempfer.some((k) => k.taumelt && k.starre > 6)', 1);
await wann('6_flug', '(z) => z.kaempfer.some((k) => k.taumelt && k.starre === 0 && Math.hypot(k.vx, k.vy) > 250)', 7);
const l = await s.evaluate(() => window.pruefung.zustand().kaempfer.reduce((a, k) => a + k.leben, 0));
await wann('7_rauswurf', `(z) => z.kaempfer.reduce((a, k) => a + k.leben, 0) < ${l}`, 5);
await s.evaluate(() => { window.pruefung.zustand().kaempfer[1].leben = 1; });
await wann('8_finale', '(z) => z.kaempfer.some((k) => k.leben === 1 && k.taumelt && k.prozent > 90 && k.starre > 5)', 3);
await s.evaluate('window.bis((z) => z.phase === 2, 9000, 0)');
await s.evaluate(() => window.pruefung.lauf(170)); await s.waitForTimeout(700); await bild('9_sieg');
console.log(await s.evaluate(() => JSON.stringify(window.pruefung.zustand().kaempfer.map((k) => [k.leben, k.prozent]))));
await br.close();
