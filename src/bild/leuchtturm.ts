/**
 * Onnos Arena bei Nacht: Basaltklippen, Leuchtturm mit Drehscheibe, Aufzüge, Meer, Gischt, Schiffe, Möwen und ein Wal.
 * Wo etwas Begehbares steht, sagen allein die Regeln (`src/regeln/leuchtturm.ts`). Die Formen kommen aus `blender/leuchtturm.py`.
 */
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, DoubleSide, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh,
  PlaneGeometry, ShaderMaterial, Vector3, type PerspectiveCamera,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Stufe } from '../einstellungen';
import { LEUCHTTURM } from '../regeln/arena';
import { AUFZUG, FLUT, SCHEIBE, stelle, wasserstand, wellenfront } from '../regeln/leuchtturm';
import type { Zustand } from '../regeln/spiel';
import { vogelschar, type Schar } from './arena';
import { Form, mischung, type Teilchensystem } from './effekte';
import { EBENE_WEICH, gemeinsam, RUHIG } from './licht';
import { gemaelde } from './material';

const TIEF = SCHEIBE.tiefe / 1000, OBEN = SCHEIBE.oben / 1000, AUSSEN = Math.hypot(SCHEIBE.halb, SCHEIBE.tiefe) / 1000;
const RUHE = FLUT.ruhe / 1000, HOCH = FLUT.hoch / 1000, DRITTEL = (2 * Math.PI) / SCHEIBE.zahl;
/** Mitte der ersten Lücke. Dorthin zeigt das Licht, so blendet es nie, wenn vorn gekämpft wird. */
const LUECKE = (Math.PI / 2 + DRITTEL) / 2;
const LICHTHOEHE = OBEN + 1.72;

/** Felsnadeln im Meer: x, z, Drehung, Größe. */
const RIFFE = [[-19, -17, 0.4, 1], [16.5, -21, 1.9, 1.15], [-8.5, -33, 2.7, 1.1], [29, -38, 0.9, 1.7], [-37, -46, 1.4, 2]] as const;
const BOJE = { x: 13.2, z: -12.5 };

/** Dieselbe Dünung wie im Meer, damit Schiffe und Boje auf den Wellen reiten. */
const DUENUNG = 'float duenung(vec2 p){ return sin(p.x*.55+uZeit*1.1)*.24+sin(p.x*.23-p.y*.4+uZeit*.8)*.40+sin(p.y*.9+uZeit*1.5+p.x*.2)*.14; }';
const duenung = (x: number, z: number, t: number) => Math.sin(x * 0.55 + t * 1.1) * 0.24 + Math.sin(x * 0.23 - z * 0.4 + t * 0.8) * 0.40 + Math.sin(z * 0.9 + t * 1.5 + x * 0.2) * 0.14;
/** Je weiter weg, desto breiter das Bild: So braucht die Welle auch draußen auf dem Meer die ganze Zeit. */
const breit = (z: number) => 1 + Math.max(-z - 6, 0) * 0.045;

const STRAHL = /* glsl */ `float strahl(vec3 p){ vec2 d=p.xz-vec2(0.,-5.); float w=length(d), k=dot(d/(w+.01),uStrahl.xy); k=max(0.,4.*k*k*k-3.*k); k*=k; k*=k; k*=k; return k*uStrahl.z*exp(-w*.016)*smoothstep(1.5,4.,w); }`;

function kasten(b: number, h: number, t: number, x: number, y: number, z: number, f: Color): BufferGeometry {
  const g = new BoxGeometry(b, h, t).translate(x, y, z), n = g.getAttribute('position').count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.set([f.r, f.g, f.b], i * 3);
  g.setAttribute('color', new BufferAttribute(c, 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2).fill(1), 2));
  return g;
}

/** Eine der drei Plattformen. Verdeckt der Boden vor der Kampfebene eine Figur, wird er nur dort weich durchsichtig, sonst bleibt er Holz. */
function sektor(): BufferGeometry {
  const n = 26, ringe = [2.1, 3.6, 5, 6.4, 7.8, AUSSEN], pos: number[] = [], art: number[] = [];
  const P = (r: number, a: number, y: number) => [r * Math.sin(a), y, r * Math.cos(a)] as const;
  const vier = (a: readonly number[], b: readonly number[], c: readonly number[], d: readonly number[], w: number) => { for (const q of [a, b, c, a, c, d]) { pos.push(...q); art.push(w); } };
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI / 2, b = ((i + 1) / n) * Math.PI / 2;
    for (let r = 0; r + 1 < ringe.length; r++) {
      const r0 = ringe[r]!, r1 = ringe[r + 1]!;
      vier(P(r0, a, 0), P(r1, a, 0), P(r1, b, 0), P(r0, b, 0), 1);
      vier(P(r0, b, -0.38), P(r1, b, -0.38), P(r1, a, -0.38), P(r0, a, -0.38), 0.4);
    }
    vier(P(AUSSEN, a, 0), P(AUSSEN, a, -0.38), P(AUSSEN, b, -0.38), P(AUSSEN, b, 0), 2);
  }
  for (const a of [0, Math.PI / 2]) vier(P(2.1, a, 0), P(AUSSEN, a, 0), P(AUSSEN, a, -0.38), P(2.1, a, -0.38), 2);
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('aArt', new BufferAttribute(new Float32Array(art), 1));
  return g;
}

