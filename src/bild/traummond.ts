/**
 * Adnayas Arena: Kinderzimmer auf dem Mond. Fels, Landschaft und Spielzeug kommen aus `blender/traummond.py`. Hier wird alles aufgestellt und bewegt: Bauklötze,
 * Eisenbahn, Mondauto, Mobile, Lichterkette, und bei Schwerelosigkeit fliegt alles durcheinander. Was begehbar ist und was trifft, sagen allein die Regeln (`src/regeln/traummond.ts`).
 */
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, type BufferGeometry, Color, CylinderGeometry, DoubleSide, Euler, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Mesh, PlaneGeometry,
  Quaternion, ShaderMaterial, SphereGeometry, Vector3, type Material,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Stufe } from '../einstellungen';
import { hoeheBei, TRAUMMOND } from '../regeln/arena';
import type { Zustand } from '../regeln/spiel';
import { BROCKEN, KLOTZ, SCHWEBEN, stelleMond } from '../regeln/traummond';
import { Form, type Teilchensystem } from './effekte';
import { EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';
import { gelaende, SCHLUND, schlundwand } from './spielzeug';

const STAUB = new Color(0.52, 0.51, 0.49), SCHUB = new Color(0.9, 1.5, 3.0), DAMPF = new Color(0.75, 0.74, 0.78);
/** Schweif von Rakete, Meteorit und Sternschnuppe. */
const GLUT: Record<number, Color> = { 2: new Color(3, 1.2, 0.3), 4: new Color(2.6, 0.7, 0.2), 5: new Color(3, 2, 0.7) };
/** Buntstifte, zwischen denen die Lichterkette hängt: Stelle, Neigung, Farbe. */
const STIFTE = [[-11.8, 0.10, 'b'], [-8.6, -0.05, 'a'], [-5.0, 0.05, 'c'], [-2.0, -0.07, 'b'], [2.0, 0.06, 'a'], [5.0, -0.05, 'c'], [8.6, 0.06, 'b'], [11.8, -0.10, 'a']] as const;
const STIFT_Z = -4.75;
/** Nachttischlampen in Pilzform. Ihr Lichtschein steht in `material.ts`. */
const LAMPEN = [[-11.35, -3.9], [-4.55, -3.9], [4.55, -3.9], [11.35, -3.9]] as const;

interface Lose { netz: Mesh; x: number; y: number; z: number; hoch: number; takt: number; dreh: number }
interface Flieger { netz: Mesh; bahn: Mesh; art: number }

/** Höhe der Kampffläche in Metern, außerhalb 0. */
function boden(x: number): number {
  const p = TRAUMMOND.plattformen.find((q) => x * 1000 >= q.links && x * 1000 <= q.rechts);
  return p ? hoeheBei(p, x * 1000) / 1000 : 0;
}

export class TraummondBild {
  readonly gruppe = new Group();
  private readonly kloetze: Group[] = [];
  private formen: { g: BufferGeometry; m: Material; gross: number; dreh?: number }[] = [];
  private readonly fliegt: Flieger[] = [];
  private readonly lose: Lose[] = [];
  private readonly mobile = new Group();
  private readonly zug: Mesh[] = [];
  private readonly grob: Mesh;
  private readonly licht = { uZeit: gemeinsam.uZeit, uBogen: { value: 1 }, uWarnt: { value: 0 } };
  private auto: Mesh | null = null;
  private pferd: Mesh | null = null;
  private roboter: Group | null = null;
  private ente: Mesh | null = null;
  private satellit: Mesh | null = null;
  private moebliert = false;
  private hebt = 0;
  private sturz = 0;
  private staubt = 0;
  private dampft = 0;

  constructor(private readonly guete: number, private readonly stufe: Stufe, private readonly teilchen: Teilchensystem) {
    // Bis die Modelle da sind, stehen hier schlichte Felsen und Klötze
    const stoff = gemaelde('fest', guete), grau = (g: BufferGeometry, r: number, gr: number, b: number) => {
      const n = g.getAttribute('position').count;
      g.setAttribute('color', new Float32BufferAttribute(Array.from({ length: n }, () => [r, gr, b]).flat(), 3));
      g.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2).fill(1), 2));
      return g;
    };
    this.grob = new Mesh(mergeGeometries(TRAUMMOND.plattformen.map((p) => grau(new BoxGeometry((p.rechts - p.links) / 1000, 10, 7).translate((p.links + p.rechts) / 2000, p.oben / 1000 - 5, -1.6), 0.17, 0.17, 0.17))), stoff);
    this.gruppe.add(this.grob);
    for (const s of [-1, 1, 0]) {
      const q = new Group();
      q.add(new Mesh(grau(new BoxGeometry((s ? KLOTZ.halb : KLOTZ.mitteHalb) / 500, 1, 1.5).translate(0, -0.5, 0), 0.5, 0.2, 0.1), stoff));
      q.position.x = s * KLOTZ.x / 1000;
      this.gruppe.add(q);
      this.kloetze.push(q);
    }
    const wand = new Mesh(mergeGeometries(SCHLUND.map(schlundwand)), stoff);
    this.gruppe.add(wand, this.mobile);
    for (const o of this.gruppe.children) if (o !== this.grob) o.traverse((m) => m.layers.set(EBENE_WEICH));
    this.gruppe.add(this.lichterkette());
  }

  /** Stellt die Modelle aus Blender auf. */
  moebliere(teile: ReadonlyMap<string, BufferGeometry>): void {
    if (this.moebliert) return;
    this.moebliert = true;
    const stoff = gemaelde('fest', this.guete), G = this.gruppe, hol = (n: string) => teile.get(n)!, karg = this.stufe === 'niedrig';
    const teil = (name: string, x: number, y: number, z: number, g = 1, dreh = 0, wohin: Group = G) => {
      const m = new Mesh(hol(name), stoff);
      m.layers.set(EBENE_WEICH);
      m.position.set(x, y, z);
      m.rotation.y = dreh;
      m.scale.setScalar(g);
      wohin.add(m);
      return m;
    };
    this.grob.visible = false;
    // Nur die vier Felsen werfen den einmal gerechneten Schatten
    for (let i = 0; i < 4; i++) teil(`scholle_${i}`, 0, 0, 0).layers.set(0);
    teil('gelaende', 0, 0, 0);

    // Felsbrocken, wie sie auf den Mondfotos überall herumliegen: am Rand der Flächen (mit Schatten) und verstreut im Gelände
    const nah = ([[-11.9, 1.6, 0.20], [-9.1, -4.6, 0.42], [-8.4, 1.62, 0.15], [-3.4, -4.7, 0.46], [-2.4, 1.6, 0.17], [2.5, -4.7, 0.40], [3.6, 1.65, 0.20], [9.3, -4.7, 0.48], [10.3, 1.6, 0.18], [-4.9, 1.7, 0.12], [5.1, 1.65, 0.12], [-10.1, 1.7, 0.10]] as const)
      .map(([x, z, r]) => new Vector3(x, boden(x) + r * 0.12, z).toArray().concat(r));
    const fern: number[][] = [], n = { niedrig: 40, mittel: 90, hoch: 150 }[this.stufe];
    for (let i = 0; i < n; i++) {
      const z = -7 - ((i * 0.618) % 1) ** 1.6 * 46, x = (((i * 0.7549) % 1) - 0.5) * (26 - z * 1.5), r = 0.14 + ((i * 0.5698) % 1) ** 3 * (0.6 - z * 0.03), y = gelaende(x, z);
      if (y > -6) fern.push([x, y + r * 0.1, z, r]);
    }
    const M = new Matrix4(), Q = new Quaternion(), E = new Euler();
    const lege = ([x, y, z, r]: number[], i: number) => M.compose(new Vector3(x, y, z), Q.setFromEuler(E.set(0, i * 2.4, 0)), new Vector3(r!, r! * (0.8 + ((i * 0.37) % 0.5)), r));
    G.add(new Mesh(mergeGeometries(nah.map((o, i) => hol(`fels_${i % 4}`).clone().applyMatrix4(lege(o, i)))), stoff));
    for (let k = 0; k < 4; k++) {
      const l = fern.filter((_, i) => i % 4 === k), m = new InstancedMesh(hol(`fels_${k}`), stoff, l.length);
      l.forEach((o, i) => m.setMatrixAt(i, lege(o, i * 4 + k)));
      m.layers.set(EBENE_WEICH);
      m.frustumCulled = false;
      G.add(m);
    }

    // Bauklötze zum Draufspringen, Reihenfolge wie in den Regeln: links, rechts, Mitte
    this.kloetze.forEach((q, i) => {
      const s = [2, 2, 3][i]!, breit = (i < 2 ? KLOTZ.halb : KLOTZ.mitteHalb) / 500 / s;
      q.clear();
      for (let j = 0; j < s; j++) { const m = teil(`klotz_${(j + [0, 3, 1][i]!) % 6}`, (j - (s - 1) / 2) * breit, -0.5, 0, 1, 0, q); m.scale.set(breit, 1, 1.5); }
    });

    // Riesiges Spielzeug im Hintergrund
    const steht = (name: string, x: number, z: number, g: number, dreh = 0, hoch = 0) => teil(name, x, gelaende(x, z) + hoch * g, z, g, dreh);
    steht('teddy', -13.2, -11.5, 1.75, 0.42, -0.10);
    steht('bett', 14.8, -13.8, 1.35, -0.45, -0.2);
    steht('rakete', 3.4, -21.6, 3.1, 0.35, 1.36).rotation.z = -0.07;
    steht('ringe', -3.3, -12.5, 1.7, 0, 0.92);
    steht('ball', 9.9, -10.8, 1.25, 0.6, 0.93).rotation.z = 0.4;
    this.pferd = steht('schaukelpferd', -7.4, -15.2, 1.65, -0.35);
    for (const [x, z, y, i, g, w] of [
      [-22, -22, 0, 0, 3.4, 0.3], [-18.4, -23, 0, 2, 3.2, -0.2], [-20.4, -22.6, 1, 4, 3, 0.6], [23, -24.6, 0, 1, 3.8, -0.4], [27, -25.4, 0, 5, 3.6, 0.2],
      [24.8, -25, 1, 3, 3.4, 0.1], [25, -25, 2, 0, 2.8, 0.7], [-0.4, -14.5, 0, 3, 1.3, 0.5], [6.4, -12.4, 0, 2, 1.1, -0.4], [6.0, -12.5, 1, 4, 0.9, 0.3],
    ] as const) teil(`klotz_${i}`, x, gelaende(x, z) + g * (0.47 + y * 0.97), z, g, w);
    for (const [x, z] of LAMPEN) teil('pilzlampe', x, boden(x) - 0.03, z, 1.05, x);
    for (const [x, neigt, c] of STIFTE) { const m = teil(`stift_${c}`, x, boden(x) - 0.1, STIFT_Z, 1); m.rotation.z = neigt; m.scale.set(0.72, 1, 0.72); }

    // Ein Blechroboter tapst auf der Stelle und schaut dem Kampf zu
    this.roboter = new Group();
    teil('roboter', 0, 0, 0, 1, 0, this.roboter);
    teil('schluessel', 0, 1.08, -0.62, 1, 0, this.roboter);
    this.roboter.position.set(2.9, gelaende(2.9, -10.2), -10.2);
    this.roboter.rotation.y = -0.25;
    this.roboter.scale.setScalar(1.15);
    G.add(this.roboter);

    for (let i = 0; i < 4; i++) this.zug.push(teil(`wagen_${i}`, 0, 0, 0, 1.55));
    this.auto = teil('mobil', 0, 0, 0, 1.25);
    this.ente = teil('ente', 0, 0, 0, 1.5);
    this.satellit = teil('satellit', 0, 0, 0, 1.3);

    // Mobile aus Sternen und Monden, die Fäden kommen von irgendwo ganz oben
    const faden = new CylinderGeometry(0.016, 0.016, 24, 4).translate(0, 12.85, 0), nf = faden.getAttribute('position').count;
    faden.setAttribute('color', new Float32BufferAttribute(Array.from({ length: nf }, () => [0.30, 0.20, 0.08]).flat(), 3));
    faden.getAttribute('uv').array.fill(1);
    for (let i = 0; i < 7; i++) {
      const a = new Group(), f = new Mesh(faden, stoff);
      f.layers.set(EBENE_WEICH);
      a.add(f);
      teil(i % 2 ? 'stoffmond' : 'stoffstern', 0, 0, 0, 1, 0, a);
      a.position.set(-16 + i * 5.4, 8.8 + ((i * 37) % 7) * 0.8, -9 - ((i * 5) % 4) * 1.6);
      a.scale.setScalar(0.95 + (i % 3) * 0.25);
      this.mobile.add(a);
    }

    // Kleinkram, der sonst herumliegt und bei Schwerelosigkeit aufsteigt: Modell, Größe, Höhe über dem Boden
    const klein = [['klotz_0', 0.44, 0.22], ['klotz_4', 0.44, 0.22], ['stoffstern', 0.42, 0.30], ['ball', 0.27, 0.27], ['klotz_2', 0.44, 0.22], ['ringe', 0.34, 0.34], ['ente', 0.42, 0.17]] as const;
    const orte = [[-10.3, -3.5], [-9.0, -2.6], [-8.6, -3.9], [-3.5, -2.5], [-2.7, -3.7], [-2.1, -2.6], [2.2, -2.7], [2.8, -3.6], [3.5, -2.5], [8.6, -3.6], [9.2, -2.5], [10.3, -3.5]] as const;
    orte.forEach(([x, z], i) => {
      if (karg && i % 2) return;
      const [name, g, y] = klein[(i * 5 + 1) % klein.length]!;
      this.lose.push({ netz: teil(name, x, boden(x) + y, z, g), x, y: boden(x) + y, z, hoch: 2.2 + ((i * 7) % 11) * 0.75, takt: i * 1.7, dreh: 0.3 + (i % 5) * 0.17 });
    });

    // Was trifft. Alles ist etwa einen Meter Halbmesser groß, die Rakete zeigt nach rechts
    const leuchtet = new ShaderMaterial({
      uniforms: gemeinsam,
      vertexShader: 'varying vec3 vN; void main(){ vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec3 vN; void main(){ gl_FragColor=vec4(vec3(3.4,2.3,.75)*(.55+.55*max(vN.y,0.)+.3*abs(vN.z)),1.); }',
    });
    this.formen = [
      { g: hol('klotz_0'), m: stoff, gross: 1.75 }, { g: hol('ball'), m: stoff, gross: 1 }, { g: hol('rakete'), m: stoff, gross: 0.80, dreh: -Math.PI / 2 },
      { g: hol('ringe'), m: stoff, gross: 1.05 }, { g: hol('meteorit'), m: stoff, gross: 1 }, { g: hol('stoffstern'), m: leuchtet, gross: 1.25 },
    ];
  }

  /** Bunte Birnen zwischen den Stiften. Ohne Schwerkraft wölben sich die Kabel nach oben, vor der Gefahr flackern sie. */
  private lichterkette(): Mesh {
    const teile: BufferGeometry[] = [], BIRNEN = [[3.6, 0.55, 0.30], [3.4, 1.9, 0.45], [0.7, 2.6, 0.9], [0.6, 1.5, 3.8], [3.2, 0.8, 1.8]], glied = this.stufe === 'niedrig' ? 5 : 8;
    const merke = (g: BufferGeometry, sack: (x: number) => number, c: number[], art: number) => {
      const o = g.index ? g.toNonIndexed() : g, p = o.getAttribute('position'), s = new Float32Array(p.count * 2), f = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { s.set([sack(p.getX(i)), art], i * 2); f.set(c, i * 3); }
      o.setAttribute('aHaengt', new BufferAttribute(s, 2));
      o.setAttribute('color', new BufferAttribute(f, 3));
      o.deleteAttribute('uv');
      teile.push(o);
    };
    const spitze = STIFTE.map(([x, neigt]) => [x - Math.sin(neigt) * 4.35, boden(x) + 4.2]);
    for (let i = 1; i < STIFTE.length; i++) {
      const [x0, y0] = spitze[i - 1]!, [x1, y1] = spitze[i]!, w = x1! - x0!, sack = (x: number) => { const t = Math.min(1, Math.max(0, (x - x0!) / w)); return -4 * t * (1 - t); };
      const hoch = (x: number) => y0! + (y1! - y0!) * (x - x0!) / w;
      const seil = new CylinderGeometry(0.018, 0.018, 1, 5, 14).rotateZ(Math.PI / 2), p = seil.getAttribute('position');
      for (let k = 0; k < p.count; k++) { const x = x0! + (p.getX(k) + 0.5) * w; p.setXYZ(k, x, p.getY(k) + hoch(x), p.getZ(k) + STIFT_Z); }
      merke(seil, sack, [0.03, 0.03, 0.045], 0);
      for (let k = 1; k < glied; k++) { const x = x0! + (w * k) / glied; merke(new SphereGeometry(0.085, 8, 6).scale(1, 1.3, 1).translate(x, hoch(x) - 0.10, STIFT_Z), () => sack(x), BIRNEN[(k + i * 2) % 5]!, 1 + ((k * 7 + i * 3) % 11)); }
    }
    const m = new Mesh(mergeGeometries(teile), new ShaderMaterial({
      uniforms: this.licht, vertexColors: true,
      vertexShader: /* glsl */ `attribute vec2 aHaengt; varying vec3 vF; varying vec3 vN; uniform float uZeit,uBogen,uWarnt;
        void main(){ vec3 p=position; p.y+=aHaengt.x*(.75*uBogen+.05*sin(uZeit*.9+position.x*.4)); p.z+=aHaengt.x*.06*sin(uZeit*.7+position.x*.3); vN=normal;
        float an=aHaengt.y<.5?1.:mix(.82+.18*sin(uZeit*1.7+aHaengt.y*2.1),step(.42,fract(sin(floor(uZeit*11.)*7.3+aHaengt.y*3.7)*437.5)),uWarnt); vF=color*an; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: 'varying vec3 vF; varying vec3 vN; void main(){ gl_FragColor=vec4(vF*(.75+.35*vN.y),1.); }',
    }));
    m.layers.set(EBENE_WEICH);
    m.frustumCulled = false;
    return m;
  }

  private neuerFlieger(art: number): Flieger {
    const f = this.formen[art]!, netz = new Mesh(f.g, f.m);
    netz.layers.set(EBENE_WEICH);
    netz.scale.setScalar(f.gross * BROCKEN[art]!.halb / 1000);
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
    const h = this.hebt * this.hebt * (3 - 2 * this.hebt), bebt = z.schwebeLage === 1 ? Math.max(0, 1 - z.schwebeRest / SCHWEBEN.warnung) : 0, bald = z.schwebeLage === 2 && z.schwebeRest < SCHWEBEN.zurueck;
    this.licht.uBogen.value = 1 - 1.75 * h;
    this.licht.uWarnt.value = z.schwebeLage === 1 || bald ? 1 : 0;
    for (const o of this.lose) {
      const t = zeit * 0.5 + o.takt;
      o.netz.position.set(o.x + Math.sin(t) * 0.7 * h, o.y + (o.hoch + Math.sin(t * 1.3) * 0.5) * h + Math.abs(Math.sin(zeit * 17 + o.takt * 5)) * 0.07 * bebt, o.z + Math.cos(t * 0.8) * 0.3 * h);
      o.netz.rotation.set(Math.sin(t * o.dreh * 2) * 2 * h, o.takt + Math.sin(t * 0.7) * 2 * h, Math.sin(t) * h);
    }
    this.mobile.children.forEach((m, i) => { m.rotation.set(0, Math.sin(zeit * 0.4 + i) * 0.7, Math.sin(zeit * 0.7 + i * 1.9) * (0.05 + 0.2 * h)); });
    this.bewegeSpielzeug(dt, zeit, h);
    // Mondstaub steigt auf
    if ((this.staubt -= dt) < 0 && (h > 0.05 || bebt > 0)) {
      this.staubt = this.stufe === 'niedrig' ? 0.16 : 0.07;
      const x = (Math.random() - 0.5) * 24;
      this.teilchen.neu({ x, y: Math.abs(x) > 7 ? 0.6 : 0.1, z: -Math.random() * 3.5, vy: 0.7 + Math.random() * 1.6, vx: (Math.random() - 0.5) * 0.5, form: Form.Weich, zug: 0.1, g0: 0.07, g1: 0.04, dauer: 4, vd: 0.4 }, STAUB, 0.7);
    }
    if (this.formen.length) this.zeigeBrocken(z, a);
  }

  /** Was im Hintergrund lebt. `h` sagt, wie weit alles abgehoben ist. */
  private bewegeSpielzeug(dt: number, zeit: number, h: number): void {
    // Die Eisenbahn zieht ihre Runde. Fahrtrichtung ist (27·cos w, −8·sin w)
    this.zug.forEach((m, i) => {
      const w = zeit * 0.055 - i * 0.092, x = Math.sin(w) * 27, tief = -33.5 + Math.cos(w) * 8, vor = gelaende(Math.sin(w + 0.03) * 27, -33.5 + Math.cos(w + 0.03) * 8), y = gelaende(x, tief);
      m.position.set(x, y + 0.05 + h * (2 + Math.sin(zeit * 0.6 + i)), tief);
      m.rotation.set(0, Math.atan2(8 * Math.sin(w), 27 * Math.cos(w)), Math.atan2(vor - y, 0.8) * (1 - h) + h * Math.sin(zeit * 0.5 + i) * 0.4, 'YXZ');
    });
    const lok = this.zug[0];
    if (lok && (this.dampft -= dt) < 0) {
      this.dampft = this.stufe === 'niedrig' ? 0.7 : 0.32;
      this.teilchen.neu({ x: lok.position.x + 0.7 * Math.cos(lok.rotation.y), y: lok.position.y + 2.9, z: lok.position.z, vy: 0.9, vx: -0.2, form: Form.Weich, zug: 0.3, g0: 0.35, g1: 1.1, dauer: 2.6, vd: 0.3 }, DAMPF, 0.4);
    }
    // Die Ente fährt mit dem Mondauto zwischen Schaukelpferd und Rakete hindurch und hüpft über Bodenwellen
    if (this.auto) {
      const x = ((zeit * 1.5 + 32) % 84) - 42, tief = -17.9 + Math.sin(x * 0.3) * 0.25, y = Math.max(gelaende(x, tief), -2.6), y2 = Math.max(gelaende(x + 0.7, tief), -2.6);
      this.auto.position.set(x, y + 0.05 + Math.abs(Math.sin(zeit * 2.3)) * 0.12 + h * (2.6 + Math.sin(zeit * 0.7)), tief);
      this.auto.rotation.set(h * Math.sin(zeit * 0.4) * 0.5, 0, Math.atan2(y2 - y, 0.7) * (1 - h) + h * Math.sin(zeit * 0.6) * 0.6, 'YXZ');
    }
    if (this.pferd) { this.pferd.rotation.z = Math.sin(zeit * 1.5) * 0.10; this.pferd.position.y = gelaende(-7.4, -15.2) + 0.05 + h * (1.8 + Math.sin(zeit * 0.5) * 0.4); }
    if (this.roboter) {
      const [leib, dreh] = this.roboter.children as [Mesh, Mesh];
      leib.rotation.z = Math.sin(zeit * 2.6) * 0.06;
      dreh.rotation.z = -zeit * 1.6;
      this.roboter.position.y = gelaende(2.9, -10.2) + Math.abs(Math.sin(zeit * 2.6)) * 0.07 + h * (1.4 + Math.sin(zeit * 0.8) * 0.3);
      this.roboter.rotation.z = h * Math.sin(zeit * 0.45) * 0.5;
    }
    // Weit oben im All: die Quietscheente im Raumanzug und ein Satellit
    if (this.ente) { const t = ((zeit * 0.011 + 0.35) % 1) * 2 - 1; this.ente.position.set(t * 34, 13.5 + Math.sin(zeit * 0.21) * 1.2, -26); this.ente.rotation.set(Math.sin(zeit * 0.17) * 0.6, zeit * 0.13, Math.sin(zeit * 0.23) * 0.5); }
    if (this.satellit) { const t = 1 - ((zeit * 0.017 + 0.1) % 1) * 2; this.satellit.position.set(t * 60, 25 + t * 4, -58); this.satellit.rotation.set(0.35, 0.5 + zeit * 0.05, 0.3); }
  }

  private zeigeBrocken(z: Zustand, a: number): void {
    const frei = new Set(this.fliegt), zeit = gemeinsam.uZeit.value as number;
    for (const b of z.brocken) {
      let f = [...frei].find((q) => q.art === b.art);
      if (f) frei.delete(f); else { f = this.neuerFlieger(b.art); this.fliegt.push(f); }
      const zurueck = b.warte > 0 ? 0 : 1 - a, x = (b.x - b.vx * zurueck) / 1000, y = (b.y - b.vy * zurueck) / 1000, w = Math.atan2(b.vy, b.vx), t = zeit * 1.7 + b.vx;
      f.netz.visible = true;
      f.netz.position.set(x, y, 0);
      if (b.art === 2) f.netz.rotation.set(0, 0, w + this.formen[2]!.dreh!); else if (b.art === 5) f.netz.rotation.set(0, 0, t * 2.4); else f.netz.rotation.set(t * 0.8, t * 0.6, t);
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
