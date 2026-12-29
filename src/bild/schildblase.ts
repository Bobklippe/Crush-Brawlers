import { Color, Mesh, ShaderMaterial, SphereGeometry, Vector3 } from 'three';
import { mischung } from './effekte';
import { EBENE_WEICH, gemeinsam } from './licht';

const FORM = new SphereGeometry(1, 40, 28);

/** Leuchtende Blase aus Dachschindeln um die Figur. Schrumpft und rötet sich, wenn die Kraft nachlässt. */
export class Schildblase {
  readonly netz: Mesh;
  private readonly u = {
    uFarbe: { value: new Color() }, uAn: { value: 0 }, uKraft: { value: 1 }, uTreffer: { value: 0 }, uPerfekt: { value: 0 },
    uOrt: { value: new Vector3(0, 0, 1) }, uZeit: gemeinsam.uZeit,
  };
  private groesse = 1;

  constructor(farbe: Color, mitte: number, private readonly gross: number) {
    // Sattere Spielerfarbe: das Überstrahlen macht sie sonst blass
    const m = Math.max(farbe.r, farbe.g, farbe.b);
    this.u.uFarbe.value.setRGB((farbe.r / m) ** 1.35 * 2.6, (farbe.g / m) ** 1.35 * 2.6, (farbe.b / m) ** 1.35 * 2.6);
    this.netz = new Mesh(FORM, new ShaderMaterial({
      ...mischung,
      uniforms: this.u,
      vertexShader: /* glsl */ `varying vec3 vN; varying vec3 vB; varying vec3 vO;
        void main(){ vO=position; vec4 e=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vB=normalize(-e.xyz); gl_Position=projectionMatrix*e; }`,
      fragmentShader: /* glsl */ `varying vec3 vN; varying vec3 vB; varying vec3 vO; uniform vec3 uFarbe,uOrt; uniform float uAn,uKraft,uTreffer,uPerfekt,uZeit;
        void main(){
          float rand=pow(max(0.,1.-abs(dot(normalize(vN),normalize(vB)))),2.1);
          // Schindeln: versetzte Reihen mit runder Unterkante
          float reihe=(1.-vO.y)*4.6; float zeile=floor(reihe); vec2 q=vec2(fract(atan(vO.x,vO.z)*2.865+mod(zeile,2.)*.5)-.5,fract(reihe));
          float kante=length(vec2(q.x*1.05,max(q.y-.45,0.)))-.52; float linie=smoothstep(.075,.0,abs(kante))*step(.3,q.y)+smoothstep(.05,.0,abs(abs(q.x)-.5))*step(q.y,.55)*.7;
          float weg=distance(vO,uOrt); float welle=exp(-pow((weg-(1.-uTreffer)*2.)*5.,2.))*uTreffer;
          float schwach=smoothstep(.55,.08,uKraft); float flackern=1.-schwach*.35*(.5+.5*sin(uZeit*38.));
          vec3 f=mix(uFarbe,vec3(4.6,.5,.25),schwach*.75); f=mix(f,vec3(5.,3.6,1.5),uPerfekt);
          float glanz=pow(max(dot(normalize(vN),normalize(vec3(-.45,.65,.6))),0.),26.);
          float a=(rand*1.05+linie*(.34+.5*rand+.75*welle)+welle*.42+.05)*flackern;
          vec3 c=f*a+vec3(3.,2.7,2.4)*glanz*.35+f*uTreffer*uTreffer*.22;
          // Deckt etwas ab, damit die Farbe auch vor hellem Himmel satt bleibt
          gl_FragColor=vec4(c*uAn*.42,clamp(a*1.15+.10,0.,.88)*uAn);
        }`,
    }));
    this.netz.layers.set(EBENE_WEICH);
    this.netz.renderOrder = 72;
    this.netz.position.y = mitte;
    this.netz.visible = false;
  }

  /** `x`, `y` zeigen von der Mitte zum Einschlag. */
  treffer(x: number, y: number, perfekt: boolean): void {
    this.u.uTreffer.value = 1;
    if (perfekt) {
      this.u.uPerfekt.value = 1;
      this.u.uAn.value = 1;
    }
    this.u.uOrt.value.set(x, y, 0.55).normalize();
  }

  weg(): void { this.u.uAn.value = 0; }

  schritt(dt: number, an: boolean, kraft: number): void {
    const u = this.u;
    u.uAn.value += ((an ? 1 : 0) - u.uAn.value) * (1 - Math.exp(-dt * (an ? 38 : 16)));
    u.uTreffer.value = Math.max(0, u.uTreffer.value - dt * 3.4);
    u.uPerfekt.value = Math.max(0, u.uPerfekt.value - dt * 3);
    u.uKraft.value = kraft;
    const ziel = 0.60 + 0.52 * Math.sqrt(kraft);
    this.groesse += (ziel - this.groesse) * (1 - Math.exp(-dt * 18));
    // Ploppt beim Öffnen auf und gibt beim Treffer nach
    const g = this.gross * this.groesse * (0.8 + 0.2 * u.uAn.value) * (1 - 0.07 * u.uTreffer.value * u.uTreffer.value);
    this.netz.scale.set(g, g * 1.04, g);
    this.netz.visible = u.uAn.value > 0.02;
  }
}
