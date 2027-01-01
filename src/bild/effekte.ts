import { toene, type Stil } from './spurstil';
import {
  AddEquation, Color, CustomBlending, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, OneFactor,
  OneMinusSrcAlphaFactor, PlaneGeometry, ShaderMaterial, type BufferGeometry, type Vector3,
} from 'three';
import { gemeinsam } from './licht';

export const Form = { Weich: 0, Blatt: 1, Funke: 2, Staub: 3, Ring: 4, Saeule: 5, Feuer: 6 } as const;

interface Teilchen {
  x: number; y: number; z: number; vx: number; vy: number; vz: number;
  alter: number; dauer: number; g0: number; g1: number; dreh: number; vd: number;
  r: number; g: number; b: number; a: number; form: number; zug: number; schwer: number; streck: number; glut: number;
}

export const mischung = { blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, transparent: true, depthWrite: false } as const;

/** Alle kurzlebigen Teilchen in einem einzigen Zeichenaufruf. */
export class Teilchensystem {
  readonly netz: Mesh;
  private readonly liste: Teilchen[] = [];
  private readonly ort: InstancedBufferAttribute;
  private readonly farbe: InstancedBufferAttribute;
  private readonly art: InstancedBufferAttribute;
  private readonly geo = new InstancedBufferGeometry();

  /** Solange gesetzt, bekommt alles Leuchtende diesen Ton und dazu passende Beigaben. Für Geschosse einer Figur mit eigenem Skin. */
  stil: Stil | null = null;
  private readonly ton = new Color();

  /** So viele leben höchstens zugleich, je nach Grafikstufe. */
  grenze: number;

  constructor(max: number) {
    this.grenze = max;
    const q = new PlaneGeometry(1, 1);
    this.geo.index = q.index;
    this.geo.setAttribute('position', q.getAttribute('position'));
    this.geo.setAttribute('uv', q.getAttribute('uv'));
    const neu = (n: number) => new InstancedBufferAttribute(new Float32Array(max * n), n).setUsage(DynamicDrawUsage) as InstancedBufferAttribute;
    this.ort = neu(4); this.farbe = neu(4); this.art = neu(4);
    this.geo.setAttribute('aOrt', this.ort);
    this.geo.setAttribute('aFarbe', this.farbe);
    this.geo.setAttribute('aArt', this.art);
    this.geo.instanceCount = 0;
    this.netz = new Mesh(this.geo, new ShaderMaterial({
      ...mischung,
      uniforms: { uPinsel: gemeinsam.uPinsel },
      vertexShader: /* glsl */ `attribute vec4 aOrt, aFarbe, aArt; varying vec2 vU; varying vec4 vF; varying vec4 vA;
        void main(){ vU=uv*2.-1.; vF=aFarbe; vA=aArt; float c=cos(aArt.y), s=sin(aArt.y); vec2 p=position.xy*vec2(aArt.x>5.5?1.:aArt.z,1.); p=mat2(c,s,-s,c)*p;
          vec4 v=viewMatrix*vec4(aOrt.xyz,1.); v.xy+=p*aOrt.w; gl_Position=projectionMatrix*v; }`,
      fragmentShader: /* glsl */ `varying vec2 vU; varying vec4 vF; varying vec4 vA; uniform sampler2D uPinsel;
        void main(){ float f=vA.x, d=length(vU), a=0.; vec3 c=vF.rgb; float n=texture2D(uPinsel,vU*.22+vA.y*.13).r;
          if(f<.5) a=pow(max(1.-d,0.),1.6);
          else if(f<1.5){ float b=1.-pow(abs(vU.x),2.); a=smoothstep(0.,.18,b*.62-abs(vU.y)); c*=.75+.5*step(0.,vU.y)-.25*smoothstep(.08,.0,abs(vU.y)); }
          else if(f<2.5) a=pow(max(1.-abs(vU.x),0.),.7)*pow(max(1.-abs(vU.y),0.),2.);
          else if(f<3.5){ float r=d+(n-.5)*1.5; a=smoothstep(.92,.35,r); c*=.7+.6*smoothstep(.7,-.8,vU.y*.8+vU.x*.5+(n-.5)); }
          else if(f<4.5) a=smoothstep(.13,.0,abs(d-.84))*(.5+n);
          else if(f>5.5){ // Feuer: Rauschen frisst sich mit dem Alter (vA.z) durch den Ball, die Farbe kühlt von Weiß zu Rauch ab
            float al=vA.z; vec2 w=vU*.30+vA.y*.17; float m=texture2D(uPinsel,w+vec2(0.,-al*.22)).r, k=texture2D(uPinsel,w*2.3+vec2(al*.12,-al*.4)).r;
            float dicht=1.-d*(.82+.25*al)+(m-.5)*1.7+(k-.5)*.9-al*al*1.05; a=smoothstep(.0,.22,dicht)*smoothstep(1.,.78,d);
            float heiss=clamp(dicht*1.05+.36-al*.95,0.,1.); vec3 rauch=vec3(.15,.09,.17)*(.6+1.1*k); vec3 ton=vF.rgb/max(vF.r,max(vF.g,vF.b));
            c=mix(rauch,ton*ton*vec3(.85,.62,.62),smoothstep(.06,.26,heiss)); c=mix(c,ton*(1.05+m*.8),smoothstep(.26,.58,heiss)); c=mix(c,ton*1.3+vec3(1.5,1.35,1.1),smoothstep(.70,1.,heiss)*(1.-al)); a*=mix(.62,1.,smoothstep(.0,.3,heiss)); }
          else a=pow(max(1.-abs(vU.x),0.),2.)*smoothstep(-1.,-.8,vU.y)*smoothstep(1.,.1,vU.y);
          a*=vF.a; if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-vA.w)); }`,
    }));
    this.netz.frustumCulled = false;
    this.netz.renderOrder = 80;
  }

