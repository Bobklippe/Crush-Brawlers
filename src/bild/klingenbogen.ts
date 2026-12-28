import { AddEquation, BufferAttribute, BufferGeometry, Color, CustomBlending, DoubleSide, DynamicDrawUsage, Mesh, OneFactor, ShaderMaterial, Vector3 } from 'three';
import { EBENE_WEICH } from './licht';

const PUNKTE = 26, TEILE = 3, SCHNITTE = (PUNKTE - 1) * TEILE + 1, DAUER = 0.15;
interface Probe { a: Vector3; i: Vector3; alter: number }

/** Leuchtender Bogen hinter Hammer, Faust oder Fuß. Zwischen den Einzelbildern wird rund gerechnet. */
export class Klingenbogen {
  readonly netz: Mesh;
  private readonly proben: Probe[] = [];
  private readonly ort = new BufferAttribute(new Float32Array(SCHNITTE * 6), 3).setUsage(DynamicDrawUsage) as BufferAttribute;
  private readonly wert = new BufferAttribute(new Float32Array(SCHNITTE * 4), 2).setUsage(DynamicDrawUsage) as BufferAttribute;
  private readonly geo = new BufferGeometry();
  private readonly t = new Vector3();

  constructor(farbe: Color) {
    this.geo.setAttribute('position', this.ort);
    this.geo.setAttribute('wert', this.wert);
    const index: number[] = [];
    for (let i = 0; i < SCHNITTE - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    this.geo.setIndex(index);
    this.geo.setDrawRange(0, 0);
    this.netz = new Mesh(this.geo, new ShaderMaterial({
      uniforms: { f: { value: farbe } }, side: DoubleSide, transparent: true, depthWrite: false,
      blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor,
      vertexShader: 'attribute vec2 wert; varying vec2 w; void main(){ w=wert; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 w; uniform vec3 f; void main(){ float k=pow(clamp(w.x,0.,1.),2.4)*max(w.y,0.); float kante=smoothstep(.80,.97,w.x); gl_FragColor=vec4((f*.75*k+(f*.55+vec3(1.0,.9,.8))*kante*w.y*w.y)*smoothstep(1.,.985,w.x),1.); }',
    }));
    this.netz.frustumCulled = false;
    this.netz.renderOrder = 78;
    this.netz.layers.set(EBENE_WEICH);
  }

  /** `dt` 0 hält den Bogen beim Trefferstillstand fest. */
  schritt(dt: number, aussen: Vector3 | null, innen: Vector3 | null): void {
    for (const p of this.proben) p.alter += dt;
    while (this.proben[0] && this.proben[0].alter > DAUER) this.proben.shift();
    if (aussen && innen) {
      const l = this.proben[this.proben.length - 1];
      if (!l || l.a.distanceToSquared(aussen) > 0.0009) {
        const p = this.proben.length >= PUNKTE ? this.proben.shift()! : { a: new Vector3(), i: new Vector3(), alter: 0 };
        p.a.copy(aussen); p.i.copy(innen); p.alter = 0;
        this.proben.push(p);
      }
    }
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
        const kraft = Math.max(0, 1 - alt / DAUER) * Math.min(1, (j + u) / 1.5);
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
