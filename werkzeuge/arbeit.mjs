// „In Bearbeitung“ im Clan-Fenster: zeigt dem Team, woran gerade gearbeitet wird. Wirkt sofort, ohne Veröffentlichung.
// Lesen: node werkzeuge/arbeit.mjs   Leeren: node werkzeuge/arbeit.mjs leer
// Bei Beginn jeder neuen Arbeit setzen, je Punkt eine Zeile: kurz|short|Langform zum Ausklappen|long form. Immer sagen, ob das Team solange weiterbauen kann.
// Je Punkt Deutsch|Englisch, dazu gern beide Langformen, beliebig viele (Schutzgrenze 500): node werkzeuge/arbeit.mjs "Dachgarten: neuer Regen|Rooftop garden: new rain" "…|…"
// Lange Texte aus einer Datei, je Zeile ein Punkt, Langform bis 3000 Zeichen je Sprache: node werkzeuge/arbeit.mjs datei punkte.txt
// Fünftes Feld: geschätzte Dauer, gehört an ALLES in Arbeit, nur nicht an Ideen. „10-20m“ zählt sofort herunter, „wartet 1-3h“ nennt nur die Dauer, ein ? am Ende heißt schwer einzuschätzen. Ändert sich die Schätzung, beginnt die Uhr neu.
// Sechstes Feld: „idee“ oder „umbau“ (ohne Angabe umbau). Siebtes: wann es dazukam, „2026-12-31 12:00“, ohne Angabe merkt sich der Server den ersten Zeitpunkt.
// Sechstes Feld auch „news“: steht im eigenen Feld „Newsletter“ über „In Bearbeitung“. Achtes: PDF auf den Team-Server legen und verlinken, „Titel>Title>pfad/datei.pdf“, gleicher Dateiname behält den Link. Neuntes: „fest“ heftet einen NEUEN Punkt gleich an, danach entscheidet der Clan-Chef im Spiel.
// Prüfen, nur lokal mit Bildern (nur quer, hochkant verlangt das Spiel das Drehen): SERVER=http://localhost:8788 node werkzeuge/arbeit.mjs pruefe, mit SPRACHE=de davor auf Deutsch
// Grünes Feld „Jetzt gerade“, bei JEDER Nachricht des Nutzers und jedem Schritt: node werkzeuge/arbeit.mjs jetzt laeuft|wartet|pause "Deutsch|English[|Langform|long form[|Dauer]]", leeren: jetzt leer. Die vorige Meldung rutscht von selbst in den Verlauf.
// Fenster „Anleitungen“, die Datei ist die ganze Liste: node werkzeuge/arbeit.mjs anleitungen .werkzeuge/anleitungen.txt   Je Zeile: Name|Name|kurze Erklärung|short explanation|pfad/datei.pdf (höchstens 1,9 MB)
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
const geheim = readFileSync(existsSync('server/.dev.vars') ? 'server/.dev.vars' : '../../server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
const roh = process.argv.slice(2), [was, ...rest] = roh[0] === 'datei' ? readFileSync(roh[1], 'utf8').split(/\r?\n/).filter((z) => z.trim()) : roh, pruefung = was === 'pruefe';
const S = process.env.SERVER ?? (pruefung ? 'http://localhost:8787' : 'https://raum.crush-brawlers.workers.dev');
const ruf = async (d, schluessel = geheim) => { const r = await fetch(`${S}/arbeit`, { headers: { Authorization: `Bearer ${schluessel}` }, ...(d && { method: 'POST', body: JSON.stringify(d) }) }); return { status: r.status, daten: await r.json().catch(() => null) }; };
async function legeBlatt(name, daten) { const r = await fetch(`${S}/blatt?name=${encodeURIComponent(name)}`, { method: 'POST', headers: { Authorization: `Bearer ${geheim}` }, body: daten }), d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(`PDF abgelehnt: ${r.status} ${JSON.stringify(d)}`); return d.pfad; }
if (!pruefung) {
  const schaetze = (t) => { if (!t) return {}; const m = t.match(/^(wartet )?(\d+)(?:-(\d+))?(m|h)(\?)?$/); if (!m) throw new Error(`Dauer nicht verstanden: ${t}`); const mal = m[4] === 'h' ? 60 : 1; return { dauer: { von: m[2] * mal, bis: (m[3] ?? m[2]) * mal, wartet: !!m[1], unklar: !!m[5] } }; };
  if (was === 'jetzt') {
    const [de, en, mehrDe, mehrEn, zeit] = (rest[1] ?? '').split('|').map((t) => t.trim()), leer = rest[0] === 'leer';
    if (!leer && (!['laeuft', 'wartet', 'pause'].includes(rest[0]) || !de || !en || !mehrDe !== !mehrEn)) throw new Error('jetzt laeuft|wartet|pause "Deutsch|English[|Langform|long form[|Dauer]]"');
    const { status, daten } = await ruf({ jetzt: leer ? null : { lage: rest[0], de, en, ...(mehrDe && { mehrDe, mehrEn }), ...schaetze(zeit) } });
    // Merkzettel für den Regelwächter (.werkzeuge/waechter.mjs, nur lokal)
    // In einer Arbeitskopie unter .werkzeuge/ liegt der Regelwächter einen Ordner höher
    const wache = ['..', '.werkzeuge'].find((o) => existsSync(`${o}/waechter.mjs`));
    if (status === 200 && !/localhost/.test(S) && wache) writeFileSync(`${wache}/status_jetzt.json`, JSON.stringify({ zeit: Date.now(), lage: rest[0] }));
    console.log(status, daten?.jetzt ? `${daten.jetzt.lage}: ${daten.jetzt.de}` : JSON.stringify(daten?.fehler ?? 'leer'));
    process.exit(status === 200 ? 0 : 1);
  }
  if (was === 'anleitungen') {
    const liste = [];
    for (const z of readFileSync(rest[0], 'utf8').split(/\r?\n/).filter((t) => t.trim())) {
      const [de, en, mehrDe, mehrEn, pfad] = z.split('|').map((t) => t.trim());
      if (!pfad) throw new Error(`Name|Name|Erklärung|explanation|pfad.pdf: ${z}`);
      liste.push({ de, en, mehrDe, mehrEn, pfad: await legeBlatt(basename(pfad), readFileSync(pfad)) });
    }
    const { status, daten } = await ruf({ anleitungen: liste });
    console.log(status, status === 200 ? `${daten.anleitungen?.length} Anleitungen` : JSON.stringify(daten));
    process.exit(status === 200 ? 0 : 1);
  }
  const herkunft = (art, kam) => { if (art && !['idee', 'umbau', 'news'].includes(art)) throw new Error(`Art nicht verstanden: ${art}`); const z = kam ? new Date(kam.replace(' ', 'T')).getTime() : 0; if (Number.isNaN(z)) throw new Error(`Zeitpunkt nicht verstanden: ${kam}`); return { art: art || 'umbau', ...(z && { kam: z }) }; };
  const punkte = was === 'leer' ? [] : [was, ...rest].filter(Boolean).map((p) => { const [de, en, mehrDe, mehrEn, zeit, art, kam, pdf, fest] = p.split('|').map((t) => t.trim()); if (!de || !en || !mehrDe !== !mehrEn) throw new Error(`Deutsch|Englisch|Langform deutsch|Langform englisch: ${p}`); return { de, en, ...(mehrDe && { mehrDe, mehrEn }), ...schaetze(zeit), ...herkunft(art, kam), ...(pdf && { pdf }), ...(fest === 'fest' && { fest: true }) }; });
  for (const p of punkte) if (p.pdf) {
    const [de, en, pfad] = p.pdf.split('>').map((t) => t.trim()); delete p.pdf;
    p.blatt = { de, en, pfad: await legeBlatt(basename(pfad), readFileSync(pfad)) }; console.log(`${S}/${p.blatt.pfad}`);
  }
  const { status, daten } = await ruf(was ? punkte : null);
  console.log(status, daten?.zeit ? new Date(daten.zeit).toLocaleString('de') : ''); for (const p of daten?.punkte ?? []) console.log('-', p.de, '|', p.en);
  process.exit(status === 200 ? 0 : 1);
}
const { starteBrowser } = await import('./browser.mjs');
if (!/localhost/.test(S)) throw new Error('Prüfen nur lokal');
const H = process.env.SEITE ?? 'http://localhost:5173/', nr = String(Date.now() % 100000), konten = [];
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const tu = async (k, weg, d) => (await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: 'http://localhost:5173', Authorization: `Bearer ${k?.zeichen ?? ''}` }, body: JSON.stringify(d ?? {}) })).json().catch(() => ({}));
const neu = async (name) => { const g = randomBytes(32).toString('hex'), r = await tu(null, 'neu', { name: `${name} ${nr}`, mail: randomBytes(32).toString('hex'), geheim: g }); if (!r.zeichen) throw new Error(JSON.stringify(r)); const k = { ...r, geheim: g }; konten.push(k); return k; };
const { punkte: vorher = [], anleitungen: anlVorher = [] } = (await ruf()).daten ?? {};
try {
  const chef = await neu('Chef'), fremd = await neu('Fremd');
  const c = await tu(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 });
  if (!c.clan) throw new Error(`Clan HenSoKai gibt es lokal schon: ${JSON.stringify(c)}`);
  await tu(fremd, 'clan', { tat: 'neu', name: `Andere ${nr}`, kuerzel: `A${nr.slice(-2)}`, farbe: 1, schrift: 0 });
  const punkte = [{ de: 'Henji: Junge, der mit Fußbällen schießt, kommt als erster von allen neuen Crushes ins Spiel', en: 'Henji: boy who shoots footballs, the first of all new Crushes to join the game', art: 'idee' }, { de: 'Kampf-Rückblick: eigene Kämpfe noch einmal ansehen', en: 'Fight replay: watch your own fights again', mehrDe: 'Jeder Kampf wird gespeichert. Du kannst ihn anhalten, langsamer ansehen und teilen.', mehrEn: 'Every fight is saved. You can pause it, slow it down and share it.', dauer: { von: 10, bis: 20 } }];
  pruefe('Falscher Schlüssel wird abgelehnt', (await ruf(punkte, 'x'.repeat(40))).status === 403);
  pruefe('Kaputte Punkte werden abgelehnt', (await ruf([{ de: 'nur deutsch' }])).status === 400 && (await ruf({})).status === 400);
  const J = (o) => ({ jetzt: { lage: 'laeuft', de: 'Schritt eins', en: 'Step one', ...o } });
  pruefe('Jetzt gerade: kaputt wird abgelehnt', (await ruf(J({ lage: 'x' }))).status === 400 && (await ruf(J({ de: '' }))).status === 400);
  await ruf({ jetzt: null }); await ruf(J()); await ruf(J()); const j = (await ruf(J({ de: 'Wir bauen das grüne Feld und sehen es uns im Spiel an', en: 'We are building the green box and checking it in the game', mehrDe: 'Ihr könnt solange alles benutzen.', mehrEn: 'You can keep using everything.', dauer: { von: 10, bis: 20 } }))).daten.jetzt;
  pruefe('Jetzt gerade: Verlauf wächst, Gleiches zählt nicht doppelt', j.verlauf.length === 1 && j.verlauf[0].en === 'Step one' && j.dauer.seit > 0, j);
  pruefe('Setzen klappt', (await ruf(punkte)).status === 200);
  const seit = (await ruf()).daten.punkte[1].dauer.seit; await ruf(punkte);
  pruefe('Erneut gesetzt läuft die Uhr weiter', seit > 0 && (await ruf()).daten.punkte[1].dauer.seit === seit);
  pruefe('Kaputte Dauer wird abgelehnt', (await ruf([{ ...punkte[1], dauer: { von: 9, bis: 2 } }])).status === 400);
  pruefe('Das Team bekommt es', (await tu(chef, 'clan')).arbeit?.punkte.length === 2);
  pruefe('Andere Clans nicht', (await tu(fremd, 'clan')).arbeit === null);
  const kam = (await ruf()).daten.punkte[1].kam; await ruf(punkte);
  pruefe('Der Zeitpunkt bleibt beim erneuten Setzen', kam > 0 && (await ruf()).daten.punkte[1].kam === kam);
  const pfad = await legeBlatt('Pruefung.pdf', Buffer.from(`%PDF-1.4\n${' '.repeat(200)}`)), offen = await fetch(`${S}/${pfad}`);
  pruefe('Die PDF öffnet sich ohne Anmeldung über ihren Link', offen.status === 200 && offen.headers.get('Content-Type') === 'application/pdf');
  pruefe('Mit falscher Kennung nicht', (await fetch(`${S}/blatt/${'x'.repeat(24)}/Pruefung.pdf`)).status === 404);
  pruefe('Gleicher Name behält den Link', await legeBlatt('Pruefung.pdf', Buffer.from(`%PDF-1.4\n${'  '.repeat(200)}`)) === pfad);
  pruefe('Fremde Links werden abgelehnt', (await ruf([{ ...punkte[1], blatt: { de: 'a', en: 'a', pfad: 'https://boese.example/x.pdf' } }])).status === 400);
  const anl = Array.from({ length: 9 }, (_, i) => ({ de: `Anleitung ${i}`, en: `Guide ${i}`, mehrDe: 'Eigene Bilder und Wünsche an Stellen in der Arena legen, Schritt für Schritt.', mehrEn: 'Put wishes on spots in the arena, step by step.', pfad }));
  pruefe('Anleitungen: kaputte und fremde werden abgelehnt', (await ruf({ anleitungen: [{ ...anl[0], pfad: 'https://boese.example/x.pdf' }] })).status === 400 && (await ruf({ anleitungen: [{ de: 'a' }] })).status === 400);
  pruefe('Anleitungen setzen klappt, „In Bearbeitung“ bleibt', await ruf({ anleitungen: anl }).then(({ status, daten }) => status === 200 && daten.anleitungen.length === 9 && daten.punkte.length > 0));
  const news = { de: 'Newsletter vom 31. Dezember', en: 'Newsletter of December 31', mehrDe: 'Alles Neue mit Bildern und Anleitungen.', mehrEn: 'Everything new with pictures and guides.', art: 'news', kam: Date.now() - 1000, blatt: { de: 'Newsletter öffnen', en: 'Open the newsletter', pfad } };
  await ruf([...punkte, news]);
  pruefe('Andere Clans dürfen nicht anheften', !!(await tu(fremd, 'clan', { tat: 'hefte', punkt: news.de, an: true })).fehler);
  await tu(chef, 'clan', { tat: 'hefte', punkt: news.de, an: true }); await ruf([...punkte, news]);
  pruefe('Angeheftet bleibt beim erneuten Setzen', (await ruf()).daten.punkte[2].fest === true);
  await tu(chef, 'clan', { tat: 'hefte', punkt: news.de, an: false }); await ruf([...punkte, { ...news, fest: true }]);
  pruefe('Gelöst bleibt gelöst', !(await ruf()).daten.punkte[2].fest); await ruf(punkte);
  const viele = [...punkte, ...Array.from({ length: 30 }, (_, i) => ({ de: `Idee für später: Nummer ${i}`, en: `Idea for later: number ${i}`, mehrDe: 'x'.repeat(2900) + (i === 17 ? ' Fußball' : ''), mehrEn: 'y'.repeat(2900), art: 'idee' }))];
  const br = await starteBrowser(true);
  for (const [art, o] of [['quer', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['klein', { viewport: { width: 667, height: 375 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['pc', { viewport: { width: 1280, height: 720 } }]]) {
    const ctx = await br.newContext(o);
    if (S !== 'http://localhost:8787') await ctx.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) }));
    const s = await ctx.newPage(); s.on('pageerror', (e) => pruefe(`${art}: kein Absturz`, false, e.message));
    await s.addInitScript(([z, sprache]) => { localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })); if (sprache) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, sprache })); }, [chef.zeichen, process.env.SPRACHE]);
    await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 120000 });
    await s.locator('.titel button', { hasText: /^Clan/ }).first().click(); await s.waitForSelector('.clanfenster .arbeit li', { timeout: 15000 });
    pruefe(`${art}: Zwei Überzeilen, eingeklappt mit Stichworten`, await s.locator('.arbeit li.gruppe').count() === 2 && !(await s.locator('.arbeit li.gruppe li').first().isVisible()) && /Henji/.test(await s.locator('.arbeit li.gruppe.idee .stichworte').innerText()));
    await s.screenshot({ path: `pruefbilder/arbeit_${art}_gruppen.png` });
    await s.locator('.editoren button', { hasText: /^(Anleitungen|Guides)$/ }).click(); const an = s.locator('dialog.anleitungen'); await s.waitForTimeout(400); await s.screenshot({ path: `pruefbilder/anleitungen_${art}.png` });
    pruefe(`${art}: Alle Anleitungen stehen da, der Link stimmt, nichts ragt heraus`, await an.locator('.reihe a').count() === 9 && (await an.locator('.reihe a').first().getAttribute('href')).endsWith(pfad) && await an.evaluate((d) => d.scrollWidth <= d.clientWidth + 1));
    await an.locator('button').last().click(); pruefe(`${art}: Zurück führt ins Clan-Fenster`, !(await an.isVisible()) && await s.locator('.clanfenster').isVisible());
    const klappe = async () => { await s.evaluate(() => document.querySelectorAll('.arbeit li.gruppe > details:not([open]) > summary').forEach((e) => e.click())); await s.waitForTimeout(100); };
    await klappe(); pruefe(`${art}: beide Punkte sichtbar`, await s.locator('.arbeit li.gruppe li').count() === 2 && await s.locator('.arbeit li.gruppe li').last().isVisible());
    pruefe(`${art}: Das grüne Feld steht über der Liste`, await s.evaluate(() => { const j = document.querySelector('.jetzt'), a = document.querySelector('.arbeit'); return j.getBoundingClientRect().bottom <= a.getBoundingClientRect().top && getComputedStyle(j.querySelector('b')).color === 'rgb(99, 224, 138)'; }));
    await s.locator('.jetzt summary').click(); await s.waitForTimeout(300); await s.screenshot({ path: `pruefbilder/jetzt_${art}.png` }); await s.locator('.jetzt summary').click();
    await ruf(J({ de: `Neu ${art}`, en: `New ${art}` })); pruefe(`${art}: Neues erscheint von selbst`, await s.waitForFunction((t) => document.querySelector('.jetztzeile').textContent.includes(t), art, { timeout: 20000 }).then(() => true, () => false)); await ruf({ jetzt: j });
    pruefe(`${art}: nichts ragt seitlich heraus`, await s.evaluate(() => { const f = document.querySelector('.clanfenster'); return f.scrollWidth <= f.clientWidth + 1; }));
    const vor = await s.textContent('.restzeit'); await s.waitForTimeout(2200); pruefe(`${art}: Der Countdown läuft`, /^(noch|left)/.test(vor) && vor !== await s.textContent('.restzeit'), vor); pruefe(`${art}: Langform erst eingeklappt`, !(await s.locator('.arbeit li li details p').first().isVisible())); await s.locator('.arbeit li li summary').click(); pruefe(`${art}: Langform klappt aus`, await s.locator('.arbeit details p').last().isVisible() && await s.locator('.zeitsatz').isVisible());
    await s.waitForTimeout(500); await s.screenshot({ path: `pruefbilder/arbeit_${art}.png` });
    pruefe(`${art}: Viele Punkte setzen`, (await ruf(viele)).status === 200); await s.evaluate(() => document.querySelector('.clanfenster').close()); await s.locator('.titel button', { hasText: /^Clan/ }).first().click(); await s.waitForFunction(() => document.querySelectorAll('.arbeit li li').length === 32, null, { timeout: 15000 });
    pruefe(`${art}: Die Liste rollt in sich und bleibt niedrig`, await s.evaluate(() => { const u = document.querySelector('.arbeit ul'); return u.scrollHeight > u.clientHeight + 100 && u.clientHeight <= innerHeight * 0.45; }));
    await s.waitForTimeout(400); await s.screenshot({ path: `pruefbilder/arbeit_${art}_viele.png` });
    pruefe(`${art}: Schilder unterscheiden Fortschritt und Idee`, await s.evaluate(() => { const f = document.querySelector('.arbeit li li.fortschritt .schild'), i = document.querySelector('.arbeit li li.idee .schild'); return !!f && i?.textContent === 'I' && /^[FP]$/.test(f.textContent) && getComputedStyle(f).color !== getComputedStyle(i).color && document.querySelectorAll('.arbeit .schild').length === 32; }));
    const klapp = () => s.locator('.arbeit .waehlt').click(), liste = s.locator('.arbeit .auswahlliste'), erste = () => s.locator('.arbeit li:not(.gruppe)').first();
    pruefe(`${art}: Sortieren steht flach rechts in der Überschrift, die Suche ist zu`, !(await liste.isVisible()) && await s.evaluate(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(), k = r('.arbeit .waehlt'), t = r('.arbeit b'), b = r('.arbeit'); return k.height <= 30 && k.top < t.bottom && k.bottom > t.top && b.right - k.right < 20; }));
    await klapp(); pruefe(`${art}: Die Auswahl beginnt mit der Suche und passt ins Bild`, await s.evaluate(() => { const l = document.querySelector('.arbeit .auswahlliste'), r = l.getBoundingClientRect(); return l.firstElementChild.tagName === 'INPUT' && l.querySelectorAll('button').length === 6 && r.left >= 0 && r.bottom <= innerHeight; }));
    await s.waitForTimeout(200); await s.screenshot({ path: `pruefbilder/arbeit_${art}_auswahl.png` });
    await s.keyboard.press('Escape'); pruefe(`${art}: Escape schließt nur die Auswahl`, !(await liste.isVisible()) && await s.locator('.clanfenster').isVisible());
    await klapp(); await s.locator('[data-ordnung=dauer]').click(); pruefe(`${art}: Nach Dauer steht der geschätzte Punkt oben, Auswahl zu`, await erste().locator('.restzeit').count() === 1 && !(await liste.isVisible()));
    await klapp(); await s.locator('[data-ordnung=artab]').click(); pruefe(`${art}: Andersherum stehen Ideen oben`, await erste().evaluate((e) => e.classList.contains('idee')));
    await klapp(); await s.fill('.arbeit input', 'FUSSBALL'); pruefe(`${art}: Ohne Treffer steht das da`, await s.locator('.arbeit li.ohne').count() === 1);
    await s.fill('.arbeit input', /^de/.test(await s.evaluate(() => document.documentElement.lang)) ? 'FUßBALL' : 'NUMBER 17'); pruefe(`${art}: Suche findet einen Punkt`, await s.locator('.arbeit li li').count() === 1 && await s.locator('.arbeit li li').isVisible());
    await s.locator('.arbeit b').click(); pruefe(`${art}: Daneben tippen schließt, der Knopf zeigt den Suchtext`, !(await liste.isVisible()) && /17|BALL/.test(await s.textContent('.arbeit .waehlt')));
    await ruf([...punkte, news]); await s.evaluate(() => document.querySelector('.clanfenster').close()); await s.locator('.titel button', { hasText: /^Clan/ }).first().click(); await s.waitForSelector('.brief summary');
    const n = s.locator('.brief'), kopf = n.locator('summary'), link = n.locator('a.blatt');
    pruefe(`${art}: Der Newsletter hat ein eigenes Feld über „In Bearbeitung“ und steht nicht in der Liste`, await s.evaluate(() => document.querySelector('.brief').getBoundingClientRect().bottom <= document.querySelector('.arbeit').getBoundingClientRect().top && !/Newsletter/.test(document.querySelector('.arbeit').textContent)));
    pruefe(`${art}: Der Newsletter ist erst zu`, !(await link.isVisible())); await s.screenshot({ path: `pruefbilder/arbeit_${art}_news_zu.png` });
    await kopf.click(); pruefe(`${art}: Antippen klappt ihn auf, der Link stimmt`, await link.isVisible() && (await link.getAttribute('href')).endsWith(pfad)); await s.waitForTimeout(300); await s.screenshot({ path: `pruefbilder/arbeit_${art}_news.png` });
    await kopf.click(); pruefe(`${art}: Nochmal antippen klappt ihn zu`, !(await link.isVisible()));
    const h = s.locator('.arbeit .hefter').first(); await klappe(); if (!(await h.isVisible())) await s.locator('.arbeit li li summary').first().click(); await h.click(); await s.waitForSelector('.arbeit .hefter[aria-pressed=true]'); pruefe(`${art}: Angeheftetes steht oben`, await s.locator('.arbeit > ul > li').first().locator('.nadel.fest').count() === 1);
    await h.click(); await s.waitForFunction(() => !document.querySelector('.arbeit .nadel.fest')); pruefe(`${art}: Nochmal drücken löst es`, true);
    await ruf(punkte);
    if (art === 'pc') { await ruf([]); await s.keyboard.press('Escape'); await s.locator('.titel button', { hasText: /^Clan/ }).first().click(); await s.waitForSelector('.clanfenster .spalten'); await s.waitForSelector('.arbeit p'); pruefe('Ohne Punkte steht da, dass nichts in Arbeit ist', await s.locator('.arbeit li').count() === 0); await s.waitForTimeout(500); await s.screenshot({ path: 'pruefbilder/arbeit_leer.png' }); }
    await ctx.close();
  }
  await br.close();
} catch (e) { pruefe('Durchlauf', false, e.message); }
finally { await ruf(vorher); await ruf({ jetzt: null }); await ruf({ anleitungen: anlVorher }); for (const k of konten) await tu(k, 'weg', { geheim: k.geheim }); }
process.exit(fehler ? 1 : 0);
