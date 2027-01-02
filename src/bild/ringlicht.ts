/**
 * Woran man jeden Kämpfer erkennt, ohne ihn einzufärben: ein gemalter Ring am Boden in seiner Farbe, der eigene größer und mit hellem Kern.
 * Vom Ring steigt Licht auf, zehn Arten zur Wahl (`ringe.ts`), für alle gleich hoch und nach oben immer durchsichtiger.
 * Am Anfang, beim Wiederkommen und im Gedränge zeigen Pfeil und Kreis kurz auf den eigenen Crush.
 */
import { AddEquation, type BufferGeometry, Color, CustomBlending, CylinderGeometry, DoubleSide, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, type Scene, ShaderMaterial } from 'three';
import { SPIELERFARBEN } from '../farben';
import { Lage, type Zustand } from '../regeln/spiel';
import { gueltigerRing } from '../ringe';
import type { FigurBild } from './figur';
import { EBENE_WEICH, gemeinsam } from './licht';

const misch = { transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor } as const;
const QUER = 'varying vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
// Die Kamera schaut fast flach: Ring und Wand stehen hinten etwas hoch, ihre vordere Hälfte läge unter dem Boden. Was darunter läge, bekommt die Tiefe
// des Bodens an dieser Stelle im Bild. So schneidet nichts den Ring an, und was davor steht, verdeckt ihn trotzdem.
// Auf buckligem Boden (Mondhügel) rückt die vordere Hälfte dazu um `vor` Meter zur Kamera, hinten nur wenig, damit die Beine davor bleiben.
const TIEFE = 'void stelle(vec4 w,float boden,float vor){ gl_Position=projectionMatrix*viewMatrix*w; vec3 c=cameraPosition, p=w.xyz; if(w.y<boden+.03&&c.y>boden+.10) p=c+(w.xyz-c)*clamp((boden+.04-c.y)/min(w.y-c.y,-.001),0.,1.); vec4 v=projectionMatrix*(viewMatrix*vec4(p,1.)+vec4(0.,0.,mix(.05,.55,smoothstep(-.1,.45,vor)),0.)); gl_Position.z=v.z/v.w*gl_Position.w; }';
const RINGQUER = `varying vec2 q; ${TIEFE} void main(){ q=uv*2.-1.; vec4 w=modelMatrix*vec4(position,1.), m=modelMatrix*vec4(position.x,0.,0.,1.); stelle(w,m.y-.03,position.z); }`;
const SOCKEL = 'a=smoothstep(.30,.0,h)*.60; l=smoothstep(.10,.0,h)*.4;';

/**
 * Höhe in Metern und Bild jeder Art. Die Höhe ist für alle Crushes gleich, gemessen an Tilda: knapp unters Knie.
 * u läuft einmal um den Ring (0..1), h von unten nach oben, gr ist der Umfang in Metern. Ergebnis: a Deckkraft, l Weißanteil, hell Helligkeit.
 * Alles, was sich um den Ring wiederholt, braucht eine ganze Zahl, sonst sieht man eine Naht.
 */
