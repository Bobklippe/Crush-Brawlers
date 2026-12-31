// Findet Flächen, die im gepackten Modell genau aufeinanderliegen und deshalb im Spiel flackern (z. B. gelbe Streifen auf schwarzem Grund).
// Beim Packen werden Orte auf etwa 4 mm gerundet: Aufgemaltes muss mindestens 10 mm über seinem Untergrund liegen.
// Aufruf: node werkzeuge/deckungsgleich.mjs [traeger,leuchtturm,…]   Nur Flächen mit deutlich anderer Farbe zählen, Größe in Quadratzentimetern
import { readFileSync } from 'node:fs';
import { Mesh } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const namen = (process.argv[2] ?? 'arena,stadt,leuchtturm,traummond,traeger,burgruine,etagen').split(','), RASTER = 0.6;
/** Gemeinsame Fläche zweier Dreiecke in der Ebene, durch Abschneiden an den Kanten des zweiten. */
const gemeinsam = (p, q) => {
  const f = (a) => a.reduce((s, [x, y], i) => { const [u, v] = a[(i + 1) % a.length]; return s + x * v - u * y; }, 0) / 2;
  const k = f(q) < 0 ? [...q].reverse() : q; let r = p;
  for (let i = 0; i < 3 && r.length > 2; i++) {
    const [ax, ay] = k[i], [bx, by] = k[(i + 1) % 3], s = ([x, y]) => (bx - ax) * (y - ay) - (by - ay) * (x - ax), neu = [];
    r.forEach((a, j) => { const b = r[(j + 1) % r.length], sa = s(a), sb = s(b); if (sa >= 0) neu.push(a); if (sa * sb < 0) { const t = sa / (sa - sb); neu.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } });
    r = neu;
  }
  return r.length > 2 ? Math.abs(f(r)) : 0;
};
let schlimm = 0;
for (const n of namen) {
  const b = readFileSync(`public/modelle/${n}.glb`), g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '');
  g.scene.traverse((o) => {
    if (!(o instanceof Mesh) || !o.geometry.index) return;
    const P = o.geometry.attributes.position, C = o.geometry.attributes.color, I = o.geometry.index, ebenen = new Map();
    for (let i = 0; i < I.count; i += 3) {
      const v = [0, 1, 2].map((k) => I.getX(i + k)), p = v.map((k) => [P.getX(k), P.getY(k), P.getZ(k)]), [a, c, d] = p, u = c.map((x, k) => x - a[k]), w = d.map((x, k) => x - a[k]);
      const N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...N); if (l < 2e-4) continue;
      const m = N.map((x) => x / l), ab = m[0] * a[0] + m[1] * a[1] + m[2] * a[2], s = `${m.map((x) => Math.round(x * 100) + 0)} ${Math.round(ab / 0.0015)}`;
      const h = m.map(Math.abs), weg = h.indexOf(Math.max(...h)), farbe = C ? [0, 1, 2].map((k) => Math.sqrt(Math.max(0, C.getComponent(v[0], k)))) : [0, 0, 0];
      const t = { q: p.map((x) => x.filter((_, k) => k !== weg)), farbe, mitte: a.map((x, k) => (x + c[k] + d[k]) / 3), teil: h[weg], normal: m };
      if (!ebenen.has(s)) ebenen.set(s, []); ebenen.get(s).push(t);
    }
    const funde = [];
    for (const l of ebenen.values()) {
      if (l.length < 2) continue;
      const zellen = new Map(), schon = new Set();
      l.forEach((t, i) => { const xs = t.q.map((x) => x[0]), ys = t.q.map((x) => x[1]); for (let x = Math.floor(Math.min(...xs) / RASTER); x <= Math.max(...xs) / RASTER; x++) for (let y = Math.floor(Math.min(...ys) / RASTER); y <= Math.max(...ys) / RASTER; y++) { const s = `${x} ${y}`; if (!zellen.has(s)) zellen.set(s, []); zellen.get(s).push(i); } });
      for (const z of zellen.values()) for (let i = 0; i < z.length; i++) for (let j = i + 1; j < z.length; j++) {
        const a = l[z[i]], c = l[z[j]], s = z[i] * 1e6 + z[j]; if (Math.hypot(...a.farbe.map((x, k) => x - c.farbe[k])) < 0.15 || schon.has(s)) continue; schon.add(s);
        const f = gemeinsam(a.q, c.q) / a.teil * 1e4; if (f > 1) funde.push([f, (a.q.flat().length && a.mitte.map((x, k) => (Math.abs(a.farbe[0] + a.farbe[1]) > Math.abs(c.farbe[0] + c.farbe[1]) ? a : c).mitte[k])), a.normal]);
      }
    }
    if (!funde.length) return;
    // Nach Orten zusammenfassen
    const orte = new Map(); for (const [f, m, k] of funde) { const s = `${m.map((x) => Math.round(x)).join(',')} ${['x', 'y', 'z'][k.map(Math.abs).indexOf(Math.max(...k.map(Math.abs)))]}${Math.max(...k) > -Math.min(...k) ? '+' : '-'}`; orte.set(s, (orte.get(s) ?? 0) + f); }
    const ges = Math.round(funde.reduce((s, x) => s + x[0], 0)); schlimm += ges;
    console.log(n, o.name, ges, 'cm²', funde.length, 'Paare |', [...orte].sort((a, b) => b[1] - a[1]).slice(0, 9).map(([s, f]) => `${s}: ${Math.round(f)}`).join(' | '));
  });
}
console.log('gesamt', schlimm, 'cm²');
