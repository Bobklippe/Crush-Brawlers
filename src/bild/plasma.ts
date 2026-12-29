import { AdditiveBlending, Color, Group, Mesh, MeshBasicMaterial, ShaderMaterial, SphereGeometry, Vector3 } from 'three';
import { einstellungen } from '../einstellungen';
import { GESCHOSSE, Schlag, Wurfding } from '../regeln/angriffe';
import { Lage, type Ereignis, type Kaempfer, type Zustand } from '../regeln/spiel';
import { Form, type Teilchensystem } from './effekte';
import { TUERKIS, TUERKISHELL } from './exo';
import type { FigurBild } from './figur';
import { EBENE_WEICH } from './licht';

type Wucht = { x: number; y: number; welle: number; ruck: number; licht?: Color; hell?: number; dauer?: number };
const KERN = new Color(2.6, 5, 4.7), RAUCH = new Color(0.16, 0.20, 0.23);

/** Brodelnde Oberfläche: helle Körner, dunkle Flecken, am Rand glüht sie auf. */
const sonnenstoff = () => new ShaderMaterial({
  uniforms: { uZeit: { value: 0 } },
  vertexShader: 'varying vec3 vP, vN, vV; void main() { vP = position; vec4 w = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-w.xyz); gl_Position = projectionMatrix * w; }',
  fragmentShader: `uniform float uZeit; varying vec3 vP, vN, vV;
    float korn(vec3 p) { return sin(p.x + sin(p.y * 1.3 + uZeit)) * sin(p.y * 1.1 + sin(p.z * 1.2 - uZeit * 0.8)) * sin(p.z + sin(p.x * 1.4 + uZeit * 0.6)); }
    void main() {
      float n = korn(vP * 4.0 + uZeit * 0.4) + 0.55 * korn(vP * 9.0 - uZeit * 0.7) + 0.3 * korn(vP * 19.0 + uZeit);
      float glut = smoothstep(-0.55, 0.85, n), rand = 1.0 - max(dot(normalize(vN), normalize(vV)), 0.0);
      vec3 c = mix(vec3(0.0, 0.16, 0.20), vec3(0.03, 1.15, 1.02), glut);
      c = mix(c, vec3(1.9, 3.6, 3.3), smoothstep(0.70, 1.0, glut));
      c += vec3(0.05, 1.3, 1.15) * pow(rand, 2.2);
      gl_FragColor = vec4(c, 1.0);
    }`,
});

/** Beepbobs Plasma: Schuss, kleine Sonne, Bodenwellen des Stampfers und das Mündungsfeuer nach oben. */
export class Plasmabild {
  readonly gruppe = new Group();
  private readonly bolzen: Mesh[] = [];
  private readonly sonnen: { kern: Mesh; huelle: Mesh }[] = [];
  /** So weit lag die echte Mündung beim Abschuss neben dem Punkt aus den Regeln. */
  private readonly versatz: Vector3[] = [];
  private readonly schon: number[] = [];
  private readonly kugel = new SphereGeometry(1, 20, 14);
  private readonly p = new Vector3();

  constructor(private readonly teilchen: Teilchensystem) {
    // Im Voraus, damit beim ersten Schuss nichts stockt
    for (let i = 0; i < 2; i++) this.bolzen.push(this.netz(TUERKISHELL, 0.9));
    this.sonnen.push(this.sonne());
  }
  private netz(farbe: Color, deckt: number): Mesh {
    const m = new Mesh(this.kugel, new MeshBasicMaterial({ color: farbe, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: deckt }));
    m.layers.set(EBENE_WEICH);
    m.renderOrder = 78;
    m.visible = m.frustumCulled = false;
    this.gruppe.add(m);
    return m;
  }
  private sonne(): { kern: Mesh; huelle: Mesh } {
    const kern = this.netz(KERN, 1), huelle = this.netz(new Color(0.01, 0.30, 0.27), 0.5);
    kern.material = sonnenstoff();
    return { kern, huelle };
  }
  private ring(x: number, y: number, g: number, dauer: number, f: Color, a = 0.85, streck = 1, dreh = 0): void {
    this.teilchen.neu({ x, y, z: 0.45, form: Form.Ring, dreh, streck, g0: g * 0.2, g1: g, dauer, glut: 0.9 }, f, a);
  }

