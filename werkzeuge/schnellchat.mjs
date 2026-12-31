// Prüft Lobby-Karten und Schnellchat mit echten Browsern, ohne Konten: PC, Handy quer, Tablet, dazu Gäste. Bilder: pruefbilder/schnell_*.png
// Aufruf: node werkzeuge/schnellchat.mjs [adresse]. Der Vermittlungsserver muss lokal auf 8787 laufen.
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/', br = await starteBrowser(true);
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const warte = (s, f, a, t = 10000) => s.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
const PC = { viewport: { width: 1280, height: 720 } }, QUER = { viewport: { width: 740, height: 340 }, hasTouch: true, isMobile: true }, TABLET = { viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true };
async function oeffne(url, optionen, figur, sprache = 'de') {
  const s = await (await br.newContext(optionen)).newPage();
  s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message));
  await s.addInitScript(([f, sp]) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, qualitaet: 'niedrig', sprache: sp })); }, [figur, sprache]);
  await s.goto(url); await s.waitForSelector('.titel.bereit', { timeout: 90000 });
  return s;
}
const bild = async (s, n) => { await s.waitForTimeout(350); await s.screenshot({ path: `pruefbilder/schnell_${n}.png` }); };
const figur = (s, i) => s.evaluate((i) => window.netz().lobby.leute.find((m) => m.sitz === i)?.figur, i);
const chat = (s) => s.evaluate(() => [...document.querySelectorAll('.chat li > bdi')].map((e) => e.textContent));
const sicht = (s) => s.evaluate(() => { const k = document.querySelector('.schnellfenster .kasten').getBoundingClientRect(), z = document.querySelector('.schnellfenster .zurueckknopf').getBoundingClientRect(); return { drin: k.left >= 0 && k.top >= 0 && k.right <= innerWidth && k.bottom <= innerHeight, frei: k.left >= z.right || k.top >= z.bottom, breit: document.querySelector('.schnellfenster .kasten').scrollWidth <= document.querySelector('.schnellfenster .kasten').clientWidth }; });

const a = await oeffne(`${adresse}?beobachten`, PC, 'tilda');
await a.click('.titel .online'); await a.waitForSelector('.plaetze8'); await bild(a, 'allein');
const link = await a.evaluate(() => location.href);
const b = await oeffne(link, QUER, 'onno', 'en');
pruefe('Zwei in der Lobby', await warte(a, () => window.netz().lobby.leute.length === 2) && await warte(b, () => !!document.querySelector('.leute2')));
pruefe('Jeder ist groß zu sehen', await a.evaluate(() => [...document.querySelectorAll('.crushbild')].every((e) => e.getBoundingClientRect().height > 180 && /ganz-/.test(e.style.backgroundImage))));
await bild(b, 'quer2');

// Satz an alle, jeder liest ihn in seiner Sprache
await a.click('.schnellknopf'); await bild(a, 'fenster'); await a.click('.schnellfenster .weiter:nth-child(1)'); await bild(a, 'gruss'); await a.click('.schnellfenster .saetze button:nth-child(2)');
pruefe('Sprechblase in der Sprache des Empfängers', await warte(b, () => document.querySelector('.blase')?.textContent === 'Let’s go!'), await b.evaluate(() => document.querySelector('.blase')?.textContent)); await bild(b, 'blase');
pruefe('Eigener Satz auf Deutsch, Fenster zu', await warte(a, () => document.querySelector('.blase')?.textContent === 'Auf geht’s!' && !document.querySelector('.schnellfenster')));

// Zurück führt Blatt für Blatt zurück
await b.tap('.schnellknopf'); await b.tap('.schnellfenster .weiter:last-child'); await b.waitForSelector('.schnellfenster form'); await bild(b, 'gehen'); let v = await sicht(b); pruefe('Fenster passt aufs Handy quer', v.drin && v.frei && v.breit, v);
await b.tap('.schnellfenster .zurueckknopf'); pruefe('Zurück zeigt das erste Blatt', await b.evaluate(() => document.querySelectorAll('.schnellfenster .weiter').length === 3)); await b.tap('.schnellfenster .weiter:last-child');
await b.fill('.schnellfenster input[type=number]', '25'); await b.tap('.schnellfenster form:nth-of-type(1) .ja'); pruefe('Minuten', await warte(a, () => [...document.querySelectorAll('.blase')].some((e) => e.textContent === 'Ich muss in 25 Min. gehen.')));
await b.tap('.schnellknopf'); await b.tap('.schnellfenster .weiter:last-child'); await b.fill('.schnellfenster input[type=time]', '21:45'); await b.tap('.schnellfenster form:nth-of-type(2) .ja'); pruefe('Uhrzeit', await warte(a, () => [...document.querySelectorAll('.blase')].some((e) => /um 21:45 gehen/.test(e.textContent))));

