// Prüft gespeicherte Köpfe von Anfang bis Ende: Server (Rechte, Fassungen, Spielkopf), Speichern und Laden im Gesichtseditor hochkant und quer, und den gewählten Kopf im Spiel. Nur lokal.
// Aufruf: SEITE=http://localhost:4333/ SERVER=http://localhost:8787 node werkzeuge/koepfe.mjs (gebaute Fassung, Server ohne Clan HenSoKai). Bilder: pruefbilder/koepfe_*.png
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:4333/', S = process.env.SERVER ?? 'http://localhost:8787', nr = String(Date.now() % 100000);
if (!/localhost/.test(S)) throw new Error('Nur lokal prüfen');
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const ruf = async (k, weg, d = {}) => (await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: 'http://localhost:5173', Authorization: `Bearer ${k?.zeichen ?? ''}` }, body: JSON.stringify(d) })).json();
const neu = async (name) => { const g = randomBytes(32).toString('hex'), r = await ruf(null, 'neu', { name: `${name} ${nr}`, mail: randomBytes(32).toString('hex'), geheim: g }); if (!r.zeichen) throw new Error(JSON.stringify(r)); return { ...r, geheim: g }; };
const kopf = (werte, mehr = {}) => JSON.stringify({ fassung: 1, werte, stil: '', staerke: 100, ...mehr }), lege = (name, daten, mehr = {}) => ({ tat: 'lege', figur: 'tilda', name, daten, ...mehr });
const chef = await neu('Chef'), max = await neu('Max'), fremd = await neu('Fremd'), br = await starteBrowser(true);
try {
  const c = await ruf(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 });
  if (!c.clan) throw new Error(`Clan HenSoKai gibt es lokal schon: ${JSON.stringify(c)}`);
  await ruf(chef, 'clan', { tat: 'lade', name: max.name ?? `Max ${nr}` });
  await ruf(max, 'clan', { tat: 'ja', id: (await ruf(max, 'clan')).ladungen?.[0]?.id });
  // ---------- Server ----------
  const a = await ruf(max, 'kopf', lege('Ernst', kopf({ naseGross: 50 })));
  pruefe('Gespeichert, der ganze Clan sieht ihn sofort', a.id > 0 && (await ruf(chef, 'kopf')).koepfe[0]?.name === 'Ernst', a);
  pruefe('Fremde und Abgemeldete bekommen nichts', (await ruf(fremd, 'kopf')).fehler === 'nurTeam' && (await ruf(null, 'kopf')).fehler === 'abgemeldet');
  const b = await ruf(chef, 'kopf', lege('Vom Chef', kopf({ naseGross: 10 })));
  pruefe('Fremden Kopf ändert und löscht nur der Chef', (await ruf(max, 'kopf', lege('X', kopf({}), { id: b.id, fassung: 1 }))).fehler === 'nurChef' && (await ruf(max, 'kopf', { tat: 'weg', id: b.id })).fehler === 'nurChef');
  const a2 = await ruf(chef, 'kopf', lege('Ernst', kopf({ naseGross: 80 }), { id: a.id, fassung: 1 })), a2k = a2.koepfe?.find((k) => k.id === a.id);
  pruefe('Chef bearbeitet nach, Ersteller bleibt', a2k?.fassung === 2 && a2k.von.startsWith('Max'), a2);
  pruefe('Alter Stand wird abgelehnt', (await ruf(max, 'kopf', lege('Ernst', kopf({}), { id: a.id, fassung: 1 }))).fehler === 'veraltet');
  pruefe('Erste Fassung ist noch da', JSON.parse((await ruf(max, 'kopf', { tat: 'hole', id: a.id, fassung: 1 })).daten).werte.naseGross === 50);
  pruefe('Nur der Chef wählt den Spielkopf', (await ruf(max, 'kopf', { tat: 'spiel', id: a.id, fassung: 2 })).fehler === 'nurChef' && (await ruf(max, 'kopf', { tat: 'alt', figur: 'tilda' })).fehler === 'nurChef');
  pruefe('Ohne Wahl gilt kein Kopf', JSON.stringify(await ruf(null, 'koepfe')) === '{}');
  await ruf(chef, 'kopf', { tat: 'spiel', id: a.id, fassung: 2 });
  for (let i = 2; i < 15; i++) await ruf(max, 'kopf', lege('Ernst', kopf({ naseGross: i }), { id: a.id, fassung: i }));
  pruefe('Späteres Ändern ändert das Spiel nicht, jeder darf ihn holen', (await ruf(null, 'koepfe')).tilda?.werte.naseGross === 80);
  pruefe('Die Fassung im Spiel und die erste bleiben, alte verschwinden', !!(await ruf(max, 'kopf', { tat: 'hole', id: a.id, fassung: 2 })).daten && !!(await ruf(max, 'kopf', { tat: 'hole', id: a.id, fassung: 1 })).daten && (await ruf(max, 'kopf', { tat: 'hole', id: a.id, fassung: 3 })).fehler === 'unbekannt');
  pruefe('Was im Spiel ist, lässt sich nicht löschen', (await ruf(chef, 'kopf', { tat: 'weg', id: a.id })).fehler === 'veraltet');
  const mist = []; for (const d of ['kaputt', '5', kopf({ naseGross: 101 }), kopf({ naseGross: 1.5 }), kopf({ 'a"b': 1 }), kopf([]), kopf({}, { stil: '<b>' }), kopf({}, { staerke: 'x' }), 'x'.repeat(5000)]) mist.push((await ruf(max, 'kopf', lege('M', d))).fehler);
  pruefe('Unsinn wird abgelehnt', mist.every((x) => x === 'eingabe') && (await ruf(max, 'kopf', lege(' ', kopf({})))).fehler === 'eingabe', mist);
  await ruf(chef, 'kopf', { tat: 'alt', figur: 'tilda' }); pruefe('Zurück zum alten Kopf', JSON.stringify(await ruf(null, 'koepfe')) === '{}');

  // ---------- Im Editor ----------
  const geraet = async (wer, [width, height]) => {
    const handy = width < 1000, x = await br.newContext({ viewport: { width, height }, deviceScaleFactor: handy ? 2 : 1, hasTouch: handy, isMobile: handy, serviceWorkers: 'block' });
    if (S !== 'http://localhost:8787') await x.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) }));
    if (wer) await x.addInitScript((z) => localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'probe@example.org' })), wer.zeichen);
    await x.addInitScript(() => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: 'hoch', sprache: 'de' })); });
    const s = await x.newPage(); s.on('pageerror', (e) => pruefe('Seite ohne Fehler', false, e.message)); s.on('dialog', (d) => void d.accept()); return s;
  };
  const editor = async (s) => { await s.goto(`${H}gesicht.html?figur=tilda&pruefen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(900); };
  const ragt = (s) => s.evaluate(() => [...document.querySelectorAll('dialog[open] :is(button, input, select)')].filter((k) => { const q = k.getBoundingClientRect(); return q.width && (q.left < -1 || q.right > innerWidth + 1); }).map((k) => k.textContent));
  for (const [g, maße] of Object.entries({ hoch: [411, 850], klein: [360, 640], quer: [890, 411], pc: [1440, 810] })) {
    const s = await geraet(max, maße); await editor(s);
    await s.evaluate(() => window.gesicht.nimm({ fassung: 1, werte: { kinnLang: 60, irisFarbe: 70 }, stil: '', staerke: 100 }));
    await s.click('[data-tu=sichern]'); await s.fill('.sichern input', `Probe ${g}`); await s.waitForTimeout(200); await s.screenshot({ path: `pruefbilder/koepfe_${g}_speichern.png` }); pruefe(`${g}: Speichern passt ins Bild`, !(await ragt(s)).length, await ragt(s));
    await s.click('.sichern .haupt'); await s.waitForSelector('.sichern', { state: 'detached', timeout: 8000 });
    pruefe(`${g}: Name steht oben`, (await s.textContent('.ablage b')) === `Probe ${g}` && /Fassung 1$/.test(await s.textContent('.ablage small')), await s.textContent('.ablage'));
    await s.evaluate(() => window.gesicht.nimm({ fassung: 1, werte: { kinnLang: -60 }, stil: '', staerke: 100 })); pruefe(`${g}: Änderung wird gemeldet`, /geändert/.test(await s.textContent('.ablage small')));
    await s.click('[data-tu=sichern]'); await s.click('.sichern .haupt'); await s.waitForSelector('.sichern', { state: 'detached' }); pruefe(`${g}: zweite Fassung`, /Fassung 2$/.test(await s.textContent('.ablage small')));
    await s.click('[data-tu=koepfe]'); await s.waitForFunction(() => { const k = [...document.querySelectorAll('.kopffoto')]; return k.length > 2 && k.every((i) => i.style.backgroundImage); }, null, { timeout: 15000 }); await s.screenshot({ path: `pruefbilder/koepfe_${g}_laden.png` });
    pruefe(`${g}: Liste passt ins Bild`, !(await ragt(s)).length, await ragt(s)); pruefe(`${g}: wer nicht Chef ist, sieht keinen Spielknopf`, !(await s.locator('.koepfe .ja').count()));
    await s.locator('.kopfkarte', { hasText: `Probe ${g}` }).locator('select').selectOption('1'); await s.waitForSelector('.koepfe', { state: 'detached' });
    pruefe(`${g}: ältere Fassung geladen`, (await s.evaluate(() => window.gesicht.kopf().werte)).kinnLang === 60); await s.click('[data-tu=zurueck]'); pruefe(`${g}: Rückgängig holt den vorigen Kopf`, (await s.evaluate(() => window.gesicht.kopf().werte)).kinnLang === -60);
    // Eine ältere Fassung wieder zur neuesten machen
    await s.reload(); await s.waitForSelector('.bereit', { timeout: 90000 }); pruefe(`${g}: nach Neuladen noch derselbe`, (await s.textContent('.ablage b')) === `Probe ${g}`); await s.close();
  }
  // ---------- Chef wählt, Spiel zeigt ihn ----------
  const q = await geraet(chef, [1280, 720]); await editor(q); await q.click('[data-tu=koepfe]'); await q.waitForSelector('.koepfe .ja');
  const wild = await ruf(chef, 'kopf', lege('Wild', kopf({ kinnLang: 100, naseGross: 100, augeGross: 80, irisFarbe: 70, hautHell: -80, kopfBreit: 60, lippenFarbe: 50 })));
  await q.evaluate(() => document.querySelector('.koepfe').close()); await q.click('[data-tu=koepfe]'); await q.locator('.kopfkarte', { hasText: 'Wild' }).locator('.ja').click(); await q.waitForSelector('.kopfkarte:has-text("Wild") .schild');
  pruefe('Chef wählt im Editor den Spielkopf', (await ruf(null, 'koepfe')).tilda?.werte.hautHell === -80); await q.waitForTimeout(900); await q.screenshot({ path: 'pruefbilder/koepfe_chef.png' }); await q.close();
  const s = await geraet(null, [1280, 720]); s.on('console', (m) => { if (/Kopf/.test(m.text())) pruefe('Kopf im Spiel', false, m.text()); });
  await s.goto(`${H}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); await s.waitForTimeout(7000); await s.screenshot({ path: 'pruefbilder/koepfe_titel.png' });
  pruefe('Ohne Konto gilt der gewählte Kopf', await s.evaluate(() => JSON.parse(localStorage.getItem('crush-brawlers-koepfe')).tilda?.werte.naseGross === 100));
  await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(200, {}, false); }); await s.waitForTimeout(1200); await s.screenshot({ path: 'pruefbilder/koepfe_kampf.png' }); await s.close();
  void wild;
} finally {
  await br.close();
  await ruf(chef, 'kopf', { tat: 'alt', figur: 'tilda' });
  for (const k of [max, chef, fremd]) pruefe('Testkonto gelöscht', JSON.stringify(await ruf(k, 'weg', { geheim: k.geheim })) === '{}');
}
console.log(fehler ? `${fehler} Fehler` : 'Köpfe: alles in Ordnung'); process.exit(fehler ? 1 : 0);