  ereignis(e: Ereignis, k: Kaempfer, f: FigurBild | undefined): Wucht | null {
    const t = this.teilchen, r = einstellungen.ruhig, x = k.x / 1000, y = k.y / 1000;
    if (e.art === 'geworfen') {
      if (e.was === Wurfding.Welle) return null;
      const sonne = e.was === Wurfding.Sonne, start = GESCHOSSE[e.was]!.start, m = f?.exo ? f.exo.muendung(this.p, 0.1) : this.p.set(x + k.blick * start[0] / 1000, y + start[1] / 1000, 0);
      (this.versatz[e.wer] ??= new Vector3()).set(m.x - (x + k.blick * start[0] / 1000), m.y - (y + start[1] / 1000), 0).clampLength(0, 0.9);
      const stark = sonne ? 2 : 0.8 + k.ladung * 0.015;
      t.neu({ x: m.x, y: m.y, z: 0.5, form: Form.Weich, g0: 1.7 * stark, g1: 0.8, dauer: 0.10, glut: 1 }, TUERKIS, r ? 0.15 : 0.4);
      this.ring(m.x, m.y, 2.2 * stark, 0.22, TUERKIS, 0.85, 0.42);
      for (let i = 0; i < 9 * stark; i++) t.neu({ x: m.x, y: m.y, z: 0.3, vx: k.blick * (5 + Math.random() * 9), vy: (Math.random() - 0.5) * 6, form: Form.Funke, streck: 8, zug: 4, g0: 0.09, g1: 0.02, dauer: 0.2, glut: 1 }, i % 2 ? TUERKISHELL : TUERKIS, 1);
      for (const s of [-1, 1]) t.neu({ x: m.x - k.blick * 0.5, y: m.y + 0.1, z: 0.1, vx: -k.blick * 1.5, vy: s * 1.4 + 0.6, form: Form.Staub, zug: 3, g0: 0.2, g1: 0.7 * stark, dauer: 0.45, vd: 2 }, RAUCH, 0.4);
      if (!sonne) return { x: m.x, y: m.y, welle: k.ladung > 20 ? 0.014 : 0, ruck: 0.02 + k.ladung * 0.002, licht: TUERKIS, hell: 0.5 + k.ladung * 0.015, dauer: 0.2 };
      t.staub(x - k.blick * 0.4, y, 22, 1.8, -k.blick);
      if (!r) t.streifen(m.x, m.y, 14, TUERKIS, 0.8, 0.22);
      return { x: m.x, y: m.y, welle: 0.035, ruck: 0.28, licht: TUERKIS, hell: 2, dauer: 0.6 };
    }
    if (e.art === 'geschossEnde') {
      const gx = e.x / 1000, gy = e.y / 1000;
      if (e.was === Wurfding.Welle || e.was === Wurfding.Sonne) return null;
      t.funken(gx, gy, e.wie === 1 ? 7 : 18, TUERKISHELL, e.wie === 1 ? 2 : 7);
      if (e.wie === 1) return null;
      this.ring(gx, gy, 2.2, 0.22, TUERKIS);
      t.neu({ x: gx, y: gy, z: 0.4, form: Form.Weich, g0: 1.6, g1: 0.6, dauer: 0.12, glut: 1 }, TUERKIS, r ? 0.2 : 0.6);
      return { x: gx, y: gy, welle: 0.006, ruck: 0.03, licht: TUERKIS, hell: 0.6 };
    }
    if (e.art === 'knall') {
      const gx = e.x / 1000, gy = e.y / 1000;
      if (!r) t.neu({ x: gx, y: gy, z: 0.55, form: Form.Weich, g0: 4.2, g1: 5.4, dauer: 0.09, glut: 1 }, TUERKISHELL, 0.4);
      t.feuer(gx, gy, 1.35, TUERKIS, 0.75, 9);
      this.ring(gx, gy, 6.2, 0.34, TUERKIS, 0.7); this.ring(gx, gy, 4.2, 0.26, KERN, 0.8); this.ring(gx, gy, 7, 0.5, TUERKIS, 0.4, 3.2, 0.3);
      for (let i = 0; i < 46; i++) { const w = Math.random() * 6.28, v = 5 + Math.random() * 13; t.neu({ x: gx, y: gy, z: 0.3, vx: Math.cos(w) * v, vy: Math.sin(w) * v, form: Form.Funke, zug: 2.6, streck: 8, g0: 0.13, g1: 0.02, dauer: 0.35 + Math.random() * 0.4, glut: 1 }, i % 3 ? TUERKIS : KERN, 1); }
      for (let i = 0; i < 10; i++) { const w = i * 0.63, v = 2 + Math.random() * 3; t.neu({ x: gx, y: gy, z: -0.6, vx: Math.cos(w) * v, vy: Math.sin(w) * v, form: Form.Staub, zug: 2.5, g0: 0.7, g1: 2.2, dauer: 0.8, vd: 1 }, RAUCH, 0.5); }
      t.glut(gx, gy, 24, TUERKIS, 1.4);
      if (!r) t.streifen(gx, gy, 20, TUERKIS, 0.7, 0.24);
      return { x: gx, y: gy, welle: 0.05, ruck: 0.38, licht: TUERKIS, hell: 2.6, dauer: 0.6 };
    }
    if (e.art === 'hub') {
      // Raketenstart: Abgas schlägt auf den Boden und läuft nach beiden Seiten
      for (const s of [-1, 1]) for (let i = 0; i < 7; i++) t.neu({ x: x + s * 0.2, y: y + 0.1, z: -0.2, vx: s * (3 + i * 1.3), vy: 0.6 + Math.random() * 1.4, form: Form.Staub, zug: 3.5, g0: 0.35, g1: 1.25, dauer: 0.5 + i * 0.03, vd: s * 2 }, RAUCH, 0.5);
      this.ring(x, y + 0.1, 1.1, 0.3, TUERKIS, 0.9, 4);
      t.funken(x, y + 0.2, 18, TUERKISHELL, 6);
      return { x, y, welle: 0.022, ruck: 0.14, licht: TUERKIS, hell: 1.1, dauer: 0.4 };
    }
    if (e.art === 'flug') { this.ring(x, y - 0.05, 0.8, 0.22, TUERKIS, 0.8, 3.4); return null; }
    return null;
  }

