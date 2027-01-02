// Meldungen von selbst an, Hinweisleiste und Einladen im Clan ohne Freundschaft: node werkzeuge/einladung.mjs [adresse] [konto-server-port]
// Nur gegen einen eigenen Prüfserver, die Konten bleiben dort stehen (Start siehe handbuch/online.md). Der Push-Dienst ist nachgestellt, den echten prüft meldung.mjs.
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:4333/', port = process.argv[3] ?? '8796';
const br = await starteBrowser(true), nr = Date.now().toString(36).slice(-5); let schlecht = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); if (!ok) schlecht++; };
const warte = (s, f, a, t = 20000) => s.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
async function auf(c) { const s = await c.newPage(); s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); s.on('dialog', (d) => d.accept()); await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); return s; }
async function neu(name, b, h, finger, erlaubt, sprache) {
  const c = await br.newContext({ viewport: { width: b, height: h }, hasTouch: finger, isMobile: finger, deviceScaleFactor: finger ? 2 : 1 });
  await c.addInitScript(([p, erlaubt, sprache]) => {
    const W = WebSocket, f = fetch; window.WebSocket = class extends W { constructor(u, q) { super(String(u).replace(':8787', `:${p}`), q); } }; window.fetch = (u, o) => f(typeof u === 'string' ? u.replace(':8787', `:${p}`) : u, o);
    if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: 'niedrig', sprache }));
    // Nachgestellter Browser: Erlaubnis und Abo bleiben im Speicher der Seite
    const lies = (k) => localStorage.getItem(`probe-${k}`); if (!lies('recht')) localStorage.setItem('probe-recht', erlaubt ? 'granted' : 'default'); window.gefragt = 0;
    Object.defineProperty(Notification, 'permission', { get: () => lies('recht') }); Notification.requestPermission = async () => { if (lies('recht') === 'default') { window.gefragt++; localStorage.setItem('probe-recht', 'granted'); } return lies('recht'); };
    const b64 = (n) => btoa(String.fromCharCode(...Array.from({ length: n }, (_, i) => i ? i : 4))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const abo = () => lies('abo') ? { toJSON: () => ({ endpoint: lies('abo'), keys: { p256dh: b64(65), auth: b64(16) } }), unsubscribe: async () => { localStorage.removeItem('probe-abo'); return true; } } : null;
    PushManager.prototype.getSubscription = async () => abo(); PushManager.prototype.subscribe = async () => { localStorage.setItem('probe-abo', `https://fcm.googleapis.com/fcm/send/probe-${Math.random()}`); return abo(); };
  }, [port, erlaubt, sprache]);
  const s = await auf(c);
  await s.evaluate(() => document.querySelector('.rangknopf').click()); await s.click('.konto .reiterwahl button:nth-child(2)');
  const ein = s.locator('.konto form input'); await ein.nth(0).fill(name); await ein.nth(1).fill(`${name}@example.com`); await ein.nth(2).fill('probe-probe-1'); await s.click('.konto form .haupt');
  await s.waitForSelector('.konto .werte', { timeout: 15000 }); await s.evaluate(() => document.querySelector('dialog.rang[open]').close());
  return s;
}
const A = `Anna${nr}`, B = `Berta${nr}`, FRAGE = () => !!document.querySelector('.post.an [data-text=meldungenFrage]'), KEINE = () => !document.querySelector('.post.an [data-text=meldungenFrage]');
const online = (s) => s.evaluate(() => document.querySelector('.hauptwahl .online').click()), knopf = (s, t) => warte(s, (t) => document.querySelector('.meldeknopf')?.dataset.text === t, t);
const a = await neu(A, 1280, 720, false, true, 'de'); let b = await neu(B, 667, 375, true, false, 'en');
pruefe('Schon erlaubt: von selbst an, ohne Frage', await warte(a, () => localStorage.getItem('probe-abo')) && await a.evaluate(KEINE));
pruefe('Noch nicht erlaubt: Hinweis erscheint', await warte(b, FRAGE)); await b.waitForTimeout(600); await b.screenshot({ path: 'pruefbilder/einladung_frage_handy.png' });
await b.tap('.post .ja'); pruefe('Weiter: Browser fragt einmal, danach an', await warte(b, () => localStorage.getItem('probe-abo') && window.gefragt === 1) && await warte(b, KEINE));
// Clan ohne Freundschaft
const clan = (s) => s.evaluate(() => document.querySelector('.titel .clanknopf').click());
await clan(a); await a.waitForSelector('.farbwahl'); const g = await a.$$('.zweifelder input'); await g[0].fill(`Dach ${nr}`); await g[1].fill(nr.slice(-3)); await a.click('.clanfenster form .haupt');
await a.waitForSelector('.clanfenster .neuerFreund'); await a.fill('.clanfenster .neuerFreund input', B); await a.click('.clanfenster .neuerFreund button');
await clan(b); await b.waitForSelector('.clanfenster .freund .ja'); await b.tap('.clanfenster .freund .ja'); await a.waitForSelector('.clanfenster .leute .freund:nth-child(2)');
await a.evaluate(() => document.querySelector('.clanfenster').close()); await b.evaluate(() => document.querySelector('.clanfenster').close()); await online(a);
const LAGE = ([n, l]) => [...document.querySelectorAll('.raum .freunde .freund')].some((z) => z.textContent.includes(n) && z.classList.contains(l) && !z.querySelector('.ja')?.disabled);
pruefe('Clan-Mitglied steht in der Lobby, online', await a.waitForSelector('.freunde [data-text=ausDemClan]', { timeout: 15000 }).then(() => true, () => false) && await warte(a, LAGE, [B, 'da']));
// Ausschalten bleibt aus, auch nach einem Neustart
await online(b); await knopf(b, 'meldungenAn'); await b.evaluate(() => document.querySelector('.meldeknopf').scrollIntoView()); await b.waitForTimeout(400); await b.screenshot({ path: 'pruefbilder/einladung_lobby_handy.png' });
await b.evaluate(() => document.querySelector('.meldeknopf').click()); pruefe('Ausschalten', await knopf(b, 'meldungenAus'));
const c = b.context(); await b.close(); b = await auf(c); await b.waitForTimeout(2500);
pruefe('Bleibt nach Neustart aus, keine neue Frage', await b.evaluate(() => !localStorage.getItem('probe-abo') && !document.querySelector('.post.an')));
await online(b); await knopf(b, 'meldungenAus'); await b.evaluate(() => document.querySelector('.meldeknopf').click()); pruefe('Wieder einschalten', await knopf(b, 'meldungenAn'));
await b.close(); const weg = await warte(a, LAGE, [B, 'weg']);
pruefe('Clan-Mitglied ist weg und trotzdem einladbar', weg); await a.waitForTimeout(400); await a.screenshot({ path: 'pruefbilder/einladung_lobby_pc.png' });
await a.evaluate((n) => [...document.querySelectorAll('.raum .freunde .freund')].find((z) => z.textContent.includes(n)).querySelector('.ja').click(), B); pruefe('Einladung angenommen vom Server', await a.waitForSelector('.platz.geladen', { timeout: 15000 }).then(() => true, () => false));
b = await auf(c); pruefe('Einladung wartet im Spiel', await warte(b, (n) => document.querySelector('.post.an')?.textContent.includes(n), A));
if (!schlecht) { await b.tap('.post .ja'); pruefe('Annehmen führt in die Lobby', await warte(a, () => document.querySelectorAll('.platz.geladen').length === 0 && window.netz?.().lobby.leute.length !== 1)); }
await br.close(); console.log(schlecht ? `${schlecht} Auffälligkeiten` : 'alles sitzt'); process.exit(schlecht ? 1 : 0);
