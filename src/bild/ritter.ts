import { AddEquation, Color, CustomBlending, Group, Mesh, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial, Vector3, type BufferGeometry } from 'three';
import { einstellungen } from '../einstellungen';
import { GESCHOSSE, Schlag, Wurfding } from '../regeln/angriffe';
import { Lage, type Ereignis, type Kaempfer, type Zustand } from '../regeln/spiel';
import { Form, type Teilchensystem } from './effekte';
import type { FigurBild } from './figur';
import { gefaerbt } from './spurstil';
import { EBENE_FIGUR, EBENE_WEICH } from './licht';

type Wucht = { x: number; y: number; welle: number; ruck: number; licht?: Color; hell?: number; dauer?: number };
/** Sojinas Farben: Bernstein wie ihre Edelsteine, Nebelgrün wie ihr Kleid. */
export const BERNSTEIN = new Color(3.8, 1.15, 0.14);
const NEBEL = new Color(0.35, 1.5, 1.15), WEISSGOLD = new Color(4.2, 3.5, 2.2), STAHL = new Color(2.2, 2.6, 3.0);

/** Geisterhaft: innen Nebel, am Rand glühendes Gold. In der Farbe des Modells steckt die Bewegung (siehe `ritter` in blender/dinge.py). */
const geisterstoff = () => new ShaderMaterial({
  uniforms: { uZeit: { value: 0 }, uDa: { value: 0 }, uGold: { value: 0 }, uTon: { value: new Color() }, uKante: { value: new Color() }, uEigen: { value: 0 } },
  transparent: true, depthWrite: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
  vertexShader: `attribute vec3 color; uniform float uZeit; varying vec3 vN, vB; varying vec3 vP; varying float vWeht;
    void main() {
      vec3 p = position; float t = uZeit * 15.0;
      // Galopp: Die Beine greifen aus und werden beim Vorholen angezogen, der ganze Ritter wippt mit
      float ph = t + color.r * 6.2832, weit = color.g;
      p.x += sin(ph) * 0.62 * weit; p.y += max(0.0, cos(ph)) * 0.42 * weit * weit;
      p.y += sin(t + 0.9) * 0.07; p.x += p.y * 0.05;
      p.y += sin(p.x * 3.2 + t * 1.3) * 0.16 * color.b; p.z += sin(p.x * 2.4 + t) * 0.12 * color.b;
      vec4 v = modelViewMatrix * vec4(p, 1.0);
      vN = normalize(normalMatrix * normal); vB = normalize(-v.xyz); vP = position; vWeht = color.b;
      gl_Position = projectionMatrix * v;
    }`,
  fragmentShader: `uniform float uZeit, uDa, uGold, uEigen; uniform vec3 uTon, uKante; varying vec3 vN, vB, vP; varying float vWeht;
    void main() {
      float rand = pow(max(0.0, 1.0 - abs(dot(normalize(vN), vB))), 1.6);
      float schwaden = 0.5 + 0.5 * sin(vP.x * 5.0 + uZeit * 9.0 + sin(vP.y * 6.0 - uZeit * 4.0) * 1.6);
      // Hufe, Schweif und Umhang lösen sich in Nebel auf
      float da = uDa * (1.0 - 0.75 * vWeht * vWeht) * smoothstep(-0.05, 0.45, vP.y);
      // Von oben beschienen, damit Pferd und Reiter Körper haben
      float hell = 0.45 + 0.55 * max(0.0, dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.5))));
      vec3 innen = mix(mix(vec3(0.05, 0.46, 0.38), vec3(0.85, 0.24, 0.02), uGold), uTon, uEigen) * hell * (0.7 + 0.6 * schwaden);
      vec3 kante = mix(mix(vec3(1.5, 1.45, 0.80), vec3(3.0, 1.25, 0.30), uGold), uKante, uEigen) * rand * (0.8 + 0.4 * schwaden);
      gl_FragColor = vec4((innen + kante) * da, (0.66 + 0.25 * rand) * da);
    }`,
});

/** Alles, was nur Sojina macht: Geisterritter, Edelsteinsplitter, Konterblitz, Klingenwind. */
export class Ritterbild {
  readonly gruppe = new Group();
  private readonly reiter: { m: Mesh; s: ShaderMaterial }[] = [];
  private readonly splitter: Mesh[] = [];