  schritt(dt: number, zeit: number, z: Zustand, a: number, figuren: readonly FigurBild[]): void {
    const t = this.teilchen;
    let nb = 0, ns = 0;
    for (const g of z.geschosse) {
      const art = GESCHOSSE[g.art];
      if (!art || g.art < Wurfding.Plasma) continue;
      const zz = g.zeit - 1 + a, r = Math.sign(g.vx) || 1, v = this.versatz[g.wer], nah = v ? Math.max(0, 1 - zz / 9) : 0;
      const x = (g.x - g.vx * (1 - a)) / 1000 + (v ? v.x * nah : 0), y = g.y / 1000 + (v ? v.y * nah : 0);
      if (g.art === Wurfding.Plasma) {
        const m = (this.bolzen[nb++] ??= this.netz(TUERKISHELL, 0.9)), gr = g.gross / 100, rest = Math.min(1, (art.dauer - zz) / 5), puls = 1 + 0.1 * Math.sin(zz * 2.3);
        m.visible = true;
        m.position.set(x, y, 0.1);
        m.scale.set(0.30 * gr, 0.09 * gr * puls * rest, 0.09 * gr * puls * rest);
        if (dt <= 0) continue;
        t.neu({ x, y, z: 0.2, form: Form.Weich, g0: 1.05 * gr * rest, g1: 1.0 * gr * rest, dauer: 0.03, glut: 1 }, TUERKIS, 0.34);
        t.neu({ x: x - r * 0.35 * gr, y, z: 0, vx: g.vx * 0.02, vy: 0.001, form: Form.Funke, streck: 9, g0: 0.17 * gr, g1: 0.03, dauer: 0.16, glut: 1 }, TUERKIS, 0.9 * rest);
        if (gr > 1.35 && g.zeit % 4 === 0) this.ring(x, y, 1.1 * gr, 0.2, TUERKIS, 0.6, 0.4);
      } else if (g.art === Wurfding.Sonne) {
        const s = (this.sonnen[ns++] ??= this.sonne()), auf = Math.min(1, 0.35 + zz / 14), g0 = 0.78 * auf * (1 + 0.035 * Math.sin(zeit * 23)), eng = art.dauer - g.zeit < 24 ? 1 + 0.07 * Math.sin(zeit * 60) : 1;
        for (const [m, w] of [[s.kern, 0.9], [s.huelle, 1.12]] as const) { m.visible = true; m.position.set(x, y, 0); m.scale.setScalar(g0 * w * eng); m.rotation.y = zeit * 1.6; }
        (s.kern.material as ShaderMaterial).uniforms.uZeit!.value = zeit * 3;
        if (dt <= 0) continue;
        t.neu({ x, y, z: -0.5, form: Form.Weich, g0: 3.6 * auf, g1: 3.5 * auf, dauer: 0.03, glut: 1 }, TUERKIS, 0.20);
        // Protuberanzen: Bögen lösen sich vom Rand, dahinter ein Schweif
        for (let i = 0; i < 3; i++) {
          const w = zeit * 5 + i * 2.09 + Math.random() * 0.6;
          t.neu({ x: x + Math.cos(w) * g0, y: y + Math.sin(w) * g0, z: 0.3, vx: Math.cos(w + 1.3) * 3.4 + g.vx * 0.04, vy: Math.sin(w + 1.3) * 3.4, form: Form.Funke, streck: 6, zug: 2, g0: 0.13, g1: 0.02, dauer: 0.26, glut: 1 }, i ? TUERKIS : KERN, 0.9);
        }
        t.neu({ x: x - r * g0 * 0.6, y: y + (Math.random() - 0.5) * g0, z: -0.4, vx: g.vx * 0.01, form: Form.Feuer, zug: 2, g0: 0.7 * auf, g1: 0.2, dauer: 0.35, vd: 2 }, TUERKIS, 0.5);
        if (g.zeit % 10 === 0) this.ring(x, y, 2.6, 0.24, TUERKIS, 0.5);
      } else if (dt > 0) {
        // Welle: ein Kamm aus Plasmaflammen läuft über den Boden
        const rest = Math.min(1, (art.dauer - zz) / 8), fuss = g.y / 1000 - art.start[1] / 1000;
        t.neu({ x, y: fuss + 0.3, z: 0.1, vx: g.vx * 0.02, vy: 2.4, form: Form.Feuer, zug: 3, g0: 0.75 * rest, g1: 0.25, dauer: 0.22, vd: 1 }, TUERKIS, 0.8);
        t.neu({ x: x - r * 0.2, y: fuss + 0.12, z: 0.3, vx: -r * 0.6, vy: 3.4 + Math.random() * 3, form: Form.Funke, streck: 9, zug: 2, g0: 0.12, g1: 0.02, dauer: 0.22, glut: 1 }, TUERKISHELL, 0.9 * rest);
        t.neu({ x, y: fuss + 0.2, z: 0.2, form: Form.Weich, g0: 1.3 * rest, g1: 1.2 * rest, dauer: 0.03, glut: 1 }, TUERKIS, 0.4);
      }
    }
    for (let i = nb; i < this.bolzen.length; i++) this.bolzen[i]!.visible = false;
    for (let i = ns; i < this.sonnen.length; i++) this.sonnen[i]!.kern.visible = this.sonnen[i]!.huelle.visible = false;

    // Kinnhaken der Kanone: Die Mündung zündet nach oben
    z.kaempfer.forEach((k, i) => {
      const f = figuren[i], oben = k.lage === Lage.Angriff && (k.angriff === Schlag.LuftHoch || k.angriff === Schlag.WuchtHoch) && k.laedt === 0, w = f?.werte.angriffe[k.angriff];
      if (!f?.exo || !oben || !w) { this.schon[i] = -1; return; }
      if (this.schon[i] === k.angriff || k.zeit < w.anlauf || dt <= 0) return;
      this.schon[i] = k.angriff;
      const m = f.exo.muendung(this.p, 0.05), g = k.angriff === Schlag.WuchtHoch ? 1.25 + k.ladung * 0.008 : 0.75;
      t.neu({ x: m.x, y: m.y + 0.4 * g, z: 0.4, form: Form.Weich, g0: 2.0 * g, g1: 0.9 * g, dauer: 0.12, glut: 1 }, TUERKIS, einstellungen.ruhig ? 0.2 : 0.55);
      for (let n = 0; n < 16 * g; n++) t.neu({ x: m.x, y: m.y, z: 0.3, vx: (Math.random() - 0.5) * 5 * g, vy: (4 + Math.random() * 9) * g, form: Form.Funke, streck: 9, zug: 5, g0: 0.14 * g, g1: 0.02, dauer: 0.22, glut: 1 }, n % 3 ? TUERKIS : KERN, 1);
      for (let n = 0; n < 4; n++) t.neu({ x: m.x, y: m.y + n * 0.22 * g, z: 0.1, vy: 5 * g, form: Form.Feuer, zug: 5, g0: (0.75 - n * 0.12) * g, g1: 0.2, dauer: 0.2, vd: 2 }, TUERKIS, 0.8);
      this.ring(m.x, m.y + 0.15, 1.0 * g, 0.2, TUERKIS, 0.8, 2.6);
    });
  }
}