const ARTEN: readonly (readonly [hoch: number, bild: string])[] = [
  // 1 Lichtwand
  [0.40, 'a=pow(max(1.-h,0.),1.45)*(.80+.20*sin(u*25.13+uZeit*1.3)*sin(u*12.57-uZeit*.9)); a*=.86+.28*T(u*2.,h*.15-uZeit*.05); l=smoothstep(.16,.0,h)*.6;'],
  // 2 Nebel
  [0.44, 'for(int i=0;i<3;i++){ float fi=float(i), n=floor(gr*(1.9+fi*.8)), z=u*n+uZeit*(.10-.09*fi)+fi*.37, w=H(mod(floor(z),n)+fi*17.), t=uZeit*(.5+w*.4)+w*20.; vec2 d=vec2((fract(z)-.5)*gr/n/.20,(h-.20-.16*w-.07*sin(t))*hoch/(.15+.05*w)); float q=length(d)+(T(u*3.+fi*.3+uZeit*.02,h*.35-uZeit*.05)-.5)*.9; a+=smoothstep(1.,.15,q)*.50; } a=max(a*(1.-h*.75),smoothstep(.32,.0,h)*.70); l=smoothstep(.20,.0,h)*.30+a*.12;'],
  // 3 Gemalte Flammen
  [0.46, 'for(int i=0;i<2;i++){ float fi=float(i), n=floor(gr*(2.6+fi*1.3)), z=u*n+fi*.5+sin(h*3.5-uZeit*2.2+fi*2.)*.22*h, k=mod(floor(z),n), c=abs(fract(z)-.5), w=H(k+fi*31.), top=.50+.46*abs(sin(uZeit*(1.1+w)+w*40.)), s=h/top, br=.56*sqrt(max(0.,1.-s))*(1.-.25*s); float b=smoothstep(br,br-.26,c)*step(s,1.)*(1.-s*.72)*(.62+.6*T(u*3.+fi*.4,h*.4-uZeit*.22)); a=max(a,b); } a=max(a,smoothstep(.30,.0,h)*.85); l=smoothstep(.22,.0,h)*.45;'],
  // 4 Blubberblasen
  [0.50, 'a=smoothstep(.30,.0,h)*.55; l=smoothstep(.10,.0,h)*.4; for(int i=0;i<3;i++){ float fi=float(i), n=floor(gr*(3.2+fi*1.7)), z=u*n, k=floor(z), w=H(k+fi*57.), t=fract(uZeit*(.26+w*.22)+w*7.), gross=(.085-.018*fi)*(.65+.6*w)*smoothstep(0.,.25,t); vec2 d=vec2((fract(z)-.5-(w-.5)*.45-sin(t*9.+w*30.)*.07)*gr/n,(h-t*.90)*hoch); float q=length(d)/max(gross,.001), weg=1.-smoothstep(.72,.96,t); float rand=smoothstep(1.,.90,q)*smoothstep(.45,.95,q), glanz=smoothstep(.34,.10,length(d/max(gross,.001)-vec2(-.34,.38))); float b=max(max(rand*.95,smoothstep(1.,.9,q)*.26),glanz)*weg; l=mix(l,max(glanz,rand*.25),step(a,b)); a=max(a,b); }'],
  // 5 Polarlicht
  [0.50, 'float q=u+.018*sin(u*18.85+uZeit*1.1)+.010*sin(u*43.98-uZeit*1.7), s=T(q*6.,.31+uZeit*.012)*.6+T(q*12.,.77-uZeit*.02)*.4, top=.50+.50*sin(u*12.57+uZeit*.8)*sin(u*18.85-uZeit*.55); s=smoothstep(.40,.62,s); a=(.16+1.05*s)*smoothstep(top*.55+.45,.0,h)*pow(max(1.-h,0.),.65); l=smoothstep(.14,.0,h)*.5+s*.22;'],
  // 6 Farbkrone: dicke Farbe schwappt zu Zacken hoch, von den Spitzen springen Tropfen
  [0.46, 'float n=floor(gr*3.2), z=u*n+.22*sin(uZeit*.7+u*12.57), k=mod(floor(z),n), w=H(k+11.), x=fract(z)-.5, puls=.5+.5*sin(uZeit*(1.7+w)+w*30.), top=.17+(.24+.34*w*puls+.12*puls)*pow(1.-abs(x)*2.,2.); a=smoothstep(top+.025,top-.025,h)*mix(.96,.50,h/.75); l=smoothstep(.085,.02,abs(top-h-.055))*.55+smoothstep(.05,.0,abs(x+.13*(1.-h)))*smoothstep(.02,.16,top-h)*.28; hell=mix(1.12,.72,smoothstep(-.1,.45,x)*(1.-h)); float t=fract(uZeit*(.42+.2*w)+w*9.), y=.30+.60*sin(t*3.1416), r=.032*(.7+.5*w); vec2 d=vec2(x*gr/n,(h-y)*hoch); float b=smoothstep(r,r*.78,length(d))*step(.35,w)*.88*step(top,h); l=mix(l,smoothstep(.45,.1,length(d/r-vec2(-.3,.35))),step(a,b)); a=max(a,b);'],
  // 7 Kristalle: durchsichtige Zacken mit Kanten, sie wachsen und funkeln
  [0.48, `${SOCKEL} for(int i=0;i<2;i++){ float fi=float(i), n=floor(gr*(2.4+fi*1.2)), z=u*n+fi*.5, k=mod(floor(z),n), w=H(k+fi*23.+3.), top=(.50+.48*w-.14*fi)*(.86+.14*sin(uZeit*(.9+w)+w*40.)), s=h/top, x=fract(z)-.5-(w-.5)*.22*h, br=(.19+.13*w)*(.74+.5*s)*clamp((1.-s)/.36,0.,1.), f=x/max(br,.001), b=smoothstep(br,br-.03,abs(x))*step(s,1.)*(.92-.42*s), kante=smoothstep(.16,.02,abs(f+.12)), funke=smoothstep(.10,.0,abs(fract(uZeit*.22+w*3.)*2.6-.4-s-f*.25)); if(b>a*.8){ l=kante*.26+funke*.45+smoothstep(.12,.0,h)*.3; hell=f<-.12?1.30:f>.50?.48:.80; } a=max(a,b); }`],
  // 8 Blätterwirbel: kleine Blätter taumeln im Wind um den Ring, dazu ein Hauch von Windspur
  [0.50, `${SOCKEL} for(int i=0;i<2;i++){ float v=fract(u*2.-uZeit*.30+float(i)*.5), b=smoothstep(.055,.0,abs(h-v*.90))*.42*(1.-v)*smoothstep(0.,.1,v); a=max(a,b); } for(int i=0;i<3;i++){ float fi=float(i), n=floor(gr*(2.3+.4*fi)), z=u*n-uZeit*(.55+.13*fi)+fi*.37, k=mod(floor(z),n), w=H(k+fi*41.+5.), y=.20+.25*fi+.09*sin(uZeit*1.9+w*20.), g=.55+.6*sin(uZeit*2.3+w*30.), len=.098*(.8+.4*w); vec2 d=vec2((fract(z)-.5-(w-.5)*.35)*gr/n,(h-y)*hoch); d=vec2(d.x*cos(g)+d.y*sin(g),d.y*cos(g)-d.x*sin(g)); float e=d.x/len, br=len*.60*(.52+.48*abs(cos(uZeit*(1.4+w)+w*12.)))*max(0.,1.-e*e)*(1.-.35*e), b=smoothstep(br,br-.010,abs(d.y))*step(abs(e),1.)*(1.-.28*y); if(b>a){ l=smoothstep(.008,.002,abs(d.y))*.55; hell=d.y>0.?1.25:.78; } a=max(a,b); }`],
  // 9 Sternenstaub: funkelnde Sterne steigen in einer Spirale auf
  [0.50, `${SOCKEL} for(int i=0;i<2;i++){ float v=fract(u*2.-uZeit*.16+float(i)*.5), b=smoothstep(.17,.0,abs(h-v*.95))*smoothstep(.46,.66,T(u*9.,h*1.3-uZeit*.05))*.55*(1.-v); a=max(a,b); } for(int i=0;i<3;i++){ float fi=float(i), n=floor(gr*(2.0+1.0*fi)), z=u*n-uZeit*(.20+.05*fi)+fi*.4, k=mod(floor(z),n), w=H(k+fi*29.+7.), t=fract(uZeit*(.17+.12*w)+w*11.), s=(.150-.030*fi)*(.74+.26*sin(uZeit*6.+w*50.))*smoothstep(0.,.18,t)*(1.-smoothstep(.68,1.,t))+.001; vec2 d=abs(vec2((fract(z)-.5-(w-.5)*.4)*gr/n,(h-.10-t*.78)*hoch))/s; float q=pow(d.x,.58)+pow(d.y,.58), b=max(smoothstep(1.06,.88,q),exp(-length(d)*2.6)*.5); if(b>a) l=smoothstep(.80,.25,q); a=max(a,b); }`],
  // 10 Musiknoten: sie hüpfen auf schwingenden Notenlinien um den Ring
  [0.50, `${SOCKEL} for(int i=0;i<3;i++) a=max(a,smoothstep(.030,.010,abs(h-.30-.13*float(i)-.07*sin(u*18.85-uZeit*2.)))*(.62-.13*float(i))); float n=floor(gr*1.9), z=u*n-uZeit*.24, k=mod(floor(z),n), w=H(k+13.), m=(floor(z)+.5+uZeit*.24)/n, y=.27+.15*floor(w*2.99)*.5+.07*sin(m*18.85-uZeit*2.)+.10*abs(sin(uZeit*2.6+w*20.)); vec2 d=vec2((fract(z)-.5)*gr/n,(h-y)*hoch), e=vec2(d.x*.94+d.y*.34,d.y*.94-d.x*.34); float b=smoothstep(1.,.80,length(e/vec2(.058,.041))); b=max(b,smoothstep(.013,.008,abs(d.x-.045))*step(0.,d.y)*step(d.y,.215)); float x=clamp((d.x-.045)/.075,0.,1.); b=max(b,smoothstep(.030*(1.-.6*x)+.004,.022*(1.-.6*x),abs(d.y-.195+.085*x*x+.02*x))*step(.045,d.x)*step(d.x,.120)); if(b>.3){ l=.30; hell=1.15; } a=max(a,b);`],
];

