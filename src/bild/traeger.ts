/**
 * Beepbobs Arena: Flugdeck eines Trägerschiffs im Erdorbit, Deck, Aufbauten, Aufzüge und Jäger kommen aus `blender/traeger.py`.
 * Bis sie geladen sind, stehen hier schlichte Klötze.
 * Was begehbar ist und was trifft, sagen allein die Regeln (`src/regeln/traeger.ts`).
 * Hier bewegt sich alles: Radarschüssel, Scannerringe, Lämpchen, Energieleitungen, Wartungsroboter, Jäger, Verkehr in der Ferne, Sonnenstrahlen und Schatten.
 */
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, type BufferGeometry, Color, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, PlaneGeometry, ShaderMaterial, SphereGeometry, Vector4, Object3D } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { einstellungen, type Stufe } from '../einstellungen';
import { TRAEGER } from '../regeln/arena';
import { stelle } from '../regeln/leuchtturm';
import type { Zustand } from '../regeln/spiel';
import { ABLAUF, JAEGER, jaeger, LIFT, neigung, parkt, sonnenstand, Teil, teilVon } from '../regeln/traeger';
import { Form, type Teilchensystem } from './effekte';
import { EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';

type Ton = readonly [number, number, number];
const STAHL: Ton = [0.046, 0.054, 0.072], HELL: Ton = [0.115, 0.130, 0.160];
/** So viele Schattenwerfer kennt das Sonnenlicht: Dächer, Brücke, Aufzüge, obere Etagen und dreimal das geparkte Schiff. */
const DAECHER = 11;
/** Mitte des Scanners und Gelenk der Radarschüssel, wie in `blender/traeger.py`. */
/** Düsen der beiden Schiffe, die landen und starten: Ort und Halbmesser, passend zu `zange` und `faehre` in blender/traeger.py. */
const ZANGE = [[1.54, 0.8, 0, 0.26], [1.19, 1.2, 0, 0.09], [1.19, 0.42, 0, 0.09]] as const;
const FAEHRE = [[1.66, 0.8, 0, 0.18], [0.11, 1.42, 0.92, 0.14], [0.11, 1.42, -0.92, 0.14], [1.81, 1.42, 0.92, 0.14], [1.81, 1.42, -0.92, 0.14]] as const;
/** Schweif der Schiffe in der Ferne, hinter dem Haupttriebwerk. */
const SCHWEIF = { geleit: [[4.8, 0, 0, 0.6]], dreizack: [[1.0, 0.92, 0, 0.3]], bomber: [[2.35, 1.08, 0, 0.42]], ringschiff: [[1.8, 1.16, 0, 0.3]], zange: [[1.54, 0.8, 0, 0.28]] } as const;
const SCANNER = [0, 3.6, -11.8] as const, RADAR = [-7.6, 5.3, -11.2] as const;
const FUNKEN = new Color(3.4, 2.3, 1.2), DAMPF = new Color(0.42, 0.52, 0.62), DUESE = new Color(0.5, 2.2, 3.4), QUALM = new Color(0.45, 0.48, 0.55), GLUT = new Color(3.2, 1.3, 0.3);

/** Sammelt eingefärbte Grundformen zu einem Netz. `uv` heißt hier Verdeckung und Material: 0 matt, 0,5 Metall, 1 leuchtet. */
class Bau {
  private readonly teile: BufferGeometry[] = [];
  form(g: BufferGeometry, t: Ton, art = 0): this {
    const o = g.index ? g.toNonIndexed() : g, n = o.getAttribute('position').count, uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) uv.set([1, art], i * 2);
    o.computeVertexNormals();
    o.setAttribute('color', new Float32BufferAttribute(Array.from({ length: n }, () => [...t]).flat(), 3));
    o.setAttribute('uv', new BufferAttribute(uv, 2));
    this.teile.push(o);
    return this;
  }
  /** Quader von x0 bis x1, y0 bis y1, z0 bis z1. */
  kiste(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, t: Ton, art = 0): this {
    return this.form(new BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), t, art);
  }
  netz(guete: number, weich = true): Mesh {
    const m = new Mesh(mergeGeometries(this.teile), gemaelde('fest', guete));
    if (weich) m.layers.set(EBENE_WEICH);
    return m;
  }
}

