// Große Figur im Menü heranholen, drehen und hoch und runter fahren, mit echten zwei Fingern: node werkzeuge/heranzoomen.mjs [adresse]  ->  pruefbilder/zoom_….png
import { starteBrowser } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:5173/', br = await starteBrowser(true);
let fehler = 0; const pruefe = (ok, was, m = '') => { if (!ok) fehler++; console.log(ok ? 'gut   ' : 'FEHLER', was, m); };
for (const [b, h, touch] of [[851, 393, 1], [667, 375, 1], [1280, 720, 0]]) {
  const s = await (await br.newContext({ viewport: { width: b, height: h }, hasTouch: !!touch, isMobile: !!touch, deviceScaleFactor: touch ? 2 : 1, locale: 'de-DE' })).newPage();
  s.on('pageerror', (e) => pruefe(false, e.message));
  await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, sprache: 'de' })));
  await s.goto(`${H}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); await s.waitForTimeout(2500);
  const bild = (n) => s.waitForTimeout(700).then(() => s.screenshot({ path: `pruefbilder/zoom_${b}_${n}.png` })), lage = () => s.evaluate(() => window.lupe());
  const cdp = await s.context().newCDPSession(s), tipp = (type, l) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: l.map(([x, y], id) => ({ x, y, id })) });
  const X = b * 0.78;
  const zoom = async (von, bis, y) => { if (!touch) { await s.mouse.move(X, y); await s.mouse.wheel(0, von < bis ? -240 : 240); await s.mouse.wheel(0, von < bis ? -240 : 240); await s.mouse.wheel(0, von < bis ? -240 : 240); return; }
    await tipp('touchStart', [[X - von, y]]); await tipp('touchStart', [[X - von, y], [X + von, y]]); for (let i = 1; i <= 12; i++) { const d = von + ((bis - von) * i) / 12; await tipp('touchMove', [[X - d, y], [X + d, y]]); await s.waitForTimeout(16); } await tipp('touchEnd', []); };
  const zieh = async (dx, dy) => { const y = h * 0.5; if (!touch) { await s.mouse.move(X, y); await s.mouse.down(); await s.mouse.move(X + dx, y + dy, { steps: 12 }); await s.waitForTimeout(150); await s.mouse.up(); return; }
    await tipp('touchStart', [[X, y]]); for (let i = 1; i <= 12; i++) { await tipp('touchMove', [[X + (dx * i) / 12, y + (dy * i) / 12]]); await s.waitForTimeout(16); } await s.waitForTimeout(150); await tipp('touchEnd', []); };
  for (const [wo, hin] of [['menue', null], ['sammlung', '.held .sammlungsknopf'], ['kampf', '.spielen']]) {
    if (hin) { if (wo === 'kampf') await s.click('.zurueckknopf'); await s.click(hin); await s.waitForTimeout(500); }
    let l = await lage(); pruefe(l.nah === 1, `${b} ${wo}: fängt ganz an`); await bild(`${wo}_0`);
    const mitte = l.mitte; await zoom(22, 66, h * 0.3); l = await lage(); pruefe(l.nah > 2.5 && l.mitte > mitte, `${b} ${wo}: heran zum Gesicht`, JSON.stringify(l)); await bild(`${wo}_1nah`);
    const dreh = l.dreh, m = l.mitte; await zieh(0, -h * 0.35); l = await lage(); pruefe(l.mitte < m - 0.1 && l.dreh === dreh, `${b} ${wo}: runter ohne Drehen`, JSON.stringify(l)); await bild(`${wo}_2unten`);
    const u = l.mitte; await zieh(60, 15); l = await lage(); pruefe(l.mitte === u && l.dreh !== dreh, `${b} ${wo}: drehen ohne Höhe`);
    await zoom(66, 22, h * 0.5); if (!touch) await zoom(66, 22, h * 0.5); l = await lage(); pruefe(l.nah < 1.6, `${b} ${wo}: wieder weg`, JSON.stringify(l));
    await zoom(22, 66, h * 0.3);
  }
  await s.click('.zurueckknopf'); await s.click('.held .sammlungsknopf'); await zoom(22, 66, h * 0.3);
  await s.click('.sammlung .design >> nth=3'); await s.waitForTimeout(300); pruefe((await lage()).nah > 2.5, `${b}: neue Farbe, bleibt nah`);
  for (const f of ['onno', 'adnaya', 'kai', 'sojina']) { await s.click(`.sammlung .karte.${f}`); await s.waitForTimeout(600); pruefe((await lage()).nah === 1, `${b} ${f}: neuer Crush, wieder ganz`); await zoom(15, 90, h * 0.3); await bild(f); await zieh(0, -h * 0.35); await bild(`${f}_unten`); }
  const p = [X, h * 0.3]; for (let i = 0; i < 2; i++) { if (touch) await s.touchscreen.tap(...p); else await s.mouse.click(...p); } pruefe((await lage()).nah === 1, `${b}: zweimal tippen geht zurück`);
  await s.context().close();
}
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
