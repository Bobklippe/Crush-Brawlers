import { AdditiveBlending, Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry, Vector3 } from 'three';
import { einstellungen } from '../einstellungen';
import { GESCHOSSE, Schlag, Wurfding } from '../regeln/angriffe';
import type { Arena } from '../regeln/arena';
import { strahlWeite } from '../regeln/geschosse';
import { STRAHL } from '../regeln/werte';
import { Lage, type Ereignis, type Kaempfer, type Zustand } from '../regeln/spiel';
import { Form, type Teilchensystem } from './effekte';
import { TUERKIS, TUERKISHELL } from './exo';
import type { FigurBild } from './figur';
import { EBENE_WEICH } from './licht';
import { toene } from './spurstil';

type Wucht = { x: number; y: number; welle: number; ruck: number; licht?: Color; hell?: number; dauer?: number };
const TON = new Color(0.02, 0.95, 0.84), KERN = new Color(2.6, 5, 4.7), RAUCH = new Color(0.16, 0.20, 0.23);

/** Der Dauerstrahl: weißer Kern, türkise Hülle, durch die Wirbel nach vorn jagen, und flackernde Ränder. `uv.x` läuft in Metern. */
const strahlstoff = () => new ShaderMaterial({
  uniforms: { uZeit: { value: 0 }, uLang: { value: 1 }, uKraft: { value: 0 }, uTon: { value: TON.clone() } },
  transparent: true, blending: AdditiveBlending, depthWrite: false,
  vertexShader: 'uniform float uLang; varying vec2 vQ; void main() { vQ = vec2(uv.x * uLang, uv.y * 2.0 - 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float uZeit, uLang, uKraft; uniform vec3 uTon; varying vec2 vQ;
    float welle(vec2 p) { return sin(p.x + sin(p.y * 1.7 + p.x * 0.6)) * sin(p.y * 1.3 + sin(p.x * 0.8)); }
    void main() {
      float x = vQ.x, y = vQ.y, lauf = uZeit * 34.0;
      float n = welle(vec2(x * 2.2 - lauf, y * 5.0 + uZeit * 6.0)) + 0.6 * welle(vec2(x * 5.0 - lauf * 1.7, y * 9.0 - uZeit * 9.0));
      // An der Mündung schnürt er sich zusammen, dann füllt er sich
      float dick = mix(0.20, 0.36, smoothstep(0.0, 1.6, x)) * (0.82 + 0.18 * uKraft) * uKraft, r = abs(y) + n * 0.030;
      float kern = smoothstep(dick * 0.66, dick * 0.22, r + n * 0.026), huelle = smoothstep(dick * 1.18, dick * 0.72, r), schein = exp(-pow(abs(y) / max(dick * 1.35, 0.01), 2.0) * 1.6);
      // Zwei Bänder winden sich um den Strahl
      float b1 = smoothstep(0.075, 0.0, abs(y - sin(x * 3.1 - lauf * 0.9) * dick * 1.15)), b2 = smoothstep(0.06, 0.0, abs(y + sin(x * 3.1 - lauf * 0.9 + 0.5) * dick * 1.05));
      vec3 c = uTon * 0.31 * schein + uTon * huelle * (0.70 + 0.55 * n) + (uTon * 0.8 + vec3(0.95)) * kern * (0.85 + 0.25 * n) + (uTon * 1.6 + vec3(0.37)) * (b1 + b2) * 0.38;
      float ende = smoothstep(0.0, 0.25, x) * smoothstep(uLang, uLang - 0.5, x) * smoothstep(1.0, 0.8, abs(y));
      gl_FragColor = vec4(c * ende * uKraft, 1.0);
    }`,
});

/** Beepbobs Plasma: Schuss, Dauerstrahl, Bodenwellen des Stampfers und das Mündungsfeuer nach oben. */
export class Plasmabild {
  readonly gruppe = new Group();
  private readonly bolzen: Mesh[] = [];
  private readonly strahlen: { m: Mesh; s: ShaderMaterial; kraft: number; lang: number; w: number }[] = [];
  private readonly blatt = new PlaneGeometry(1, 1).translate(0.5, 0, 0);
  /** So weit lag die echte Mündung beim Abschuss neben dem Punkt aus den Regeln. */
  private readonly versatz: Vector3[] = [];
  private readonly schon: number[] = [];
  private readonly kugel = new SphereGeometry(1, 20, 14);
  private readonly p = new Vector3();

  constructor(private readonly teilchen: Teilchensystem) {
    // Im Voraus, damit beim ersten Schuss nichts stockt
    for (let i = 0; i < 2; i++) this.bolzen.push(this.netz(TUERKISHELL, 0.9));
    this.strahlen.push(this.strahl());
  }
  private netz(farbe: Color, deckt: number): Mesh {
    const m = new Mesh(this.kugel, new MeshBasicMaterial({ color: farbe, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: deckt }));
    m.layers.set(EBENE_WEICH);
    m.renderOrder = 78;
    m.visible = m.frustumCulled = false;
    this.gruppe.add(m);
    return m;
  }
  private strahl() {
    const s = strahlstoff(), m = new Mesh(this.blatt, s);
    m.layers.set(EBENE_WEICH);
    m.renderOrder = 77;
    m.visible = m.frustumCulled = false;
    this.gruppe.add(m);
    return { m, s, kraft: 0, lang: 1, w: 0 };
  }
  private ring(x: number, y: number, g: number, dauer: number, f: Color, a = 0.85, streck = 1, dreh = 0): void {
    this.teilchen.neu({ x, y, z: 0.45, form: Form.Ring, dreh, streck, g0: g * 0.2, g1: g, dauer, glut: 0.9 }, f, a);
  }

  ereignis(e: Ereignis, k: Kaempfer, f: FigurBild | undefined): Wucht | null {
    const t = this.teilchen, r = einstellungen.ruhig, x = k.x / 1000, y = k.y / 1000;
    if (e.art === 'geworfen') {
      if (e.was === Wurfding.Welle) return null;
      if (e.was === Wurfding.Plasma) f?.exo?.schoss();
      const start = GESCHOSSE[e.was]!.start, m = f?.exo ? f.exo.muendung(this.p, 0.1) : this.p.set(x + k.blick * start[0] / 1000, y + start[1] / 1000, 0);
      (this.versatz[e.wer] ??= new Vector3()).set(m.x - (x + k.blick * start[0] / 1000), m.y - (y + start[1] / 1000), 0).clampLength(0, 0.9);
      const stark = 1.15 + k.ladung * 0.018;
      t.neu({ x: m.x, y: m.y, z: 0.5, form: Form.Weich, g0: 1.7 * stark, g1: 0.8, dauer: 0.10, glut: 1 }, TUERKIS, r ? 0.15 : 0.4);
      this.ring(m.x, m.y, 2.2 * stark, 0.22, TUERKIS, 0.85, 0.42);
      for (let i = 0; i < 9 * stark; i++) t.neu({ x: m.x, y: m.y, z: 0.3, vx: k.blick * (5 + Math.random() * 9), vy: (Math.random() - 0.5) * 6, form: Form.Funke, streck: 8, zug: 4, g0: 0.09, g1: 0.02, dauer: 0.2, glut: 1 }, i % 2 ? TUERKISHELL : TUERKIS, 1);
      for (const s of [-1, 1]) t.neu({ x: m.x - k.blick * 0.5, y: m.y + 0.1, z: 0.1, vx: -k.blick * 1.5, vy: s * 1.4 + 0.6, form: Form.Staub, zug: 3, g0: 0.2, g1: 0.7 * stark, dauer: 0.45, vd: 2 }, RAUCH, 0.4);
      // Feuerzunge aus dem Lauf, Rückstoß wirbelt hinter ihm Staub auf
      for (let i = 0; i < 4; i++) t.neu({ x: m.x + k.blick * i * 0.24 * stark, y: m.y, z: 0.2, vx: k.blick * 6, vy: 0.001, form: Form.Feuer, zug: 5, g0: (0.62 - i * 0.11) * stark, g1: 0.12, dauer: 0.16, vd: 2 }, TUERKIS, 0.85);
      if (k.boden >= 0) t.staub(x - k.blick * 0.4, y, 5 + (k.ladung >> 2), 0.9, -k.blick);
      if (k.ladung > 24 && !r) t.streifen(m.x, m.y, 8, TUERKIS, 0.6, 0.18);
      return { x: m.x, y: m.y, welle: 0.006 + k.ladung * 0.0006, ruck: 0.06 + k.ladung * 0.004, licht: TUERKIS, hell: 0.9 + k.ladung * 0.025, dauer: 0.25 };
    }
    if (e.art === 'strahl') {
      const m = f?.exo ? f.exo.muendung(this.p, 0.1) : this.p.set(x + k.blick * 1.2, y + 1.4, 0);
      if (e.was === 'ende') { for (let i = 0; i < 6; i++) t.neu({ x: m.x, y: m.y, z: 0.1, vx: (Math.random() - 0.5) * 1.6, vy: 1 + Math.random() * 1.5, form: Form.Staub, zug: 2, g0: 0.2, g1: 0.8, dauer: 0.7, vd: 1 }, RAUCH, 0.45); return null; }
      if (e.was === 'bereit') { this.ring(m.x, m.y, 2.4, 0.3, TUERKIS, 0.8); return { x: m.x, y: m.y, welle: 0.012, ruck: 0.08, licht: TUERKIS, hell: 1, dauer: 0.3 }; }
      this.ring(m.x, m.y, 3.2, 0.24, TUERKIS, 0.9, 0.42);
      if (!r) t.neu({ x: m.x, y: m.y, z: 0.5, form: Form.Weich, g0: 3.2, g1: 1.6, dauer: 0.12, glut: 1 }, TUERKISHELL, 0.5);
      return { x: m.x, y: m.y, welle: 0.03, ruck: 0.24, licht: TUERKIS, hell: 2, dauer: 0.5 };
    }
    if (e.art === 'geschossEnde') {
      const gx = e.x / 1000, gy = e.y / 1000;
      if (e.was === Wurfding.Welle) return null;
      t.funken(gx, gy, e.wie === 1 ? 7 : 26, TUERKISHELL, e.wie === 1 ? 2 : 7);
      if (e.wie === 1) return null;
      this.ring(gx, gy, 3.4, 0.26, TUERKIS); this.ring(gx, gy, 2.0, 0.18, KERN, 0.7);
      t.feuer(gx, gy, 0.6, TUERKIS, 0.6, 5);
      t.neu({ x: gx, y: gy, z: 0.4, form: Form.Weich, g0: 2.6, g1: 1.0, dauer: 0.12, glut: 1 }, TUERKIS, r ? 0.2 : 0.65);
      return { x: gx, y: gy, welle: 0.014, ruck: 0.08, licht: TUERKIS, hell: 1.2 };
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

  schritt(dt: number, zeit: number, z: Zustand, a: number, figuren: readonly FigurBild[], arena: Arena): void {
    const t = this.teilchen;
    let nb = 0;
    for (const g of z.geschosse) {
      const art = GESCHOSSE[g.art];
      if (!art || (g.art !== Wurfding.Plasma && g.art !== Wurfding.Welle)) continue;
      t.stil = figuren[g.wer]?.stilVon(g.art) ?? null;
      const zz = g.zeit - 1 + a, r = Math.sign(g.vx) || 1, v = this.versatz[g.wer], nah = v ? Math.max(0, 1 - zz / 9) : 0;
      const x = (g.x - g.vx * (1 - a)) / 1000 + (v ? v.x * nah : 0), y = g.y / 1000 + (v ? v.y * nah : 0);
      if (g.art === Wurfding.Plasma) {
        const m = (this.bolzen[nb++] ??= this.netz(TUERKISHELL, 0.9)), gr = g.gross / 100, rest = Math.min(1, (art.dauer - zz) / 5), puls = 1 + 0.1 * Math.sin(zz * 2.3);
        m.visible = true;
        toene(t.stil, TUERKISHELL, (m.material as MeshBasicMaterial).color);
        m.position.set(x, y, 0.1);
        m.scale.set(0.46 * gr, 0.15 * gr * puls * rest, 0.15 * gr * puls * rest);
        if (dt <= 0) continue;
        t.neu({ x, y, z: 0.2, form: Form.Weich, g0: 1.7 * gr * rest, g1: 1.6 * gr * rest, dauer: 0.03, glut: 1 }, TUERKIS, 0.42);
        t.neu({ x: x + r * 0.16 * gr, y, z: 0.25, form: Form.Weich, g0: 0.6 * gr * rest, g1: 0.55 * gr * rest, dauer: 0.03, glut: 1 }, KERN, 0.55);
        t.neu({ x: x - r * 0.4 * gr, y: y + (Math.random() - 0.5) * 0.12 * gr, z: -0.1, vx: g.vx * 0.012, vy: 0.001, form: Form.Feuer, zug: 2, g0: 0.42 * gr * rest, g1: 0.08, dauer: 0.24, vd: 2 }, TUERKIS, 0.6);
        t.neu({ x: x - r * 0.35 * gr, y, z: 0, vx: g.vx * 0.02, vy: 0.001, form: Form.Funke, streck: 9, g0: 0.24 * gr, g1: 0.04, dauer: 0.2, glut: 1 }, TUERKIS, 0.9 * rest);
        if (gr > 1.35 && g.zeit % 4 === 0) this.ring(x, y, 1.1 * gr, 0.2, TUERKIS, 0.6, 0.4);
      } else if (dt > 0) {
        // Welle: ein Kamm aus Plasmaflammen läuft über den Boden
        const rest = Math.min(1, (art.dauer - zz) / 8), fuss = g.y / 1000 - art.start[1] / 1000;
        t.neu({ x, y: fuss + 0.3, z: 0.1, vx: g.vx * 0.02, vy: 2.4, form: Form.Feuer, zug: 3, g0: 0.75 * rest, g1: 0.25, dauer: 0.22, vd: 1 }, TUERKIS, 0.8);
        t.neu({ x: x - r * 0.2, y: fuss + 0.12, z: 0.3, vx: -r * 0.6, vy: 3.4 + Math.random() * 3, form: Form.Funke, streck: 9, zug: 2, g0: 0.12, g1: 0.02, dauer: 0.22, glut: 1 }, TUERKISHELL, 0.9 * rest);
        t.neu({ x, y: fuss + 0.2, z: 0.2, form: Form.Weich, g0: 1.3 * rest, g1: 1.2 * rest, dauer: 0.03, glut: 1 }, TUERKIS, 0.4);
      }
    }
    t.stil = null;
    for (let i = nb; i < this.bolzen.length; i++) this.bolzen[i]!.visible = false;
    z.kaempfer.forEach((k, i) => {
      const f = figuren[i];
      let s = this.strahlen[i];
      if (!f?.exo || (!k.strahlt && !(s && s.kraft > 0))) { if (s) s.m.visible = false; return; }
      s = this.strahlen[i] ??= this.strahl();
      s.kraft = Math.max(0, Math.min(1, s.kraft + (k.strahlt ? dt * 11 : -dt * 9)));
      s.m.visible = s.kraft > 0.01;
      const m = f.exo.muendung(this.p, 0.06), soll = k.strahlWinkel * Math.PI / 180, ruhig = einstellungen.ruhig;
      // Schwenkt sichtbar herum, auf kürzestem Weg. Beim Einsetzen steht er sofort richtig
      if (k.strahlt) s.w = s.kraft < 0.25 ? soll : s.w + Math.atan2(Math.sin(soll - s.w), Math.cos(soll - s.w)) * (1 - Math.exp(-dt * 34));
      const w = s.w, rx = Math.cos(w), ry = Math.sin(w), weite = strahlWeite(k, arena) / 1000;
      if (k.strahlt) s.lang = Math.max(0.6, (k.x / 1000 - m.x) * rx + ((k.y + STRAHL.start[1]) / 1000 - m.y) * ry + STRAHL.start[0] / 1000 + weite);
      s.m.position.set(m.x, m.y, 0.25);
      s.m.rotation.z = w;
      // Setzt er ein, schießt er in einem Wimpernschlag bis ans Ende
      const lang = s.lang * (k.strahlt ? Math.min(1, s.kraft * 1.6) : 1);
      s.m.scale.set(lang, 2.6, 1);
      toene(f.superstil, TON, s.s.uniforms.uTon!.value as Color);
      s.s.uniforms.uZeit!.value = zeit; s.s.uniforms.uLang!.value = lang; s.s.uniforms.uKraft!.value = s.kraft * (0.94 + 0.06 * Math.sin(zeit * 53));
      if (dt <= 0 || !k.strahlt) return;
      t.stil = f.superstil;
      t.neu({ x: m.x + rx * 0.15, y: m.y + ry * 0.15, z: 0.5, form: Form.Weich, g0: 2.3, g1: 2.2, dauer: 0.03, glut: 1 }, TUERKIS, ruhig ? 0.3 : 0.5);
      t.neu({ x: m.x + rx * 0.1, y: m.y + ry * 0.1, z: 0.55, form: Form.Weich, g0: 0.95, g1: 0.9, dauer: 0.03, glut: 1 }, KERN, 0.8);
      const d = Math.random() * lang;
      t.neu({ x: m.x + rx * d, y: m.y + ry * d, z: 0.35, vx: rx * 14 - ry * (Math.random() - 0.5) * 7, vy: ry * 14 + (Math.random() - 0.5) * 7, form: Form.Funke, streck: 9, zug: 3, g0: 0.11, g1: 0.02, dauer: 0.24, glut: 1 }, Math.random() < 0.5 ? TUERKIS : TUERKISHELL, 0.9);
      // Abgas fegt nach hinten aus der Kanone und über den Boden
      t.neu({ x: m.x - rx * 0.9, y: m.y - ry * 0.9 + 0.1, z: -0.2, vx: -rx * (3 + Math.random() * 3), vy: 0.6 + Math.random(), form: Form.Staub, zug: 3, g0: 0.2, g1: 0.8, dauer: 0.4, vd: 2 }, RAUCH, 0.35);
      if (k.boden >= 0) t.neu({ x: k.x / 1000 + k.blick * 0.3, y: k.y / 1000 + 0.05, z: 0.4, vx: k.blick * (2 + Math.random() * 2), vy: 1 + Math.random() * 1.6, form: Form.Funke, streck: 6, zug: 2, g0: 0.08, g1: 0.02, dauer: 0.25, glut: 1 }, TUERKISHELL, 0.8);
      if (lang < STRAHL.weite / 1000 - 1) t.neu({ x: m.x + rx * lang, y: m.y + ry * lang, z: 0.4, vx: -rx * 5 * Math.random(), vy: 2 + Math.random() * 6, form: Form.Funke, streck: 7, zug: 2, g0: 0.13, g1: 0.02, dauer: 0.3, glut: 1 }, TUERKISHELL, 1);
    });

    t.stil = null;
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
