// Prüft Namen mit Sonderzeichen, Clans, Kürzel und beide Chats mit echten Browsern.
// Aufruf: node werkzeuge/clan.mjs [adresse]. Die Testkonten werden am Ende gelöscht.
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/'] = process.argv.slice(2);
const br = await starteBrowser(true), nr = String(Date.now() % 100000);
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); if (!ok) fehler++; };
const warte = (s, f, a, t = 12000) => s.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
const PC = { viewport: { width: 1280, height: 720 } }, HANDY = { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };
async function oeffne(optionen, figur) {
  const s = await (await br.newContext(optionen)).newPage();
  s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); s.on('dialog', (d) => d.accept());
  await s.addInitScript((f) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, qualitaet: 'niedrig', sprache: 'de' })); }, figur);
  await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  return s;
}
const bild = async (s, n) => {
  await s.screenshot({ path: `pruefbilder/clan_${n}.png` });
  // Kein Name darf umbrechen oder abgeschnitten sein
  const krumm = await s.evaluate(() => [...document.querySelectorAll('.schild > bdi')].filter((e) => e.checkVisibility() && e.clientWidth && (e.scrollWidth > e.clientWidth + 1 || e.getClientRects().length > 1)).map((e) => `${e.parentElement.className}: ${e.textContent} ${e.scrollWidth}/${e.clientWidth}`));
  if (krumm.length) pruefe(`Namen passen in eine Zeile (${n})`, false, krumm.join(' | '));
};
const enthaelt = (s, wo, was) => warte(s, ([w, t]) => document.querySelector(w)?.textContent.includes(t), [wo, was]);
const zu = (s, w) => s.click(`${w}[open] .fuss .haupt`);
async function konto(s, name, i) {
  await s.click('.titel .rangknopf'); await s.click('.konto .reiterwahl button:nth-child(2)');
  // Jeder Fehler muss im Spiel zu lesen sein, nicht nur als Hinweis des Browsers
  const sagt = async (was, grund) => { await s.click('.konto form .haupt'); pruefe(`Meldung: ${was}`, await warte(s, (g) => { const m = document.querySelector('.konto .meldung'), r = m?.getBoundingClientRect(); return m?.dataset.text === g && m.contains(document.elementFromPoint(r.x + 5, r.y + r.height / 2)); }, grund)); };
  await sagt('Name fehlt', 'fehlerName'); await s.fill('.konto input[autocomplete=off]', 'HenSoKai'); await sagt('E-Mail fehlt', 'fehlerMail');
  await s.fill('.konto input[type=email]', 'pruefung@example.com'); await s.fill('.konto input[type=password]', 'kurz'); await sagt('Passwort zu kurz', 'fehlerPasswort');
  await s.fill('.konto input[type=password]', 'nur zum Testen 1'); await sagt('Name reserviert', 'fehlerGesperrt');
  await s.fill('.konto input[autocomplete=off]', name); await s.fill('.konto input[type=email]', `clan${i}${nr}@example.com`); await s.fill('.konto input[type=password]', 'nur zum Testen 1');
  await s.click('.konto form .haupt');
  const ok = await warte(s, (n) => document.querySelector('.konto h3')?.textContent === n, name);
  if (ok) await zu(s, '.rang');
  return ok;
}
const A = `o-{♡🧸Maximilian${nr}🧸♡>`, B = `<b>$& ★${nr} $1</b>`, a = await oeffne(PC, 'tilda'), b = await oeffne(HANDY, 'onno');
await bild(b, 'titel_handy'); await bild(a, 'titel_pc');
pruefe('Namen mit Klammern, Pfeil und Stern', await konto(a, A, 1) && await konto(b, B, 2), await a.textContent('.konto') + await b.textContent('.konto'));
// Gründen
await a.click('.titel .clanknopf'); await a.waitForSelector('.farbwahl'); const [name, kurz] = await a.$$('.zweifelder input');
await name.fill('Hakenkreuz-Bande'); await kurz.fill(`★${nr.slice(-2)}`); await a.click('.clanfenster .haupt'); pruefe('Anstößiger Clanname wird abgelehnt', await warte(a, () => document.querySelector('.clanfenster .meldung')?.dataset.text === 'fehlerName'));
await name.fill(`Dachdecker ${nr}`); await a.click('.farbwahl button:nth-child(7)'); await a.click('.schriftwahl button:nth-child(2)'); await a.waitForTimeout(300); await bild(a, 'gruenden');
await a.click('.clanfenster form .haupt'); pruefe('Clan ist gegründet', await enthaelt(a, '.clanfenster h3', `Dachdecker ${nr}`), await a.textContent('.clanfenster'));
// Einladen: Der einfache Name genügt, ohne Sonderzeichen
await a.fill('.clanfenster .neuerFreund input', `omaximilian${nr}`); await a.click('.clanfenster .neuerFreund button'); pruefe('Suche findet auch ohne Sonderzeichen', await warte(a, () => document.querySelector('.clanfenster .meldung')?.dataset.text === 'fehlerSchonDrin'), await a.textContent('.clanfenster .meldung'));
await a.fill('.clanfenster .neuerFreund input', B); await a.click('.clanfenster .neuerFreund button');
pruefe('Einladung poppt beim anderen auf', await enthaelt(b, '.post.an', 'Dachdecker')); await b.waitForTimeout(500); await bild(b, 'einladung');
await b.tap('.post .ja'); await b.waitForSelector('.clanfenster .freund .ja'); await bild(b, 'beitreten'); await b.tap('.clanfenster .freund .ja');
pruefe('Beide im Clan', await warte(a, () => document.querySelectorAll('.clanfenster .freund.da').length === 2) && await warte(b, () => document.querySelectorAll('.clanfenster .freund.da').length === 2));
// Aus dem Clan heraus Freunde werden
const steht = (s, t) => warte(s, (t) => [...document.querySelectorAll('.clanfenster .leute .freund')].some((z) => z.textContent.includes(t)), t);
await a.waitForTimeout(300); await bild(a, 'freund_pc'); await bild(b, 'freund_handy');
await a.click('.clanfenster .leute .freund .ja'); pruefe('Knopf „Freund hinzufügen“ fragt an', await steht(a, 'Angefragt') && await steht(b, 'Anfrage annehmen')); await a.waitForTimeout(500); await bild(a, 'gefragt_pc'); await bild(b, 'gefragt_handy');
await b.tap('.clanfenster .leute .freund .ja'); pruefe('Beide sind Freunde', await steht(a, 'Freund ✓') && await steht(b, 'Freund ✓'));
await zu(a, '.clanfenster'); await a.click('.titel .rangknopf'); await a.waitForTimeout(700); await bild(a, 'profil_pc');
// Spielerbild: beim Anlegen die eigene Figur, danach frei wählbar, der andere sieht es sofort
const traegt = (s, wo, datei) => warte(s, ([w, d]) => { const e = document.querySelector(w); return e && getComputedStyle(e).backgroundImage.includes(d); }, [wo, datei]);
pruefe('Neues Konto zeigt die eigene Figur', await traegt(a, '.konto .meinBild', 'bildnis-tilda'));
await a.click('.konto button.meinBild'); await a.click('.bildwahl .figuren .rund:nth-child(3)'); await a.click('.bildwahl .designs .rund:nth-child(4)'); await a.waitForTimeout(500); await bild(a, 'bildwahl_pc');
await a.click('.bildwahl .haupt'); pruefe('Neues Bild steht im Profil', await traegt(a, '.konto button.meinBild', 'bildnis-adnaya4')); await a.waitForTimeout(400); await bild(a, 'bild_profil_pc');
pruefe('Clanmitglied sieht das neue Bild sofort', await warte(b, () => [...document.querySelectorAll('.clanfenster .kopfbild')].some((e) => e.style.backgroundImage.includes('bildnis-adnaya4')))); await bild(b, 'bild_clan_handy');
await zu(a, '.rang'); await a.click('.titel .clanknopf');
await zu(b, '.clanfenster'); await b.tap('.titel .rangknopf'); await b.waitForTimeout(700); await bild(b, 'profil_handy'); await b.tap('.konto button.meinBild'); await b.waitForTimeout(400); await bild(b, 'bildwahl_handy'); await b.tap('.bildwahl > button:last-child'); await b.waitForSelector('.konto .werte'); await zu(b, '.rang'); await b.tap('.titel .clanknopf'); await b.waitForSelector('.clanfenster .leute .freund');
// Neuer Name, gleiche Person
await zu(b, '.clanfenster');
await b.tap('.titel .rangknopf'); await b.waitForSelector('.konto .klein'); await b.tap('.konto .klein button:first-child'); await b.fill('.konto form input', `Neuer ${nr}`); await b.tap('.konto form .haupt'); pruefe('Name ändern', await enthaelt(b, '.konto h3', `Neuer ${nr}`), await b.textContent('.konto')); await bild(b, 'profil_handy');
await b.tap('.konto .klein button:first-child'); pruefe('Name lässt sich gleich noch einmal ändern', !!(await b.$('.konto form .haupt'))); await b.tap('.konto form button:last-child'); await zu(b, '.rang'); await b.tap('.titel .clanknopf'); await b.waitForSelector('.clanfenster .leute .freund');
pruefe('Umbenannt bleibt man Freund und im Clan', await warte(a, (n) => [...document.querySelectorAll('.clanfenster .leute .freund')].some((z) => z.textContent.includes(n) && z.textContent.includes('Freund ✓')), `Neuer ${nr}`) && await steht(b, 'Freund ✓')); await bild(a, 'umbenannt_pc');
// Clanchat
await a.fill('.clanfenster .chat input', 'Hallo Leute, wer hat Lust?'); await a.keyboard.press('Enter'); pruefe('Clanchat kommt an', await enthaelt(b, '.clanfenster .chat ol', 'wer hat Lust?'));
await b.fill('.clanfenster .chat input', 'Ich, du Hurensohn <img src=x>'); await b.keyboard.press('Enter'); pruefe('Beleidigung wird herausgefiltert, HTML bleibt Text', await enthaelt(a, '.clanfenster .chat ol', 'Ich, du *** <img src=x>'), await a.textContent('.clanfenster .chat ol'));
await a.waitForTimeout(300); await bild(a, 'fenster_pc'); await bild(b, 'fenster_handy');
await zu(b, '.clanfenster'); await a.fill('.clanfenster .chat input', 'Komm in die Lobby'); await a.keyboard.press('Enter'); pruefe('Punkt am Knopf bei neuer Nachricht', await warte(b, () => document.querySelector('.clanknopf.neues'))); await zu(a, '.clanfenster');
// Lobby
await a.click('.titel .online'); await a.waitForSelector('.plaetze8'); const link = await a.evaluate(() => location.href);
await b.goto(link); await b.waitForSelector('.titel.bereit', { timeout: 60000 }); pruefe('Kürzel steht in der Lobby vor dem Namen', await warte(a, () => document.querySelectorAll('.platz .kuerzel').length === 2));
await b.tap('.raum .reiterwahl button:nth-child(3)'); await b.fill('.raum .chat input', 'Sieg Heil'); await b.keyboard.press('Enter'); pruefe('Parole wird herausgefiltert', await enthaelt(a, '.raum .hinweis', '*** ***'), await a.textContent('.raum .hinweis')); await bild(a, 'lobby_pc');
await a.click('.raum .reiterwahl button:nth-child(3)'); await a.fill('.raum .chat input', 'Bin bereit, los geht es!'); await a.keyboard.press('Enter'); pruefe('Lobbychat kommt an', await enthaelt(b, '.raum .chat ol', 'Bin bereit')); await a.waitForTimeout(300); await bild(a, 'chat_pc'); await bild(b, 'chat_handy');
for (let i = 0; i < 9; i++) { await a.fill('.raum .chat input', `Nummer ${i}`); await a.keyboard.press('Enter'); } pruefe('Zu schnelles Schreiben wird gebremst', await warte(a, () => document.querySelector('.raum .chat .hilfe')?.dataset.text === 'chatZuSchnell'));
// Kampf
await a.click('.raum .reiterwahl button:nth-child(2)'); await b.tap('.raum .reiterwahl button:nth-child(2)'); await b.tap('.raum .kampflos'); await a.waitForSelector('.raum .kampflos:not(:disabled)'); await a.waitForTimeout(300); await bild(b, 'kampfseite_handy'); await a.click('.raum .kampflos');
pruefe('Kürzel steht im Kampf', await warte(b, () => window.netz().laeuft && [...document.querySelectorAll('.tafel .kuerzel')].length >= 2)); await a.waitForTimeout(5500); await bild(a, 'kampf_pc'); await bild(b, 'kampf_handy');
await b.click('.rad'); await b.click('.pause .hauptmenue'); pruefe('Siegerbild', await warte(a, () => document.querySelector('.geschafft'))); await a.waitForTimeout(700); await bild(a, 'ende_pc');
await a.click('.ende button:not(.haupt)');
// Chef geht, der andere erbt. Dann aufräumen
await a.waitForTimeout(500); await a.click('.titel .clanknopf'); await a.waitForSelector('.clanfenster .klein button:nth-child(2)'); await a.click('.clanfenster .klein button:nth-child(2)'); pruefe('Austreten', await warte(a, () => document.querySelector('.farbwahl'))); await zu(a, '.clanfenster');
await b.tap('.titel .clanknopf'); pruefe('Der andere ist jetzt Chef', await enthaelt(b, '.clanfenster .leute small', 'Chef') && await warte(b, () => document.querySelector('.clanfenster .neuerFreund'))); await zu(b, '.clanfenster');
// Entwicklerteam: nur lokal prüfen, online gehört der Name dem echten Clan
if (adresse.includes('localhost')) {
  await a.click('.titel .clanknopf'); await a.waitForSelector('.farbwahl'); const g = await a.$$('.zweifelder input'); await g[0].fill('HenSoKai'); await g[1].fill('HSK'); await a.click('.clanfenster form .haupt'); pruefe('Clan HenSoKai', await enthaelt(a, '.clanfenster h3', 'HenSoKai'));
  await b.tap('.titel .clanknopf'); await b.waitForSelector('.clanfenster .klein button'); await b.tap('.clanfenster .klein button:first-child'); const h = await b.$$('.zweifelder input'); await h[0].fill('→HenSoKai←'); await b.tap('.clanfenster form .haupt');
  pruefe('Kein zweiter Firmenclan', await warte(b, () => document.querySelector('.clanfenster .meldung')?.dataset.text === 'fehlerClanVergeben')); await zu(b, '.clanfenster');
  await zu(a, '.clanfenster'); await a.click('.titel .rangknopf'); await a.waitForSelector('.konto .klein'); await a.waitForTimeout(500);
  for (const n of [`Eins ${nr}`, `Zwei ${nr}`, `Drei ${nr}`]) { await a.click('.konto .klein button:first-child'); await a.fill('.konto form input', n); await a.click('.konto form .haupt'); pruefe(`Team benennt sich um: ${n}`, await enthaelt(a, '.konto h3', n)); }
  await zu(a, '.rang');
}
await a.click('.titel .rangknopf'); await b.tap('.titel .rangknopf');
for (const s of [a, b]) { await s.waitForSelector('.konto .klein'); await s.click('.konto .klein button:last-child'); await s.fill('.konto input[type=password]', 'nur zum Testen 1'); await s.click('.konto form .haupt'); pruefe('Testkonto gelöscht', await warte(s, () => document.querySelector('.konto input[type=email]'))); }
await br.close(); process.exit(fehler ? 1 : 0);
