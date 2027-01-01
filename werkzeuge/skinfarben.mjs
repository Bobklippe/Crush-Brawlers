// Jede Figur mit einem Skin in allen acht Farben auf einem Bogen, dazu die Rechenzeit je Bild. Aufruf: node werkzeuge/skinfarben.mjs [adresse] [figur=code …]  ->  pruefbilder/skinfarben.png
import { starteBrowser } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:5173/', wahl = process.argv.slice(3).map((x) => x.split('='));
const liste = wahl.length ? wahl : [['tilda', 'Kopfschmuck_I.Oberteil_J.Farbe_idee1'], ['onno', 'Kopfschmuck_I.Oberteil_J.Farbe_idee1'], ['adnaya', 'Kopfschmuck_I.Oberteil_J.Farbe_idee1'], ['kai', 'Kopf_I.Ruecken_I.Farbe_idee1'], ['sojina', 'Krone_I.Haare_J.Farbe_idee1']];
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1320, height: 1080 } })).newPage();
s.on('pageerror', (e) => { console.log('FEHLER', e.message); process.exitCode = 1; });
await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung, null, { timeout: 90000 });
const aus = await s.evaluate(async (liste) => {
  const w = pruefung.welt, zeilen = [], dauer = []; await w.nachgeladen;
  for (const [f, code] of liste) { const z = []; await w.foto(f, 0, code, 'kopf'); for (let n = 0; n < 8; n++) { const a = performance.now(); z.push(await w.foto(f, n, code, 'ganz')); dauer.push(Math.round(performance.now() - a)); } zeilen.push(z); }
  document.body.innerHTML = `<div style="position:fixed;inset:0;overflow:auto;background:#222;display:grid;grid-template-columns:repeat(8,1fr);gap:4px">${zeilen.flat().map((u) => `<img src="${u}" style="width:160px">`).join('')}</div>`;
  await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); return { dauer, leer: zeilen.flat().filter((u) => !u).length };
}, liste);
await s.screenshot({ path: 'pruefbilder/skinfarben.png' }); await br.close();
aus.dauer.sort((a, b) => a - b); console.log(`je Bild ${aus.dauer[20] ?? aus.dauer[0]} ms, höchstens ${aus.dauer.at(-1)} ms, leer: ${aus.leer}`);
