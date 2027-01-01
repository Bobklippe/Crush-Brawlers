import { AddEquation, BufferAttribute, BufferGeometry, Color, CustomBlending, DoubleSide, DynamicDrawUsage, Mesh, OneFactor, ShaderMaterial, Vector3 } from 'three';
import { EBENE_WEICH } from './licht';
import type { Stil } from './spurstil';

const PUNKTE = 40, TEILE = 3, SCHNITTE = (PUNKTE - 1) * TEILE + 1, DAUER = 0.15;
interface Probe { a: Vector3; i: Vector3; alter: number; kraft: number }

/** Leuchtender Bogen hinter Hammer, Faust oder Fuß. Zwischen den Einzelbildern wird rund gerechnet. */
export class Klingenbogen {
  readonly netz: Mesh;
  private readonly proben: Probe[] = [];
  private readonly ort = new BufferAttribute(new Float32Array(SCHNITTE * 6), 3).setUsage(DynamicDrawUsage) as BufferAttribute;
  private readonly wert = new BufferAttribute(new Float32Array(SCHNITTE * 4), 2).setUsage(DynamicDrawUsage) as BufferAttribute;
  private readonly geo = new BufferGeometry();
  private readonly t = new Vector3();

  /** `stil` färbt den Bogen, innen der erste Ton, an der Kante der zweite. */
  constructor(farbe: Color, stil: Stil | null = null) {
    this.geo.setAttribute('position', this.ort);
    this.geo.setAttribute('wert', this.wert);
    const index: number[] = [];
    for (let i = 0; i < SCHNITTE - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    this.geo.setIndex(index);
    this.geo.setDrawRange(0, 0);
    this.netz = new Mesh(this.geo, new ShaderMaterial({
      uniforms: { f: { value: farbe }, rand: { value: farbe } }, side: DoubleSide, transparent: true, depthWrite: false,
      blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor,
      vertexShader: 'attribute vec2 wert; varying vec2 w; void main(){ w=wert; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 w; uniform vec3 f, rand; void main(){ float k=pow(clamp(w.x,0.,1.),1.5)*max(w.y,0.); float kante=smoothstep(.80,.97,w.x); gl_FragColor=vec4((f*.75*k+rand*kante*w.y*w.y)*smoothstep(1.,.985,w.x),1.); }',
    }));
    this.faerbe(farbe, stil);
    this.netz.frustumCulled = false;
    this.netz.renderOrder = 78;
    this.netz.layers.set(EBENE_WEICH);
  }

  /** Andere Farbe, ohne neu zu bauen. */
  faerbe(farbe: Color, stil: Stil | null): void {
    const u = (this.netz.material as ShaderMaterial).uniforms;
    u.f!.value = stil?.haupt ?? farbe;
    u.rand!.value = stil ? stil.zweite.clone().multiplyScalar(0.62) : farbe.clone().multiplyScalar(0.55).add(new Color(1, 0.9, 0.8));
  }

  /** `dt` 0 hält den Bogen beim Trefferstillstand fest. Die Helligkeit folgt dem Tempo der Spitze: Kommt die Waffe zur Ruhe, läuft der Bogen an ihr aus. `staerke` blendet Ausholen und Zurücknehmen weg. */
  schritt(dt: number, aussen: Vector3 | null, innen: Vector3 | null, staerke = 1): void {
    for (const p of this.proben) p.alter += dt;
    while (this.proben[0] && this.proben[0].alter > DAUER) this.proben.shift();
    if (aussen && innen) {
      const l = this.proben[this.proben.length - 1];
      if (!l || l.a.distanceToSquared(aussen) > 0.0009) {
        const p = this.proben.length >= PUNKTE ? this.proben.shift()! : { a: new Vector3(), i: new Vector3(), alter: 0, kraft: 0 };
        const tempo = l && dt > 0 ? l.a.distanceTo(aussen) / Math.max(dt, l.alter) : 0, soll = Math.min(1, Math.max(0, (tempo - 3) / 9)) * staerke;
        p.a.copy(aussen); p.i.copy(innen); p.alter = 0; p.kraft = l ? l.kraft + (soll - l.kraft) * 0.6 : 0;
        this.proben.push(p);
      }
    }
    this.neu = aussen ? this.neu + 1 : 0;
    this.male();
  }
  /** Proben seit dem letzten Bild. Nach dem Atmen und Vorbeugen rücken sie dorthin, wo die Waffe wirklich ist. */
  private neu = 0;
  beginne(): void { this.neu = 0; }
  ruecke(aussen: Vector3, innen: Vector3): void {
    for (const p of this.proben.slice(-Math.max(1, Math.min(this.neu, this.proben.length)))) { p.a.add(aussen); p.i.add(innen); }
    this.male();
  }

  private male(): void {
    const n = this.proben.length;
    this.netz.visible = n > 1;
    if (n < 2) return;
    let s = 0;
    const rund = (k: 'a' | 'i', j: number, u: number) => {
      const P = (m: number) => this.proben[Math.min(n - 1, Math.max(0, m))]![k];
      const a = P(j - 1), b = P(j), c = P(j + 1), d = P(j + 2), v = u * u, w = v * u;
      const f = (x: number, y: number, z: number, q: number) => 0.5 * (2 * y + (z - x) * u + (2 * x - 5 * y + 4 * z - q) * v + (3 * y - x - 3 * z + q) * w);
      return this.t.set(f(a.x, b.x, c.x, d.x), f(a.y, b.y, c.y, d.y), f(a.z, b.z, c.z, d.z));
    };
    for (let j = 0; j < n - 1; j++) {
      for (let q = 0; q < TEILE + (j === n - 2 ? 1 : 0); q++) {
        const u = q / TEILE;
        const alt = this.proben[j]!.alter * (1 - u) + this.proben[j + 1]!.alter * u;
        const kraft = Math.max(0, 1 - alt / DAUER) * Math.min(1, (j + u) / 1.5) * (this.proben[j]!.kraft * (1 - u) + this.proben[j + 1]!.kraft * u);
        const i = rund('i', j, u);
        this.ort.setXYZ(s * 2, i.x, i.y, i.z);
        this.wert.setXY(s * 2, 0, kraft);
        const a = rund('a', j, u);
        this.ort.setXYZ(s * 2 + 1, a.x, a.y, a.z);
        this.wert.setXY(s * 2 + 1, 1, kraft);
        s++;
      }
    }
    this.geo.setDrawRange(0, (s - 1) * 6);
    this.ort.needsUpdate = this.wert.needsUpdate = true;
  }

  leere(): void { this.proben.length = 0; this.netz.visible = false; }
}
