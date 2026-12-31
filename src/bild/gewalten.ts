import { AddEquation, Color, CustomBlending, DoubleSide, Group, Mesh, OneFactor, PlaneGeometry, ShaderMaterial, Vector3 } from 'three';
import { einstellungen } from '../einstellungen';
import { Schlag } from '../regeln/angriffe';
import { Lage, spezialVon, strahlt, type Zustand } from '../regeln/spiel';
import { BLITZ } from '../regeln/werte';
import { Form, type Teilchensystem } from './effekte';
import type { FigurBild } from './figur';
import { EBENE_WEICH, gemeinsam } from './licht';
import { toene } from './spurstil';

export const BLITZLICHT = new Color(2.6, 2.3, 5.2);
const WEISS = new Color(5, 4.8, 5.6), STRAHLGOLD = new Color(4.6, 2.7, 0.9), LICHTWEISS = new Color(5, 4.5, 3.4), GLUT = new Color(4.2, 1.9, 0.7);
/** Höhe der Blitzsäule und Länge des Strahls in Metern. */
const HOCH = 17, WEIT = 44;
/** Grundton von Onnos Leuchtfeuer. */
const STRAHLTON = new Color(2.6, 1.05, 0.18);
type Flaeche = Mesh<PlaneGeometry, ShaderMaterial>;

/** Die ganz großen Lichter: Blitze im Sturm mit Ankündigung und Onnos Leuchtfeuer. */
export class Gewalten {
  readonly gruppe = new Group();
  private readonly warnung: Flaeche;
  private readonly kreis: Flaeche;
  private readonly blitz: Flaeche;
  private readonly strahlen: Flaeche[] = [];
  private blitzAlter = 9;
  private readonly p = new Vector3();

