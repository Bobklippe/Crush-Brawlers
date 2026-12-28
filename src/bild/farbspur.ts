import { BufferAttribute, BufferGeometry, Color, CustomBlending, AddEquation, DoubleSide, DynamicDrawUsage, Mesh, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial, Vector3 } from 'three';
import { EBENE_WEICH, gemeinsam } from './licht';

const PUNKTE = 30, DAUER = 0.42;
interface Punkt { x: number; y: number; kraft: number; alter: number; weg: number }

/** Ein gemaltes Band in der Spielerfarbe, das jeder schnellen Bewegung folgt. Im Stehen ist nichts zu sehen. */
export class Farbspur {
  readonly netz: Mesh;
  private readonly punkte: Punkt[] = [];
  private readonly ort = new BufferAttribute(new Float32Array(PUNKTE * 6), 3).setUsage(DynamicDrawUsage) as BufferAttribute;
  private readonly wert = new BufferAttribute(new Float32Array(PUNKTE * 8), 4).setUsage(DynamicDrawUsage) as BufferAttribute;
  private readonly geo = new BufferGeometry();
  private weg = 0;

  constructor(farbe: Color, private readonly breit: number) {
    this.geo.setAttribute('position', this.ort);
    this.geo.setAttribute('wert', this.wert);
    const index: number[] = [];
    for (let i = 0; i < PUNKTE - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    this.geo.setIndex(index);
    this.netz = new Mesh(this.geo, new ShaderMaterial({
      uniforms: { f: { value: farbe }, uPinsel: gemeinsam.uPinsel }, side: DoubleSide, transparent: true, depthWrite: false,
      blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec4 wert; varying vec4 w; void main(){ w=wert; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      // w: quer (-1..1), Kraft, zurückgelegter Weg, Alter 0..1
      fragmentShader: `varying vec4 w; uniform vec3 f; uniform sampler2D uPinsel;
        void main(){ float n=texture2D(uPinsel,vec2(w.z*.10,w.x*.42+.3)).r, borste=texture2D(uPinsel,vec2(w.z*.05+.5,w.x*1.7)).r;
          float rand=smoothstep(1.,.45,abs(w.x)+(n-.5)*.9), faser=smoothstep(.30+w.w*.36,.62+w.w*.30,borste*.55+n*.45+.12);
          float a=rand*faser*w.y*(1.-w.w)*.66; if(a<.004) discard;
          gl_FragColor=vec4(f*(.42+.40*smoothstep(.5,.0,abs(w.x)))*a,a*.72); }`,
    }));
    this.netz.frustumCulled = false;
    this.netz.renderOrder = 61;
    this.netz.matrixAutoUpdate = false;
    this.netz.visible = false;
    this.netz.layers.set(EBENE_WEICH);
  }

  /** `kraft` 0 bis 1, je nach Tempo. `dt` 0 hält das Band beim Trefferstillstand fest. */
  schritt(dt: number, mitte: Vector3, kraft: number): void {
    const p = this.punkte;
    for (const q of p) q.alter += dt;
    while (p[0] && p[0].alter > DAUER) p.shift();
    const l = p[p.length - 1], d = l ? Math.hypot(mitte.x - l.x, mitte.y - l.y) : 1;
    if (l && d > 2.4) p.length = 0;   // versetzt, nicht gelaufen
    if (d > 0.10 && (kraft > 0 || l && l.kraft > 0)) {
      const q = p.length >= PUNKTE ? p.shift()! : { x: 0, y: 0, kraft: 0, alter: 0, weg: 0 };
      this.weg += Math.min(d, 1);
      q.x = mitte.x; q.y = mitte.y; q.kraft = kraft; q.alter = 0; q.weg = this.weg;
      p.push(q);
    }
    const n = p.length;
    this.netz.visible = n > 2;
    if (n < 3) return;
    for (let i = 0; i < n; i++) {
      const a = p[Math.max(0, i - 2)]!, b = p[Math.min(n - 1, i + 2)]!, q = p[i]!;
      const lang = Math.hypot(b.x - a.x, b.y - a.y) || 1, alt = q.alter / DAUER;
      const r = this.breit * (1 - 0.55 * alt), nx = -(b.y - a.y) / lang * r, ny = (b.x - a.x) / lang * r;
      const k = q.kraft * Math.min(1, i / 3);
      this.ort.setXYZ(i * 2, q.x + nx, q.y + ny, -0.35);
      this.ort.setXYZ(i * 2 + 1, q.x - nx, q.y - ny, -0.35);
      this.wert.setXYZW(i * 2, 1, k, q.weg, alt);
      this.wert.setXYZW(i * 2 + 1, -1, k, q.weg, alt);
    }
    this.geo.setDrawRange(0, (n - 1) * 6);
    this.ort.needsUpdate = this.wert.needsUpdate = true;
  }

  leere(): void { this.punkte.length = 0; this.netz.visible = false; }
  raeumeAuf(): void { this.geo.dispose(); (this.netz.material as ShaderMaterial).dispose(); }
}
