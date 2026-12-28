import { RUHIG } from './licht';

/** Sterne als GLSL: `sterne(ort, dichte, groesse)` und zwei Zufallszahlen. Braucht `uZeit`. */
export const STERNE = /* glsl */ `float h(float n){ return fract(sin(n)*43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
// Ein Stern je Zelle, manche fehlen. Jeder funkelt in seinem eigenen Takt und hat seine eigene Farbe
vec3 sterne(vec2 q,float dichte,float gr){
  vec2 z=floor(q), f=fract(q)-.5; float a=h2(z), b=h2(z+7.3), c=h2(z+19.1);
  if(a>dichte) return vec3(0.);
  float d=length(f-(vec2(b,c)-.5)*.5), hell=pow(b,5.)*1.7+.16, r=gr*(.45+hell*.55);
  float funkeln=.72+.28*sin(uZeit*(1.5+c*4.)+a*90.);
  vec3 t=mix(vec3(.62,.78,1.5),vec3(1.5,1.05,.68),smoothstep(.55,.95,c));
  return t*hell*funkeln*smoothstep(.5,.36,max(abs(f.x),abs(f.y)))*(smoothstep(r,0.,d)*2.4+.30*pow(max(1.-d/(r*3.4),0.),2.)*step(.55,hell));
}
`;

