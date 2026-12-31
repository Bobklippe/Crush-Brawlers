// Prüft Konten, Freundesliste, Einladung, Lobby, Anführerwechsel, Teams und Rangliste mit echten Browsern.
// Aufruf: node werkzeuge/lobby.mjs [adresse] [gäste]. Die Testkonten werden am Ende gelöscht.
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', mehr = '2'] = process.argv.slice(2);
const br = await starteBrowser(true), nr = String(Date.now() % 100000);
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); if (!ok) fehler++; };
const warte = (s, f, a, t = 12000) => s.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
const PC = { viewport: { width: 1280, height: 720 } }, HANDY = { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };
async function oeffne(url, optionen, figur = 'tilda', sprache = 'de') {
  const s = await (await br.newContext(optionen)).newPage();
  s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); s.on('dialog', (d) => d.accept());
  await s.addInitScript(([f, sp]) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, qualitaet: 'niedrig', sprache: sp })); }, [figur, sprache]);
  await s.goto(url); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  return s;
}
const bild = (s, n) => s.screenshot({ path: `pruefbilder/lobby_${n}.png` });
const stand = (s) => s.evaluate(() => window.netz().lobby);
async function konto(s, name) {
  await s.click('.titel .rangknopf'); await s.click('.konto .reiterwahl button:nth-child(2)');
  await s.fill('.konto input[autocomplete=off]', name); await s.fill('.konto input[type=email]', `${name.toLowerCase()}@example.com`); await s.fill('.konto input[type=password]', 'nur zum Testen 1');
  if (name.startsWith('Anna')) await bild(s, 'konto_neu');
  await s.click('.konto form .haupt');
  return warte(s, (n) => document.querySelector('.konto h3')?.textContent === n, name);
}
const basis = `${adresse}?beobachten`;
const a = await oeffne(basis, PC), b = await oeffne(basis, HANDY, 'onno');
await bild(a, 'titel_pc'); await bild(b, 'titel_handy');
const A = `Anna${nr}`, B = `Ben${nr}`;
pruefe('Konto am PC', await konto(a, A), await a.textContent('.konto')); pruefe('Konto am Handy', await konto(b, B), await b.textContent('.konto'));
await bild(b, 'profil_handy'); await a.click('.rang .zurueckknopf'); await b.click('.rang .zurueckknopf');
await a.click('.titel .online'); await a.waitForSelector('.plaetze8');
await a.fill('.neuerFreund input', 'Niemand'); await a.keyboard.press('Enter'); pruefe('Unbekannter Name wird erklärt', await warte(a, () => document.querySelector('.antwort')?.dataset.text === 'freundUnbekannt'));
await a.fill('.neuerFreund input', B); await a.keyboard.press('Enter');
pruefe('Tippen löst im Hintergrund nichts aus', await a.evaluate(() => !!document.querySelector('.titel.imRaum')));
pruefe('Anfrage poppt beim anderen auf', await warte(b, () => document.querySelector('.post.an'))); await b.waitForTimeout(500); await bild(b, 'anfrage'); await b.tap('.post .ja');
pruefe('Freund ist online zu sehen', await warte(a, () => document.querySelector('.freund.da .ja:not(:disabled)'))); await bild(a, 'freunde');
// Wer gerade kämpft, bleibt in der Liste
await b.tap('.titel .computer'); await b.tap('.staerke .mittel'); await b.tap('.kampflos');
pruefe('Kämpfender Freund bleibt sichtbar', await warte(a, (n) => [...document.querySelectorAll('.freund')].some((z) => z.textContent.includes(n) && z.querySelector('[data-text=freundKampf]') && z.checkVisibility({ opacityProperty: true }) && z.getBoundingClientRect().height > 20), B)); await a.waitForTimeout(400); await bild(a, 'freund_kaempft');
await b.reload(); await b.waitForSelector('.titel.bereit', { timeout: 60000 }); await a.waitForSelector('.freund.da .ja:not(:disabled)');
await a.click('.freund.da .ja'); pruefe('Eingeladener steht grau in der Lobby', await warte(a, () => document.querySelector('.platz.geladen')));
pruefe('Einladung poppt auf', await warte(b, () => /Lobby/.test(document.querySelector('.post.an')?.textContent ?? ''))); await b.waitForTimeout(500); await bild(b, 'einladung'); await bild(a, 'geladen');
await b.tap('.post .ja'); pruefe('Nach dem Annehmen in derselben Lobby', await warte(a, () => window.netz().lobby.leute.length === 2) && await warte(b, () => window.netz().lobby?.leute.length === 2));
await b.waitForTimeout(400); await bild(b, 'leute_handy');
// Krone weitergeben und zurück
await a.click('.gibKrone'); pruefe('Anderer wird gefragt', await warte(b, () => document.querySelector('.kronenfrage'))); await bild(b, 'krone');
await b.tap('.kronenfrage .ja'); pruefe('Er ist jetzt Anführer', await warte(a, () => { const l = window.netz().lobby; return l.chef !== l.ich; }));
await b.tap('.gibKrone'); await a.waitForSelector('.kronenfrage'); await a.click('.kronenfrage .ja'); pruefe('Und zurück', await warte(b, () => { const l = window.netz().lobby; return l.chef !== l.ich; }));
// Gewerteter Kampf zu zweit
await a.click('.raum .kampflos'); pruefe('Weiter nimmt alle mit', await warte(b, () => document.querySelector('.regeln')));
for (const [w, h] of [[568, 300], [667, 320], [740, 340], [851, 354]]) {
  await b.setViewportSize({ width: w, height: h }); await b.waitForTimeout(250);
  const k = await b.evaluate(() => { const e = document.querySelector('.raum .kampflos'), r = e.getBoundingClientRect(); return [r.top, r.bottom, innerHeight, document.elementFromPoint(r.left + r.width / 2, r.bottom - 4) === e]; });
  pruefe(`Bereit-Knopf ganz im Bild ${w}x${h}`, k[0] >= 0 && k[1] <= k[2] && k[3], k.join(' ')); await bild(b, `knopf_${w}`);
}
await b.setViewportSize({ width: 740, height: 340 });
await b.tap('.designWeiter'); pruefe('Neues Design sehen alle', await warte(a, () => window.netz().lobby.leute.some((m) => m.kleid === 1) && !document.querySelector('.uebersetzer')));
pruefe('Zählt für die Rangliste', (await stand(a)).wertet); pruefe('Start wartet auf Bereit', await a.isDisabled('.raum .kampflos'));
await b.tap('.raum .kampflos'); await a.waitForSelector('.raum .kampflos:not(:disabled)'); await a.waitForTimeout(300); await bild(a, 'kampf_pc'); await bild(b, 'kampf_handy');
await a.click('.raum .kampflos'); pruefe('Kampf läuft', await warte(b, () => window.netz().laeuft && window.netz().schritt > 5)); await a.waitForTimeout(2500); await bild(a, 'duell');
await a.keyboard.down('KeyA'); pruefe('Runde endet', await warte(b, () => document.querySelector('.geschafft'), null, 60000)); await a.keyboard.up('KeyA');
pruefe('Punkte kommen an', await warte(b, () => /\+/.test(document.querySelector('.ende .punkte')?.textContent ?? '')) && await warte(a, () => /−/.test(document.querySelector('.ende .punkte')?.textContent ?? ''))); await b.waitForTimeout(600); await bild(b, 'ende_handy');
await a.click('.ende .haupt'); await b.tap('.ende .haupt'); pruefe('Beide wieder in der Lobby', await warte(a, () => window.netz().lobby.leute.every((m) => !m.kaempft) && document.querySelector('.titel.imRaum')));
// Gäste über den Link dazu
const link = await a.evaluate(() => location.href), gaeste = [];
for (let i = 0; i < Number(mehr); i++) gaeste.push(await oeffne(link, i ? PC : HANDY, i % 2 ? 'onno' : 'tilda'));
const n = 2 + gaeste.length; pruefe('Gäste kommen über den Link dazu', await warte(a, (n) => window.netz().lobby.leute.length === n, n));
await a.waitForTimeout(400); await a.click('.raum .reiterwahl button:first-child'); await bild(a, 'voll'); await a.click('.raum .reiterwahl button:nth-child(2)');
await a.click('[data-merk="modus teams"]'); await a.click('[data-merk="leben 2"]');
for (const s of [b, ...gaeste]) { await s.waitForSelector('.teamwahl'); await s.click('.raum .kampflos'); }
await a.waitForSelector('.raum .kampflos:not(:disabled)'); await bild(a, 'teams'); await bild(gaeste[0] ?? b, 'teams_handy'); pruefe('Auch mit mehreren, Gästen, Teams und zwei Leben zählt es', (await stand(a)).wertet);
await a.click('.raum .kampflos'); const alle = [a, b, ...gaeste];
for (const s of alle) pruefe('Kampf startet', await warte(s, () => window.netz().laeuft && window.netz().schritt > 5));
await a.waitForTimeout(3500); pruefe('Alle reden direkt miteinander', (await a.evaluate(() => window.netz().direkt)) === true); await bild(a, 'gruppe'); await bild(b, 'gruppe_handy');
// Der Anführer geht mitten im Kampf
if (gaeste.length) {
  await a.click('.rad'); await a.click('.pause .hauptmenue');
  pruefe('Kampf geht ohne ihn weiter', await warte(b, () => [...Array(window.netz().zahl).keys()].filter((i) => window.figur(i).leben === 0).length === 1)); await b.waitForTimeout(300); await bild(b, 'gegangen');
  const v = await b.evaluate(() => window.netz().schritt); await b.waitForTimeout(900); pruefe('Es stockt nicht', (await b.evaluate(() => window.netz().schritt)) > v + 25);
  pruefe('Neuer Anführer steht fest', (await stand(b)).chef === (await stand(b)).ich); pruefe('Niemand läuft auseinander', !(await Promise.all([b, ...gaeste].map((s) => s.evaluate(() => window.netz().auseinander)))).includes(true));
  for (const s of [b, ...gaeste]) await s.keyboard.down('KeyA');
  pruefe('Auch die große Runde bringt Punkte', await warte(b, () => document.querySelector('.geschafft') && /[+−]\d/.test(document.querySelector('.ende .punkte')?.textContent ?? ''), null, 90000)); await b.waitForTimeout(700); await bild(b, 'ende_gruppe');
  for (const s of [b, ...gaeste]) await s.keyboard.up('KeyA');
}
for (const s of [a, b]) {
  if (await s.evaluate(() => !!document.querySelector('.spielt'))) { await s.click('.rad'); await s.click('.pause .hauptmenue'); } else if (await s.evaluate(() => !!document.querySelector('.imRaum'))) { await s.click('.titel .zurueckknopf'); if (await s.evaluate(() => !!document.querySelector('.imRaum'))) await s.click('.titel .zurueckknopf'); };
  await s.waitForSelector('.titel .rangknopf', { state: 'visible' }); await s.click('.titel .rangknopf'); await s.waitForSelector('.plaetze li'); if (s === a) { await s.waitForTimeout(400); await bild(a, 'rangliste'); }
  await s.click('.konto .klein button:last-child'); await s.fill('.konto input[type=password]', 'nur zum Testen 1'); await s.click('.konto form .haupt');
  pruefe('Testkonto gelöscht', await warte(s, () => document.querySelector('.konto input[type=email]')));
}
await br.close(); process.exit(fehler ? 1 : 0);