interface Satz { ring: Mesh; wand: Mesh; pfeil: Mesh; kreis: Mesh; art: number; sieht: boolean; ruf: number; eng: number; ruhe: number }
const werte = (m: Mesh) => (m.material as ShaderMaterial).uniforms;
/** So lange zeigen Pfeil und Kreis, in Sekunden. */
const RUF = 1.9;

export class Ringlicht {
  private readonly saetze: Satz[] = [];
  private readonly flach = new PlaneGeometry(1, 1);
  private readonly liegt = new PlaneGeometry(1, 1, 1, 2).rotateX(-Math.PI / 2 + 0.33);
  private readonly rohr = new CylinderGeometry(0.39, 0.39, 1, 56, 1, true).translate(0, 0.5, 0);
  constructor(private readonly szene: Scene) {}

  /** Zum Prüfen: welche Art jeder Platz trägt. */
  get arten(): number[] { return this.saetze.map((s) => s.art); }

  private netz(g: BufferGeometry, ordnung: number, stoff: ShaderMaterial): Mesh {
    const m = new Mesh(g, stoff);
    m.layers.set(EBENE_WEICH);
    m.renderOrder = ordnung;
    m.frustumCulled = m.visible = false;
    this.szene.add(m);
    return m;
  }
  private bau(farbe: Color, art: number): Satz {
    const mache = (g: BufferGeometry, ordnung: number, tief: boolean, quer: string, bild: string) => this.netz(g, ordnung, new ShaderMaterial({
      ...misch, depthTest: tief, uniforms: { f: { value: farbe }, ich: { value: 0 }, an: { value: 1 }, uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel },
      vertexShader: quer, fragmentShader: `varying vec2 q; uniform vec3 f; uniform float ich,an,uZeit; uniform sampler2D uPinsel; void main(){ ${bild} }`,
    }));
    return {
      // Gemalter Pinselring, der eigene doppelt so kräftig mit hellem Kern
      ring: mache(this.liegt, 57, true, RINGQUER, 'float r=length(q), w=atan(q.y,q.x), b=texture2D(uPinsel,vec2(w*.31831+uZeit*.02,r*.8)).r; float d=mix(.085,.15,ich), k=abs(r-.78); float a=smoothstep(d,d*.45,k+(b-.5)*.07)*mix(.80,1.,ich); float kern=smoothstep(d*.40,d*.1,k)*ich; a=max(a,ich*.26*smoothstep(.8,.3,r))*an; if(a<.01) discard; gl_FragColor=vec4(mix(f*1.15,vec3(1.5,1.45,1.3),kern*.85)*a,a);'),
      wand: this.netz(this.rohr, 58, this.stoff(farbe, art)),
      // Dicker Pfeil mit dunklem Rand
      pfeil: mache(this.flach, 95, false, QUER, 'vec2 p=q*1.25; p.x=abs(p.x); float d=max(dot(p-vec2(.0,-.95),normalize(vec2(1.,-.86))),p.y-.28); float st=max(p.x-.30,abs(p.y-.55)-.42); d=min(d,st); float a=smoothstep(.10,.07,d)*an; if(a<.01) discard; vec3 c=mix(f*1.25,vec3(1.35),smoothstep(.02,-.02,abs(d+.02)-.035)); c=mix(c,vec3(.035,.015,.07),smoothstep(.035,.055,d)); c*=mix(.82,1.1,smoothstep(-.9,.9,p.y)); gl_FragColor=vec4(c*a,a);'),
      kreis: mache(this.flach, 94, false, QUER, 'float r=length(q); float a=smoothstep(.10,.03,abs(r-.86))*an; if(a<.01) discard; gl_FragColor=vec4(mix(f*1.2,vec3(1.5),smoothstep(.035,.01,abs(r-.86)))*a,a);'),
      art, sieht: false, ruf: 0, eng: 0, ruhe: 0,
    };
  }
  /** Die Wand steht auf dem gekippten Ring: hinten höher, vorn vor dem Boden. */
  private stoff(farbe: Color, art: number): ShaderMaterial {
    const [hoch, bild] = ARTEN[art - 1]!;
    return new ShaderMaterial({
      ...misch, uniforms: { f: { value: farbe }, ich: { value: 0 }, an: { value: 1 }, gr: { value: 3 }, hoch: { value: hoch }, hang: { value: 0 }, uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel },
      vertexShader: `varying float u,h,vorn; uniform float hoch,hang; ${TIEFE} void main(){ u=uv.x; h=position.y; vorn=position.z; vec4 w=modelMatrix*vec4(position.x,0.,position.z,1.); w.z=modelMatrix[3].z+(w.z-modelMatrix[3].z)*.946; w.y+=-position.z*.324+(w.x-modelMatrix[3].x)*hang+h*hoch; stelle(w,modelMatrix[3].y+(w.x-modelMatrix[3].x)*hang-.03,position.z); }`,
      fragmentShader: `varying float u,h,vorn; uniform vec3 f; uniform float ich,an,uZeit,gr,hoch; uniform sampler2D uPinsel; float T(float x,float y){ return texture2D(uPinsel,vec2(x,y)).r; } float H(float n){ return fract(sin(n*12.9898)*43758.5453); }
        void main(){ float a=0.,l=0.,hell=1.; ${bild} a=clamp(a,0.,1.)*mix(.72,.92,ich)*mix(.75,1.,step(0.,vorn))*an; if(a<.006) discard; gl_FragColor=vec4(mix((f*f*1.15+f*.18)*hell,vec3(1.45,1.4,1.3),clamp(l,0.,1.)*mix(.2,.7,ich))*a,a*.88); }`,
    });
  }

