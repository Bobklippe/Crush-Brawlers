import { BackSide, LinearFilter, LinearMipmapLinearFilter, Mesh, NoColorSpace, RedFormat, RepeatWrapping, ShaderMaterial, SphereGeometry, TextureLoader, Vector3, type Texture } from 'three';
import { BURGHIMMEL, burgzeit } from './burghimmel';
import { ERDHIMMEL } from './erdhimmel';
import { gemeinsam, RUHIG } from './licht';
import type { ArenaName } from '../regeln/arena';
import { MONDHIMMEL } from './mondhimmel';
import { NACHTHIMMEL } from './nachthimmel';

const FRAGMENT = /* glsl */ `
varying vec3 vR; ${RUHIG}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uBlitz, uBlitzArt; uniform vec3 uSonneHimmel, uBlitzOrt;
float h(float n){ return fract(sin(n)*43758.5453); }
float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(h(i),h(i+1.),f); }
// drei Graubilder untereinander: Sonne, Himmel, Deckkraft
vec3 wolke(vec2 uv){
  float y=clamp(uv.y,0.004,0.996);
  return vec3(texture2D(uWolken,vec2(uv.x,(y+2.)/3.)).r,texture2D(uWolken,vec2(uv.x,(y+1.)/3.)).r,texture2D(uWolken,vec2(uv.x,y/3.)).r)*step(uv.y,0.99);
}
void main(){
  vec3 R=normalize(vR);
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.));
  float saz=atan(uSonneHimmel.x,-uSonneHimmel.z), sel=asin(uSonneHimmel.y);
  vec2 zs=vec2(az-saz,el-sel);
  float ds=length(zs*vec2(1.,1.25));
  // Himmel in gemalten Farbbändern
  float p=texture2D(uPinsel,vec2(az*1.3,el*3.2)).r-.5;
  float e=el+p*.035;
  float warm=exp(-abs(zs.x)*1.9);
  vec3 tief=mix(vec3(.022,.055,.20),vec3(.045,.075,.25),warm);
  vec3 mitte=mix(vec3(.13,.09,.32),vec3(.58,.19,.24),warm);
  vec3 rand=mix(vec3(.26,.09,.22),vec3(1.75,.62,.17),warm);
  vec3 c=mix(rand,mitte,smoothstep(-.02,.20,e));
  c=mix(c,tief,smoothstep(.12,.62,e));
  // hohe Schleier, vom Wind gezogen
  float s1=texture2D(uPinsel,vec2(az*.55+uZeit*.0016,el*2.4-az*.25)).r;
  float s2=texture2D(uPinsel,vec2(az*1.1+uZeit*.0026,el*5.5-az*.5+.3)).r;
  float schleier=smoothstep(.46,.78,s1*.62+s2*.42)*smoothstep(.05,.22,el);
  c=mix(c,mix(vec3(.44,.17,.32),vec3(1.7,.66,.28),warm),schleier*.5);
  // Sonne
  c+=vec3(2.2,.80,.20)*exp(-ds*5.)*.75+vec3(3.,1.6,.6)*exp(-ds*17.);
  float klar=1.;
  float blitzNah=uBlitz*exp(-dot((R-uBlitzOrt)*vec3(4.6,5.6,4.6),(R-uBlitzOrt)*vec3(4.6,5.6,4.6)));
  // Zwei Lagen Wolkentürme, die hintere blasser und langsamer
  for(int i=0;i<2;i++){
    float nah=float(i);
    vec2 uv=i==0?vec2(az*.78+.37-uWeg*.00028,(el+.035)*1.75):vec2(az*.50+.115-uWeg*.0006,(el+.075)*1.08);
    uv+=(texture2D(uPinsel,uv*vec2(5.,2.5)+uZeit*.0012).rg-.5)*.0045;
    vec3 w=wolke(uv); float A=smoothstep(.02,.98,w.z);
    float hoehe=clamp(uv.y*1.7,0.,1.);
    vec3 sonnig=mix(mix(vec3(.95,.24,.18),vec3(1.32,.45,.22),hoehe),vec3(2.5,1.12,.40),warm*.75);
    vec3 schatten=mix(mix(vec3(.070,.040,.16),vec3(.028,.048,.17),hoehe),vec3(.34,.10,.20),warm*.65);
    float st=texture2D(uPinsel,uv*vec2(9.,4.5)).r-.5;
    vec3 wc=sonnig*w.x*w.x*1.12*(1.+st*.5)+schatten*w.y*(1.+st*.35);
    // Glut von innen und leuchtende Ränder zur Sonne hin
    float puls=.75+.25*sin(uZeit*.35+az*4.);
    wc+=vec3(1.25,.30,.09)*pow(max(1.-hoehe,0.),2.2)*(1.-w.y)*puls*A*(.35+warm*.8);
    wc+=vec3(5.,2.4,.9)*A*(1.-A)*4.*exp(-ds*3.4);
    wc+=mix(vec3(1.3,1.25,3.),vec3(2.4,1.3,2.8),h(uBlitzArt))*blitzNah*(w.y*.9+.1)*A*.95;
    vec3 luft=mix(vec3(.16,.085,.24),vec3(1.2,.40,.14),warm);
    wc=mix(wc,luft*A,mix(.52,.16,nah)+.5*smoothstep(.16,-.02,el)*(1.-.3*nah));
    c=c*(1.-A)+wc; klar*=1.-A*.62;
  }
  // Die Sonne brennt sich durch die Wolken
  c+=vec3(26.,13.,4.2)*smoothstep(.030,.021,length(zs*vec2(cos(el),1.)))*(klar*.8+.2)+vec3(2.6,1.05,.26)*exp(-ds*8.)*(.35+klar*.65);
  // Verästelter Blitz weit hinten
  if(uBlitz>.25&&uBlitzArt>.45){
    float baz=atan(uBlitzOrt.x,-uBlitzOrt.z); float y=el*42.+uBlitzArt*90.;
    float x=baz+(n1(y)-.5)*.045+(n1(y*3.1)-.5)*.016+(n1(y*.35)-.5)*.10;
    float b=smoothstep(.0032,.0,abs(az-x))+.25*exp(-abs(az-x)*130.);
    float ast=baz+(n1(y*1.4+7.)-.5)*.05+(uBlitzOrt.y-el)*.55;
    b+=.6*smoothstep(.0020,.0,abs(az-ast))*step(el,uBlitzOrt.y-.03);
    c+=vec3(3.5,3.2,7.)*b*uBlitz*smoothstep(uBlitzOrt.y+.03,uBlitzOrt.y-.03,el);
  }
  vec3 dunst=mix(vec3(.060,.070,.225),vec3(1.02,.34,.13),clamp(pow(max(dot(R,uSonneHimmel),0.),13.)*.95+.06,0.,1.));
  c=mix(c,dunst,smoothstep(.055,-.05,el)*.92);
  gl_FragColor=vec4(ruhig(min(c,vec3(30.)),1.),1.);
}`;

