// Prüft den Musik-Editor: hochkant, quer und am PC. Spielt, mischt Genres, misst, dass beim Umschalten nichts ins Netz geht, und macht Bilder in pruefbilder/musik_*.
// Aufruf: [SEITE=http://localhost:5173/] node werkzeuge/musikeditor.mjs [klang]   Mit „klang“ zusätzlich jede Melodie in jedem Genre rechnen und die Lautheit messen.
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/';
const SCHLUESSEL = 'crush-brawlers-konto';
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const br = await starteBrowser(true, false, ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']);
const handy = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
if (process.argv[2]  !== 'nurklang' && process.argv[2] !== 'eingang') for (const [art, o] of [['pc', { viewport: { width: 1400, height: 860 } }], ['hoch', { viewport: { width: 390, height: 844 }, ...handy }], ['quer', { viewport: { width: 844, height: 390 }, ...handy }]]) {
  const s = await (await br.newContext(o)).newPage(), netz = [];
  s.on('pageerror', (e) => pruefe(`${art}: kein Absturz`, false, e.message)); s.on('console', (m) => { if (m.type() === 'error') pruefe(`${art}: keine Fehlermeldung`, false, m.text()); });
  s.on('request', (r) => netz.push(r.url()));
  await s.goto(`${H}musik.html`); await s.waitForSelector('#schau.bereit', { timeout: 60000 }); await s.waitForTimeout(400);
  await s.screenshot({ path: `pruefbilder/musik_${art}_0.png` });
  const passt = await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth); pruefe(`${art}: nichts ragt seitlich hinaus`, passt);
  pruefe(`${art}: zehn Zeilen`, await s.locator('.zeile').count() === 10);
  await s.click('[data-tu=spielen]'); await s.waitForFunction(() => window.musik.spieler.laeuft, null, { timeout: 30000 }); await s.waitForTimeout(1500);
  pruefe(`${art}: Zeilen leuchten`, await s.evaluate(() => window.musik.spieler.licht.size >= 4));
  await s.screenshot({ path: `pruefbilder/musik_${art}_1.png` });
  // Alle Genres einmal laden, danach ohne Netz weiterschalten
  const genres = await s.locator('[data-genre]').evaluateAll((k) => k.map((x) => x.dataset.genre));
  for (const g of genres) { await s.evaluate((x) => document.querySelector(`[data-genre="${x}"]`).click(), g); await s.waitForTimeout(60); }
  await s.waitForTimeout(4000);
  pruefe(`${art}: höchstens drei Genres`, await s.evaluate(() => window.musik.lied().genres.length) === 3);
  const fremd = netz.filter((u) => !u.startsWith(H) && !u.startsWith('data:') && !u.startsWith('blob:')); pruefe(`${art}: Umschalten und Mischen fragt keinen Server`, fremd.length === 0, fremd);
  await s.evaluate(() => window.musik.ladeAlle()); await s.context().setOffline(true); netz.length = 0;
  for (const g of genres.slice(0, 8)) { await s.evaluate((x) => document.querySelector(`[data-genre="${x}"]`).click(), g); await s.waitForTimeout(150); }
  await s.evaluate(() => document.querySelector('[data-tu=mischen]')?.click()); await s.waitForTimeout(2500);
  pruefe(`${art}: mit geladenen Klängen ohne Netz`, await s.evaluate(() => { const m = window.musik; return m.spieler.laeuft && m.spieler.uhrzeit - Math.max(...m.spieler.licht.values()) < 1; }) && netz.length === 0, netz);
  await s.context().setOffline(false);
  // Finale und Rauswurf
  await s.click('[data-teil="2"]'); await s.waitForFunction(() => window.musik.spieler.teil === 2, null, { timeout: 8000 });
  await s.click('[data-tu=jubel]'); await s.waitForFunction(() => window.musik.spieler.licht.has('belohnung'), null, { timeout: 8000 });
  await s.waitForFunction(() => window.musik.spieler.teil === 0, null, { timeout: 15000 }); pruefe(`${art}: nach dem Rauswurf geht es ruhig weiter`, true);
  // Zeile, Instrument, Effekt, Wunsch
  await s.click('[data-zeile=begleitung] .name'); await s.fill('.reden textarea', 'statt Harfe lieber Ukulele und viel mehr Hall'); await s.locator('.reden textarea').blur(); await s.click('[data-tu=machen]');
  const b = await s.evaluate(() => { const r = window.musik.loese(window.musik.lied(), 'begleitung'); return [r.instr, r.fx.hall?.[0]]; }); pruefe(`${art}: Wunsch sofort ausgeführt`, b[0] === 'ukulele' && b[1] > 20, b);
  await s.screenshot({ path: `pruefbilder/musik_${art}_2.png` });
  await s.evaluate(() => document.querySelector('[data-tu=rueck]').click()); pruefe(`${art}: Zurück nimmt es zurück`, await s.evaluate(() => window.musik.loese(window.musik.lied(), 'begleitung').instr) !== 'ukulele');
  const t0 = await s.evaluate(() => [document.querySelector('.ton').textContent, window.musik.lied().tempo]); await s.click('[data-ton="1"]'); await s.click('[data-tempo="1"]');
  const t1 = await s.evaluate(() => [document.querySelector('.ton').textContent, window.musik.lied().tempo]); pruefe(`${art}: Tonart und Tempo`, t0[0] === 'Em' && t1[0] === 'Fm' && t1[1] === t0[1] + 1, [t0, t1]);
  // Mikrofon (der Prüfbrowser piept) und Tondatei
  const sag = () => s.textContent('.reden .antwort');
  await s.locator('[data-tu=ton]').click(); await s.waitForSelector('.pegel', { timeout: 8000 }); await s.waitForTimeout(1500); await s.locator('[data-tu=ton]').click(); await s.waitForSelector('[data-tu=vorlagehoeren]', { timeout: 8000 }); pruefe(`${art}: Klang aufgenommen`, true); await s.locator('[data-tu=vorlageweg]').click();
  // Acht Töne einer Tonleiter als Datei, so sauber wie gut gesummt
  const gesummt = await s.evaluate(async () => { const r = 22050, toene = [64, 66, 67, 69, 71, 69, 67, 64], lang = 0.45, d = new Float32Array(Math.round(r * lang * toene.length)); toene.forEach((n, i) => { const f = 440 * 2 ** ((n - 69) / 12); for (let j = 0; j < r * lang * 0.85; j++) { const t = j / r; d[Math.round(i * r * lang) + j] = 0.3 * Math.min(1, t * 40) * (Math.sin(6.2832 * f * t) + 0.4 * Math.sin(12.566 * f * t)); } }); return window.musik.summe(d, r); });
  pruefe(`${art}: Gesummtes wird zur Melodie`, gesummt.length === 8 && await s.evaluate(() => window.musik.loese(window.musik.lied(), 'melodie').muster) === 'gesummt', gesummt);
  // Pause, Stopp, Loop, Markieren, Zoomen, halbes Tempo und Effekte im Bereich
  const wert = (f, x) => s.evaluate(f, x), grenzen = () => wert(() => window.musik.grenzen()), tipp = (t) => s.locator(`[data-tu=${t}]`).click(), W = await wert(() => window.musik.faden(window.musik.lied()).schlaege * 24);
  await wert(() => window.musik.spieler.geheZu(0)); if (!await wert(() => window.musik.spieler.laeuft)) await tipp('spielen'); await s.waitForFunction(() => window.musik.spieler.laeuft); await s.waitForTimeout(1300); await tipp('spielen');
  const p1 = await wert(() => window.musik.spieler.pos); await s.waitForTimeout(200); pruefe(`${art}: Pause bleibt genau an der Stelle`, p1 > 20 && p1 === await wert(() => window.musik.spieler.pos), p1);
  await tipp('stopp'); pruefe(`${art}: Stopp geht an den Anfang`, await wert(() => window.musik.spieler.pos) === 0);
  await wert((w) => window.musik.spieler.geheZu(w * 4 + 30), W); await tipp('markieren'); let g = await grenzen(); pruefe(`${art}: Markieren legt zwei Takte an die Abspielstelle`, g && g[0] === W * 4 && g[1] === W * 6, g);
  await s.screenshot({ path: `pruefbilder/musik_${art}_3.png` });
  // Balken ziehen: nur das Ende wandert
  const kasten = (q) => s.locator(q).boundingBox(), mitte = (k) => [k.x + k.width / 2, k.y + k.height / 2], zieh = async (q, um) => { const [x, y] = mitte(await kasten(q)); await s.mouse.move(x, y); await s.mouse.down(); await s.mouse.move(x + um, y, { steps: 6 }); await s.mouse.up(); };
  await zieh('.spur .bereich i.bis', 50); let h = await grenzen(); pruefe(`${art}: Endbalken ziehen`, h[0] === g[0] && h[1] > g[1], [g, h]);
  await zieh('.spur .bereich i.von', -30); g = h; h = await grenzen(); pruefe(`${art}: Beginnbalken ziehen`, h[0] < g[0] && h[1] === g[1], [g, h]);
  { const k = await kasten('.spur .bereich'); g = h; const y = k.y + k.height * 0.5, x = k.x + k.width / 2; await s.mouse.move(x, y); await s.mouse.down(); await s.mouse.move(x + 45, y, { steps: 6 }); await s.mouse.up(); h = await grenzen(); pruefe(`${art}: ganzer Bereich wandert`, h[0] > g[0] && h[1] - h[0] === g[1] - g[0], [g, h]); }
  g = h; await s.click('[data-ruck="bis-"]'); h = await grenzen(); pruefe(`${art}: Pfeil rückt das Ende`, h[1] < g[1] && h[0] === g[0], [g, h]);
  if (o.hasTouch) {
    // Zwei Finger: zoomen, und nichts am Bereich ändern, auch wenn der erste schon am Balken zog
    const c = await s.context().newCDPSession(s), b = await kasten('.spur'), [gx, gy] = mitte(await kasten('.spur .bereich i.bis')), finger = (type, ...pt) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pt.map(([x, y], id) => ({ x, y, id })) });
    const vor = await wert(() => window.musik.zeit.sicht), gv = JSON.stringify(await grenzen());
    await finger('touchStart', [gx, gy]); await finger('touchMove', [gx + 15, gy]); await finger('touchMove', [gx + 30, gy]);
    await finger('touchStart', [gx + 30, gy], [b.x + 60, gy]); for (let i = 1; i <= 6; i++) await finger('touchMove', [gx + 30 + i * 8, gy], [b.x + 60 - i * 5, gy]); await finger('touchEnd'); await s.waitForTimeout(100);
    const nach = await wert(() => window.musik.zeit.sicht); pruefe(`${art}: zwei Finger zoomen, der Bereich bleibt`, nach[1] - nach[0] < vor[1] - vor[0] - 1 && JSON.stringify(await grenzen()) === gv, [vor, nach, gv, await grenzen()]);
  } else { const b = await kasten('.spur'), vor = await wert(() => window.musik.zeit.sicht); await s.mouse.move(b.x + b.width / 2, b.y + 40); await s.mouse.wheel(0, -300); await s.waitForTimeout(100); const nach = await wert(() => window.musik.zeit.sicht); pruefe(`${art}: Mausrad zoomt`, nach[1] - nach[0] < vor[1] - vor[0], [vor, nach]); }
  await tipp('naeher'); await tipp('naeher'); await tipp('naeher'); pruefe(`${art}: nah gerastet wird feiner als ein Schlag`, await wert(() => window.musik.zeit.schritt) < 24);
  // Loop auf einem krummen Bereich: Der Zeiger bleibt drin, es klingt weiter
  await s.click('[data-ruck="bis-"]'); await s.click('[data-zeile=bass] .name'); await tipp('loop'); await tipp('spielen'); await s.waitForFunction(() => window.musik.spieler.laeuft); await s.waitForTimeout(500);
  const spanne = await wert(async () => { let a = 1e9, b = 0, um = 0, alt = 0; const ende = performance.now() + 5000; while (performance.now() < ende) { const p = window.musik.spieler.pos; if (p < alt) um++; alt = p; a = Math.min(a, p); b = Math.max(b, p); await new Promise(requestAnimationFrame); } return [a, b, um]; }); h = await grenzen();
  pruefe(`${art}: Loop bleibt im Bereich`, spanne[0] >= h[0] - 0.01 && spanne[1] <= h[1] + 0.5 && (spanne[2] > 0 || h[1] - h[0] > 500), [spanne, h]);
  await tipp('doppelt'); pruefe(`${art}: 2× legt ein Band auf die Spur`, await s.locator('.spur .band.doppelt').count() === 1 && await wert(() => { const b = window.musik.lied().bereiche; return b.length === 1 && b[0].tempo === 2 && b[0].zeile === 'bass'; }), await wert(() => window.musik.lied().bereiche));
  await tipp('bereichfx'); await s.locator('[data-feld=fx] [data-wert=phaser]').click(); pruefe(`${art}: Effekt nur im Bereich`, await wert(() => { const l = window.musik.lied(); return !!l.bereiche[0].fx.phaser && !window.musik.loese(l, 'bass').fx.phaser; }));
  pruefe(`${art}: Loop und Bereich bleiben beim Ändern`, await wert(() => window.musik.spieler.laeuft && JSON.stringify(window.musik.spieler.schleife) === JSON.stringify(window.musik.grenzen())) && JSON.stringify(h) === JSON.stringify(await grenzen()));
  await s.waitForTimeout(400); await s.screenshot({ path: `pruefbilder/musik_${art}_4.png` });
  await tipp('stopp'); pruefe(`${art}: Markierung und Loop überleben Stopp`, JSON.stringify(h) === JSON.stringify(await grenzen()) && await s.getAttribute('[data-tu=loop]', 'aria-pressed') === 'true');
  await s.click('[data-zeile=melodie] .name'); pruefe(`${art}: andere Spur, das Band bleibt beim Bass`, await s.locator('.spur .band').count() === 0 && await wert(() => window.musik.lied().bereiche.length) === 1);
  await s.click('[data-zeile=bass] .name'); await tipp('markieren'); pruefe(`${art}: Markieren hebt auf, Loop ist aus`, await grenzen() === null && await s.getAttribute('[data-tu=loop]', 'aria-pressed') === 'false');
  { const k = await kasten('.spur .band'), b = await kasten('.spur'), x = Math.min(b.x + b.width - 30, Math.max(b.x + 30, k.x + k.width / 2)); await s.mouse.click(x, k.y + k.height / 2); } pruefe(`${art}: Band antippen markiert es wieder`, JSON.stringify(h) === JSON.stringify(await grenzen()), await grenzen());
  await tipp('bandweg'); pruefe(`${art}: Löschen nimmt das Band weg`, await wert(() => window.musik.lied().bereiche.length) === 0); await tipp('rueck'); pruefe(`${art}: Zurück holt es wieder`, await wert(() => window.musik.lied().bereiche.length) === 1);
  await s.locator('[data-feld=tempo] [data-wert="0.5"]').click(); pruefe(`${art}: ganze Spur halb so schnell`, await wert(() => window.musik.lied().zeilen.bass.tempo) === 0.5);
  await s.waitForTimeout(200); await s.screenshot({ path: `pruefbilder/musik_${art}_5.png` });
  await s.reload(); await s.waitForSelector('#schau.bereit'); pruefe(`${art}: Stand bleibt nach dem Neuladen`, await s.evaluate(() => window.musik.lied().tempo) === t1[1] && await s.evaluate(() => window.musik.lied().bereiche.length) === 1);
}
if (process.argv[2]?.endsWith('klang')) {
  const s = await br.newPage(); await s.goto(`${H}musik.html`); await s.waitForSelector('#schau.bereit');
  const r = await s.evaluate((x) => window.musik.messe(x), process.argv[3] ? [process.argv[3]] : undefined); for (const x of r) { const [name, laut, spitze, vorn] = x; pruefe(`${name}: ${laut} dB, Spitze ${spitze}, Melodie ${vorn} dB`, laut.every((l) => l > -27 && l < -11) && laut[2] > laut[0] && spitze < 1.05 && vorn > -7 && vorn < 4); }
}
// Mit „eingang“: der ganze Weg durch die Oberfläche, mit zwei Testkonten auf einem eigenen Testserver (SERVER=http://localhost:8790), die danach gelöscht werden
if (process.argv[2] === 'eingang') {
  const S = process.env.SERVER; if (!S) throw new Error('SERVER fehlt');
  const nr = String(Date.now() % 100000), zufall = () => [...crypto.getRandomValues(new Uint8Array(32))].map((x) => x.toString(16).padStart(2, '0')).join('');
  const ruf = async (k, weg, d = {}) => (await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: 'http://localhost:5173', Authorization: `Bearer ${k?.zeichen ?? ''}` }, body: JSON.stringify(d) })).json();
  const neu = async (name) => { const geheim = zufall(), mail = zufall(), r = await ruf(null, 'neu', { name: `${name} ${nr}`, mail, geheim }); if (!r.zeichen) throw new Error(JSON.stringify(r)); return { zeichen: r.zeichen, mail, geheim }; };
  const chef = await neu('Chef'), max = await neu('Max');
  try {
    const c = await ruf(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 }); if (!c.clan) throw new Error(JSON.stringify(c));
    await ruf(chef, 'clan', { tat: 'lade', name: `Max ${nr}` }); await ruf(max, 'clan', { tat: 'ja', id: (await ruf(max, 'clan')).ladungen?.[0]?.id });
    const seite = async (k, o) => { const s = await (await br.newContext(o)).newPage(); s.on('pageerror', (e) => pruefe('Eingang: kein Absturz', false, e.message)); s.on('dialog', (d) => d.accept()); await s.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) })); await s.addInitScript(([n, w]) => localStorage.setItem(n, w), [SCHLUESSEL, JSON.stringify({ zeichen: k.zeichen, mail: k.mail })]); await s.goto(`${H}musik.html`); await s.waitForSelector('#schau.bereit'); return s; };
    const m = await seite(max, { viewport: { width: 390, height: 844 }, ...handy }), melde = (s, t) => s.waitForFunction((x) => document.querySelector('.melde').textContent.includes(x), t, { timeout: 8000 });
    await m.click('[data-tempo="1"]'); await m.fill('.unten input', 'Burgtanz'); await m.click('[data-tu=sichern]'); await melde(m, 'Fassung 1'); pruefe('Eingang: Entwurf gespeichert', true);
    const r = await m.locator('.spur').boundingBox(); await m.mouse.click(r.x + r.width * 0.4, r.y + 20);
    await m.click('[data-zeile=bass] .name'); await m.fill('.reden textarea', 'Hier soll der Bass auf eins'); await m.locator('.reden textarea').blur(); await m.click('[data-tu=wuenschen]');
    await m.waitForSelector('.spur .nadel[data-nadel]', { timeout: 8000 }); pruefe('Eingang: Stellenwunsch wird zur Nadel', true);
    await m.click('[data-tu=schicken]'); await melde(m, 'beim Chef');
    const s = await seite(chef, { viewport: { width: 1400, height: 860 } });
    await s.click('[data-tu=lieder]'); await s.waitForSelector('.eingang article article'); await s.screenshot({ path: 'pruefbilder/musik_eingang_pc.png' });
    pruefe('Eingang: Chef sieht beides', await s.locator('.eingang article').count() === 2);
    await s.locator('.eingang article.lied > .taten >> text=Anhören und ändern').click(); await s.waitForSelector('.eingang', { state: 'hidden' });
    pruefe('Eingang: Chef hört das Lied mit dem Tempo des Erstellers', await s.evaluate(() => window.musik.lied().name) === 'Burgtanz');
    await s.click('[data-tempo="1"]'); await s.click('[data-tu=sichern]'); await melde(s, 'Fassung 3');
    await s.click('[data-tu=lieder]'); await s.locator('.eingang article.lied > .taten >> text=Zurückgeben').click(); await s.fill('.grundfeld', 'Mehr Schlagzeug im Finale'); await s.locator('.eingang article.lied > .taten >> text=Zurückgeben').last().click(); await s.waitForSelector('.schild.zurueck');
    await m.click('[data-tu=lieder]'); await m.waitForSelector('.eingang .grund', { timeout: 15000 }); await m.screenshot({ path: 'pruefbilder/musik_eingang_hoch.png' }); pruefe('Eingang: Ersteller liest den Grund', (await m.textContent('.eingang .grund')).includes('Mehr Schlagzeug'));
    const alle = s.locator('.eingang .alle input'); await alle.click(); pruefe('Eingang: „Alle“ hakt an und ab', await s.locator('.eingang article.stelle input[type=checkbox]').isChecked()); await alle.click(); pruefe('Eingang: noch einmal „Alle“ hakt ab', await s.locator('.eingang .fuss button').count() === 0); await alle.click(); await s.screenshot({ path: 'pruefbilder/haken_musik_pc.png' }); await s.click('.eingang .fuss button'); await s.waitForSelector('.schild.claude'); await s.click('text=Doch nicht, zurückholen'); await s.waitForSelector('.schild.claude', { state: 'detached' }); pruefe('Eingang: An Claude und zurückgeholt', true);
  } finally { for (const k of [max, chef]) { const w = await ruf(k, 'weg', { geheim: k.geheim }); if (JSON.stringify(w) !== '{}') console.log('FEHLER Testkonto nicht gelöscht', w); } }
}
await br.close();
process.exit(fehler ? 1 : 0);
