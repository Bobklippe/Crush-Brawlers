// Zwei frische Testkonten suchen sich in der Lobby: node werkzeuge/gegnersuche.mjs [adresse] [konto-server-port]
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:4333/', port = process.argv[3] ?? '8795';
const br = await starteBrowser(true), z = Date.now().toString(36); let schlecht = 0;
const neu = async (i, b, h, finger) => {
  const c = await br.newContext({ viewport: { width: b, height: h }, hasTouch: finger, isMobile: finger, serviceWorkers: 'block' }), s = await c.newPage();
  s.on('pageerror', (e) => { schlecht++; console.log(i, 'FEHLER', e.message); });
  // Die gebaute Seite spricht mit Port 8787, hier auf den eigenen Prüfserver umlenken
  await s.addInitScript((p) => { const W = WebSocket, f = fetch; window.WebSocket = class extends W { constructor(u, q) { super(String(u).replace(':8787', `:${p}`), q); } }; window.fetch = (u, o) => f(typeof u === 'string' ? u.replace(':8787', `:${p}`) : u, o); localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, sprache: 'de' })); }, port);
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); await s.waitForTimeout(1500);
  await s.evaluate(() => document.querySelector('.rangknopf').click()); await s.click('.konto .reiterwahl button:nth-child(2)');
  const ein = s.locator('.konto form input'); await ein.nth(0).fill(`Probe${i}${z.slice(-5)}`); await ein.nth(1).fill(`probe${i}${z}@example.com`); await ein.nth(2).fill('probe-probe-1'); await s.click('.konto form .haupt');
  await s.waitForSelector('.konto .werte', { timeout: 15000 }).catch(async () => { schlecht++; console.log(i, 'Anmelden:', await s.textContent('.konto')); });
  if (await s.locator('.konto .suche').count()) { schlecht++; console.log('Suche steht noch im Profil'); }
  await s.screenshot({ path: `pruefbilder/suche_${i}_profil.png` });
  await s.evaluate(() => document.querySelector('dialog.rang').close()); await s.evaluate(() => document.querySelector('.hauptwahl .online').click());
  await s.waitForSelector('.raum .suche', { timeout: 15000 }); await s.waitForTimeout(500); await s.screenshot({ path: `pruefbilder/suche_${i}_1.png` }); return s;
};
const a = await neu(1, 1280, 720, false), b = await neu(2, 667, 375, true);
const sucht = (s) => s.locator('.raum .suche.laeuft').count();
await a.click('.raum .suche'); await a.waitForTimeout(2500); await a.screenshot({ path: 'pruefbilder/suche_1_2.png' }); if (!await sucht(a)) { schlecht++; console.log('Suche läuft nicht'); }
await a.click('.raum .suche'); await a.waitForTimeout(600); if (await sucht(a)) { schlecht++; console.log('Beenden geht nicht'); }
await a.click('.raum .suche'); await a.waitForTimeout(3500); await b.click('.raum .suche'); await b.waitForTimeout(900); await b.screenshot({ path: 'pruefbilder/suche_2_2.png' });
await Promise.all([a, b].map((s) => s.waitForFunction(() => (document.querySelector('.raum')?.innerText.match(/Probe[12]/g) ?? []).length >= 2, null, { timeout: 20000 }).catch(() => { schlecht++; console.log('nicht gefunden'); })));
await a.waitForTimeout(800); await a.screenshot({ path: 'pruefbilder/suche_1_3.png' }); await b.screenshot({ path: 'pruefbilder/suche_2_3.png' });
if (await a.locator('.raum .suche').count()) { schlecht++; console.log('Knopf bleibt zu zweit stehen'); }
await br.close(); console.log(schlecht ? `${schlecht} Auffälligkeiten` : 'alles sitzt'); process.exit(schlecht ? 1 : 0);
