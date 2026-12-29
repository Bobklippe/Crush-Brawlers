import { Color, Vector3 } from 'three';
import { TAG } from '../regeln/burg';

const ZYKLUS = TAG.hell + TAG.daemmert + TAG.nacht;
import { gemeinsam, RUHIG, SONNE_HIMMEL } from './licht';
import { STERNE } from './nachthimmel';

/** Farben und Gestirne des Burghimmels. `Burgtageszeit` stellt sie, der Himmel und das Licht lesen sie. */
export const burgzeit = {
  uZenit: { value: new Color() }, uMitte: { value: new Color() }, uHorizont: { value: new Color() }, uWolkenhell: { value: new Color() }, uWolkendunkel: { value: new Color() },
  /** Winkel zur Seite, Höhe, Stärke. */
  uSonnenort: { value: new Vector3() }, uMondort: { value: new Vector3(0.33, 0.235, 0) },
  uNachtanteil: { value: 0 },
};

type Rgb = readonly [number, number, number];
interface Stimmung { um: number; sonne: Rgb; himmel: Rgb; boden: Rgb; rand: Rgb; warm: Rgb; kalt: Rgb; zenit: Rgb; mitte: Rgb; horizont: Rgb; hell: Rgb; dunkel: Rgb; nacht: number }
const MORGENROT = { sonne: [2.3, 1.10, 0.62], himmel: [0.20, 0.20, 0.42], boden: [0.17, 0.10, 0.13], rand: [2.9, 1.45, 0.95], warm: [1.05, 0.46, 0.32], kalt: [0.20, 0.17, 0.32], zenit: [0.10, 0.20, 0.52], mitte: [0.62, 0.34, 0.50], horizont: [1.65, 0.72, 0.36], hell: [2.0, 0.85, 0.62], dunkel: [0.36, 0.22, 0.42], nacht: 0 } as const;
const NACHT = { sonne: [0.52, 0.82, 1.50], himmel: [0.105, 0.17, 0.42], boden: [0.05, 0.085, 0.13], rand: [0.9, 1.6, 3.0], warm: [0.13, 0.22, 0.36], kalt: [0.030, 0.060, 0.125], zenit: [0.010, 0.022, 0.085], mitte: [0.030, 0.070, 0.19], horizont: [0.11, 0.20, 0.34], hell: [0.34, 0.50, 0.80], dunkel: [0.022, 0.040, 0.095], nacht: 1 } as const;
/** Ein ganzer Tag, vom Sonnenaufgang bis zum nächsten. Dazwischen wird gemischt. */
const TAGESLAUF: readonly Stimmung[] = [
  { um: 0, ...MORGENROT },
  { um: 420, sonne: [2.25, 1.62, 1.02], himmel: [0.22, 0.30, 0.52], boden: [0.15, 0.13, 0.11], rand: [2.4, 1.8, 1.2], warm: [0.85, 0.62, 0.42], kalt: [0.21, 0.30, 0.46], zenit: [0.09, 0.28, 0.72], mitte: [0.36, 0.56, 0.84], horizont: [1.18, 0.86, 0.60], hell: [1.75, 1.42, 1.10], dunkel: [0.46, 0.46, 0.62], nacht: 0 },
  { um: 1150, sonne: [2.45, 2.02, 1.38], himmel: [0.20, 0.33, 0.62], boden: [0.14, 0.16, 0.11], rand: [2.0, 1.95, 1.7], warm: [0.46, 0.62, 0.72], kalt: [0.17, 0.33, 0.50], zenit: [0.045, 0.21, 0.68], mitte: [0.13, 0.42, 0.95], horizont: [0.50, 0.76, 1.02], hell: [1.15, 1.20, 1.25], dunkel: [0.36, 0.50, 0.74], nacht: 0 },
  { um: 1850, sonne: [2.4, 1.62, 0.86], himmel: [0.21, 0.28, 0.52], boden: [0.17, 0.13, 0.11], rand: [2.7, 1.8, 0.95], warm: [1.0, 0.66, 0.36], kalt: [0.28, 0.32, 0.48], zenit: [0.06, 0.20, 0.60], mitte: [0.42, 0.48, 0.70], horizont: [1.35, 0.86, 0.46], hell: [2.0, 1.35, 0.85], dunkel: [0.42, 0.36, 0.52], nacht: 0 },
  { um: 2330, sonne: [2.7, 0.98, 0.34], himmel: [0.17, 0.17, 0.46], boden: [0.20, 0.08, 0.12], rand: [3.3, 1.3, 0.55], warm: [1.25, 0.40, 0.16], kalt: [0.17, 0.10, 0.28], zenit: [0.055, 0.10, 0.36], mitte: [0.68, 0.24, 0.34], horizont: [2.1, 0.68, 0.16], hell: [2.5, 0.85, 0.36], dunkel: [0.30, 0.13, 0.30], nacht: 0 },
  { um: 2500, sonne: [1.1, 0.52, 0.72], himmel: [0.14, 0.15, 0.44], boden: [0.10, 0.07, 0.14], rand: [1.7, 1.0, 1.7], warm: [0.52, 0.20, 0.30], kalt: [0.09, 0.08, 0.22], zenit: [0.025, 0.040, 0.18], mitte: [0.22, 0.12, 0.34], horizont: [0.80, 0.28, 0.32], hell: [0.85, 0.40, 0.55], dunkel: [0.10, 0.07, 0.20], nacht: 0.45 },
  { um: TAG.hell + TAG.daemmert + 60, ...NACHT },
  { um: ZYKLUS - TAG.kraeht - 60, ...NACHT },
  { um: ZYKLUS - 60, sonne: [1.25, 0.72, 0.85], himmel: [0.16, 0.17, 0.42], boden: [0.11, 0.08, 0.14], rand: [1.9, 1.2, 1.7], warm: [0.72, 0.32, 0.36], kalt: [0.13, 0.12, 0.27], zenit: [0.040, 0.080, 0.30], mitte: [0.34, 0.19, 0.42], horizont: [1.15, 0.46, 0.38], hell: [1.3, 0.60, 0.62], dunkel: [0.18, 0.12, 0.30], nacht: 0.35 },
  { um: ZYKLUS, ...MORGENROT },
];