  neu(t: Partial<Teilchen> & { x: number; y: number; form: number }, farbe: Color, a = 1): void {
    const stil = this.stil;
    if (stil && ((t.glut ?? 0) >= 0.4 || t.form === Form.Feuer || t.form === Form.Blatt)) {
      farbe = toene(stil, farbe, this.ton, Math.random() < 0.3);
      if (Math.random() < 0.3) { this.stil = null; this.beigabe(stil, t.x, t.y, (t.z ?? 0) + 0.05); this.stil = stil; }
    }
    while (this.liste.length >= this.grenze) this.liste.shift();
    this.liste.push({
      z: 0, vx: 0, vy: 0, vz: 0, alter: 0, dauer: 0.6, g0: 0.2, g1: 0.4, dreh: Math.random() * 6.28, vd: 0,
      zug: 2, schwer: 0, streck: 1, glut: 0, r: farbe.r, g: farbe.g, b: farbe.b, a, ...t,
    });
  }

  /** Ein einzelnes Teilchen, das zum Stil gehört: Blatt, Flocke, Stern … */
  beigabe(s: Stil, x: number, y: number, z = 0.1): void {
    const q = () => Math.random() - 0.5, bei = { x: x + q() * 0.3, y: y + q() * 0.3, z, vx: q() * 1.6, vy: q() * 1.6 }, f = Math.random() < 0.5 ? s.haupt : s.zweite;
    if (s.beigabe === 'blatt') this.neu({ ...bei, form: Form.Blatt, zug: 1.2, schwer: 1.2, g0: 0.17, g1: 0.12, vd: q() * 12, dauer: 0.55 + Math.random() * 0.4, glut: 0.35 }, f, 0.95);
    else if (s.beigabe === 'schnee') this.neu({ ...bei, form: Form.Weich, zug: 1.6, schwer: 0.9, g0: 0.11, g1: 0.05, dauer: 0.6 + Math.random() * 0.4, glut: 0.6 }, f, 0.9);
    else if (s.beigabe === 'stern') this.neu({ ...bei, form: Form.Funke, streck: 1, zug: 2.2, g0: 0.24, g1: 0.02, dauer: 0.4 + Math.random() * 0.35, glut: 1 }, f, 1);
    else if (s.beigabe === 'rauch') this.neu({ ...bei, z: z - 0.4, vy: 0.9, form: Form.Staub, zug: 1.5, g0: 0.22, g1: 0.75, vd: 1.5, dauer: 0.55, glut: 0.15 }, f, 0.22);
    else if (s.beigabe === 'tropfen') this.neu({ ...bei, vy: 1 + Math.random(), form: Form.Funke, streck: 3, zug: 0.4, schwer: 9, g0: 0.11, g1: 0.04, dauer: 0.5, glut: 0.7 }, f, 0.95);
    else this.neu({ ...bei, vy: bei.vy + 0.8, form: Form.Funke, streck: 4, zug: 1.6, schwer: 3, g0: 0.09, g1: 0.02, dauer: 0.45, glut: 1 }, f, 1);
  }

