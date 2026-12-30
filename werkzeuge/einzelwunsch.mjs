// Eine einzelne Sparte im Charaktereditor als Wunsch abschicken. Server und Anmeldung sind nachgestellt, es geht nichts nach draußen. Aufruf: node werkzeuge/einzelwunsch.mjs
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', br = await starteBrowser(), s = await (await br.newContext({ viewport: { width: 851, height: 393 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.goto(`${H}diashow.html?figur=kai&bauen&pruefen`); await s.waitForSelector('.bereit', { timeout: 90000 });
const geschickt = await s.evaluate(async () => {
  const e = window.skineditor, z = [];
  document.querySelector('#schau').classList.add('team'); e.setzeTeam(true);
  // Statt des echten Kontos
  Object.defineProperty(e.konto, 'angemeldet', { get: () => true, configurable: true }); e.konto.schicke = async (t, art) => { z.push([t, art]); };
  const d = document.querySelector('details[data-id=extra]'); d.open = true; await new Promise((r) => setTimeout(r, 300));
  const zu = d.querySelector('[data-einzeln]').disabled;
  [...d.querySelectorAll('.nuridee')].at(-1).click(); d.querySelector('[data-einzeln]').click(); await new Promise((r) => setTimeout(r, 300));
  const doppelt = d.querySelector('[data-einzeln]').disabled; d.querySelector('[data-einzeln]').scrollIntoView({ block: 'center' });
  return { zu, doppelt, z, sagt: d.querySelector('.einzeln p').textContent };
});
await s.waitForTimeout(500); await s.screenshot({ path: 'pruefbilder/einzelwunsch.png' });
console.log(JSON.stringify(geschickt, null, 1));
await br.close(); process.exit(geschickt.zu && geschickt.doppelt && geschickt.z.length === 1 ? 0 : 1);
