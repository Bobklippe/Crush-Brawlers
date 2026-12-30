// Zwei Geräte im Raum, eines mit eigenem Skin: Das andere muss ihn sehen. Aufruf: node werkzeuge/skinonline.mjs [adresse] (Server wie bei online.mjs)
import { starteBrowser } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:5173/', br = await starteBrowser(true), CODE = 'Kopfschmuck_I.Oberteil_J.Ruecken_K.Farbe_idee1';
async function auf(url, figur, skin) {
  const s = await (await br.newContext({ viewport: { width: 1100, height: 620 } })).newPage(); s.on('pageerror', (e) => { console.log('FEHLER', e.message); process.exitCode = 1; });
  await s.addInitScript(([f, k]) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, skin: k ? { [f]: { id: 'x', code: k } } : {} })); }, [figur, skin]);
  await s.goto(url); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); return s;
}
const a = await auf(`${H}?beobachten`, 'tilda', ''); await a.click('.titel .online'); await a.waitForSelector('.plaetze8');
const b = await auf(await a.evaluate(() => location.href), 'onno', CODE);
await a.waitForFunction(() => window.netz().lobby?.leute.length === 2); await a.click('.raum .kampflos'); await b.waitForSelector('.regeln');
const start = a.waitForFunction(() => window.netz().laeuft, null, { timeout: 30000 });
await b.click('.raum .kampflos'); await a.waitForSelector('.raum .kampflos:not(:disabled)'); await a.click('.raum .kampflos'); await start; await a.waitForTimeout(7000);
for (const [s, n] of [[a, 'a'], [b, 'b']]) await s.screenshot({ path: `pruefbilder/skinonline_${n}.png` });
await br.close(); console.log('pruefbilder/skinonline_a.png zeigt das Gerät ohne Skin');