  schritt(dt: number): void {
    let n = 0;
    for (let i = this.liste.length - 1; i >= 0; i--) {
      const t = this.liste[i]!;
      t.alter += dt;
      if (t.alter >= t.dauer) this.liste.splice(i, 1);
    }
    for (const t of this.liste) {
      const br = Math.exp(-t.zug * dt);
      t.vx *= br; t.vy = t.vy * br - t.schwer * dt; t.vz *= br;
      t.x += t.vx * dt; t.y += t.vy * dt; t.z += t.vz * dt;
      t.dreh += t.vd * dt;
      const u = t.alter / t.dauer;
      const gr = t.g0 + (t.g1 - t.g0) * (1 - (1 - u) ** 2.2);
      this.ort.setXYZW(n, t.x, t.y, t.z, gr);
      const aus = t.form === Form.Feuer ? Math.min(1, (1 - u) * 3) : t.form === Form.Staub ? (1 - u) ** 1.3 * Math.min(1, u * 14) : 1 - u * u;
      this.farbe.setXYZW(n, t.r, t.g, t.b, t.a * aus);
      this.art.setXYZW(n, t.form, t.form === Form.Funke ? Math.atan2(t.vy, t.vx) : t.dreh, t.form === Form.Feuer ? u : t.streck, t.glut);
      n++;
    }
    this.geo.instanceCount = n;
    this.ort.needsUpdate = this.farbe.needsUpdate = this.art.needsUpdate = true;
  }

  staub(x: number, y: number, menge: number, wucht: number, richtung = 0): void {
    const hell = new Color(1.0, 0.56, 0.34), dunkel = new Color(0.36, 0.22, 0.34);
    for (let i = 0; i < menge; i++) {
      const s = richtung || (i % 2 ? 1 : -1);
      const v = (0.5 + Math.random()) * wucht;
      this.neu({
        x: x + s * Math.random() * 0.25, y: y + 0.08 + Math.random() * 0.1, z: (Math.random() - 0.35) * 0.9,
        vx: s * v * 3.4, vy: (0.25 + Math.random() * 0.8) * wucht, vz: (Math.random() - 0.4) * 1.4, form: Form.Staub, zug: 4.2,
        dauer: 0.38 + Math.random() * 0.4, g0: 0.16, g1: 0.42 + Math.random() * 0.55 * wucht, vd: (Math.random() - 0.5) * 3,
      }, hell.clone().lerp(dunkel, Math.random()), 0.62);
    }
  }

  ring(p: Vector3, farbe: Color, g: number, dauer = 0.35, flach = 1): void {
    this.neu({ x: p.x, y: p.y, z: p.z, form: Form.Ring, g0: (g * 0.25) / flach, g1: g / flach, streck: flach, dreh: 0, dauer, glut: 0.9 }, farbe, flach > 1 ? 0.55 : 0.8);
  }