  /** Neuer Kampf: Farbe und Art für jeden Platz. Was fehlt, bekommt die Lichtwand. */
  stelleAuf(farben: readonly number[], arten: readonly (number | undefined)[]): void {
    farben.forEach((n, i) => {
      const farbe = new Color(SPIELERFARBEN[n % SPIELERFARBEN.length]!), art = gueltigerRing(arten[i]), s = this.saetze[i] ??= this.bau(farbe, art);
      if (s.art !== art) { (s.wand.material as ShaderMaterial).dispose(); s.wand.material = this.stoff(farbe, art); s.art = art; }
      for (const m of [s.ring, s.wand, s.pfeil, s.kreis]) { (werte(m).f!.value as Color).copy(farbe); m.visible = false; }
      s.sieht = false;
      s.ruf = s.eng = s.ruhe = 0;
    });
  }

  /** `eigene`: wer an diesem Gerät spielt. `da`: 0 bis 1, im Menü und beim Jubeln blendet alles aus. */
  schritt(dt: number, zeit: number, figuren: readonly FigurBild[], z: Zustand, aktiv: number, eigene: readonly number[], da: number): void {
    this.saetze.forEach((s, i) => {
      const f = figuren[i], k = z.kaempfer[i], sichtbar = da > 0.01 && i < aktiv && !!f && !!k && f.gruppe.visible && k.lage !== Lage.Besiegt, mein = eigene.includes(i) ? 1 : 0;
      if (!sichtbar) { s.ring.visible = s.wand.visible = s.pfeil.visible = s.kreis.visible = false; if (!k || k.lage === Lage.Besiegt || !da) s.sieht = false; return; }
      const fleck = f.fleck, hoch = -fleck.position.y, gr = (0.35 + 0.65 * f.aussehen.gross) * (mein ? 1.9 : 1.45), g = gr * (1 - Math.min(0.35, hoch * 0.06)), an = Math.max(0, 1 - Math.max(0, hoch - 0.6) * 0.32) * da;
      s.ring.visible = s.wand.visible = fleck.visible && an > 0;
      s.ring.position.set(f.mitte.x, f.gruppe.position.y - hoch + 0.03, f.gruppe.position.z + 0.05);
      s.wand.position.copy(s.ring.position);
      s.ring.rotation.z = fleck.rotation.z;
      for (const m of [s.ring, s.wand]) { m.scale.set(g, 1, g); werte(m).ich!.value = mein; werte(m).an!.value = an; }
      const w = werte(s.wand);
      w.gr!.value = Math.PI * 0.78 * gr;
      w.hang!.value = Math.tan(fleck.rotation.z);

      // Der Ruf: am Anfang, beim Wiederkommen und wenn es um den eigenen Crush eng wird, danach eine Weile nicht
      if (!mein) { s.pfeil.visible = s.kreis.visible = false; return; }
      if (k.lage === Lage.Erscheinen) s.sieht = false; else if (!s.sieht) { s.sieht = true; s.ruf = RUF; s.ruhe = 5; }
      s.ruhe = Math.max(0, s.ruhe - dt);
      const nah = aktiv > 2 ? figuren.filter((o, j) => j !== i && j < aktiv && o.gruppe.visible && Math.hypot(o.mitte.x - f.mitte.x, o.mitte.y - f.mitte.y) < 1.5).length : 0;
      s.eng = nah >= 2 ? s.eng + dt : 0;
      if (s.eng > 0.35 && !s.ruhe) { s.ruf = RUF * 0.7; s.ruhe = 7; }
      s.ruf = Math.max(0, s.ruf - dt);
      const blende = Math.min(1, s.ruf / 0.35) * da, zu = Math.min(1, (RUF - s.ruf) / 0.45);
      s.pfeil.visible = s.kreis.visible = blende > 0.01;
      s.pfeil.position.set(f.mitte.x, f.mitte.y + f.aussehen.kopf + 1.3 + Math.abs(Math.sin(zeit * 4)) * 0.14, f.gruppe.position.z + 0.4);
      s.pfeil.scale.setScalar(1.15);
      werte(s.pfeil).an!.value = blende;
      // Der Kreis zieht sich um den Crush zusammen, das lenkt den Blick dorthin
      s.kreis.position.set(f.mitte.x, f.mitte.y, f.gruppe.position.z + 0.4);
      s.kreis.scale.setScalar((1.7 + 1.5 * f.aussehen.gross) * (1 + 1.3 * (1 - zu) ** 2));
      werte(s.kreis).an!.value = blende;
    });
  }
}
