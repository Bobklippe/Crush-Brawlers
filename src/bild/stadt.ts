import { Color, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3, type BufferGeometry } from 'three';
import { gemaelde } from './material';

const HAEUSER = ['haus_a', 'haus_b', 'haus_c', 'haus_d', 'haus_e'] as const;
const FIRST: Record<string, number> = { haus_a: 10.6, haus_b: 13.2, haus_c: 9.2, haus_d: 14.5, haus_e: 13.2 };

/** Die Stadt liegt an einem Hang, der nach hinten ansteigt. Zur Sonne hin bleibt sie flach. */
function grund(x: number, z: number): number {
  const t = Math.min(1, Math.max(0, (-z - 14) / 110));
  const huegel = 9 * Math.exp(-(((x - 34) / 26) ** 2) - (((z + 92) / 34) ** 2));
  const links = Math.min(1, Math.max(0, (-x + 5) / 60)) * 9 * t;
  return -16.5 + 18 * t ** 0.8 + huegel - links;
}

export interface Stadt { gruppe: Group; kamine: Vector3[] }

export function baueStadt(teile: Map<string, BufferGeometry>, menge: number): Stadt {
  let s = 4242;
  const z = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const plaetze = new Map<string, { m: Matrix4; f: [number, number, number, number]; c: Color }[]>();
  const kamine: Vector3[] = [];
  const auf = new Vector3(0, 1, 0);
  const setze = (name: string, x: number, y: number, zz: number, dreh: number, g: number) => {
    const m = new Matrix4().compose(new Vector3(x, y, zz), new Quaternion().setFromAxisAngle(auf, dreh), new Vector3(g, g, g));
    const l = plaetze.get(name) ?? [];
    const h = 0.86 + z() * 0.28;
    l.push({ m, f: [z(), z(), z(), z()], c: new Color(h * (0.94 + z() * 0.12), h, h * (0.92 + z() * 0.16)) });
    plaetze.set(name, l);
  };
  let reihe = 0;
  for (let zz = -15; zz > -150; zz -= 6.2 + reihe * 0.75, reihe++) {
    const breit = 20 + -zz * 0.82;
    for (let x = -breit + z() * 6; x < breit; x += 7.4 + z() * 3.6 + reihe * 0.35) {
      if (reihe > 2 && z() > menge) continue;
      const art = HAEUSER[Math.floor(z() * 5)] ?? 'haus_a';
      const g = 0.86 + z() * 0.32;
      const px = x + (z() - 0.5) * 2, pz = zz + (z() - 0.5) * 3.4;
      if (Math.hypot(px - 25, pz + 62) < 6 || Math.hypot(px + 21, pz + 40) < 5) continue;
      const fein = reihe < 2 ? 2 : reihe < 5 ? 1 : 0;
      const dreh = z() < 0.45 ? Math.PI / 2 + (z() - 0.5) * 0.4 : (z() - 0.5) * 0.5;
      const y = grund(px, pz) - (reihe === 0 ? 1.2 : 0) + (z() - 0.5) * 1.6;
      setze(art + fein, px, y, pz, dreh, g);
      if (reihe < 7 && z() < 0.24) kamine.push(new Vector3(px, y + (FIRST[art] ?? 11) * g + 1, pz));
    }
  }
  setze('kirchturm', 25, grund(25, -62) - 1, -62, -0.22, 1.12);
  setze('rundturm', -21, grund(-21, -40) + 1.5, -40, 0.1, 0.95);
  setze('rundturm', 58, grund(58, -84) + 3, -84, 0.1, 1.2);

  const gruppe = new Group();
  const mat = gemaelde('stadt', 1);
  for (const [name, liste] of plaetze) {
    const geo = teile.get(name);
    if (!geo) continue;
    const g = geo.clone();
    g.setAttribute('aDaten', new InstancedBufferAttribute(new Float32Array(liste.flatMap((p) => p.f)), 4));
    const netz = new InstancedMesh(g, mat, liste.length);
    liste.forEach((p, i) => netz.setMatrixAt(i, p.m));
    netz.computeBoundingSphere();
    netz.matrixAutoUpdate = false;
    gruppe.add(netz as Mesh);
  }
  return { gruppe, kamine };
}
