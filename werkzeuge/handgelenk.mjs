// Handgelenke aller Figuren in allen Bewegungen nachmessen, direkt an den fertigen Modellen. Aufruf: node werkzeuge/handgelenk.mjs [figur …] [alles]
// beuge: Hand zur Handfläche (+) oder zum Handrücken (-). kippe: zum Daumen (+) oder zum kleinen Finger (-). dreh: Verdrehung zwischen Unterarm und Hand.
// waffe: Winkel zwischen Unterarm und Klinge oder Stiel, 0 = verlängert den Arm, 90 = quer wie ein Hammer. Der Mensch schafft beuge ±60, kippe +25/-40, waffe etwa 10 bis 115.
import { readFileSync } from 'node:fs';
import { AnimationMixer, Quaternion, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
globalThis.self ??= globalThis; globalThis.ProgressEvent ??= class { constructor(t) { this.type = t; } };
const arg = process.argv.slice(2), alles = arg.includes('alles'), wer = arg.filter((a) => a !== 'alles');
export const GRENZE = { beuge: [-45, 45], kippe: [-42, 28], dreh: [-50, 50], waffe: [8, 118] };
// Waffe: Knochen, Hand und Richtung der Klinge in Ruhehaltung
const WAFFE = { tilda: ['hammer', 'R', null], onno: ['hammer', 'R', null], kai: ['griff', 'L', [0, 0, 1]], sojina: ['griff', 'R', [0, 0, 1]] };
const G = 180 / Math.PI; let schlecht = 0;
for (const f of wer.length ? wer : ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
  const b = readFileSync(`public/modelle/${f}.glb`), g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), '');
  const k = new Map(); g.scene.traverse((o) => k.set(o.name, o)); g.scene.updateMatrixWorld(true);
  const n = (x) => k.get(x) ?? k.get(x.replace('.', '')), q = (o) => o.getWorldQuaternion(new Quaternion()), p = (o) => o.getWorldPosition(new Vector3());
  const ruhe = new Map([...k.values()].map((o) => [o, q(o)])), w = WAFFE[f], arme = ['L', 'R'].map((s) => { const h = n(`hand.${s}`), u = n(`unterarm.${s}`); return { s, h, u, achse: p(h).sub(p(u)).normalize() }; });
  const stiel = w && !w[2] ? new Vector3(0, 1, 0) : null, m = new AnimationMixer(g.scene);
  for (const c of g.animations) {
    const a = m.clipAction(c); a.reset().play(); const aus = {};
    for (let i = 0, N = Math.round(c.duration * 30); i <= N; i++) {
      m.setTime(Math.min(i / 30, c.duration - 1e-4)); g.scene.updateMatrixWorld(true);
      for (const { s, h, u, achse } of arme) {
        const U = q(u).multiply(ruhe.get(u).clone().invert()), H = q(h).multiply(ruhe.get(h).clone().invert()), D = U.clone().invert().multiply(H), r = achse.clone().applyQuaternion(D), innen = s === 'R' ? 1 : -1;
        const kippen = new Quaternion().setFromUnitVectors(achse, r), t = kippen.clone().invert().multiply(D); let dreh = 2 * Math.atan2(new Vector3(t.x, t.y, t.z).dot(achse), t.w) * G; if (dreh > 180) dreh -= 360; if (dreh < -180) dreh += 360;
        // Handfläche und Daumen drehen sich mit dem Unterarm mit
        const werte = { beuge: Math.asin(Math.max(-1, Math.min(1, r.x * innen - achse.x * innen))) * G, kippe: Math.asin(Math.max(-1, Math.min(1, r.z - achse.z))) * G, dreh };
        const W = w && n(w[0]);
        if (w && w[1] === s && (f === 'kai' || f === 'sojina' ? W.scale.x > 0.5 && W.position.distanceTo(W.userData.ort ??= W.position.clone()) < 0.2 : p(W).distanceTo(p(h)) < 0.25)) {
          const R = w[2] ? new Vector3(...w[2]).applyQuaternion(q(W).multiply(ruhe.get(W).clone().invert())) : stiel.clone().applyQuaternion(q(W));
          werte.waffe = R.angleTo(achse.clone().applyQuaternion(U)) * G;
        }
        for (const [x, y] of Object.entries(werte)) { const z = aus[`${x}.${s}`] ??= { von: 999, bis: -999 }; if (y < z.von) { z.von = y; z.vb = i; } if (y > z.bis) { z.bis = y; z.bb = i; } }
      }
    }
    a.stop();
    const zu = Object.entries(aus).filter(([x, z]) => { const [u, o] = GRENZE[x.split('.')[0]]; return z.von < u || z.bis > o; });
    if (zu.length) schlecht++;
    if (zu.length || alles) console.log(f.padEnd(7), c.name.padEnd(12), (alles ? Object.entries(aus) : zu).map(([x, z]) => `${x} ${z.von.toFixed(0)}@${z.vb}..${z.bis.toFixed(0)}@${z.bb}`).join('  '));
  }
}
console.log(schlecht ? `${schlecht} Bewegungen außerhalb` : 'alles gut');