/** Stellt Licht und Himmel auf die Uhrzeit bei mittlerer Härte (`normuhr`). Gibt zurück, wie sehr es Nacht ist (0 bis 1). */
export function stelleTageszeit(uhr: number): number {
  let i = 0;
  while (i < TAGESLAUF.length - 2 && uhr >= TAGESLAUF[i + 1]!.um) i++;
  const a = TAGESLAUF[i]!, b = TAGESLAUF[i + 1]!, r = Math.min(1, Math.max(0, (uhr - a.um) / (b.um - a.um))), t = r * r * (3 - 2 * r);
  const misch = (ziel: Color, was: 'sonne' | 'himmel' | 'boden' | 'rand' | 'warm' | 'kalt' | 'zenit' | 'mitte' | 'horizont' | 'hell' | 'dunkel') =>
    ziel.setRGB(a[was][0] + (b[was][0] - a[was][0]) * t, a[was][1] + (b[was][1] - a[was][1]) * t, a[was][2] + (b[was][2] - a[was][2]) * t);
  misch(gemeinsam.uSonnenfarbe.value, 'sonne'); misch(gemeinsam.uHimmelslicht.value, 'himmel'); misch(gemeinsam.uBodenlicht.value, 'boden');
  misch(gemeinsam.uRand.value, 'rand'); misch(gemeinsam.uDunstWarm.value, 'warm'); misch(gemeinsam.uDunstKalt.value, 'kalt');
  misch(burgzeit.uZenit.value, 'zenit'); misch(burgzeit.uMitte.value, 'mitte'); misch(burgzeit.uHorizont.value, 'horizont'); misch(burgzeit.uWolkenhell.value, 'hell'); misch(burgzeit.uWolkendunkel.value, 'dunkel');
  const nacht = a.nacht + (b.nacht - a.nacht) * t, abend = TAG.hell + TAG.daemmert;
  burgzeit.uNachtanteil.value = nacht;
  // Die Sonne zieht im Bogen von links nach rechts und bleibt so tief, dass man sie sieht
  const lauf = uhr > ZYKLUS - TAG.kraeht ? (uhr - ZYKLUS) / abend : uhr / (abend - 60), s = burgzeit.uSonnenort.value;
  s.set(-0.60 + 1.16 * lauf, 0.012 + 0.21 * Math.sin(Math.PI * Math.min(1.1, Math.max(-0.1, lauf))), Math.max(0, 1 - nacht * 1.6) * (1 - 0.72 * Math.sin(Math.PI * Math.min(1, Math.max(0, lauf)))));
  const m = burgzeit.uMondort.value, n = (uhr - abend) / TAG.nacht;
  // Er steht im großen Kirchenfenster, wie auf den Bildern der Romantiker
  m.set(-0.015 - 0.12 * n, 0.095 + 0.045 * Math.sin(Math.PI * Math.min(1, Math.max(0, 0.1 + n * 0.8))), nacht);
  const g = nacht > 0.5 ? m : s;
  SONNE_HIMMEL.set(Math.sin(g.x) * Math.cos(g.y), Math.sin(Math.max(0.03, g.y)), -Math.cos(g.x) * Math.cos(g.y)).normalize();
  return nacht;
}

