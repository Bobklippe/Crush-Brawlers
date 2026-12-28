/**
 * Adnayas Arena, erste grobe Fassung: Kinderzimmer auf dem Mond. Mondboden mit Kratern, fahrende Bauklötze, riesiges Spielzeug im
 * Hintergrund, und bei Schwerelosigkeit fliegt alles durcheinander. Was begehbar ist und was trifft, sagen allein die Regeln (`src/regeln/traummond.ts`).
 */
import { AdditiveBlending, type BufferGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial, type Material } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Stufe } from '../einstellungen';
import { hoeheBei, TRAUMMOND } from '../regeln/arena';
import type { Zustand } from '../regeln/spiel';
import { BROCKEN, KLOTZ, SCHWEBEN, stelleMond } from '../regeln/traummond';
import { Form, type Teilchensystem } from './effekte';
import { EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';
import { ball, bett, BLAU, brocken, farbe, gelaende, GELB, landschaft, meteorit, rakete, ringe, ROSA, SCHLUND, schlundwand, scholle, sichel, stern, teddy, wagen, WEISS, wuerfel } from './spielzeug';

const STAUB = new Color(0.52, 0.51, 0.49), SCHUB = new Color(0.9, 1.5, 3.0);
/** Schweif von Rakete, Meteorit und Sternschnuppe. */
const GLUT: Record<number, Color> = { 2: new Color(3, 1.2, 0.3), 4: new Color(2.6, 0.7, 0.2), 5: new Color(3, 2, 0.7) };
const eins = (t: BufferGeometry[]) => mergeGeometries(t.map((q) => (q.index ? q.toNonIndexed() : q)));

interface Lose { netz: Mesh; x: number; y: number; z: number; hoch: number; takt: number; dreh: number }
interface Flieger { netz: Mesh; bahn: Mesh; art: number }

export class TraummondBild {
  readonly gruppe = new Group();
  private readonly kloetze: Group[] = [];
  private formen: { g: BufferGeometry; m: Material }[] = [];
  private readonly fliegt: Flieger[] = [];
  private readonly lose: Lose[] = [];
  private readonly mobile = new Group();
  private readonly zug = new Group();
  private hebt = 0;
  private sturz = 0;
  private staubt = 0;

  private readonly bau: Generator<void>;

  constructor(guete: number, private readonly stufe: Stufe, private readonly teilchen: Teilchensystem) {
    this.bau = this.baue(guete, stufe);
  }

  /** Baut das nächste Stück, `true` heißt fertig. So stockt das Menü nicht, während der Mond entsteht. */
  weiter(): boolean {
    return this.bau.next().done === true;
  }

  private *baue(guete: number, stufe: Stufe): Generator<void> {
    const stoff = gemaelde('fest', guete), G = this.gruppe;
    const weich = (g: BufferGeometry, m: Material = stoff) => { const n = new Mesh(g, m); n.layers.set(EBENE_WEICH); return n; };
    const teil = (t: BufferGeometry[], x: number, y: number, z: number, g = 1, dreh = 0) => { const m = weich(eins(t)); m.position.set(x, y, z); m.rotation.y = dreh; m.scale.setScalar(g); G.add(m); return m; };
    // Nur die vier Schollen werfen den einmal gerechneten Schatten
    for (const [i, p] of TRAUMMOND.plattformen.entries()) { G.add(new Mesh(scholle(p, i), stoff)); yield; }
    G.add(weich(landschaft(stufe)));
    yield;
    G.add(weich(eins(SCHLUND.map(schlundwand))));

    yield;
    // Felsbrocken, wie sie auf den Mondfotos überall herumliegen: hinten auf den Schollen (mit Schatten) und verstreut im Gelände
    const hier = [[-11.4, -3.9, 0.55], [-9.0, -4.4, 0.34], [-4.4, -4.3, 0.62], [-3.4, -4.6, 0.28], [2.2, -4.4, 0.40], [4.5, -3.9, 0.52], [8.7, -4.3, 0.46], [11.5, -3.8, 0.60], [-10.0, 1.65, 0.16], [-2.4, 1.7, 0.13], [3.6, 1.75, 0.10], [2.9, 1.7, 0.17], [9.6, 1.65, 0.15]] as const;
    const boden = (x: number) => { const p = TRAUMMOND.plattformen.find((q) => x * 1000 >= q.links && x * 1000 <= q.rechts); return p ? hoeheBei(p, x * 1000) / 1000 : 0; };
    G.add(new Mesh(eins(hier.map(([x, z, r], i) => brocken(r, i).translate(x, boden(x) + r * 0.12, z))), stoff));
    yield;
    const dort: BufferGeometry[] = [], wieViele = { niedrig: 45, mittel: 90, hoch: 140 }[stufe];
    for (let i = 0; i < wieViele; i++) {
      const z = -6.5 - ((i * 0.618) % 1) ** 1.6 * 46, x = (((i * 0.7549) % 1) - 0.5) * (26 - z * 1.5), r = 0.16 + ((i * 0.5698) % 1) ** 3 * (0.7 - z * 0.035);
      dort.push(brocken(r, i + 40, r > 0.6 ? 2 : 1).translate(x, gelaende(x, z) + r * 0.1, z));
    }
    G.add(weich(eins(dort)));

    yield;
    // Bauklötze zum Draufspringen, Reihenfolge wie in den Regeln: links, rechts, Mitte
    for (const s of [-1, 1, 0]) {
      const q = new Group(), n = s ? 2 : 3, t: BufferGeometry[] = [];
      for (let i = 0; i < n; i++) t.push(...wuerfel(1, i + (s < 0 ? 0 : s > 0 ? 3 : 1)).map((g) => g.translate(i - (n - 1) / 2, -0.5, 0)));
      q.add(weich(eins(t)));
      q.position.x = s * KLOTZ.x / 1000;
      q.scale.set((s ? KLOTZ.halb : KLOTZ.mitteHalb) / 500 / n, 1, 1.5);
      G.add(q);
      this.kloetze.push(q);
    }

    yield;
    // Riesiges Spielzeug im Hintergrund
    teil(teddy(), -13.5, gelaende(-13.5, -11) - 0.2, -11, 1.75, 0.45);
    teil(bett(), 14.5, gelaende(14.5, -15) - 0.3, -15, 1.35, -0.5);
    teil(rakete(), 3.6, gelaende(3.6, -21) + 4.2, -21, 3.1, 0.3).rotation.z = -0.10;
    teil(ringe(), -4.6, gelaende(-4.6, -12) + 1.7, -12, 1.9);
    teil([ball()], 9.6, gelaende(9.6, -10.5) + 1.2, -10.5, 1.35, 0.6).rotation.z = 0.4;
    for (const [x, z, y, i, g, w] of [
      [-21, -22, 0, 0, 3.4, 0.3], [-17.4, -23, 0, 2, 3.2, -0.2], [-19.4, -22.6, 1, 4, 3, 0.6], [23, -26, 0, 1, 3.8, -0.4], [27, -27, 0, 5, 3.6, 0.2],
      [24.8, -26.4, 1, 3, 3.4, 0.1], [25, -26.4, 2, 0, 2.8, 0.7], [-1.2, -15, 0, 3, 1.4, 0.5], [12.6, -9.8, 0, 2, 1.1, -0.4],
    ] as const) teil(wuerfel(1, i), x, gelaende(x, z) + g * (0.45 + y * 0.95), z, g, w);

    yield;
    // Eine kleine Holzeisenbahn zieht hinten ihre Runde
    for (let i = 0; i < 4; i++) { const m = weich(eins(wagen(i))); m.scale.setScalar(1.5); this.zug.add(m); }
    G.add(this.zug);

    yield;
    // Mobile aus Sternen und Monden, die Fäden kommen von irgendwo ganz oben
    for (let i = 0; i < 7; i++) {
      const a = new Group();
      a.add(weich(i % 2 ? sichel(0.75, 0.16, GELB) : stern(0.75, 0.5, 0.16, i % 4 ? ROSA : GELB)));
      a.add(weich(farbe(new CylinderGeometry(0.018, 0.018, 24, 4).translate(0, 12.7, 0), new Color(0.25, 0.16, 0.05))));
      a.position.set(-16 + i * 5.4, 8.5 + ((i * 37) % 7), -9 - ((i * 5) % 4) * 1.6);
      a.scale.setScalar(0.9 + (i % 3) * 0.25);
      this.mobile.add(a);
    }
    G.add(this.mobile);

    yield;
    // Kleinkram, der sonst herumliegt und bei Schwerelosigkeit aufsteigt
    const stift = [farbe(new CylinderGeometry(0.07, 0.07, 0.9, 6).rotateZ(Math.PI / 2), BLAU), farbe(new ConeGeometry(0.07, 0.18, 6).rotateZ(-Math.PI / 2).translate(0.54, 0, 0), WEISS)];
    const klein: [BufferGeometry, number][] = [
      [eins(wuerfel(0.42, 0)), 0.21], [eins(wuerfel(0.42, 4)), 0.21], [stern(0.30, 0.5, 0.12, GELB), 0.25], [ball().scale(0.27, 0.27, 0.27), 0.27], [eins(stift), 0.07], [eins(ringe()).scale(0.32, 0.32, 0.32), 0.32],
    ];
    const orte = [[-11.2, -2.6], [-10.1, -3.4], [-8.8, -2.2], [-4.9, -3.2], [-3.6, -2.4], [-2.2, -3.7], [2.2, -2.6], [3.2, -3.5], [4.7, -2.5], [8.8, -3.2], [9.9, -2.3], [11.4, -3.4]] as const;
    orte.forEach(([x, z], i) => {
      if (stufe === 'niedrig' && i % 2) return;
      const [g, y] = klein[(i * 5 + 1) % klein.length]!, netz = weich(g);
      G.add(netz);
      this.lose.push({ netz, x, y: boden(x) + y, z, hoch: 2.2 + ((i * 7) % 11) * 0.75, takt: i * 1.7, dreh: 0.3 + (i % 5) * 0.17 });
    });

    yield;
    // Was trifft. Alles ist auf einen Meter Halbmesser gebracht, die Rakete zeigt nach rechts
    const leuchtet = new ShaderMaterial({
      uniforms: gemeinsam,
      vertexShader: 'varying vec3 vN; void main(){ vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec3 vN; void main(){ gl_FragColor=vec4(vec3(3.4,2.3,.75)*(.55+.55*max(vN.y,0.)+.3*abs(vN.z)),1.); }',
    });
    this.formen = [
      { g: eins(wuerfel(1.75, 0)), m: stoff }, { g: ball(), m: stoff }, { g: eins(rakete()).scale(0.86, 0.86, 0.86).rotateZ(-Math.PI / 2), m: stoff },
      { g: eins(ringe()).scale(1.05, 1.05, 1.05), m: stoff }, { g: meteorit(), m: stoff }, { g: stern(1, 0.5, 0.35, GELB), m: leuchtet },
    ];
  }

  private neuerFlieger(art: number): Flieger {
    const f = this.formen[art]!, netz = new Mesh(f.g, f.m);
    netz.layers.set(EBENE_WEICH);
    netz.scale.setScalar(BROCKEN[art]!.halb / 1000);
    const bahn = new Mesh(new PlaneGeometry(1, 1).translate(0.5, 0, 0), new ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, side: DoubleSide, blending: AdditiveBlending,
      uniforms: { uAn: { value: 0 }, uZeit: gemeinsam.uZeit, uLang: { value: 1 }, uTon: { value: art >= 4 ? new Color(3, 0.9, 0.35) : new Color(2.6, 1.6, 0.5) } },
      vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: /* glsl */ `varying vec2 vU; uniform float uAn,uZeit,uLang; uniform vec3 uTon;
        void main(){ float m=vU.x*uLang, q=abs(vU.y-.5)*2., s=fract(m*.55-uZeit*2.6-(1.-q)*.35), pfeil=smoothstep(.0,.12,s)*smoothstep(.42,.30,s);
        float a=pfeil*smoothstep(1.,.75,q)*.95+smoothstep(.10,.0,abs(q-.90))*.7;
        gl_FragColor=vec4(uTon*a*uAn*smoothstep(1.,.25,vU.x),1.); }`,
    }));
    bahn.renderOrder = 74;
    bahn.layers.set(EBENE_WEICH);
    this.gruppe.add(netz, bahn);
    return { netz, bahn, art };
  }

  /** `a` ist der Anteil bis zum nächsten Rechenschritt. */
  schritt(dt: number, z: Zustand, a: number): void {
    const zeit = gemeinsam.uZeit.value as number, p = stelleMond(TRAUMMOND, z).plattformen;
    this.kloetze.forEach((g, i) => { const q = p[4 + i]!; g.position.y = (q.oben - (q.fahrt?.y ?? 0) * (1 - a)) / 1000; });
    // Steckt jemand hinter einem Klotz, weicht er zurück, sonst sähe man die Figur nicht
    this.kloetze.forEach((g, i) => {
      const q = p[4 + i]!, verdeckt = z.kaempfer.some((k) => k.x > q.links - 400 && k.x < q.rechts + 400 && k.y < q.oben - 60 && k.y > q.oben - 2700);
      g.position.z += ((verdeckt ? -1.25 : 0) - g.position.z) * (1 - Math.exp(-dt * 14));
    });
    // Alles Lose hebt ab und kracht am Ende wieder herunter
    if (z.schwebeLage === 2) { this.hebt = Math.min(1, this.hebt + dt / 2.6); this.sturz = 0; }
    else if (this.hebt > 0) { this.sturz += dt * 5; this.hebt = Math.max(0, this.hebt - this.sturz * dt); }
    const h = this.hebt * this.hebt * (3 - 2 * this.hebt), bebt = z.schwebeLage === 1 ? Math.max(0, 1 - z.schwebeRest / SCHWEBEN.warnung) : 0;
    for (const o of this.lose) {
      const t = zeit * 0.5 + o.takt;
      o.netz.position.set(o.x + Math.sin(t) * 0.7 * h, o.y + (o.hoch + Math.sin(t * 1.3) * 0.5) * h + Math.abs(Math.sin(zeit * 17 + o.takt * 5)) * 0.07 * bebt, o.z + Math.cos(t * 0.8) * 0.3 * h);
      o.netz.rotation.set(Math.sin(t * o.dreh * 2) * 2 * h, o.takt + Math.sin(t * 0.7) * 2 * h, Math.sin(t) * h);
    }
    this.mobile.children.forEach((m, i) => { m.rotation.set(0, Math.sin(zeit * 0.4 + i) * 0.7, Math.sin(zeit * 0.7 + i * 1.9) * (0.05 + 0.2 * h)); });
    this.zug.children.forEach((m, i) => {
      const w = zeit * 0.055 - i * 0.088, x = Math.sin(w) * 27, tief = -29 + Math.cos(w) * 8.5;
      m.position.set(x, gelaende(x, tief) + 0.1 + h * (2 + Math.sin(zeit * 0.6 + i)), tief);
      // Fahrtrichtung ist (27·cos w, −8,5·sin w)
      m.rotation.set(0, Math.atan2(8.5 * Math.sin(w), 27 * Math.cos(w)), h * Math.sin(zeit * 0.5 + i) * 0.4);
    });
    // Mondstaub steigt auf
    if ((this.staubt -= dt) < 0 && (h > 0.05 || bebt > 0)) {
      this.staubt = this.stufe === 'niedrig' ? 0.16 : 0.07;
      const x = (Math.random() - 0.5) * 24;
      this.teilchen.neu({ x, y: Math.abs(x) > 7 ? 0.6 : 0.1, z: -Math.random() * 3.5, vy: 0.7 + Math.random() * 1.6, vx: (Math.random() - 0.5) * 0.5, form: Form.Weich, zug: 0.1, g0: 0.07, g1: 0.04, dauer: 4, vd: 0.4 }, STAUB, 0.7);
    }
    this.zeigeBrocken(z, a);
  }

  private zeigeBrocken(z: Zustand, a: number): void {
    const frei = new Set(this.fliegt), zeit = gemeinsam.uZeit.value as number;
    for (const b of z.brocken) {
      let f = [...frei].find((q) => q.art === b.art);
      if (f) frei.delete(f); else { f = this.neuerFlieger(b.art); this.fliegt.push(f); }
      const zurueck = b.warte > 0 ? 0 : 1 - a, x = (b.x - b.vx * zurueck) / 1000, y = (b.y - b.vy * zurueck) / 1000, w = Math.atan2(b.vy, b.vx), t = zeit * 1.7 + b.vx;
      f.netz.visible = true;
      f.netz.position.set(x, y, 0);
      if (b.art === 2) f.netz.rotation.set(0, 0, w); else if (b.art === 5) f.netz.rotation.set(0, 0, t * 2.4); else f.netz.rotation.set(t * 0.8, t * 0.6, t);
      // Die Bahn leuchtet vorher auf und erlischt, sobald er unterwegs ist
      const u = (f.bahn.material as ShaderMaterial).uniforms, lang = 15, an = b.warte > 0 ? Math.min(1, (SCHWEBEN.anzeige - b.warte) / 10) : Math.max(0, 1 - (b.zeit - SCHWEBEN.anzeige) / 40);
      f.bahn.visible = an > 0;
      f.bahn.position.set(x, y, 0.2);
      f.bahn.rotation.z = w;
      f.bahn.scale.set(lang, BROCKEN[b.art]!.halb / 500, 1);
      u.uAn!.value = an;
      u.uLang!.value = lang;
      const glut = GLUT[b.art];
      if (glut && !b.warte) this.teilchen.neu({ x: x - Math.sign(b.vx) * 0.5, y: y + (Math.random() - 0.5) * 0.4, z: -0.1, vx: b.vx * 0.012, vy: b.vy * 0.012, form: b.art === 5 ? Form.Funke : Form.Weich, zug: 1, g0: b.art === 4 ? 0.42 : 0.24, g1: 0.05, dauer: 0.55, glut: 1 }, glut, 0.75);
    }
    for (const f of frei) f.netz.visible = f.bahn.visible = false;
  }

  /** Kleine Schubwölkchen an den Füßen, solange jemand schwerelos steuert. */
  schub(x: number, y: number, dx: number, dy: number): void {
    this.teilchen.neu({ x: x + (Math.random() - 0.5) * 0.25, y: y + 0.15, z: -0.15, vx: -dx * 3.4 + Math.random() - 0.5, vy: -dy * 3.4 + Math.random() - 0.5, form: Form.Weich, zug: 3, g0: 0.17, g1: 0.05, dauer: 0.34, glut: 1 }, SCHUB, 0.6);
  }
}
