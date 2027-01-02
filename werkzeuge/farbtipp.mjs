// Prüft in der Charaktersammlung bei jeder Figur und jeder Breite: alle acht Farben lassen sich antippen und die Werte darunter sind ganz zu sehen.
// Handys bekommen dabei 40 Punkte Kamera-Aussparung links, sie schiebt das Fenster nach rechts (daran lag es am 02.01.2027).
// Aufruf: node werkzeuge/farbtipp.mjs [adresse]  ->  pruefbilder/farbtipp_….png
import { starteBrowser } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:5173/', br = await starteBrowser(true);
let fehler = 0; const pruefe = (ok, was, m = '') => { if (!ok) fehler++; console.log(ok ? 'gut   ' : 'FEHLER', was, ok ? '' : m); };
for (const [w, h, touch] of [[832, 384, 1], [844, 390, 1], [915, 412, 1], [667, 375, 1], [640, 360, 1], [740, 340, 1], [1024, 768, 1], [1280, 720, 0], [1920, 1080, 0]]) {
  const s = await (await br.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch, deviceScaleFactor: touch ? 2 : 1, locale: 'de-DE' })).newPage(); s.on('pageerror', (e) => pruefe(false, e.message));
  await s.addInitScript(() => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'tilda'], fassung: 2, sprache: 'de' })); });
  await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); await s.click('.held .sammlungsknopf'); await s.waitForSelector('.skinwahl .skin'); if (touch) await s.addStyleTag({ content: ':root { --rueck: 108px !important; }' }); await s.waitForTimeout(600);
  const tipp = (x, y) => (touch ? s.touchscreen.tap(x, y) : s.mouse.click(x, y));
  for (const f of ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
    await s.click(`.sammlung .karte.${f}`); await s.waitForTimeout(150);
    const lage = await s.evaluate(() => { const p = document.querySelector('.sammlung'), r = p.getBoundingClientRect(), w = p.querySelector('.werte').getBoundingClientRect(); return { fehlt: Math.round(p.scrollHeight - p.clientHeight), unten: Math.round(r.bottom - w.bottom), rand: Math.round(innerHeight - r.bottom) }; });
    pruefe(lage.fehlt <= 0 && lage.rand >= 0, `${w}x${h} ${f}: alles ohne Schieben zu sehen`, JSON.stringify(lage));
    const nicht = [];
    for (let n = 0; n < 8; n++) {
      const d = s.locator('.sammlung .design').nth(n); await d.scrollIntoViewIfNeeded(); const q = await d.boundingBox(), x = q.x + q.width * 0.85, y = q.y + q.height / 2;
      await tipp(x, y); await s.waitForTimeout(40);
      if (await d.getAttribute('aria-pressed') !== 'true') nicht.push(`${n + 1} verdeckt von ${await s.evaluate(([a, b]) => { const e = document.elementFromPoint(a, b); return `${e?.tagName}.${e?.className}`; }, [x, y])}`);
    }
    pruefe(!nicht.length, `${w}x${h} ${f}: alle acht Farben`, nicht.join(', '));
  }
  await s.locator('.sammlung').evaluate((e) => { e.scrollTop = 0; }); await s.waitForTimeout(1200); await s.screenshot({ path: `pruefbilder/farbtipp_${w}.png` }); await s.context().close();
}
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
