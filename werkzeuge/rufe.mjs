// Prüft die Rufe beim Gepacktwerden im laufenden Spiel: Jeder Crush wird dreimal gepackt und gehalten, Schreck und lustiger Laut müssen kommen, je Figur die eigenen. Danach verliert jeder dreimal ein Leben: jedes Mal ein eigener Schrei, keine Belohnungsmelodie. Aufruf: node werkzeuge/rufe.mjs [adresse]
import './knapp.mjs';
import { readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const [adresse = process.env.SEITE ?? 'http://localhost:5173/'] = process.argv.slice(2), lies = (d) => readFileSync(`src/klang/${d}.ts`, 'utf8'), orte = [];
for (const z of lies('rufe').matchAll(/^ {2}(\w+): \{ schreck: (\[\[.*?\]\]), lustig: (\[\[.*?\]\]), verlust: (\[\[.*?\]\]) \}/gm)) for (const [a, l] of [['schreck', z[2]], ['lustig', z[3]], ['verlust', z[4]]]) for (const [ab, d] of JSON.parse(l)) orte.push([z[1], a, ab, d]);
for (const z of lies('stimmen').matchAll(/^ {2}(luftsprung|sprung|stief|schild|raus): (\[\[.*?\]\])/gm)) for (const [ab, d] of JSON.parse(z[2])) orte.push(['adnaya', z[1] === 'raus' ? 'verlust' : z[1].endsWith('sprung') ? 'schreck' : 'lustig', ab, d]);
const br = await starteBrowser(true); let fehler = 0;
for (const f of ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
  const s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  s.on('pageerror', (e) => { fehler++; console.log('FEHLER', e.message); });
  await s.addInitScript(([orte, f]) => {
    localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['onno', f] }));
    window.__l = []; window.__melodie = 0;
    const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) {
      const o = orte.find((q) => Math.abs(a[2] - q[3]) < 1e-6 && Math.abs(a[1] - 0.1 - q[2]) < 0.2);
      if (this.buffer?.duration > 2.2 && this.buffer.duration < 8 && !this.loop) window.__melodie++;
      if (o) window.__l.push([o[0], o[1], o[2], +(performance.now() / 1000).toFixed(2)]);
      return st.apply(this, a);
    };
  }, [orte, f]);
  await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  await s.mouse.click(900, 200); await s.waitForFunction(() => window.ton().packrufe, null, { timeout: 30000 });
  await s.evaluate((x) => window.gruppe(2, x), f); await s.waitForFunction(() => window.runde().phase === 1, null, { timeout: 20000 });
  const y = await s.evaluate(() => window.figur(0).y); let gepackt = 0;
  for (let i = 0; i < 12 && gepackt < 3; i++) {
    await s.evaluate((h) => { window.stelle(0, { x: -350, y: h, vx: 0, blick: 1, lage: 0, boden: 0, partner: -1, griffSperre: 0, prozent: 0, schutz: 0 }); window.stelle(1, { x: 350, y: h, vx: 0, blick: -1, lage: 0, boden: 0, partner: -1, griffSperre: 0, prozent: 90, schutz: 0 }); }, y);
    await s.keyboard.down('KeyL'); await s.keyboard.down('KeyJ'); await s.waitForTimeout(90); await s.keyboard.up('KeyJ'); await s.keyboard.up('KeyL');
    if (await s.waitForFunction(() => window.figur(1).partner === 0, null, { timeout: 500 }).then(() => true, () => false)) gepackt++;
    await s.waitForTimeout(2300);
  }
  for (let i = 0; i < 3; i++) { await s.evaluate(() => window.stelle(1, { x: 90000, y: 3000, vx: 0, lage: 5, boden: -1, partner: -1, leben: 4, schutz: 0 })); await s.waitForTimeout(3600); }
  const melodie = await s.evaluate(() => window.__melodie);
  const l = await s.evaluate(() => window.__l), z = (a) => l.filter((x) => x[0] === f && x[1] === a), ok = gepackt === 3 && z('schreck').length >= 3 && z('lustig').length >= 2 && new Set(z('schreck').map((x) => x[2])).size > 1 && z('verlust').length === 3 && new Set(z('verlust').map((x) => x[2])).size === (f === 'adnaya' ? 1 : 3) && !melodie;
  if (!ok) fehler++;
  console.log(ok ? 'ok    ' : 'FEHLER', f, `gepackt ${gepackt}, Schreck ${z('schreck').length}, lustig ${z('lustig').length}, Leben verloren ${z('verlust').length} Schreie, Melodie ${melodie}, Abstand ${(z('lustig')[0]?.[3] - z('schreck')[0]?.[3]).toFixed(2)} s`, ok ? '' : JSON.stringify(l));
  await s.close();
}
await br.close(); process.exit(fehler ? 1 : 0);