export class Himmel {
  readonly netz: Mesh;
  private readonly tag: ShaderMaterial;
  private nacht: ShaderMaterial | null = null;
  private all: ShaderMaterial | null = null;
  private erde: ShaderMaterial | null = null;
  private burg: ShaderMaterial | null = null;
  /** Nachts blitzt es nur, solange sich eine Flut ankündigt. */
  unruhig = true;
  private readonly u;
  private naechster = 2.2;
  private staerke = 0;
  private rest = 0;
  private flackern = 0;

  constructor(wolken: Texture) {
    this.u = {
      uZeit: gemeinsam.uZeit, uWeg: gemeinsam.uWeg, uPinsel: gemeinsam.uPinsel, uSonneHimmel: gemeinsam.uSonneHimmel, uDunstWarm: gemeinsam.uDunstWarm, uDunstKalt: gemeinsam.uDunstKalt,
      /** Trägerschiff: Erdkarte, Schräglage, Ort und Stärke der Sonne. */
      uErde: { value: null as Texture | null }, uRoll: { value: 0 }, uSonne2: { value: new Vector3() },
      ...burgzeit,
      uWolken: { value: wolken }, uBlitz: { value: 0 }, uBlitzArt: { value: 0 }, uBlitzOrt: { value: new Vector3(0.4, 0.15, -1).normalize() },
    };
    this.tag = this.material(FRAGMENT);
    this.netz = new Mesh(new SphereGeometry(100, 24, 16), this.tag);
    this.netz.frustumCulled = false;
    this.netz.renderOrder = 50;   // nach allem Festen: verdeckte Pixel kosten dann nichts
  }

