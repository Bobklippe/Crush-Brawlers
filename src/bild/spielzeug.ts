/** Formen für den Traummond: Spielzeug, Mondboden und Schollen. Erste grobe Fassung, die ausgearbeiteten Modelle kommen später aus Blender. */
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, ExtrudeGeometry, IcosahedronGeometry, PlaneGeometry, Shape, SphereGeometry,
  TorusGeometry, Vector3,
} from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Stufe } from '../einstellungen';
import { hoeheBei, type Plattform } from '../regeln/arena';

export const ROT = new Color(0.62, 0.07, 0.06), BLAU = new Color(0.05, 0.20, 0.66), GELB = new Color(0.86, 0.50, 0.05), GRUEN = new Color(0.10, 0.44, 0.13);
export const LILA = new Color(0.36, 0.12, 0.58), ROSA = new Color(0.82, 0.26, 0.42), WEISS = new Color(0.80, 0.76, 0.70), HOLZ = new Color(0.46, 0.25, 0.11);
const FELL = new Color(0.40, 0.20, 0.09);
export const BUNT = [ROT, GELB, BLAU, GRUEN, LILA, ROSA];

/** Einfärben und auf die Merkmale bringen, die alle gemalten Teile brauchen. */
export function farbe(g: BufferGeometry, f: Color): BufferGeometry {
  const o = g.index ? g.toNonIndexed() : g, n = o.getAttribute('position').count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.set([f.r, f.g, f.b], i * 3);
  o.setAttribute('color', new BufferAttribute(c, 3));
  o.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2).fill(1), 2));
  return o;
}

/** Bauklotz mit abgerundeten Kanten. */
export function quader(b: number, h: number, t: number, f: Color, r = 0.08): BufferGeometry {
  const s = new Shape(), x = b / 2 - r, y = h / 2 - r, w = Math.PI / 2;
  s.absarc(x, y, r, 0, w, false);
  s.absarc(-x, y, r, w, w * 2, false);
  s.absarc(-x, -y, r, w * 2, w * 3, false);
  s.absarc(x, -y, r, w * 3, w * 4, false);
  return farbe(new ExtrudeGeometry(s, { depth: t - r * 2, bevelEnabled: true, bevelThickness: r, bevelSize: 0, bevelSegments: 2, curveSegments: 3 }).translate(0, 0, r - t / 2), f);
}

export function stern(r: number, innen: number, dick: number, f: Color): BufferGeometry {
  const s = new Shape();
  for (let i = 0; i < 10; i++) {
    const w = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * innen : r;
    if (i) s.lineTo(Math.cos(w) * q, Math.sin(w) * q); else s.moveTo(Math.cos(w) * q, Math.sin(w) * q);
  }
  s.closePath();
  return farbe(new ExtrudeGeometry(s, { depth: dick, bevelEnabled: true, bevelThickness: r * 0.10, bevelSize: r * 0.08, bevelSegments: 2 }).translate(0, 0, -dick / 2), f);
}

/** Mondsichel: großer Kreisbogen, dann der kleinere auf demselben Weg zurück. */
export function sichel(r: number, dick: number, f: Color): BufferGeometry {
  const s = new Shape(), a = 0.8, x = r * 0.5, sx = Math.cos(a) * r - x, sy = Math.sin(a) * r, b = Math.atan2(sy, sx);
  s.absarc(0, 0, r, a, Math.PI * 2 - a, false);
  s.absarc(x, 0, Math.hypot(sx, sy), -b, b, true);
  s.closePath();
  return farbe(new ExtrudeGeometry(s, { depth: dick, bevelEnabled: true, bevelThickness: r * 0.08, bevelSize: r * 0.04, bevelSegments: 2, curveSegments: 16 }).translate(0, 0, -dick / 2), f);
}

export const kugel = (r: number, f: Color, n = 18) => farbe(new SphereGeometry(r, n, Math.floor(n * 0.7)), f);

