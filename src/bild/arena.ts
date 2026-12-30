import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh,
  Quaternion, ShaderMaterial, TubeGeometry, Vector3, type Object3D,
} from 'three';
import { EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';

const SCHWUNG = /* glsl */ `uniform float uZeit,uWind,uBoe;
  vec3 schwung(vec3 p,float tief,float ph){ float a=(sin(uZeit*1.35+ph)*.32+sin(uZeit*2.3+ph*2.)*.12)*(.45+abs(uWind)*.9)+abs(uWind)*.25+sin(uZeit*8.+ph*3.+p.x*.7)*.16*abs(uBoe); return p+vec3(a*.35+uBoe*(.75+.25*sin(uZeit*5.+ph)),1.-cos(a)+abs(uBoe)*.35,a)*tief; }`;

function kette(a: Vector3, b: Vector3, durch: number, n: number): Vector3[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const p = a.clone().lerp(b, t);
    p.y -= durch * 4 * t * (1 - t);
    return p;
  });
}

export interface ArenaBild {
  gruppe: Group;
  hahn: Object3D | null;
  /** `lage` und `richtung` der Böe, siehe `Zustand.windLage`. */
  schritt(dt: number, zeit: number, lage?: number, richtung?: number): void;
  aufscheuchen(x: number, y: number): void;
}

