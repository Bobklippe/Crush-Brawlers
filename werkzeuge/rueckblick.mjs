// Prüft den Kampf-Rückblick: Kampf gegen den Computer spielen, ansehen, spulen, einkreisen, abschicken, aus der Wunschliste wieder öffnen, für die Werkstatt freigeben.
// Aufruf: node werkzeuge/rueckblick.mjs (Seite auf 5173, Server auf 8787, anders mit SEITE und SERVER). Nur lokal, die Testkonten werden am Ende gelöscht.
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const S = process.env.SERVER ?? 'http://localhost:8787', H = process.env.SEITE ?? 'http://localhost:5173/', nr = String(Date.now() % 100000);
const geheim = readFileSync(existsSync('server/.dev.vars') ? 'server/.dev.vars' : '../../server/.dev.vars', 'utf8').match(/POST_GEHEIM=(\w+)/)[1];
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const ruf = async (k, weg, d) => { const r = await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: 'http://localhost:5173', Authorization: `Bearer ${k?.zeichen ?? ''}` }, body: JSON.stringify(d ?? {}) }); return r.json().catch(() => ({})); };
const werk = (weg) => fetch(`${S}/${weg}`, { headers: { Authorization: `Bearer ${geheim}` } });
const neu = async (name) => { const g = randomBytes(32).toString('hex'), r = await ruf(null, 'neu', { name: `${name} ${nr}`, mail: randomBytes(32).toString('hex'), geheim: g }); if (!r.zeichen) throw new Error(JSON.stringify(r)); return { ...r, geheim: g }; };
const chef = await neu('Chef'), fremd = await neu('Fremd');
const stand = (s) => s.evaluate(() => window.arenaschau.stand);
try {
  const c = await ruf(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 });
  if (!c.clan) throw new Error(`Clan HenSoKai gibt es lokal schon: ${JSON.stringify(c)}`);
  const br = await starteBrowser(true);
  for (const [art, o] of [['quer', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['hoch', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }], ['pc', { viewport: { width: 1280, height: 720 } }]]) {
    const ctx = await br.newContext(o);
    if (S !== 'http://localhost:8787') await ctx.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) }));
    const s = await ctx.newPage(); s.on('pageerror', (e) => pruefe(`${art}: kein Absturz`, false, e.message)); s.on('dialog', (d) => void d.accept());
    await s.addInitScript((z) => { localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })); localStorage.setItem('crush-brawlers-team', '1'); }, chef.zeichen);
    if (art === 'quer') {
      await s.goto(`${H}arena.html?rueckblick`); await s.waitForSelector('.bereit', { timeout: 120000 });
      pruefe('Ohne Kampf: freundlicher Hinweis', /noch kein Kampf/.test(await s.locator('.melde').textContent()));
    }
    // Der Kampf braucht Querformat
    if (art === 'hoch') await s.setViewportSize({ width: 844, height: 390 });
    await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 120000 });
    await s.click('.titel .computer'); await s.click('.staerke .mittel'); await s.click('.kampflos'); await s.waitForTimeout(9000);
    await s.keyboard.down('KeyD'); await s.waitForTimeout(900); await s.keyboard.up('KeyD'); await s.waitForTimeout(14000);
    await s.evaluate(() => { location.hash = ''; });
    await s.keyboard.press('Escape'); await s.waitForTimeout(400); await s.getByText(/Zum Titel|Main Menu|Title/i).first().click().catch(() => pruefe(`${art}: Weg zum Titel`, false)); await s.waitForTimeout(1500);
    if (art === 'hoch') await s.setViewportSize({ width: 390, height: 844 });
    await s.goto(`${H}arena.html?rueckblick`); await s.waitForSelector('.bereit', { timeout: 120000 }); await s.waitForTimeout(2500);
    let t = await stand(s);
    pruefe(`${art}: der Kampf läuft von selbst los`, !!t.film && t.laeuft && t.mitSpiel, t);
    pruefe(`${art}: genau wie gespielt`, t.film?.stimmt === true && t.laenge > 300, t);
    await s.click('[data-tu=spielen]');
    await s.locator('input[type=range]').fill(String(Math.floor(t.laenge * 0.7))); await s.waitForTimeout(3500);
    const vorher = (await stand(s)).stelle; await s.click('[data-tu=vor]'); await s.click('[data-tu=vor]'); await s.click('[data-tu=zurueck]'); t = await stand(s); pruefe(`${art}: Bild für Bild vor und zurück`, t.stelle === vorher + 1 && !t.laeuft, t); await s.waitForTimeout(1500);
    await s.screenshot({ path: `pruefbilder/rueckblick_${art}.png` });
    await s.click('[data-tu=kreisen]'); const b = await s.locator('#bild').boundingBox(); await s.mouse.click(b.x + b.width / 2, b.y + b.height * 0.55);
    await s.waitForSelector('.wunsch textarea'); await s.locator('.wunsch textarea').first().fill('Hier war ich schutzlos'); await s.waitForTimeout(600);
    await s.screenshot({ path: `pruefbilder/rueckblick_${art}_wunsch.png` });
    await s.selectOption('.ortwahl', 'leuchtturm'); await s.waitForTimeout(1500); t = await stand(s); pruefe(`${art}: zurück zur normalen Arena`, !t.film && !(await s.locator('[data-tu=kamera]').isVisible()) && await s.locator('[data-tu=kampf]').isVisible(), t);
    await s.locator('.wunsch img[data-hin]').first().click(); await s.waitForTimeout(1500); t = await stand(s); pruefe(`${art}: der Wunsch führt zurück in den Kampf`, !!t.film && !t.mitSpiel && t.stelle === t.wuensche[0].zeit, t);
    await s.click('[data-tu=senden]'); pruefe(`${art}: Wunsch kommt in die Liste`, await s.waitForFunction(() => /in der Wunschliste/.test(document.querySelector('.melde').textContent), null, { timeout: 15000 }).then(() => true, async () => { console.log(await s.locator('.melde').textContent()); return false; }));
    if (art === 'pc') {
      const w = (await ruf(chef, 'wunsch')).wuensche.filter((x) => !x.frei).at(0), d = JSON.parse(w.bild.slice(1));
      pruefe('Der Wunsch nennt den Kampf', Number.isInteger(d.r) && /Kampf-Wunsch/.test(w.text), w);
      pruefe('Fremde bekommen ihn nicht', (await ruf(fremd, 'wkampf', { nr: d.r })).fehler === 'nurTeam');
      pruefe('Die Werkstatt vor der Freigabe auch nicht', (await werk(`kampf?nr=${d.r}`)).status === 404);
      const kahl = await br.newContext(o); if (S !== 'http://localhost:8787') await kahl.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) }));
      const a = await kahl.newPage(); await a.addInitScript((z) => localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })), chef.zeichen);
      await a.goto(`${H}arena.html#${encodeURIComponent(w.bild.slice(1))}`); await a.waitForSelector('.bereit', { timeout: 120000 }); await a.waitForTimeout(3500);
      const z = await stand(a); pruefe('Ein anderes Gerät im Team sieht genau die Stelle', z.film?.stimmt === true && z.stelle === d.z, z); await a.screenshot({ path: 'pruefbilder/rueckblick_team.png' });
      await ruf(chef, 'wunsch', { tat: 'frei', nr: w.nr, fassung: w.fassung, text: w.text });
      const r = await werk(`kampf?nr=${d.r}`), datei = Buffer.from(await r.arrayBuffer()); pruefe('Nach der Freigabe bekommt ihn die Werkstatt', r.status === 200 && datei[0] === 0x1f, r.status);
      writeFileSync('pruefbilder/rueckblick.kampf', datei); writeFileSync('pruefbilder/rueckblick_wunsch.txt', w.bild); console.log('Größe', datei.length);
    }
    await ctx.close();
  }
  await br.close();
} catch (f) { fehler++; console.log('ABBRUCH', f); } finally { await ruf(chef, 'clan', { tat: 'verlassen' }); for (const k of [chef, fremd]) pruefe('Testkonto gelöscht', !(await ruf(k, 'weg', { geheim: k.geheim })).fehler); }
console.log(fehler ? `${fehler} Fehler` : 'Alles gut');
process.exit(fehler ? 1 : 0);