/** Würfel mit Motiv auf der Vorderseite. */
export function wuerfel(g: number, i: number): BufferGeometry[] {
  const m = BUNT[(i + 2) % BUNT.length]!;
  const motiv = i % 3 === 0 ? stern(g * 0.26, 0.5, 0.05, m) : i % 3 === 1 ? sichel(g * 0.24, 0.05, m) : farbe(new CylinderGeometry(g * 0.22, g * 0.22, 0.08, 20).rotateX(Math.PI / 2), m);
  return [quader(g, g, g, BUNT[i % BUNT.length]!, g * 0.09), quader(g * 0.74, g * 0.74, 0.06, WEISS, 0.025).translate(0, 0, g * 0.5), motiv.translate(0, 0, g * 0.5 + 0.05)];
}

export function rakete(): BufferGeometry[] {
  const t = [
    farbe(new CapsuleGeometry(0.5, 1.1, 6, 20), WEISS), farbe(new ConeGeometry(0.44, 0.7, 20).translate(0, 1.22, 0), ROT),
    farbe(new TorusGeometry(0.24, 0.07, 8, 20).translate(0, 0.35, 0.46), GELB), farbe(new SphereGeometry(0.21, 14, 10).scale(1, 1, 0.5).translate(0, 0.35, 0.46), BLAU),
    farbe(new CylinderGeometry(0.30, 0.40, 0.28, 18).translate(0, -1.12, 0), GELB),
  ];
  for (let i = 0; i < 4; i++) t.push(quader(0.42, 0.75, 0.12, ROT, 0.05).rotateZ(-0.35).translate(0.55, -0.85, 0).rotateY(i * Math.PI / 2 + Math.PI / 4));
  return t;
}

export function ringe(): BufferGeometry[] {
  const t = [farbe(new CylinderGeometry(0.10, 0.10, 1.9, 12), HOLZ), kugel(0.20, ROT, 14).translate(0, 1.0, 0), farbe(new CylinderGeometry(0.75, 0.80, 0.16, 24).translate(0, -0.92, 0), HOLZ)];
  [0.60, 0.51, 0.42, 0.33].forEach((r, i) => t.push(farbe(new TorusGeometry(r, 0.20, 10, 26).rotateX(Math.PI / 2).translate(0, -0.62 + i * 0.37, 0), [LILA, BLAU, GRUEN, GELB][i]!)));
  return t;
}

export function ball(): BufferGeometry {
  const g = farbe(new SphereGeometry(1, 30, 20), WEISS), p = g.getAttribute('position'), c = g.getAttribute('color');
  for (let i = 0; i < p.count; i += 3) {
    const x = p.getX(i) + p.getX(i + 1) + p.getX(i + 2), z = p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2), y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
    const f = Math.abs(y) > 0.93 ? WEISS : [ROT, WEISS, BLAU, WEISS, GELB, WEISS][Math.floor(((Math.atan2(z, x) / Math.PI + 1) / 2) * 5.999)]!;
    for (let j = 0; j < 3; j++) c.setXYZ(i + j, f.r, f.g, f.b);
  }
  return g;
}

export function meteorit(): BufferGeometry {
  const roh = new IcosahedronGeometry(1, 5);
  roh.deleteAttribute('uv');
  roh.deleteAttribute('normal');
  const g = mergeVertices(roh), p = g.getAttribute('position'), v = new Vector3();
  const kr = ([[0.6, 0.5, 0.6], [-0.7, 0.2, 0.7], [0.1, -0.8, 0.6], [-0.2, 0.8, -0.5], [0.8, -0.3, -0.5], [-0.8, -0.5, -0.3]] as const).map((k) => new Vector3(...k).normalize());
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let r = 1 + 0.09 * Math.sin(v.x * 5 + 1) * Math.cos(v.y * 4) + 0.06 * Math.sin(v.z * 9 + v.x * 6);
    for (const k of kr) { const d = v.distanceTo(k); r += 0.05 * Math.exp(-(((d - 0.33) / 0.07) ** 2)) - 0.20 * Math.exp(-((d / 0.24) ** 4)); }
    p.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  g.computeVertexNormals();
  return farbe(g, new Color(0.17, 0.165, 0.16));
}

