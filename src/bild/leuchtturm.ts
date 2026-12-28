/**
 * Vorabfassung von Onnos Arena: Klippen, Leuchtturm mit Drehscheibe, Aufzüge, Meer und Flutwelle aus einfachen Formen.
 * Wo etwas steht, sagen allein die Regeln (`src/regeln/leuchtturm.ts`). Für die fertige Arena kommen die Formen aus Blender.
 */
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, BoxGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LEUCHTTURM } from '../regeln/arena';
import { AUFZUG, FLUT, SCHEIBE, stelle, wasserstand, wellenfront } from '../regeln/leuchtturm';
import type { Zustand } from '../regeln/spiel';
import { EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';

const TIEF = SCHEIBE.tiefe / 1000, OBEN = SCHEIBE.oben / 1000, AUSSEN = Math.hypot(SCHEIBE.halb, SCHEIBE.tiefe) / 1000;
const ROT = new Color(0.52, 0.045, 0.035), WEISS = new Color(0.62, 0.56, 0.48), HOLZ = new Color(0.30, 0.145, 0.07), EISEN = new Color(0.07, 0.085, 0.13), FELS = new Color(0.115, 0.115, 0.175), MOOS = new Color(0.13, 0.21, 0.085);

/** Farbe und die beiden Malwerte (Schattentiefe, Glanz) für `gemaelde`. */
function male(g: BufferGeometry, farbe: Color | ((p: Vector3, n: Vector3) => Color)): BufferGeometry {
  const o = g.index ? g.toNonIndexed() : g, n = o.getAttribute('position').count, c = new Float32Array(n * 3), uv = new Float32Array(n * 2).fill(1), p = new Vector3(), q = new Vector3();
  for (let i = 0; i < n; i++) {
    const f = farbe instanceof Color ? farbe : farbe(p.fromBufferAttribute(o.getAttribute('position'), i), q.fromBufferAttribute(o.getAttribute('normal'), i));
    c.set([f.r, f.g, f.b], i * 3);
  }
  o.setAttribute('color', new BufferAttribute(c, 3));
  o.setAttribute('uv', new BufferAttribute(uv, 2));
  return o;
}
const kasten = (b: number, h: number, t: number, x: number, y: number, z: number, f: Color) => male(new BoxGeometry(b, h, t).translate(x, y, z), f);
const rund = (r0: number, r1: number, h: number, x: number, y: number, z: number, f: Color, n = 20) => male(new CylinderGeometry(r0, r1, h, n).translate(x, y, z), f);
const zufall = (a: number, b: number, c: number) => { const s = Math.sin(a * 12.99 + b * 78.2 + c * 37.7) * 43758.5; return s - Math.floor(s) - 0.5; };

/** Zerklüfteter Fels mit ebener Oberseite, genau so breit wie die Fläche in den Regeln. */
function klippe(links: number, rechts: number, oben: number, vorn: number, hinten: number): BufferGeometry {
  const b = rechts - links, tief = oben + 11, t = vorn - hinten;
  const g = new BoxGeometry(b, tief, t, Math.round(b * 1.1), 9, Math.round(t)).toNonIndexed(), p = g.getAttribute('position'), v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const unter = tief / 2 - v.y, x = v.x + (links + rechts) / 2, y = v.y + oben - tief / 2, z = v.z + (vorn + hinten) / 2, k = [Math.round(x * 9), Math.round(y * 9), Math.round(z * 9)] as const;
    // Oben bleibt die Kante sauber, damit man sieht, wo man sich festhalten kann
    const wild = Math.min(1, unter / 2.2);
    p.setXYZ(i, x + zufall(...k) * 0.9 * wild - Math.sign(v.x) * wild * 0.35, y + (unter > 0.1 ? zufall(k[1], k[2], k[0]) * 0.5 * wild : 0), z + zufall(k[2], k[0], k[1]) * 1.1 * wild);
  }
  g.computeVertexNormals();
  const f = new Color();
  return male(g, (q, n) => (n.y > 0.75 && q.y > oben - 0.1 ? f.copy(MOOS).multiplyScalar(0.85 + zufall(Math.round(q.x), 1, Math.round(q.z)) * 0.5) : f.copy(FELS).multiplyScalar(0.8 + 0.5 * Math.max(0, Math.min(1, (q.y + 5) / 6)) + zufall(Math.round(q.y * 1.3), 3, 5) * 0.3)));
}