export class TraegerBild {
  readonly gruppe = new Group();
  /** Schräglage von -1 bis 1, weich. */
  schraeg = 0;
  /** Stärke der Sonne, 0 bis 1, weich. */
  sonne = 0;
  /** Wo sie am Himmel steht, von -1 links bis 1 rechts. */
  sonnenort = 0;
  private readonly lifte: Group[] = [];
  /** Was landet und startet: von der einen Seite kommt der Zangenjäger, von der anderen die Fähre. */
  private readonly jaeger = new Group();
  private readonly landende: { wurzel: Group; gestell: Mesh | null; flammen: Mesh[] }[] = [];
  private gestell = 0;
  private schwebt: Mesh | null = null;
  private readonly bahn: Mesh;
  private readonly strahlen;
  private readonly sonnenlicht: Mesh[];
  private rauch = 0;

  private readonly grob: Mesh;
  private readonly lampen = { uZeit: gemeinsam.uZeit, uAlarm: { value: 0 }, uRuhig: { value: 0 } };
  private readonly radar = new Group();
  private readonly ringe: Mesh[] = [];
  private readonly roboter = new Group();
  private readonly ferne: { netz: Group; tempo: number; y: number; z: number; ab: number }[] = [];
  private kern: Mesh | null = null;
  private moebliert = false;
  private dampft = 1;
  private funkt = 0;