  constructor(private readonly dinge: ReadonlyMap<string, BufferGeometry>, private readonly stoff: ShaderMaterial, private readonly teilchen: Teilchensystem) {
    // Im Voraus, damit beim ersten Ruf nichts stockt
    for (let i = 0; i < 9; i++) this.reiter.push(this.neuerReiter());
    for (let i = 0; i < 10; i++) this.splitter.push(this.neuerSplitter());
  }
  private neuerReiter() {
    const s = geisterstoff(), m = new Mesh(this.dinge.get('ritter')!, s);
    m.layers.set(EBENE_WEICH);
    m.renderOrder = 74;
    m.visible = m.frustumCulled = false;
    this.gruppe.add(m);
    return { m, s };
  }
  private neuerSplitter(): Mesh {
    const m = new Mesh(this.dinge.get('splitter')!, this.stoff);
    m.layers.set(EBENE_FIGUR);
    m.visible = m.frustumCulled = false;
    this.gruppe.add(m);
    return m;
  }
  private ring(x: number, y: number, g: number, dauer: number, f: Color, a = 0.85, streck = 1): void {
    this.teilchen.neu({ x, y, z: 0.45, form: Form.Ring, dreh: 0, streck, g0: g * 0.2, g1: g, dauer, glut: 0.9 }, f, a);
  }