/** Ein Viertel der Scheibe. Vor der Kampfebene ist der Boden ein durchsichtiges Netz, damit er nie die Füße verdeckt. */
function viertel(): BufferGeometry {
  const n = 26, ringe = [2.1, 3.6, 5, 6.4, 7.8, AUSSEN], pos: number[] = [], art: number[] = [];
  const P = (r: number, a: number, y: number) => [r * Math.sin(a), y, r * Math.cos(a)] as const;
  const vier = (a: readonly number[], b: readonly number[], c: readonly number[], d: readonly number[], w: number) => { for (const q of [a, b, c, a, c, d]) { pos.push(...q); art.push(w); } };
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI / 2, b = ((i + 1) / n) * Math.PI / 2;
    for (let r = 0; r + 1 < ringe.length; r++) {
      const r0 = ringe[r]!, r1 = ringe[r + 1]!, w = (i + r) % 2 ? 0.86 : 1;
      vier(P(r0, a, 0), P(r1, a, 0), P(r1, b, 0), P(r0, b, 0), w);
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

const DUNST = 'vec3 dunst(vec3 r){ return mix(uDunstKalt,uDunstWarm,clamp(pow(max(dot(r,uSonneHimmel),0.),13.)*.95+.06,0.,1.)); }';

export class LeuchtturmBild {
  readonly gruppe = new Group();
  private readonly dreher = new Group();
  private readonly scheiben: Mesh[];
  private readonly aufzuege: Group[];
  private readonly meer = { ...gemeinsam, uPegel: { value: FLUT.ruhe / 1000 }, uFront: { value: -99 }, uRichtung: { value: 1 }, uWelle: { value: 0 }, uSog: { value: 0 } };
  private readonly strahl: ShaderMaterial;
  private readonly glut: Mesh;

  constructor(guete: number) {
    const fest: BufferGeometry[] = [];
    LEUCHTTURM.plattformen.forEach((p, i) => fest.push(klippe(p.links / 1000, p.rechts / 1000, p.oben / 1000, 1.5, i ? -4 : -9)));
    // Turm mit roten Ringen bis unter die Scheibe
    for (let i = 0; i < 6; i++) { const y = -0.2 + i * 0.93, r = (h: number) => 2.05 - h * 0.09; fest.push(rund(r(y + 0.93), r(y), 0.93, 0, y + 0.465, -TIEF, i % 2 ? ROT : WEISS, 28)); }
    fest.push(kasten(0.95, 1.9, 0.3, 0, 0.95, -TIEF + 1.95, HOLZ), kasten(0.5, 0.7, 0.2, 0.2, 3.5, -TIEF + 1.76, new Color(0.9, 0.42, 0.10)));
    for (const s of [-1, 1]) {
      // Felstor: Hier taucht die Scheibe auf und verschwindet wieder
      fest.push(klippe(s * 10 - 0.9, s * 10 + 0.9, 9.4, -1.3, -3.6));
      fest.push(kasten(2.6, 0.35, 0.5, s * 9.1, 9.1, -1.6, EISEN), kasten(0.35, 0.35, 2.6, s * 8.05, 9.1, -0.4, EISEN));
      for (let i = 0; i < 4; i++) fest.push(kasten(0.22, 0.72, 2.5, s * 8.05, 6.35 + i * 0.72, -0.4, i % 2 ? WEISS : ROT));
    }
    const f = new Mesh(mergeGeometries(fest), gemaelde('fest', guete));
    this.gruppe.add(f);

    // Drehscheibe mit Lampenhaus darüber
    const boden = new ShaderMaterial({
      uniforms: gemeinsam, transparent: true, side: DoubleSide,
      vertexShader: 'attribute float aArt; varying float vArt; varying vec3 vW,vL; void main(){ vArt=aArt; vL=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying float vArt; varying vec3 vW,vL; uniform sampler2D uPinsel; uniform vec3 uSonnenfarbe,uHimmelslicht; uniform vec4 uKnall[3]; uniform vec3 uKnallfarbe[3];
        void main(){ float s=texture2D(uPinsel,vL.xz*vec2(.35,.12)).r-.5, r=length(vL.xz);
          vec3 c=vec3(.36,.17,.075)*(1.+s*.7); vec3 l=vArt<.5?uHimmelslicht*1.1+vec3(.05,.03,.03):uSonnenfarbe*.52+uHimmelslicht;
          for(int i=0;i<3;i++) l+=uKnallfarbe[i]*uKnall[i].w/(1.+dot(vW-uKnall[i].xyz,vW-uKnall[i].xyz)*.5);
          c*=l*min(1.,vArt);
          float rand=max(smoothstep(.16,.10,min(abs(vL.x),abs(vL.z))),smoothstep(${(AUSSEN - 0.2).toFixed(2)},${(AUSSEN - 0.12).toFixed(2)},r));
          if(vArt>1.5||(rand>.5&&vArt>.5)) c=vec3(1.5,.72,.16);
          // Leuchtende Linie genau dort, wo man steht, so weit die Scheibe gerade trägt
          float steg=smoothstep(.13,.06,abs(vW.z-.35))*step(abs(vW.x),8.)*step(.5,vArt)*step(vArt,1.5); c=mix(c,vec3(2.6,1.7,.55),steg*.8);
          // Davor nur noch ein Netz
          float vorn=smoothstep(.75,.95,vW.z); vec2 g=abs(fract(vL.xz*1.6)-.5); float netz=max(step(.44,g.x),step(.44,g.y));
          gl_FragColor=vec4(c,mix(1.,max(netz*.22,rand*.55),vorn)); }`,
    });
    const g = viertel();
    this.scheiben = [0, 1].map((n) => { const m = new Mesh(g, boden); m.rotation.y = n * Math.PI; m.position.y = OBEN; m.renderOrder = 55; this.dreher.add(m); return m; });
    const haus = new Mesh(mergeGeometries([
      rund(2.2, 2.2, 0.4, 0, OBEN - 0.2, 0, EISEN), rund(1.5, 1.6, 0.7, 0, OBEN + 0.35, 0, WEISS), rund(1.75, 1.75, 0.14, 0, OBEN + 0.75, 0, EISEN),
      ...Array.from({ length: 8 }, (_, i) => kasten(0.1, 1.9, 0.1, Math.sin(i * Math.PI / 4) * 1.35, OBEN + 1.7, Math.cos(i * Math.PI / 4) * 1.35, EISEN)),
      male(new ConeGeometry(1.8, 1.3, 20).translate(0, OBEN + 3.3, 0), ROT), rund(0.05, 0.05, 1.2, 0, OBEN + 4.4, 0, EISEN, 6),
      // Streben, an denen die Viertel hängen
      ...[0, 1].flatMap((n) => [0.12, 0.78, 1.45].map((a) => { const q = new CylinderGeometry(0.05, 0.05, 6.4, 6).rotateX(Math.PI / 2).translate(0, 0, 3.2).rotateX(0.385).translate(0, OBEN + 2.5, 1.2).rotateY(a + n * Math.PI); return male(q, EISEN); })),
    ]), gemaelde('fest', guete));
    this.glut = new Mesh(new CylinderGeometry(0.75, 0.75, 1.5, 16).translate(0, OBEN + 1.65, 0), new MeshBasicMaterial({ color: new Color(9, 5.6, 2.2) }));
    this.strahl = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { uKraft: { value: 1 } },
      vertexShader: 'varying float vT; varying vec3 vN2,vV; void main(){ vT=uv.y; vec4 w=modelMatrix*vec4(position,1.); vN2=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'varying float vT; varying vec3 vN2,vV; uniform float uKraft; void main(){ float k=pow(clamp(abs(dot(normalize(vN2),normalize(vV))),0.001,1.),2.2); gl_FragColor=vec4(vec3(2.4,1.45,.55)*k*pow(clamp(vT,0.,1.),1.7)*.30*uKraft,1.); }',
    });
    // Das Licht zeigt in die Lücken, so blendet es nie, wenn vorn gekämpft wird
    for (const n of [0, 1]) {
      const m = new Mesh(new ConeGeometry(4.6, 34, 28, 1, true).translate(0, -17, 0).rotateX(-Math.PI / 2).rotateY(Math.PI * (0.75 + n)), this.strahl);
      m.position.y = OBEN + 1.65; m.renderOrder = 62; m.frustumCulled = false;
      this.dreher.add(m);
    }
    this.dreher.add(haus, this.glut);
    this.dreher.position.z = -TIEF;
    this.gruppe.add(this.dreher);

    const b = AUFZUG.halb / 500;
    const korb = mergeGeometries([kasten(b, 0.22, 2.4, 0, -0.11, 0, HOLZ), kasten(b, 0.1, 0.12, 0, 0.0, 1.2, new Color(0.85, 0.42, 0.10)), rund(0.16, 0.16, 12, 0, -6.2, -0.4, EISEN, 8)]);
    this.aufzuege = [-1, 1].map((s) => { const q = new Group(); q.add(new Mesh(korb, gemaelde('fest', guete))); q.position.x = s * AUFZUG.x / 1000; this.gruppe.add(q); return q; });

    const see = new Mesh(new PlaneGeometry(190, 96, 190, 60).rotateX(-Math.PI / 2).translate(0, 0, -36), new ShaderMaterial({
      uniforms: this.meer,
      vertexShader: `uniform float uZeit,uPegel,uFront,uRichtung,uWelle,uSog; varying vec3 vW; varying float vK;
        float w(vec2 p){ return sin(p.x*.55+uZeit*1.1)*.30+sin(p.x*.23-p.y*.4+uZeit*.8)*.42+sin(p.y*.9+uZeit*1.5+p.x*.2)*.16; }
        void main(){ vec3 p=position; float h=w(p.xz); float d=(uFront-p.x)*uRichtung+sin(p.z*.3)*.8;
          float hoch=smoothstep(-1.6,1.4,d), kamm=exp(-pow((d-1.2)*.42,2.));
          p.y=mix(uPegel-uSog*1.3,${(FLUT.hoch / 1000).toFixed(1)},hoch*uWelle)+h+kamm*uWelle*2.6; vK=max(kamm*uWelle,smoothstep(.45,.85,h)*.7); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform float uZeit; uniform vec3 uSonneHimmel,uSonnenfarbe,uDunstWarm,uDunstKalt; uniform sampler2D uPinsel; varying vec3 vW; varying float vK; ${DUNST}
        void main(){ vec3 N=normalize(cross(dFdx(vW),dFdy(vW))); if(N.y<0.) N=-N; vec3 s=vec3(texture2D(uPinsel,vW.xz*.09+uZeit*.02).r,0.,texture2D(uPinsel,vW.xz*.13-uZeit*.016+.4).r)-vec3(.5,0.,.5); N=normalize(N+s*.9);
          vec3 r=normalize(vW-cameraPosition), q=reflect(r,N); q.y=abs(q.y); float f=pow(1.-max(dot(-r,N),0.),3.);
          vec3 c=mix(vec3(.012,.060,.095),vec3(.02,.17,.19),clamp(vW.y*.12+.75,0.,1.)*.6)+mix(vec3(.13,.09,.30),vec3(1.2,.42,.16),pow(max(dot(q,uSonneHimmel),0.),6.))*f*.8+uSonnenfarbe*pow(max(dot(q,uSonneHimmel),0.),120.)*2.;
          float g=texture2D(uPinsel,vW.xz*.22+vec2(uZeit*.05,0.)).r; float schaum=smoothstep(.62,.40,g+(1.-vK)*.62); c=mix(c,vec3(.62,.56,.60),schaum*.85);
          float w=length(vW.xz-cameraPosition.xz); c=mix(c,dunst(r),smoothstep(28.,86.,w)); gl_FragColor=vec4(c,1.); }`,
    }));
    see.frustumCulled = false;
    this.gruppe.add(see);
    // Nur Festes wirft den einmal gerechneten Schatten
    for (const o of [this.dreher, ...this.aufzuege, see]) o.traverse((x) => x.layers.set(EBENE_WEICH));
  }

  /** Höhe des Wassers in der Bildmitte in Metern, damit die Kamera nie untertaucht. */
  pegel = FLUT.ruhe / 1000;

  /** `a` ist der Anteil bis zum nächsten Rechenschritt. */
  schritt(dt: number, z: Zustand, a: number, ruhig: boolean): void {
    this.dreher.rotation.y = (58 - (z.dreh - 1 + a) / 6) * Math.PI / 180;
    const p = stelle(LEUCHTTURM, z).plattformen;
    this.aufzuege.forEach((g, i) => { const q = p[3 + i]!; g.position.y = (q.oben - q.fahrt!.y * (1 - a)) / 1000; });
    // Zu schmal zum Betreten: Die Scheibe ist da, trägt aber noch nicht
    this.scheiben.forEach((m) => { m.visible = true; });
    const front = wellenfront(z), u = this.meer;
    u.uWelle.value = front === null ? 0 : 1;
    u.uRichtung.value = z.flutRichtung;
    if (front !== null) u.uFront.value = (front + z.flutRichtung * a * 264) / 1000;
    u.uPegel.value = front === null ? wasserstand(z, 0) / 1000 : FLUT.ruhe / 1000;
    // Vor der Flut zieht sich das Meer sichtbar zurück
    u.uSog.value += ((z.flutLage === 1 || front !== null ? 1 : 0) - u.uSog.value) * Math.min(1, dt * 1.4);
    this.pegel += (wasserstand(z, 0) / 1000 - this.pegel) * Math.min(1, dt * 4);
    this.strahl.uniforms.uKraft!.value = ruhig ? 0.5 : 1;
  }
}
