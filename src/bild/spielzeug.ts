/** Gelände des Traummonds, soweit das Spiel es selbst braucht: Höhe zum Aufstellen des Spielzeugs und die Rückwände der Krater ohne Boden. Die Modelle baut `blender/traummond.py`. */
import { BufferAttribute, type BufferGeometry, PlaneGeometry } from 'three';

const KRATER = [[-17, -13, 4.5], [-6.5, -19, 5], [9, -15, 4], [22, -20, 6.5], [-30, -27, 8], [2, -34, 8], [36, -40, 10], [-14, -47, 9], [15, -30, 3.5]] as const;

/** Mitten der Krater ohne Boden, in Metern. */
export const SCHLUND = [-6.7, 0, 6.7] as const;

/** Geländehöhe hinter der Kampffläche, dieselbe Formel wie `gelaende` in `blender/traummond.py`. */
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

