// Prüft die zugeteilten Klänge (`src/klang/zuege.ts`) im laufenden Spiel mit echten Tasten: Kommt bei einer Bewegung Klang 1, bei schnellem Drücken Klang 2, mit der gewählten Lautstärke und Tonhöhe?
// Aufruf: node werkzeuge/zugklang.mjs [figur] (Seite auf 5173, anders mit SEITE)
import './knapp.mjs';
import { readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', f = process.argv[2] ?? 'tilda';
const block = readFileSync('src/klang/zuege.ts', 'utf8').match(new RegExp(`^  ${f}: \\{\\n([\\s\\S]*?)^  \\},`, 'm'))?.[1] ?? '', soll = {};
for (const z of block.matchAll(/'([\w-]+)': (\[.*\]),$/gm)) soll[z[1]] = JSON.parse(z[2]);
// Tasten je Bewegung: gehalten, dann gedrückt, in der Luft oder am Boden, wie oft
const ZUEGE = [['schlag-0', [], 'KeyJ', 0, 2], ['schlag-2', ['KeyD'], 'KeyJ', 0, 1], ['schlag-3', ['KeyW'], 'KeyJ', 0, 2], ['schlag-4', ['KeyS'], 'KeyJ', 0, 2], ['schlag-6', [], 'KeyJ', 1, 1], ['schlag-7', ['KeyD'], 'KeyJ', 1, 1], ['schlag-8', ['KeyA'], 'KeyJ', 1, 1], ['schlag-9', ['KeyW'], 'KeyJ', 1, 1], ['schlag-10', ['KeyS'], 'KeyJ', 1, 1], ['schlag-18', [], 'KeyK', 0, 2], ['schlag-19', ['KeyD'], 'KeyK', 0, 1], ['schlag-20', ['KeyW'], 'KeyK', 0, 1], ['schlag-23', ['KeyS'], 'KeyK', 1, 1]];
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); let fehler = 0;
s.on('pageerror', (e) => { fehler++; console.log('FEHLER', e.message); });
// Die Datei mit den zugeteilten Klängen erkennt man an ihrer Länge
const lang = Math.max(...[...block.matchAll(/\[(\d+\.\d+), (\d+\.\d+)/g)].map((m) => +m[1] + +m[2])) + 0.18;
await s.addInitScript(([f, lang]) => {
  localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'onno'] })); window.__l = [];
  const st = AudioBufferSourceNode.prototype.start, vb = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (z, ...r) { if (this instanceof AudioBufferSourceNode && z instanceof GainNode) this.__g = z; return vb.call(this, z, ...r); };
  AudioBufferSourceNode.prototype.start = function (...a) { if (a.length === 3 && Math.abs((this.buffer?.duration ?? 0) - lang) < 0.15) window.__l.push([a[1] - 0.1, a[2], this.__g?.gain.value, this.playbackRate.value]); return st.apply(this, a); };
}, [f, lang]);
await s.goto(`${H}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
await s.mouse.click(900, 200); await s.waitForTimeout(4000);
await s.evaluate((x) => window.gruppe(2, x === 'tilda' ? undefined : x), f); await s.waitForFunction(() => window.runde().phase === 1, null, { timeout: 20000 });
const y = await s.evaluate(() => window.figur(0).y);
for (const [id, halten, taste, luft, mal] of ZUEGE) {
  if (!soll[id]) continue;
  await s.waitForTimeout(1700);
  await s.evaluate(([h, luft]) => { window.stelle(1, { x: 7000, y: h, vx: 0, lage: 0, boden: 0, prozent: 0 }); window.stelle(0, { x: -3000, y: luft ? h + 5000 : h, vx: 0, vy: 0, blick: 1, lage: luft ? 5 : 0, boden: luft ? -1 : 0, partner: -1, hilflos: 0, prozent: 0 }); window.__l = []; }, [y, luft]);
  await s.waitForTimeout(60);
  for (const t of halten) await s.keyboard.down(t);
  for (let i = 0; i < mal; i++) { await s.keyboard.down(taste); await s.waitForTimeout(50); await s.keyboard.up(taste); await s.waitForTimeout(i < mal - 1 ? (taste === 'KeyK' ? 750 : id === 'schlag-0' ? 130 : 500) : 300); }
  for (const t of halten) await s.keyboard.up(t);
  const l = await s.evaluate(() => window.__l), gut = (x, k) => x && Math.abs(x[0] - k[0]) < 0.06 && Math.abs(x[1] - k[1]) < 0.001 && Math.abs(x[2] - k[2]) < 0.01 && Math.abs(x[3] / k[3] - 1) < 0.031;
  const ok = l.length >= mal && l.slice(0, mal).every((x, i) => gut(x, soll[id][i % 2]));
  if (!ok) fehler++;
  console.log(ok ? 'ok    ' : 'FEHLER', f, id, `${l.length} mal`, ok ? '' : JSON.stringify({ l, soll: soll[id] }));
}
// Würfe: packen, dann Richtung. „Wie bisher“ (null) lässt den üblichen Klang stehen
for (const [id, taste] of [['wurf-14', 'KeyD'], ['wurf-15', 'KeyA'], ['wurf-16', 'KeyW'], ['wurf-17', 'KeyS']]) {
  if (!soll[id]) continue;
  await s.waitForTimeout(2500);
  for (let n = 0; n < 6; n++) {
    await s.evaluate((h) => { for (const [i, x, b] of [[0, -350, 1], [1, 350, -1]]) window.stelle(i, { x, y: h, vx: 0, vy: 0, blick: b, lage: 0, boden: 0, partner: -1, griffSperre: 0, prozent: 0, schutz: 0, hilflos: 0 }); window.__l = []; }, y);
    await s.keyboard.down('KeyL'); await s.keyboard.down('KeyJ'); await s.waitForTimeout(90); await s.keyboard.up('KeyJ'); await s.keyboard.up('KeyL');
    if (await s.waitForFunction(() => window.figur(1).partner === 0, null, { timeout: 500 }).then(() => true, () => false)) break;
    await s.waitForTimeout(900);
  }
  await s.waitForTimeout(150); await s.evaluate(() => { window.__l = []; }); await s.keyboard.down(taste); await s.waitForTimeout(150); await s.keyboard.up(taste); await s.waitForTimeout(900);
  const l = await s.evaluate(() => window.__l), k = soll[id][0], ok = k ? l.some((x) => Math.abs(x[0] - k[0]) < 0.06 && Math.abs(x[1] - k[1]) < 0.001) : !l.length;
  if (!ok) fehler++;
  console.log(ok ? 'ok    ' : 'FEHLER', f, id, ok ? '' : JSON.stringify({ l, soll: soll[id] }));
}
await br.close(); process.exit(fehler ? 1 : 0);
