import { RUHIG } from './licht';
import { STERNE } from './nachthimmel';

/**
 * Himmel über dem Trägerschiff: schwarzes All, darunter riesig die Erde mit echten Küsten, Wolken und dünner Lufthülle.
 * `uSonne2` ist Ort (x, y) und Stärke der aufgehenden Sonne, `uRoll` die Schräglage.
 */
export const ERDHIMMEL = /* glsl */ `
varying vec3 vR; ${RUHIG}
uniform sampler2D uPinsel, uErde; uniform float uZeit, uRoll; uniform vec3 uSonne2;
${STERNE}
void main(){
  vec3 R=normalize(vR); float co=cos(uRoll), si=sin(uRoll); R.xy=mat2(co,si,-si,co)*R.xy;
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.)); vec2 q=vec2(az*cos(el*.8),el);
  vec3 c=vec3(.0022,.0028,.0075), S=normalize(vec3(uSonne2.xy,-1.));
  float p=texture2D(uPinsel,vec2(az*.8,el*1.7)).r, band=exp(-pow(dot(R,normalize(vec3(.5,-.8,.1))),2.)*22.);
  c+=(vec3(.030,.030,.075)+vec3(.09,.06,.05)*smoothstep(.45,.7,p))*band*.8;
  c+=(sterne(q*34.,.14,.030)*3.6+sterne(q*62.+9.,.30,.055)*2.2+sterne(q*120.+31.,.34+band*.4,.10)*1.5)*(1.-.75*uSonne2.z);
  // Der Mond zieht ab und zu vorbei
  vec2 M=vec2(-.75+fract(uZeit/150.+.42)*1.5,.33), m=q-M; float dm=length(m);
  if(dm<.030){ vec2 u=m/.030; float z=sqrt(max(1.-dot(u,u),0.)); c=vec3(.62,.61,.58)*(.65+.7*texture2D(uPinsel,u*.25+.3).r)*clamp(dot(vec3(u,z),vec3(-.6,.45,.66)),.02,1.)*1.3; }
  // Die Erde: Kugel unter dem Schiff, der Blick geht über ihren Rand hinaus
  vec3 E=vec3(-.095,-.864,-1.037); float ab=dot(E,E), nah=dot(R,E), k=nah*nah-ab+1., tief=sqrt(max(ab-nah*nah,0.));
  if(k>0.){
    vec3 N=normalize(R*(nah-sqrt(k))-E);
    // Sie dreht sich langsam unter dem Schiff durch, Europa und Afrika zuerst
    vec3 P=-normalize(E), T=normalize(vec3(.16,0.,-1.)-P*dot(vec3(.16,0.,-1.),P)), A=.22*P+.975*T, F=.975*P-.22*T, O=cross(A,F);
    float br=asin(clamp(dot(N,A),-1.,1.)), la=atan(dot(N,O),dot(N,F))+uZeit*.004+.20; vec2 uv=vec2(la/6.28318+.5,br/3.14159+.5);
    vec3 karte=texture2D(uErde,uv).rgb; float f=texture2D(uPinsel,uv*vec2(9.,5.)).r, g=texture2D(uPinsel,uv*vec2(23.,13.)).r, land=smoothstep(.42,.58,karte.r+(g-.5)*.10);
    vec3 wald=mix(vec3(.030,.150,.030),vec3(.165,.225,.050),f), wueste=mix(vec3(.34,.180,.055),vec3(.50,.310,.120),g), meer=mix(vec3(.004,.040,.170),vec3(.008,.095,.27),f);
    vec3 e=mix(meer,mix(wald,wueste,smoothstep(.2,.75,karte.g+(f-.5)*.4)),land);
    e+=vec3(.02,.13,.17)*smoothstep(.22,.45,karte.r)*(1.-land)*.6;
    e=mix(e,vec3(.80,.86,.92),smoothstep(1.10,1.25,abs(br)+(f-.5)*.2));
    // Wolken in Bändern und Wirbeln, mit Schatten auf dem Boden
    vec2 wu=uv+vec2(uZeit*.0004,0.), wirbel=vec2(texture2D(uPinsel,wu*vec2(3.,2.)).r,texture2D(uPinsel,wu*vec2(2.,3.)+.4).r)*.09;
    float w1=texture2D(uPinsel,(wu+wirbel)*vec2(6.,7.)).r, w2=texture2D(uPinsel,(wu+wirbel*.6)*vec2(17.,21.)).r, w4=texture2D(uPinsel,(wu+wirbel*.4)*vec2(47.,53.)).r,
      feld=smoothstep(.42,.60,texture2D(uPinsel,wu*vec2(2.3,3.1)+.7).r), wo=smoothstep(.50,.62,w1*.46+w2*.32+w4*.22+.03*sin(br*9.)+feld*.10-.035);
    e*=1.-.40*smoothstep(.50,.66,texture2D(uPinsel,(wu+wirbel+vec2(.004,-.003))*vec2(6.,7.)).r); float w3=texture2D(uPinsel,(wu+wirbel+vec2(-.003,.0025))*vec2(6.,7.)).r;
    e=mix(e,mix(vec3(.42,.52,.72),vec3(1.02,1.0,.97),smoothstep(-.05,.07,w1-w3+(w2-.5)*.18)),wo*.92);
    float glanz=pow(max(dot(reflect(R,N),normalize(vec3(-.45,.75,-.5))),0.),22.); e+=vec3(.20,.18,.14)*glanz*(1.-land)*(1.-wo);
    float rand=1.-max(dot(N,-R),0.); e=e*mix(.95,1.12,uSonne2.z)+vec3(.07,.25,.82)*pow(rand,6.)*.80+vec3(.004,.012,.038);
    // Direkt unter dem Schiff liegt die Erde schon im Abendschatten, so bleiben Deck und Kämpfer klar davor
    float dunkel=smoothstep(-.02,-.30,R.y)*(1.-.35*uSonne2.z); e=mix(e,e*vec3(.20,.27,.46)+vec3(.004,.010,.030),dunkel*.85);
    // In der Dämmerung gehen auf dem Land die Lichter der Städte an
    e+=vec3(1.5,.85,.32)*land*(1.-wo)*dunkel*smoothstep(.60,.78,texture2D(uPinsel,uv*vec2(61.,37.)).r)*smoothstep(.48,.66,f)*1.2;
    c=mix(e,vec3(.24,.52,1.05),smoothstep(.90,1.,rand)*.80);
  } else {
    // Lufthülle: hauchdünn und strahlend blau, bei Sonnenaufgang glüht sie
    float h=tief-1.; vec3 luft=mix(vec3(.22,.55,1.35),vec3(2.6,1.15,.40),uSonne2.z*exp(-pow(length(R.xy-S.xy)*1.9,2.)));
    c+=luft*(exp(-h*55.)*1.1+exp(-h*14.)*.16);
  }
  // Die Sonne
  float ds=length(R-S); vec2 ws=R.xy-S.xy; float w=atan(ws.y,ws.x);
  c+=(vec3(16.,12.,7.)*smoothstep(.036,.028,ds)+vec3(2.4,1.4,.6)*exp(-ds*15.)+vec3(.42,.20,.07)*exp(-ds*3.6)+vec3(1.4,1.1,.7)*exp(-ds*7.)*pow(abs(sin(w*3.+.5)),18.))*uSonne2.z;
  gl_FragColor=vec4(ruhig(min(c,vec3(30.)),.9),1.);
}`;