  ereignis(e: Ereignis, k: Kaempfer): Wucht | null {
    const t = this.teilchen, r = einstellungen.ruhig, x = k.x / 1000, y = k.y / 1000;
    if (e.art === 'konter') {
      // Klinge auf Klinge: ein Kreuz aus Licht, Stahlfunken und ein flacher Ring
      const kx = x + k.blick * 0.45, ky = y + 1.45;
      t.neu({ x: kx, y: ky, z: 0.6, form: Form.Weich, g0: 2.8, g1: 1.0, dauer: 0.16, glut: 1 }, WEISSGOLD, r ? 0.2 : 0.55);
      this.ring(kx, ky, 3.6, 0.3, BERNSTEIN); this.ring(kx, ky, 2.2, 0.2, WEISSGOLD, 0.8);
      for (let i = 0; i < 26; i++) { const w = Math.random() * 6.283, v = 4 + Math.random() * 9; t.neu({ x: kx, y: ky, z: 0.4, vx: Math.cos(w) * v, vy: Math.sin(w) * v, form: Form.Funke, streck: 9, zug: 3.5, schwer: 12, g0: 0.11, g1: 0.02, dauer: 0.34, glut: 1 }, i % 3 ? BERNSTEIN : STAHL, 1); }
      if (!r) t.streifen(kx, ky, 12, WEISSGOLD, 0.6, 0.18);
      return { x: kx, y: ky, welle: 0.022, ruck: 0.12, licht: BERNSTEIN, hell: 1.4, dauer: 0.35 };
    }
    if (e.art === 'geworfen') {
      if (e.was !== Wurfding.Ritter) return null;
      for (let i = 0; i < 3; i++) this.ring(x, y + 0.1 + i * 0.05, 1.2 + i * 0.5, 0.35 + i * 0.1, i ? NEBEL : BERNSTEIN, 0.8, 5);
      t.neu({ x: x - k.blick * 2.4, y: y + 1.3, z: -0.8, form: Form.Weich, g0: 3.0, g1: 6.0, dauer: 0.5, glut: 1 }, NEBEL, 0.35);
      if (!r) t.streifen(x + k.blick * 0.8, y + 1.6, 12, BERNSTEIN, 0.8, 0.25);
      return { x: x + k.blick, y: y + 1.5, welle: 0.022, ruck: 0.2, licht: BERNSTEIN, hell: 1.6, dauer: 0.8 };
    }
    if (e.art === 'geschossEnde') {
      const gx = e.x / 1000, gy = e.y / 1000;
      if (e.was !== Wurfding.Splitter) { for (let i = 0; i < 10; i++) t.neu({ x: gx, y: gy, z: 0, vx: (Math.random() - 0.5) * 4, vy: Math.random() * 2, form: Form.Staub, zug: 2, g0: 0.4, g1: 1.2, dauer: 0.6, vd: 1 }, NEBEL, 0.25); return null; }
      t.funken(gx, gy, e.wie === 1 ? 6 : 16, BERNSTEIN, e.wie === 1 ? 2 : 6);
      if (e.wie !== 1) this.ring(gx, gy, 1.8, 0.2, BERNSTEIN, 0.8);
      return null;
    }
    if (e.art === 'hub') {
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) t.neu({ x: x + s * 0.2, y: y + 0.1, z: -0.2, vx: s * (2.6 + i), vy: 0.5 + Math.random(), form: Form.Staub, zug: 3.5, g0: 0.3, g1: 1.0, dauer: 0.45, vd: s * 2 }, STAHL, 0.16);
      this.ring(x, y + 0.15, 1.0, 0.3, BERNSTEIN, 0.8, 4.5);
      return { x, y, welle: 0.012, ruck: 0.07, licht: BERNSTEIN, hell: 0.7, dauer: 0.3 };
    }
    return null;
  }

  schritt(dt: number, zeit: number, z: Zustand, a: number, figuren: readonly FigurBild[]): void {
    const t = this.teilchen;
    let nr = 0, ns = 0;
    for (const g of z.geschosse) {
      if (g.art < Wurfding.Ritter || g.zeit <= 0) continue;
      t.stil = figuren[g.wer]?.stilVon(g.art) ?? null;
      const art = GESCHOSSE[g.art]!, zz = g.zeit - 1 + a, r = Math.sign(g.vx) || 1, x = (g.x - g.vx * (1 - a)) / 1000, y = (g.y - g.vy * (1 - a)) / 1000;
      if (g.art === Wurfding.Splitter) {
        // Ein Bündel aus fünf Splittern fliegt zusammen
        for (let i = 0; i < 5; i++) {
          const m = (this.splitter[ns++] ??= this.neuerSplitter()), w = i * 1.257, weit = Math.min(0.26, 0.05 + zz * 0.014) * (i ? 1 : 0);
          m.visible = true;
          m.geometry = gefaerbt(m, t.stil);
          m.position.set(x + Math.cos(w) * weit, y + Math.sin(w) * weit, 0.15 + (i % 2) * 0.12);
          m.rotation.set(zz * 0.3 + i, 0, Math.atan2(g.vy, g.vx) + Math.sin(i * 2.1) * 0.35);
          m.scale.setScalar(i ? 0.36 : 0.62);
        }
        if (dt > 0) {
          t.neu({ x, y, z: 0.1, form: Form.Weich, g0: 1.1, g1: 1.0, dauer: 0.03, glut: 1 }, BERNSTEIN, 0.4);
          t.neu({ x, y, z: 0, vx: g.vx * 0.01, vy: g.vy * 0.01, form: Form.Funke, streck: 7, g0: 0.14, g1: 0.02, dauer: 0.22, glut: 1 }, BERNSTEIN, 0.8);
        }
        continue;
      }
      const koenig = g.art === Wurfding.Koenig, { m, s } = (this.reiter[nr++] ??= this.neuerReiter()), gr = koenig ? 1.5 : 1.02, fuss = y - art.start[1] / 1000;
      m.visible = true;
      m.geometry = this.dinge.get(koenig ? 'koenig' : 'ritter')!;
      m.position.set(x, fuss, koenig ? 0.1 : -0.35);
      m.rotation.y = r > 0 ? -0.16 : Math.PI + 0.16;
      m.scale.setScalar(gr);
      s.uniforms.uZeit!.value = zeit + g.wer + nr * 0.37;
      s.uniforms.uDa!.value = Math.min(1, zz / 9) * Math.min(1, (art.dauer - zz) / 12) * (koenig ? 1 : 0.9);
      s.uniforms.uGold!.value = koenig ? 1 : 0;
      s.uniforms.uEigen!.value = t.stil ? 1 : 0;
      if (t.stil) { (s.uniforms.uTon!.value as Color).copy(koenig ? t.stil.zweite : t.stil.haupt).multiplyScalar(0.16); (s.uniforms.uKante!.value as Color).copy(koenig ? t.stil.haupt : t.stil.zweite).multiplyScalar(0.55); }
      if (dt <= 0) continue;
      // Nebelschleppe, Hufstaub und ein Funke an der Lanzenspitze
      if (Math.random() < dt * 40) t.neu({ x: x - r * 0.9 * gr, y: fuss + (0.5 + Math.random()) * gr, z: -0.5, vx: g.vx * 0.012, vy: 0.4, form: Form.Staub, zug: 1.5, g0: 0.4 * gr, g1: 1.1 * gr, dauer: 0.5, vd: 1 }, koenig ? BERNSTEIN : NEBEL, 0.16);
      if (Math.random() < dt * 30) t.neu({ x: x + r * (Math.random() - 0.5), y: fuss + 0.08, z: 0.2, vx: -r * 1.5, vy: 1.5 + Math.random() * 2, form: Form.Funke, streck: 4, zug: 2, schwer: 9, g0: 0.09, g1: 0.02, dauer: 0.35, glut: 1 }, koenig ? WEISSGOLD : BERNSTEIN, 0.9);
      t.neu({ x: x + r * 2.05 * gr, y: fuss + 1.62 * gr, z: 0.1, form: Form.Weich, g0: 0.55 * gr, g1: 0.5 * gr, dauer: 0.03, glut: 1 }, BERNSTEIN, 0.5 * s.uniforms.uDa!.value);
    }
    t.stil = null;
    for (let i = nr; i < this.reiter.length; i++) this.reiter[i]!.m.visible = false;
    for (let i = ns; i < this.splitter.length; i++) this.splitter[i]!.visible = false;
    if (dt <= 0) return;
    z.kaempfer.forEach((k, i) => {
      const f = figuren[i];
      if (f?.name !== 'sojina' || k.lage !== Lage.Angriff || k.starre > 0) return;
      const x = k.x / 1000, y = k.y / 1000;
      if (k.angriff === Schlag.SpezialStand && k.zeit >= 4 && k.zeit <= 25) {
        // Haltung: Ein Glanz läuft die Klinge hinauf, darum liegt ein feiner Ring. So sieht der Gegner, dass er warten muss
        const u = (k.zeit - 4) / 21, m = f.ort('griff', 0.15 + 0.85 * u, this.p);
        t.neu({ x: m.x, y: m.y, z: m.z + 0.2, form: Form.Weich, g0: 0.26, g1: 0.16, dauer: 0.10, glut: 1 }, WEISSGOLD, 0.6);
        if (k.zeit % 11 === 0 && Math.random() < dt * 40) this.ring(x + k.blick * 0.2, y + 1.15, 2.1, 0.28, BERNSTEIN, 0.22, 0.75);
      }
      if (k.angriff === Schlag.SpezialSeite && k.zeit >= 11 && k.zeit <= 22) {
        const m = f.ort('griff', 1.0, this.p);
        if (k.zeit % 4 === 0) t.neu({ x: m.x, y: m.y, z: 0.2, form: Form.Ring, dreh: 0, streck: 0.35, g0: 0.25, g1: 0.75, dauer: 0.16, glut: 0.9 }, BERNSTEIN, 0.45);
        for (let n = 0; n < 2; n++) t.neu({ x: m.x - k.blick * Math.random() * 1.6, y: m.y + (Math.random() - 0.5) * 0.7, z: 0, vx: -k.blick * 5, vy: 0.001, form: Form.Funke, streck: 16, g0: 0.12, g1: 0.02, dauer: 0.18, glut: 0.9 }, STAHL, 0.6);
      }
      if (k.angriff === Schlag.Super && k.zeit > 8 && k.zeit < 29) {
        t.stil = f.superstil;
        const m = f.ort('griff', 1.0, this.p), u = (k.zeit - 8) / 20;
        t.neu({ x: m.x, y: m.y, z: 0.2, form: Form.Weich, g0: 0.6 + 1.8 * u, g1: 0.5 + 1.6 * u, dauer: 0.035, glut: 1 }, BERNSTEIN, 0.6);
        const w = Math.random() * 6.283, d = 1.2 + Math.random();
        t.neu({ x: m.x + Math.cos(w) * d, y: m.y + Math.sin(w) * d, z: 0.1, vx: -Math.cos(w) * d * 4, vy: -Math.sin(w) * d * 4, form: Form.Funke, streck: 7, g0: 0.10, g1: 0.02, dauer: 0.24, glut: 1 }, Math.random() < 0.5 ? NEBEL : BERNSTEIN, 0.9);
        t.stil = null;
      }
    });
  }
  private readonly p = new Vector3();
}