export function teddy(): BufferGeometry[] {
  const hell = new Color(0.62, 0.38, 0.20), schwarz = new Color(0.02, 0.015, 0.02);
  const t = [
    kugel(1.15, FELL, 26).scale(1, 1.1, 0.9).translate(0, 1.1, 0), kugel(0.72, hell, 20).scale(1, 1.1, 0.5).translate(0, 1.05, 0.72), kugel(0.92, FELL, 26).translate(0, 2.85, 0.1),
    kugel(0.40, hell, 18).scale(1.1, 0.8, 0.9).translate(0, 2.62, 0.88), kugel(0.13, schwarz, 12).scale(1.3, 0.9, 1).translate(0, 2.78, 1.24), stern(0.30, 0.5, 0.08, GELB).translate(0, 1.95, 1.02),
  ];
  for (const s of [-1, 1]) t.push(
    kugel(0.36, FELL, 16).translate(s * 0.72, 3.58, 0), kugel(0.22, hell, 14).translate(s * 0.72, 3.58, 0.20), kugel(0.11, schwarz, 12).translate(s * 0.33, 3.02, 0.92),
    kugel(0.48, FELL, 18).scale(0.8, 1.35, 0.85).rotateZ(s * 0.7).translate(s * 1.22, 1.55, 0.3), kugel(0.55, FELL, 18).scale(0.9, 0.9, 1.4).translate(s * 0.75, 0.35, 1.0),
    kugel(0.34, hell, 16).scale(1, 1, 0.4).translate(s * 0.75, 0.38, 1.72),
  );
  return t;
}

/** Gitterbett mit Mond am Kopfende. */
export function bett(): BufferGeometry[] {
  const t = [quader(7, 0.5, 3.4, WEISS, 0.1).translate(0, 1.1, 0), quader(6.6, 0.7, 3.0, new Color(0.28, 0.34, 0.72), 0.25).translate(0, 1.6, 0), quader(1.6, 0.5, 2.2, new Color(0.88, 0.80, 0.82), 0.22).translate(-2.4, 2.1, 0)];
  for (const s of [-1, 1]) {
    for (const z of [-1.7, 1.7]) t.push(farbe(new CylinderGeometry(0.16, 0.16, 4.2, 12).translate(s * 3.6, 2.1, z), WEISS), kugel(0.27, GELB, 14).translate(s * 3.6, 4.35, z));
    for (const y of [1.2, 3.7]) t.push(quader(0.22, 0.22, 3.4, WEISS, 0.06).translate(s * 3.6, y, 0));
  }
  for (let i = 0; i < 9; i++) t.push(farbe(new CylinderGeometry(0.09, 0.09, 2.4, 8).translate(-3 + i * 0.75, 2.45, -1.7), WEISS));
  t.push(quader(7.2, 0.22, 0.22, WEISS, 0.06).translate(0, 3.7, -1.7), sichel(0.95, 0.2, GELB).translate(-3.6, 5.2, 0));
  return t;
}

/** Ein Wagen der Holzeisenbahn, Nummer 0 ist die Lok. */
export function wagen(i: number): BufferGeometry[] {
  const t = [quader(1.5, 0.7, 0.9, BUNT[i]!, 0.1).translate(0, 0.6, 0)];
  if (!i) t.push(farbe(new CylinderGeometry(0.36, 0.36, 1, 16).rotateZ(Math.PI / 2).translate(0.35, 1.0, 0), GELB), quader(0.6, 0.9, 0.9, ROT, 0.08).translate(-0.45, 1.2, 0), farbe(new CylinderGeometry(0.17, 0.12, 0.6, 12).translate(0.6, 1.55, 0), BLAU));
  else t.push(i % 2 ? kugel(0.42, BUNT[i + 2]!, 14).translate(0, 1.2, 0) : farbe(new ConeGeometry(0.42, 0.8, 4).translate(0, 1.35, 0), BUNT[i + 2]!));
  for (const a of [-0.45, 0.45]) for (const b of [-0.45, 0.45]) t.push(farbe(new CylinderGeometry(0.25, 0.25, 0.14, 14).rotateX(Math.PI / 2).translate(a, 0.25, b), HOLZ));
  return t;
}

