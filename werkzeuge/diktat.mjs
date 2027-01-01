// Prüft das Diktieren in allen drei Seiten mit einer vorgelesenen Datei statt eines Mikrofons. Nur lokal (Seite 5173, Server 8787).
// Aufruf: node werkzeuge/diktat.mjs <gesprochen.wav> <gesprochen.txt>. Verbraucht je Lauf ein paar Minuten vom Tageskontingent.
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { starteBrowser } from './browser.mjs';
const [wav, txt] = process.argv.slice(2), S = 'http://localhost:8787', H = 'http://localhost:5173', soll = readFileSync(txt, 'utf8'), nr = String(Date.now() % 100000);
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, m); if (!ok) fehler++; };
const ruf = async (z, weg, d) => { const r = await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: H, Authorization: `Bearer ${z}` }, body: d instanceof Uint8Array ? d : JSON.stringify(d ?? {}) }); return { status: r.status, ...(await r.json()) }; };
const worte = (t) => t.toLowerCase().replace(/[^\p{L} ]/gu, ' ').split(/\s+/).filter(Boolean), trifft = (t) => { const w = new Set(worte(t)), s = worte(soll); return s.filter((x) => w.has(x)).length / s.length; };
const geheim = randomBytes(32).toString('hex'), ich = await ruf('', 'neu', { name: `Diktat ${nr}`, mail: randomBytes(32).toString('hex'), geheim }), roh = new Uint8Array(readFileSync(wav));
try {
  pruefe('Ohne Clan kein Diktat', (await ruf(ich.zeichen, 'diktat', roh)).fehler === 'nurTeam');
  pruefe('Ohne Anmeldung kein Diktat', (await ruf('', 'diktat', roh)).status === 401);
  const c = await ruf(ich.zeichen, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 }); if (!c.clan) throw new Error(`Clan HenSoKai geht nicht: ${JSON.stringify(c)}`);
  pruefe('Kein Ton, keine Annahme', (await ruf(ich.zeichen, 'diktat', new Uint8Array(5000))).fehler === 'eingabe');
  const t0 = Date.now(), d = await ruf(ich.zeichen, 'diktat', roh); pruefe('Server schreibt auf', trifft(d.text ?? '') > 0.9, `${Date.now() - t0} ms ${JSON.stringify(d)}`);
  // Stille
  const leise = Buffer.from(roh); leise.fill(0, 44); pruefe('Stille ergibt keinen Text', !(await ruf(ich.zeichen, 'diktat', new Uint8Array(leise))).text);
  const br = await starteBrowser(true, false, ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${resolve(wav)}`]);
  const dauer = (roh.length - 44) / 96000 * 1000;
  for (const [ort, o] of [['handy', { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, permissions: ['microphone'] }], ['pc', { viewport: { width: 1280, height: 720 }, permissions: ['microphone'] }]]) {
    let s; const auf = async () => { await s?.context().close(); s = await (await br.newContext(o)).newPage(); s.on('crash', () => pruefe('Seite stürzt nicht ab', false)); s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message));
    await s.addInitScript((z) => { localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })); localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, qualitaet: 'niedrig', sprache: 'de' })); }, ich.zeichen); };
    // Jede Seite in einem frischen Fenster, sonst sammeln sich die 3D-Welten im Grafikspeicher
    await auf();
    const diktiere = async (wo, feld) => {
      await s.click(`${wo} .mikro`); await s.waitForSelector('.diktat .haupt:enabled'); await s.waitForTimeout(3000); await s.screenshot({ path: `pruefbilder/diktat_${ort}.png` });
      await s.waitForTimeout(dauer - 2500); await s.click('.diktat .haupt'); await s.waitForSelector('.diktat', { state: 'detached', timeout: 30000 }).catch(async () => pruefe('Diktat endet', false, await s.textContent('.diktat')));
      const t = await s.inputValue(feld); pruefe(`Diktat ${ort} ${wo}`, trifft(t) > 0.85, t); return t;
    };
    await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.click('.titel .clanknopf'); await s.click('.editoren button:first-child'); await s.waitForSelector('.wunschliste .neu .mikro'); await s.waitForTimeout(400);
    await s.screenshot({ path: `pruefbilder/diktat_liste_${ort}.png` });
    await diktiere('.wunschliste .neu', '.wunschliste .neu textarea'); await s.click('.wunschliste .neu .haupt'); await s.waitForSelector('.wunschliste article'); await s.waitForTimeout(300); await s.screenshot({ path: `pruefbilder/diktat_dazu_${ort}.png` });
    pruefe('Feld ist danach leer', await s.inputValue('.wunschliste .neu textarea') === '');
    if (ort === 'handy') { await s.context().close(); continue; }
    await auf(); await s.goto(`${H}/arena.html`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.click('[data-tu=kreisen]'); await s.mouse.click(420, 420); await s.waitForSelector('.wunsch .mikro'); await diktiere('.wunsch', '.wunsch textarea'); await s.screenshot({ path: 'pruefbilder/diktat_arena.png' });
    await auf(); await s.goto(`${H}/diashow.html?figur=sojina`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.click('[data-seite=mischen]'); await s.waitForTimeout(800); await diktiere('.vorschlag', '[data-feld=thema]'); await s.screenshot({ path: 'pruefbilder/diktat_figur.png' }); await s.context().close();
  }
  // Kontingent leer: Der Browser übernimmt von selbst. Der unsichtbare Chrome hat keine Spracherkennung, deshalb eine nachgemachte
  for (const [fall, wann] of [['vorher', 0], ['mittendrin', 1]]) {
    const s = await (await br.newContext({ viewport: { width: 740, height: 340 }, permissions: ['microphone'] })).newPage(); s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message));
    let n = 0; await s.route('**/konto/diktat*', (r) => (r.request().method() === 'POST' && n++ >= wann ? r.fulfill({ status: 429, headers: { 'Access-Control-Allow-Origin': H }, json: { fehler: 'leer' } }) : r.continue()));
    await s.addInitScript((z) => {
      localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' }));
      let i = 0; const saetze = ['mehr Blumen', 'auf dem Dachgarten', ''];
      window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { const t = saetze[i++] ?? ''; this.t = setTimeout(() => { if (t) this.onresult?.({ results: [[{ transcript: t }]] }); this.t = setTimeout(() => this.onend?.(), 300); }, 300); } stop() { clearTimeout(this.t); setTimeout(() => this.onend?.(), 50); } abort() { clearTimeout(this.t); } };
    }, ich.zeichen);
    await s.goto(`${H}/diashow.html?figur=sojina`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.click('[data-seite=mischen]'); await s.waitForTimeout(800); await s.click('.vorschlag .mikro'); await s.waitForSelector('.diktat .haupt:enabled');
    if (wann) { await s.waitForTimeout(2500); await s.click('.diktat .haupt'); await s.waitForFunction(() => document.querySelector('.diktat .haupt:not([hidden])')?.textContent === 'Noch einmal sprechen'); await s.click('.diktat .haupt'); }
    await s.waitForTimeout(1700); await s.screenshot({ path: `pruefbilder/diktat_browser_${fall}.png` }); await s.click('.diktat .haupt'); await s.waitForSelector('.diktat', { state: 'detached', timeout: 8000 });
    const t = await s.inputValue('[data-feld=thema]'); pruefe(`Kontingent ${fall} leer: Browser schreibt weiter`, t.includes('mehr Blumen auf dem Dachgarten'), t); await s.context().close();
  }
  await br.close();
} finally { pruefe('Testkonto gelöscht', (await ruf(ich.zeichen, 'weg', { geheim })).status === 200); }
process.exit(fehler ? 1 : 0);