/** Himmel über der Burgruine: Morgenrot, blauer Mittag, Abendglut, Sternennacht mit großem Mond im Dunst. */
export const BURGHIMMEL = /* glsl */ `
varying vec3 vR; ${RUHIG}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uNachtanteil; uniform vec3 uZenit, uMitte, uHorizont, uWolkenhell, uWolkendunkel, uSonnenort, uMondort, uDunstWarm, uDunstKalt;
${STERNE}vec3 wolke(vec2 uv){
  float y=clamp(uv.y,0.004,0.996);
  return vec3(texture2D(uWolken,vec2(uv.x,(y+2.)/3.)).r,texture2D(uWolken,vec2(uv.x,(y+1.)/3.)).r,texture2D(uWolken,vec2(uv.x,y/3.)).r)*step(uv.y,0.99);
}
void main(){
  vec3 R=normalize(vR);
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.));
  float p=texture2D(uPinsel,vec2(az*1.3,el*3.2)).r-.5, e=el+p*.04;
  vec2 zs=vec2(az-uSonnenort.x,el-uSonnenort.y); float ds=length(zs*vec2(1.,1.2));
  vec2 zm=vec2((az-uMondort.x)*cos(el),el-uMondort.y); float dm=length(zm);
  float seite=mix(.55,1.,exp(-abs(zs.x)*1.3)*uSonnenort.z+uNachtanteil*.6);
  vec3 c=mix(uHorizont*seite,uMitte,smoothstep(-.02,.19,e)); c=mix(c,uZenit,smoothstep(.10,.52,e));
  // Sterne und ein Band der Milchstraße
  if(uNachtanteil>.02){
    vec2 q=vec2(az,el*1.15); float band=exp(-pow((el-.34+az*.38)*4.2,2.))*(.55+.9*texture2D(uPinsel,vec2(az*.8,el*1.6)).r);
    vec3 st=sterne(q*46.,.30+.22*band,.16)+sterne(q*88.+9.1,.24+.34*band,.20)*.6;
    c+=(st*1.15+vec3(.10,.10,.24)*band*.75)*uNachtanteil*smoothstep(.02,.20,el)*smoothstep(.07,.16,dm);
  }
  // Sonne: Scheibe, Hof und Glut
  c+=(uWolkenhell*exp(-ds*5.)*.55+uWolkenhell*exp(-ds*15.)*1.1)*uSonnenort.z;
  // Mond mit Meeren und Hof im Dunst
  float scheibe=smoothstep(.0535,.0505,dm);
  if(uMondort.z>.01){
    float meer=smoothstep(.40,.66,texture2D(uPinsel,zm*5.5+.31).r*.6+texture2D(uPinsel,zm*13.+.7).r*.4), kugel=sqrt(max(0.,1.-dm*dm/.0029));
    vec3 mond=mix(vec3(1.75,1.72,1.50),vec3(.92,1.0,1.10),meer)*(.62+.38*kugel);
    c=mix(c,mond,scheibe*uMondort.z);
    c+=vec3(.42,.62,.98)*(exp(-dm*7.)*.55+exp(-dm*24.)*.75)*uMondort.z*(1.-scheibe);
  }
  float klar=1.;
  // Zwei Lagen Wolken, hoch und locker am Tag, nachts silbern gerändert
  for(int i=0;i<2;i++){
    vec2 uv=i==0?vec2(az*.70+.62-uWeg*.0004,(el-.015)*1.9):vec2(az*.46+.22-uWeg*.0008,(el+.055)*1.22);
    uv+=(texture2D(uPinsel,uv*vec2(5.,2.5)+uZeit*.0012).rg-.5)*.0045;
    vec3 w=wolke(uv); float A=smoothstep(.02,.98,w.z)*mix(i==0?.42:.70,i==0?.75:.80,uNachtanteil)*(1.-.55*exp(-dm*7.)*uMondort.z);
    float nah=mix(exp(-ds*2.6)*uSonnenort.z,exp(-dm*4.5),uNachtanteil), st=texture2D(uPinsel,uv*vec2(9.,4.5)).r-.5;
    vec3 wc=uWolkenhell*w.x*w.x*(.62+.75*nah)*(1.+st*.4)+uWolkendunkel*(.55+.45*w.y)*(1.+st*.3);
    wc+=mix(uWolkenhell*1.5,vec3(1.0,1.3,1.8),uNachtanteil)*A*(1.-A)*3.*nah;
    wc=mix(wc,mix(uHorizont,uMitte,.4),smoothstep(.17,-.01,el)*.7+(i==0?.22:.05));
    A*=smoothstep(-.02,.05,el); c=mix(c,wc,A*(1.-scheibe*uMondort.z*.55)); klar*=1.-A*.7;
  }
  c+=vec3(1.)*uWolkenhell*11.*smoothstep(.034,.027,length(zs*vec2(cos(el),1.)))*(klar*.85+.15)*uSonnenort.z*smoothstep(-.02,.015,el);
  vec3 dunst=mix(uDunstKalt,uDunstWarm,.45+.5*exp(-min(ds,dm*1.4)*3.));
  c=mix(c,dunst,smoothstep(.05,-.05,el)*.92);
  gl_FragColor=vec4(ruhig(min(c,vec3(24.)),.85),1.);
}`;