const KRATER = [[-17, -13, 4.5], [-6.5, -19, 5], [9, -15, 4], [22, -20, 6.5], [-30, -27, 8], [2, -34, 8], [36, -40, 10], [-14, -47, 9], [15, -30, 3.5]] as const;

/** Viele kleine Krater, nur gemalt. */
const FLACH = Array.from({ length: 70 }, (_, i) => [((i * 61.8) % 90) - 45, -5 - ((i * 37.7) % 48), 0.5 + ((i * 7.3) % 1.7)] as const);

/** Mitten der Krater ohne Boden, in Metern. */
export const SCHLUND = [-6.7, 0, 6.7] as const;

/** Geländehöhe hinter der Kampffläche. */
export function gelaende(x: number, z: number): number {
  let y = -1.1 + Math.sin(x * 0.31 + z * 0.17) * 0.35 + Math.sin(x * 0.11 - z * 0.23 + 2) * 0.7;
  y += Math.max(0, -z - 24) * 0.075 + Math.max(0, -z - 45) * 0.05 * (1 + Math.sin(x * 0.07 + 1) + 0.4 * Math.sin(x * 0.19));
  for (const [a, b, r] of KRATER) {
    const d = Math.hypot(x - a, (z - b) * 1.15) / r;
    if (d < 1.5) y += (d < 0.86 ? -0.24 * r * (1 - (d / 0.86) ** 2) : 0) + 0.13 * r * Math.exp(-(((d - 1) / 0.17) ** 2));
  }
  // Die drei Krater ohne Boden reichen ein Stück nach hinten, mit aufgeworfenem Rand
  for (const a of SCHLUND) { const d = Math.hypot((x - a) / 2.2, (z + 4) / 5.2); y += d < 1 ? -34 * (1 - d ** 6) : 0.55 * Math.exp(-(((d - 1.10) / 0.13) ** 2)); }
  return y;
}

function fertig(g: BufferGeometry, f: Float32Array): BufferGeometry {
  g.computeVertexNormals();
  g.setAttribute('color', new BufferAttribute(f, 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array((f.length / 3) * 2).fill(1), 2));
  return g;
}

/** Mondlandschaft bis zum Horizont, vorn fein und hinten grob. */
export function landschaft(stufe: Stufe): BufferGeometry {
  const n = { niedrig: 70, mittel: 110, hoch: 160 }[stufe], g = new PlaneGeometry(2, 1, n, n), p = g.getAttribute('position'), f = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const t = 0.5 - p.getY(i), z = -4.2 - 116 * (1 - t) ** 1.9, x = p.getX(i) * (24 - z * 0.9), y = gelaende(x, z);
    p.setXYZ(i, x, y, z);
    const h = 0.92 + 0.10 * Math.sin(x * 0.9 + z * 1.7) - Math.min(0.55, Math.max(0, -y - 2) * 0.12);
    let l = h;
    // Kraterböden dunkel, Ränder hell, sonst verschwimmt alles im Licht
    for (const [a, b, r] of KRATER) { const d = Math.hypot(x - a, (z - b) * 1.15) / r; if (d < 1.4) l *= d < 0.9 ? 0.50 + 0.35 * d * d : 1 + 0.55 * Math.exp(-(((d - 1.02) / 0.10) ** 2)); }
    for (const [a, b, r] of FLACH) { const d = Math.hypot(x - a, (z - b) * 1.1) / r; if (d < 1.4) l *= d < 0.85 ? 0.62 + 0.25 * d : 1 + 0.35 * Math.exp(-(((d - 1) / 0.14) ** 2)); }
    l *= Math.max(0.015, 1 - Math.max(0, -y - 2.2) * 0.22);
    // In den Kratern ohne Boden ist es schwarz, sobald man über den Rand schaut
    for (const a of SCHLUND) { const d = Math.hypot((x - a) / 2.2, (z + 4) / 5.2); if (d < 1.2) l *= d < 0.98 ? 0.012 : 1.25; }
    f.set([0.265 * l, 0.262 * l, 0.258 * l], i * 3);
  }
  return fertig(g, f);
}

