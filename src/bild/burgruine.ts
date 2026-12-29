/**
 * Sojinas Arena: Burgruine im Märchenwald. Bauten aus `blender/burgruine.py`, Wesen aus `blender/burgwesen.py`, bis dahin stehen schlichte Klötze da.
 * Was begehbar ist und was trifft, sagen allein die Regeln (`src/regeln/burg.ts`). Hier entstehen Tag und Nacht, Geistermauern, Mondschein,
 * Leuchtblumen, Nebel, Hände und alles, was im Hintergrund lebt: am Tag Einhorn, Wichtel, Feen, Raben und ein ferner Drache, nachts die Weiße Frau,
 * tanzende Elfen, der kopflose Reiter, eine Hexe vor dem Mond, Fledermäuse, Eule, Glühwürmchen und ein Troll, der am Tag nur ein Felsen ist.
 */
import {
  DynamicDrawUsage,
  BufferAttribute,
  AddEquation, AdditiveBlending, BoxGeometry, type BufferGeometry, Color, CustomBlending, DoubleSide, Euler, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Mesh, OneFactor, OneMinusSrcAlphaFactor,
  PlaneGeometry, Quaternion, ShaderMaterial, Vector3,
} from 'three';
import { einstellungen, type Stufe } from '../einstellungen';
import { BURGRUINE } from '../regeln/arena';
import { normuhr, BLUMENORTE, dunkel, giftstand, graut, HAENDE, istNacht, mondschein, nachtzeit, schlagzahl, Spuk, spukzeit } from '../regeln/burg';
import type { Ereignis, Zustand } from '../regeln/spiel';
import { stelleTageszeit } from './burghimmel';
import { Form, type Teilchensystem } from './effekte';
import { EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';

const BLAU = new Color(0.35, 1.3, 3.6), GRUEN = new Color(0.55, 2.6, 0.45), GOLD = new Color(3.2, 1.9, 0.5), GEISTLICHT = new Color(0.9, 1.9, 2.9), STAUB = new Color(0.62, 0.72, 0.85), VIOLETT = new Color(1.6, 0.7, 3.0), ROT = new Color(2.6, 0.4, 0.5);
const premultipliziert = { transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor } as const;
const KOPF = 'varying vec3 vWelt; varying vec2 vUv; varying vec3 vN, vB, vFarbe;';
const PUNKT = `${KOPF} attribute vec3 color; void main(){ mat4 M=modelMatrix;
#ifdef USE_INSTANCING
  M=modelMatrix*instanceMatrix;
#endif
  vec4 w=M*vec4(position,1.); vWelt=w.xyz; vUv=uv; vFarbe=color; vN=normalize(mat3(M)*normal); vB=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;

/** Geistermauern und Geisterwesen: durchscheinender Mondstein. `uDa` lässt sie aus Lichtstaub entstehen und zerfallen. */
function geisterstoff(da = 0, staerke = 1): ShaderMaterial {
  return new ShaderMaterial({
    ...premultipliziert, depthWrite: true, uniforms: { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, uDa: { value: da }, uWarnt: { value: 0 }, uStark: { value: staerke } }, vertexShader: PUNKT,
    fragmentShader: `${KOPF} uniform sampler2D uPinsel; uniform float uZeit,uDa,uWarnt,uStark; void main(){
      float n=texture2D(uPinsel,vWelt.xy*.23+vWelt.z*.11).r*.62+texture2D(uPinsel,vWelt.yx*.71).r*.38, rest=uDa*1.25-n; if(rest<0.) discard;
      vec3 N=normalize(vN); float rand=pow(1.-abs(dot(N,normalize(vB))),2.), hell=.42+.58*max(0.,dot(N,normalize(vec3(.35,.85,.42)))), oben=smoothstep(.6,.95,N.y);
      float zug=.5+.5*sin(vWelt.x*1.3+vWelt.y*2.1-uZeit*1.1+n*7.), grau=dot(vFarbe,vec3(.33));
      vec3 c=mix(vec3(.10,.27,.52),vec3(.40,.66,.92),grau*1.5)*hell*(.78+.30*zug)+vec3(.30,.75,1.25)*rand*.85+vec3(.22,.42,.60)*oben*.55;
      c=mix(c,vec3(1.5,.62,.55)*hell+rand,uWarnt*.62);
      c+=vec3(1.1,2.1,3.0)*smoothstep(.10,.0,rest)*step(uDa,.995);
      float a=(.70+.22*oben+.1*rand)*uStark; gl_FragColor=vec4(c*a,a); }`,
  });
}

/** Weicher Nebel auf einer Fläche. `uFarbe` ist seine Farbe, `uDicht` die Dichte, `uGift` macht die Oberkante wabern. */
function nebelstoff(dicht: number, lauf: number, gift = false): ShaderMaterial {
  return new ShaderMaterial({
    ...premultipliziert, side: DoubleSide, uniforms: { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, uFarbe: { value: new Color() }, uDicht: { value: dicht }, uStand: { value: -99 } }, vertexShader: PUNKT,
    fragmentShader: `${KOPF} uniform sampler2D uPinsel; uniform float uZeit,uDicht,uStand; uniform vec3 uFarbe; void main(){
      vec2 q=vWelt.xy*vec2(.045,.10)+vWelt.z*.07; float t=uZeit*${lauf.toFixed(4)};
      float n=texture2D(uPinsel,q+vec2(t,t*.13)).r*.60+texture2D(uPinsel,q*2.3-vec2(t*.8,-t*.21)).r*.40;
      ${gift ? 'float rand=uStand+(n-.5)*2.6+.16*sin(vWelt.x*1.4+uZeit*1.7); float a=smoothstep(rand+.35,rand-1.3,vWelt.y)*(.52+.75*n)*smoothstep(0.,.08,vUv.x)*smoothstep(1.,.92,vUv.x); vec3 c=uFarbe*(.55+1.1*n)+vec3(.16,.62,.12)*smoothstep(.9,.0,abs(vWelt.y-rand+.15))*.8;'
        : 'float a=smoothstep(0.,.42,vUv.y)*smoothstep(1.,.45,vUv.y+(n-.5)*.75)*smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x)*smoothstep(.22,.72,n+.18); vec3 c=uFarbe*(.8+.45*n);'}
      a=clamp(a*uDicht,0.,.94); gl_FragColor=vec4(c*a,a); }`,
  });
}

const M4 = new Matrix4(), Q = new Quaternion(), E = new Euler(), P = new Vector3(), G = new Vector3();
const setze = (n: InstancedMesh, i: number, x: number, y: number, z: number, rx: number, ry: number, rz: number, g: number): void => {
  n.setMatrixAt(i, M4.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YZX')), G.set(g, g, g)));
};

/** Eine Schar fliegender Tiere: Körper und zwei schlagende Flügel, zusammen drei Zeichenaufrufe. */
/**
 * Das Einhorn steht und lebt: Hals und Kopf senken sich zum Grasen, der Schweif schlägt, der Leib atmet.
 * Das Modell hat kein Skelett, jeder Punkt dreht sich weich um den Halsansatz, das Genick und die Schweifwurzel.
 */
function lebendig(m: Mesh): (t: number) => void {
  const g = m.geometry = m.geometry.clone(), feld = (name: string): Float32Array => { const a = g.getAttribute(name), f = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) f.set([a.getX(i), a.getY(i), a.getZ(i)], i * 3); return f; };
  const p0 = feld('position'), n0 = feld('normal'), zahl = p0.length / 3, p = new BufferAttribute(new Float32Array(p0), 3), n = new BufferAttribute(new Float32Array(n0), 3);
  p.setUsage(DynamicDrawUsage); n.setUsage(DynamicDrawUsage); g.setAttribute('position', p); g.setAttribute('normal', n);
  const weich = (a: number, b: number, x: number): number => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
  const hals = new Float32Array(zahl), kopf = new Float32Array(zahl), schweif = new Float32Array(zahl), leib = new Float32Array(zahl);
  for (let i = 0; i < zahl; i++) {
    const x = p0[i * 3]!, y = p0[i * 3 + 1]!, lang = (x - 0.45) * 0.62 + (y - 1.3) * 0.78;
    hals[i] = y > 1.05 ? weich(-0.02, 0.62, lang) : 0; kopf[i] = weich(0.92, 1.08, x) * weich(1.2, 1.38, y);
    schweif[i] = weich(-0.93, -1.0, x) * weich(0.15, 0.35, y) * weich(1.45, 0.4, y); leib[i] = weich(0.75, 0.3, Math.abs(x)) * weich(0.75, 0.95, y) * weich(1.45, 1.2, y);
  }
  return (t) => {
    // Alle 14 Sekunden grast es eine Weile, dazwischen schaut es umher
    const u = t % 14, tief = weich(5, 7, u) * weich(12.4, 10.6, u), a = -1.5 * tief + Math.sin(t * 0.9) * 0.025, b = 0.12 * tief + Math.sin(t * 0.53) * 0.07 + (tief > 0.9 ? Math.sin(t * 5) * 0.035 : 0), schlag = Math.sin(t * 1.7) * 0.10 + Math.max(0, Math.sin(t * 0.61)) ** 8 * Math.sin(t * 6) * 0.3, atem = Math.sin(t * 1.5) * 0.012;
    const P = p.array as Float32Array, N = n.array as Float32Array;
    for (let i = 0; i < zahl; i++) {
      let x = p0[i * 3]!, y = p0[i * 3 + 1]!, z = p0[i * 3 + 2]!, nx = n0[i * 3]!, ny = n0[i * 3 + 1]!;
      const h = hals[i]!, k = kopf[i]!, s = schweif[i]!;
      if (k > 0) { const w = b * k, c = Math.cos(w), q = Math.sin(w), dx = x - 0.97, dy = y - 1.97; x = 0.97 + dx * c - dy * q; y = 1.97 + dx * q + dy * c; const m0 = nx * c - ny * q; ny = nx * q + ny * c; nx = m0; }
      if (h > 0) { const w = a * h, c = Math.cos(w), q = Math.sin(w), dx = x - 0.45, dy = y - 1.3; x = 0.45 + dx * c - dy * q; y = 1.3 + dx * q + dy * c; const m0 = nx * c - ny * q; ny = nx * q + ny * c; nx = m0; }
      if (s > 0) { z += schlag * s; x -= Math.abs(schlag) * 0.35 * s; }
      z *= 1 + atem * leib[i]!;
      P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; N[i * 3] = nx; N[i * 3 + 1] = ny;
    }
    p.needsUpdate = true; n.needsUpdate = true;
  };
}

class Schar {
  private readonly koerper: InstancedMesh | null;
  private readonly links: InstancedMesh;
  private readonly rechts: InstancedMesh;
  readonly gruppe = new Group();
  constructor(koerper: BufferGeometry | undefined, fluegel: BufferGeometry, stoff: ShaderMaterial, private readonly zahl: number, private readonly gross: number, private readonly takt: number, private readonly breit: number,
    private readonly weg: (i: number, t: number, ziel: { x: number; y: number; z: number; ry: number; schlag: number; da: number }) => void) {
    this.koerper = koerper ? new InstancedMesh(koerper, stoff, zahl) : null;
    this.links = new InstancedMesh(fluegel, stoff, zahl);
    this.rechts = new InstancedMesh(fluegel, stoff, zahl);
    for (const m of [this.koerper, this.links, this.rechts]) if (m) { m.frustumCulled = false; m.layers.set(EBENE_WEICH); this.gruppe.add(m); }
  }
  private readonly o = { x: 0, y: 0, z: 0, ry: 0, schlag: 1, da: 1 };
  schritt(t: number, da: number): void {
    this.gruppe.visible = da > 0.01;
    if (!this.gruppe.visible) return;
    const o = this.o;
    for (let i = 0; i < this.zahl; i++) {
      o.schlag = 1; o.da = 1;
      this.weg(i, t, o);
      const g = this.gross * da * o.da, w = Math.sin(t * this.takt * (1 + i % 5 * 0.06) + i * 2.4) * 0.85 * o.schlag + 0.15;
      if (this.koerper) setze(this.koerper, i, o.x, o.y, o.z, 0, o.ry, 0, g);
      // Flügel zeigen im Modell nach hinten (-Z), der andere ist um die Längsachse gewendet
      const s = Math.sin(o.ry), c = Math.cos(o.ry), b = this.breit * g;
      setze(this.links, i, o.x - s * b, o.y, o.z - c * b, w, o.ry, 0, g);
      setze(this.rechts, i, o.x + s * b, o.y, o.z + c * b, Math.PI - w, o.ry, 0, g);
    }
    for (const m of [this.koerper, this.links, this.rechts]) if (m) m.instanceMatrix.needsUpdate = true;
  }
}

/** Höhe der Hügelkämme, dieselbe Formel wie `kamm` in blender/burgruine.py. */
const KAEMME = [[24, -14, 6, 0.4], [46, -13, 9, 2.0], [74, -12, 14, 4.1]] as const;
function kamm(i: number, x: number, t = 4): number {
  const [y, basis, hoch, ph] = KAEMME[i]!, u = x / (y + 20);
  let k = basis + hoch * (0.55 + 0.45 * Math.abs(u) ** 0.8 + 0.22 * Math.sin(u * 4.1 + ph) + 0.10 * Math.sin(u * 11 + ph * 3));
  if (y > 70) k += 10 * Math.exp(-(((x - 11) / 17.5) ** 4));
  return k - (4 - t) ** 1.5 * 1.5;
}
const zufall = (n: number): number => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

/** Inseln neben der Burg: links tanzen nachts die Elfen, rechts schläft der Troll. */
const LINKS = { x: -16.6, y: -3.4, z: -8.5 }, RECHTS = { x: 17.2, y: -3.6, z: -8 };

export class BurgBild {
  readonly gruppe = new Group();
  /** Wie sehr es Nacht ist, 0 bis 1. */
  nacht = 0;
  private readonly notbau = new Group();
  private fertig = false;
  private readonly mauern: { m: Mesh; s: ShaderMaterial; platte: number; da: number }[] = [];
  private readonly blumen: { m: Mesh; s: ShaderMaterial; hell: number }[] = [];
  private readonly nebel: { s: ShaderMaterial; art: number }[] = [];
  private readonly gift: { m: Mesh; s: ShaderMaterial }[] = [];
  private readonly strahlen: { m: Mesh; s: ShaderMaterial }[] = [];
  private readonly uhr: ShaderMaterial;
  private haende: InstancedMesh | null = null;
  private geist: { m: Mesh; s: ShaderMaterial } | null = null;
  private readonly scharen: { s: Schar; wann: (nacht: number) => number }[] = [];
  private readonly spuk: { m: Mesh; s: ShaderMaterial; was: string }[] = [];
  private rosen: [Mesh, Mesh] | null = null;
  private fenster: ShaderMaterial | null = null;
  private readonly tiere = new Map<string, Mesh>();
  private einhorn: ((t: number) => void) | null = null;
  private zeit = 0;
  private schreck = 0;
  private kraehtNoch = 0;

  constructor(private readonly guete: number, private readonly stufe: Stufe, private readonly teilchen: Teilchensystem) {
    // Notbau, bis die Modelle da sind
    BURGRUINE.plattformen.forEach((p, i) => {
      const b = (p.rechts - p.links) / 1000, h = i < 3 ? 5 : 0.4, g = new BoxGeometry(b, h, 3), n = g.getAttribute('position').count;
      g.setAttribute('color', new Float32BufferAttribute(Array.from({ length: n * 3 }, (_, q) => [0.30, 0.27, 0.22][q % 3]!), 3));
      g.setAttribute('uv', new Float32BufferAttribute(Array.from({ length: n * 2 }, (_, q) => (q % 2 ? 1 : 1)), 2));
      const m = new Mesh(g, gemaelde('fest', guete));
      m.position.set((p.links + p.rechts) / 2000, p.oben / 1000 - h / 2, -0.3);
      this.notbau.add(m);
    });
    this.gruppe.add(this.notbau);
    // Nebelbänke im Tal, hinten dichter. Sie verdecken auch, dass die Inseln keinen Boden haben
    for (const [z, y, h, b, d, art] of [[-6.2, -5.2, 6.5, 74, 0.62, 1], [-13, -4.6, 8.5, 96, 0.78, 1], [-20.5, -5.5, 11, 130, 0.80, 1], [-33, -5.5, 15, 170, 0.72, 1], [-60, -3, 21, 260, 0.62, 1], [-4.9, 0.9, 3.4, 40, 0.34, 2], [1.25, -0.5, 2.3, 36, 0.26, 2]] as const) {
      const s = nebelstoff(d, 0.004 + 0.12 / (12 - z)), m = this.flaeche(b, h, s, 62 + this.nebel.length);
      m.position.set(0, y, z); s.userData.dicht = d;
      this.nebel.push({ s, art });
    }
    for (const [z, d] of [[-1.35, 0.92], [0.95, 0.40]] as const) {
      const s = nebelstoff(d, 0.022, true), m = this.flaeche(40, 22, s, z < 0 ? 68 : 90);
      m.position.set(0, -7, z);
      s.uniforms.uFarbe!.value.setRGB(0.09, 0.36, 0.10);
      this.gift.push({ m, s });
    }
    for (let i = 0; i < 2; i++) {
      const s = new ShaderMaterial({
        transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, uHell: { value: 0 } }, vertexShader: PUNKT,
        fragmentShader: `${KOPF} uniform sampler2D uPinsel; uniform float uZeit,uHell; void main(){ float x=abs(vUv.x*2.-1.), n=texture2D(uPinsel,vec2(vUv.x*.9+uZeit*.012,vUv.y*.16-uZeit*.010)).r;
          float a=smoothstep(1.,.35,x)*(.42+.9*n)*smoothstep(0.,.05,vUv.y)*smoothstep(1.,.35,vUv.y); a+=smoothstep(.06,.0,abs(x-.93))*.25*smoothstep(.9,.1,vUv.y);
          gl_FragColor=vec4(vec3(.36,.60,.98)*a*uHell*.52,1.); }`,
      });
      const m = this.flaeche(3.1, 22, s, 66);
      m.geometry.translate(0, 11, 0);
      this.strahlen.push({ m, s });
    }
    // Zwölf Blüten rund um die Turmuhr, je Glockenschlag geht eine auf
    this.uhr = new ShaderMaterial({
      ...premultipliziert, uniforms: { uZeit: gemeinsam.uZeit, uZahl: { value: 0 }, uNacht: { value: 0 } }, vertexShader: PUNKT,
      fragmentShader: `${KOPF} uniform float uZeit,uZahl,uNacht; void main(){ vec2 q=(vUv-.5)*3.4; float w=atan(q.x,q.y)/6.28318; w=fract(w); float nr=floor(w*12.+.5), m=nr/12.*6.28318; nr=mod(nr+11.,12.);
        vec2 d=q-vec2(sin(m),cos(m))*1.36; float l=length(d), b=.17+.07*cos(atan(d.y,d.x)*5.); float an=step(nr+.5,uZahl), form=smoothstep(b,b-.035,l);
        vec3 c=mix(vec3(.05,.09,.18),vec3(.6,1.5,3.6),an)*(1.+.8*smoothstep(.07,.0,l)); float a=form*(.35+.65*an)*(.35+.65*uNacht), hof=exp(-l*9.)*an; gl_FragColor=vec4(c*a+vec3(.2,.6,1.6)*hof*.7,a); }`,
    });
    const z = this.flaeche(3.4, 3.4, this.uhr, 61);
    z.position.set(-12.5, 7.2, -9.72);
  }

  private flaeche(b: number, h: number, s: ShaderMaterial, ordnung: number): Mesh {
    const g = new PlaneGeometry(b, h);
    g.setAttribute('color', new Float32BufferAttribute(new Float32Array(12).fill(1), 3));
    const m = new Mesh(g, s);
    m.layers.set(EBENE_WEICH);
    m.renderOrder = ordnung;
    m.frustumCulled = false;
    this.gruppe.add(m);
    return m;
  }

  moebliere(teile: ReadonlyMap<string, BufferGeometry>): void {
    if (this.fertig) return;
    this.fertig = true;
    this.gruppe.remove(this.notbau);
    const hoch = this.stufe === 'hoch' || this.stufe === 'sehrhoch', wenig = this.stufe === 'niedrig', stoff = gemaelde('fest', this.guete), fern = gemaelde('fest', this.guete), wald = gemaelde('laub', this.guete);
    const lege = (n: string, x = 0, y = 0, z = 0, g = 1, ry = 0, weich = true, s = weich ? fern : stoff): Mesh => {
      const geo = teile.get(n);
      if (!geo) throw new Error(`Teil fehlt: ${n}`);
      const m = new Mesh(geo, s);
      m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(g);
      if (weich) m.layers.set(EBENE_WEICH);
      this.gruppe.add(m);
      return m;
    };
    for (const n of ['hof_l', 'hof_r', 'turmrest', 'torbogen', 'rosenfels']) lege(n, 0, 0, 0, 1, 0, false);
    this.rosen = [lege('rosen_auf'), lege('rosen_zu')];
    lege('giebel', -2.7, -0.4, -17, 0.96, 0.10); lege('uhrturm', -12.5, 0, -12); lege('schloss', 11, 5.5, -74); lege('huegel');
    // Fenster im fernen Schloss: tagsüber dunkel, abends geht Licht an
    this.fenster = new ShaderMaterial({ uniforms: { uZeit: gemeinsam.uZeit, uAn: { value: 0 } }, vertexShader: PUNKT, fragmentShader: `${KOPF} uniform float uAn,uZeit; void main(){ float z=fract(sin(dot(floor(vWelt.xy*.8),vec2(12.9,78.2)))*437.5); gl_FragColor=vec4(mix(vec3(.10,.11,.16),vec3(3.4,1.7,.55)*(.9+.1*sin(uZeit*3.+z*40.)),smoothstep(z*.8,z*.8+.2,uAn)*step(.18,z)),1.); }` });
    lege('fenster', 11, 5.5, -74, 1, 0, true, this.fenster);
    // Banner aus besseren Zeiten, sie wehen im Abendwind
    const tuch = new ShaderMaterial({ side: DoubleSide, uniforms: { uZeit: gemeinsam.uZeit, uSonnenfarbe: gemeinsam.uSonnenfarbe, uHimmelslicht: gemeinsam.uHimmelslicht, uSonne: gemeinsam.uSonne, uPinsel: gemeinsam.uPinsel },
      vertexShader: `${KOPF} attribute vec3 color; uniform float uZeit; varying float vFalte; void main(){ vec3 p=position; float w=clamp(-p.y*.42,0.,1.), t=uZeit*1.5+modelMatrix[3].x; float a=sin(p.y*2.1+p.x*2.4+t)*.6+sin(p.y*3.7-p.x*3.1+t*1.63)*.4; p.z+=a*w*.30+w*w*.12; p.x+=sin(t*.6+p.y)*.10*w; vFalte=cos(p.y*2.1+p.x*2.4+t)*w; vec4 q=modelMatrix*vec4(p,1.); vWelt=q.xyz; vUv=vec2(uv.x,1.-uv.y); vFarbe=color; vN=normal; vB=position; gl_Position=projectionMatrix*viewMatrix*q; }`,
      fragmentShader: `${KOPF} uniform vec3 uSonnenfarbe,uHimmelslicht,uSonne; uniform sampler2D uPinsel; varying float vFalte; void main(){ float s=texture2D(uPinsel,vB.xy*.9).r-.5; float l=clamp(.55+.45*vFalte,0.,1.); gl_FragColor=vec4(vFarbe*(1.+s*.35)*(uSonnenfarbe*l*.85+uHimmelslicht*(.75+.35*l)),1.); }` });
    for (const [x, y, z, g, r] of [[-4.45, 5.9, -1.55, 0.92, 0.42], [7.42, 5.2, -2.1, 0.82, 0]] as const) lege('banner', x, y, z, g, r, true, tuch);
    // Wasserfall aus den Hügeln ins Tal, mit Gischt am Fuß
    const fall = new Mesh(new PlaneGeometry(1, 1, 1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, uSonnenfarbe: gemeinsam.uSonnenfarbe, uHimmelslicht: gemeinsam.uHimmelslicht, uDunstWarm: gemeinsam.uDunstWarm },
      vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 vU; uniform float uZeit; uniform sampler2D uPinsel; uniform vec3 uSonnenfarbe,uHimmelslicht,uDunstWarm; void main(){ float t=pow(clamp(1.-vU.y,0.,1.),.6), st=smoothstep(.62,.58,vU.y)+smoothstep(.36,.32,vU.y); float b=.055+.030*st+.02*(1.-vU.y), x=(vU.x-.5-.035*(st-1.)-.02*sin(vU.y*7.))/b; float a=texture2D(uPinsel,vec2(x*.33,vU.y*.5*(1.2-.4*vU.y)+uZeit*.20)).r, c=texture2D(uPinsel,vec2(x*.8+.4,vU.y*.9+uZeit*.33)).r;
        float A=smoothstep(1.,.72,abs(x)+(a-.5)*.5)*smoothstep(1.,.93,vU.y+(a-.5)*.05)*(.62+.5*c); float g=(smoothstep(.30,.0,vU.y)*smoothstep(.5,.1,abs(vU.x-.5))+.7*smoothstep(.07,.0,abs(vU.y-.60))*smoothstep(.16,.02,abs(vU.x-.5))+.6*smoothstep(.07,.0,abs(vU.y-.34))*smoothstep(.2,.02,abs(vU.x-.5)))*(.45+.7*texture2D(uPinsel,vU*vec2(1.4,.8)+vec2(uZeit*.02,-uZeit*.05)).r); vec3 f=(uSonnenfarbe*.36+uHimmelslicht*1.25)*(.62+.75*a*c*1.6); f=mix(f,uDunstWarm*1.15,g*.6+t*.12); gl_FragColor=vec4(f,clamp(max(A,g),0.,1.)*smoothstep(.0,.12,vU.y)); }` }));
    fall.scale.set(15, 17, 1); fall.position.set(3.6, -0.9, -40.2); fall.layers.set(EBENE_WEICH); this.gruppe.add(fall);
    // Zwei Felsinseln neben der Burg mit alten Eichen
    for (const [o, s] of [[LINKS, 1], [RECHTS, -1]] as const) {
      const m = lege('rosenfels', 0, 0, 0, 1); m.scale.set(2.1 * s, 1.6, 2.2); m.position.set(o.x - 10.1 * 2.1 * s, o.y + 1.3 * 1.6, o.z + 1);
      lege('eiche', o.x + 0.9 * s * -1, o.y - 0.1, o.z - 2.2, s > 0 ? 1.45 : 1.12, s > 0 ? 0.3 : 2.7);
    }
    // Tannen: nahe einzeln, der Wald auf den Hügeln als eine Menge
    const nahe: [number, number, number, number][] = [[-22, -6, -10, 1.7], [-19.5, -6.5, -13, 2.2], [-25.5, -7, -14, 2.5], [21.5, -6, -11, 1.9], [24.5, -7, -14, 2.5], [14.6, -7.5, -15, 2.0], [28, -7, -13, 2.1], [-29, -7, -12, 2.2], [-9.4, -7.5, -19, 2.5], [10.4, -9.5, -18, 2.3], [-1.6, -12, -8, 1.45], [1.3, -12.5, -10.5, 1.6], [0.1, -11.8, -6.5, 1.15], [3.6, -10.5, -13, 1.5]];
    const nah = new InstancedMesh(teile.get('tanne')!, wald, nahe.length);
    nahe.forEach(([x, y, z, g], i) => setze(nah, i, x, y, z, 0, zufall(i) * 6, 0, g));
    const zahl = wenig ? 130 : hoch ? 340 : 230, viele = new InstancedMesh(teile.get('tanne_fern')!, fern, zahl);
    for (let i = 0; i < zahl; i++) {
      const r = i % 3, y = KAEMME[r]![0], x = (zufall(i * 3.1) - 0.5) * (y * 2.0 + 40);
      // Vor dem Schloss stehen sie unterhalb der Mauer
      const t = 1.4 + zufall(i + 9) * (r === 2 && Math.abs(x - 11) < 19 ? 0.5 : 2.6);
      setze(viele, i, x, kamm(r, x, t) - 0.3, -(y - (4 - t) * 3.2), 0, zufall(i * 1.7) * 6, 0, (0.55 + zufall(i * 5.3) * 0.55) * (1 + r * 0.12));
    }
    for (const m of [nah, viele]) { m.layers.set(EBENE_WEICH); m.frustumCulled = false; this.gruppe.add(m); }

    // Was nur nachts da ist
    for (const [n, platte] of [['bruecke', 5], ['balkon', 6], ['wehrgang', 7], ['mauerstueck', 8], ['mauerstueck', 9]] as const) {
      const s = geisterstoff(), m = lege(n, 0, 0, 0, 1, 0, true, s);
      m.renderOrder = 64;
      this.mauern.push({ m, s, platte, da: 0 });
    }
    this.haende = new InstancedMesh(teile.get('hand')!, geisterstoff(1, 1), 7 + 8 * 4);
    this.haende.layers.set(EBENE_WEICH); this.haende.renderOrder = 78; this.haende.frustumCulled = false;
    this.gruppe.add(this.haende);
    BLUMENORTE.forEach(([x, y], i) => {
      const s = new ShaderMaterial({
        uniforms: { uZeit: gemeinsam.uZeit, uSonnenfarbe: gemeinsam.uSonnenfarbe, uHimmelslicht: gemeinsam.uHimmelslicht, uHell: { value: 1 }, uGruen: { value: 0 }, uWeg: { value: 0 } },
        vertexShader: `${KOPF} attribute vec3 color; uniform float uZeit,uWeg; void main(){ vec3 p=position; float w=p.y*p.y; p.x+=sin(uZeit*1.3+modelMatrix[3].x)*.05*w; p.z+=cos(uZeit*1.1+modelMatrix[3].x)*.03*w; p*=1.-uWeg*.55; vec4 q=modelMatrix*vec4(p,1.); vWelt=q.xyz; vUv=vec2(uv.x,1.-uv.y); vFarbe=color; vN=normal; vB=vec3(0.); gl_Position=projectionMatrix*viewMatrix*q; }`,
        fragmentShader: `${KOPF} uniform float uZeit,uHell,uGruen; uniform vec3 uSonnenfarbe,uHimmelslicht; void main(){ vec3 tag=vFarbe*(uSonnenfarbe*.42+uHimmelslicht); vec3 b=mix(vFarbe,vec3(.12,.80,.10)*vFarbe.z+vFarbe.r*.35,uGruen);
          vec3 c=vUv.y>.75?mix(tag*.75,b*(2.5+.35*sin(uZeit*2.2+vWelt.x)),uHell):tag; gl_FragColor=vec4(c,1.); }`,
      });
      const m = lege('blume', x / 1000, y / 1000, i === 6 ? -0.9 : -0.75, 1.0, 0, true, s);
      this.blumen.push({ m, s, hell: 1 });
    });
  }

  /** Märchen- und Geisterwesen, kommen als eigene Datei etwas später. */
  belebe(teile: ReadonlyMap<string, BufferGeometry>): void {
    if (this.tiere.size) return;
    const stoff = gemaelde('fest', this.guete), t = (n: string) => teile.get(n)!, wenig = this.stufe === 'niedrig';
    const tier = (n: string, x: number, y: number, z: number, g: number, ry = 0): Mesh => {
      const m = new Mesh(t(n), stoff); m.position.set(x, y, z); m.scale.setScalar(g); m.rotation.y = ry; m.layers.set(EBENE_WEICH); this.gruppe.add(m); this.tiere.set(n, m); return m;
    };
    tier('einhorn', LINKS.x + 0.2, LINKS.y, LINKS.z + 1.6, 1.15, 0.25); tier('troll', RECHTS.x - 0.6, RECHTS.y - 0.1, RECHTS.z + 1.2, 1.25, -0.45); tier('trollaugen', RECHTS.x - 0.6, RECHTS.y - 0.1, RECHTS.z + 1.2, 1.25, -0.45);
    this.einhorn = lebendig(this.tiere.get('einhorn')!);
    tier('pilzring', LINKS.x + 0.4, LINKS.y, LINKS.z + 2.6, 1.2); tier('gruener_mann', -12.5, 4.7, -9.95, 1.35); tier('wichtel', -2.75, 0, -2.3, 1.0, -0.9); tier('hahn', 3.95, 3.78, -2.75, 1.15); tier('eule', 7.35, 5.85, -2.75, 1.0, -0.9); 
    const spuk = (n: string, g: number, stark: number) => { const s = geisterstoff(0, stark), m = new Mesh(t(n), s); m.scale.setScalar(g); m.layers.set(EBENE_WEICH); m.renderOrder = 63; m.visible = false; this.gruppe.add(m); this.spuk.push({ m, s, was: n }); };
    spuk('weisse_frau', 1.75, 0.8); spuk('reiter', 2.6, 0.95);
    for (let i = 0; i < 6; i++) spuk('elfe', 1.15, 0.85);
    const hexe = new Mesh(t('hexe'), stoff); hexe.scale.setScalar(2.6); hexe.layers.set(EBENE_WEICH); this.gruppe.add(hexe); this.tiere.set('hexe', hexe);
    const s = geisterstoff(1, 1), g = new Mesh(t('geist'), s); g.layers.set(EBENE_WEICH); g.renderOrder = 79; g.visible = false; this.gruppe.add(g); this.geist = { m: g, s };
    const schar = (k: string | null, f: string, zahl: number, gross: number, takt: number, breit: number, wann: (n: number) => number, weg: ConstructorParameters<typeof Schar>[7]): void => {
      const q = new Schar(k ? t(k) : undefined, t(f), stoff, wenig ? Math.ceil(zahl / 2) : zahl, gross, takt, breit, weg); this.gruppe.add(q.gruppe); this.scharen.push({ s: q, wann });
    };
    const tag = (n: number) => 1 - Math.min(1, n * 2), nachts = (n: number) => Math.max(0, n * 2 - 1);
    // Schmetterlinge tanzen um die Blumen
    schar(null, 'fl_falter', 12, 1.15, 13, 0, tag, (i, z, o) => {
      const [bx, by] = BLUMENORTE[i % 7]!, a = z * 0.42 + i * 2.1; o.x = bx / 1000 + Math.sin(a) * 1.4 + Math.sin(a * 2.7) * 0.4; o.z = -1.3 + Math.cos(a * 0.8) * 0.8; o.y = by / 1000 + 1.0 + Math.sin(a * 3.1) * 0.35 + Math.sin(z * 5 + i) * 0.07 + (i % 3) * 0.5; o.ry = -a + Math.sin(z + i);
    });
    // Feen nahe den Blumen, bei Tag und in der Dämmerung
    schar('fee', 'fl_fee', 4, 1.0, 34, 0.02, (n) => 1 - Math.max(0, n * 3 - 2), (i, z, o) => {
      const a = z * 0.5 + i * 1.9; o.x = [-8.2, -2.4, 2.7, 9.2][i]! + Math.sin(a) * 1.1; o.y = 2.0 + i % 2 * 1.6 + Math.sin(a * 2.3) * 0.5; o.z = -2.2 + Math.cos(a) * 0.5; o.ry = Math.cos(a) > 0 ? 0 : Math.PI;
    });
    // Raben kreisen um den Turm. Erschreckt man sie, stieben sie auseinander
    schar('rabe', 'fl_rabe', 9, 1.25, 7.5, 0.05, tag, (i, z, o) => {
      const a = z * (0.22 + i * 0.012) + i * 0.75, r = 4.5 + (i % 4) * 1.3 + this.schreck * 5; o.x = -9 + Math.cos(a) * r * 1.5; o.z = -13 + Math.sin(a) * r; o.y = 10.5 + (i % 3) * 1.2 + Math.sin(a * 2) * 0.8 + this.schreck * 2; o.ry = -a - Math.PI / 2; o.schlag = Math.sin(a * 3 + i) > 0.1 || this.schreck > 0.2 ? 1 : 0.15;
    });
    schar('fledermaus', 'fl_fledermaus', 9, 1.7, 17, 0.05, nachts, (i, z, o) => {
      // Ab und zu huscht eine kleine Gruppe durchs Bild
      const d = 11 + i % 2 * 3, p = ((z + (i % 3) * 0.5 + Math.floor(i / 3) * 4.7) % d) / 3.2, r = i % 2 ? 1 : -1; o.x = r * (-20 + p * 40); o.y = 5 + (i % 3) * 1.7 + Math.sin(p * 9 + i) * 1.2; o.z = -3.2 - (i % 4) * 2; o.ry = r > 0 ? 0 : Math.PI; o.da = p < 1 ? 1 : 0;
    });
  }

  aufscheuchen(): void { this.schreck = 1; }

  /** Ereignisse der Nacht. */
  ereignis(e: Ereignis, z: Zustand): void {
    const t = this.teilchen, viel = einstellungen.ruhig ? 0.5 : 1;
    const wolke = (x: number, y: number, n: number, f: Color, v = 2, g = 0.1, dauer = 1.1, schwer = -0.5) => { for (let i = 0; i < n * viel; i++) { const w = Math.random() * 6.283, s = v * (0.3 + Math.random()); t.neu({ x: x + Math.cos(w) * 0.2, y: y + Math.sin(w) * 0.2, z: 0.3, vx: Math.cos(w) * s, vy: Math.sin(w) * s, form: Form.Weich, zug: 2.4, schwer, g0: g, g1: g * 0.2, dauer: dauer * (0.6 + Math.random() * 0.8), glut: 1 }, f, 0.9); } };
    const ring = (x: number, y: number, g: number, f: Color, dauer = 0.5) => t.neu({ x, y, z: 0.4, form: Form.Ring, dreh: 0, g0: g * 0.15, g1: g, dauer, glut: 0.9 }, f, 0.8);
    if (e.art === 'tageszeit') {
      if (e.was === 3) this.kraehtNoch = 1.6;
      // Bei Sonnenaufgang zerfällt alles zu Lichtstaub
      if (e.was === 0) for (const q of this.mauern) if (q.da > 0.3) for (let i = 0; i < 16 * viel; i++) t.neu({ x: q.m.position.x + [0, -9.7, 9.9, 0, 0][q.platte - 5]! + (Math.random() - 0.5) * 3.4, y: q.m.position.y + [0, 2.2, 2.3, 0, 0][q.platte - 5]! - Math.random() * 0.8, z: Math.random() - 0.5, vy: Math.random() * 1.6, vx: Math.random() - 0.5, form: Form.Weich, zug: 1, schwer: -0.8, g0: 0.13, g1: 0.03, dauer: 0.8 + Math.random() * 1.2, glut: 1 }, GOLD, 0.9);
    } else if (e.art === 'bluete') {
      const x = e.x / 1000, y = e.y / 1000 + 0.8; wolke(x, y, 46, BLAU, 3.4, 0.13, 1.6); wolke(x, y, 12, GEISTLICHT, 1.6, 0.08, 2); ring(x, y, 3.8, BLAU, 0.6);
    } else if (e.art === 'dornen') { const k = z.kaempfer[e.wer]; if (k) { wolke(k.x / 1000, k.y / 1000 + 0.3, 14, ROT, 3, 0.09, 0.7, 3); } }
    else if (e.art === 'spuk') {
      const x = e.x / 1000, y = e.y / 1000;
      if (e.was === 'handGreift') { for (let i = -2; i <= 2; i++) t.staub(x + i * 0.4, y, 4, 0.9); wolke(x, y + 0.3, 12, VIOLETT, 2, 0.1, 0.8); }
      if (e.was === 'geistDrin' || e.was === 'geistWeiter') { ring(x, y + 0.9, 2.4, VIOLETT); wolke(x, y + 0.9, 16, VIOLETT, 2.6); }
      if (e.was === 'geistFort') wolke(x, y + 0.9, 14, GEISTLICHT, 2.2);
      if (e.was === 'glocke') { ring(-12.5, 11, 5 + e.zahl * 0.25, GOLD, 0.9); if (e.zahl === 12) ring(-12.5, 11, 16, GOLD, 1.3); }
      if (e.was === 'tausch') for (const k of z.kaempfer) if (k.leben > 0) { ring(k.x / 1000, k.y / 1000 + 0.9, 2.8, GOLD); wolke(k.x / 1000, k.y / 1000 + 0.9, 18, GOLD, 2.5); }
    } else if (e.art === 'gezehrt') { const k = z.kaempfer[e.wer]; if (k) wolke(k.x / 1000, k.y / 1000 + 0.9, 5, e.wovon === 3 ? GRUEN : VIOLETT, 1.4, 0.1, 0.7); }
  }

  schritt(dt: number, z: Zustand, a: number): void {
    this.zeit += dt;
    this.schreck = Math.max(0, this.schreck - dt * 0.35);
    this.kraehtNoch = Math.max(0, this.kraehtNoch - dt);
    const t = this.zeit, jetzt = z.windAn ? z.uhr + a : z.uhr, n = this.nacht = stelleTageszeit(normuhr(z, jetzt)), da = istNacht(z), viel = einstellungen.ruhig ? 0.5 : 1, teil = this.teilchen;
    const weich = (von: number, nach: number, tempo: number) => von + (nach - von) * (1 - Math.exp(-dt * tempo));
    if (this.fenster) this.fenster.uniforms.uAn!.value = n;
    this.uhr.uniforms.uZahl!.value = schlagzahl(z);
    this.uhr.uniforms.uNacht!.value = n;
    if (this.rosen) { this.rosen[0].visible = !da; this.rosen[1].visible = da; }
    // Nebel in der Farbe des Himmels. Vorn und im Hof steht er nur nachts und bleibt dünn, damit man die Kämpfer sieht
    for (const q of this.nebel) {
      (q.s.uniforms.uFarbe!.value as Color).copy(gemeinsam.uDunstKalt.value).lerp(gemeinsam.uDunstWarm.value, 0.42).multiplyScalar(1.15);
      q.s.uniforms.uDicht!.value = (q.s.userData.dicht as number) * (q.art === 2 ? n : 0.42 + 0.58 * n);
    }
    // Geistermauern: entstehen aus Lichtstaub, flackern im Morgengrauen rötlich und bröckeln
    const warnt = graut(z);
    for (const q of this.mauern) {
      const s = q.platte >= 8 ? mondschein(z, (q.platte - 8) as 0 | 1) : null, soll = !da ? 0 : q.platte >= 8 ? (s ? Math.min(1, Math.max(0, (s.hell - 25) / 45)) : 0) : 1;
      q.da = weich(q.da, soll, soll ? 3.2 : 9);
      const endet = da && (warnt || (!!s && s.rest < 70)), flackert = endet ? 0.72 + 0.28 * Math.sin(t * 17 + q.platte) : 1;
      q.m.visible = q.da > 0.03;
      q.s.uniforms.uDa!.value = q.da > 0.985 && !endet ? 1.3 : q.da * flackert;
      q.s.uniforms.uWarnt!.value = weich(q.s.uniforms.uWarnt!.value as number, endet ? 1 : 0, 5);
      if (s) q.m.position.set((s.x + s.fahrt * a) / 1000, s.y / 1000, 0);
      if (endet && q.m.visible && Math.random() < dt * 14 * viel) {
        const x = q.m.position.x + [0, -9.7, 9.9, 0, 0][q.platte - 5]! + (Math.random() - 0.5) * (q.platte >= 8 ? 2 : 3.2), y = q.m.position.y + [0, 2.2, 2.3, 0, 0][q.platte - 5]!;
        teil.neu({ x, y: y - 0.2, z: 0.6, form: Form.Staub, schwer: 9, g0: 0.09, g1: 0.05, dauer: 0.8, vd: 5 }, STAUB, 0.9);
      }
    }
    this.strahlen.forEach((q, i) => {
      const s = mondschein(z, i as 0 | 1);
      q.m.visible = !!s && s.hell > 1;
      if (!s) return;
      q.s.uniforms.uHell!.value = s.hell / 100;
      q.m.position.set((s.x + s.fahrt * a) / 1000, -4, -0.95);
      q.m.rotation.z = -0.10;
      if (Math.random() < dt * 9 * viel * s.hell / 100) teil.neu({ x: q.m.position.x + (Math.random() - 0.5) * 2.4, y: Math.random() * 6, z: -0.5, vy: -0.25, form: Form.Weich, zug: 0, g0: 0.05, g1: 0.02, dauer: 2.2, glut: 1 }, GEISTLICHT, 0.7);
    });
    // Leuchtblumen
    const stand = giftstand(z), giftNaht = spukzeit(z, Spuk.Gift) >= 0;
    this.blumen.forEach((b, i) => {
      const weg = (z.blumen[i] ?? 0) > 0, aus = weg || (da && dunkel(z, i)), [x, y] = BLUMENORTE[i]!, soll = aus ? 0.02 : 0.24 + 0.76 * n;
      b.hell = weich(b.hell, soll, aus ? 9 : 2.5);
      b.s.uniforms.uHell!.value = b.hell; b.s.uniforms.uWeg!.value = weich(b.s.uniforms.uWeg!.value as number, weg ? 1 : 0, 4); b.s.uniforms.uGruen!.value = weich(b.s.uniforms.uGruen!.value as number, giftNaht && y < 1500 ? 1 : 0, 4);
      if (!aus && Math.random() < dt * (0.4 + 2.6 * n) * viel) teil.neu({ x: x / 1000 + (Math.random() - 0.5) * 0.6, y: y / 1000 + 0.6 + Math.random() * 0.5, z: -0.5, vx: (Math.random() - 0.5) * 0.3, vy: 0.35, form: Form.Weich, zug: 0.2, g0: 0.07, g1: 0.02, dauer: 1.8, glut: 1 }, giftNaht && y < 1500 ? GRUEN : BLAU, 0.8);
    });
    for (const q of this.gift) { q.m.visible = stand !== null; if (stand !== null) q.s.uniforms.uStand!.value = stand / 1000; }
    if (stand !== null && Math.random() < dt * 12 * viel) teil.neu({ x: (Math.random() - 0.5) * 24, y: stand / 1000 - Math.random(), z: 0.8, vy: 0.5, form: Form.Weich, zug: 0.3, g0: 0.12, g1: 0.04, dauer: 1.5, glut: 1 }, GRUEN, 0.5);
    // Geisterhände: erst Schimmer im Boden, dann greifen sie. Um Gefangene bleiben vier geschlossen
    if (this.haende) {
      const zeit = spukzeit(z, Spuk.Haende), takt = zeit < 0 ? -1 : zeit % HAENDE.takt + a, b = BURGRUINE.plattformen[z.handAuf];
      const auf = takt < 0 || !b ? 0 : takt < HAENDE.warnung ? 0.10 * Math.max(0, takt / HAENDE.warnung - 0.3) : takt < HAENDE.warnung + HAENDE.greift ? 1 : Math.max(0, 1 - (takt - HAENDE.warnung - HAENDE.greift) / 14);
      if (b && takt >= 0 && takt < HAENDE.warnung && Math.random() < dt * 40 * viel) teil.neu({ x: z.handX / 1000 + (Math.random() - 0.5) * 1.9, y: b.oben / 1000 + 0.05, z: Math.random() * 1.2 - 0.4, vy: 0.9, form: Form.Weich, zug: 0.8, g0: 0.10, g1: 0.02, dauer: 0.7, glut: 1 }, VIOLETT, 0.85);
      let i = 0;
      for (; i < 7; i++) setze(this.haende, i, z.handX / 1000 + (i - 3) * 0.29, (b?.oben ?? 0) / 1000 - 1.15 * (1 - auf) - 0.02, i % 2 ? 0.35 : -0.45, Math.sin(t * 9 + i) * 0.12, (i - 3) * -0.25, (3 - i) * 0.05 + Math.sin(t * 11 + i * 2) * 0.10, auf > 0.005 ? 1.15 + (i % 3) * 0.15 : 0);
      for (let w = 0; w < 8; w++) for (let j = 0; j < 4; j++, i++) {
        const k = z.kaempfer[w], fest = !!k && k.fessel > 0;
        setze(this.haende, i, fest ? k.x / 1000 + (j - 1.5) * 0.26 : 0, fest ? k.y / 1000 - 0.12 + Math.sin(t * 7 + j) * 0.06 : -50, j % 2 ? 0.4 : -0.3, 0, 0, (1.5 - j) * -0.34 + Math.sin(t * 9 + j * 2) * 0.08, fest ? 1.0 : 0);
      }
      this.haende.instanceMatrix.needsUpdate = true;
    }
    if (this.geist) {
      const k = z.kaempfer[z.besetzt], g = this.geist.m;
      g.visible = !!k && k.leben > 0;
      if (k) {
        const r = z.besetztIn > 0 ? 0.9 + z.besetztIn * 0.055 : 0.85, w = t * (z.besetztIn > 0 ? 2.6 : 4.4);
        g.position.set(k.x / 1000 + Math.cos(w) * r, k.y / 1000 + 1.25 + Math.sin(w * 1.7) * 0.3 + (z.besetztIn > 0 ? z.besetztIn * 0.02 : 0), Math.sin(w) * 0.7);
        g.rotation.y = -w - Math.PI / 2; g.scale.setScalar(1.15);
        if (Math.random() < dt * 22 * viel) teil.neu({ x: g.position.x, y: g.position.y, z: g.position.z, form: Form.Weich, zug: 1, g0: 0.16, g1: 0.03, dauer: 0.6, glut: 1 }, VIOLETT, 0.6);
      }
    }
    // Glühwürmchen und tagsüber goldene Pollen
    if (Math.random() < dt * (n > 0.4 ? 11 : 4) * viel) teil.neu({ x: (Math.random() - 0.5) * 30, y: -1 + Math.random() * 5, z: -1.5 - Math.random() * 5, vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.3) * 0.5, form: Form.Weich, zug: 0.05, g0: n > 0.4 ? 0.09 : 0.05, g1: 0.05, dauer: 3.2, glut: 1 }, n > 0.4 ? GRUEN : GOLD, n > 0.4 ? 0.9 : 0.45);
    this.lebe(t, n, z);
  }

  /** Alles, was im Hintergrund lebt. Bleibt ruhig und hinten, damit es nicht vom Kampf ablenkt. */
  private lebe(t: number, n: number, z: Zustand): void {
    for (const q of this.scharen) q.s.schritt(t, q.wann(n));
    if (!this.tiere.size) return;
    const tier = (name: string) => this.tiere.get(name)!, tag = n < 0.5;
    const e = tier('einhorn'); e.visible = tag; if (tag) this.einhorn?.(t);
    const w = tier('wichtel'); w.position.y = Math.abs(Math.sin(t * 3)) * 0.05; w.rotation.y = -0.9 + Math.sin(t * 0.5) * 0.7;
    const troll = tier('troll'), auf = n > 0.8; troll.scale.setScalar(1.25 + (auf ? Math.sin(t * 1.4) * 0.018 : 0)); tier('trollaugen').visible = auf && Math.sin(t * 0.9) + Math.sin(t * 0.37) > -1.35; tier('trollaugen').scale.copy(troll.scale);
    const h = tier('hahn'); h.rotation.z = this.kraehtNoch > 0 ? 0.35 + Math.sin(t * 24) * 0.06 : Math.sin(t * 1.1) * 0.05;
    const eule = tier('eule'); eule.rotation.y = -0.9 + Math.round(Math.sin(t * 0.33)) * 0.7;
    const x = tier('hexe'), f = ((t + 6) % 26) / 11; x.visible = n > 0.6 && f < 1; x.position.set(40 - f * 80, 8 + f * 7 + Math.sin(f * 14) * 1.0, -52); x.rotation.set(0, Math.PI, 0.1);
    const nt = nachtzeit(z), geistert = Math.max(0, n * 2 - 1);
    this.spuk.forEach((q, i) => {
      const m = q.m;
      let da = geistert;
      if (q.was === 'weisse_frau') { const p = (t % 34) / 17, hin = p < 1; m.position.set((hin ? p : 2 - p) * 5.4 - 2.7, 0.75 + Math.sin(t * 1.3) * 0.12, -14.2); m.rotation.y = hin ? 0 : Math.PI; da *= Math.min(1, Math.sin((p % 1) * Math.PI) * 2.5); }
      else if (q.was === 'reiter') { const p = ((t + 9) % 21) / 8; m.position.set(-46 + p * 92, kamm(1, -46 + p * 92) + 0.3 + Math.abs(Math.sin(t * 8)) * 0.6, -45.5); m.rotation.z = Math.sin(t * 8) * 0.07; da *= p < 1 ? 1 : 0; }
      else { const a = t * 0.7 + (i - 2) * 1.0472; m.position.set(LINKS.x + 1.0 + Math.cos(a) * 1.9, LINKS.y + 0.1 + Math.abs(Math.sin(t * 2 + i)) * 0.22, LINKS.z + 2.4 + Math.sin(a) * 1.0); m.rotation.y = -a - Math.PI / 2; }
      m.visible = da > 0.03 && nt > -100;
      q.s.uniforms.uDa!.value = da > 0.98 ? 1.3 : da;
    });
  }

  /** Durchscheinender Stoff für die Spiegelgeister. */
  static spiegelstoff(): ShaderMaterial {
    return new ShaderMaterial({
      ...premultipliziert, depthWrite: true, uniforms: { uZeit: gemeinsam.uZeit, uSpieler: { value: new Color() }, uDa: { value: 0 } },
      vertexShader: '#include <common>\n#include <skinning_pars_vertex>\nvarying vec3 vN,vB,vWelt; void main(){ vec3 objectNormal=normal;\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\nvec3 transformed=position;\n#include <skinning_vertex>\nvec4 w=modelMatrix*vec4(transformed,1.); vWelt=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); vB=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'varying vec3 vN,vB,vWelt; uniform float uZeit,uDa; uniform vec3 uSpieler; void main(){ float r=pow(max(0.,1.-abs(dot(normalize(vN),vB))),1.7), z=.5+.5*sin(vWelt.y*9.-uZeit*4.+sin(vWelt.x*5.)); vec3 c=mix(vec3(.20,.42,.70),uSpieler,.45)*(.30+.25*z)+mix(vec3(.8,1.3,1.8),uSpieler*1.6,.5)*r; float a=(.20+.55*r)*uDa; gl_FragColor=vec4(c*uDa*.72,a); }',
    });
  }
}