  constructor(private readonly teilchen: Teilchensystem) {
    const saeule = new PlaneGeometry(1, HOCH).translate(0, HOCH / 2, 0);
    // Ankündigung: Zwei Ränder zeigen genau die Breite, dazwischen steigt die Ladung und wird enger und heller
    this.warnung = this.flaeche(saeule, { uT: { value: 0 } }, 77, /* glsl */ `uniform float uT;
      void main(){ float x=abs(u.x*2.-1.), y=u.y*${HOCH.toFixed(1)}; float puls=.6+.4*sin(uZeit*mix(9.,34.,uT*uT));
        float rand=smoothstep(.045,.0,abs(x-.94))*(.55+.45*step(.42,fract(y*.9-uZeit*2.2)));
        float faden=n(vec2(u.x*1.1+uZeit*.05,y*.045-uZeit*(.5+uT))); float lade=smoothstep(.62-.18*uT,.85,faden)*(1.-x*x);
        float kern=exp(-x*x*mix(5.,60.,uT))*uT*uT; float a=(rand*(.9+.5*uT)+lade*(.16+.6*uT)+kern*.6+(1.-x)*.09)*puls*smoothstep(0.,.12,uT);
        a*=smoothstep(1.,.25,u.y); gl_FragColor=vec4(mix(vec3(1.5,1.1,4.2),vec3(3.6,3.3,5.),clamp(kern+rand*.35,0.,1.))*a,1.); }`);
    this.kreis = this.flaeche(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), { uT: { value: 0 } }, 76, /* glsl */ `uniform float uT;
      void main(){ vec2 r=u*2.-1.; float d=length(r), w=atan(r.y,r.x); float puls=.6+.4*sin(uZeit*mix(9.,34.,uT*uT));
        float ring=smoothstep(.07,.0,abs(d-.90))*(.5+.5*step(0.,sin(w*9.+uZeit*3.))); float zu=smoothstep(.06,.0,abs(d-(1.-uT)*.9));
        float a=(ring*1.3+zu*1.2+smoothstep(.9,.0,d)*(.12+.4*uT))*puls*smoothstep(0.,.12,uT)*step(d,1.);
        gl_FragColor=vec4(vec3(2.6,2.1,5.)*a,1.); }`);
    this.blitz = this.flaeche(new PlaneGeometry(7, HOCH).translate(0, HOCH / 2, 0), { uAlter: { value: 0 }, uArt: { value: 0 }, uRuhig: { value: 0 } }, 82, /* glsl */ `uniform float uAlter,uArt,uRuhig;
      float weg(float y,float s){ return (n(vec2(s,y*.021))-.5)*3.0+(n(vec2(s+.37,y*.083))-.5)*1.15+(n(vec2(s+.71,y*.31))-.5)*.34; }
      void main(){ float x=(u.x-.5)*7., y=u.y*${HOCH.toFixed(1)}; float zuck=floor(uAlter*22.)*.137+uArt; float fuss=smoothstep(0.,2.6,y);
        float d=abs(x-weg(y,zuck)*fuss); float a=smoothstep(.13,.02,d)*1.6+(exp(-d*7.)*.75+exp(-d*1.7)*.22)*mix(.35,1.,smoothstep(0.,3.,y));
        for(int i=0;i<3;i++){ float f=float(i), ab=3.6+f*3.7+uArt*2., t=ab-y; if(t>0.&&t<3.4){ float r=(i==1?-1.:1.)*(.55+.25*f);
          float q=abs(x-(weg(ab,zuck)*smoothstep(0.,2.6,ab)+r*t+(n(vec2(zuck+f*.21,y*.12))-.5)*.9*min(t,1.))); a+=(smoothstep(.06,.0,q)+exp(-q*12.)*.35)*(1.-t/3.4); } }
        float hell=exp(-uAlter*7.)*(.72+.28*step(.5,fract(uAlter*17.)))*mix(1.,.45,uRuhig); a*=hell*smoothstep(3.5,2.2,abs(x));
        gl_FragColor=vec4(mix(vec3(1.5,1.25,4.2),vec3(5.5,5.3,6.),smoothstep(.4,1.3,a))*a,1.); }`);
  }

  /** Eine leuchtende Fläche. `n` im Schader ist Rauschen aus der Pinselstruktur. */
  private flaeche(geo: PlaneGeometry, uniforms: Record<string, { value: number | Color }>, ordnung: number, fragment: string): Flaeche {
    const m = new Mesh(geo, new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor,
      uniforms: { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, ...uniforms },
      vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 u; uniform float uZeit; uniform sampler2D uPinsel; float n(vec2 p){ return texture2D(uPinsel,p).r; }\n${fragment}`,
    }));
    m.layers.set(EBENE_WEICH);
    m.frustumCulled = m.visible = false;
    m.renderOrder = ordnung;
    this.gruppe.add(m);
    return m;
  }

  /** Ein Strahl je Kämpfer. Er liegt hinter den Kämpfern, damit man sie als Umriss darin erkennt. */
  private neuerStrahl(): Flaeche {
    return this.flaeche(new PlaneGeometry(WEIT, 5.2).translate(WEIT / 2, 0, 0), { uAuf: { value: 0 }, uVon: { value: 0 }, uRuhig: { value: 0 }, uTon: { value: STRAHLTON.clone() } }, 74, /* glsl */ `uniform float uAuf,uVon,uRuhig; uniform vec3 uTon;
      void main(){ float x=u.x*${WEIT.toFixed(1)}, y=(u.y-.5)*5.2; float k=1.-exp(-x*1.25); float mitte=mix(uVon,0.,smoothstep(0.,2.6,x)); float halb=mix(.12,1.06,k)*uAuf;
        float zitter=(n(vec2(x*.05-uZeit*2.6,.3))-.5)*.16; float d=abs(y-mitte+zitter*k)/max(halb,.01);
        float zug=n(vec2(x*.022-uZeit*2.1,y*.16+.5)), fein=n(vec2(x*.05-uZeit*4.2,y*.42));
        float koerper=smoothstep(1.04,.78,d)*(.55+.75*zug), kern=smoothstep(.62,.05,d)*(.55+.55*fein), rand=smoothstep(.13,.0,abs(d-.93))*(.5+fein), schein=exp(-max(d-1.,0.)*2.6)*.20*step(1.,d);
        float a=uAuf*smoothstep(0.,.25,x); vec3 c=uTon*koerper*.60+(uTon*.35+vec3(1.49,1.53,1.04))*kern*.50+(uTon+vec3(.8,.95,.42))*rand*.8+uTon*.87*schein;
        gl_FragColor=vec4(c*a*mix(1.,.5,uRuhig)*smoothstep(${WEIT.toFixed(1)},${(WEIT - 8).toFixed(1)},x),1.); }`);
  }

  /** Der Blitz schlägt bei `x` (Meter) ein. */
  schlageEin(x: number, y = 0): void {
    const t = this.teilchen, r = einstellungen.ruhig;
    this.blitzAlter = 0;
    this.blitz.position.set(x, y, 0.25);
    this.blitz.material.uniforms.uArt!.value = Math.random();
    t.neu({ x, y: y + 0.05, z: 0.4, form: Form.Ring, dreh: 0, streck: 5, g0: 0.3, g1: 1.7, dauer: 0.42, glut: 0.9 }, BLITZLICHT, 0.9);
    t.neu({ x, y: y + 0.5, z: 0.4, form: Form.Ring, dreh: 0, g0: 0.5, g1: 5.4, dauer: 0.30, glut: 0.9 }, BLITZLICHT, 0.35);
    t.funken(x, y + 0.15, 20, BLITZLICHT, 11);
    t.feuer(x, y + 0.3, 0.6, GLUT, 0.6, 6);
    t.glut(x, y + 0.3, 20, GLUT, 1.4);
    t.staub(x, y, 18, 1.7);
    // Kleine Funkenläufer über den nassen Boden
    for (let i = 0; i < 10; i++) t.neu({ x, y: y + 0.06, z: (Math.random() - 0.3) * 1.2, vx: (i % 2 ? 1 : -1) * (5 + Math.random() * 13), vy: Math.random() * 0.6, form: Form.Funke, zug: 3.4, streck: 11, g0: 0.10, g1: 0.02, dauer: 0.35 + Math.random() * 0.25, glut: 1 }, i % 3 ? BLITZLICHT : WEISS, 1);
    if (!r) t.streifen(x, y + 0.15, 13, BLITZLICHT, 0.35, 0.16);
  }

  /** Gibt zurück, wie dunkel es gerade mindestens sein soll, damit das große Licht wirkt. */
  schritt(dt: number, z: Zustand, a: number, figuren: readonly FigurBild[]): number {
    this.gewitter(dt, z, a);
    for (const s of this.strahlen) if (s) s.visible = false;
    let dunkel = 0;
    z.kaempfer.forEach((k, i) => {
      const f = figuren[i];
      if (!f || k.lage !== Lage.Angriff || k.angriff !== Schlag.Super || !f.gruppe.visible) return;
      const s = spezialVon(k, f.werte), zz = k.zeit - 1 + a;
      if (!s) return;
      if (zz < s.anlauf + 4 && !s.reitet) dunkel = Math.max(dunkel, (einstellungen.ruhig ? 0.2 : 0.62) * Math.min(1, Math.max(0, zz) / 7));
      // Beepbobs Plasmastrahl zeichnet `plasma.ts`, hier wird es dabei nur dunkler
      if (s.strahl) { if (strahlt(k, f.werte)) dunkel = Math.max(dunkel, einstellungen.ruhig ? 0.12 : 0.42); }
      else if (s.folge) { this.teilchen.stil = f.superstil; dunkel = Math.max(dunkel, this.leuchtfeuer(dt, i, k.x / 1000, k.y / 1000, k.blick, k.boden >= 0, zz, s.anlauf, s.aktiv, f)); this.teilchen.stil = null; }
    });
    return dunkel;
  }

  /** Ankündigung allein aus dem Spielstand: So stimmt sie auch nach einer Online-Berichtigung. */
  private gewitter(dt: number, z: Zustand, a: number): void {
    const warnt = z.windLage === 2 && z.blitzRest > 0 && z.blitzRest <= BLITZ.warnung;
    this.warnung.visible = this.kreis.visible = warnt;
    if (warnt) {
      const u = 1 - (z.blitzRest - a) / BLITZ.warnung, x = z.blitzX / 1000, breit = (BLITZ.halb / 1000) * 2;
      this.warnung.position.set(x, 0, -0.35);
      this.warnung.scale.set(breit, 1, 1);
      this.kreis.position.set(x, 0.035, 0.1);
      this.kreis.scale.set(breit, 1, 1.3);
      this.warnung.material.uniforms.uT!.value = this.kreis.material.uniforms.uT!.value = u;
      if (dt > 0 && Math.random() < 0.25 + u * 0.6) {
        const w = (Math.random() - 0.5) * breit;
        this.teilchen.neu({ x: x + w, y: 0.05, z: 0.3, vx: -w * 1.5, vy: 4 + Math.random() * 7 * u, form: Form.Funke, zug: 0.6, streck: 8, g0: 0.08, g1: 0.02, dauer: 0.4, glut: 1 }, BLITZLICHT, 0.9);
      }
    }
    this.blitzAlter += dt;
    this.blitz.visible = this.blitzAlter < 0.6;
    this.blitz.material.uniforms.uAlter!.value = this.blitzAlter;
    this.blitz.material.uniforms.uRuhig!.value = einstellungen.ruhig ? 1 : 0;
  }

  /** Onnos Superangriff: Licht sammeln, strahlen, verlöschen. `zz` ist das Einzelbild im Angriff. */
  private leuchtfeuer(dt: number, i: number, x: number, y: number, blick: number, steht: boolean, zz: number, anlauf: number, aktiv: number, f: FigurBild): number {
    const t = this.teilchen, ruhig = einstellungen.ruhig, p = f.ort('kette6', 0.22, this.p);
    const schein = (vor: number, g: number, farbe: Color, staerke: number) => t.neu({ x: p.x + blick * vor, y: p.y, z: p.z + 0.35, form: Form.Weich, g0: g, g1: g, dauer: 0.035, glut: 1 }, farbe, staerke);
    if (zz < anlauf) {
      // Licht strömt von allen Seiten in die Laterne
      const u = Math.max(0, zz / anlauf);
      if (dt <= 0) return 0;
      for (let j = 0; j < 2 + u * 3; j++) {
        const w = Math.random() * 6.283, weit = 1.4 + Math.random() * 2.2, v = 5 + u * 6;
        t.neu({ x: p.x + Math.cos(w) * weit, y: p.y + Math.sin(w) * weit, z: p.z + 0.2, vx: -Math.cos(w) * v, vy: -Math.sin(w) * v, form: Form.Funke, zug: 0, streck: 9, g0: 0.09, g1: 0.03, dauer: weit / v, glut: 1 }, j % 2 ? STRAHLGOLD : LICHTWEISS, 0.9);
      }
      schein(0, 0.8 + u * 2.4, STRAHLGOLD, (0.3 + 0.5 * u) * (ruhig ? 0.5 : 1));
      schein(0, 0.4 + u, LICHTWEISS, 0.8 * u);
      return 0;
    }
    const vorbei = zz - anlauf - aktiv;
    if (vorbei > 7) return 0;
    const auf = Math.min(1, (zz - anlauf) / 3) * (vorbei > 0 ? 1 - vorbei / 7 : 1) * (1 + 0.05 * Math.sin(zz * 2.3));
    const m = (this.strahlen[i] ??= this.neuerStrahl()), my = y + 1.55, u = m.material.uniforms;
    m.visible = true;
    m.position.set(p.x, my, -0.75);
    m.scale.set(blick, 1, 1);
    toene(f.superstil, STRAHLTON, u.uTon!.value as Color);
    u.uAuf!.value = auf;
    u.uVon!.value = p.y - my;
    u.uRuhig!.value = ruhig ? 1 : 0;
    if (dt > 0) {
      schein(0.15, 3.1 * auf, STRAHLGOLD, ruhig ? 0.3 : 0.6);
      schein(0.1, 1.3 * auf, LICHTWEISS, 0.8);
      for (let j = 0; j < 4; j++) t.neu({ x: p.x + blick * Math.random() * 13, y: my + (Math.random() - 0.5) * 2, z: 0.3, vx: blick * (16 + Math.random() * 16), vy: (Math.random() - 0.5) * 2, form: Form.Funke, zug: 0.8, streck: 12, g0: 0.10, g1: 0.02, dauer: 0.3, glut: 1 }, j % 2 ? STRAHLGOLD : LICHTWEISS, 0.9);
      if (steht && Math.random() < 0.6) t.staub(x + blick * (1.5 + Math.random() * 7), y, 1, 0.9, blick);
    }
    return ruhig ? 0.15 : 0.5;
  }
}
