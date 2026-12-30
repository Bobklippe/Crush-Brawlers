import { RUHIG } from './licht';
import { STERNE } from './nachthimmel';

/** Himmel über dem Traummond: schwarzes All mit hellen Sternen und Milchstraße nach dem Vorbild der Apollo-Fotos, langsam ziehende Erde, Ringplanet, Sternschnuppen und ab und zu die Sonne. */
export const MONDHIMMEL = /* glsl */ `
varying vec3 vR; ${RUHIG}
uniform sampler2D uPinsel; uniform float uZeit;
${STERNE}
vec2 bahn(float t,float hoch){ return vec2(1.15-2.3*t,-.10+hoch*sin(3.1416*t)); }
void main(){
  vec3 R=normalize(vR); float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.)); vec2 q=vec2(az*cos(el*.8),el);
  float p=texture2D(uPinsel,vec2(az*1.1,el*2.6)).r-.5, quer=dot(R,normalize(vec3(.66,-.74,.05))), laengs=dot(R,normalize(vec3(.74,.66,.0))), p2=texture2D(uPinsel,vec2(quer*1.5+uZeit*.0008,laengs*.42)).r, p3=texture2D(uPinsel,vec2(quer*3.1+.4,laengs*.95-uZeit*.0011)).r;
  // Ohne Luft ist der Himmel schwarz, bis hinunter zum Horizont. Nur ein Hauch Blau
  vec3 c=mix(vec3(.0035,.0040,.0100),vec3(.0015,.0016,.0050),smoothstep(0.,.5,el));
  // Milchstraße: schräges Band aus kaltem und warmem Sternenstaub mit dunklen Wolken darin
  float breit=exp(-quer*quer*30.), kern=exp(-quer*quer*190.), wol=p2*.6+p3*.4;
  float staub=smoothstep(.36,.62,wol), riss=smoothstep(.56,.34,texture2D(uPinsel,vec2(quer*3.6+.1,laengs*.8+.2)).r)*kern;
  c+=(vec3(.018,.025,.066)*breit*(.4+staub)+mix(vec3(.055,.055,.12),vec3(.20,.145,.10),staub)*kern*(.35+.9*staub))*(1.-riss*.6);
  c+=vec3(.10,.025,.06)*smoothstep(.60,.78,p3)*breit*.5;
  float frei=1.-riss*.7;
  // Alles zieht ganz langsam vorbei. Wenige große Sterne, dazwischen Ruhe, die feinen sammeln sich in der Milchstraße
  vec2 zug=q+vec2(uZeit*.0022,0.);
  c+=(sterne(zug*24.,.15,.042)*6.0+sterne(zug*46.+9.,.20+breit*.25,.075)*2.6+sterne(zug*110.+31.,.30+breit*.6,.13)*1.3)*frei;
  // Sonne: steigt alle anderthalb Minuten auf und blendet kurz
  float ts=fract(uZeit/96.+.30); vec2 S=bahn(clamp((ts-.05)/.5,0.,1.),.31); float da=smoothstep(.05,.12,ts)*smoothstep(.55,.48,ts), ds=length(q-S);
  c+=(vec3(2.2,2.0,1.8)*exp(-ds*26.)+vec3(.07,.068,.075)*exp(-ds*6.))*da+vec3(24.,20.,15.)*smoothstep(.040,.033,ds)*da;
  float w=atan(q.y-S.y,q.x-S.x); c+=vec3(.95,.90,.85)*exp(-ds*10.)*pow(abs(sin(w*4.+.4)),22.)*da*.8;
  // Die kleine Erde, dreht sich unter ihren Wolken
  vec2 E=vec2(-.13+.07*sin(uZeit*.011),.185+.015*sin(uZeit*.017)), m=q-E; float r=.066, d=length(m);
  if(d<r*1.02){ vec2 u=m/r; float z=sqrt(max(1.-dot(u,u),0.)); vec2 k=vec2(atan(u.x,z)+uZeit*.035,asin(clamp(u.y,-1.,1.)));
    float land=smoothstep(.50,.56,texture2D(uPinsel,k*vec2(.23,.34)+.13).r*.7+texture2D(uPinsel,k*vec2(.7,.9)).r*.3), wo=smoothstep(.52,.68,texture2D(uPinsel,k*vec2(.42,.95)+vec2(uZeit*.003,.6)).r);
    vec3 e=mix(vec3(.05,.24,.72),mix(vec3(.16,.44,.16),vec3(.52,.42,.18),smoothstep(.2,.7,abs(k.y+.2))),land); e=mix(e,vec3(.95,1.,1.08),max(wo,smoothstep(1.12,1.3,abs(k.y))));
    float l=clamp(dot(vec3(u,z),normalize(vec3(.62,.45,.55)))*1.25+.12,0.,1.); e=e*(l*1.65+.045)+vec3(.25,.55,1.2)*pow(1.-z,2.6)*(.25+l); c=mix(c,e,smoothstep(r*1.01,r*.985,d)); }
  c+=vec3(.16,.38,.95)*exp(-max(d-r,0.)*24.)*.36*step(r,d);
  // Ringplanet in Bonbonfarben
  vec2 P=vec2(.56,.215+.015*sin(uZeit*.02)), n=q-P; n=mat2(.94,-.34,.34,.94)*n; float pr=.040, pd=length(n), ring=length(n*vec2(1.,3.6));
  float r1=smoothstep(.052,.055,ring)*smoothstep(.088,.083,ring)*(.55+.45*sin(ring*420.)); bool vorn=n.y<0.;
  if(!vorn) c=mix(c,vec3(1.05,.72,.42),r1*.8);
  if(pd<pr){ vec2 u=n/pr; float z=sqrt(max(1.-dot(u,u),0.)); vec3 e=mix(vec3(.95,.42,.50),vec3(1.05,.74,.44),smoothstep(-.3,.3,sin(u.y*9.+p*2.))); c=mix(c,e*(clamp(dot(vec3(u,z),normalize(vec3(.5,.5,.6))),0.,1.)*1.1+.06),smoothstep(pr,pr*.96,pd)); }
  if(vorn) c=mix(c,vec3(1.15,.80,.48),r1*.8);
  // Sternschnuppen, mal einzeln, mal zwei kurz hintereinander
  for(int i=0;i<2;i++){ float takt=uZeit/(5.1+float(i)*2.3)+float(i)*.37, nr=floor(takt)+float(i)*50., l=fract(takt)*6.; if(l<1.&&h(nr)>.2){
    vec2 a=vec2(-.8+h(nr+3.)*1.9,.20+h(nr+5.)*.30), g=normalize(vec2(-1.,-.35-.4*h(nr+9.))), s=q-a-g*l*.42; float lang=dot(s,-g), ab=abs(dot(s,vec2(-g.y,g.x)));
    c+=mix(vec3(1.7,1.9,2.8),vec3(2.8,1.7,2.2),h(nr+1.))*smoothstep(.0032,.0,ab)*smoothstep(.19,.0,lang)*step(0.,lang)*sin(l*3.1416)*1.7; } }
  gl_FragColor=vec4(ruhig(min(c,vec3(30.)),1.),1.);
}`;
