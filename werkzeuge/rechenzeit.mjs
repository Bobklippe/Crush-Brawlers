// Welche Funktionen kosten im Kampf die meiste Rechenzeit auf dem Prozessor? Geht auch, wenn die Grafikkarte belegt ist.
// Aufruf: node werkzeuge/rechenzeit.mjs [adresse] [stufe] [arena] [bilder]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'mittel', arena = 'burgruine', bilder = '600'] = process.argv.slice(2);
const br = await starteBrowser(false), kon = await br.newContext({ viewport: { width: 851, height: 393 }, deviceScaleFactor: 2.6 }), s = await kon.newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify(q)), { fassung: 2, qualitaet: stufe, arena, figuren: ['sojina', 'onno'] });
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
await s.evaluate(() => { window.pruefung.starte('zwei'); window.pruefung.lauf(200, {}, false); }); await s.waitForTimeout(2500);
const c = await kon.newCDPSession(s); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 200 }); await c.send('Profiler.start');
const z = await s.evaluate((n) => { const p = window.pruefung, a = performance.now(); for (let i = 0; i < n; i++) p.lauf(1); const w = p.welt.zeichner; w.info.autoReset = false; w.info.reset(); p.lauf(1); return { ms: (performance.now() - a) / n, aufrufe: w.info.render.calls, dreiecke: w.info.render.triangles }; }, +bilder);
const { profile } = await c.send('Profiler.stop'), je = new Map(), dt = profile.timeDeltas, nr = new Map(profile.nodes.map((k) => [k.id, k]));
profile.samples.forEach((id, i) => { const f = nr.get(id).callFrame, n = `${f.functionName || '(namenlos)'} ${f.url.split('/').pop().split('?')[0]}:${f.lineNumber + 1}`; je.set(n, (je.get(n) ?? 0) + dt[i] / 1000); });
console.log(`${arena} ${stufe}: ${z.ms.toFixed(2)} ms je Bild, ${z.aufrufe} Zeichenaufrufe, ${z.dreiecke} Dreiecke`);
for (const [n, t] of [...je].sort((a, b) => b[1] - a[1]).slice(0, 16)) console.log((t / +bilder).toFixed(3).padStart(8), 'ms', n);
await br.close();
