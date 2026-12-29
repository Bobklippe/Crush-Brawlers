// Bilder der Arena Trägerschiff: ruhig, weit, Landung, Start, Sonne, Schräglage. Aufruf: node werkzeuge/traeger.mjs [adresse] [stufe] [breite] [hoehe]
import { readFileSync, writeFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';

// `packe`: Blender lässt die Punktfarben unkomprimiert, hier werden sie nachgepackt. Nach jedem Lauf von blender/traeger.py aufrufen.
if (process.argv[2] === 'packe') {
  const { MeshoptEncoder: E } = await import('meshoptimizer'), pfad = `public/modelle/${process.argv[3] ?? 'traeger'}.glb`, alt = readFileSync(pfad), n = alt.readUInt32LE(12);
  const g = JSON.parse(alt.toString('utf8', 20, 20 + n)), bin = alt.subarray(28 + n), farben = new Set(g.meshes.flatMap((m) => m.primitives.map((p) => g.accessors[p.attributes.COLOR_0].bufferView)));
  await E.ready;
  const stuecke = [];
  let ort = 0;
  g.bufferViews.forEach((v, i) => {
    let x = v.extensions?.EXT_meshopt_compression, d = bin.subarray((x ?? v).byteOffset ?? 0, ((x ?? v).byteOffset ?? 0) + (x ?? v).byteLength);
    if (!x && farben.has(i)) {
      const w = new Uint16Array(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength));
      w.forEach((q, k) => { const s = 2 ** Math.max(0, Math.floor(Math.log2(q || 1)) - 6); w[k] = k % 4 === 3 ? 65535 : Math.min(65535, Math.round(q / s) * s); });
      const roh = v.byteLength;
      d = Buffer.from(E.encodeGltfBuffer(new Uint8Array(w.buffer), roh / 8, 8, 'ATTRIBUTES'));
      x = { buffer: 0, byteOffset: 0, byteStride: 8, byteLength: d.length, count: roh / 8, mode: 'ATTRIBUTES' };
      v.extensions = { EXT_meshopt_compression: x };
      v.buffer = 1; v.byteOffset = Math.ceil(g.buffers[1].byteLength / 8) * 8; v.byteStride = 8;
      g.buffers[1].byteLength = v.byteOffset + roh;
    }
    (x ?? v).byteOffset = ort; (x ?? v).byteLength = d.length;
    const voll = Buffer.alloc(Math.ceil(d.length / 8) * 8);
    d.copy(voll); stuecke.push(voll); ort += voll.length;
  });
  g.buffers[0].byteLength = ort;
  let j = Buffer.from(JSON.stringify(g));
  j = Buffer.concat([j, Buffer.alloc((4 - (j.length % 4)) % 4, 32)]);
  const kopf = Buffer.alloc(20), mitte = Buffer.alloc(8);
  kopf.write('glTF'); kopf.writeUInt32LE(2, 4); kopf.writeUInt32LE(28 + j.length + ort, 8); kopf.writeUInt32LE(j.length, 12); kopf.write('JSON', 16);
  mitte.writeUInt32LE(ort, 0); mitte.write('BIN\0', 4);
  writeFileSync(pfad, Buffer.concat([kopf, j, mitte, ...stuecke]));
  console.log(pfad, Math.round(alt.length / 1024), '->', Math.round((28 + j.length + ort) / 1024), 'KB');
  process.exit();
}
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 900)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'traeger' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
const bild = (n) => s.screenshot({ path: `pruefbilder/traeger_${n}.png` });
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, false); });
const setze = (orte, n = 20, ein = {}) => s.evaluate(([o, n, ein]) => { const p = window.pruefung; o.forEach(([x, y], i) => Object.assign(p.zustand().kaempfer[i], { x, y, vx: 0, vy: 0, boden: -1, kante: -1, lage: 5, leben: 3, prozent: 0, gerissen: 0 })); p.lauf(n, ein, true); }, [orte, n, ein]);
/** Springt in einen Abschnitt aus `ABLAUF` in `src/regeln/traeger.ts`. */
const teil = (ablauf, ablaufRest, jaegerSeite = 1, ablaufRichtung = 1) => s.evaluate((q) => Object.assign(window.pruefung.zustand(), { windAn: 1 }, q), { ablauf, ablaufRest, jaegerSeite, ablaufRichtung, jaegerTraf: 0 });
await teil(0, 480); await setze([[-1500, 50], [1500, 50]], 40); await s.waitForTimeout(900); await bild('1ruhig');
await setze([[-9500, 50], [4900, 4600]], 40); await bild('2weit');
await teil(2, 88); await setze([[-1500, 50], [1500, 50]], 30); await bild('3landet');
await teil(7, 40); await setze([[-1500, 50], [2500, 2750]], 30); await bild('4startet');
await teil(5, 780, 1); await setze([[-1500, 50], [2500, 50]], 60); await bild('5sonne');
await teil(5, 520, 1); await setze([[-1000, 50], [8800, 50]], 60); await bild('6sonne');
await teil(17, 900, 1); await setze([[-3000, 50], [-1500, 2750]], 70, { x: -60, y: 0 }); await bild('7schraeg');
await br.close();