export function baueArena(wurzel: Object3D, guete: number): ArenaBild {
  const gruppe = new Group();
  const hole = (n: string) => wurzel.getObjectByName(n) as Mesh | undefined;
  const ort = (n: string) => hole(n)?.position.clone() ?? new Vector3();
  const lege = (n: string, art: 'fest' | 'laub' | 'stoff') => {
    const o = hole(n);
    if (!o) throw new Error(`Modellteil fehlt: ${n}`);
    const m = new Mesh(o.geometry, gemaelde(art, guete));
    gruppe.add(m);
    return m;
  };
  lege('arena', 'fest');
  lege('laub_arena', 'laub');
  const hahn = lege('wetterhahn', 'fest');
  hahn.position.set(8, 6.0, -4);

  // Lichterketten
  const birnen: { p: Vector3; t: number; ph: number }[] = [];
  const kabel: BufferGeometry[] = [];
  const spannen = (name: string, durch: number, abstand: number) => {
    const a = ort(`${name}_a`), b = ort(`${name}_b`);
    const l = a.distanceTo(b);
    const punkte = kette(a, b, durch, 16);
    const ph = a.x * 1.3 + a.z;
    const geo = new TubeGeometry(new CatmullRomCurve3(punkte), 26, 0.018, 4);
    const pos = geo.getAttribute('position');
    const d = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      const ab = new Vector3(b.x - a.x, 0, b.z - a.z);
      const t = Math.min(1, Math.max(0, ((pos.getX(i) - a.x) * ab.x + (pos.getZ(i) - a.z) * ab.z) / ab.lengthSq()));
      d[i * 2] = durch * 4 * t * (1 - t);
      d[i * 2 + 1] = ph;
    }
    geo.setAttribute('aS', new BufferAttribute(d, 2));
    kabel.push(geo);
    const n = Math.round(l / abstand);
    if (abstand > 0) for (let i = 1; i < n; i++) {
      const t = i / n;
      const p = a.clone().lerp(b, t);
      const tief = durch * 4 * t * (1 - t);
      p.y -= tief;
      birnen.push({ p, t: tief, ph });
    }
  };
  spannen('kette_1', 0.55, 0.42);
  spannen('kette_2', 1.0, 0.44);
  spannen('kette_3', 0.55, 0.42);
  spannen('kette_4', 0.6, 0.46);
  spannen('kette_5', 0.35, 0.42);
  spannen('leine_1', 0.22, 0);
  const kabelmaterial = new ShaderMaterial({
    uniforms: { uZeit: gemeinsam.uZeit, uWind: gemeinsam.uWind, uBoe: gemeinsam.uBoe },
    vertexShader: `${SCHWUNG} attribute vec2 aS; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(schwung(position,aS.x,aS.y),1.); }`,
    fragmentShader: 'void main(){ gl_FragColor=vec4(.10,.05,.07,1.); }',
  });
  for (const k of kabel) {
    const m = new Mesh(k, kabelmaterial);
    m.layers.set(EBENE_WEICH);
    gruppe.add(m);
  }
  const lampe = hole('lampe');
  if (lampe) {
    const g = lampe.geometry.clone();
    g.setAttribute('aS', new InstancedBufferAttribute(new Float32Array(birnen.flatMap((b) => [b.t, b.ph])), 2));
    const m = new InstancedMesh(g, new ShaderMaterial({
      vertexColors: true,
      uniforms: { uZeit: gemeinsam.uZeit, uWind: gemeinsam.uWind, uBoe: gemeinsam.uBoe },
      vertexShader: `${SCHWUNG} attribute vec2 aS; varying vec3 vF; varying float vL; varying float vP;
        void main(){ vF=color.rgb; vL=step(.75,1.-uv.y); vP=instanceMatrix[3].x*3.; vec3 p=schwung(instanceMatrix[3].xyz,aS.x,aS.y); gl_Position=projectionMatrix*viewMatrix*vec4(p+position*1.15,1.); }`,
      fragmentShader: `varying vec3 vF; varying float vL; varying float vP; uniform float uZeit;
        void main(){ float f=.86+.14*sin(uZeit*5.+vP)*sin(uZeit*2.3+vP*2.); gl_FragColor=vec4(mix(vF*.4,vec3(5.2,2.05,.48)*f,vL),1.); }`,
    }), birnen.length);
    birnen.forEach((b, i) => m.setMatrixAt(i, new Matrix4().setPosition(b.p)));
    m.frustumCulled = false;
    m.layers.set(EBENE_WEICH);
    gruppe.add(m);
  }

  // Wäsche
  const la = ort('leine_1_a'), lb = ort('leine_1_b');
  ['stoff_laken', 'stoff_hemd', 'stoff_tuch', 'stoff_hose', 'stoff_laken'].forEach((n, i) => {
    const t = 0.14 + i * 0.178;
    const m = lege(n, 'stoff');
    m.position.copy(la).lerp(lb, t);
    m.position.y -= 0.22 * 4 * t * (1 - t);
    m.rotation.y = -Math.atan2(lb.z - la.z, lb.x - la.x);
    m.layers.set(EBENE_WEICH);
  });

  const vogel = hole('vogel');
  const schar = vogel ? vogelschar(vogel.geometry, [
    [-6.2, 4.42, -1.42], [-5.7, 4.42, -1.42], [-3.6, 4.42, -1.42], [3.4, 4.42, -1.42], [3.9, 4.42, -1.42], [6.0, 4.42, -1.42],
    [-4.9, 3.0, -3.7], [-4.5, 3.0, -3.7], [-3.3, 3.0, -3.7], [1.0, 1.02, -4.85], [1.5, 1.02, -4.85], [-0.6, 1.02, -4.85],
  ], guete) : null;
  if (schar) gruppe.add(schar.netz);

  let hahnDreh = 0, hahnLage = 0;
  return {
    gruppe,
    hahn,
    schritt(dt, zeit, lage = 0, richtung = 1) {
      // Bei Gefahr wirbelt der Wetterhahn herum und zeigt dann, wohin es gleich weht
      const ziel = lage ? (richtung > 0 ? 0 : Math.PI) + (lage === 2 ? 0.16 * Math.sin(zeit * 17) : 0.05 * Math.sin(zeit * 9)) : 0.35 * Math.sin(zeit * 0.31) + 0.12 * Math.sin(zeit * 1.7);
      if (lage === 1 && hahnLage === 0) { hahnDreh = 17 * richtung; schar?.aufscheuchen(0, 3, 40); }
      hahnLage = lage;
      let fehlt = ziel - hahn.rotation.y;
      fehlt -= Math.round(fehlt / (2 * Math.PI)) * 2 * Math.PI;
      const h = Math.min(dt, 1 / 30);
      hahnDreh += (fehlt * (lage ? 60 : 9) - hahnDreh * (lage ? 3.4 : 4)) * h;
      hahn.rotation.y += hahnDreh * h;
      schar?.schritt(dt, zeit, lage > 0);
    },
    aufscheuchen(x, y) { schar?.aufscheuchen(x, y); },
  };
}

export interface Schar { netz: InstancedMesh; /** `weg`: Es stürmt, solange bleibt die Schar in der Luft. */ schritt(dt: number, zeit: number, weg?: boolean): void; aufscheuchen(x: number, y: number, weit?: number): void }