/** Rückwand eines Kraters ohne Boden: oben zerklüfteter Fels, nach unten verschwindet alles im Schwarz. */
export function schlundwand(mitte: number): BufferGeometry {
  const n = 72, tiefen = [-0.12, 0.10, 0.35, 0.7, 1.1, 1.6, 2.2, 3.0, 4.0, 16], reihe = tiefen.length, g = new PlaneGeometry(1, 1, n, reihe - 1), p = g.getAttribute('position'), f = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const w = Math.PI * (1.12 - 1.24 * ((i % (n + 1)) / n)), t = tiefen[Math.floor(i / (n + 1))]!, zackig = 0.035 * Math.sin(w * 13 + mitte) + 0.03 * Math.sin(w * 29 + t * 2.3) + 0.03 * Math.sin(t * 4.1 + w * 5), eng = 0.985 - Math.min(0.10, t * 0.05) + zackig * Math.min(1, Math.max(0, t) * 1.5);
    const x = mitte + Math.cos(w) * 2.2 * eng, z = -4 - Math.sin(w) * 5.2 * eng, rx = mitte + Math.cos(w) * 2.2 * 1.06, rz = -4 - Math.sin(w) * 5.2 * 1.06;
    p.setXYZ(i, x, gelaende(rx, rz) - t, z);
    const l = 0.24 * Math.exp(-Math.max(0, t) * 1.25) * (0.9 + 0.2 * Math.sin(w * 17 + t * 6));
    f.set([l, l * 0.99, l * 0.98], i * 3);
  }
  return fertig(g, f);
}