  /** Einschlag: Lichtstern, Funken in Flugrichtung und Ringe. `kraft` 0 bis 1. */
  einschlag(x: number, y: number, kraft: number, rx: number, ry: number, farbe: Color, ruhig: boolean): void {
    const weiss = new Color(3.4, 2.9, 2.2);
    const l = Math.hypot(rx, ry) || 1, wi = Math.atan2(ry, rx);
    const g = 0.9 + kraft * 2.6;
    if (!ruhig) this.neu({ x, y, z: 0.5, form: Form.Weich, g0: g * 0.6, g1: g * 0.95, dauer: 0.10, glut: 1 }, farbe, 0.55 - kraft * 0.25);
    // Zackiger Stern aus langen Strahlen
    const strahlen = 6 + Math.round(kraft * 5);
    for (let i = 0; i < strahlen; i++) {
      const a = (i / strahlen) * 6.283 + Math.random() * 0.5, v = 3 + kraft * 5;
      this.neu({ x: x + Math.cos(a) * g * 0.34, y: y + Math.sin(a) * g * 0.34, z: 0.55, vx: Math.cos(a) * v, vy: Math.sin(a) * v, form: Form.Funke, zug: 9, streck: 7, g0: 0.08 + kraft * 0.07, g1: 0.02, dauer: 0.16 + kraft * 0.10, glut: 1 }, i % 2 ? farbe : weiss, 1);
    }
    for (let i = 0; i < 8 + kraft * 26; i++) {
      const a = wi + (Math.random() - 0.5) * 1.5, v = (4 + kraft * 13) * (0.35 + Math.random());
      this.neu({ x, y, z: 0.3, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: (Math.random() - 0.5) * 3, form: Form.Funke, zug: 3.2, schwer: 9, streck: 5, g0: 0.07 + kraft * 0.05, g1: 0.02, dauer: 0.28 + Math.random() * 0.4, glut: 1 }, Math.random() < 0.3 ? weiss : farbe, 1);
    }
    this.neu({ x, y, z: 0.4, form: Form.Ring, g0: 0.3, g1: 1.4 + kraft * 3.4, dreh: 0, dauer: 0.2 + kraft * 0.12, glut: 0.9 }, farbe, 0.8);
    if (kraft > 0.45) for (let i = 0; i < 7; i++) this.neu({ x, y, z: -0.3, vx: (rx / l) * -2 + (Math.random() - 0.5) * 5, vy: (Math.random() - 0.3) * 4, form: Form.Staub, zug: 4, g0: 0.4, g1: 1.5, dauer: 0.5 }, new Color(1, 0.6, 0.42), 0.5);
  }

  /** Feuerball aus einem großen Kern und kleineren Ballen, die nach außen und oben quellen. `g` ist etwa der Radius in Metern. */
  feuer(x: number, y: number, g: number, farbe: Color, dauer = 0.6, ballen = 6): void {
    // Der Kern lodert hinter den Kämpfern, so bleiben sie davor als Umriss zu erkennen
    this.neu({ x, y, z: -0.75, vy: g * 0.7, form: Form.Feuer, zug: 3, g0: g * 1.2, g1: g * 2.8, dauer, vd: 0.4 }, farbe, 1);
    for (let i = 0; i < ballen; i++) {
      const a = (i / ballen) * 6.283 + Math.random() * 0.8, v = g * (2.2 + Math.random() * 2.6);
      this.neu({ x: x + Math.cos(a) * g * 0.3, y: y + Math.sin(a) * g * 0.3, z: -0.55 - Math.random() * 0.3, vx: Math.cos(a) * v, vy: Math.sin(a) * v + g * 1.1, form: Form.Feuer, zug: 4, schwer: -1.6, g0: g * 0.6, g1: g * (1.3 + Math.random() * 0.7), dauer: dauer * (0.65 + Math.random() * 0.5), vd: Math.random() - 0.5 }, farbe, 1);
    }
  }

