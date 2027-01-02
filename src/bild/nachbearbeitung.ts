import {
  Color, HalfFloatType, LinearFilter, RGBAFormat, RGBFormat, UnsignedInt101111Type, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3, Vector4,
  WebGLRenderTarget, type IUniform, type PerspectiveCamera, type WebGLRenderer,
} from 'three';
import { EBENE_BUEHNE, gemeinsam, SONNE_HIMMEL } from './licht';
import type { Guete } from './qualitaet';

const V = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }';

function pass(fragmentShader: string, uniforms: Record<string, IUniform>): ShaderMaterial {
  return new ShaderMaterial({ vertexShader: V, fragmentShader, uniforms, depthTest: false, depthWrite: false });
}

/** So stark leuchtet Helles in seine Umgebung. */
const GLANZ = 0.55;

/** Leuchten, Sonnenstrahlen, Farbstimmung. Läuft in kleiner Auflösung, damit es auf dem Handy passt. */
export class Nachbearbeitung {
  private szene: WebGLRenderTarget | null = null;
  private stufen: WebGLRenderTarget[] = [];
  private strahl: WebGLRenderTarget | null = null;
  private readonly kamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly flaeche = new Mesh(new PlaneGeometry(2, 2));
  private readonly buehne = new Scene();
  private readonly sonne = new Vector3();

  private readonly hell = pass(/* glsl */ `varying vec2 u; uniform sampler2D t; uniform vec2 px;
    void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.); vec3 s=min(texture2D(t,u+o*px).rgb,vec3(12.)); c+=s/(1.+max(s.r,max(s.g,s.b))*.25); }
      c*=.25; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.85,2.2,l); gl_FragColor=vec4(c,1.); }`,
    { t: { value: null }, px: { value: new Vector2() } });
  private readonly runter = pass(/* glsl */ `varying vec2 u; uniform sampler2D t; uniform vec2 px;
    void main(){ vec3 c=texture2D(t,u).rgb*4.; c+=texture2D(t,u+px*vec2(1,1)).rgb+texture2D(t,u+px*vec2(-1,1)).rgb+texture2D(t,u+px*vec2(1,-1)).rgb+texture2D(t,u-px).rgb; gl_FragColor=vec4(c/8.,1.); }`,
    { t: { value: null }, px: { value: new Vector2() } });
  private readonly hoch = pass(/* glsl */ `varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float s;
    void main(){ vec3 c=vec3(0.); c+=texture2D(t,u+px*vec2(1,1)).rgb+texture2D(t,u+px*vec2(-1,1)).rgb+texture2D(t,u+px*vec2(1,-1)).rgb+texture2D(t,u-px).rgb;
      c=c*2.+texture2D(t,u+px*vec2(2,0)).rgb+texture2D(t,u-px*vec2(2,0)).rgb+texture2D(t,u+px*vec2(0,2)).rgb+texture2D(t,u-px*vec2(0,2)).rgb; gl_FragColor=vec4(c/12.*s,1.); }`,
    { t: { value: null }, px: { value: new Vector2() }, s: { value: 0.8 } });
  private readonly strahlen = pass(/* glsl */ `varying vec2 u; uniform sampler2D t; uniform vec2 ort; uniform float an;
    void main(){ vec2 d=(ort-u)/22.; vec2 p=u+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); vec3 c=vec3(0.); float w=1.;
      for(int i=0;i<20;i++){ c+=min(texture2D(t,p).rgb,vec3(2.5))*w; w*=.94; p+=d; } gl_FragColor=vec4(c*an/13.,1.); }`,
    { t: { value: null }, ort: { value: new Vector2() }, an: { value: 0 } });
  private readonly schluss;
  /** Druckwellen: Ort im Bild (0..1), Radius, Stärke. */
  readonly wellen = [new Vector4(), new Vector4(), new Vector4()];
  /** Einschlagbild: Ort im Bild, Stärke 0 bis 1 und ein Zufallswert für die Strahlen. */
  readonly einschlag = new Vector4();
  readonly einschlagFarbe = new Color(1, 1, 1);

