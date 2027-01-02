// Prüft die Wunschliste des Teams mit Chef, Mitglied und Fremdem. Nur lokal, online gehört der Name HenSoKai dem echten Clan.
// Aufruf: node werkzeuge/wunschliste.mjs (Seite auf 5173, Server auf 8787). Die Testkonten werden am Ende gelöscht.
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const S = process.env.SERVER ?? 'http://localhost:8787', H = process.env.SEITE ?? 'http://localhost:5173/', nr = String(Date.now() % 100000);
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const ruf = async (k, weg, d) => { const r = await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: "http://localhost:5173", Authorization: `Bearer ${k?.zeichen ?? ''}` }, body: JSON.stringify(d ?? {}) }); return { status: r.status, ...(await r.json()) }; };
const schluessel = readFileSync(existsSync('server/.dev.vars') ? 'server/.dev.vars' : '../../server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
const post = async () => { const alle = []; for (;;) { const r = await (await fetch(`${S}/post?nach=${alle.at(-1)?.nr ?? 0}`, { headers: { Authorization: `Bearer ${schluessel}` } })).json(); alle.push(...r); if (r.length < 50) return alle; } };
const neu = async (name) => { const geheim = randomBytes(32).toString('hex'), r = await ruf(null, 'neu', { name: `${name} ${nr}`, mail: randomBytes(32).toString('hex'), geheim }); if (!r.zeichen) throw new Error(JSON.stringify(r)); return { ...r, geheim }; };
const chef = await neu('Chef'), max = await neu('Max'), fremd = await neu('Fremd');
try {
  const c = await ruf(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 });
  if (!c.clan) throw new Error(`Clan HenSoKai gibt es lokal schon: ${JSON.stringify(c)}`);
  await ruf(chef, 'clan', { tat: 'lade', name: max.name }); const l = await ruf(max, 'clan'); await ruf(max, 'clan', { tat: 'ja', id: l.ladungen[0].id });
  const vorher = (await post()).length, zeile = '#{"o":"dachgarten","z":100,"f":[],"k":[],"a":[0,2,14],"b":[0,2,0],"l":[0,2,0,1,2,0,1,3,0]}';
  await ruf(max, 'post', { text: `Diese Plattform größer\n${zeile}` }); await ruf(max, 'post', { text: 'Mehr Blumen', art: 'allgemein' }); await ruf(chef, 'post', { text: 'Sturm später', art: 'allgemein' });
  let s = await ruf(max, 'wunsch'); const [a, b, d] = s.wuensche;
  pruefe('Mitglied sieht alle Wünsche', s.wuensche.length === 3 && !s.chef && a.bild === zeile && a.text === 'Diese Plattform größer', s);
  pruefe('Noch nichts bei Claude', (await post()).length === vorher);
  const mit = (w, tat, text = w.text) => ({ tat, nr: w.nr, fassung: w.fassung, text });
  pruefe('Mitglied gibt nichts frei', (await ruf(max, 'wunsch', mit(a, 'frei'))).fehler === 'nurChef');
  pruefe('Mitglied ändert nichts Fremdes', (await ruf(max, 'wunsch', mit(d, 'aendere', 'x'))).fehler === 'nurChef' && (await ruf(max, 'wunsch', mit(d, 'weg'))).fehler === 'nurChef');
  for (const [weg, k] of [['wunsch', undefined], ['wunsch', mit(a, 'frei')], ['post', { text: 'Hallo' }]]) pruefe(`Fremder kommt nicht heran (${weg})`, (await ruf(fremd, weg, k)).fehler === 'nurTeam');
  pruefe('Ohne Anmeldung geht nichts', (await ruf(null, 'wunsch')).status === 401);
  s = await ruf(max, 'wunsch', mit(b, 'aendere', 'Mehr rote Blumen')); pruefe('Mitglied ändert den eigenen', s.wuensche[1].text === 'Mehr rote Blumen');
  pruefe('Chef kann nichts Ungesehenes freigeben', (await ruf(chef, 'wunsch', mit(b, 'frei'))).fehler === 'veraltet' && (await post()).length === vorher);
  // Oberfläche
  const br = await starteBrowser(true), seite = async (k, o) => {
    const ctx = await br.newContext(o); if (S !== 'http://localhost:8787') await ctx.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) })); const p = await ctx.newPage(); p.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); p.on('dialog', (x) => x.accept());
    await p.addInitScript((z) => { localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })); localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, qualitaet: 'niedrig', sprache: 'de' })); }, k.zeichen);
    await p.goto(H); await p.waitForSelector('.titel.bereit', { timeout: 60000 }); await p.click('.titel .clanknopf'); await p.waitForSelector('.editoren'); await p.waitForTimeout(500); return p;
  };
  // Eingeklappt ist jeder Wunsch eine Zeile, die meisten Prüfungen brauchen ihn offen
  const auf = async (p) => { await p.waitForSelector('.wunschliste article'); await p.evaluate(() => { for (let i = 0; i < 20; i++) document.querySelector('.wunschliste .zeile1[aria-expanded=false]')?.click(); }); };
  const pc = await seite(chef, { viewport: { width: 1280, height: 720 } }), handy = await seite(max, { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  for (const [p, n] of [[pc, 'pc'], [handy, 'handy']]) { await p.screenshot({ path: `pruefbilder/wunsch_clan_${n}.png` }); await p.click('.editoren button:first-child'); await p.waitForSelector('.wunschliste article'); await p.waitForTimeout(400); await p.screenshot({ path: `pruefbilder/wunsch_zu_${n}.png` }); pruefe(`Eingeklappt nur eine Zeile (${n})`, await p.evaluate(() => [...document.querySelectorAll('.wunschliste article')].every((a) => a.children.length === 1 && a.offsetHeight < 56))); await auf(p); await p.screenshot({ path: `pruefbilder/wunsch_liste_${n}.png` }); await p.click('.wunschliste .zeile1 >> nth=0'); pruefe(`Pfeil klappt wieder ein (${n})`, await p.locator('.wunschliste .zeile1[aria-expanded=false]').count() === 1); await auf(p); }
  pruefe('Freigeben sieht nur der Chef', await pc.locator('.wunschliste .ja').count() === 2 && await handy.locator('.wunschliste .ja').count() === 0 && await handy.locator('.wunschliste article textarea').count() === 1);
  await pc.fill('.wunschliste article textarea >> nth=0', 'Angefangen'); for (const x of [pc, handy]) { await x.click('.wunschliste .reiterwahl button:nth-child(2)'); await auf(x); } await pc.fill('.wunschliste article textarea >> nth=0', 'Diese Plattform doppelt so breit'); await pc.click('.wunschliste .ja >> nth=0'); await pc.waitForSelector('.wunschliste article.frei');
  await pc.screenshot({ path: 'pruefbilder/wunsch_frei_pc.png' }); await pc.click('.wunschliste .reiterwahl button:nth-child(1)'); pruefe('Angefangener Text bleibt stehen', await pc.inputValue('.wunschliste article textarea >> nth=0') === 'Angefangen');
  const p = await post(); pruefe('Genau der freigegebene Wunsch kommt an, wie der Chef ihn geändert hat', p.length === vorher + 1 && p.at(-1).text === `Diese Plattform doppelt so breit\n${zeile}` && p.at(-1).name === max.name, p.slice(vorher));
  // Claudes Antwort steht für alle unter dem Wunsch
  const antworte = async (d, z = schluessel) => (await fetch(`${S}/antwort`, { method: 'POST', headers: { Authorization: `Bearer ${z}` }, body: JSON.stringify(d) })).status, satz = { post: p.at(-1).nr, de: 'Ist gebaut und online.', en: 'Built and online.' };
  pruefe('Antworten geht nur mit Schlüssel', (await antworte(satz, 'x'.repeat(40))) === 403);
  pruefe('Kaputte Antworten werden abgelehnt', (await antworte({ ...satz, en: '' })) === 400 && (await antworte({ ...satz, post: 999999 })) === 404);
  pruefe('Antwort kommt an', (await antworte(satz)) === 200 && (await ruf(max, 'wunsch')).wuensche.filter((w) => w.antworten.length).map((w) => w.antworten[0].de).join() === satz.de);
  pruefe('Fremde sehen sie nicht', (await ruf(fremd, 'wunsch')).fehler === 'nurTeam');
  pruefe('Alle im Clan sehen die Antwort von selbst', (await Promise.all([pc.click('.wunschliste .reiterwahl button:nth-child(2)').then(() => pc), handy].map(async (x) => (await x).waitForSelector('.wunschliste .antwort', { timeout: 14000 })))).length === 2 && (await handy.textContent('.wunschliste .antwort p')) === satz.de);
  pruefe('Kaputte Kurzfassung wird abgelehnt', (await antworte({ post: satz.post, kurz: { de: 'ohne Strich', en: 'x' } })) === 400);
  pruefe('Kurzfassung kommt an, ohne neue Meldung', (await antworte({ post: satz.post, kurz: { de: 'Arena|Plattform breiter', en: 'Arena|Wider platform' } })) === 200 && (await ruf(max, 'wunsch')).wuensche.some((w) => w.kurz?.de === 'Arena|Plattform breiter' && w.antworten.length === 1));
  // Zwischenmeldungen und Haken
  pruefe('Zweite Meldung steht darunter und setzt den Haken', (await antworte({ ...satz, de: 'Zweite Meldung', fertig: true })) === 200 && (await ruf(max, 'wunsch')).wuensche.some((w) => w.antworten.length === 2 && w.fertig > 0));
  pruefe('Verfasser nimmt den Haken weg', (await ruf(max, 'wunsch', { tat: 'offen', nr: a.nr })).wuensche.every((w) => !w.fertig));
  pruefe('Offene Wünsche bekommen keinen Haken', (await ruf(max, 'wunsch', { tat: 'fertig', nr: b.nr })).fehler === 'veraltet');
  pruefe('Fremde setzen keinen Haken', (await ruf(fremd, 'wunsch', { tat: 'fertig', nr: a.nr })).fehler === 'nurTeam');
  const c4 = await ruf(chef, 'wunsch'), d2 = c4.wuensche.find((w) => w.nr === d.nr); await ruf(chef, 'wunsch', mit(d2, 'frei')); pruefe('Mitglied setzt keinen Haken bei anderen', (await ruf(max, 'wunsch', { tat: 'fertig', nr: d.nr })).fehler === 'nurChef');
  await handy.waitForFunction(() => document.querySelectorAll('.wunschliste .antwort').length === 2 && !document.querySelector('.wunschliste .haken'), null, { timeout: 20000 });
  await handy.locator('.wunschliste article.frei .taten .ja').click(); pruefe('Haken per Knopf auf dem Handy', await handy.waitForSelector('.wunschliste .haken', { timeout: 8000 }).then(() => true, () => false));
  pruefe('Der Chef sieht ihn', await pc.waitForSelector('.wunschliste .haken', { timeout: 14000 }).then(() => true, () => false));
  await handy.locator('.wunschliste .antwort').last().scrollIntoViewIfNeeded(); await handy.waitForTimeout(300); for (const [x, n] of [[pc, 'pc'], [handy, 'handy']]) await x.screenshot({ path: `pruefbilder/wunsch_antwort_${n}.png` });
  pruefe('Mitglied sieht die Freigabe von selbst', await handy.waitForSelector('.wunschliste article.frei', { timeout: 12000 }).then(() => true, () => false));
  pruefe('Zweimal freigeben geht nicht', (await ruf(chef, 'wunsch', { ...mit(a, 'frei'), fassung: 1 })).fehler === 'veraltet');
  await handy.locator('.wunschliste article.frei .taten button').first().click(); pruefe('Ansehen öffnet die Arena', await handy.waitForSelector('.bereit .ortwahl', { timeout: 60000 }).then(() => true, () => false));
  await handy.selectOption('.ortwahl', 'spiel'); await handy.waitForSelector('.titel.bereit', { timeout: 60000 });
  // Ideenliste: eigenes Fenster, dieselben Rechte, getrennt von den Wünschen
  for (const [x, n] of [[handy, 'handy'], [pc, 'pc']]) {
    await x.goto(H); await x.waitForSelector('.titel.bereit', { timeout: 60000 }); await x.click('.titel .clanknopf'); await x.click('.editoren button:nth-child(2)'); await x.waitForSelector('dialog.wunschliste[open]');
    const f = x.locator('dialog.wunschliste[open]');
    if (n === 'handy') { await f.locator('.neu textarea').fill('Henne als Figur'); await f.locator('.neu .haupt').click(); }
    await f.locator('.zeile1').first().click(); await x.waitForTimeout(400); await x.screenshot({ path: `pruefbilder/ideen_${n}.png` }); if (n === 'handy') { await x.setViewportSize({ width: 390, height: 844 }); await x.waitForTimeout(400); await x.screenshot({ path: 'pruefbilder/ideen_hoch.png' }); pruefe('Ideen: hochkant ragt nichts heraus', await f.evaluate((e) => e.scrollWidth <= e.clientWidth + 1)); await x.setViewportSize({ width: 740, height: 340 }); }
    pruefe(`Ideen: nur die Idee, keine Reiter, Freigabe nur beim Chef (${n})`, await f.locator('article').count() === 1 && !(await f.locator('.reiterwahl').isVisible()) && await f.locator('.ja').count() === (n === 'pc' ? 1 : 0));
    pruefe(`Ideen: nichts ragt heraus (${n})`, await f.evaluate((e) => e.scrollWidth <= e.clientWidth + 1));
  }
  // Mehrere anhaken und zusammen freigeben, in beiden Reitern, mit „Alle“
  for (const t of ['Eins', 'Zwei', 'Drei']) await ruf(max, 'post', { text: t, art: 'allgemein' });
  await ruf(max, 'post', { text: `Vier\n${zeile}` });
  const off = async () => (await ruf(chef, 'wunsch')).wuensche.filter((w) => !w.frei && w.art !== 'idee'), viel = (l) => ({ tat: 'freiAlle', alle: l.map((w) => ({ nr: w.nr, fassung: w.fassung, text: w.text })) }), o1 = await off(), p0 = (await post()).length;
  pruefe('Mehrere: nur der Chef', (await ruf(max, 'wunsch', viel(o1))).fehler === 'nurChef' && (await ruf(fremd, 'wunsch', viel(o1))).fehler === 'nurTeam');
  pruefe('Mehrere: Leeres, Doppeltes und Kaputtes wird abgelehnt', (await Promise.all([{ tat: 'freiAlle' }, viel([]), viel([o1[0], o1[0]]), { tat: 'freiAlle', alle: [null] }, viel([{ ...o1[0], text: ' ' }])].map((k) => ruf(chef, 'wunsch', k)))).every((x) => x.fehler === 'eingabe' || x.fehler === 'veraltet'));
  pruefe('Mehrere: ist einer veraltet, geht keiner hinaus', (await ruf(chef, 'wunsch', viel(o1.map((w, i) => i ? w : { ...w, fassung: 99 })))).fehler === 'veraltet' && (await off()).length === o1.length && (await post()).length === p0);
  const tel = await seite(chef, { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }), F = (x) => x.locator('dialog.wunschliste[open]');
  for (const x of [pc, handy, tel]) { await x.goto(H); await x.waitForSelector('.titel.bereit', { timeout: 60000 }); await x.click('.titel .clanknopf'); await x.click('.editoren button:first-child'); await x.waitForSelector('dialog.wunschliste[open] article'); }
  pruefe('Kästchen sieht nur der Chef', await F(handy).locator('.wahl').count() === 0 && await F(pc).locator('[data-wahl]').count() === o1.filter((w) => w.art === 'allgemein').length);
  const alleK = F(pc).locator('[data-alle]'), stand = () => alleK.evaluate((e) => e.indeterminate ? 'teil' : e.checked ? 'alle' : 'keins'), zahl = () => F(pc).locator('.sammelleiste button').textContent().catch(() => '');
  await F(pc).locator('[data-wahl]').first().check(); pruefe('Einer angehakt: Strich bei „Alle“', await stand() === 'teil' && (await zahl()) === '1 Wunsch an Claude geben', await zahl());
  await pc.screenshot({ path: 'pruefbilder/haken_eins_pc.png' });
  await alleK.click(); pruefe('„Alle“ hakt den Rest an', await stand() === 'alle' && await F(pc).locator('[data-wahl]:not(:checked)').count() === 0);
  await alleK.click(); pruefe('Noch einmal „Alle“ hakt alles ab, Leiste weg', await stand() === 'keins' && await F(pc).locator('.sammelleiste button').count() === 0);
  await alleK.click(); const weg = F(pc).locator('article', { hasText: 'Zwei' }); await weg.locator('[data-wahl]').uncheck();
  await F(pc).locator('article', { hasText: 'Drei' }).locator('.zeile1').click(); await F(pc).locator('article textarea').last().fill('Drei, vom Chef ergänzt');
  await F(pc).locator('.reiterwahl button:nth-child(2)').click(); await F(pc).locator('[data-wahl]').first().check(); pruefe('Leiste zählt andere Reiter mit', /davon \d+ in anderen Reitern/.test(await zahl()), await zahl()); await pc.screenshot({ path: 'pruefbilder/haken_reiter_pc.png' });
  // Ändert der Verfasser nach dem Anhaken, geht dieser Haken weg
  const eins = (await off()).find((w) => w.text === 'Eins'); await ruf(max, 'wunsch', mit(eins, 'aendere', 'Eins, neu')); await F(pc).locator('.reiterwahl button:nth-child(1)').click(); await pc.waitForFunction(() => [...document.querySelectorAll('dialog.wunschliste[open] article')].some((a) => a.textContent.includes('Eins, neu')), null, { timeout: 14000 });
  pruefe('Nach fremder Änderung ist der Haken weg', !(await F(pc).locator('article', { hasText: 'Eins, neu' }).locator('[data-wahl]').isChecked()) && await stand() === 'teil');
  await F(tel).locator('[data-alle]').tap(); await tel.setViewportSize({ width: 390, height: 844 }); await tel.waitForTimeout(400); await tel.screenshot({ path: 'pruefbilder/haken_hoch.png' }); await tel.setViewportSize({ width: 740, height: 340 }); await tel.waitForTimeout(400); await tel.screenshot({ path: 'pruefbilder/haken_quer.png' });
  pruefe('Handy: nichts ragt heraus, Leiste im Bild', await F(tel).evaluate((e) => { const b = e.querySelector('.sammelleiste button').getBoundingClientRect(); return e.scrollWidth <= e.clientWidth + 1 && b.height > 40 && b.bottom <= innerHeight && b.top >= 0; }));
  const n1 = Number((await zahl()).match(/\d+/)[0]); await F(pc).locator('.sammelleiste button').click(); await pc.waitForFunction(() => !document.querySelector('dialog.wunschliste[open] .sammelleiste button'), null, { timeout: 8000 });
  const neuP = (await post()).slice(p0).map((x) => x.text), rest = (await off()).map((w) => w.text);
  pruefe('Alle Angehakten kommen an, mit dem Text des Chefs, der Rest bleibt', neuP.length === n1 && neuP.includes('Allgemeiner Wunsch: Drei, vom Chef ergänzt') && neuP.includes(`Vier\n${zeile}`) && rest.sort().join() === 'Eins, neu,Zwei', { n1, neuP, rest });
  // Viele auf einmal, nichts Offenes fällt heraus
  for (let i = 0; i < 12; i++) for (const k of [max, chef]) await ruf(k, 'post', { text: `Menge ${i}`, art: 'figur' });
  await ruf(chef, 'wunsch'); await F(pc).locator('.reiterwahl button:nth-child(3)').click(); await pc.waitForFunction(() => document.querySelectorAll('dialog.wunschliste[open] [data-wahl]').length > 20, null, { timeout: 14000 });
  const vorF = (await ruf(chef, 'wunsch')).wuensche.filter((w) => w.art !== 'idee').length; await F(pc).locator('[data-alle]').click(); await pc.screenshot({ path: 'pruefbilder/haken_viele_pc.png' }); await F(pc).locator('.sammelleiste button').click(); await pc.waitForFunction(() => !document.querySelector('dialog.wunschliste[open] .sammelleiste button'), null, { timeout: 8000 });
  pruefe('Viele auf einmal: keiner geht verloren', (await ruf(chef, 'wunsch')).wuensche.filter((w) => w.art !== 'idee').length === vorF && (await off()).every((w) => w.art !== 'figur'));
  await tel.context().close(); await pc.goto(H); await pc.waitForSelector('.titel.bereit', { timeout: 60000 }); await pc.click('.titel .clanknopf'); await pc.click('.editoren button:nth-child(2)'); await pc.waitForSelector('dialog.wunschliste[open] article'); await F(pc).locator('.zeile1').first().click();
  const idee = (await ruf(max, 'wunsch')).wuensche.find((w) => w.art === 'idee');
  pruefe('Idee ist noch nicht bei Claude', !(await post()).some((q) => q.text.startsWith('Idee für später')));
  pruefe('Mitglied gibt keine Idee frei', (await ruf(max, 'wunsch', mit(idee, 'frei'))).fehler === 'nurChef');
  await pc.locator('dialog.wunschliste[open] .ja').click(); await pc.waitForSelector('dialog.wunschliste[open] article.frei');
  pruefe('Freigegebene Idee kommt als Idee an', (await post()).at(-1).text === 'Idee für später: Henne als Figur');
  // Claudes eigene Ideen: schon freigegeben, in beiden Sprachen, Spielerideen bleiben unberührt
  const lege = async (d, z = schluessel) => { const r = await fetch(`${S}/ideen`, { method: 'POST', headers: { Authorization: `Bearer ${z}` }, body: JSON.stringify(d) }); return { status: r.status, d: await r.json().catch(() => null) }; };
  const I = (i, o) => ({ de: `Henji|Fußbälle ${i}`, en: `Henji|Footballs ${i}`, mehrDe: `Langform ${i}`, mehrEn: `Long form ${i}`, kam: 1_700_000_000_000 + i, ...o }), viele = Array.from({ length: 70 }, (_, i) => I(i));
  pruefe('Claudes Ideen: nur mit Schlüssel, Kaputtes und Leeres wird abgelehnt', (await lege(viele, 'x'.repeat(40))).status === 403 && (await lege([I(1, { en: 'ohne Strich' })])).status === 400 && (await lege([])).status === 400 && (await lege([I(1), I(1)])).status === 400);
  const vorherPost = (await post()).length, e1 = await lege(viele), e2 = await lege(viele.slice(0, 2).map((p) => ({ ...p, mehrDe: 'Neuer Text' })));
  pruefe('Claudes Ideen: mehr als 60 bleiben, Abgleich behält die Nummer und streicht Fehlendes', e1.d.length === 70 && e2.d.length === 2 && e2.d.every((x) => x.text === 'Neuer Text' && e1.d.some((y) => y.nr === x.nr && y.de === x.de)), e2);
  const sieht = (await ruf(max, 'wunsch')).wuensche.filter((w) => w.art === 'idee');
  pruefe('Claudes Ideen stehen beim Team neben denen der Spieler, kein Brief an Claude', sieht.length === 3 && sieht.filter((w) => w.name === 'Claude' && w.en && w.frei).length === 2 && (await post()).length === vorherPost, sieht);
  await ruf(chef, 'wunsch', { tat: 'fertig', nr: e2.d[0].nr }); pruefe('Der Haken bleibt beim Abgleich', (await lege(viele.slice(0, 2))).d.find((x) => x.nr === e2.d[0].nr).fertig > 0);
  await ruf(chef, 'wunsch', { tat: 'offen', nr: e2.d[0].nr });
  for (const [sprache, soll] of [['de', 'Langform 1'], ['en', 'Long form 1']]) {
    await pc.addInitScript((s) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, qualitaet: 'niedrig', sprache: s })), sprache);
    await pc.goto(H); await pc.waitForSelector('.titel.bereit', { timeout: 60000 }); await pc.click('.titel .clanknopf'); await pc.click('.editoren button:nth-child(2)');
    const z = pc.locator('dialog.wunschliste[open] article', { hasText: sprache === 'de' ? 'Fußbälle 1' : 'Footballs 1' }); await z.locator('.zeile1').click();
    pruefe(`Claudes Idee steht in der Sprache ${sprache} da`, (await z.locator('p').first().textContent()) === soll); await pc.waitForTimeout(300); await pc.screenshot({ path: `pruefbilder/ideen_claude_${sprache}.png` });
  }
  await br.close();
} finally { for (const k of [chef, max, fremd]) pruefe('Testkonto gelöscht', (await ruf(k, 'weg', { geheim: k.geheim })).status === 200); }
process.exit(fehler ? 1 : 0);
