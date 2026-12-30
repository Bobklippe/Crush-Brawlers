import { Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry, ShaderMaterial } from 'three';
import { mischung } from './effekte';
import { gemeinsam } from './licht';

/**
 * Was der Regen auf dem Dachgarten anrichtet: Er spritzt auf, wo eine Fläche ist, zieht Ringe durch die Pfützen und läuft über Kanten und
 * Rinne ab. Überzeugend wird Regen durch das, was er trifft, nicht durch seine Fäden. Unter den Gerüsten bleibt es trocken.
 * Alles rechnet die Grafikkarte aus Zeit und Zufall, der Prozessor tut nichts.
 */
const KOPF = /* glsl */ `attribute vec4 aD; varying vec2 vU; varying float vA; varying float vT; uniform float uZeit,uBoe,uNass;
  float wuerfel(float n){ return fract(sin(n)*43758.5453); }
  // Ein zufälliger Punkt auf Dach (vorn dichter) oder Gerüst. y<0 heißt: Hier kommt kein Regen hin
  vec3 treffer(float nr,float s){ float a=wuerfel(nr*12.99+s*78.2), b=wuerfel(nr*39.35+s*11.1), c=wuerfel(nr*7.13+s*51.7);
    if(c<.30) return vec3((c<.15?-4.8:4.8)+(a*2.-1.)*2.05,3.11,mix(-1.0,1.18,b));
    float x=(a*2.-1.)*8.9, z=mix(-4.2,2.15,sqrt(b)); return vec3(x,abs(abs(x)-4.8)<1.9&&z>-1.2&&z<.9?-99.:.01,z); }`;

export function aufschlag(meiste: number): Group {
  const g = new Group(), uniforms = { uZeit: gemeinsam.uZeit, uBoe: gemeinsam.uBoe, uNass: gemeinsam.uNass };
  const netz = (geo: PlaneGeometry, zahl: number, vertexShader: string, fragmentShader: string): void => {
    const i = new InstancedBufferGeometry(), d = new Float32Array(zahl * 4).map(() => Math.random());
    i.index = geo.index; i.setAttribute('position', geo.getAttribute('position')); i.setAttribute('uv', geo.getAttribute('uv'));
    i.setAttribute('aD', new InstancedBufferAttribute(d, 4)); i.instanceCount = zahl;
    const m = new Mesh(i, new ShaderMaterial({ ...mischung, uniforms, vertexShader: KOPF + vertexShader, fragmentShader: `varying vec2 vU; varying float vA; varying float vT; ${fragmentShader}` }));
    m.frustumCulled = false; m.renderOrder = 74; g.add(m);
  };
  const [spritzer, ringe, laeufe] = mengen(meiste);
  // Krone aus vier Tropfen, die auseinanderfliegen und zurückfallen
  netz(new PlaneGeometry(1, 1), spritzer!, /* glsl */ `
    void main(){ float takt=uZeit*mix(2.6,3.8,aD.x)+aD.y*9., nr=floor(takt); vT=fract(takt); vec3 p=treffer(nr,aD.z);
      float st=abs(uBoe), g=mix(.22,.40,wuerfel(nr+aD.w*31.)); vU=vec2(position.x*2.,position.y+.5);
      vA=smoothstep(.12+.6*aD.w,.3+.6*aD.w,st)*step(0.,p.y)*.62; vec4 e=viewMatrix*vec4(p,1.); e.xy+=vec2(position.x*g*1.5+uBoe*vU.y*g*.5,vU.y*g); gl_Position=projectionMatrix*e*step(.001,vA); }`,
  /* glsl */ `void main(){ float a=0.; for(int i=0;i<4;i++){ float s=float(i)-1.5; vec2 q=vec2(s*.42*vT+s*.06,(2.9-abs(s)*.55)*vT*(1.-vT)*1.15); vec2 v=normalize(vec2(s*.42,(2.9-abs(s)*.55)*(1.-2.*vT)*1.15+.001)), d=vU-q; float r=mix(.085,.035,vT); a+=smoothstep(1.,.2,length(vec2(dot(d,v)*.38,dot(d,vec2(-v.y,v.x))))/r)*.8; }
    a+=smoothstep(.7*vT+.12,.0,abs(vU.x))*smoothstep(.07,.0,abs(vU.y-.03))*(1.-vT)*.8; a=min(a,1.)*vA*(1.-vT*vT*.6); if(a<.01) discard; gl_FragColor=vec4(vec3(.85,1.08,1.6)*a,a*.35); }`);
  // Ringe liegen flach auf dem Boden, bei nachlassendem Regen tropft es noch eine Weile
  netz(new PlaneGeometry(1, 1), ringe!, /* glsl */ `
    void main(){ float takt=uZeit*mix(1.1,1.7,aD.x)+aD.y*9., nr=floor(takt); vT=fract(takt); vec3 p=treffer(nr,aD.z); vU=uv*2.-1.;
      float da=max(abs(uBoe),uNass*.34), g=mix(.45,1.0,wuerfel(nr+aD.w*17.)); vA=smoothstep(.1+.6*aD.w,.25+.6*aD.w,da)*step(0.,p.y)*.95;
      gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(position.x*g,.006,position.y*g),1.)*step(.001,vA); }`,
  /* glsl */ `void main(){ float l=length(vU), r=vT*.9, a=smoothstep(.13,.0,abs(l-r))+.5*smoothstep(.10,.0,abs(l-r*.55)); a*=(1.-vT)*vA; if(a<.01) discard; gl_FragColor=vec4(vec3(.85,1.,1.45)*a,a*.35); }`);
  // Wasser läuft an festen Stellen über die Kante der Gerüste und die Rinne, zuletzt tropft es nur noch
  netz(new PlaneGeometry(1, 1), laeufe!, /* glsl */ `
    void main(){ float unten=step(.45,aD.y); vec3 o=unten>.5?vec3((aD.x*2.-1.)*9.,-.52,2.42):vec3((aD.x<.5?-4.8:4.8)+(fract(aD.x*2.)*2.-1.)*2.05,3.02,1.26);
      float voll=smoothstep(.35,1.,uNass), dauer=mix(1.5,.72,voll), takt=(uZeit+aD.z*7.)/dauer; vT=fract(takt); float t=vT*dauer, fall=4.9*t*t, l=mix(.10,.62,voll)*(.35+t);
      vU=vec2(uv.x*2.-1.,uv.y); vA=smoothstep(.05+.75*aD.w,.2+.75*aD.w,uNass)*mix(.45,.6,voll)*(unten>.5?smoothstep(.72,.35,t):step(fall,3.02));
      vec4 e=viewMatrix*vec4(o+vec3(uBoe*t*t*2.2,-fall,.0),1.); e.xy+=vec2(position.x*mix(.03,.05,voll)-uBoe*position.y*l*.3,position.y*l); gl_Position=projectionMatrix*e*step(.001,vA); }`,
  /* glsl */ `void main(){ float a=(1.-vU.x*vU.x)*smoothstep(0.,.25,vU.y)*smoothstep(1.,.35,vU.y)*vA; gl_FragColor=vec4(vec3(.95,1.15,1.6)*a,a*.45); }`);
  return g;
}

const mengen = (regen: number): number[] => [Math.round(regen * 0.45), Math.round(regen * 0.22), 24 + (regen >> 4)];
/** Wie viel davon die Qualitätsstufe zeigt. */
export function platsche(g: Group, regen: number): void {
  mengen(regen).forEach((n, i) => { ((g.children[i] as Mesh).geometry as InstancedBufferGeometry).instanceCount = n; });
}