/** Meer bis zum Horizont: vorn feine Maschen, hinten grobe. */
function meeresnetz(spalten: number, zeilen: number): BufferGeometry {
  const g = new PlaneGeometry(2, 1, spalten, zeilen), p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const z = 22 - 330 * (0.5 + p.getY(i)) ** 2.1;
    p.setXYZ(i, p.getX(i) * (34 + Math.max(0, -z) * 0.95), 0, z);
  }
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  return g;
}

/** Viele gleiche Vierecke mit eigenen Zufallswerten, alles Weitere rechnet die Grafikkarte. */
function schwarm(anzahl: number, werte: Record<string, [Float32Array, number]>, material: ShaderMaterial, ordnung: number): Mesh {
  const q = new PlaneGeometry(1, 1), g = new InstancedBufferGeometry();
  g.index = q.index;
  g.setAttribute('position', q.getAttribute('position'));
  g.setAttribute('uv', q.getAttribute('uv'));
  for (const [n, [w, b]] of Object.entries(werte)) g.setAttribute(n, new InstancedBufferAttribute(w, b));
  g.instanceCount = anzahl;
  const m = new Mesh(g, material);
  m.frustumCulled = false;
  m.renderOrder = ordnung;
  return m;
}
const zufaellig = (n: number) => Float32Array.from({ length: n }, () => Math.random());

interface Schiff { netz: Mesh; z: number; gross: number; tempo: number; weg: number; wanken: number }

export class LeuchtturmBild {
  readonly gruppe = new Group();
  private readonly dreher = new Group();
  private readonly aufzuege: Group[];
  private readonly grob: Mesh;
  private readonly meer = {
    ...gemeinsam, uPegel: { value: RUHE }, uFront: { value: -99 }, uRichtung: { value: 1 }, uWelle: { value: 0 }, uSog: { value: 0 },
    /** Wasser, das nach der Flut von den Klippen läuft, 0 bis 1. */
    uAblauf: { value: 0 }, uFlackern: { value: 1 }, uSchein: { value: 0 },
  };
  /** Mitte jeder Figur, die der Boden vorn nicht verdecken darf. z = 1: ist da. */
  private readonly frei = { value: Array.from({ length: 8 }, () => new Vector3()) };
  private readonly schiffe: Schiff[] = [];
  private boje: Mesh | null = null;
  private wal: Mesh | null = null;
  private walZeit = 12;
  private walX = 0;
  private walNass = 0;
  private schar: Schar | null = null;
  private qualm = 0;
  private moebliert = false;
  /** Höhe des Wassers in der Bildmitte in Metern, damit die Kamera nie untertaucht. */
  pegel = RUHE;
  /** Wie nass die Klippen sind. Die Gischt lässt sie nie ganz trocknen. */
  nass = 0.32;

  constructor(private readonly guete: number, stufe: Stufe, private readonly teilchen: Teilchensystem) {
    // Bis die Modelle da sind, stehen hier schlichte Klippen
    const fels = new Color(0.10, 0.11, 0.17), moos = new Color(0.10, 0.20, 0.08), holz = new Color(0.30, 0.145, 0.07);
    this.grob = new Mesh(mergeGeometries(LEUCHTTURM.plattformen.slice(0, 3).flatMap((p) => {
      const b = (p.rechts - p.links) / 1000, x = (p.rechts + p.links) / 2000, y = p.oben / 1000;
      return [kasten(b, 9, 5.5, x, y - 4.7, -1.4, fels), kasten(b, 0.2, 5.5, x, y - 0.1, -1.4, moos)];
    })), gemaelde('fest', guete));
    this.gruppe.add(this.grob);

    this.baueScheibe();
    const korb = kasten(AUFZUG.halb / 500, 0.22, 2.4, 0, -0.11, 0, holz);
    this.aufzuege = [-1, 1].map((s) => { const q = new Group(); q.add(new Mesh(korb, gemaelde('fest', guete))); q.position.x = s * AUFZUG.x / 1000; this.gruppe.add(q); return q; });
    this.baueMeer(stufe);
    this.baueGischt(stufe);
    this.baueKleinlicht(stufe);
    // Nur Festes wirft den einmal gerechneten Schatten
    this.gruppe.traverse((o) => { if (o !== this.grob) o.layers.set(EBENE_WEICH); });
  }

