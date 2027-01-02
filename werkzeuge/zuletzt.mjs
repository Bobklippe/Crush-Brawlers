// „Zuletzt online“ im Clan und in der Freundesliste, mit zwei frischen Testkonten: node werkzeuge/zuletzt.mjs [adresse] [konto-server-port]
// Nur gegen einen eigenen Prüfserver, die Konten bleiben dort stehen (Start siehe handbuch/online.md).
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:4333/', port = process.argv[3] ?? '8796';
const br = await starteBrowser(true), nr = Date.now().toString(36).slice(-5); let schlecht = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); if (!ok) schlecht++; };
const warte = (s, f, a, t = 25000) => s.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
async function neu(name, b, h, finger) {
  const c = await br.newContext({ viewport: { width: b, height: h }, hasTouch: finger, isMobile: finger, deviceScaleFactor: finger ? 2 : 1, serviceWorkers: 'block' }), s = await c.newPage();
  s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); s.on('dialog', (d) => d.accept());
  await s.addInitScript((p) => {
    const W = WebSocket, f = fetch, jetzt = Date.now.bind(Date); window.vor = 0; Date.now = () => jetzt() + window.vor;
    window.WebSocket = class extends W { constructor(u, q) { super(String(u).replace(':8787', `:${p}`), q); } }; window.fetch = (u, o) => f(typeof u === 'string' ? u.replace(':8787', `:${p}`) : u, o);
    if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: 'niedrig', sprache: 'de' }));
  }, port);
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 90000 });
  await s.evaluate(() => document.querySelector('.rangknopf').click()); await s.click('.konto .reiterwahl button:nth-child(2)');
  const ein = s.locator('.konto form input'); await ein.nth(0).fill(name); await ein.nth(1).fill(`${name}@example.com`); await ein.nth(2).fill('probe-probe-1'); await s.click('.konto form .haupt');
  await s.waitForSelector('.konto .werte', { timeout: 15000 }); await s.evaluate(() => document.querySelector('dialog.rang[open]').close());
  return s;
}
const A = `Anna${nr}`, B = `Berta${nr}`, a = await neu(A, 1280, 720, false); let b = await neu(B, 667, 375, true);
const clan = (s) => s.evaluate(() => document.querySelector('.titel .clanknopf').click());
const zeile = (s, wo, name, was, t) => warte(s, ([w, n, t]) => [...document.querySelectorAll(w)].some((z) => z.textContent.includes(n) && z.querySelector('small').textContent === t), [wo, name, was], t);
const LEUTE = '.clanfenster .leute .freund', FREUNDE = '.raum .freunde .freund', steht = (s, w) => s.evaluate((w) => [...document.querySelectorAll(w)].map((z) => z.textContent).join(' | '), w);
await clan(a); await a.waitForSelector('.farbwahl'); const g = await a.$$('.zweifelder input'); await g[0].fill(`Dach ${nr}`); await g[1].fill(nr.slice(-3)); await a.click('.clanfenster form .haupt');
await a.waitForSelector('.clanfenster .neuerFreund'); await a.fill('.clanfenster .neuerFreund input', B); await a.click('.clanfenster .neuerFreund button');
await clan(b); await b.waitForSelector('.clanfenster .freund .ja'); await b.tap('.clanfenster .freund .ja'); await a.waitForSelector(`${LEUTE}:nth-child(2) .ja`);
await a.click(`${LEUTE} .ja`); await warte(b, () => document.querySelector('.clanfenster .leute .ja')?.dataset.text === 'clanFreundJa'); await b.tap(`${LEUTE} .ja`);
pruefe('Beide da', await zeile(a, LEUTE, B, 'online') && await zeile(b, LEUTE, A, 'Chef, online'), await steht(a, LEUTE) + await steht(b, LEUTE));
const ordner = b.context(), merk = await ordner.storageState(); await b.close();
pruefe('Offenes Clan-Fenster merkt das Gehen von selbst', await zeile(a, LEUTE, B, 'zuletzt gerade eben', 40000), await steht(a, LEUTE));
await a.evaluate(() => { window.vor = 3 * 3600_000 + 60_000; }); pruefe('Zeit läuft weiter', await zeile(a, LEUTE, B, 'zuletzt vor 3 Stunden', 45000), await steht(a, LEUTE)); await a.screenshot({ path: 'pruefbilder/zuletzt_clan_pc.png' });
await a.evaluate(() => document.querySelector('.clanfenster').close()); await a.evaluate(() => document.querySelector('.hauptwahl .online').click()); await a.waitForSelector('.raum .reiterwahl, .raum .freunde');
pruefe('Freundesliste', await zeile(a, FREUNDE, B, 'zuletzt vor 3 Stunden', 30000), await steht(a, FREUNDE)); await a.waitForTimeout(500); await a.screenshot({ path: 'pruefbilder/zuletzt_freunde_pc.png' });
// Zurück auf dem Handy, auf Englisch: online, und der Chef ist weg
const c = await br.newContext({ viewport: { width: 667, height: 375 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, serviceWorkers: 'block', storageState: merk }); b = await c.newPage();
await b.addInitScript((p) => { const W = WebSocket, f = fetch, jetzt = Date.now.bind(Date); window.vor = 0; Date.now = () => jetzt() + window.vor; window.WebSocket = class extends W { constructor(u, q) { super(String(u).replace(':8787', `:${p}`), q); } }; window.fetch = (u, o) => f(typeof u === 'string' ? u.replace(':8787', `:${p}`) : u, o); const k = 'crush-brawlers-einstellungen'; localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k)), sprache: 'en' })); }, port);
await b.goto(adresse); await b.waitForSelector('.titel.bereit', { timeout: 90000 });
pruefe('Wieder da', await warte(a, ([w, n]) => [...document.querySelectorAll(w)].some((z) => z.textContent.includes(n) && z.querySelector('small').textContent === 'online'), [FREUNDE, B]), await steht(a, FREUNDE));
await a.close(); await clan(b); await b.evaluate(() => { window.vor = 15 * 86400_000; });
pruefe('Chef weg, englisch', await zeile(b, LEUTE, A, 'Leader, last seen 2 weeks ago', 50000), await steht(b, LEUTE)); await b.screenshot({ path: 'pruefbilder/zuletzt_clan_handy.png' });
await b.evaluate(() => document.querySelector('.clanfenster').close()); await b.evaluate(() => document.querySelector('.hauptwahl .online').click()); await b.waitForSelector(FREUNDE, { state: 'attached', timeout: 15000 });
pruefe('Freundesliste englisch', await zeile(b, FREUNDE, A, 'last seen 2 weeks ago', 30000), await steht(b, FREUNDE)); await b.waitForTimeout(500); await b.screenshot({ path: 'pruefbilder/zuletzt_freunde_handy.png' });
await br.close(); console.log(schlecht ? `${schlecht} Auffälligkeiten` : 'alles sitzt'); process.exit(schlecht ? 1 : 0);
