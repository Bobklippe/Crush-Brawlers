// Prüft den Loop im Klang-Editor: ein Klang, zwei im Wechsel, Ändern in der Schleife, Ausschalten. Dazu Bilder hochkant, quer und am PC.
// Aufruf: node werkzeuge/klangloop.mjs (Seite auf 5173, anders mit SEITE)
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const H = (process.env.SEITE ?? 'http://localhost:5173/').replace(/\/?$/, '/');
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const br = await starteBrowser(true);
for (const [art, o] of [['hoch', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['quer', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['klein', { viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['kleinquer', { viewport: { width: 640, height: 360 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['pc', { viewport: { width: 1280, height: 720 } }]]) {
  const s = await (await br.newContext(o)).newPage(); s.on('pageerror', (e) => pruefe(`${art}: kein Absturz`, false, e.message));
  // Nur der Editor startet mit drei Angaben (wann, ab, Dauer)
  await s.addInitScript(() => { window.starts = []; const alt = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (a.length === 3) window.starts.push(+a[1].toFixed(2)); return alt.apply(this, a); }; });
  await s.goto(`${H}klang.html#tilda|boden-0`); await s.waitForSelector('#schau.bereit', { timeout: 90000 }); await s.waitForSelector('[data-quelle="3"]', { timeout: 15000 });
  const hole = async (ms) => { await s.evaluate(() => { window.starts = []; }); await s.waitForTimeout(ms); return s.evaluate(() => window.starts); };
  const text = () => s.locator('[data-tu=spielen]').textContent(), an = () => s.locator('[data-tu=loop]').getAttribute('aria-pressed');
  const ab = await s.evaluate(async () => (await (await fetch('./klangvorschlaege/tilda.json')).json())['boden-0'].map((v) => v.ab)), ist = (x, i) => Math.abs(x - ab[i]) < 0.15;
  await s.locator('[data-quelle="1"]').click(); await s.click('[data-tu=loop]');
  let l = await hole(6000); pruefe(`${art}: ein Klang wiederholt sich`, l.length >= 2 && l.every((x) => ist(x, 1)) && await an() === 'true', { l, ab });
  await s.locator('[data-quelle="2"]').click(); l = await hole(6000); pruefe(`${art}: neuer Vorschlag läuft in der Schleife`, l.length >= 2 && l.every((x) => ist(x, 2)), l);
  await s.click('[data-tu=loop]'); l = await hole(2500); pruefe(`${art}: aus heißt aus`, !l.length && await an() === 'false' && await text() === 'Abspielen', l);
  await s.locator('[data-platz="1"]').click(); await s.locator('[data-quelle="3"]').click(); await s.waitForTimeout(300); await s.evaluate(() => { window.starts = []; }); await s.click('[data-tu=loop]');
  await s.waitForTimeout(4000); l = await s.evaluate(() => window.starts); pruefe(`${art}: zwei Klänge wechseln, Klang 1 zuerst`, l.length >= 4 && l.every((x, i) => ist(x, i % 2 ? 3 : 2)), { l, ab });
  await s.locator('[data-quelle="4"]').click(); l = await hole(4000); pruefe(`${art}: Ändern behält den Wechsel`, l.some((x) => ist(x, 4)) && l.some((x) => ist(x, 2)) && l.every((x, i) => !i || x !== l[i - 1]), l);
  await s.screenshot({ path: `pruefbilder/klangloop_${art}.png` });
  await s.click('[data-tu=spielen]'); await s.locator('[data-platz="0"]').click(); l = await hole(5000); pruefe(`${art}: nach Anhalten nur der angetippte Klang`, l.length >= 2 && l.every((x) => ist(x, 2)), l);
  const voll = await s.evaluate(() => [...document.querySelectorAll('.zeit button')].every((b) => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.height >= 36; })); pruefe(`${art}: alle Knöpfe im Bild`, voll);
  await s.context().close();
}
await br.close(); process.exit(fehler ? 1 : 0);