  /** Glut, die noch eine Weile mit dem Wind davonzieht. */
  glut(x: number, y: number, menge: number, farbe: Color, wucht = 1): void {
    for (let i = 0; i < menge; i++) {
      const a = Math.random() * 6.283, v = (1 + Math.random() * 4) * wucht;
      this.neu({ x, y, z: (Math.random() - 0.3) * 1.4, vx: Math.cos(a) * v + 0.8, vy: Math.sin(a) * v + 1.6, vz: (Math.random() - 0.5) * 1.5, form: Form.Weich, zug: 1.5, schwer: -0.5 - Math.random() * 0.9, g0: 0.13 + Math.random() * 0.1, g1: 0.05, dauer: 0.8 + Math.random() * 1.1, glut: 1 }, farbe, 1);
    }
  }

  /** Lichtstreifen quer durchs Bild, wie in einer Kameralinse. */
  streifen(x: number, y: number, lang: number, farbe: Color, a = 1, dauer = 0.2, dreh = Math.PI / 2): void {
    this.neu({ x, y, z: 0.6, form: Form.Funke, vx: Math.sin(dreh) * 0.001, vy: Math.cos(dreh) * 0.001, zug: 0, streck: lang / 0.42, g0: 0.42, g1: 0.10, dauer, glut: 1 }, farbe, a);
  }

  /** Lichtsäule vom Bildrand herein, wenn jemand hinausfliegt. */
  rauswurf(x: number, y: number, rx: number, ry: number, farbe: Color, ruhig: boolean): void {
    const wi = Math.atan2(ry, rx) - Math.PI / 2;
    const weiss = new Color(5, 4.6, 3.8);
    for (const [breit, f, a, d] of [[0.22, farbe, 0.9, 0.85], [0.085, weiss, ruhig ? 0.4 : 1, 0.6]] as const) {
      this.neu({ x: x + rx * 7, y: y + ry * 7, z: 0.2, form: Form.Saeule, dreh: wi, streck: breit, g0: 15, g1: 19, dauer: d, glut: 1 }, f, a);
    }
    for (let i = 0; i < 3; i++) this.neu({ x: x + rx * i * 1.8, y: y + ry * i * 1.8, z: 0.3, form: Form.Ring, dreh: 0, g0: 1, g1: 7 - i * 1.4, dauer: 0.5 + i * 0.12, glut: 0.9 }, farbe, 0.8);
    for (let i = 0; i < 46; i++) {
      const w = Math.atan2(ry, rx) + (Math.random() - 0.5) * 1.1, v = 6 + Math.random() * 22;
      this.neu({ x, y, z: 0.4, vx: Math.cos(w) * v, vy: Math.sin(w) * v, form: Form.Funke, zug: 2, schwer: 5, streck: 6, g0: 0.17, g1: 0.03, dauer: 0.5 + Math.random() * 0.6, glut: 1 }, i % 3 ? farbe : weiss, 1);
    }
  }

  /** Der Schild zerspringt in glühende Schindeln. */
  scherben(x: number, y: number, farbe: Color): void {
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * 6.283 + Math.random() * 0.3, v = 4 + Math.random() * 7;
      this.neu({ x: x + Math.cos(a) * 0.8, y: y + Math.sin(a) * 0.9, z: 0.3, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 2, vz: (Math.random() - 0.5) * 4, form: Form.Funke, zug: 2.4, schwer: 13, streck: 2.2, g0: 0.20, g1: 0.06, dauer: 0.55 + Math.random() * 0.5, glut: 1 }, farbe, 1);
    }
    this.neu({ x, y, z: 0.4, form: Form.Ring, dreh: 0, g0: 1.2, g1: 6, dauer: 0.42, glut: 0.9 }, farbe, 0.9);
  }

  funken(x: number, y: number, menge: number, farbe: Color, v = 5): void {
    for (let i = 0; i < menge; i++) {
      const a = Math.random() * 6.28, s = v * (0.4 + Math.random());
      this.neu({ x, y, z: 0.2, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: (Math.random() - 0.5) * s * 0.4, form: Form.Funke, zug: 3.5, schwer: 7, streck: 5, g0: 0.09, g1: 0.02, dauer: 0.3 + Math.random() * 0.3, glut: 1 }, farbe, 1);
    }
  }
}