/** Eine begehbare Mondfläche: oben glatt mit gemalten kleinen Kratern, vorn und an den Seiten zerfurcht mit runden Löchern. */
export function scholle(fl: Plattform, nr: number): BufferGeometry {
  const links = fl.links / 1000, rechts = fl.rechts / 1000, oben = fl.oben / 1000, b = rechts - links, h = 11, g0 = new BoxGeometry(b, h, 7.2, Math.round(b * 8), 40, 40);
  g0.deleteAttribute('uv');
  g0.deleteAttribute('normal');
  const g = mergeVertices(g0), p = g.getAttribute('position'), f = new Float32Array(p.count * 3);
  const r = (n: number) => { const s = Math.sin((n + nr * 17) * 91.7) * 4375.5; return s - Math.floor(s); };
  const loch = Array.from({ length: Math.round(b * 1.5) }, (_, i) => [links + r(i) * b, oben - 1.1 - r(i + 50) * 6.5, 0.25 + r(i + 90) * 0.75] as const);
  const delle = Array.from({ length: Math.round(b * 1.1) }, (_, i) => [links + 0.5 + r(i + 200) * (b - 1), -3.9 + r(i + 230) * 5.1, 0.25 + r(i + 260) * 0.65] as const);
  // Große Krater neben der Laufbahn: hinten ganz, vorn vom Rand angeschnitten
  const gross = Array.from({ length: Math.round(b * 0.62) }, (_, i) => [links + 0.9 + ((i + 0.5 + (r(i + 300) - 0.5) * 0.7) / Math.round(b * 0.62)) * (b - 1.8), i % 2 ? -2.7 - r(i + 330) * 1.2 : 1.75 + r(i + 340) * 0.3, 0.6 + r(i + 360) * 0.5] as const);
  for (let i = 0; i < p.count; i++) {
    const x0 = p.getX(i) + (links + rechts) / 2, y = p.getY(i) + oben - h / 2, z0 = p.getZ(i) - 1.6, tief = oben - y, rund = Math.min(1, tief / 0.5);
    let x = x0, z = z0, l = 1, auf = Math.max(0, 1 - tief / 1.6) * (hoeheBei(fl, x0 * 1000) / 1000 - oben);
    if (tief < 1.2) for (const [a, c, q] of gross) {
      const d = Math.hypot(x0 - a, (z0 - c) * 1.05) / q;
      // In der Laufbahn bleibt der Boden, wo die Regeln ihn haben
      const frei = Math.min(1, Math.max(0, Math.abs(z0) - 0.35) / 0.6) * (1 - tief / 1.2);
      if (d < 1.5) { auf += ((d < 0.88 ? -0.40 * q * (1 - (d / 0.88) ** 2) : 0) + 0.13 * q * Math.exp(-(((d - 1) / 0.17) ** 2))) * frei; if (tief < 1e-3) l *= d < 0.88 ? 0.62 + 0.3 * d : 1 + 0.25 * Math.exp(-(((d - 1) / 0.14) ** 2)); }
    }
    if (tief < 1e-3) {
      // Oben genau eben, nur Farbe
      for (const [a, c, q] of delle) { const d = Math.hypot(x - a, (z - c) * 1.1) / q; if (d < 1.4) l *= d < 0.8 ? 0.52 + 0.28 * d : 1 + 0.55 * Math.exp(-(((d - 1) / 0.16) ** 2)); }
      l *= 1.05 + 0.05 * Math.sin(x * 2.3 + z * 3.1);
    } else {
      if (z0 > 1.99) {
        z -= tief * 0.10 + (Math.sin(y * 1.7 + x * 0.8 + nr) * 0.22 + Math.sin(x * 2.1 - y * 0.9) * 0.16) * rund;
        for (const [a, c, q] of loch) {
          const d = Math.hypot(x0 - a, y - c) / q;
          if (d < 1.5) { z += d < 0.85 ? -0.8 * q * (1 - d * d) : 0.16 * q * Math.exp(-(((d - 1) / 0.16) ** 2)); l *= d < 0.85 ? 0.55 + 0.35 * d : 1.06; }
        }
      }
      if (Math.min(x0 - links, rechts - x0) < 1e-3) x += (x0 < (links + rechts) / 2 ? 1 : -1) * (tief * 0.05 + Math.max(0, Math.sin(y * 2.1 + z0 * 1.3)) * 0.25 * rund);
      l *= 0.95 - Math.min(0.62, tief * 0.085);
      // An den Kraterwänden verschluckt die Tiefe das Licht
      if (Math.min(x0 - links, rechts - x0) < 0.02 && z0 < 1.9) l *= Math.max(0.02, 1 - tief * 0.30);
    }
    p.setXYZ(i, x, y + auf, z);
    const k = Math.min(1, tief * 0.12);
    f.set([(0.172 - 0.072 * k) * l, (0.171 - 0.071 * k) * l, (0.173 - 0.069 * k) * l], i * 3);
  }
  return fertig(g, f);
}

/** Kantiger Felsbrocken, unten abgeflacht. */
export function brocken(r: number, nr: number, fein = 2): BufferGeometry {
  const roh = new IcosahedronGeometry(1, fein);
  roh.deleteAttribute('uv');
  roh.deleteAttribute('normal');
  const g = mergeVertices(roh), p = g.getAttribute('position'), v = new Vector3(), e: Vector3[] = [];
  const z = (n: number) => { const s = Math.sin((n + nr * 13) * 57.3) * 3517.3; return s - Math.floor(s); };
  // Mit ein paar Ebenen beschnitten, so entstehen Bruchkanten
  for (let i = 0; i < 9; i++) e.push(new Vector3(z(i) - 0.5, z(i + 20) - 0.35, z(i + 40) - 0.5).normalize());
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let w = 1.12;
    e.forEach((n, j) => { const d = v.dot(n); if (d > 0.1) w = Math.min(w, (0.68 + z(j + 60) * 0.3) / d); });
    p.setXYZ(i, v.x * w * r * 1.25, Math.max(v.y * w * r * (0.75 + z(80) * 0.3), -r * 0.25), v.z * w * r);
  }
  const o = g.toNonIndexed();
  o.computeVertexNormals();
  const h = 0.17 + z(90) * 0.08;
  return farbe(o, new Color(h, h * 0.985, h * 0.955));
}
