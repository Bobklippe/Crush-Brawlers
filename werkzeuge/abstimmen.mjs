// Prüft das Abstimmen über Arena und Spielart: Gast macht die Lobby auf, ein zweiter stimmt ab, der Chef des Teams hat das letzte Wort. Bilder: pruefbilder/stimme_*.png
// Nur lokal, Testkonten werden am Ende gelöscht. Aufruf: node werkzeuge/abstimmen.mjs. Seite auf 5173, Vermittlungsserver auf 8787.
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', S = 'http://localhost:8787', nr = Date.now() % 100000, PASS = 'probe-passwort';
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const br = await starteBrowser(true);
const PC = { viewport: { width: 1280, height: 720 } }, QUER = { viewport: { width: 740, height: 340 }, hasTouch: true, isMobile: true }, TABLET = { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true };
async function oeffne(url, optionen, figur, sprache = 'de') {
  const s = await (await br.newContext(optionen)).newPage();
  s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message));
  await s.addInitScript(([f, sp]) => { performance.setResourceTimingBufferSize(5000); window.modul = (n) => import(performance.getEntriesByType('resource').map((r) => r.name).filter((u) => u.includes(`${n}.ts`)).at(-1)); if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, qualitaet: 'niedrig', sprache: sp })); }, [figur, sprache]);
  await s.goto(url); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); return s;
}
const warte = (s, f, a) => s.waitForFunction(f, a, { timeout: 8000 }).then(() => true, () => false);
const bild = async (s, n) => { await s.waitForTimeout(350); await s.screenshot({ path: `pruefbilder/stimme_${n}.png` }); };
const tippe = (s, w) => s.click(`.abstimmung [data-merk="${w}"]`), auf = (s) => s.click('.abstimmknopf'), zu = (s) => s.click('.abstimmung .zurueckknopf');
const karte = (s, k) => warte(s, (k) => window.netz().lobby.karte === k, k), hinweis = (s, t) => warte(s, (t) => document.querySelector('.raum .hinweis')?.textContent.includes(t), t);
const konto = (s, mail, name) => s.evaluate(async ([m, p, n]) => { const { konto } = await window.modul('netz/konto'); await konto.anmelden(m, p, n, { figur: 'tilda', kleid: 0 }); }, [mail, PASS, name]);
const clan = (s, t) => s.evaluate(async (t) => { const { konto } = await window.modul('netz/konto'); return konto.clan(t).then(() => 'ok', (e) => e.grund); }, t);
const loesche = (s) => s.evaluate(async (p) => { const { konto } = await window.modul('netz/konto'); await konto.loesche(p); return !konto.angemeldet; }, PASS);

const a = await oeffne(`${H}?beobachten`, PC, 'tilda'); await a.click('.titel .online'); await a.waitForSelector('.plaetze8');
const link = await a.evaluate(() => location.href), b = await oeffne(link, QUER, 'onno', 'en');
// Chef des Teams und Chef eines fremden Clans
const c = await oeffne(H, TABLET, 'sojina'), d = await oeffne(H, PC, 'kai');
await konto(c, `chef${nr}@example.org`, `Chef ${nr}`); await konto(d, `fremd${nr}@example.org`, `Fremd ${nr}`);
try {
  pruefe('Teamclan angelegt', await clan(c, { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 }) === 'ok');
  pruefe('Fremder Clan angelegt', await clan(d, { tat: 'neu', name: `Andere${nr}`, kuerzel: randomBytes(2).toString('hex').toUpperCase().replace(/\d/g, 'X').slice(0, 3), farbe: 1, schrift: 0 }) === 'ok');
  await a.click('.raum .kampflos'); await b.waitForSelector('.abstimmknopf');
  await b.click('.raum .kampflos'); await warte(a, () => window.netz().lobby.leute[1].bereit);
  await auf(b); await tippe(b, 'karte leuchtturm');
  pruefe('Stimme zählt, entscheidet nicht', await warte(a, () => document.querySelector('[data-merk="karte leuchtturm"] .stimmen')?.textContent === '1') && await karte(a, 'dachgarten'));
  pruefe('Wer etwas anderes will, ist nicht mehr bereit', await a.evaluate(() => !window.netz().lobby.leute[1].bereit)); pruefe('Anführer erfährt es', await hinweis(a, 'ist für: Leuchtturm')); await bild(b, 'quer'); await bild(a, 'kampf');
  const u = await b.evaluate(() => { const k = document.querySelector('.abstimmung .kasten'), r = k.getBoundingClientRect(), z = document.querySelector('.abstimmung .zurueckknopf').getBoundingClientRect(); return { drin: r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth, breit: k.scrollWidth <= k.clientWidth, rollt: k.scrollHeight > k.clientHeight + 1, frei: r.left >= z.right || r.top >= z.bottom }; });
  pruefe('Fenster passt aufs Handy quer', u.drin && u.breit && !u.rollt && u.frei, u);
  await auf(a); await tippe(a, 'karte leuchtturm'); pruefe('Beim Anführer gilt es sofort', await karte(b, 'leuchtturm')); await zu(b);
  pruefe('Mitspieler wird um Zustimmung gebeten', await hinweis(b, 'has decided: ')); await bild(b, 'entschieden');
  await d.goto(link); await d.waitForSelector('.abstimmknopf', { timeout: 90000 }); await auf(d); await tippe(d, 'karte traeger');
  pruefe('Chef eines fremden Clans hat kein Vorrecht', await warte(a, () => window.netz().lobby.leute[2]?.stimme.karte === 'traeger') && await karte(a, 'leuchtturm'));
  await c.goto(link); await c.waitForSelector('.abstimmknopf', { timeout: 90000 }); await auf(c); await bild(a, 'pc');
  pruefe('Alle sehen, wer das letzte Wort hat', await warte(a, (n) => document.querySelector('.abstimmung p')?.textContent.includes(n), `Chef ${nr}`));
  await tippe(c, 'karte burgruine'); pruefe('Chef des Teams entscheidet', await karte(a, 'burgruine')); await bild(c, 'tablet');
  await tippe(a, 'karte dachgarten'); pruefe('Danach stimmt der Anführer nur noch ab', await warte(c, () => window.netz().lobby.leute[0].stimme.karte === 'dachgarten') && await karte(c, 'burgruine')); await bild(a, 'pc_danach');
  await zu(c); for (const s of [b, c]) await s.click('.raum .kampflos'); await zu(d); await d.click('.raum .kampflos'); await zu(a);
  pruefe('Bereit heißt zugestimmt, Start frei', await warte(a, () => !document.querySelector('.raum .kampflos').disabled)); await a.click('.raum .kampflos');
  pruefe('Kampf beginnt, Stimmen sind leer', await warte(b, () => window.netz().lobby.laeuft && window.netz().lobby.leute.every((m) => !m.stimme.karte) && !window.netz().lobby.fest.karte));
} finally { for (const s of [c, d]) pruefe('Testkonto gelöscht', await loesche(s).catch((e) => { console.log(e.message); return false; })); }
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles in Ordnung'); process.exit(fehler ? 1 : 0);