  private baueScheibe(): void {
    const boden = new ShaderMaterial({
      uniforms: { ...gemeinsam, uFrei: this.frei }, transparent: true, side: DoubleSide,
      vertexShader: 'attribute float aArt; varying float vArt; varying vec3 vW,vL; void main(){ vArt=aArt; vL=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying float vArt; varying vec3 vW,vL; uniform vec3 uFrei[8]; uniform sampler2D uPinsel; uniform vec3 uSonnenfarbe,uHimmelslicht,uStrahl; uniform vec4 uKnall[3]; uniform vec3 uKnallfarbe[3];
        void main(){ float r=length(vL.xz), w=atan(vL.x,vL.z);
          // Bohlen laufen vom Turm nach außen, je Ring versetzt
          float ring=floor(r/1.55), bohle=w*(9.+ring*5.)+ring*.5, nr=floor(bohle), fb=abs(fract(bohle)-.5), fr=abs(fract(r/1.55)-.5);
          float s=texture2D(uPinsel,vec2(w*(3.+ring),r*.12)+nr*.37).r-.5, h=fract(sin(nr*12.9+ring*78.2)*4375.5);
          vec3 c=mix(vec3(.30,.135,.055),vec3(.46,.235,.105),h)*(1.+s*.8);
          c*=1.-.65*smoothstep(.455,.49,fb)*step(.5,vArt)-.75*smoothstep(.470,.488,fr)*step(.5,vArt);
          c+=vec3(.22,.15,.05)*smoothstep(.10,.05,length(vec2(fb-.36,(fr-.42)*1.6)))*step(.5,vArt);
          vec3 l=vArt<.5?uHimmelslicht*.9+vec3(.30,.13,.04):uSonnenfarbe*.62+uHimmelslicht+vec3(.34,.17,.06);
          l+=vec3(1.9,.95,.32)*exp(-(r-2.)*.55);
          for(int i=0;i<3;i++) l+=uKnallfarbe[i]*uKnall[i].w/(1.+dot(vW-uKnall[i].xyz,vW-uKnall[i].xyz)*.5);
          c*=l*min(1.,vArt);
          float rand=max(smoothstep(.16,.10,min(abs(vL.x),abs(vL.z))),smoothstep(${(AUSSEN - 0.2).toFixed(2)},${(AUSSEN - 0.12).toFixed(2)},r));
          if(vArt>1.5||(rand>.5&&vArt>.5)) c=vec3(.95,.44,.09)*(1.+s*1.1)*(vArt>1.5?.62+.38*step(-.10,vL.y)+.5*step(-.05,vL.y):1.35);
          // Leuchtende Linie genau dort, wo man steht, so weit die Scheibe gerade trägt
          float steg=smoothstep(.13,.06,abs(vW.z-.35))*step(abs(vW.x),8.)*step(.5,vArt)*step(vArt,1.5); c=mix(c,vec3(2.6,1.7,.55),steg*.8);
          // Was sieht man durch diese Stelle hindurch in der Kampfebene? Steht dort jemand, gibt das Holz ihn frei
          vec2 q=cameraPosition.xy+(vW.xy-cameraPosition.xy)*cameraPosition.z/max(cameraPosition.z-vW.z,.1); float zu=1.;
          for(int i=0;i<8;i++) if(uFrei[i].z>.5) zu=min(zu,smoothstep(.75,1.7,length((q-uFrei[i].xy)*vec2(1.,.8))));
          gl_FragColor=vec4(c,mix(1.,mix(.16,1.,zu),smoothstep(.75,.95,vW.z))); }`,
    });
    const g = sektor();
    for (let n = 0; n < SCHEIBE.zahl; n++) { const m = new Mesh(g, boden); m.rotation.y = n * DRITTEL; m.position.y = OBEN; m.renderOrder = 55; this.dreher.add(m); }
    const licht = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { ...gemeinsam },
      vertexShader: 'varying float vT; varying vec3 vN2,vV,vW; void main(){ vT=uv.y; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN2=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying float vT; varying vec3 vN2,vV,vW; uniform vec3 uStrahl; uniform float uZeit; uniform sampler2D uPinsel;
        void main(){ float k=pow(clamp(abs(dot(normalize(vN2),normalize(vV))),.001,1.),2.4); float n=texture2D(uPinsel,vW.xy*.06+vec2(uZeit*.012,vW.z*.05)).r;
          gl_FragColor=vec4(vec3(2.4,1.5,.62)*k*pow(clamp(vT,0.,1.),2.1)*(.45+1.1*n)*.30*uStrahl.z,1.); }`,
    });
    for (let n = 0; n < SCHEIBE.zahl; n++) {
      const m = new Mesh(new ConeGeometry(6.4, 48, 30, 1, true).translate(0, -24, 0).rotateX(-Math.PI / 2).rotateY(LUECKE + n * DRITTEL), licht);
      m.position.y = LICHTHOEHE; m.renderOrder = 62; m.frustumCulled = false;
      this.dreher.add(m);
    }
    this.dreher.position.z = -TIEF;
    this.gruppe.add(this.dreher);
    // Schein um die Lampe. Zeigt ein Strahl zur Kamera, blitzt sie auf
    const schein = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      ...mischung, uniforms: this.meer,
      vertexShader: `varying vec2 vU; uniform float uSchein; void main(){ vU=uv*2.-1.; vec4 e=viewMatrix*vec4(0.,${LICHTHOEHE.toFixed(2)},-3.2,1.); e.xy+=position.xy*(4.6+uSchein*6.); gl_Position=projectionMatrix*e; }`,
      fragmentShader: `varying vec2 vU; uniform float uSchein; uniform vec3 uStrahl; void main(){ float d=length(vU), a=pow(max(1.-d,0.),2.6); float stern=pow(max(1.-abs(vU.x),0.),3.)*exp(-abs(vU.y)*46.)+pow(max(1.-abs(vU.y),0.),3.)*exp(-abs(vU.x)*60.)*.5;
        gl_FragColor=vec4(vec3(2.6,1.5,.55)*(a*(.30+uSchein*.38)+stern*uSchein*.9)*(.4+.6*uStrahl.z),0.); }`,
    }));
    schein.frustumCulled = false;
    schein.renderOrder = 63;
    this.gruppe.add(schein);
  }

  private baueMeer(stufe: Stufe): void {
    const [spalten, zeilen] = stufe === 'niedrig' ? [84, 60] : stufe === 'mittel' ? [120, 84] : [170, 110];
    const see = new Mesh(meeresnetz(spalten, zeilen), new ShaderMaterial({
      uniforms: this.meer,
      vertexShader: `uniform float uZeit,uPegel,uFront,uRichtung,uWelle,uSog; varying vec3 vW,vN; varying float vK,vH; ${DUENUNG}
        vec2 kamm(vec2 p){ float d=(uFront-p.x/(1.+max(-p.y-6.,0.)*.045))*uRichtung+sin(p.y*.3)*.8; return vec2(smoothstep(-1.6,1.4,d),exp(-pow((d-1.2)*.42,2.)))*uWelle; }
        float stand(vec2 p){ vec2 k=kamm(p); return mix(uPegel-uSog*1.3,${HOCH.toFixed(1)},k.x)+k.y*2.6+duenung(p)*exp(-max(-p.y-20.,0.)*.012); }
        void main(){ vec3 p=position; p.y=stand(p.xz); float e=.35; vN=normalize(vec3(p.y-stand(p.xz+vec2(e,0.)),e,p.y-stand(p.xz+vec2(0.,e))));
          vH=duenung(p.xz); vK=kamm(p.xz).y; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform float uZeit,uPegel,uBlitz,uAblauf; uniform vec3 uSonneHimmel,uSonnenfarbe,uDunstWarm,uDunstKalt,uStrahl; uniform sampler2D uPinsel; varying vec3 vW,vN; varying float vK,vH; ${STRAHL} ${RUHIG}
        float block(vec2 p,vec2 m,vec2 h){ return length(max(abs(p-m)-h,0.)); }
        void main(){ float weit=length(vW-cameraPosition), fern=smoothstep(14.,120.,weit);
          vec2 a=texture2D(uPinsel,vW.xz*vec2(.075,.13)+uZeit*vec2(.016,.009)).rr, b=texture2D(uPinsel,vW.zx*vec2(.21,.12)-uZeit*vec2(.021,.013)+.4).rr;
          float r1=a.x-.5, r2=b.x-.5; vec3 N=normalize(vN+vec3(r1+r2*.6,0.,r2-r1*.5)*mix(.95,.42,fern));
          vec3 r=normalize(vW-cameraPosition), q=reflect(r,N); q.y=abs(q.y); float f=.03+.97*pow(1.-max(dot(-r,N),0.),4.);
          vec3 himmel=mix(vec3(.070,.150,.250),vec3(.020,.045,.140),smoothstep(0.,.6,q.y))+vec3(.02,.16,.11)*smoothstep(-.1,.7,q.x)*smoothstep(.5,.1,q.y);
          vec3 c=mix(vec3(.006,.030,.060),vec3(.012,.120,.135),smoothstep(-.3,.75,vH+r1*.5)*.75+vK*.6)+himmel*f*.85;
          // Mondstraße: ein breiter Schein und darin einzelne Funken
          float m=max(dot(q,uSonneHimmel),0.); c+=vec3(.42,.66,1.05)*(pow(m,26.)*.50+pow(m,240.)*3.4);
          // Das Leuchtfeuer streicht über die Wellen
          float s=strahl(vW); c+=vec3(1.5,.86,.30)*s*(.10+.95*smoothstep(.02,.30,r1+r2*.8)+.5*smoothstep(.1,.7,vH));
          // Laternen spiegeln sich in den Spalten zwischen den Klippen
          c+=vec3(1.1,.45,.10)*exp(-pow((abs(vW.x)-5.7)*.9,2.)-pow((vW.z-1.)*.35,2.))*smoothstep(.0,.25,r2)*.35;
          // Schaum: Brandung um alle Felsen, Kämme und Flutwelle
          float ax=abs(vW.x), ufer=min(min(block(vW.xz,vec2(0.,-2.2),vec2(5.9,5.7)),block(vec2(ax,vW.z),vec2(9.3,-.2),vec2(3.9,3.9))),length(vW.xz-vec2(${BOJE.x.toFixed(1)},${BOJE.z.toFixed(1)}))+.2);
          float turm=min(length(vW.xz-vec2(0.,-5.))-1.7,length(vec2(ax,vW.z)-vec2(10.4,-2.7))-1.8); ufer=mix(ufer,max(turm,0.),smoothstep(-1.,1.5,uPegel));
          ${RIFFE.map(([x, z, , g]) => `ufer=min(ufer,max(length(vW.xz-vec2(${x.toFixed(1)},${z.toFixed(1)}))-${(1.5 * g).toFixed(2)},0.));`).join(' ')}
          float g=texture2D(uPinsel,vW.xz*.24+vec2(uZeit*.05,uZeit*-.03)).r*.6+b.x*.4, puls=.5+.5*sin(uZeit*1.1+vW.x*.55);
          float schaum=smoothstep(.10,.34,exp(-ufer*(1.15-.45*puls))*1.05-g*.75+.06)+smoothstep(.12,.0,abs(ufer-1.3-puls*1.1-g*.8))*.45*step(.42,g);
          schaum=max(schaum,smoothstep(.62,.40,g+(1.-smoothstep(.46,.86,vH))*.55)*(1.-fern)*.65); // Die Flutwelle: türkis durchscheinend, oben weiße Gischt, vorn laufen Schaumfäden hinunter
          float faden=texture2D(uPinsel,vec2(vW.z*.30,vW.y*.09+uZeit*.35)).r; schaum=max(schaum,vK*smoothstep(.60,.72,faden)*.75); schaum=max(schaum,smoothstep(.80,1.,vK+(.5-g)*.35)*smoothstep(4.6,6.2,vW.y));
          c+=vec3(.02,.26,.27)*vK*(.5+r1);
          c=mix(c,vec3(.26,.40,.58)*(.65+.7*g)+vec3(1.5,.9,.36)*s,clamp(schaum,0.,1.)*.86);
          c+=vec3(.3,.4,.8)*uBlitz*.7*f;
          vec3 dunst=mix(uDunstKalt,uDunstWarm,clamp(pow(max(dot(r,uSonneHimmel),0.),13.)*.95+.06,0.,1.));
          c=mix(c,dunst*1.15+vec3(.012,.030,.045),smoothstep(60.,300.,weit)); gl_FragColor=vec4(ruhig(c,smoothstep(-1.,-6.,vW.z)),1.); }`,
    }));
    see.frustumCulled = false;
    this.gruppe.add(see);
    // Nach der Flut stürzt das Wasser in Vorhängen von den Klippen
    const fall = mergeGeometries(LEUCHTTURM.plattformen.slice(0, 3).map((p) => { const h = (p.oben - FLUT.ruhe) / 1000; return new PlaneGeometry((p.rechts - p.links) / 1000, h, 1, 1).translate((p.links + p.rechts) / 2000, p.oben / 1000 - h / 2, 1.98); }));
    const wasserfall = new Mesh(fall, new ShaderMaterial({
      ...mischung, side: DoubleSide, uniforms: this.meer,
      vertexShader: 'varying vec3 vW; varying float vT; void main(){ vW=position; vT=uv.y; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vW; varying float vT; uniform float uZeit,uAblauf; uniform sampler2D uPinsel; uniform vec3 uStrahl; ${STRAHL}
        void main(){ if(uAblauf<.01) discard; float n=texture2D(uPinsel,vec2(vW.x*.55,vW.y*.07+uZeit*.62)).r*.6+texture2D(uPinsel,vec2(vW.x*1.7+.3,vW.y*.16+uZeit*1.05)).r*.4;
          float a=smoothstep(.70-.34*uAblauf,.86-.30*uAblauf,n+.12*(1.-vT))*smoothstep(0.,.25,uAblauf)*.72; vec3 c=mix(vec3(.16,.32,.50),vec3(.70,.92,1.25),smoothstep(.45,.75,n))+vec3(1.6,.9,.35)*strahl(vW); gl_FragColor=vec4(c*a,a); }`,
    }));
    wasserfall.renderOrder = 58;
    this.gruppe.add(wasserfall);
  }

  /** Brecher an den Klippen: An jeder Stelle steigt die Gischt im Takt der Dünung auf. */
  private baueGischt(stufe: Stufe): void {
    const stellen: [number, number, number, number, number][] = [];      // x, z, Richtung x, z, Wucht
    for (const x of [-4.1, -1.4, 1.3, 4]) stellen.push([x, 3.6, 0, 1, 0.82]);
    for (const s of [-1, 1]) {
      stellen.push([s * 5.7, 1.2, 0, 0.25, 1.28], [s * 5.7, -2.5, 0, 0.2, 1.36], [s * 8.4, 3.4, 0, 1, 0.86], [s * 11.2, 3.2, s * 0.4, 0.8, 0.92], [s * 13.4, 0.4, s, 0.3, 1.5], [s * 13.6, -2.4, s, 0, 1.4]);
    }
    for (const [x, z, , g] of RIFFE.slice(0, 3)) stellen.push([x, z + 1.5 * g, 0, 0.6, 1.15 * g]);
    const je = { niedrig: 28, mittel: 80, hoch: 190, sehrhoch: 260 }[stufe], n = stellen.length * je;
    const ort = new Float32Array(n * 4), bahn = new Float32Array(n * 4);
    stellen.forEach(([x, z, rx, rz, w], s) => {
      for (let i = 0; i < je; i++) { const j = (s * je + i) * 4; ort.set([x + (Math.random() - 0.5) * 1.8, z + (Math.random() - 0.5) * 0.5, w, (s * 0.618) % 1], j); bahn.set([rx, rz, Math.random(), Math.random()], j); }
    });
    this.gruppe.add(schwarm(n, { aOrt: [ort, 4], aBahn: [bahn, 4] }, new ShaderMaterial({
      ...mischung, uniforms: this.meer,
      vertexShader: `attribute vec4 aOrt,aBahn; varying vec2 vU; varying float vA,vS,vL,vF; varying vec3 vW; uniform float uZeit,uPegel,uWelle;
        void main(){ vU=uv*2.-1.; float takt=uZeit*.235+aOrt.w, nr=floor(takt), t=fract(takt)*4.25-aBahn.z*.42; float los=fract(sin(nr*12.9+aOrt.w*78.)*4375.5), wucht=aOrt.z*(.55+.45*los);
          // Etwa jede vierte Welle ist ein Kaventsmann. Nur in den Schluchten und außen, vor den Kämpfern bliebe er im Weg
          wucht*=1.+.24*step(.72,los)*step(1.1,aOrt.z);
          float q=fract(aBahn.w*7.13), v=mix(4.2,9.6,aBahn.w)*wucht; vec3 p=vec3(aOrt.x+(q-.5)*2.6*t+aBahn.x*t*2.2*wucht, uPegel+.1+v*t-5.2*t*t, aOrt.y+aBahn.y*t*1.7*wucht);
          float l=clamp(t/2.3,0.,1.); vL=l; vA=step(0.,t)*step(t,2.3)*smoothstep(1.,.55,l)*smoothstep(0.,.08,t)*(1.-uWelle)*smoothstep(${(RUHE + 2.4).toFixed(1)},${(RUHE + 0.6).toFixed(1)},uPegel)*smoothstep(uPegel-.5,uPegel+.2,p.y);
          vS=aBahn.w; vW=p; float fein=step(.10,fract(aBahn.z*5.7)); vF=fein; vec4 e=viewMatrix*vec4(p,1.);
          // Drei Viertel sind Tropfen, die Fäden ziehen, der Rest ist Nebel dazwischen
          vec2 zug=vec2((q-.5)*2.6+aBahn.x*2.2*wucht,v-10.4*t); float eile=length(zug); zug/=eile+.001;
          float w=aBahn.z*6.3+t, gr=mix(.7,2.5,sqrt(l))*mix(.8,1.2,aBahn.z);
          e.xy+=fein>.5?zug*position.x*(.10+eile*.075)+vec2(-zug.y,zug.x)*position.y*mix(.05,.11,aBahn.w):mat2(cos(w),sin(w),-sin(w),cos(w))*position.xy*gr; gl_Position=projectionMatrix*e; }`,
      fragmentShader: `varying vec2 vU; varying float vA,vS,vL,vF; varying vec3 vW; uniform sampler2D uPinsel; uniform vec3 uStrahl; ${STRAHL}
        // Gischt verblasst nicht wie Rauch, sie reißt in Fetzen und Tropfen auf
        void main(){ if(vA<.01) discard; float n=texture2D(uPinsel,vU*.23+vS*3.).r*.6+texture2D(uPinsel,vU*.71+vS*5.).r*.4, d=length(vU), a=vF>.5?smoothstep(1.,.1,d)*vA*.85:smoothstep(.0,.42,n-.30-vL*.30+(1.-d)*.62-.10)*smoothstep(1.,.2,d)*vA*.30; if(a<.01) discard;
          vec3 c=mix(vec3(.30,.44,.66),vec3(.80,1.02,1.35),smoothstep(.6,-.7,vU.x*.6-vU.y+(n-.5)))+vec3(2.2,1.3,.5)*strahl(vW); gl_FragColor=vec4(c*a,a); }`,
    }), 72));
  }

  /** Glühwürmchen im Strandgras und feiner Nebel über dem Wasser. */
  private baueKleinlicht(stufe: Stufe): void {
    const n = { niedrig: 14, mittel: 26, hoch: 44, sehrhoch: 60 }[stufe];
    this.gruppe.add(schwarm(n, { aD: [zufaellig(n * 4), 4] }, new ShaderMaterial({
      ...mischung, uniforms: this.meer,
      vertexShader: `attribute vec4 aD; varying vec2 vU; varying float vA; uniform float uZeit,uPegel;
        void main(){ vU=uv*2.-1.; float s=aD.x<.5?0.:aD.x<.75?-9.3:9.3; float t=uZeit*(.25+aD.z*.3)+aD.w*60.;
          vec3 p=vec3(s+(aD.y-.5)*(s==0.?8.6:4.4)+sin(t*1.3)*.8+sin(t*3.1)*.2, (s==0.?.35:1.25)+aD.z*1.5+sin(t*1.9)*.35, mix(-1.2,-4.6,aD.w)+cos(t)*.5);
          vA=pow(max(sin(uZeit*(1.1+aD.y)+aD.x*50.),0.),2.)*step(uPegel,p.y-.6); vec4 e=viewMatrix*vec4(p,1.); e.xy+=position.xy*.30; gl_Position=projectionMatrix*e; }`,
      fragmentShader: 'varying vec2 vU; varying float vA; void main(){ float d=length(vU), a=pow(max(1.-d,0.),3.)*.8+smoothstep(.2,.05,d)*2.; gl_FragColor=vec4(vec3(1.5,1.9,.42)*a*vA,0.); }',
    }), 73));
    const w = stufe === 'niedrig' ? 7 : 14;
    this.gruppe.add(schwarm(w, { aD: [zufaellig(w * 4), 4] }, new ShaderMaterial({
      ...mischung, uniforms: this.meer,
      vertexShader: `attribute vec4 aD; varying vec2 vU; varying float vA,vS; varying vec3 vW; uniform float uZeit,uPegel;
        void main(){ vU=uv*2.-1.; vS=aD.w; float z=mix(-9.,-62.,aD.y), b=26.-z*.8; float x=mod(aD.x*b*2.+uZeit*(.35+aD.z*.5),b*2.)-b; vA=smoothstep(b,b*.7,abs(x))*.30;
          vec3 p=vec3(x,uPegel+1.1-z*.022,z); vW=p; vec4 e=viewMatrix*vec4(p,1.); e.xy+=position.xy*vec2(19.-z*.3,2.6-z*.06); gl_Position=projectionMatrix*e; }`,
      fragmentShader: `varying vec2 vU; varying float vA,vS; varying vec3 vW; uniform float uZeit; uniform sampler2D uPinsel; uniform vec3 uDunstWarm,uDunstKalt,uStrahl; ${STRAHL}
        void main(){ float n=texture2D(uPinsel,vU*vec2(.35,.12)+vec2(vS*5.+uZeit*.004,vS)).r; float a=smoothstep(1.,.2,length(vU)+(n-.5)*1.1)*vA; if(a<.004) discard; vec3 c=mix(uDunstKalt,uDunstWarm,.55)*1.3+vec3(1.1,.62,.22)*strahl(vW); gl_FragColor=vec4(c*a,a); }`,
    }), 57));
  }

  /** Setzt die Modelle ein, sobald sie geladen sind. */
  moebliere(teile: Map<string, BufferGeometry>): void {
    if (this.moebliert) return;
    this.moebliert = true;
    const stoff = gemaelde('fest', this.guete);
    const lege = (name: string, wohin: Group, m = stoff) => { const n = new Mesh(teile.get(name)!, m); n.layers.set(EBENE_WEICH); wohin.add(n); return n; };
    this.grob.visible = false;
    lege('klippen', this.gruppe).layers.set(0);
    lege('laub_klippen', this.gruppe, gemaelde('laub', this.guete)).layers.set(0);
    lege('lampenhaus', this.dreher);
    for (const g of this.aufzuege) { g.clear(); lege('korb', g); }
    for (const [i, [x, z, w, g]] of RIFFE.entries()) { const m = lege(i % 2 ? 'riff_b' : 'riff_a', this.gruppe); m.position.set(x, RUHE, z); m.rotation.y = w; m.scale.setScalar(g); }
    const insel = lege('insel', this.gruppe);
    insel.position.set(62, RUHE, -150);
    insel.scale.setScalar(1.35);
    for (const [name, z, gross, tempo, weg] of [['segler', -62, 1.25, 0.85, 26], ['dampfer', -112, 1.5, -1.5, 95], ['kutter', -29, 1, -0.42, 30]] as const) {
      this.schiffe.push({ netz: lege(name, this.gruppe), z, gross, tempo, weg, wanken: this.schiffe.length * 2.1 });
    }
    this.boje = lege('boje', this.gruppe);
    this.wal = lege('wal', this.gruppe);
    this.wal.scale.setScalar(1.25);
    this.wal.visible = false;
    this.schar = vogelschar(teile.get('moewe')!, [
      [-9.1, 1.75, -1.0], [-8.3, 1.75, -1.28], [8.3, 1.75, -1.28], [9.1, 1.75, -1.0], [-5.7, 5.1, -1.75], [5.95, 5.1, -1.75], [2.6, 1.1, -2.85], [-3.6, 1.0, -2.95], [-3.2, 3.4, -4.2], [3.3, 0.55, -4.5], [-10.3, 9.0, -2.8], [10.4, 8.9, -2.9],
    ], this.guete, 1.35);
    this.gruppe.add(this.schar.netz);
  }

  aufscheuchen(x: number, y: number): void { this.schar?.aufscheuchen(x, y); }

  /** Höhe der Wasseroberfläche an dieser Stelle, wie sie das Meer zeichnet. */
  private stand(x: number, z: number): number {
    const u = this.meer, d = (u.uFront.value - x / breit(z)) * u.uRichtung.value, h = Math.min(1, Math.max(0, (d + 1.6) / 3)) * u.uWelle.value;
    return (u.uPegel.value - u.uSog.value * 1.3) * (1 - h) + HOCH * h + duenung(x, z, gemeinsam.uZeit.value) * Math.exp(-Math.max(-z - 20, 0) * 0.012);
  }

  /** `a` ist der Anteil bis zum nächsten Rechenschritt. */
  schritt(dt: number, z: Zustand, a: number, ruhig: boolean, kamera: PerspectiveCamera): void {
    const zeit = gemeinsam.uZeit.value, u = this.meer;
    this.dreher.rotation.y = (58 - (z.dreh - 1 + a) / 6) * Math.PI / 180;
    const p = stelle(LEUCHTTURM, z).plattformen;
    this.aufzuege.forEach((g, i) => { const q = p[3 + i]!; g.position.y = (q.oben - q.fahrt!.y * (1 - a)) / 1000; });
    this.frei.value.forEach((f, i) => { const k = z.kaempfer[i]; f.set((k?.x ?? 0) / 1000, (k?.y ?? 0) / 1000 + 0.9, k && k.leben > 0 ? 1 : 0); });
    const licht = this.dreher.rotation.y + LUECKE, s = gemeinsam.uStrahl.value;
    s.set(Math.sin(licht), Math.cos(licht), ruhig ? 0.45 : 1);
    // Wie genau zeigt gerade ein Strahl auf die Kamera?
    const w = Math.atan2(kamera.position.x, kamera.position.z + TIEF) - licht;
    u.uSchein.value = Math.max(0, Math.cos(w * 3)) ** 24 * (ruhig ? 0.25 : 1);

    const front = wellenfront(z);
    u.uWelle.value = front === null ? 0 : 1;
    u.uRichtung.value = z.flutRichtung;
    if (front !== null) u.uFront.value = (front + z.flutRichtung * a * 264) / 1000;
    u.uPegel.value = front === null ? wasserstand(z, 0) / 1000 : RUHE;
    // Vor der Flut zieht sich das Meer sichtbar zurück
    u.uSog.value += ((z.flutLage === 1 || front !== null ? 1 : 0) - u.uSog.value) * Math.min(1, dt * 1.4);
    this.pegel += (wasserstand(z, 0) / 1000 - this.pegel) * Math.min(1, dt * 4);
    const sinkt = z.flutLage === 2 && z.flutRest < FLUT.sinkt;
    u.uAblauf.value = sinkt ? 1 : u.uAblauf.value * Math.exp(-dt / 2.6);
    this.nass = Math.max(0.32, sinkt || this.pegel > -1 ? 1 : this.nass * Math.exp(-dt / 10));
    // Die Welle reißt Gischt mit
    if (front !== null) for (let i = 0; i < 3; i++) this.teilchen.neu({ x: u.uFront.value + (Math.random() - 0.5) * 1.5, y: HOCH + 1.6 + Math.random(), z: 1 - Math.random() * 7, vx: z.flutRichtung * (6 + Math.random() * 9), vy: 2 + Math.random() * 6, form: Form.Staub, schwer: 11, zug: 0.9, g0: 0.35, g1: 1.7, dauer: 0.7 + Math.random() * 0.5 }, GISCHT, 0.62);

    for (const q of this.schiffe) {
      const halb = 26 - q.z * 0.62 + 12 * q.gross;
      q.weg += q.tempo * dt;
      if (Math.abs(q.weg) > halb) q.weg = -Math.sign(q.weg) * halb;
      const x = q.weg, y = this.stand(x, q.z), l = 3.5 * q.gross;
      q.netz.position.set(x, y + 0.1 * q.gross, q.z);
      q.netz.scale.setScalar(q.gross);
      q.netz.rotation.set(Math.sin(zeit * 0.7 + q.wanken) * 0.05, q.tempo > 0 ? 0.12 : Math.PI + 0.12, Math.atan2(this.stand(x + l, q.z) - this.stand(x - l, q.z), l * 2) * (q.tempo > 0 ? 0.8 : -0.8));
    }
    const dampfer = this.schiffe[1];
    if (dampfer && (this.qualm -= dt) < 0) {
      this.qualm = 0.8;
      this.teilchen.neu({ x: dampfer.weg + 2, y: dampfer.netz.position.y + 11, z: dampfer.z, vx: 1.2, vy: 1.1, form: Form.Staub, zug: 0.2, g0: 1.2, g1: 5.5, dauer: 6, vd: 0.2 }, RAUCH, 0.5);
    }
    if (this.boje) {
      this.boje.position.set(BOJE.x, this.stand(BOJE.x, BOJE.z), BOJE.z);
      this.boje.rotation.set(Math.sin(zeit * 1.5) * 0.16, 0, Math.sin(zeit * 1.1 + 1) * 0.22);
    }
    this.schritteWal(dt);
    this.schar?.schritt(dt, zeit);
  }

  /** Alle halbe Minute springt weit draußen ein Buckelwal. */
  private schritteWal(dt: number): void {
    const w = this.wal;
    if (!w) return;
    const vorher = this.walZeit;
    this.walZeit -= dt;
    if (this.walZeit > 0) return;
    const t = -this.walZeit / 3.4, z = -44;
    if (vorher > 0) { this.walX = -26 + Math.random() * 40; this.walNass = 0; }
    if (t >= 1) { this.walZeit = 22 + Math.random() * 18; w.visible = false; return; }
    const x = this.walX + t * 13, meer = this.stand(x, z);
    w.visible = true;
    w.position.set(x, meer - 6.5 + Math.sin(Math.PI * t) * 11, z);
    w.rotation.set(0.5 * Math.sin(t * 2.4), 0, Math.cos(Math.PI * t) * 1.05);
    for (const [i, wann] of [0.2, 0.8].entries()) {
      if (t < wann || this.walNass > i) continue;
      this.walNass = i + 1;
      for (let k = 0; k < 16 + i * 14; k++) this.teilchen.neu({ x: x + (Math.random() - 0.5) * 5 + i * 3, y: meer, z: z + 2, vx: (Math.random() - 0.5) * (7 + i * 6), vy: 4 + Math.random() * (7 + i * 5), form: Form.Staub, schwer: 9, zug: 0.5, g0: 0.7, g1: 3.2, dauer: 1.3 + Math.random() * 0.7 }, GISCHT, 0.7);
    }
  }
}

const GISCHT = new Color(0.62, 0.82, 1.12), RAUCH = new Color(0.10, 0.13, 0.21);
