// Merkt sich, welcher Punkt der Spielfiguren zu Haut, Haar, Bart, Hut oder Schmuck gehört, damit der gewählte Kopf aus dem Gesichtseditor auch im Spiel passt.
// Nach jedem neuen Export einer Figur aufrufen: node werkzeuge/kopfschicht.mjs  ->  src/bild/kopfschicht.json
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { rolldown } from 'rolldown';
globalThis.self ??= globalThis;
const EIN = 'virtual:ein', buendel = await rolldown({ input: EIN, external: /^three/, logLevel: 'silent', plugins: [{ name: 'ein', resolveId: (i) => (i === EIN ? i : undefined), load: (i) => (i === EIN ? `export { SAMMLUNGEN } from '${process.cwd().replaceAll('\\', '/')}/src/diashow/sammlung.ts'; export { stand, zeigt } from '${process.cwd().replaceAll('\\', '/')}/src/diashow/anprobe.ts'; export { KENNUNG } from '${process.cwd().replaceAll('\\', '/')}/src/bild/gesichtsnetz.ts';` : undefined) }] });
await buendel.write({ file: 'werkzeuge/balance/tmp_kopfschicht.mjs', codeSplitting: false });
const { SAMMLUNGEN, stand, zeigt, KENNUNG } = await import('./balance/tmp_kopfschicht.mjs'); rmSync('werkzeuge/balance/tmp_kopfschicht.mjs');
const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js'), { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js'), { Matrix4, Vector3 } = await import('three');
const lade = (pfad) => new Promise((ja, nein) => { const b = readFileSync(`public/${pfad}`); new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), '', (g) => ja(g.scene), nein); });
const netze = (w) => { const l = []; w.updateMatrixWorld(true); w.traverse((o) => { if (o.isSkinnedMesh) l.push(o); }); return l; };
const punkte = (n) => { const m = new Matrix4().multiplyMatrices(n.skeleton.bones[0].matrixWorld, n.skeleton.boneInverses[0]), P = n.geometry.getAttribute('position'), v3 = new Vector3(), a = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) v3.fromBufferAttribute(P, i).applyMatrix4(m).toArray(a, i * 3); return a; };
const aus = {};
for (const s of SAMMLUNGEN) {
  const spiel = netze(await lade(`modelle/${s.figur}.glb`)), w = stand(s), teile = netze(await lade(s.modell)).filter((n) => zeigt(s.figur, w, s.teile.map((t) => t.netz), n.name));
  // Raster aus kleinen Würfeln, sonst dauert die Suche nach dem nächsten Punkt ewig
  const G = 0.02, raster = new Map(), k = (x, y, z) => `${Math.floor(x / G)} ${Math.floor(y / G)} ${Math.floor(z / G)}`;
  let extra = 5;
  for (const t of teile) { let c = KENNUNG(s.figur, t.name); if (c >= 6) c = ++extra; const p = punkte(t); for (let i = 0; i < p.length; i += 3) { const q = k(p[i], p[i + 1], p[i + 2]); (raster.get(q) ?? raster.set(q, []).get(q)).push([p[i], p[i + 1], p[i + 2], c]); } }
  aus[s.figur] = spiel.map((n) => {
    const p = punkte(n), N = p.length / 3, art = new Uint8Array(N), lauf = [], zahl = {}, e = Int32Array.from({ length: N }, (_, i) => i), I = n.geometry.index;
    const wurzel = (i) => { while (e[i] !== i) i = e[i] = e[e[i]]; return i; };
    for (let i = 0; i < I.count; i += 3) { e[wurzel(I.getX(i))] = wurzel(I.getX(i + 1)); e[wurzel(I.getX(i + 1))] = wurzel(I.getX(i + 2)); }
    let ohne = 0;
    for (let i = 0; i < N; i++) {
      let nah = G * 2, c = 255;
      for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) for (let dz = -2; dz <= 2; dz++) for (const q of raster.get(k(p[i * 3] + dx * G, p[i * 3 + 1] + dy * G, p[i * 3 + 2] + dz * G)) ?? []) { const d = Math.hypot(q[0] - p[i * 3], q[1] - p[i * 3 + 1], q[2] - p[i * 3 + 2]); if (d < nah) { nah = d; c = q[3]; } }
      if (c === 255) ohne++; art[i] = c;
    }
    // Ein zusammenhängendes Stück gehört immer ganz zu einem Teil, die Mehrheit entscheidet
    const stimmen = new Map();
    for (let i = 0; i < N; i++) if (art[i] !== 255) { const w = wurzel(i), m = stimmen.get(w) ?? stimmen.set(w, new Map()).get(w); m.set(art[i], (m.get(art[i]) ?? 0) + 1); }
    for (let i = 0; i < N; i++) { const m = stimmen.get(wurzel(i)), c = m ? [...m].sort((x, y) => y[1] - x[1])[0][0] : 0; zahl[c] = (zahl[c] ?? 0) + 1; if (lauf.length && lauf.at(-2) === c) lauf[lauf.length - 1]++; else lauf.push(c, 1); }
    console.log(s.figur, n.name, p.length / 3, 'Punkte, ohne Partner', ohne, JSON.stringify(zahl), 'Läufe', lauf.length / 2, teile.map((t) => t.name).join(' '));
    return { netz: n.name, punkte: N, lauf };
  });
}
writeFileSync('src/bild/kopfschicht.json', JSON.stringify(aus));
process.exit();
