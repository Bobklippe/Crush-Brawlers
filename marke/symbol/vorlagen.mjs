// Vorlagen fürs App-Symbol aus dem laufenden Spiel: freigestellte Crushes in Kampfposen und alle Arenen. Aufruf: node marke/symbol/vorlagen.mjs [adresse]
// Ergebnis in pruefbilder/symbol/, danach marke/symbol/entwuerfe.mjs
import { writeFileSync } from 'node:fs';
import { starteBrowser } from '../../werkzeuge/browser.mjs';
const H = process.argv[2] ?? 'http://localhost:5173/', nur = process.argv[3]?.split(',');
const SPRUNG = [[12, { tasten: 1 }], [4, {}]], SEITE = { x: 100, tasten: 2 };
const POSEN = { tilda: [['a', [], SEITE, 9], ['b', SPRUNG, { tasten: 2 }, 6], ['c', SPRUNG, SEITE, 8]], onno: [['a', [], SEITE, 15], ['b', SPRUNG, SEITE, 8], ['c', [], SEITE, 8]], sojina: [['a', [], SEITE, 8], ['b', [], SEITE, 14], ['c', SPRUNG, { tasten: 2 }, 6]],
  kai: [['a', [], SEITE, 8], ['b', [], SEITE, 14], ['c', SPRUNG, SEITE, 8]], adnaya: [['a', [], SEITE, 14], ['b', SPRUNG, SEITE, 14], ['c', [], { y: 100, tasten: 2 }, 14]] };
const br = await starteBrowser(true);
const seite = async (gr, figur, arena = 'dachgarten') => { const s = await (await br.newContext({ viewport: { width: gr, height: gr } })).newPage(); await s.addInitScript(([f, a]) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, f], fassung: 2, arena: a, qualitaet: 'hoch' })), [figur, arena]); await s.goto(`${H}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 60000 }); await s.evaluate(() => window.pruefung.welt.nachgeladen); await s.evaluate(HILFE); return s; };
// Das Spiel schaltet Teile je Bild wieder ein, deshalb fest abschalten
const HILFE = `window.weg = (o) => Object.defineProperty(o, 'visible', { get: () => false, set() {}, configurable: true });`;
const leer = (s) => s.evaluate(() => document.querySelectorAll('#spiel > :not(canvas)').forEach((q) => { q.style.display = 'none'; }));
for (const figur of Object.keys(POSEN)) if (!nur || nur.includes(figur)) await Promise.all(POSEN[figur].map(async ([name, vor, e, f]) => {
  const s = await seite(1200, figur), bilder = [];
  await s.evaluate(([vor, e, f]) => {
    const p = window.pruefung, w = p.welt; p.starte('zwei'); w.starte(2, [w.figuren[0].name, w.figuren[0].name], undefined, 'dachgarten', [0]);
    p.lauf(200); for (const [n, x] of vor) p.lauf(n, x); p.lauf(3, e); p.lauf(f - 3, { ...e, tasten: 0 });
  }, [vor, e, f]); await leer(s);
  // Durchsichtigkeit aus zwei Hintergründen, geteilt durch dieselben Bilder ohne Figur. So bleibt der Lichtschein draußen
  for (const [grund, da] of [[0x000000, 1], [0xa0a0a0, 1], [0x000000, 0], [0xa0a0a0, 0]]) {
    await s.evaluate(([grund, da]) => {
      const p = window.pruefung, w = p.welt, g = w.figuren[0];
      w.szene.children.forEach((c) => { if (c !== g.gruppe && !c.isLight) window.weg(c); }); if (da) g.gruppe.visible = true; else window.weg(g.gruppe); w.zeichner.setClearColor(grund, 1);
      g.gruppe.traverse((o) => { const m = [o.material].flat()[0]; if (m && (m.blending === 2 || (m.transparent && !m.depthWrite))) window.weg(o); });
      const m = g.mitte.clone(), d = g.name === 'adnaya' ? 4.2 : 8.2; w.fest = { auge: m.clone().add({ x: d * .22, y: .3, z: d }), ziel: m.clone().add({ x: g.name === 'adnaya' ? 0 : .3, y: .35, z: 0 }) };
      w.zeichne(0, p.zustand(), p.zustand(), 1, false, 0);
    }, [grund, da]);
    bilder.push((await s.screenshot({ type: 'png', timeout: 60000 })).toString('base64'));
  }
  const png = await s.evaluate(async (b) => {
    const [a, c, a0, c0] = await Promise.all(b.map(async (q) => { const im = new Image(); im.src = `data:image/png;base64,${q}`; await im.decode(); const k = document.createElement('canvas'); k.width = im.width; k.height = im.height; const x = k.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, k.width, k.height); }));
    const W0 = a.width, glatt = (p, q) => { const d = new Float32Array(W0 * W0), e = new Float32Array(W0 * W0); for (let i = 0; i < d.length; i++) d[i] = Math.abs(p.data[i * 4] - q.data[i * 4]) + Math.abs(p.data[i * 4 + 1] - q.data[i * 4 + 1]) + Math.abs(p.data[i * 4 + 2] - q.data[i * 4 + 2]); for (let y = 1; y < W0 - 1; y++) for (let x = 1; x < W0 - 1; x++) { let n = 0; for (const o of [-W0 - 1, -W0, -W0 + 1, -1, 0, 1, W0 - 1, W0, W0 + 1]) n += d[y * W0 + x + o]; e[y * W0 + x] = n / 9; } return e; }, mit = glatt(a, c), ohne = glatt(a0, c0);
    let l = 1e9, r = 0, o = 1e9, u = 0; const W = a.width;
    for (let i = 0; i < a.data.length; i += 4) {
      let t = 1 - mit[i / 4] / Math.max(1, ohne[i / 4]); t = Math.max(0, Math.min(1, (t - .35) / .4)); a.data[i + 3] = t * 255;
      if (t > .5) { const x = (i / 4) % W, y = (i / 4 / W) | 0; l = Math.min(l, x); r = Math.max(r, x); o = Math.min(o, y); u = Math.max(u, y); }
    }
    const k = document.createElement('canvas'); k.width = r - l + 9; k.height = u - o + 9; k.getContext('2d').putImageData(a, 4 - l, 4 - o); return [k.toDataURL('image/png').split(',')[1], l, r, o, u];
  }, bilder);
  writeFileSync(`pruefbilder/symbol/${figur}_${name}.png`, Buffer.from(png[0], 'base64')); console.log(figur, name, png.slice(1).join(' ')); await s.context().close();
}));
if (!nur || nur.includes('arenen')) for (const arena of ['dachgarten', 'leuchtturm', 'traummond', 'traeger', 'burgruine']) {
  const s = await seite(1100, 'tilda', arena);
  await s.evaluate((a) => { const p = window.pruefung, w = p.welt; p.starte('zwei'); w.starte(2, ['tilda', 'tilda'], undefined, a, [0]); p.lauf(30); w.figuren.forEach((f) => window.weg(f.gruppe)); w.fest = { auge: w.figuren[0].mitte.clone().set(a === 'leuchtturm' ? 5 : 0, a === 'burgruine' ? 7 : 4, 27), ziel: w.figuren[0].mitte.clone().set(0, a === 'burgruine' ? 5 : 3, 0) }; w.zeichne(0, p.zustand(), p.zustand(), 1, false, 0); }, arena); await leer(s);
  await s.screenshot({ path: `pruefbilder/symbol/arena_${arena}.jpg`, type: 'jpeg', quality: 92, timeout: 60000 }); console.log(arena); await s.context().close();
}
await br.close();