/** Vögel: sitzen auf ihren Plätzen, erschrecken bei harten Treffern und kehren später zurück. Neun weitere kreisen in der Ferne. */
export function vogelschar(geometrie: BufferGeometry, orte: readonly (readonly [number, number, number])[], guete: number, gross = 1): Schar {
  const plaetze = orte.map(([x, y, z]) => new Vector3(x, y, z)), fern = 9;
  const V = plaetze.map((p) => ({ heim: p, p: p.clone(), v: new Vector3(), los: -1, blick: Math.random() < 0.5 ? 1 : -1 }));
  const g = geometrie.clone(), daten = new InstancedBufferAttribute(new Float32Array((V.length + fern) * 4), 4);
  daten.setUsage(DynamicDrawUsage);
  g.setAttribute('aDaten', daten);
  const voegel = new InstancedMesh(g, gemaelde('vogel', guete), V.length + fern);
  voegel.frustumCulled = false;
  voegel.layers.set(EBENE_WEICH);
  const m = new Matrix4(), q = new Quaternion(), auf = new Vector3(0, 1, 0), vor = new Vector3(), eins = new Vector3(gross, gross, gross), weit = new Vector3(2.1, 2.1, 2.1).multiplyScalar(gross);
  return {
    netz: voegel,
    schritt(dt, zeit, weg = false) {
      V.forEach((b, i) => {
        let amp = 0;
        if (b.los >= 0) {
          b.los += dt;
          if (weg && b.los > 8) b.los = 8;
          if (b.los < 0) return;
          const t = b.los;
          if (t < 9) {
            const ziel = vor.set(Math.sin(t * 0.55 + i * 0.5) * (11 + (i % 4)), 9 + (i % 5) * 0.8 + Math.sin(t + i), -12 - (i % 3) * 3 - Math.cos(t * 0.55 + i * 0.5) * 7);
            b.v.addScaledVector(ziel.sub(b.p), dt * 1.4).multiplyScalar(Math.exp(-dt * 0.5));
            if (t < 0.5) b.v.y += dt * 11;
          } else {
            const ziel = vor.copy(b.heim).sub(b.p);
            const rest = ziel.length();
            b.v.lerp(ziel.multiplyScalar(Math.min(6, 1.2 + rest) / Math.max(rest, 0.01)), Math.min(1, dt * 2.2));
            if (rest < 0.12) {
              b.los = -1;
              b.p.copy(b.heim);
              b.v.set(0, 0, 0);
            }
          }
          b.v.clampLength(0, 9);
          b.p.addScaledVector(b.v, dt);
          amp = b.v.y > -0.6 ? 0.9 : 0.62;
        }
        const w = b.los >= 0 ? Math.atan2(-b.v.z, b.v.x) : b.blick > 0 ? -0.35 : Math.PI + 0.35;
        q.setFromAxisAngle(auf, w);
        const hupf = b.los < 0 ? Math.max(0, Math.sin(zeit * 1.1 + i * 2.7) - 0.96) * 1.6 : 0;
        m.compose(vor.copy(b.p).setY(b.p.y + 0.07 + hupf), q, eins);
        voegel.setMatrixAt(i, m);
        daten.setXYZW(i, 22 + (i % 5), i * 1.7, amp, 0);
      });
      for (let i = 0; i < fern; i++) {
        const t = zeit * 0.10 + i * 0.12 + (i % 2) * 0.05;
        const x = Math.sin(t) * 30 + 8 + (i % 3) * 1.8, z = -48 + Math.cos(t) * 14 + (i % 4) * 2;
        q.setFromAxisAngle(auf, Math.atan2(Math.sin(t) * 14, Math.cos(t) * 30));
        m.compose(vor.set(x, 13 + Math.sin(t * 2.3 + i) * 1.6 + (i % 4) * 0.7, z), q, weit);
        voegel.setMatrixAt(V.length + i, m);
        daten.setXYZW(V.length + i, 8 + (i % 3), i * 2.1, 0.6, 0);
      }
      voegel.instanceMatrix.needsUpdate = true;
      daten.needsUpdate = true;
    },
    aufscheuchen(x, y, weite = 7.5) {
      V.forEach((b) => {
        if (b.los < 0 && b.p.distanceTo(vor.set(x, y, 0)) < weite) {
          b.los = Math.random() * 0.12;
          b.v.set((b.p.x - x) * 0.6 + (Math.random() - 0.5) * 2, 4 + Math.random() * 2, -1 - Math.random() * 2);
        }
      });
    },
  };
}

export const LATERNE = new Color(3.4, 1.6, 0.5);