  /** Hauptmenü: Die Arena wird für sich gezeichnet und steht abgedunkelt als Bild hinter der Figur. Das zweite Bild hält beim Wechsel das letzte fest, daraus wird übergeblendet. */
  private fahrt: WebGLRenderTarget[] = [];
  readonly kulisse = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }',
    // Leicht unscharf und etwa halb so hell wie im Kampf, damit die Figur im Vordergrund steht. Hinter ihr (`wo`) etwas heller, damit sich ihr Umriss abhebt
    fragmentShader: `varying vec2 u; uniform sampler2D t,alt; uniform float misch; uniform vec3 wo;
      vec3 weich(sampler2D b){ vec2 r=vec2(.0016/wo.z,.0016); vec3 c=min(texture2D(b,u).rgb,vec3(8.)); for(int i=0;i<8;i++){ float w=float(i)*2.4; c+=min(texture2D(b,u+r*sqrt(float(i)+.7)*.62*vec2(cos(w),sin(w))).rgb,vec3(8.)); } return c/9.; }
      void main(){ vec3 c=weich(t); if(misch<1.) c=mix(weich(alt),c,misch); vec2 d=(u-wo.xy)*vec2(wo.z,1.); c*=mix(.24,.40,exp(-dot(d,d)*4.)); gl_FragColor=vec4(c,1.); }`,
    uniforms: { t: { value: null }, alt: { value: null }, misch: { value: 1 }, wo: { value: new Vector3(0.75, 0.5, 16 / 9) } }, depthTest: false, depthWrite: false,
  }));

  constructor(private readonly r: WebGLRenderer) {
    this.kulisse.frustumCulled = false;
    this.kulisse.renderOrder = -1000;
    this.kulisse.layers.set(EBENE_BUEHNE);
    this.schluss = pass(/* glsl */ `varying vec2 u; uniform sampler2D t,g,s; uniform float scharf,glanz; uniform vec2 px; uniform float mitStrahl,zeit,dunkel,boe,nacht,uOrt,uGrau; uniform vec2 aus; uniform vec4 wellen[3]; uniform vec4 einschlag; uniform vec3 einschlagFarbe;
      vec3 film(vec3 x){ x*=.80; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){
        vec2 zug=vec2(0.); float kante=0.;
        for(int i=0;i<3;i++) if(wellen[i].w>0.){ vec2 r=(u-wellen[i].xy)*vec2(aus.x,1.); float d=length(r), b=(d-wellen[i].z)/.055, e=exp(-b*b)*wellen[i].w; zug-=normalize(r+1e-5)/vec2(aus.x,1.)*e; b=(d-wellen[i].z-.025)/.012; kante+=exp(-b*b)*wellen[i].w; }
        vec3 c=texture2D(t,u+zug).rgb;
        // Am Rand der Welle zerfällt das Licht in Farben, wie in dickem Glas
        if(dot(zug,zug)>1e-7){ c.r=texture2D(t,u+zug*1.45).r; c.b=texture2D(t,u+zug*.55).b; c+=c*kante*14.; }
        // Rechnet das Bild gröber, als der Bildschirm ist, werden Kanten nachgeschärft, nie über die Helligkeit der Nachbarn hinaus
        if(scharf>0.){ vec3 a=texture2D(t,u+vec2(px.x,0.)).rgb,b=texture2D(t,u-vec2(px.x,0.)).rgb,d=texture2D(t,u+vec2(0.,px.y)).rgb,e=texture2D(t,u-vec2(0.,px.y)).rgb;
          c=clamp(c+(c-(a+b+d+e)*.25)*scharf,min(c,min(min(a,b),min(d,e))),max(c,max(max(a,b),max(d,e)))); }
        c+=texture2D(g,u).rgb*glanz;
        if(mitStrahl>.5) c+=texture2D(s,u).rgb*mix(vec3(1.,.72,.45)*.55,vec3(.62,.85,1.15)*.16,uOrt)*(1.-.45*uGrau);
        // Randabdunklung ins Violette
        vec2 q=(u-.5)*vec2(1.,.92); float v=smoothstep(.28,.80,length(q));
        c=mix(c,c*mix(vec3(.34,.27,.56),vec3(.34),uGrau),v*.9);
        // Sturmböe: Das Gold kippt in kaltes Stahlblau, nur die Lichter glühen weiter
        if(boe>0.){ float hell=smoothstep(.9,2.6,max(c.r,max(c.g,c.b))); float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(g),c,.86)*mix(vec3(.36,.60,1.02),vec3(.92,.90,1.),hell),boe*.9); c*=1.-boe*.22*v; }
        // Adnaya holt den Mond: Es wird Nacht, nur Lichter glühen weiter
        if(nacht>0.){ float hell=smoothstep(1.1,2.8,max(c.r,max(c.g,c.b))); float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(mix(vec3(g),c,.5)*vec3(.24,.33,.86),c*vec3(.62,.66,1.),hell),nacht); }
        c*=1.-dunkel*.7;
        if(einschlag.z>0.){ // Einschlagbild: zwei Farben und Strahlen, die alle auf den Treffer zeigen
          vec2 r=(u-einschlag.xy)*vec2(aus.x,1.); float d=length(r), w=atan(r.y,r.x)*21., n=floor(w), z=fract(sin(n*91.7+einschlag.w*37.)*4375.5), f=abs(fract(w)-.5);
          float strahl=step(.38,z)*smoothstep(.5*z,.0,f)*smoothstep(.16+z*.22,.62,d);
          float h=smoothstep(.10,.42,dot(c,vec3(.3,.59,.11))*.5); vec3 e=mix(vec3(.035,.012,.07),einschlagFarbe,h);
          e=mix(e,vec3(1.9,1.75,1.5),max(strahl,smoothstep(.17,.05,d)*.55)); c=mix(c,e,einschlag.z); }
        c=film(c);
        float l=dot(c,vec3(.25,.62,.13));
        c=mix(vec3(l),c,1.10);
        // Schatten kühl, Lichter warm
        c+=vec3(-.012,-.004,.030)*(1.-.85*uGrau)*(1.-smoothstep(0.,.45,l))+vec3(.022,.008,-.018)*smoothstep(.45,1.,l);
        c=pow(max(c,0.),vec3(1./2.2));
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(zeit)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;
        gl_FragColor=vec4(c,1.);
      }`,
      { scharf: { value: 0 }, glanz: { value: GLANZ }, px: { value: new Vector2() }, uOrt: gemeinsam.uOrt, uGrau: gemeinsam.uGrau, t: { value: null }, g: { value: null }, s: { value: null }, mitStrahl: { value: 0 }, zeit: { value: 0 }, dunkel: { value: 0 }, nacht: { value: 0 }, boe: { value: 0 }, aus: { value: new Vector2(16 / 9, 1) }, wellen: { value: this.wellen }, einschlag: { value: this.einschlag }, einschlagFarbe: { value: this.einschlagFarbe } });
    this.buehne.add(this.flaeche);
    this.flaeche.frustumCulled = false;
  }

  /** `anteil`: Bildpunkte im Verhältnis zu dem, was der Bildschirm zeigen könnte. */
  groesse(b: number, h: number, g: Guete, anteil = 1): void {
    this.weg();
    const klein = g.sparfarben && this.r.extensions.has('EXT_color_buffer_float');
    const art = { type: klein ? UnsignedInt101111Type : HalfFloatType, format: klein ? RGBFormat : RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false } as const;
    this.schluss.uniforms.scharf!.value = anteil < 0.9 ? Math.min(0.9, (1 - anteil) * 1.6) : 0;
    (this.schluss.uniforms.px!.value as Vector2).set(1 / b, 1 / h);
    (this.schluss.uniforms.aus!.value as Vector2).set(b / h, 1);
    this.szene = new WebGLRenderTarget(b, h, { ...art, depthBuffer: true, resolveDepthBuffer: false, samples: g.kantenglaettung });
    let x = Math.max(2, b >> 2), y = Math.max(2, h >> 2);
    for (let i = 0; i < g.glanzStufen; i++) {
      this.stufen.push(new WebGLRenderTarget(x, y, art));
      x = Math.max(2, x >> 1);
      y = Math.max(2, y >> 1);
    }
    if (g.strahlen) this.strahl = new WebGLRenderTarget(Math.max(2, Math.floor(b / g.strahlen)), Math.max(2, Math.floor(h / g.strahlen)), art);
  }

  private male(m: ShaderMaterial, ziel: WebGLRenderTarget | null, dazu = false): void {
    this.flaeche.material = m;
    m.blending = dazu ? 2 : 0;
    m.transparent = dazu;
    this.r.setRenderTarget(ziel);
    this.r.render(this.buehne, this.kamera);
  }

  /** Zeichnet einmal unsichtbar, damit der Grafikchip alles schon kennt. Übersetzt vorher im Hintergrund, was neu ist. */
  async probe(welt: Scene, kamera: PerspectiveCamera, davor: () => boolean, danach: () => void): Promise<void> {
    const r = this.r, pause = (ms: number) => new Promise((f) => setTimeout(f, ms));
    // Einmal mit aufgestellter Arena übersetzen lassen, der Grafiktreiber arbeitet daran im Hintergrund
    if (!this.szene || !davor()) return;
    r.setRenderTarget(this.szene);
    const fertig = r.compileAsync(welt, kamera);
    r.setRenderTarget(null);
    danach();
    await fertig;
    await pause(900);
    // Erst diese Abfrage macht ein Programm wirklich fertig, auch für Effekte, die noch unsichtbar sind. Eines nach dem anderen, damit das Menü nicht stockt
    for (const p of [...(r.info.programs ?? [])]) {
      if (!davor()) return;
      danach();
      (p as unknown as { getUniforms(): unknown }).getUniforms();
      await pause(30);
    }
    if (!this.szene || !davor()) return;
    r.setRenderTarget(this.szene);
    r.render(welt, kamera);
    r.setRenderTarget(null);
    danach();
  }

  /** Beim Schnitt bleibt das letzte Bild der Fahrt stehen und verblasst. */
  schneide(): void { this.fahrt.reverse(); }

  /** Speicher der Kamerafahrt freigeben, im Kampf braucht ihn niemand. */
  ohneFahrt(): void { this.fahrt.forEach((t) => t.dispose()); this.fahrt = []; }

  private zeichneFahrt(welt: Scene, kamera: PerspectiveCamera, misch: number): void {
    const s = this.szene!;
    if (!this.fahrt.length) this.fahrt = [0, 1].map(() => new WebGLRenderTarget(s.width, s.height, { type: s.texture.type, format: s.texture.format as typeof RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: true, resolveDepthBuffer: false, samples: s.samples }));
    const [neu, alt] = this.fahrt, u = this.kulisse.material.uniforms;
    this.r.setRenderTarget(neu!);
    this.r.clear();
    this.r.render(welt, kamera);
    u.t!.value = neu!.texture;
    u.alt!.value = alt!.texture;
    u.misch!.value = misch;
    (u.wo!.value as Vector3).set(kamera.aspect > 1.2 ? 0.75 : 0.5, 0.52, kamera.aspect);
  }

  /** `vorn`: Im Hauptmenü sieht diese Kamera nur die Figur, `kamera` dieselbe Stelle ohne sie. */
  zeichne(welt: Scene, kamera: PerspectiveCamera, zeit: number, dunkel: number, nacht = 0, vorn: { kamera: PerspectiveCamera; misch: number; nah: number } | null = null): void {
    const s = this.szene;
    if (!s) return;
    const r = this.r;
    if (vorn) this.zeichneFahrt(welt, kamera, vorn.misch);
    r.setRenderTarget(s);
    r.clear();
    r.render(welt, vorn?.kamera ?? kamera);
    const [erste] = this.stufen;
    if (!erste) return;
    const setze = (m: ShaderMaterial, t: WebGLRenderTarget, f = 1) => {
      m.uniforms.t!.value = t.texture;
      (m.uniforms.px?.value as Vector2 | undefined)?.set(f / t.width, f / t.height);
    };
    setze(this.hell, s, 1);
    this.male(this.hell, erste);
    for (let i = 1; i < this.stufen.length; i++) {
      setze(this.runter, this.stufen[i - 1]!);
      this.male(this.runter, this.stufen[i]!);
    }
    if (this.strahl) {
      this.sonne.copy(SONNE_HIMMEL).multiplyScalar(500).add(kamera.position).project(kamera);
      const u = this.strahlen.uniforms;
      (u.ort!.value as Vector2).set(this.sonne.x * 0.5 + 0.5, this.sonne.y * 0.5 + 0.5);
      u.an!.value = Math.max(0, 1 - Math.max(0, Math.abs(this.sonne.x) - 0.9) * 1.2) * (this.sonne.z < 1 ? 1 : 0);
      u.t!.value = (this.stufen[1] ?? erste).texture;
      this.male(this.strahlen, this.strahl);
    }
    for (let i = this.stufen.length - 1; i > 0; i--) {
      setze(this.hoch, this.stufen[i]!, 0.5);
      this.male(this.hoch, this.stufen[i - 1]!, true);
    }
    const u = this.schluss.uniforms;
    // Ganz nah füllt die Figur das Bild, dann überstrahlt Helles sonst das Gesicht
    u.glanz!.value = GLANZ / (vorn?.nah ?? 1);
    u.t!.value = s.texture;
    u.g!.value = erste.texture;
    u.s!.value = this.strahl?.texture ?? erste.texture;
    u.mitStrahl!.value = this.strahl ? 1 : 0;
    u.zeit!.value = zeit;
    u.dunkel!.value = dunkel;
    u.nacht!.value = nacht < 0.01 ? 0 : nacht;
    u.boe!.value = Math.abs(gemeinsam.uBoe.value);
    this.male(this.schluss, null);
  }

  /** Zeichnet neben den Bildschirm, mit Leuchten und Farbstimmung wie im Spiel, und gibt die Bildpunkte zurück. */
  foto(welt: Scene, kamera: PerspectiveCamera, b: number, h: number): Promise<Uint8Array> {
    const r = this.r, art = { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false } as const;
    const bild = new WebGLRenderTarget(b, h, { ...art, depthBuffer: true, samples: 4 }), aus = new WebGLRenderTarget(b, h, { depthBuffer: false });
    const glanz = [2, 3, 4].map((n) => new WebGLRenderTarget(Math.max(2, b >> n), Math.max(2, h >> n), art)), u = this.schluss.uniforms;
    const vorher = Object.entries(u).map(([n, x]) => [n, x.value instanceof Vector2 ? x.value.clone() : x.value] as const), einschlag = this.einschlag.z;
    const setze = (m: ShaderMaterial, t: WebGLRenderTarget, f = 1) => { m.uniforms.t!.value = t.texture; (m.uniforms.px?.value as Vector2 | undefined)?.set(f / t.width, f / t.height); };
    r.setRenderTarget(bild);
    r.clear();
    r.render(welt, kamera);
    setze(this.hell, bild);
    this.male(this.hell, glanz[0]!);
    for (const i of [1, 2]) { setze(this.runter, glanz[i - 1]!); this.male(this.runter, glanz[i]!); }
    for (const i of [2, 1]) { setze(this.hoch, glanz[i]!, 0.5); this.male(this.hoch, glanz[i - 1]!, true); }
    const wellen = this.wellen.map((w) => w.w);
    this.wellen.forEach((w) => { w.w = 0; });
    this.einschlag.z = 0;
    for (const n of ['scharf', 'mitStrahl', 'zeit', 'dunkel', 'nacht', 'boe']) u[n]!.value = 0;
    u.glanz!.value = GLANZ;
    (u.aus!.value as Vector2).set(b / h, 1);
    u.t!.value = bild.texture;
    u.g!.value = u.s!.value = glanz[0]!.texture;
    this.male(this.schluss, aus);
    for (const [n, x] of vorher) if (x instanceof Vector2) (u[n]!.value as Vector2).copy(x); else u[n]!.value = x;
    this.wellen.forEach((w, i) => { w.w = wellen[i]!; });
    this.einschlag.z = einschlag;
    r.setRenderTarget(null);
    const punkte = new Uint8Array(b * h * 4);
    return r.readRenderTargetPixelsAsync(aus, 0, 0, b, h, punkte).then(() => punkte).finally(() => { for (const t of [bild, aus, ...glanz]) t.dispose(); });
  }

  private weg(): void {
    [this.szene, this.strahl, ...this.stufen].forEach((t) => t?.dispose());
    this.szene = this.strahl = null;
    this.stufen = [];
    this.ohneFahrt();
  }
}
