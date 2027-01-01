// Prüft den Rückweg fertiger Klänge in den Klang-Editor: Wunsch mit Aufnahme, Freigabe, fünf Fassungen, Auswahl, zweite Freigabe. Nur lokal.
// Aufruf: node werkzeuge/fassungen.mjs (Seite auf 5173, Server auf 8787). Die Testkonten werden am Ende gelöscht.
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const S = 'http://localhost:8787', nr = String(Date.now() % 100000), geheim = readFileSync('server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const ruf = async (k, weg, d, art) => { const r = await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: 'http://localhost:5173', Authorization: `Bearer ${k?.zeichen ?? ''}`, ...(art ? { 'Content-Type': art } : {}) }, body: art ? d : JSON.stringify(d ?? {}) }); return { status: r.status, ...(await r.json()) }; };
const werk = (weg, body) => fetch(`${S}/${weg}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${geheim}` }, body });
const neu = async (name) => { const g = randomBytes(32).toString('hex'), r = await ruf(null, 'neu', { name: `${name} ${nr}`, mail: randomBytes(32).toString('hex'), geheim: g }); if (!r.zeichen) throw new Error(JSON.stringify(r)); return { ...r, geheim: g }; };
/** Ein abklingender Ton als WAV. */
const wav = (hz, dauer = 0.4) => { const n = Math.round(48000 * dauer), b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(48000, 24); b.writeUInt32LE(96000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin(i * hz * 2 * Math.PI / 48000) * Math.exp(-i / n * 5) * 26000), 44 + i * 2); return b; };
const chef = await neu('Chef'), fremd = await neu('Fremd');
try {
  const c = await ruf(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 });
  if (!c.clan) throw new Error(`Clan HenSoKai gibt es lokal schon: ${JSON.stringify(c)}`);
  const t = await ruf(chef, 'wton', wav(200), 'audio/wav');
  await ruf(chef, 'post', { art: 'klang', text: `Tilda, Schlag\nKlang 1: Eigene Aufnahme (nur als Vorlage)\nKlang 2: wie bisher\n„wie Holz“\n#{"f":"tilda","b":"boden-0","k":[{"q":"eigen","n":"Eigene Aufnahme","a":0,"e":0.4,"l":1,"h":1,"s":0,"m":1,"t":${t.nr}},null]}` });
  const frei = async () => { const w = (await ruf(chef, 'wunsch')).wuensche.find((x) => !x.frei); await ruf(chef, 'wunsch', { tat: 'frei', nr: w.nr, fassung: w.fassung, text: w.text }); let l = [], r; do { r = await (await werk(`post?nach=${l.at(-1)?.nr ?? 0}`)).json(); l.push(...r); } while (r.length === 50); return l.at(-1); };
  const p = await frei(), ziel = `fassung?post=${p.nr}&f=tilda&b=boden-0&n=`;
  pruefe('Ohne Schlüssel legt niemand etwas ab', (await fetch(`${S}/${ziel}x`, { method: 'POST', body: wav(100) })).status === 403);
  pruefe('Unbekannter Wunsch wird abgelehnt', (await werk(`fassung?post=99999999&f=tilda&b=boden-0&n=x`, wav(100))).status === 404);
  pruefe('Nur Töne', (await werk(`${ziel}x`, Buffer.alloc(500))).status === 400);
  const nummern = []; for (let i = 0; i < 5; i++) nummern.push((await (await werk(`${ziel}Fassung ${i + 1}`, wav(200 + 90 * i))).json()).nr);
  pruefe('Fünf Fassungen liegen bereit', nummern.every(Number.isInteger) && (await ruf(chef, 'klang', { figur: 'tilda' })).fassungen.length === 5, nummern);
  pruefe('Fremde sehen und hören nichts', (await ruf(fremd, 'klang', { figur: 'tilda' })).fehler === 'nurTeam' && (await ruf(fremd, 'wton', { nr: nummern[0] })).fehler === 'nurTeam');
  pruefe('Die Werkstatt bekommt nur Freigegebenes', (await werk(`ton?nr=${nummern[2]}`)).status === 404);
  const br = await starteBrowser(true);
  for (const [art, o] of [['quer', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['hoch', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['pc', { viewport: { width: 1280, height: 720 } }]]) {
    const s = await (await br.newContext(o)).newPage(); s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); let gefragt = 0; s.on('dialog', (d) => { gefragt++; void d.accept(); });
    await s.addInitScript((z) => localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })), chef.zeichen);
    await s.goto('http://localhost:5173/klang.html#tilda|boden-0'); await s.waitForSelector('#schau.bereit', { timeout: 90000 });
    const zeilen = s.locator('[data-quelle^="f"]'); await zeilen.first().waitFor({ timeout: 10000 });
    pruefe(`${art}: fünf Fassungen in der Liste`, await zeilen.count() === 5);
    await zeilen.nth(2).click(); await s.waitForSelector('.fein:not([hidden])', { timeout: 10000 }); await s.waitForTimeout(400);
    pruefe(`${art}: gewählt, regelbar, ohne Frage nach der Vorlage`, await zeilen.nth(2).getAttribute('aria-pressed') === 'true' && !(await s.locator('.zweck').isVisible()));
    await zeilen.nth(3).click(); await s.waitForTimeout(600); await zeilen.nth(2).click(); await s.waitForTimeout(600);
    pruefe(`${art}: wechseln ohne Warnung`, gefragt === 0);
    await s.screenshot({ path: `pruefbilder/fassungen_${art}.png` });
    if (art === 'pc') {
      await s.reload(); await s.waitForSelector('#schau.bereit', { timeout: 90000 }); await zeilen.first().waitFor(); await s.waitForTimeout(800);
      pruefe('Nach dem Neuladen noch ausgewählt', await zeilen.nth(2).getAttribute('aria-pressed') === 'true' && await s.locator('.fein').isVisible());
      await s.click('[data-tu=senden]'); await s.waitForFunction(() => /Liegt in der/.test(document.querySelector('.melde').textContent), null, { timeout: 10000 });
      const q = await frei(), k = JSON.parse(q.text.split('\n#')[1]).k[0];
      pruefe('Der Wunsch nennt genau diese Fassung', k.t === nummern[2] && !k.m, q.text);
      const w = await werk(`ton?nr=${nummern[2]}`); pruefe('Nach der Freigabe kommt der Ton in der Werkstatt an', w.status === 200 && Buffer.from(await w.arrayBuffer()).equals(wav(380)));
    }
  }
  await br.close();
} finally { for (const k of [chef, fremd]) pruefe('Testkonto gelöscht', (await ruf(k, 'weg', { geheim: k.geheim })).status === 200); }
process.exit(fehler ? 1 : 0);
