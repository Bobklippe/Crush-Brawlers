/**
 * Beepbobs Arena: Flugdeck eines Trägerschiffs im Erdorbit, noch als grobe Fassung aus einfachen Formen.
 * Was begehbar ist und was trifft, sagen allein die Regeln (`src/regeln/traeger.ts`).
 * Hier: Deck, Turm, Hangars, Aufzüge, der Jäger, die wandernden Sonnenstrahlen und Schatten.
 */
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, type BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector4,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TRAEGER } from '../regeln/arena';
import type { Zustand } from '../regeln/spiel';
import { ABLAUF, JAEGER, jaeger, LIFT, neigung, parkt, sonnenstand, stelleSchiff, Teil, teilVon } from '../regeln/traeger';
import { Form, type Teilchensystem } from './effekte';
import { EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';

type Ton = readonly [number, number, number];
const STAHL: Ton = [0.046, 0.054, 0.072], DUNKEL: Ton = [0.017, 0.020, 0.029], HELL: Ton = [0.115, 0.130, 0.160], GELB: Ton = [0.40, 0.225, 0.018], WEISS: Ton = [0.30, 0.31, 0.33], ROT: Ton = [0.34, 0.035, 0.022];
const TUERKIS: Ton = [0.05, 0.75, 0.80], WARM: Ton = [0.95, 0.62, 0.27], SCHWARZ: Ton = [0.012, 0.013, 0.018];
const DUESE = new Color(0.5, 2.2, 3.4), QUALM = new Color(0.45, 0.48, 0.55), GLUT = new Color(3.2, 1.3, 0.3);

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
  private readonly jaeger = new Group();
  private readonly flammen: Mesh[] = [];
  private readonly bahn: Mesh;
  private readonly strahlen;
  private rauch = 0;

  constructor(guete: number, private readonly teilchen: Teilchensystem) {
    const G = this.gruppe, deck = new Bau();
    // Drei Deckteile mit Rumpf darunter
    for (const p of TRAEGER.plattformen.slice(0, 3)) {
      const a = p.links / 1000, b = p.rechts / 1000;
      deck.kiste(a, b, -0.45, 0, -7.5, 1.9, STAHL).kiste(a, b, -0.75, -0.45, -7.5, 1.7, HELL, 0.5).kiste(a + 0.25, b - 0.25, -4.6, -0.75, -7.5, 1.25, DUNKEL);
      // Warnkante, Lichtleiste, Bullaugen, Rippen am Rumpf
      deck.kiste(a, b, -0.02, 0.012, 1.62, 1.86, GELB);
      deck.kiste(a + 0.3, b - 0.3, -1.05, -0.97, 1.25, 1.29, TUERKIS, 1);
      for (let x = a + 0.7; x < b - 0.5; x += 0.95) deck.kiste(x, x + 0.16, -4.6, -0.75, 1.2, 1.42, STAHL);
      for (let x = a + 1; x < b - 0.7; x += 0.95) for (const y of [-1.9, -2.8]) {
        const an = Math.round(x * 7 + y * 3) % 3 !== 0;
        deck.kiste(x + 0.12, x + 0.5, y, y + 0.22, 1.25, 1.27, an ? WARM : SCHWARZ, an ? 1 : 0);
      }
      // Plattenfugen und Landestreifen
      for (let x = Math.ceil(a) + 0.5; x < b; x += 1.5) deck.kiste(x, x + 0.025, 0, 0.006, -7.5, 1.6, SCHWARZ);
      for (const z of [-0.9, -3.4]) deck.kiste(a, b, 0, 0.005, z, z + 0.03, SCHWARZ);
      for (let x = a + 0.35; x < b - 0.6; x += 1.2) deck.kiste(x, x + 0.65, 0, 0.01, -2.35, -2.2, WEISS);
      for (const x of [a, b - 0.3]) for (let z = -7; z < 1.4; z += 0.7) deck.kiste(x, x + 0.3, 0, 0.012, z, z + 0.35, GELB);
    }
    // Landekreise an beiden Enden, Leuchtfeuer an den Schächten
    for (const s of [-1, 1]) {
      for (let i = 0; i < 20; i++) {
        const w = i / 20 * 6.283;
        deck.form(new BoxGeometry(0.30, 0.02, 0.12).rotateY(-w + Math.PI / 2).translate(s * 9 + Math.cos(w) * 1.5, 0.005, -0.8 + Math.sin(w) * 1.5), GELB);
      }
      for (const x of [3.42, 6.38]) deck.kiste(s * x - 0.07, s * x + 0.07, 0, 0.28, -4.6, -4.46, ROT, 1);
    }
    G.add(deck.netz(guete, false));

    // Dächer der Hangars und die Brücke: darunter steht man, darauf auch
    const dach = new Bau();
    for (const p of TRAEGER.plattformen.slice(3)) {
      const a = p.links / 1000, b = p.rechts / 1000, y = p.oben / 1000;
      dach.kiste(a, b, y - 0.22, y, -3.4, 0.9, STAHL).kiste(a, b, y - 0.07, y - 0.01, 0.9, 0.94, GELB);
      dach.kiste(a + 0.1, b - 0.1, y - 0.30, y - 0.22, -3.2, 0.7, HELL, 0.5).kiste(a + 0.2, b - 0.2, y - 0.33, y - 0.30, 0.35, 0.45, TUERKIS, 1);
    }
    G.add(dach.netz(guete, false));

    // Hintergrund: Turm in der Mitte, daneben offene und geschlossene Hangars, abgestellte Jäger
    const h = new Bau();
    const turm = new Bau();
    turm.kiste(-1.6, 1.6, 0, 5.2, -7.4, -4.6, STAHL).kiste(-1.9, 1.9, 5.2, 6.7, -7.6, -4.2, HELL, 0.5).kiste(-1.78, 1.78, 5.65, 6.25, -4.2, -4.14, [0.10, 0.75, 0.95], 1).kiste(-1.3, 1.3, 6.7, 7.3, -7, -5, STAHL);
    for (let x = -1.5; x < 1.6; x += 0.5) turm.kiste(x - 0.03, x + 0.03, 5.6, 6.3, -4.16, -4.08, DUNKEL);
    turm.kiste(-0.08, 0.08, 7.3, 10.4, -6.1, -5.94, HELL, 0.5).kiste(-0.9, 0.9, 8.6, 8.7, -6.1, -5.9, HELL, 0.5).kiste(-0.5, 0.5, 9.4, 9.48, -6.1, -5.9, HELL, 0.5).kiste(-0.09, 0.09, 10.4, 10.6, -6.1, -5.9, ROT, 1);
    for (const y of [1.2, 2.4, 3.6]) for (let i = -2; i <= 2; i++) {
      const aus = (i + y * 5) % 3 < 1;
      turm.kiste(i * 0.6 - 0.13, i * 0.6 + 0.13, y, y + 0.13, -4.6, -4.57, aus ? SCHWARZ : WARM, aus ? 0 : 1);
    }
    // Rippen, Anbauten und Radarschüsseln machen ihn weniger zum Hochhaus
    for (const s of [-1, 1]) turm.kiste(s * 1.75 - 0.22, s * 1.75 + 0.22, 0, 3.4, -7, -4.9, HELL, 0.5).kiste(s * 2.3 - 0.5, s * 2.3 + 0.5, 0, 1.5, -7, -4.8, STAHL).kiste(s * 1.1 - 0.05, s * 1.1 + 0.05, 0, 5.2, -4.62, -4.5, HELL, 0.5).kiste(s * 1.95 - 0.03, s * 1.95 + 0.03, 6.7, 8.4, -6, -5.94, HELL, 0.5).form(new CylinderGeometry(0.42, 0.08, 0.22, 12).rotateX(1.1).rotateY(s * 0.5).translate(s * 1.1, 7.6, -5), HELL, 0.5);
    const turmnetz = turm.netz(guete);
    turmnetz.position.set(0, -0.3, -5.5);
    G.add(turmnetz);
    h.kiste(-3.6, 3.6, -4.6, 0, -14, -7.5, DUNKEL).kiste(-3.6, 3.6, -0.2, -0.01, -14, -7.5, STAHL);
    for (const s of [-1, 1]) for (const [x, offen] of [[7.6, s < 0]] as const) {
      const a = s * x - 2.35, b = s * x + 2.35;
      h.kiste(a, b, 2.5, 3.0, -11.5, -7.3, STAHL).kiste(a, a + 0.35, 0, 2.5, -11.5, -7.3, STAHL).kiste(b - 0.35, b, 0, 2.5, -11.5, -7.3, STAHL).kiste(a, b, 2.38, 2.5, -7.3, -7.22, GELB);
      if (offen) {
        h.kiste(a, b, 0, 2.5, -11.6, -11.4, DUNKEL);
        for (let i = 0; i < 4; i++) h.kiste(a + 0.6 + i, a + 1.2 + i, 2.34, 2.4, -10.8, -7.9, WARM, 1);
        for (let i = 0; i < 3; i++) h.kiste(a + 0.7 + i * 1.25, a + 1.4 + i * 1.25, 0, 0.6 + (i % 2) * 0.5, -10.9, -10.2, i % 2 ? HELL : GELB);
      } else {
        for (let i = 0; i < 6; i++) h.kiste(a + 0.35, b - 0.35, i * 0.41, i * 0.41 + 0.37, -7.7 + (i % 2) * 0.05, -7.6 + (i % 2) * 0.05, HELL, 0.5);
        h.kiste(s * x - 0.5, s * x + 0.5, 1.4, 1.5, -7.6, -7.5, ROT, 1);
      }
      h.kiste(s > 0 ? 6.3 : -17, s > 0 ? 17 : -6.3, -4, -0.02, -11.6, -7.4, DUNKEL);
    }
    // Der Bug des Schiffes ragt weit hinaus, darauf Lichter und Geschütztürme
    h.form(new CylinderGeometry(1.6, 4.2, 26, 6).rotateZ(-Math.PI / 2).translate(26, -4.2, -15), DUNKEL).form(new CylinderGeometry(4.4, 3.2, 24, 6).rotateZ(-Math.PI / 2).translate(-25, -4.4, -15), DUNKEL);
    for (let i = 0; i < 9; i++) h.kiste(14 + i * 2.4, 14.7 + i * 2.4, -2.4 + i * 0.05, -2.2 + i * 0.05, -11.9 - i * 0.24, -11.7 - i * 0.24, WARM, 1).kiste(-16 - i * 2.2, -15.4 - i * 2.2, -2.2, -2, -11.2, -11, WARM, 1);
    for (const x of [-20, -27, 21]) h.kiste(x - 1.4, x + 1.4, -1.6, 0.8, -17, -13, STAHL).form(new CylinderGeometry(0.16, 0.16, 4, 8).rotateZ(1.2).translate(x + 2, 0.9, -14.4), HELL, 0.5);
    G.add(h.netz(guete));
    for (const [x, z] of [[-7.6, -9.2], [12.6, -9.6], [-12.8, -9.8], [15.4, -9.4]] as const) {
      const j = this.baueJaeger(guete, false);
      j.position.set(x, 0, z);
      j.rotation.y = x > 0 ? 0.7 : 2.4;
      j.scale.setScalar(0.72);
      G.add(j);
    }

    // Aufzüge mit Schienen in den Schächten
    for (const s of [-1, 1]) {
      const l = new Bau(), b = LIFT.halb / 1000, g = new Group();
      l.kiste(-b, b, -0.22, 0, -4.4, 1.7, STAHL).kiste(-b, b, -0.2, -0.02, 1.7, 1.76, GELB).kiste(-b + 0.1, b - 0.1, -0.42, -0.22, -4.2, 1.4, HELL, 0.5);
      for (let i = -2; i < 3; i++) l.kiste(i * 0.5 - 0.1, i * 0.5 + 0.12, 0, 0.012, 1.0, 1.6, GELB);
      l.kiste(-0.9, 0.9, 0, 0.01, -1.6, -1.5, WEISS).kiste(-0.9, 0.9, 0, 0.01, -0.4, -0.3, WEISS).kiste(-b, b, -0.38, -0.34, 1.4, 1.44, TUERKIS, 1);
      g.add(l.netz(guete));
      g.position.x = s * LIFT.x / 1000;
      const schiene = new Bau();
      for (const d of [-1, 1]) schiene.kiste(d * 1.12 - 0.09, d * 1.12 + 0.09, -5, 3.1, -4.75, -4.55, HELL, 0.5);
      schiene.kiste(-1.3, 1.3, 3.1, 3.3, -4.8, -4.5, STAHL).kiste(-1.3, 1.3, -5, -0.3, -7.4, -7.2, SCHWARZ);
      for (let i = 0; i < 5; i++) schiene.kiste(-1.2, 1.2, -4.6 + i, -4.54 + i, -7.2, -7.16, ROT, 1);
      const n = schiene.netz(guete);
      n.position.x = g.position.x;
      G.add(g, n);
      this.lifte.push(g);
    }

    this.jaeger.add(this.baueJaeger(guete, true));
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
    this.strahlen = { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, uStand: { value: 0 }, uAn: { value: 0 }, uDach: { value: Array.from({ length: 8 }, () => new Vector4()) } };
    const licht = (flach: boolean) => new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.strahlen,
      vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vW; uniform float uZeit,uStand,uAn; uniform sampler2D uPinsel; uniform vec4 uDach[8];
        void main(){ float frei=1., kante=0.; vec2 p=vW.xy;
          for(int i=0;i<8;i++){ vec4 d=uDach[i]; if(d.w<.5||d.z<=p.y+.03) continue; float x=p.x+uStand*(d.z-p.y), innen=min(x-d.x,d.y-x); frei*=smoothstep(.10,-.10,innen); kante=max(kante,smoothstep(.12,.0,abs(innen))); }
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
  }

  /** Raumjäger, Nase nach links. Eigener Entwurf: gedrungener Keil mit Doppelrumpf und nach vorn gezogenen Flügeln. */
  private baueJaeger(guete: number, mitFeuer: boolean): Group {
    const b = new Bau(), g = new Group();
    b.form(new CylinderGeometry(0.16, 0.52, 1.9, 6).rotateZ(Math.PI / 2).scale(1, 0.72, 1).translate(-0.75, 0.72, 0), HELL, 0.5);
    b.kiste(0.15, 1.45, 0.40, 1.10, -0.55, 0.55, HELL, 0.5).kiste(0.3, 1.3, 1.1, 1.26, -0.35, 0.35, STAHL).kiste(-0.55, 0.25, 0.95, 1.22, -0.26, 0.26, [0.03, 0.30, 0.38], 1);
    for (const s of [-1, 1]) {
      b.form(new BoxGeometry(1.0, 0.09, 1.5).rotateY(s * 0.45).translate(0.55, 0.66, s * 1.1), STAHL).form(new BoxGeometry(0.95, 0.10, 0.14).rotateY(s * 0.45).translate(0.40, 0.67, s * 1.45), ROT);
      b.form(new CylinderGeometry(0.30, 0.24, 1.5, 10).rotateZ(Math.PI / 2).translate(1.0, 0.62, s * 0.78), DUNKEL, 0.5).form(new CylinderGeometry(0.21, 0.21, 0.06, 10).rotateZ(Math.PI / 2).translate(1.77, 0.62, s * 0.78), TUERKIS, 1);
      b.form(new BoxGeometry(0.7, 0.62, 0.07).rotateZ(-0.35).translate(1.25, 1.36, s * 0.62), ROT);
      b.kiste(-0.7, 0.3, 0.52, 0.60, s * 1.72 - 0.04, s * 1.72 + 0.04, STAHL, 0.5);
    }
    for (const [x, z] of [[-0.8, 0], [0.9, -0.5], [0.9, 0.5]] as const) b.kiste(x - 0.05, x + 0.05, 0, 0.5, z - 0.05, z + 0.05, STAHL).kiste(x - 0.14, x + 0.14, 0, 0.07, z - 0.12, z + 0.12, DUNKEL);
    g.add(b.netz(guete));
    if (mitFeuer) for (const s of [-1, 1]) {
      const f = new Mesh(new CylinderGeometry(0, 0.20, 1, 10, 1, true).translate(0, 0.5, 0).rotateZ(-Math.PI / 2), new ShaderMaterial({
        transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uZeit: gemeinsam.uZeit },
        vertexShader: 'varying float vL; void main(){ vL=position.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: 'varying float vL; uniform float uZeit; void main(){ gl_FragColor=vec4(mix(vec3(1.6,2.6,3.2),vec3(.1,.7,1.6),vL)*(1.-vL)*(.8+.2*sin(uZeit*70.)),1.); }',
      }));
      f.position.set(1.8, 0.62, s * 0.78);
      f.layers.set(EBENE_WEICH);
      f.renderOrder = 72;
      g.add(f);
      this.flammen.push(f);
    }
    return g;
  }

  /** `a` ist der Anteil bis zum nächsten Rechenschritt. */
  schritt(dt: number, z: Zustand, a: number): void {
    const t = teilVon(z), davor = { ...z, ablaufRest: z.ablaufRest + 1 }, p = stelleSchiff(TRAEGER, z).plattformen, warnt = t === Teil.SonneWarnt ? 1 - z.ablaufRest / 200 : 0;
    const weich = (von: number, zu: number, k: number) => von + (zu - von) * (1 - Math.exp(-dt * k));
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
      for (const m of this.flammen) { m.visible = schub > 0; m.scale.set(Math.max(0.01, schub * (0.9 + 0.1 * Math.random())), 1, 1); }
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
    p.slice(3, 8).forEach((q, i) => l.uDach.value[i]!.set(q.links / 1000, q.rechts / 1000, q.oben / 1000, q.oben > 100 ? 1 : 0));
    // Das geparkte Schiff wirft mit Rücken und Bauch Schatten
    const da = parkt(z), m = s * JAEGER.platz / 1000, halb = JAEGER.halb / 1000;
    [1.85, 1.1, 0.55].forEach((y, i) => l.uDach.value[5 + i]!.set(m - halb, m + halb, y, da ? 1 : 0));
    z.kaempfer.forEach((k) => {
      if (k.hitze > 12 && Math.random() < dt * k.hitze * 0.6) {
        const brennt = k.hitze > 29;
        this.teilchen.neu({ x: k.x / 1000 + (Math.random() - 0.5) * 0.6, y: k.y / 1000 + 0.3 + Math.random() * 1.4, z: 0.2, vy: 1.4 + Math.random(), form: brennt ? Form.Funke : Form.Weich, zug: 1, g0: brennt ? 0.09 : 0.14, g1: 0.02, dauer: 0.6, glut: 1 }, brennt ? GLUT : QUALM, 0.8);
      }
    });
  }
}
