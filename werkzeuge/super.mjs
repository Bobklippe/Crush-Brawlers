import './knapp.mjs';
// Prüft im Browser: Vorspannfilm, Supertaste E, Stern am Handy, Anleitung. Aufruf: node werkzeuge/super.mjs [adresse]
process.env.TON_GESPERRT = '1';      // wie bei echten Spielern: Ton erst nach einer Berührung
const { starteBrowser } = await import('./browser.mjs');
const adresse = process.argv[2] ?? 'http://localhost:5173/', br = await starteBrowser(true);
let schlecht = 0;
const pruefe = (n, ok, mehr = '') => { console.log(ok ? 'ok  ' : 'FEHLT', n, mehr); if (!ok) schlecht++; };
const neu = async (o, gespeichert = {}) => {
  const s = await (await br.newContext(o)).newPage();
  s.on('pageerror', (e) => pruefe('keine Fehler', false, e.message)); s.on('console', (m) => { if (m.type() === 'error') pruefe('keine Fehler', false, m.text().slice(0, 300)); });
  await s.addInitScript((g) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: 'niedrig', wind: false, ...g })); }, gespeichert);
  return s;
};
// Vorspann
let s = await neu({ viewport: { width: 1280, height: 720 } }, { qualitaet: 'mittel' });
await s.goto(`${adresse}?vorspann`);
const bitte = (x) => x.waitForSelector('#vorspann p', { timeout: 15000 });
await bitte(s); await s.waitForTimeout(1500); await s.screenshot({ path: 'pruefbilder/vorspann_bitte.png' });
await s.keyboard.press('Space');
const film = () => s.evaluate(() => { const v = document.querySelector('#vorspann video'); return v && { zeit: v.currentTime, laeuft: !v.paused, stumm: v.muted, breit: v.videoWidth, fehler: v.error?.message }; });
await s.waitForFunction(() => (document.querySelector('#vorspann video')?.currentTime ?? 0) > 1, null, { timeout: 15000 }).catch(() => undefined);
const f = await film(); pruefe('Vorspann läuft mit Ton', !!f?.laeuft && f.breit === 848 && !f.stumm, JSON.stringify(f));
await s.waitForFunction(() => (document.querySelector('#vorspann video')?.currentTime ?? 9) > 3.6, null, { timeout: 15000 }).catch(() => undefined);
await s.screenshot({ path: 'pruefbilder/vorspann.png' });
const da = await s.waitForSelector('.titel.bereit', { timeout: 40000 }).then(() => true, () => false);
pruefe('danach kommt das Menü', da && !(await film()));
await s.close();
// Antippen überspringt
s = await neu({ viewport: { width: 1280, height: 720 } });
await s.goto(`${adresse}?vorspann`); await bitte(s); await s.mouse.click(600, 300); await s.waitForFunction(() => (document.querySelector('#vorspann video')?.currentTime ?? 0) > 0.5, null, { timeout: 15000 });
await s.mouse.click(600, 300); await s.waitForTimeout(2300);
pruefe('Antippen überspringt den Film', !(await film()));
await s.close();
// Handy: Antippen startet mit Ton
s = await neu({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await s.goto(`${adresse}?vorspann`); await bitte(s); await s.waitForTimeout(1500); await s.screenshot({ path: 'pruefbilder/vorspann_handy.png' });
await s.touchscreen.tap(400, 200); await s.waitForTimeout(1500);
const h = await film(); pruefe('Am Handy läuft er nach dem Antippen mit Ton', !!h?.laeuft && !h.stumm && h.zeit > 0.5, JSON.stringify(h));
await s.close();
// Tastatur und Handy
const kampf = async (s) => {
  await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  await s.evaluate(() => { [...document.querySelectorAll('.titel button')].find((b) => /Practice|üben|Training|train/i.test(b.textContent))?.click(); }); await s.waitForTimeout(500);
  await s.evaluate(() => { [...document.querySelectorAll('button')].find((b) => /Fight!|Kampf!/i.test(b.textContent))?.click(); }); await s.waitForTimeout(1200);
};
s = await neu({ viewport: { width: 1280, height: 720 } });
await kampf(s);
pruefe('beim Üben ist die Leiste voll', (await s.evaluate(() => window.figur(0).super)) === 1000);
await s.keyboard.down('KeyE'); await s.waitForTimeout(150); await s.keyboard.up('KeyE');
const k = await s.evaluate(() => window.figur(0)); pruefe('E löst den Superangriff aus', k.angriff === 22, `Angriff ${k.angriff}`);
await s.waitForTimeout(1500); await s.screenshot({ path: 'pruefbilder/super_pc.png' });
await s.waitForTimeout(2500);
await s.keyboard.down('KeyL'); await s.waitForTimeout(120); await s.keyboard.down('KeyK'); await s.waitForTimeout(150);
pruefe('L und K lösen ihn auch aus', (await s.evaluate(() => window.figur(0).angriff)) === 22);
await s.keyboard.up('KeyK'); await s.keyboard.up('KeyL'); await s.close();
s = await neu({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
await kampf(s); await s.touchscreen.tap(200, 200); await s.waitForTimeout(1800);
const stern = await s.evaluate(() => { const e = document.querySelector('.superknopf'), r = e.getBoundingClientRect(); return { an: e.classList.contains('an'), x: r.x + r.width / 2, y: r.y + r.height / 2, b: r.width }; });
pruefe('Stern leuchtet am Handy', stern.an, JSON.stringify(stern));
await s.screenshot({ path: 'pruefbilder/super_handy.png' });
await s.touchscreen.tap(stern.x, stern.y); await s.waitForTimeout(150);
pruefe('Stern löst den Superangriff aus', (await s.evaluate(() => window.figur(0).angriff)) === 22);
await s.waitForTimeout(700); await s.screenshot({ path: 'pruefbilder/super_handy2.png' });
await br.close(); process.exit(schlecht ? 1 : 0);
