/**
 * Feuerdrache und Riesenadler am Himmel der Burgruine, nur Schmuck. Modelle aus `blender/drache.py`.
 * Alle Bewegungen entstehen hier: Flügelschlag mit nachziehender Hand, Gleiten, Kurvenlage, Hals, der den Blick hält, nachschwingender Schwanz.
 * Die Szenen kommen gemischt aus einem Beutel, Bahn, Höhe, Tempo und Feuer sind jedes Mal anders. Meist fliegt er frontal über die Kamera hinweg.
 */
import { Bone, CatmullRomCurve3, Color, DoubleSide, Group, Mesh, PlaneGeometry, MathUtils, Matrix4, Quaternion, ShaderMaterial, SkinnedMesh, Vector3, type Object3D, type PerspectiveCamera } from 'three';
import { einstellungen } from '../einstellungen';
import { Form, type Teilchensystem } from './effekte';
import { EBENE_WEICH, gemeinsam } from './licht';
import { abend, istNacht } from '../regeln/burg';
import { angriffsdauer, GREIFER, krallenort, stehtFest } from '../regeln/greifer';
import type { Zustand } from '../regeln/spiel';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
const { damp, clamp, smoothstep } = MathUtils;

function schuppenstoff(): ShaderMaterial {
  const g = gemeinsam;
  return new ShaderMaterial({
    side: DoubleSide, vertexColors: true,
    uniforms: { uPinsel: g.uPinsel, uSonne: g.uSonne, uSonneHimmel: g.uSonneHimmel, uSonnenfarbe: g.uSonnenfarbe, uHimmelslicht: g.uHimmelslicht, uBodenlicht: g.uBodenlicht, uRand: g.uRand, uDunstWarm: g.uDunstWarm, uDunstKalt: g.uDunstKalt, uZeit: g.uZeit, uGlut: { value: 0 }, uFeder: { value: 0 } },
    vertexShader: /* glsl */ `attribute vec2 aSchuppe; varying vec3 vFarbe,vN,vWelt,vRuhe; varying vec2 vWerte,vSchuppe;
      #include <common>
      #include <skinning_pars_vertex>
      void main(){ vFarbe=color.rgb; vWerte=vec2(uv.x,1.-uv.y); vSchuppe=aSchuppe; vRuhe=position; vec3 objectNormal=normal;
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      vec3 transformed=position;
      #include <skinning_vertex>
      vec4 w=modelMatrix*vec4(transformed,1.); vWelt=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `varying vec3 vFarbe,vN,vWelt,vRuhe; varying vec2 vWerte,vSchuppe; uniform sampler2D uPinsel; uniform float uGlut,uZeit,uFeder;
      uniform vec3 uSonne,uSonneHimmel,uSonnenfarbe,uHimmelslicht,uBodenlicht,uRand,uDunstWarm,uDunstKalt;
      void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 V=normalize(cameraPosition-vWelt); float ao=vWerte.x, mat=vWerte.y, weg=length(cameraPosition-vWelt);
        float strich=texture2D(uPinsel,vRuhe.xy*.42+vRuhe.z*.31).r-.5; vec3 b=vFarbe*(1.+strich*.42); float glanz=0.;
        if(mat<.12&&uFeder<.5&&abs(vSchuppe.x)+abs(vSchuppe.y)>.001){ // Schuppen: versetzte Reihen, jede liegt über der nächsten
          vec2 q=vSchuppe*vec2(6.2,6.0), fw=fwidth(q); q.y+=.5*mod(floor(q.x),2.); vec2 z=floor(q), f=fract(q); float nah=smoothstep(.75,.22,max(fw.x,fw.y));
          float d=length(vec2(f.x*.92,(f.y-.5)*1.15)), w=fract(sin(dot(z,vec2(12.9,78.2)))*43758.5), rand=smoothstep(.62,.50,d);
          b*=mix(1.,mix(.42,1.,rand)*(.86+.34*w)*(1.18-.34*f.x),nah); N=normalize(N+dFdx(vWelt)*0.+vec3(0.,(f.y-.5)*.35,(f.x-.5)*.3)*nah*rand); glanz=nah*rand*.8; }
        float haut=step(.12,mat)*step(mat,.38)*(1.-uFeder); if(haut>.5){ float a=texture2D(uPinsel,vRuhe.xz*vec2(.55,.20)).r, c=texture2D(uPinsel,vRuhe.zx*vec2(1.3,.4)+.3).r; b*=.55+.75*a; b*=1.-.5*smoothstep(.10,.0,abs(c-.5)); b=mix(b*vec3(.55,.42,.55),b,smoothstep(.8,5.5,abs(vRuhe.z))); }
        float ndl=dot(N,uSonne), licht=smoothstep(-.18,.70,ndl+strich*.25), hoch=N.y*.5+.5;
        vec3 c=b*(uSonnenfarbe*licht*mix(.55,1.,ao)+mix(uBodenlicht,uHimmelslicht,hoch)*1.35*mix(vec3(.45,.30,.48),vec3(1.),ao));
        // Gegenlicht scheint durch die dünne Haut
        if(haut>.5){ float durch=smoothstep(.05,.9,-dot(N,uSonne))*.8+pow(max(0.,dot(-V,uSonneHimmel)),4.)*1.3; c*=.78; c+=b*vec3(.95,.62,.42)*uSonnenfarbe*durch*(.14+.38*texture2D(uPinsel,vRuhe.xz*.22).r); c+=b*vec3(1.6,.6,.2)*uGlut*.35; }
        vec3 H=normalize(uSonne+V); c+=uSonnenfarbe*pow(max(dot(N,H),0.),mix(18.,46.,step(.4,mat)))*(.10+.30*glanz+.35*step(.4,mat)*step(mat,.7))*ao;
        float r=pow(clamp(1.-dot(N,V),0.,1.),2.6); c+=uRand*(b*.8+.05)*r*.8*smoothstep(-.5,.7,dot(N,normalize(vec3(-.6,.7,-.35))))*ao;
        // Die Glut steigt vor dem Feuerstoß durch Brust und Hals
        if(uFeder<.5&&mat<.12){ float s=smoothstep(.6,1.6,vRuhe.x)*smoothstep(5.2,3.9,vRuhe.x), unten=smoothstep(.35,-.35,N.y+vRuhe.y*.0); c+=vec3(3.4,1.05,.16)*uGlut*s*unten*(.35+.65*texture2D(uPinsel,vSchuppe*.3-uZeit*.12).r); }
        if(mat>.75) c=vFarbe*(1.5+uGlut*4.5);
        float dunst=1.-exp(-max(0.,weg-26.)*.0062); vec3 D=mix(uDunstKalt,uDunstWarm,.35)*1.1; c=mix(c,D,dunst*(mat>.75?.25:.8));
        gl_FragColor=vec4(c,1.); }`,
  });
}

/** Ein geflügeltes Wesen mit Skelett. Drehungen werden in den Achsen des Modells angegeben: X nach vorn, Y nach oben, Z zur rechten Seite. */
class Flieger {
  readonly gruppe = new Group();
  readonly stoff = schuppenstoff();
  private readonly knochen = new Map<string, { b: Bone; ruhe: Quaternion; eltern: Quaternion; zurueck: Quaternion }>();
  private phase = Math.random();
  private schlag = 0.6;
  private blickSeite = 0;
  private blickHoch = 0;
  private roll = 0;
  private wende = 0;
  private readonly vorn = new Vector3(1, 0, 0);
  private readonly schweif: { s: number; h: number }[] = Array.from({ length: 7 }, () => ({ s: 0, h: 0 }));
  /** Meldet jeden Abschlag, für den Klang. */
  abschlag: (() => void) | null = null;
  /** 1: Flügel weit offen gebremst, Krallen vor. */
  greift = 0;
  /** 1: Beine hängen gerade nach unten, die Flügel stehen steil, damit sie neben den Mauern Platz haben. */
  packt = 0;
  maul = 0.08;
  /** Wie schnell er sich gerade bewegt, damit das Feuer mitfliegt. */
  readonly fahrt = new Vector3();
  private readonly war = new Vector3();
  private frisch = true;

  constructor(wurzel: Object3D, private readonly art: 'drache' | 'adler', private gross: number) {
    wurzel.updateMatrixWorld(true);
    const w = new Quaternion(), heim = new Quaternion();
    wurzel.getWorldQuaternion(heim).invert();
    wurzel.traverse((o) => {
      if (o instanceof SkinnedMesh) {
        o.material = this.stoff; o.frustumCulled = false; o.castShadow = false;
        const u = o.geometry.getAttribute('uv1'); if (u) o.geometry.setAttribute('aSchuppe', u);
      }
      // Drache und Adler teilen sich eine Datei: Doppelte Knochennamen bekommen beim Laden ein _1 angehängt
      if (o instanceof Bone) { o.parent!.getWorldQuaternion(w).premultiply(heim); this.knochen.set(o.name.replace(/_\d+$/, ''), { b: o, ruhe: o.quaternion.clone(), eltern: w.clone(), zurueck: w.clone().invert() }); }
    });
    this.stoff.uniforms.uFeder!.value = art === 'adler' ? 1 : 0;
    this.gruppe.add(wurzel);
    this.gruppe.scale.setScalar(gross);
    // Bis kurz vor dem ersten Auftritt unsichtbar tief unten mitgezeichnet, damit dann nichts stockt
    this.gruppe.position.y = -90;
  }

  groesse(g: number): void { this.gross = g; this.gruppe.scale.setScalar(g); }

  private static readonly q = new Quaternion();
  private static readonly d = new Quaternion();
  private dreh(name: string, x: number, y: number, z: number): void {
    const k = this.knochen.get(name);
    if (!k) return;
    const { q, d } = Flieger;
    d.setFromAxisAngle(Y, y).multiply(q.setFromAxisAngle(X, x)).multiply(q.setFromAxisAngle(Z, z));
    k.b.quaternion.copy(k.zurueck).multiply(d).multiply(k.eltern).multiply(k.ruhe);
  }

  ort(name: string, ziel: Vector3): Vector3 { const k = this.knochen.get(name); return k ? k.b.getWorldPosition(ziel) : ziel.copy(this.gruppe.position); }

  /** Richtung aus dem Maul heraus. */
  maulrichtung(ziel: Vector3): Vector3 { const a = new Vector3(); this.ort('kopf', a); this.ort('hals4', ziel); ziel.subVectors(a, ziel).normalize(); return ziel.lerp(this.vorn, 0.5).normalize(); }

  /** Beginnt eine Szene ohne Nachschwingen aus der letzten. */
  beginne(): void { this.frisch = true; this.fahrt.set(0, 0, 0); this.roll = this.wende = this.blickHoch = this.blickSeite = 0; for (const s of this.schweif) s.s = s.h = 0; this.gruppe.visible = true; }

  /** Nach dem Verschieben von außen: Der nächste Schritt misst von hier. */
  merke(): void { this.war.copy(this.gruppe.position); }

  private static readonly m = new Matrix4();
  private static readonly a = new Vector3();
  private static readonly o = new Vector3();
  private static readonly s = new Vector3();
  schritt(dt: number, zeit: number, ort: Vector3, richtung: Vector3, blick: Vector3 | null, mehr = 0): void {
    const { m, a, o, s, q } = Flieger, G = this.gruppe, drache = this.art === 'drache';
    // Kurvenlage: Er legt sich in die Kurve, so schnell er sich wendet
    const kurs = Math.atan2(-richtung.z, richtung.x), war = Math.atan2(-this.vorn.z, this.vorn.x), um = Math.atan2(Math.sin(kurs - war), Math.cos(kurs - war)) / Math.max(dt, 0.001);
    this.vorn.copy(richtung);
    this.wende = damp(this.wende, clamp(um, -2.5, 2.5), 4, dt);
    this.roll = damp(this.roll, clamp(this.wende * 0.95, -1.15, 1.15), 3, dt);
    // Schlagen beim Steigen, gleiten beim Sinken. Ein großer Flügel schlägt langsam
    const soll = clamp(0.42 + richtung.y * 2.4 + mehr + 0.22 * Math.sin(zeit * 0.55), 0.06, 1);
    this.schlag = damp(this.schlag, soll, 1.6, dt);
    const vorher = this.phase;
    this.phase = (this.phase + dt * (drache ? 0.52 : 0.95) * (0.62 + 0.55 * this.schlag)) % 1;
    if (this.phase < vorher && this.schlag > 0.3) this.abschlag?.();
    // Abschlag kräftig und etwas kürzer als der Aufschlag
    const p = this.phase < 0.44 ? (this.phase / 0.44) * Math.PI : Math.PI + ((this.phase - 0.44) / 0.56) * Math.PI, S = this.schlag, auf = Math.max(0, -Math.sin(p)), ab = Math.max(0, Math.sin(p));
    const arm = 0.20 + S * (0.10 + 0.62 * Math.cos(p)), unter = S * 0.30 * Math.cos(p - 0.55) - 0.10, hand = -0.14 + S * 0.46 * Math.cos(p - 1.15), falte = clamp(S * 0.62 * auf + 0.05 + Math.abs(this.roll) * 0.06, 0, 1) * (1 - this.greift * 0.8) * (1 - this.packt) + this.packt * (0.62 + 0.10 * S * Math.cos(p));
    const kipp = S * (0.30 * auf - 0.17 * ab) + this.greift * 0.45;
    for (const [n, v] of [['L', 1], ['R', -1]] as const) {
      // In der Kurve ist der innere Flügel etwas angezogen
      const f = clamp(falte + Math.max(0, -v * this.roll) * 0.14, 0, 1);
      this.dreh(`arm${n}`, v * (arm * (1 - this.packt * 0.72) + this.greift * 0.35 * (1 - this.packt) + this.packt * 1.05), v * f * 0.42, kipp);
      this.dreh(`unterarm${n}`, v * unter * (1 - this.packt * 0.6), v * -f * 0.95, 0);
      this.dreh(`hand${n}`, v * hand * (1 - this.packt * 0.6), v * f * 1.20, 0);
      for (let i = 1; i <= 4; i++) { const w = [0.55, 0.36, 0.18, 0][i - 1]!; this.dreh(`finger${i}a${n}`, v * S * 0.10 * Math.cos(p - 1.6), v * f * w, 0); this.dreh(`finger${i}b${n}`, v * (S * 0.26 * Math.cos(p - 2.0) + 0.07 * Math.sin(zeit * 9 + i * 1.7) * S), v * f * w * 0.5, 0); }
      for (let i = 1; i <= 3; i++) this.dreh(`schwinge${i}${n}`, v * (S * 0.34 * Math.cos(p - 1.9) + 0.10), v * f * (0.5 - i * 0.12), S * 0.3 * auf);
      this.dreh(`bein${n}`, 0, 0, (drache ? -0.08 : 0.9) * (1 - this.greift) + 0.05 * Math.sin(zeit * 1.7 + v) + this.greift * (drache ? 1.5 : -0.9) * (1 - this.packt) + this.packt * 1.15);
      this.dreh(`schenkel${n}`, 0, 0, -0.1 - this.greift * 0.7 * (1 - this.packt) + this.packt * 0.55); this.dreh(`fuss${n}`, 0, 0, this.packt * 0.25); this.dreh(`klaue${n}`, 0, 0, 0.16 * Math.sin(zeit * 1.3 + v) + this.greift * 0.7);
    }
    // Der Rumpf hebt sich beim Abschlag und nickt leicht dagegen
    const hebt = -Math.sin(p - 0.35) * S * 0.42 * this.gross, nick = 0.055 * S * Math.sin(p - 0.9);
    a.copy(richtung).normalize(); o.copy(Y).addScaledVector(a, -a.y).normalize(); s.crossVectors(a, o);
    G.quaternion.setFromRotationMatrix(m.makeBasis(a, o, s)).multiply(q.setFromAxisAngle(X, -this.roll)).multiply(q.setFromAxisAngle(Z, nick));
    if (!this.frisch && dt > 0) this.fahrt.lerp(o.subVectors(ort, this.war).divideScalar(dt), 0.4);
    this.frisch = false; this.war.copy(ort);
    G.position.copy(ort); G.position.y += hebt;
    // Hals und Kopf suchen das Ziel und gleichen das Nicken aus
    let seite = this.roll * 0.12, hoch = 0;
    if (blick) { const b = o.subVectors(blick, G.position).applyQuaternion(q.copy(G.quaternion).invert()).normalize(); seite = clamp(Math.atan2(-b.z, b.x), -1.25, 1.25); hoch = clamp(Math.asin(clamp(b.y, -1, 1)), -0.8, 0.8); }
    this.blickSeite = damp(this.blickSeite, seite, 2.6, dt); this.blickHoch = damp(this.blickHoch, hoch, 2.6, dt);
    const teil = drache ? 6 : 2;
    for (let i = 1; i <= teil; i++) {
      const w = Math.sin(zeit * 1.1 - i * 0.7) * 0.035 + (i < 4 ? 0.05 : -0.05) * S * Math.sin(p - 0.6 - i * 0.25);
      this.dreh(drache ? (i === 6 ? 'kopf' : `hals${i}`) : i === 1 ? 'hals' : 'kopf', i === teil ? this.roll * 0.45 : 0, this.blickSeite / teil + Math.sin(zeit * 0.8 - i * 0.6) * 0.03, this.blickHoch / teil + w - nick / teil);
    }
    this.dreh('kiefer', 0, 0, 0.16 - this.maul);
    this.dreh('brust', 0, 0, -nick * 0.5);
    // Der Schwanz zieht jeder Bewegung nach, Glied für Glied später
    let vs = -this.wende * 0.17, vh = -nick * 1.1 + richtung.y * 0.05;
    this.schweif.forEach((g, i) => {
      g.s = damp(g.s, vs, 7 - i * 0.55, dt); g.h = damp(g.h, vh, 7 - i * 0.55, dt); vs = g.s; vh = g.h;
      this.dreh(`schwanz${i + 1}`, 0, g.s + Math.sin(zeit * 1.35 - i * 0.62) * (0.045 + i * 0.012), g.h + Math.sin(zeit * 1.05 - i * 0.7) * 0.03);
    });
    this.dreh('schwanz', this.roll * 0.3, -this.wende * 0.12, 0.12 * Math.sin(p) * S - this.greift * 0.5);
  }
}

/** So weit vor den Mauern fliegt er beim Greifen, dorthin holt er auch sein Opfer. Dahinter wären Türme und schwebende Inseln im Weg. */
export const KRALLENTIEFE = 3.5;
/** So weit vorn hängt der Gepackte bei `x`: über der Mitte weiter, sonst streift der hintere Flügel den Turm. */
export const krallentiefe = (x: number): number => KRALLENTIEFE + 1.5 * (1 - smoothstep(Math.abs(x), 1.5, 6.5));
export type Szene = 'frontal' | 'zurueck' | 'links' | 'rechts' | 'kreis' | 'tief' | 'kampf';
export type Drachenlaut = 'drache' | 'schwinge' | 'feuerstoss' | 'adlerschrei';
const FEUER = new Color(3.0, 1.15, 0.28), GLUT = new Color(5.5, 2.0, 0.4), FEDER = new Color(0.55, 0.40, 0.25);
const zwischen = (a: number, b: number) => a + Math.random() * (b - a), muenze = () => (Math.random() < 0.5 ? -1 : 1);

export class Drachenschau {
  readonly gruppe = new Group();
  private readonly drache: Flieger;
  private readonly adler: Flieger;
  private beutel: Szene[] = [];
  private letzte: Szene | null = null;
  private szene: Szene | null = null;
  private bahn: CatmullRomCurve3 | null = null;
  private t = 0;
  private dauer = 1;
  private pause = 7;
  private zeit = 0;
  /** Feuerstöße: von wann bis wann, als Anteil der Szene. */
  private feuer: [number, number][] = [];
  private gebruellt = 0;
  private rest = 0;
  private krach = 0;
  private spiegel = 1;
  /** Ort und Lautstärke der Laute macht das Spiel. */
  laut: ((was: Drachenlaut, laut: number) => void) | null = null;
  /** Er rauscht gerade über die Kamera. */
  ueber: (() => void) | null = null;
  private drueber = false;

  constructor(drache: Object3D, adler: Object3D, private readonly teilchen: Teilchensystem) {
    this.drache = new Flieger(drache, 'drache', 0.82);
    this.adler = new Flieger(adler, 'adler', 1.5);
    this.schatten.rotation.x = -Math.PI / 2; this.schatten.renderOrder = 61; this.zeichen.renderOrder = 62; this.schatten.visible = this.zeichen.visible = false;
    for (const m of [this.schatten, this.zeichen]) m.layers.set(EBENE_WEICH);
    this.gruppe.add(this.drache.gruppe, this.adler.gruppe, this.schatten, this.zeichen);
    this.drache.abschlag = () => { if (this.nah < 60) this.laut?.('schwinge', clamp(1.1 - this.nah / 60, 0.12, 1)); };
  }
  private nah = 99;

  private naechste(): Szene {
    if (!this.beutel.length) {
      this.beutel = ['frontal', 'frontal', 'frontal', 'zurueck', Math.random() < 0.5 ? 'links' : 'rechts', Math.random() < 0.5 ? 'kreis' : 'tief', 'kampf'];
      for (let i = this.beutel.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.beutel[i], this.beutel[j]] = [this.beutel[j]!, this.beutel[i]!]; }
      // Der erste Auftritt ist immer der große
      if (!this.letzte) { const i = this.beutel.indexOf('frontal'); [this.beutel[0], this.beutel[i]] = [this.beutel[i]!, this.beutel[0]!]; }
    }
    return this.beutel.shift()!;
  }

  starte(was: Szene, kamera: PerspectiveCamera): void {
    kamera.updateMatrixWorld();
    const C = kamera.position, r = zwischen, v = (x: number, y: number, z: number) => new Vector3(x, y, z);
    this.szene = this.letzte = was; this.t = 0; this.gebruellt = 0; this.drueber = false; this.krach = 0; this.spiegel = muenze();
    this.feuer = []; this.drache.greift = this.adler.greift = 0; this.adler.gruppe.visible = false;
    const s = was === 'rechts' ? -1 : was === 'links' ? 1 : muenze();
    let p: Vector3[] = [];
    // Alle Wege führen um die Mauern herum: rechts am Giebel vorbei (er steht bei x -9 bis 3, z -20 bis -14, bis y 14), hinter ihm entlang oder über alles hinweg.
    // Das Schloss (x -4 bis 26, z -78 bis -67) umfliegt er seitlich. `node werkzeuge/drache.mjs … stoss` prüft jeden Punkt der Haut gegen alle Mauern
    if (was === 'frontal') {
      const x = r(10.7, 11.3), y = r(6.4, 7.0), weit = s > 0 ? -58 : 66;
      p = [v(weit, r(17, 22), -62), v(weit * 0.5, r(12, 14), -54), v(weit * 0.15 + x * 0.7, 9, -44), v(x, y + 0.4, -35), v(x, y, -28), v(x, y + 1.6, -21.5), v(x - 0.2, y + 4.2, -13), v(x - 1.5, y + 8, -2), v(3, 18, Math.max(12, C.z)), v(0, 25, C.z + 30)];
      this.dauer = r(9.5, 11.5); if (Math.random() < 0.8) this.feuer.push([0.42, 0.56]);
    } else if (was === 'zurueck') {
      const x = r(10.9, 11.6), weit = s > 0 ? -48 : 60;
      p = [v(2, 22, C.z + 14), v(5, 17.5, C.z), v(x - 1, 14, 2), v(x, 11.2, -11), v(x, 8.2, -21), v(x - 0.2, r(6.4, 7.4), -31), v(x * 0.7 + weit * 0.15, 8.5, -44), v(weit * 0.5, 13, -54), v(weit * 1.1, 21, -70)];
      this.dauer = r(8.5, 10.5); if (Math.random() < 0.4) this.feuer.push([0.55, 0.68]);
    } else if (was === 'links' || was === 'rechts') {
      const h = () => r(7, 9.6);
      p = [v(-s * 62, h() + 3, -42), v(-s * 28, h(), -34), v(r(-2, 2), h(), -32.5), v(s * 28, h(), -34), v(s * 64, h() + 5, -44)];
      this.dauer = r(9, 11.5); if (Math.random() < 0.7) { const a = r(0.36, 0.5); this.feuer.push([a, a + 0.13]); }
    } else if (was === 'kreis') {
      const m = v(r(2, 8), r(10.6, 12), -45), R = r(10, 13), n = 9;
      p = [v(-s * 72, 20, -48)]; for (let i = 0; i <= n; i++) { const a = (i / n) * 5.6 + 2.6; p.push(v(m.x + s * Math.cos(a) * R, m.y + Math.sin(a * 1.7) * 2.5, m.z + Math.sin(a) * R * 0.7)); } p.push(v(s * 74, 24, -52));
      this.dauer = r(17, 21); const a = r(0.3, 0.45); this.feuer.push([a, a + 0.08], [a + 0.24, a + 0.31]);
    } else if (was === 'tief') {
      // Taucht hinter der Burg ins Tal und schießt rechts neben dem Giebel wieder hoch
      p = [v(-56, 20, -50), v(-26, 13, -42), v(-6, 4.5, -36), v(6, 2.2, -33), v(11, 3.6, -31), v(11.6, 7, -29.5), v(12, 13, -28.5), v(12 + s * 4, 26, -26), v(12 + s * 12, 40, -26)];
      this.dauer = r(8, 9.5); this.feuer.push([0.62, 0.76]);
    } else { this.dauer = 21; this.adler.beginne(); this.platz.set(r(4, 9), 12, -45); }
    this.bahn = p.length ? new CatmullRomCurve3(p, false, 'centripetal') : null;
    this.bahn?.getLengths(120);
    this.drache.beginne();
  }

  private static readonly o = new Vector3();
  private static readonly r = new Vector3();
  private static readonly k = new Vector3();
  /** Sein Schatten auf dem Boden, solange er sich jemanden aussucht. */
  readonly schatten = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uZu: { value: 0 }, uFest: { value: 0 }, uZeit: gemeinsam.uZeit },
    vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    // Umriss von oben: Leib, Schwanz und zwei schlagende Schwingen, dazu ein glühender Rand, sobald er feststeht
    fragmentShader: `varying vec2 u; uniform float uZu,uFest,uZeit;
      void main(){ float s=.92+.08*sin(uZeit*7.), w=abs(u.x)/s, y=u.y; float fl=smoothstep(.10,.0,abs(y-.16+w*w*.35)-.30*(1.-w)*(.8+.2*cos(w*19.)))*step(w,1.);
        float leib=smoothstep(.05,.0,abs(u.x)-.13*smoothstep(-.95,.1,y)*smoothstep(.95,.5,y)); float form=max(fl,leib)*smoothstep(1.,.85,length(u*vec2(.9,1.)));
        float d=length(u), ring=exp(-pow((d-.86+.05*sin(uZeit*11.)*uFest)*16.,2.));
        float a=form*(.30+.42*uZu)*uZu+ring*(.25+.65*uFest)*uZu; vec3 c=mix(vec3(.02,.015,.04),mix(vec3(1.3,.75,.25),vec3(2.6,.55,.12),uFest),ring/(ring+form+.001)); gl_FragColor=vec4(c,a); }`,
  }));

  /** Drei glühende Krallenspuren über der Stelle, damit man die Warnung auch im Getümmel sieht. */
  readonly zeichen = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, uniforms: { uZu: this.schatten.material.uniforms.uZu!, uFest: this.schatten.material.uniforms.uFest!, uZeit: gemeinsam.uZeit },
    vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 u; uniform float uZu,uFest,uZeit;
      void main(){ float a=0.; for(int i=-1;i<2;i++){ float f=float(i), x=u.x-f*.42+u.y*.22-.10*u.y*u.y, l=1.-abs(f)*.16, b=.17*sqrt(max(0.,1.-pow(abs(u.y)/l,1.6)))*(.55+.45*smoothstep(-1.,.6,u.y)); a=max(a,smoothstep(b,b*.45,abs(x))*step(abs(u.y),l)); }
        float puls=mix(.80,.70+.30*sin(uZeit*26.),uFest), hof=exp(-dot(u,u)*2.6)*.35; vec3 c=mix(vec3(1.6,1.0,.35),vec3(3.0,.7,.14),uFest); gl_FragColor=vec4(c*(a+hof*.6),max(a*.95,hof)*uZu*puls); }`,
  }));

  private klauen = false;
  private stiess = 0;
  private readonly heim = new Vector3();
  /** Der Griff nach einem Kämpfer. Alles folgt den Regeln: Schatten, Sturz, Krallen am Opfer, Abflug. Gibt zurück, ob er gerade läuft. */
  greife(dt: number, z: Zustand, a: number, kamera: PerspectiveCamera): boolean {
    const D = this.drache, S = this.schatten, u = S.material.uniforms, t = z.drache - 1 + a;
    S.visible = z.drache > 0 && t < GREIFER.warnung + 4;
    this.zeichen.visible = S.visible;
    if (S.visible) {
      const zu = smoothstep(t, 0, GREIFER.warnung * 0.8); u.uZu!.value = zu; u.uFest!.value = damp(u.uFest!.value, stehtFest(z) ? 1 : 0, 12, dt);
      const x = z.dracheX / 1000; S.position.set(damp(S.position.x, x, t < 2 ? 999 : 14, dt), z.dracheY / 1000 + 0.16, 0.35); this.zeichen.position.set(S.position.x, S.position.y + 3.05 + (stehtFest(z) ? 0 : 0.12 * Math.sin(this.zeit * 5)), 0.4); this.zeichen.scale.setScalar(stehtFest(z) ? 1.15 : 0.95); S.scale.set(5.6 - 2.6 * zu, 3.6 - 1.2 * zu, 1);
    }
    if (z.drache === 0 || t < GREIFER.warnung - 40) {
      if (this.klauen) { this.klauen = false; D.gruppe.visible = false; D.packt = D.greift = 0; D.groesse(0.82); this.pause = Math.max(this.pause, 4); }
      // Während der Schatten kreist, ist er noch weit oben und unsichtbar
      if (z.drache > 0 && this.szene) { this.szene = null; D.gruppe.visible = this.adler.gruppe.visible = false; }
      return z.drache > 0;
    }
    if (!this.klauen) { this.klauen = true; this.szene = null; this.adler.gruppe.visible = false; D.groesse(0.5); D.beginne(); D.packt = 1; this.stiess = 0; D.stoff.uniforms.uGlut!.value = 0; }
    const { o, r } = Drachenschau, seite = z.dracheSeite, T = t - GREIFER.warnung, war = this.heim.copy(D.gruppe.position), X = z.dracheX / 1000, Y = z.dracheY / 1000 + 1.5;
    // Wohin die Krallen gehören
    if (T < 0) { const s = 1 + T / 40, e = s * s * (3 - 2 * s); o.set(X - seite * 15 * (1 - e), Y + 17 * (1 - s) ** 1.6, krallentiefe(X) + 4 * (1 - e)); }
    else {
      const weg = Math.max(0, T - this.los);
      if (z.beute >= 0) { this.los = T; o.set(z.kaempfer[z.beute]!.x / 1000, z.kaempfer[z.beute]!.y / 1000 + 1.5, krallentiefe(z.kaempfer[z.beute]!.x / 1000)); }
      else { const b = krallenort(z, this.los), w = weg / 48; o.set(b.x / 1000 + seite * w * w * 7, b.y / 1000 + 1.5 + w * 4 + w * w * 9, krallentiefe(b.x / 1000) + w * 3); }
    }
    if (T < 0) this.los = 0;
    if (!this.stiess && T > -26) { this.stiess = 1; this.laut?.('schwinge', 1); }
    r.set(seite * 0.95, T < -6 ? -0.42 : 0.30, 0.02).normalize(); this.kursG.lerp(r, T < -39 ? 1 : 1 - Math.exp(-dt * 7)).normalize();
    D.greift = damp(D.greift, 0.5, 6, dt); D.maul = damp(D.maul, 0.34, 6, dt);
    // Erst die Haltung, dann so verschieben, dass die Füße genau am Opfer sitzen
    D.schritt(dt, this.zeit, war, this.kursG, T > 20 ? null : r.copy(o), 0.9);
    D.gruppe.updateMatrixWorld(true); D.ort('fussL', r); const m = D.ort('fussR', Drachenschau.k).add(r).multiplyScalar(0.5);
    D.gruppe.position.add(o.sub(m)); D.merke();
    this.nah = D.gruppe.position.distanceTo(kamera.position);
    return true;
  }
  private los = 0;
  private readonly kursG = new Vector3(1, 0, 0);

  schritt(dt: number, kamera: PerspectiveCamera, kampf: boolean, z?: Zustand, a = 1): void {
    this.zeit += dt;
    if (z && this.greife(dt, z, a, kamera)) return;
    // Am Tag nur zur Schau fliegen, wenn bis zum nächsten Angriff genug Zeit bleibt
    if (z && z.windAn && kampf && !this.szene && !istNacht(z) && z.uhr + angriffsdauer(z) < abend(z) && z.drachePause < 600) return;
    if (!this.szene && this.pause < 4) this.drache.gruppe.visible = this.adler.gruppe.visible = false;
    if (!this.szene) { if (kampf && (this.pause -= dt) <= 0) this.starte(this.naechste(), kamera); return; }
    this.t += dt;
    const u = this.t / this.dauer, { o, r, k } = Drachenschau;
    if (u >= 1) { this.szene = null; this.drache.gruppe.visible = this.adler.gruppe.visible = false; this.pause = zwischen(13, 28); return; }
    if (this.bahn) {
      // Frontal bremst er vor der Burg mit offenen Flügeln, faucht und zieht dann über die Köpfe hinweg
      const vorn = this.szene === 'frontal', w = u + (vorn ? 0.7 : this.szene === 'kreis' ? 0 : 0.5) * Math.sin(u * 6.2832) / 6.2832, bremst = vorn ? Math.exp(-(((u - 0.49) / 0.12) ** 2)) : 0;
      this.drache.greift = bremst * 0.55;
      this.bahn.getPointAt(w, o); this.bahn.getTangentAt(w, r);
      const ziel = this.szene === 'frontal' ? (u < 0.8 ? k.copy(kamera.position) : null) : this.szene === 'tief' || (this.szene !== 'zurueck' && u > 0.3 && u < 0.7) ? k.set(0, 2, 0) : null;
      this.drache.schritt(dt, this.zeit, o, r, ziel, this.szene === 'tief' && u > 0.45 ? 0.5 : bremst * 0.6);
      if (!this.drueber && (this.szene === 'frontal' ? o.z > -4 : this.szene === 'zurueck' && o.z < kamera.position.z)) { this.drueber = true; this.ueber?.(); }
    } else this.kaempfe(dt, u);
    this.nah = this.drache.gruppe.position.distanceTo(kamera.position);
    this.atme(dt, u);
  }

  /** Feuerstoß: erst glüht die Kehle, dann geht das Maul auf. */
  private atme(dt: number, u: number): void {
    const vor = 0.9 / this.dauer; let glut = 0, brennt = false;
    for (const [a, b] of this.feuer) { if (u > a - vor && u < b + vor * 0.4) glut = Math.max(glut, smoothstep(u, a - vor, a) * (1 - smoothstep(u, b, b + vor * 0.4))); if (u > a && u < b) brennt = true; }
    this.drache.stoff.uniforms.uGlut!.value = glut * (brennt ? 0.85 + 0.15 * Math.sin(this.zeit * 31) : 0.8);
    const bruellt = this.feuer.length ? 0 : smoothstep(u, 0.36, 0.42) * (1 - smoothstep(u, 0.54, 0.6));
    this.drache.maul = damp(this.drache.maul, 0.04 + Math.max(glut, bruellt) * 0.42, 9, dt);
    if (!this.gebruellt && u > (this.feuer[0]?.[0] ?? 0.42) - vor * 1.3) { this.gebruellt = 1; this.laut?.('drache', clamp(1.15 - this.nah / 130, 0.3, 1)); }
    if (!brennt) { this.rest = 0; return; }
    if (this.gebruellt === 1) { this.gebruellt = 2; this.laut?.('feuerstoss', clamp(1.1 - this.nah / 110, 0.25, 1)); }
    const { o, r } = Drachenschau, F = this.drache.fahrt; this.drache.ort('kiefer', o); this.drache.maulrichtung(r); o.addScaledVector(r, 1.5);
    for (this.rest += dt * (einstellungen.ruhig ? 34 : 62); this.rest > 1; this.rest--) {
      const v = zwischen(17, 25), s = () => zwischen(-1.5, 1.5);
      this.teilchen.neu({ x: o.x + r.x * zwischen(0, 0.8), y: o.y + r.y * 0.4, z: o.z + r.z * zwischen(0, 0.8), vx: F.x + r.x * v + s(), vy: F.y + r.y * v + s(), vz: F.z + r.z * v + s(), form: Form.Feuer, zug: 1.5, schwer: -1.4, g0: 0.45, g1: zwischen(2.6, 4.6), dauer: zwischen(0.6, 1.05), vd: s() }, FEUER, 1);
      if (Math.random() < 0.4) this.teilchen.neu({ x: o.x, y: o.y, z: o.z, vx: F.x + r.x * v * 1.1 + s() * 2, vy: F.y + r.y * v + s() * 2, vz: F.z + r.z * v + s(), form: Form.Funke, streck: 5, zug: 0.9, schwer: 3, g0: 0.12, g1: 0.03, dauer: 1.1, glut: 1 }, GLUT, 1);
    }
  }

  private readonly platz = new Vector3();
  private readonly vorD = new Vector3();
  private readonly vorA = new Vector3();
  /** Luftkampf in der Ferne: Sie umkreisen einander, prallen zusammen, der Drache speit, der Adler weicht nach oben aus. */
  private kaempfe(dt: number, u: number): void {
    const t = this.t, s = this.spiegel, D = new Vector3(), A = new Vector3(), M = new Vector3(Math.sin(t * 0.23) * 4 * s, Math.sin(t * 0.41) * 1.6, Math.sin(t * 0.3) * 5).add(this.platz);
    // Alle gut vier Sekunden stoßen sie zusammen
    const takt = 4.3, nr = Math.floor(t / takt), f = (t % takt) / takt, zu = Math.exp(-(((f - 0.62) / 0.13) ** 2)), R = 9.2 - 6.6 * zu, w = s * (t * 0.62 + Math.sin(t * 0.37) * 0.7);
    D.set(Math.cos(w) * R, Math.sin(w * 1.6) * 3 + zu * 0.5, Math.sin(w) * R * 0.6).add(M);
    A.set(-Math.cos(w) * R, 2.6 - Math.sin(w * 1.6) * 3.4 + (1 - zu) * 1.5, -Math.sin(w) * R * 0.6).add(M);
    const rein = 1 - smoothstep(t, 0, 3), raus = smoothstep(u, 0.84, 1);
    D.x -= s * rein * rein * 62; D.y += rein * 10; A.x += s * rein * rein * 62; A.y += rein * 16; D.x += s * raus * raus * 70; D.y += raus * 12; A.x += s * raus * raus * 95; A.y += raus * 30;
    const zuA = new Vector3().subVectors(A, D).normalize(), vD = new Vector3().subVectors(D, this.vorD), vA = new Vector3().subVectors(A, this.vorA), neu = t <= dt * 1.5;
    this.vorD.copy(D); this.vorA.copy(A);
    if (neu) { vD.set(s, 0, 0); vA.set(-s, 0, 0); }
    const nah = zu * (1 - rein) * (1 - raus);
    vD.normalize().lerp(zuA, 0.25 + 0.6 * nah).normalize(); vA.normalize().lerp(zuA.clone().negate(), 0.2 + 0.7 * nah).normalize(); vA.y += nah * 0.25; vA.normalize();
    this.drache.greift = damp(this.drache.greift, nah, 7, dt); this.adler.greift = damp(this.adler.greift, nah, 7, dt);
    this.drache.schritt(dt, this.zeit, D, this.lenke(this.kursD, vD, dt, neu), A, 0.3); this.adler.schritt(dt, this.zeit, A, this.lenke(this.kursA, vA, dt, neu), D, 0.35);
    if (f > 0.60 && this.krach <= nr && rein < 0.1 && raus < 0.1) {
      this.krach = nr + 1; const m = D.lerp(A, 0.5);
      if (nr % 2) this.laut?.('adlerschrei', 0.42);
      for (let i = 0; i < (einstellungen.ruhig ? 14 : 30); i++) { const a = Math.random() * 6.283, v = zwischen(2, 9); this.teilchen.neu({ x: m.x, y: m.y, z: m.z, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: zwischen(-3, 3), form: i % 2 ? Form.Blatt : Form.Funke, streck: i % 2 ? 2.4 : 5, zug: i % 2 ? 1.6 : 2.2, schwer: i % 2 ? 1.2 : 5, g0: i % 2 ? 0.55 : 0.28, g1: i % 2 ? 0.45 : 0.05, dauer: i % 2 ? zwischen(1.6, 3) : 0.6, vd: zwischen(-4, 4), glut: i % 2 ? 0 : 1 }, i % 2 ? FEDER : GLUT, 1); }
      if (nr % 2 === 0) { const a = (t + 1.0) / this.dauer; this.feuer.push([a, a + 1.0 / this.dauer]); this.gebruellt = 0; }
    }
  }
  private readonly kursD = new Vector3(1, 0, 0);
  private readonly kursA = new Vector3(1, 0, 0);
  /** Niemand dreht sich auf der Stelle um. */
  private lenke(ist: Vector3, soll: Vector3, dt: number, sofort: boolean): Vector3 { return sofort ? ist.copy(soll) : ist.lerp(soll, 1 - Math.exp(-dt * 2.6)).normalize(); }
}