/** Blüten, Blätter und Funkelstaub, die ständig mit dem Wind ziehen. Rechnet ganz auf der Grafikkarte. */
export function treibgut(anzahl: number): Mesh {
  const q = new PlaneGeometry(1, 1);
  const g = new InstancedBufferGeometry();
  g.index = q.index;
  g.setAttribute('position', q.getAttribute('position'));
  g.setAttribute('uv', q.getAttribute('uv'));
  const d = new Float32Array(anzahl * 4);
  for (let i = 0; i < d.length; i++) d[i] = Math.random();
  g.setAttribute('aD', new InstancedBufferAttribute(d, 4));
  g.instanceCount = anzahl;
  const m = new Mesh(g, new ShaderMaterial({
    ...mischung,
    uniforms: { uZeit: gemeinsam.uZeit, uWeg: gemeinsam.uWeg },
    vertexShader: /* glsl */ `attribute vec4 aD; varying vec2 vU; varying vec4 vF; varying float vArt; uniform float uZeit,uWeg;
      void main(){ vU=uv*2.-1.; vArt=step(.42,aD.w); float v=mix(.5,1.3,aD.y);
        vec3 p; p.x=mod(aD.x*38.+uWeg*v,38.)-19.; p.z=mix(-7.,4.6,aD.z);
        p.y=mod(aD.y*61.+aD.x*13.-uZeit*mix(.10,.42,aD.w)*vArt+uZeit*.12*(1.-vArt),14.)-3.5+sin(uZeit*2.3*v+aD.x*40.)*.45;
        p.z+=sin(uZeit*.9+aD.y*30.)*.5;
        float t=uZeit*(1.5+aD.x*3.)+aD.z*50.; float flach=abs(cos(t*.8))*.85+.15; vec2 q=position.xy*vec2(1.,flach); float c=cos(t),s=sin(t); q=mat2(c,s,-s,c)*q;
        float gr=mix(mix(.025,.055,aD.y),mix(.09,.19,aD.x),vArt);
        vec3 bl=aD.x<.35?vec3(1.4,.30,.38):aD.x<.6?vec3(1.6,.70,.16):aD.x<.8?vec3(.35,.45,.12):vec3(1.4,.95,.85);
        vF=mix(vec4(3.2,1.9,.8,.75*(.5+.5*sin(uZeit*2.+aD.x*90.))),vec4(bl*(.45+.6*flach),1.),vArt);
        vF.a*=smoothstep(-19.,-15.,p.x)*smoothstep(19.,15.,p.x);
        vec4 e=viewMatrix*vec4(p,1.); e.xy+=q*gr; gl_Position=projectionMatrix*e; }`,
    fragmentShader: /* glsl */ `varying vec2 vU; varying vec4 vF; varying float vArt;
      void main(){ float a=vArt>.5?smoothstep(0.,.2,(1.-vU.x*vU.x)*.62-abs(vU.y)):pow(max(1.-length(vU),0.),2.); a*=vF.a; if(a<.01) discard; gl_FragColor=vec4(vF.rgb*a,a*step(.5,vArt)); }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 75;
  return m;
}

/** Sturmböe: Regen, gerissenes Laub und geschwungene Windlinien. Außerhalb der Böe unsichtbar und ohne Kosten. */
/** Wie viele Tropfen und Blätter der Sturm zeigt. */
export function regne(g: Group, regen: number): void {
  [regen, 26 + (regen >> 3)].forEach((n, i) => { ((g.children[i] as Mesh).geometry as InstancedBufferGeometry).instanceCount = n; });
}

export function sturm(regen: number): Group {
  const g = new Group();
  const uniforms = { uZeit: gemeinsam.uZeit, uBoe: gemeinsam.uBoe };
  const netz = (geo: BufferGeometry, anzahl: number, vertexShader: string, fragmentShader: string) => {
    const i = new InstancedBufferGeometry(), d = new Float32Array(anzahl * 4);
    i.index = geo.index;
    i.setAttribute('position', geo.getAttribute('position'));
    i.setAttribute('uv', geo.getAttribute('uv'));
    for (let n = 0; n < d.length; n++) d[n] = Math.random();
    i.setAttribute('aD', new InstancedBufferAttribute(d, 4));
    i.instanceCount = anzahl;
    const m = new Mesh(i, new ShaderMaterial({ ...mischung, uniforms, vertexShader, fragmentShader }));
    m.frustumCulled = false;
    m.renderOrder = 76;
    g.add(m);
  };
  const kopf = 'attribute vec4 aD; varying vec2 vU; varying float vA; varying vec3 vC; uniform float uZeit,uBoe;';
  netz(new PlaneGeometry(1, 1), regen, /* glsl */ `${kopf}
    void main(){ vU=uv*2.-1.; float r=sign(uBoe), st=abs(uBoe), v=mix(24.,36.,aD.y); vec2 d=normalize(vec2(r,-.34-.12*aD.w));
      float z=mix(-9.,5.,aD.z); float x=mod(aD.x*52.+uZeit*v,52.)-26.; float y=mod(aD.w*19.-uZeit*v*.38,19.)-6.;
      vec4 e=viewMatrix*vec4(x*r,y,z,1.); float l=mix(.7,1.9,aD.y); e.xy+=d*position.x*l+vec2(-d.y,d.x)*position.y*.032;
      vA=smoothstep(.15+.6*aD.x,.4+.6*aD.x,st)*mix(.28,.70,aD.y); vC=vec3(.85,1.15,1.75); gl_Position=projectionMatrix*e; }`,
    'varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=(1.-vU.y*vU.y)*smoothstep(-1.,.8,vU.x)*smoothstep(1.,.85,vU.x)*vA; gl_FragColor=vec4(vC*a,a*.35); }');
  netz(new PlaneGeometry(1, 1), 26 + (regen >> 3), /* glsl */ `${kopf}
    void main(){ vU=uv*2.-1.; float r=sign(uBoe), st=abs(uBoe), v=mix(10.,17.,aD.y); float w=mod(aD.x*40.+uZeit*v,40.);
      vec3 p=vec3((w-20.)*r, mix(-1.,8.5,aD.w)+sin(w*.5+aD.z*30.)*.8+sin(w*1.3+aD.x*9.)*.25, mix(-5.,3.4,aD.z));
      float t=uZeit*(7.+aD.x*8.)+aD.z*50., f=abs(cos(t*.8))*.8+.2, c=cos(t), s=sin(t); vec2 q=mat2(c,s,-s,c)*(position.xy*vec2(1.25,f));
      vA=smoothstep(.1+.5*aD.y,.3+.5*aD.y,st)*smoothstep(0.,3.,w)*smoothstep(40.,37.,w);
      vC=(aD.x<.4?vec3(.95,.30,.10):aD.x<.7?vec3(1.15,.62,.12):vec3(.30,.42,.12))*(.45+.7*f);
      vec4 e=viewMatrix*vec4(p,1.); e.xy+=q*mix(.16,.34,aD.y); gl_Position=projectionMatrix*e; }`,
    'varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=smoothstep(0.,.15,(1.-vU.x*vU.x)*.62-abs(vU.y))*vA; if(a<.01) discard; float rippe=1.-.35*smoothstep(.08,.0,abs(vU.y)); gl_FragColor=vec4(vC*rippe*a,a); }');
  // Geschwungene Linien, die sich einmal überschlagen: So sieht man die Luft selbst
  netz(new PlaneGeometry(1, 1, 40, 1), 9, /* glsl */ `${kopf}
    vec2 bahn(float s,float l){ float a=smoothstep(.45,.80,s)*6.2832*step(.35,aD.y); float r=.30+.35*aD.x; return vec2(s*l+sin(a)*r,(1.-cos(a))*r+sin(s*5.+aD.z*20.)*.22); }
    void main(){ float r=sign(uBoe), st=abs(uBoe); float takt=uZeit*mix(.55,.9,aD.w)+aD.x*7.; float lauf=fract(takt), nr=floor(takt); float h=fract(sin(nr*12.9+aD.y*78.)*4375.5);
      float s=uv.x, l=mix(4.5,8.,aD.w); vec2 p=bahn(s,l), n=normalize(bahn(s+.01,l)-p); n=vec2(-n.y,n.x);
      vec3 w=vec3((mix(-19.,12.,fract(h*7.3))+lauf*5.)*r+p.x*r, mix(-.6,7.5,h)+p.y, -1.4); w.xy+=vec2(n.x*r,n.y)*position.y*.075*sin(s*3.1416);
      vU=vec2(s,uv.y*2.-1.); float k=lauf*1.7; vA=smoothstep(k-.75,k-.25,s)*smoothstep(k,k-.08,s)*smoothstep(.3,.8,st); vC=vec3(1.05,1.15,1.5);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    'varying vec2 vU; varying float vA; varying vec3 vC; void main(){ float a=(1.-vU.y*vU.y)*vA*.62; gl_FragColor=vec4(vC*a,a*.5); }');
  return g;
}

/** Rauchfahnen über den Schornsteinen. */
export function rauch(orte: Vector3[], proKamin: number): Mesh {
  const q = new PlaneGeometry(1, 1);
  const g = new InstancedBufferGeometry();
  g.index = q.index;
  g.setAttribute('position', q.getAttribute('position'));
  g.setAttribute('uv', q.getAttribute('uv'));
  const o: number[] = [];
  const sortiert = [...orte].sort((a, b) => a.z - b.z);
  for (const p of sortiert) for (let i = 0; i < proKamin; i++) o.push(p.x, p.y, p.z, i / proKamin + ((p.x * 7.3) % 1));
  g.setAttribute('aO', new InstancedBufferAttribute(new Float32Array(o), 4));
  g.instanceCount = o.length / 4;
  const m = new Mesh(g, new ShaderMaterial({
    ...mischung,
    uniforms: { uZeit: gemeinsam.uZeit, uBoe: gemeinsam.uBoe, uPinsel: gemeinsam.uPinsel, uDunstWarm: gemeinsam.uDunstWarm, uDunstKalt: gemeinsam.uDunstKalt },
    vertexShader: /* glsl */ `attribute vec4 aO; varying vec2 vU; varying float vA; varying float vS; varying float vW; uniform float uZeit,uBoe;
      void main(){ float gr=clamp(-aO.z*.045,.42,2.6); float l=fract(aO.w+uZeit*.085); vU=uv*2.-1.; vS=aO.w; 
        vec3 p=aO.xyz; p.y+=l*4.2*gr; p.x+=(l*l*4.6+sin(l*7.+aO.x+uZeit*.4)*.28*l+uBoe*l*5.5)*gr; p.y-=abs(uBoe)*l*2.6*gr; 
        vA=smoothstep(0.,.12,l)*pow(1.-l,1.4); vW=clamp(.5-p.x*.012,0.,1.);
        vec4 e=viewMatrix*vec4(p,1.); e.xy+=position.xy*mix(.35,2.7,pow(l,.75))*gr; gl_Position=projectionMatrix*e; }`,
    fragmentShader: /* glsl */ `varying vec2 vU; varying float vA; varying float vS; varying float vW; uniform sampler2D uPinsel; uniform vec3 uDunstWarm,uDunstKalt;
      void main(){ float n=texture2D(uPinsel,vU*.17+vS*1.7).r; float d=length(vU)+(n-.5)*1.25; float a=smoothstep(.95,.1,d)*vA*.40; if(a<.004) discard;
        float li=smoothstep(.5,-.7,vU.x*.8-vU.y*.55+(n-.5)*1.4); vec3 c=mix(vec3(.12,.09,.22),mix(vec3(.62,.27,.27),uDunstWarm*1.2,vW),li); gl_FragColor=vec4(c*a,a); }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 60;
  return m;
}