/** Sternennacht über dem Leuchtturm: Milchstraße, großer Mond, Nordlicht, Sternschnuppen und mondbeschienene Wolken. */
export const NACHTHIMMEL = /* glsl */ `
varying vec3 vR; ${RUHIG}
uniform sampler2D uWolken, uPinsel; uniform float uZeit, uWeg, uBlitz, uBlitzArt; uniform vec3 uSonneHimmel, uBlitzOrt, uDunstWarm, uDunstKalt;
${STERNE}vec3 wolke(vec2 uv){
  float y=clamp(uv.y,0.004,0.996);
  return vec3(texture2D(uWolken,vec2(uv.x,(y+2.)/3.)).r,texture2D(uWolken,vec2(uv.x,(y+1.)/3.)).r,texture2D(uWolken,vec2(uv.x,y/3.)).r)*step(uv.y,0.99);
}
void main(){
  vec3 R=normalize(vR);
  float az=atan(R.x,-R.z), el=asin(clamp(R.y,-1.,1.));
  float maz=atan(uSonneHimmel.x,-uSonneHimmel.z), mel=asin(uSonneHimmel.y);
  vec2 m=vec2((az-maz)*cos(el),el-mel); float dm=length(m);
  float p=texture2D(uPinsel,vec2(az*1.3,el*3.2)).r-.5, e=el+p*.05, nah=exp(-dm*2.1);
  vec3 c=mix(vec3(.050,.135,.235),vec3(.022,.052,.165),smoothstep(-.02,.24,e));
  c=mix(c,vec3(.010,.018,.082),smoothstep(.18,.80,e));
  c+=vec3(.030,.065,.14)*nah;
  // Milchstraße: ein schräges Band mit dunklen Staubwolken
  float quer=dot(R,normalize(vec3(.62,.60,.36))), n=texture2D(uPinsel,vec2(az*.8,el*1.3)).r, n2=texture2D(uPinsel,vec2(az*2.1+.4,el*2.8)).r;
  float band=exp(-quer*quer*34.)*smoothstep(.02,.30,el), staub=smoothstep(.34,.66,n*.6+n2*.4);
  c+=mix(vec3(.10,.10,.30),vec3(.38,.24,.40),exp(-quer*quer*190.))*band*staub*.95;
  // Nordlicht über dem Meer, wie ein Vorhang gefaltet
  float falte=az*3.2+sin(az*5.+uZeit*.11)*.5+sin(az*11.-uZeit*.17)*.16, saum=.13+.045*sin(falte*1.7+uZeit*.06)+.02*sin(falte*4.1);
  float vorhang=smoothstep(saum-.012,saum+.02,el)*exp(-max(el-saum,0.)*8.5)*(.45+.55*texture2D(uPinsel,vec2(falte*.42,uZeit*.006)).r)*(.55+.45*sin(falte*15.+p*4.));
  vorhang*=smoothstep(-.15,.30,az-maz-.18)*smoothstep(1.55,.95,az-maz);
  c+=mix(vec3(.07,.62,.36),vec3(.34,.14,.62),smoothstep(.02,.24,el-saum))*max(vorhang,0.)*.62;
  // Sterne in zwei Größen, dichter in der Milchstraße, blasser am Mond und am Horizont
  float frei=smoothstep(.015,.16,el)*(1.-exp(-dm*5.)*.92);
  vec2 q=vec2(az*cos(el*.8),el);
  c+=(sterne(q*46.,.30+band*.3,.095)*1.5+sterne(q*105.+31.,.34+band*.45,.13)*.62)*frei;
  // Sternschnuppe, alle paar Sekunden an anderer Stelle
  float takt=uZeit/6.5, nr=floor(takt), l=fract(takt)*7.;
  if(l<1.&&h(nr)>.25){ vec2 a=vec2(maz+.12+h(nr+3.)*.75,.30+h(nr+5.)*.20), r=normalize(vec2(-1.,-.42-.3*h(nr+9.))); vec2 s=q-a-r*l*.34; float lang=dot(s,-r), ab=abs(dot(s,vec2(-r.y,r.x)));
    c+=vec3(1.6,1.9,2.6)*smoothstep(.0028,.0,ab)*smoothstep(.15,.0,lang)*step(0.,lang)*sin(l*3.1416)*1.6; }
  // Mond mit Meeren und Kratern
  float r=.066, scheibe=smoothstep(r,r-.0035,dm); vec2 mu=m/r;
  float flecken=texture2D(uPinsel,mu*.16+.31).r*.65+texture2D(uPinsel,mu*.42+.7).r*.35;
  vec3 mond=mix(vec3(.62,.80,1.10),vec3(1.75,1.80,1.72),smoothstep(.34,.60,flecken))*(1.-.30*dot(mu,mu));
  float klar=1.;
  c=mix(c,mond,scheibe);
  c+=vec3(.42,.62,1.05)*(exp(-max(dm-r,0.)*20.)*.42+exp(-dm*4.2)*.09)*(1.-scheibe);
  c+=vec3(.20,.26,.36)*smoothstep(.012,.0,abs(dm-.215))*.18;
  float blitzNah=uBlitz*exp(-dot((R-uBlitzOrt)*vec3(4.6,5.6,4.6),(R-uBlitzOrt)*vec3(4.6,5.6,4.6)));
  // Wolkenbänke tief über dem Meer, vom Mond gesäumt
  for(int i=0;i<2;i++){
    vec2 uv=i==0?vec2(az*.78+.62-uWeg*.00022,(el+.045)*3.7):vec2(az*.50+.33-uWeg*.0005,(el+.085)*2.7);
    uv+=(texture2D(uPinsel,uv*vec2(5.,2.5)+uZeit*.0012).rg-.5)*.0045;
    vec3 w=wolke(uv); float A=smoothstep(.10,1.,w.z)*(i==0?.80:.90);
    float st=texture2D(uPinsel,uv*vec2(9.,4.5)).r-.5, hoehe=clamp(uv.y*1.7,0.,1.);
    vec3 wc=mix(vec3(.045,.085,.19),vec3(.24,.40,.72),nah)*w.x*w.x*(1.+st*.5)+mix(vec3(.016,.030,.085),vec3(.030,.052,.13),nah)*w.y*(1.+st*.35);
    wc+=vec3(.55,.80,1.25)*A*(1.-A)*4.*exp(-dm*6.);
    wc+=vec3(.02,.16,.13)*(1.-w.y)*max(0.,1.-hoehe)*A;
    wc+=mix(vec3(1.3,1.45,3.),vec3(1.7,1.5,2.9),h(uBlitzArt))*blitzNah*(w.y*.9+.1)*A;
    wc=mix(wc,mix(vec3(.045,.10,.20),vec3(.16,.27,.45),nah)*A,(i==0?.50:.16)+.4*smoothstep(.12,-.02,el));
    c=c*(1.-A)+wc;
  }
  vec3 dunst=mix(uDunstKalt,uDunstWarm,clamp(pow(max(dot(R,uSonneHimmel),0.),13.)*.95+.06,0.,1.));
  c=mix(c,dunst*1.15+vec3(.012,.030,.045),smoothstep(.040,-.012,el)*.94);
  gl_FragColor=vec4(ruhig(min(c,vec3(12.)),1.),1.);
}`;