  private material(fragmentShader: string): ShaderMaterial {
    return new ShaderMaterial({
      uniforms: this.u, side: BackSide, depthWrite: false,
      vertexShader: 'varying vec3 vR; void main(){ vR=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader,
    });
  }

  /** Abendhimmel, Sternennacht oder Weltall. Entsteht erst, wenn man ihn braucht. */
  zeige(ort: ArenaName): void {
    if (ort === 'traeger' && !this.u.uErde.value) {
      const t = new TextureLoader().load(`${import.meta.env.BASE_URL}erde.webp`);
      t.wrapS = RepeatWrapping;
      t.generateMipmaps = false;
      t.minFilter = LinearFilter;
      this.u.uErde.value = t;
    }
    this.netz.material = ort === 'burgruine' ? (this.burg ??= this.material(BURGHIMMEL)) : ort === 'traeger' ? (this.erde ??= this.material(ERDHIMMEL)) : ort === 'traummond' ? (this.all ??= this.material(MONDHIMMEL)) : ort === 'leuchtturm' ? (this.nacht ??= this.material(NACHTHIMMEL)) : this.tag;
    this.unruhig = ort === 'dachgarten';
  }

  /** Trägerschiff: Schräglage im Bogenmaß, die Sonne von -1 links bis 1 rechts und ihre Stärke. */
  lage(roll: number, sonne: number, stark: number): void {
    this.u.uRoll.value = roll;
    this.u.uSonne2.value.set(sonne * 0.50, 0.15 + 0.05 * (1 - sonne * sonne), stark);
  }

  schritt(dt: number, ruhig: boolean): void {
    this.naechster -= dt * (1 + 3 * Math.abs(gemeinsam.uBoe.value));
    if (this.naechster <= 0 && this.unruhig) {
      this.naechster = 3 + Math.random() * 6;
      this.rest = 0.35 + Math.random() * 0.5;
      this.staerke = 0.6 + Math.random() * 0.4;
      this.u.uBlitzArt.value = Math.random();
      const az = -0.1 + Math.random() * 0.75;
      const el = 0.12 + Math.random() * 0.1;
      this.u.uBlitzOrt.value.set(Math.sin(az), Math.tan(el), -Math.cos(az)).normalize();
    }
    this.rest -= dt;
    const an = this.rest > 0 ? this.staerke * (0.35 + 0.65 * Math.random()) : 0;
    this.flackern += (an - this.flackern) * Math.min(1, dt * (an > this.flackern ? 40 : 7));
    this.u.uBlitz.value = this.flackern * (ruhig ? 0.25 : 1);
    gemeinsam.uBlitz.value = this.u.uBlitz.value * 0.16;
  }

  /** Ein Blitz schlägt in der Arena ein: Der ganze Himmel leuchtet mit auf. */
  einschlag(): void {
    this.rest = 0.22;
    this.naechster = Math.max(this.naechster, 1.2);
    this.staerke = 1.5;
    this.u.uBlitzArt.value = Math.random() * 0.4;
  }

  /** Für Prüfbilder: Blitz an fester Stelle. */
  blitz(): void {
    this.rest = 0.5;
    this.naechster = 5;
    this.staerke = 1;
    this.u.uBlitzArt.value = 0.7;
    this.u.uBlitzOrt.value.set(0.2, 0.2, -1).normalize();
  }
}

export async function ladeWolken(pfad: string): Promise<Texture> {
  const t = await new TextureLoader().loadAsync(pfad);
  t.colorSpace = NoColorSpace;
  t.format = RedFormat;
  t.wrapS = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.anisotropy = 2;
  return t;
}