// Crush vorschlagen und annehmen
await b.tap('.platz:not(.ich) .crushbild'); await bild(b, 'an'); await b.tap('.schnellfenster .weiter'); pruefe('OK erst nach der Wahl', await b.isDisabled('.schnellfenster .ja')); await b.tap('.crushwahl button:nth-child(4)'); await bild(b, 'wahl'); v = await sicht(b); pruefe('Auswahl passt aufs Handy quer', v.drin && v.frei && v.breit, v);
await b.tap('.schnellfenster .ja'); pruefe('Vorschlag wird gefragt', await warte(a, () => /schlägt dir Beepbob vor/.test(document.querySelector('.kronenfrage')?.textContent ?? ''))); await bild(a, 'vorschlag');
await a.click('.kronenfrage .ja'); pruefe('Annehmen wechselt bei allen', await warte(b, () => window.netz().lobby.leute.some((m) => m.sitz === 0 && m.figur === 'kai')), await figur(b, 0));
await a.click('.platz.ich .crushbild'); await a.click('.crushwahl button:nth-child(5)'); await a.click('.schnellfenster .ja'); pruefe('Eigenen Crush in der Lobby wechseln', await warte(b, () => window.netz().lobby.leute.some((m) => m.sitz === 0 && m.figur === 'sojina')));
await a.click('.raum .reiterwahl button:nth-child(3)'); const z = await chat(a); pruefe('Alles steht im Chat', z.length === 4 && z[3].endsWith('Vorschlag: Beepbob'), z); await bild(a, 'chat'); await a.click('.raum .reiterwahl button:nth-child(1)');

// Volle Lobby
const c = await oeffne(link, TABLET, 'adnaya'); await warte(c, () => !!document.querySelector('.leute3')); await bild(c, 'tablet3'); await c.tap('.platz.ich .crushbild'); await bild(c, 'tablet_wahl'); v = await sicht(c); pruefe('Auswahl passt aufs Tablet', v.drin && v.breit, v); await c.tap('.schnellfenster .zurueckknopf');
await bild(b, 'quer3'); const d = await oeffne(link, QUER, 'kai'); await warte(a, () => !!document.querySelector('.leute4')); await bild(a, 'pc4'); await bild(d, 'quer4');
const e = await oeffne(link, QUER, 'tilda'), f = await oeffne(link, QUER, 'onno'); pruefe('Sechs in der Lobby', await warte(a, () => !!document.querySelector('.leute6'))); await bild(a, 'pc6'); await bild(b, 'quer6');
for (const s of [a, b, f]) { const u = await s.evaluate(() => { const r = document.querySelector('.raum'), k = document.querySelector('.raum .kampflos').getBoundingClientRect(); return { quer: r.scrollWidth - r.clientWidth, unten: k.bottom <= innerHeight }; }); pruefe('Nichts ragt heraus, Weiter sichtbar', u.quer <= 0 && u.unten, u); }

// Kampf-Seite und Bremse
await a.click('.raum .kampflos'); await b.waitForSelector('.regeln'); await b.tap('.schnellknopf'); await b.tap('.schnellfenster .weiter:nth-child(2)'); await b.tap('.schnellfenster .saetze button:nth-child(4)'); await warte(a, () => !!document.querySelector('.chip .blase')); await bild(a, 'kampf'); await bild(b, 'kampf_quer');
await e.evaluate(() => document.querySelector('.schnellknopf').click()); await e.evaluate(() => document.querySelector('.schnellfenster .zurueckknopf').click());
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles in Ordnung'); process.exit(fehler ? 1 : 0);