  constructor(private readonly guete: number, private readonly stufe: Stufe, private readonly teilchen: Teilchensystem) {
    const G = this.gruppe, deck = new Bau();
    for (const p of TRAEGER.plattformen) {
      const a = p.links / 1000, b = p.rechts / 1000, y = p.oben / 1000;
      if (p.durchlaessig) deck.kiste(a, b, y - 0.25, y, -3.4, 0.9, STAHL);
      else deck.kiste(a, b, -0.45, 0, -7.5, 1.9, STAHL).kiste(a + 0.1, b - 0.1, -5, -0.45, -7.5, 1.2, HELL);
    }
    this.grob = deck.netz(guete, false);
    G.add(this.grob);
    for (const s of [-1, 1]) {
      const b = LIFT.halb / 1000, g = new Group();
      g.add(new Bau().kiste(-b, b, -0.22, 0, -4.4, 1.7, STAHL).netz(guete));
      g.position.x = s * LIFT.x / 1000;
      G.add(g);
      this.lifte.push(g);
    }

    for (const duesen of [ZANGE, FAEHRE]) {
      const wurzel = new Group(), flammen = this.feuer(duesen);
      // Bis die Modelle da sind: Kapsel, Rahmen und Triebwerksblock
      wurzel.add(new Bau().kiste(-1.7, -0.8, 0.4, 1.2, -0.4, 0.4, HELL).kiste(-0.8, 0.9, 0.7, 0.9, -0.2, 0.2, HELL).kiste(0.9, 1.5, 0.3, 1.4, -0.6, 0.6, HELL).netz(guete), ...flammen);
      this.landende.push({ wurzel, gestell: null, flammen });
      this.jaeger.add(wurzel);
    }
    this.jaeger.scale.setScalar(1.25);
    this.jaeger.visible = false;
    G.add(this.jaeger);

    // Leuchtende Bahn, auf der er gleich landet oder startet
    this.bahn = new Mesh(new PlaneGeometry(1, 1).translate(0.5, 0, 0), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uAn: { value: 0 }, uZeit: gemeinsam.uZeit, uLang: { value: 24 } },
      vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 vU; uniform float uAn,uZeit,uLang;
        void main(){ float m=vU.x*uLang, q=abs(vU.y-.5)*2., s=fract(m*.5-uZeit*2.4+q*.35), a=smoothstep(0.,.12,s)*smoothstep(.42,.3,s)*smoothstep(1.,.7,q)*.7+smoothstep(.09,0.,abs(q-.92));
          gl_FragColor=vec4(vec3(2.6,.42,.10)*a*uAn*.8*smoothstep(1.,.8,vU.x),1.); }`,
    }));
    this.bahn.renderOrder = 74;
    this.bahn.layers.set(EBENE_WEICH);
    G.add(this.bahn);

    // Sonnenlicht in der Kampfebene: Für jeden Punkt wird wie in den Regeln geprüft, ob etwas die Sonne verdeckt
    this.strahlen = { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, uStand: { value: 0 }, uAn: { value: 0 }, uDach: { value: Array.from({ length: DAECHER }, () => new Vector4()) } };
    const licht = (flach: boolean) => new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.strahlen,
      vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vW; uniform float uZeit,uStand,uAn; uniform sampler2D uPinsel; uniform vec4 uDach[${DAECHER}];
        void main(){ float frei=1., kante=0.; vec2 p=vW.xy;
          for(int i=0;i<${DAECHER};i++){ vec4 d=uDach[i]; if(d.w<.5||d.z<=p.y+.03) continue; float x=p.x+uStand*(d.z-p.y), innen=min(x-d.x,d.y-x); frei*=smoothstep(.10,-.10,innen); kante=max(kante,smoothstep(.12,.0,abs(innen))); }
          float s=texture2D(uPinsel,vec2((p.x-uStand*p.y)*.10,uZeit*.012)).r;
          ${flach ? 'vec3 c=vec3(2.3,1.05,.30)*frei*(.38+.30*s)+vec3(.1,1.5,1.7)*kante*.55; float a=1.;'
            : 'vec3 c=vec3(1.0,.48,.14)*frei*(.03+.22*s*s); float a=smoothstep(-.1,.5,p.y)*smoothstep(11.,5.,p.y)*smoothstep(15.,11.,abs(p.x));'}
          gl_FragColor=vec4(c*a*uAn,1.); }`,
    });
    const boden = new Mesh(mergeGeometries(TRAEGER.plattformen.map((q) => new PlaneGeometry((q.rechts - q.links) / 1000, q.durchlaessig ? 4.2 : 9.3).rotateX(-Math.PI / 2)
      .translate((q.links + q.rechts) / 2000, q.oben / 1000 + 0.02, q.durchlaessig ? -1.25 : -2.8))), licht(true));
    const luft = new Mesh(new PlaneGeometry(32, 12).translate(0, 5.5, -1.15), licht(false));
    boden.renderOrder = 61;
    luft.renderOrder = 73;
    for (const m of [boden, luft]) { m.layers.set(EBENE_WEICH); m.frustumCulled = false; }
    G.add(boden, luft);
    this.sonnenlicht = [boden, luft];
  }

  /** Triebwerksflammen eines Schiffs, das landet und startet. */
  private feuer(duesen: readonly (readonly [number, number, number, number])[]): Mesh[] {
    return duesen.map(([x, y, z, r]) => {
      const f = new Mesh(new CylinderGeometry(0, 0.20, 1, 10, 1, true).translate(0, 0.5, 0).rotateZ(-Math.PI / 2), new ShaderMaterial({
        transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uZeit: gemeinsam.uZeit },
        vertexShader: 'varying float vL; void main(){ vL=position.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: 'varying float vL; uniform float uZeit; void main(){ gl_FragColor=vec4(mix(vec3(1.6,2.6,3.2),vec3(.1,.7,1.6),vL)*(1.-vL)*(.8+.2*sin(uZeit*70.)),1.); }',
      }));
      f.position.set(x, y, z);
      f.userData.dick = r / 0.2;
      f.layers.set(EBENE_WEICH);
      f.renderOrder = 72;
      f.visible = false;
      return f;
    });
  }

  /** Stellt die Modelle auf, sobald sie geladen sind. */
  moebliere(teile: Map<string, BufferGeometry>): void {
    if (this.moebliert || !teile.has('deck')) return;
    this.moebliert = true;
    const G = this.gruppe, stoff = gemaelde('fest', this.guete), karg = this.stufe === 'niedrig';
    const kopf = 'varying vec3 vF; varying vec3 vP; flat varying vec3 vZelle; attribute vec3 color; void main(){ vF=color; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vZelle=floor(w.xyz*3.+.37); gl_Position=projectionMatrix*viewMatrix*w; }';
    const licht = (haupt: string) => new ShaderMaterial({ uniforms: this.lampen, vertexShader: kopf, side: DoubleSide, fragmentShader: `varying vec3 vF; varying vec3 vP; flat varying vec3 vZelle; uniform float uZeit,uAlarm,uRuhig;
      float zufall(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55); } void main(){ vec3 c; ${haupt} gl_FragColor=vec4(c,1.); }` });
    // Der Takt gilt je Dreieck (`flat`), je Bildpunkt gewürfelt würden Lämpchen auf einer Zellgrenze rauschen. Jedes Lämpchen blinkt in seinem eigenen Takt, die roten Warnlichter atmen alle gemeinsam
    const blinkt = licht(`float w=zufall(vZelle), an=smoothstep(.35,.65,fract(uZeit*(.25+w*.9)+w*7.)); an=mix(an,.7,uRuhig); float rot=step(.8,vF.r)*step(vF.g,.12);
      an=mix(an,.25+.75*pow(.5+.5*sin(uZeit*2.6),3.),rot*(1.-uRuhig)); c=vF*(.25+2.3*an); c=mix(c,vec3(3.2,.5,.12)*(.4+.6*an),uAlarm*.55*(1.-rot));`);
    const fliesst = licht('float s=fract((vP.x*sign(vP.x)+vP.y*.8+vP.z)*.42+uZeit*.7); c=mix(vF,vec3(1.1,.22,.05),uAlarm)*(.55+2.6*smoothstep(.0,.35,s)*smoothstep(.6,.35,s));');
    // Zeilen laufen nach Höhe und Tiefe zugleich (`q`): Nur nach der Tiefe lägen senkrechte Schirme auf einer Zellgrenze und rauschten
    const schirm = licht(`float z=vP.y*26.+vP.x*2., q=vP.y-vP.z, t=floor(uZeit*2.); float an=vF.r>.5?.62+.2*zufall(floor(vP*1.7+.37)+floor(uZeit*.2)):step(.35,zufall(vec3(floor(vP.x*16.),floor(q*12.),t*.3)))*.7+.25+.35*smoothstep(.9,1.,fract(q*1.1-uZeit*.4));
      c=mix(vF,vec3(1.3,.3,.08),vF.r>.5?0.:uAlarm)*an*(vF.r>.5?1.25:1.7)*(.9+.1*sin(z*3.));`);
    const teil = (name: string, wo: Group, x = 0, y = 0, z = 0, m: ShaderMaterial = stoff, weich = true): Mesh => {
      const n = new Mesh(teile.get(name)!, m);
      n.position.set(x, y, z);
      if (weich) n.layers.set(EBENE_WEICH);
      wo.add(n);
      return n;
    };
    // Was sich nie bewegt, wird je Stoff zu einem einzigen Netz verschmolzen: weniger Zeichenaufrufe
    const ruhend = new Map<ShaderMaterial, BufferGeometry[]>();
    const fest = (name: string, x = 0, z = 0, dreh = 0, gross = 1, m: ShaderMaterial = stoff): void => {
      const n = new Object3D();
      n.position.set(x, 0, z); n.rotation.y = dreh; n.scale.setScalar(gross); n.updateMatrix();
      const g = teile.get(name)!.clone().applyMatrix4(n.matrix);
      ruhend.set(m, [...(ruhend.get(m) ?? []), g]);
    };
    G.remove(this.grob);
    teil('deck', G, 0, 0, 0, stoff, false);
    fest('hinten');
    fest('leds', 0, 0, 0, 1, blinkt);
    fest('strom', 0, 0, 0, 1, fliesst);
    fest('schirm', 0, 0, 0, 1, schirm);
    this.lifte.forEach((g) => {
      g.clear();
      teil('lift', g);
      const x = g.position.x;
      fest('schacht', x);
      fest('schacht_leds', x, 0, 0, 1, blinkt);
      fest('schacht_strom', x, 0, 0, 1, fliesst);
    });
    this.landende.forEach((l, i) => {
      l.wurzel.clear();
      const name = i ? 'faehre' : 'zange';
      teil(name, l.wurzel);
      l.gestell = teil(`${name}_kufen`, l.wurzel);
      l.wurzel.add(...l.flammen);
    });
    // Geparkt steht von jeder Bauart etwas herum
    for (const [name, x, z, dreh, gross] of ([['ringschiff', -7.4, -9.6, 0.12, 0.95], ['bomber', 13.4, -9.3, 0.55, 0.92], ['dreizack', -13.0, -9.0, 2.5, 1.0], ['faehre', 18.2, -9.2, 0.6, 0.95], ['zange', -17.2, -9.2, 2.6, 0.95]] as const).slice(0, karg ? 2 : 5)) {
      // Das Ringschiff schwebt im offenen Hangar, die anderen stehen auf ihren Magnetklammern
      if (name === 'ringschiff') {
        this.schwebt = teil(name, G, x, 0, z);
        this.schwebt.rotation.y = dreh;
        this.schwebt.scale.setScalar(gross);
      } else for (const n of [name, `${name}_kufen`]) fest(n, x, z, dreh, gross);
    }
    ruhend.forEach((l, m) => { const n = new Mesh(mergeGeometries(l), m); n.layers.set(EBENE_WEICH); n.matrixAutoUpdate = false; G.add(n); });

    teil('schuessel', this.radar);
    this.radar.position.set(...RADAR);
    for (let i = 0; i < 3; i++) this.ringe.push(teil(`ring_${i}`, G, ...SCANNER));
    G.add(this.schein());
    // Im Herzen des Scanners schwebt ein Abbild der Erde aus Licht
    this.kern = new Mesh(new SphereGeometry(0.66, 28, 18), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.lampen,
      vertexShader: 'varying vec3 vP; varying vec3 vN; varying vec3 vB; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vB=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vP; varying vec3 vN; varying vec3 vB; uniform float uZeit,uAlarm; void main(){ vec3 p=normalize(vP); float r=1.-abs(dot(vN,vB)), la=atan(p.x,p.z)*3.8197, br=p.y*6.;
        float netz=smoothstep(.10,.0,abs(fract(la)-.5))+smoothstep(.10,.0,abs(fract(br)-.5)), lauf=smoothstep(.16,.0,abs(p.y-sin(uZeit*.9)));
        gl_FragColor=vec4(mix(vec3(.10,.95,1.05),vec3(1.7,.35,.08),uAlarm)*(.10+.9*pow(r,2.)+.34*netz+.8*lauf),1.); }`,
    }));
    this.kern.position.set(...SCANNER);
    this.kern.layers.set(EBENE_WEICH);
    this.kern.renderOrder = 40;
    G.add(this.kern);
    teil('roboter', this.roboter);
    teil('roboter_leds', this.roboter, 0, 0, 0, blinkt);
    G.add(this.radar, this.roboter);

    // Verkehr in der Ferne: Begleitschiffe, Staffeln und Bomber, sie ziehen von rechts nach links
    for (const [name, z, y, tempo, gross, anzahl] of ([['geleit', -62, 17, 0.9, 1.5, 1], ['dreizack', -52, 14, 9, 1.25, karg ? 2 : 3], ['bomber', -74, 25, 2.2, 1.5, 2], ['ringschiff', -58, 21, 5, 1.3, 1], ['zange', -48, 12, 12, 0.9, 2]] as const).slice(0, karg ? 2 : 5)) {
      const g = new Group();
      for (let i = 0; i < anzahl; i++) { const n = teil(name, g, i * 4.4 * gross, (i % 2) * 0.9 + i * 0.5, i * -2); n.scale.setScalar(gross); const f = this.feuer(SCHWEIF[name])[0]!; f.visible = true; f.scale.set(name === 'geleit' ? 3 : 2.6, f.userData.dick as number, f.userData.dick as number); n.add(f); }
      G.add(g);
      this.ferne.push({ netz: g, tempo, y, z, ab: this.ferne.length * 0.31 + 0.12 });
    }
  }

  /** Weicher Lichtschein um Tore, Leuchten und Triebwerke, damit das Licht auch auf die Umgebung fällt. */
  private schein(): Mesh {
    const teile: BufferGeometry[] = [], T: Ton = [0.05, 0.42, 0.50], W: Ton = [0.95, 0.47, 0.14], B: Ton = [0.14, 0.38, 0.95];
    // Mitte, Breite, Höhe, Farbe, liegt flach auf dem Boden, Art: 0 rund, 1 Lichtkegel nach unten
    const neu = (x: number, y: number, z: number, b: number, h: number, t: Ton, flach = false, art = 0) => {
      const g = new PlaneGeometry(b, h), n = 4;
      if (flach) g.rotateX(-Math.PI / 2);
      g.translate(x, y, z).setAttribute('color', new Float32BufferAttribute(Array.from({ length: n }, () => [...t]).flat(), 3));
      g.setAttribute('aArt', new Float32BufferAttribute(new Array<number>(n).fill(art), 1));
      teile.push(g);
    };
    neu(-7.7, 1.6, -9.6, 7, 5.4, W); neu(-7.7, 1.5, -12.6, 6, 4.4, W); neu(-7.7, 0.04, -7.0, 7, 5, W, true);
    neu(7.7, 1.7, -7.25, 7.5, 5, [0.03, 0.22, 0.27]); neu(0, 0.03, -6.2, 8, 5, T, true); neu(0, 3.0, -12.4, 6, 6, T);
    // Bodenlicht am Standplatz des Bombers, sonst schwebt er im Dunkeln
    neu(13.4, 0.03, -7.6, 7.5, 5, [0.75, 0.42, 0.15], true);
    neu(7.7, 5.0, -8.8, 5.5, 1.6, [0.40, 0.20, 0.07]); neu(-7.6, 4.0, -9.8, 5, 2.4, T);
    for (const [x, y] of [[-2.4, 2.42], [2.4, 2.42], [0, 4.6]] as const) neu(x, y - 1.35, -2.4, 2.1, 2.7, W, false, 1);
    for (const x of [-2.4, 2.4]) neu(x, 0.03, -1.9, 2.8, 2.6, W, true);
    for (const p of TRAEGER.plattformen.slice(0, 3)) {
      const m = (p.links + p.rechts) / 2000, b = (p.rechts - p.links) / 1000;
      neu(m, -0.5, 1.80, b * 1.1, 0.75, T); neu(m, -2.08, 1.40, b * 1.1, 0.5, T);
      for (const s of b > 6 ? [-1, 0, 1] : [-0.6, 0.6]) { const x = m + s * b * 0.3; neu(x, -7.0, 0.7, 1.5, 3.6, B, false, 1); neu(x, -6.1, 1.2, 2.4, 1.6, B); }
    }
    const n = new Mesh(mergeGeometries(teile), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.lampen,
      vertexShader: 'attribute vec3 color; attribute float aArt; varying vec3 vF; varying vec3 vU; void main(){ vF=color; vU=vec3(uv,aArt); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vF; varying vec3 vU; uniform float uZeit,uAlarm; void main(){ vec2 p=vU.xy*2.-1.; float r=max(0.,1.-dot(p,p)); r*=r;
        float o=1.-vU.y, k=smoothstep(1.,.35,abs(p.x)/(.42+.58*o))*vU.y*vU.y*smoothstep(0.,.05,o); gl_FragColor=vec4(mix(vF,vec3(.62,.16,.04),uAlarm*step(vF.r,.1)*.7)*(vU.z>.5?k*.42:r*.40),1.); }`,
    }));
    n.renderOrder = 30;
    n.frustumCulled = false;
    n.layers.set(EBENE_WEICH);
    return n;
  }

  /** Alles, was für sich lebt. Bei Gefahr dreht der Scanner schneller und alles leuchtet orange. */
  private belebe(dt: number, t: number): void {
    if (this.schwebt) this.schwebt.position.y = 0.75 + 0.07 * Math.sin(gemeinsam.uZeit.value * 1.1);
    const zeit = gemeinsam.uZeit.value as number, ruhig = einstellungen.ruhig, alarm = t === Teil.Anflug || t === Teil.Landet || t === Teil.SonneWarnt || t === Teil.Zuendet || t === Teil.Startet || t === Teil.RollWarnt || t === Teil.Rollt;
    const l = this.lampen, u = l.uAlarm.value += ((alarm ? 1 : 0) - l.uAlarm.value) * (1 - Math.exp(-dt * 3));
    l.uRuhig.value = ruhig ? 1 : 0;
    if (!this.moebliert) return;
    this.radar.rotation.set(-0.28 + Math.sin(zeit * 0.23) * 0.16, Math.sin(zeit * 0.31) * 1.15, 0, 'YXZ');
    this.ringe.forEach((r, i) => { const v = dt * (0.35 + i * 0.22 + u * 0.9); r.rotation.x += v * [0.7, -1, 0.5][i]!; r.rotation.y += v * [1, 0.6, -1.2][i]!; });
    this.kern!.rotation.y = zeit * 0.4;
    // Der Wartungsroboter pendelt zwischen den Pulten, hält an und schweißt
    const p = (zeit * 0.055) % 1, weg = p < 0.36 ? p / 0.36 : p < 0.55 ? 1 : p < 0.91 ? 1 - (p - 0.55) / 0.36 : 0, faehrt = p < 0.36 || (p >= 0.55 && p < 0.91), g = this.roboter, zu = p < 0.55 ? 0 : Math.PI;
    g.position.set(-2.7 + weg * 4.7, faehrt ? Math.abs(Math.sin(zeit * 9)) * 0.012 : 0, -5.5);
    g.rotation.y += (zu - g.rotation.y) * (1 - Math.exp(-dt * 4));
    if (!faehrt && (this.funkt -= dt) < 0) {
      this.funkt = Math.random() < 0.06 ? 0.5 : 0.035;
      const s = p < 0.55 ? 1 : -1, x = g.position.x + s * 0.88;
      this.teilchen.neu({ x, y: 0.4, z: -5.5, vx: s * (Math.random() - 0.7) * 3.4, vy: 0.8 + Math.random() * 2.4, vz: Math.random() * 1.4, form: Form.Funke, zug: 1.2, schwer: 8, streck: 4, g0: 0.045, g1: 0.015, dauer: 0.35 + Math.random() * 0.35, glut: 1 }, FUNKEN, 1);
      if (!ruhig && Math.random() < 0.4) this.teilchen.neu({ x, y: 0.4, z: -5.45, form: Form.Weich, g0: 0.5, g1: 0.3, dauer: 0.07, glut: 1 }, FUNKEN, 0.35);
    }
    // Dampf zischt aus den Leitungen
    if ((this.dampft -= dt) < 0) {
      const [x, y, z, v] = ([[-3.6, 1.0, -9.8, 0.5], [3.6, 1.2, -9.8, -0.5], [-6.0, -1.0, 1.0, 0.7], [6.0, -1.0, 1.0, -0.7], [1.6, 1.9, -11, 0.2]] as const)[(zeit * 0.45 | 0) % 5]!;
      this.dampft = zeit * 0.45 % 1 < 0.45 ? 0.05 : 0.3;
      if (this.dampft < 0.1) this.teilchen.neu({ x, y, z, vx: v * (1 + Math.random()), vy: 1.6 + Math.random(), form: Form.Weich, zug: 1.6, g0: 0.14, g1: 0.75, dauer: 0.9, vd: 0.7 }, DAMPF, 0.20);
    }
    for (const f of this.ferne) {
      const breit = 40 - f.z * 0.9, q = (zeit * f.tempo / (breit * 2) + f.ab) % 1;
      f.netz.position.set(breit - q * breit * 2, f.y + Math.sin(zeit * 0.2 + f.ab * 9) * 0.6, f.z);
      f.netz.rotation.z = Math.sin(zeit * 0.3 + f.ab * 20) * 0.04;
    }
  }

  /** `a` ist der Anteil bis zum nächsten Rechenschritt. */
  schritt(dt: number, z: Zustand, a: number): void {
    const t = teilVon(z), davor = { ...z, ablaufRest: z.ablaufRest + 1 }, p = stelle(TRAEGER, z).plattformen, warnt = t === Teil.SonneWarnt ? 1 - z.ablaufRest / 200 : 0;
    const weich = (von: number, zu: number, k: number) => von + (zu - von) * (1 - Math.exp(-dt * k));
    this.belebe(dt, t);
    this.schraeg = weich(this.schraeg, neigung(z) / 1000 + (t === Teil.RollWarnt ? z.ablaufRichtung * 0.05 * Math.sin(z.ablaufRest * 0.12) : 0), 5);
    this.lifte.forEach((g, i) => { const q = p[6 + i]!; g.position.y = (q.oben - (q.fahrt?.y ?? 0) * (1 - a)) / 1000; });

    const j = jaeger(z), v = jaeger(davor) ?? j, s = z.jaegerSeite, f = this.jaeger;
    f.visible = !!j;
    if (j && v) {
      const x = (j.x + (v.x - j.x) * (1 - a)) / 1000, y = (j.y + (v.y - j.y) * (1 - a)) / 1000, faehrt = Math.abs(j.x - v.x);
      // Im Flug kommt er nach vorn zu den Kämpfern. Nach der Landung dreht er sich auf der Stelle um
      const ruht = parkt(z), landete = t === Teil.Parkt && ABLAUF[z.ablauf - 1]?.[0] === Teil.Landet, um = t === Teil.Landet ? 0 : landete ? Math.min(1, (ABLAUF[z.ablauf]![1] - z.ablaufRest + a) / 100) : 1;
      const vorn = ruht ? 0 : Math.min(1, faehrt / 90);
      f.position.set(x, y + (ruht ? 0 : 0.12), -1.55 + 0.55 * vorn);
      f.rotation.set(0, (s > 0 ? 0 : Math.PI) + Math.PI * (1 - um * um * (3 - 2 * um)), t === Teil.Landet ? (y > 0.3 ? 0.16 : -0.10 * vorn) : t === Teil.Startet && j.y > 0 ? -0.32 : 0);
      const schub = t === Teil.Startet ? 3.2 : t === Teil.Zuendet ? 0.35 + 1.1 * (1 - z.ablaufRest / 120) : t === Teil.Landet ? 0.9 : 0;
      // Beim Aufsetzen fahren die Magnetklammern aus, vor dem Start wieder ein
      this.gestell = weich(this.gestell, ruht && t !== Teil.Zuendet ? 1 : 0, 7);
      this.landende.forEach((l, i) => {
        l.wurzel.visible = i === (s > 0 ? 0 : 1);
        if (l.gestell) { l.gestell.visible = this.gestell > 0.03; l.gestell.scale.y = Math.max(0.03, this.gestell); l.gestell.position.y = 0.38 * (1 - this.gestell); }
        for (const m of l.flammen) { const d = m.userData.dick as number; m.visible = schub > 0; m.scale.set(Math.max(0.01, schub * (0.45 + 0.4 * d) * (0.9 + 0.1 * Math.random())), d, d); }
      });
      if (schub > 0 && (this.rauch -= dt) < 0) {
        this.rauch = 0.03;
        const h = t === Teil.Landet ? -s : s;
        this.teilchen.neu({ x: x + h * (2.4 + schub * 0.4), y: y + 0.7, z: -1.3 + (Math.random() - 0.5) * 1.8, vx: h * (4 + schub * 3), vy: 0.6 + Math.random(), form: Form.Weich, zug: 2.4, g0: 0.35, g1: 1.3, dauer: 0.8, vd: 1 }, t === Teil.Startet && Math.random() < 0.5 ? DUESE : QUALM, 0.45);
      }
    }
    // Bahn: beim Landen und beim Starten übers ganze Deck
    const an = t === Teil.Anflug ? 1 : t === Teil.Landet ? z.ablaufRest / 110 : t === Teil.Zuendet ? 1 : t === Teil.Startet ? Math.max(0, z.ablaufRest / 65 - 1) : 0, b = this.bahn, u = (b.material as ShaderMaterial).uniforms;
    b.visible = an > 0;
    if (t === Teil.Anflug || t === Teil.Landet) { b.position.set(-s * 11, 0.9, -1.1); b.rotation.z = s > 0 ? 0 : Math.PI; b.scale.set(19, 1.8, 1); u.uLang!.value = 19; }
    else { b.position.set(s * 7.2, 0.9, -1.1); b.rotation.z = s > 0 ? Math.PI : 0; b.scale.set(20, 1.8, 1); u.uLang!.value = 20; }
    u.uAn!.value = an * (0.75 + 0.25 * Math.sin(z.schritt * 0.35));

    // Sonne: geht mit der Warnung am Rand auf, zieht hinüber, die Schatten wandern mit
    const stand = sonnenstand(z);
    this.sonne = weich(this.sonne, stand !== null ? 1 : warnt * 0.45, stand !== null ? 6 : 3);
    if (stand !== null || t === Teil.SonneWarnt) this.sonnenort = (stand ?? z.ablaufRichtung * 1900) / 1900;
    const l = this.strahlen;
    l.uAn.value = stand !== null ? this.sonne : Math.max(0, this.sonne - 0.45);
    l.uStand.value = this.sonnenort * 1.9;
    // Ohne Sonne kostet ihr Licht auch keine Rechenzeit
    for (const m of this.sonnenlicht) m.visible = l.uAn.value > 0.004;
    // Der Rücken des Jägers (8) hat unten seine eigene Rechnung, dahinter stehen die oberen Etagen
    [...p.slice(3, 8), ...p.slice(9, 12)].forEach((q, i) => l.uDach.value[i]!.set(q.links / 1000, q.rechts / 1000, q.oben / 1000, q.oben > 100 && !q.weg ? 1 : 0));
    // Das geparkte Schiff wirft mit Rücken und Bauch Schatten
    const da = parkt(z), m = s * JAEGER.platz / 1000, halb = JAEGER.halb / 1000;
    [1.85, 1.1, 0.55].forEach((y, i) => l.uDach.value[DAECHER - 3 + i]!.set(m - halb, m + halb, y, da ? 1 : 0));
    z.kaempfer.forEach((k) => {
      if (k.hitze > 12 && Math.random() < dt * k.hitze * 0.6) {
        const brennt = k.hitze > 29;
        this.teilchen.neu({ x: k.x / 1000 + (Math.random() - 0.5) * 0.6, y: k.y / 1000 + 0.3 + Math.random() * 1.4, z: 0.2, vy: 1.4 + Math.random(), form: brennt ? Form.Funke : Form.Weich, zug: 1, g0: brennt ? 0.09 : 0.14, g1: 0.02, dauer: 0.6, glut: 1 }, brennt ? GLUT : QUALM, 0.8);
      }
    });
  }
}
