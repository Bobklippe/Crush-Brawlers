import { Color, DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector3, type BufferGeometry } from 'three';
import { einstellungen } from '../einstellungen';
import { GESCHOSSE, Schlag, Wurfding } from '../regeln/angriffe';
import { Lage, mondRadius, reitet, spezialVon, type Ereignis, type Geschoss, type Kaempfer, type Zustand } from '../regeln/spiel';
import { MOND } from '../regeln/werte';
import { Form, mischung, type Teilchensystem } from './effekte';
import type { FigurBild } from './figur';
import { EBENE_FIGUR, EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';
import { gefaerbt, toene, type Stil } from './spurstil';

export const MONDLICHT = new Color(2.5, 2.9, 5.2), MONDGOLD = new Color(4.8, 3.5, 1.3);
const WEISS = new Color(5, 4.9, 5.4), NACHT = new Color(0.42, 0.36, 0.72);
/** Halber Durchmesser des Mondes bei 100 Prozent, in Metern. */
const RADIUS = MOND.halb / 1000;

type Flaeche = Mesh<PlaneGeometry, ShaderMaterial>;
interface Welle { netz: Flaeche; alter: number; dauer: number }
export interface Wucht { x: number; y: number; welle: number; ruck: number; licht?: Color; hell?: number; dauer?: number }

/** Adnayas Stimme und ihr Mond: Schallwellen, Schreiwelle, Mondsichel und Mondritt. */
export class Schallbild {
  readonly gruppe = new Group();
  private readonly wellen: Welle[] = [];
  private readonly schreie: Flaeche[] = [];
  private readonly monde: Mesh[] = [];
  private readonly sicheln: Mesh[] = [];
  /** Wie weit sich der Mond unter jeder Reiterin schon gedreht hat. */
  private readonly ritte: { x: number; rollt: number; an: boolean }[] = [];
  /** Der Mond ist geplatzt, staucht sich und zerplatzt. */
  private readonly platzt: { netz: Mesh; x: number; y: number; r: number; alter: number; stil: Stil | null }[] = [];
  private readonly letzte: { angriff: number; zeit: number }[] = [];
  private readonly stoff: ShaderMaterial;
  private readonly p = new Vector3();
  private readonly q = new Vector3();
  private readonly eben = new PlaneGeometry(2, 2);
  private readonly bogen = new PlaneGeometry(1, 1).translate(0.5, 0, 0);

  constructor(private readonly dinge: ReadonlyMap<string, BufferGeometry>, guete: number, private readonly teilchen: Teilchensystem) {
    // Der Mond leuchtet von selbst
    this.stoff = gemaelde('figur', guete);
    this.stoff.uniforms.uTreffer!.value = 0.012;
    for (let i = 0; i < 10; i++) this.neueWelle();
    this.schreie.push(this.neuerSchrei());
    this.monde.push(this.netz('mond'));
    this.sicheln.push(this.netz('sichel'));
  }

  private netz(name: string): Mesh {
    const g = this.dinge.get(name);
    if (!g) throw new Error(`Gegenstand fehlt: ${name}`);
    const m = new Mesh(g, this.stoff);
    m.layers.set(EBENE_FIGUR);
    m.visible = m.frustumCulled = false;
    this.gruppe.add(m);
    return m;
  }

  private flaeche(geo: PlaneGeometry, uniforms: Record<string, { value: number | Color }>, ordnung: number, fragment: string): Flaeche {
    const m = new Mesh(geo, new ShaderMaterial({
      ...mischung, side: DoubleSide,
      uniforms: { uZeit: gemeinsam.uZeit, uPinsel: gemeinsam.uPinsel, ...uniforms },
      vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 u; uniform float uZeit; uniform sampler2D uPinsel; float n(vec2 p){ return texture2D(uPinsel,p).r; }\n${fragment}`,
    }));
    m.layers.set(EBENE_WEICH);
    m.frustumCulled = m.visible = false;
    m.renderOrder = ordnung;
    this.gruppe.add(m);
    return m;
  }

  /** Bögen, die aus dem Mund nach außen laufen. `uVoll` 1 macht ganze Ringe daraus. */
  private neueWelle(): Welle {
    const netz = this.flaeche(this.bogen, { uT: { value: 0 }, uVoll: { value: 0 }, uFarbe: { value: new Color() }, uStark: { value: 1 }, uBunt: { value: 0 } }, 79, /* glsl */ `uniform float uT,uVoll,uStark,uBunt; uniform vec3 uFarbe;
      void main(){ vec2 p=mix(vec2(u.x,u.y-.5),u*2.-1.,uVoll); float r=length(p), w=atan(p.y,p.x);
        float vorn=mix(.16,.94,1.-pow(1.-uT,2.2)); float zitter=(n(vec2(w*.35+uZeit*.7,r*.5))-.5)*.05; float a=0., kern=0.; vec3 bunt=vec3(0.);
        // Je lauter sie war, desto mehr Ringe, dichter beieinander und in wechselnden Tönen
        for(int i=0;i<5;i++){ float f=float(i), da=smoothstep(f-3.,f-2.,uBunt*2.); if(da<=0.) break; float ri=vorn-f*mix(.19,.125,uBunt)*(.5+.5*uT); float d=abs(r-ri+zitter), b=(.062-.014*f*mix(1.,.55,uBunt))*(1.-.45*uT)*mix(1.,.80,uBunt);
          float s=smoothstep(b,b*.45,d)*(1.-mix(.27,.17,uBunt)*f)*step(.08,ri)*da; a+=s; bunt+=s*(.55+.45*cos(6.283*(f*.23+vec3(0.,.33,.67)))); kern+=smoothstep(b*.5,.0,d)*(1.-mix(.3,.19,uBunt)*f)*step(.08,ri)*da; }
        float keil=mix(smoothstep(.62,.42,abs(w)),1.,uVoll); float weg=pow(1.-uT,1.1)*uStark;
        a*=keil*weg*(.75+.45*n(vec2(w*.8,r*1.7-uZeit*.4))); kern*=keil*weg; float hauch=keil*weg*.10*smoothstep(vorn,.0,r)*step(.05,r);
        vec3 f=uFarbe/max(uFarbe.r,max(uFarbe.g,uFarbe.b)); gl_FragColor=vec4(mix(f*a,bunt*keil*weg*1.1,uBunt*.5)*1.25+vec3(1.5,1.4,1.5)*kern*.5+f*hauch*1.3,clamp(a*.9+hauch,0.,.92)); }`);
    const w = { netz, alter: 9, dauer: 1 };
    this.wellen.push(w);
    return w;
  }

  /** Der Schrei fliegt als Bündel von Bögen, vorn der größte. */
  private neuerSchrei(): Flaeche {
    return this.flaeche(this.eben, { uFarbe: { value: new Color() }, uAn: { value: 1 }, uBunt: { value: 0 } }, 79, /* glsl */ `uniform vec3 uFarbe; uniform float uAn,uBunt;
      void main(){ vec2 p=u*2.-1.; float a=0., kern=0.; vec3 bunt=vec3(0.); float bebt=sin(uZeit*62.)*.018;
        for(int i=0;i<4;i++){ float f=float(i), h=.96-.17*f+bebt*(f+1.), yy=p.y/h, x=.86-f*.42-.42*yy*yy+(n(vec2(p.y*.3+f*.2,uZeit*1.6))-.5)*.07; float d=abs(p.x-x), b=.085-.013*f;
          float m=smoothstep(1.,.72,abs(yy))*(1.-.2*f); a+=smoothstep(b,b*.4,d)*m; bunt+=smoothstep(b,b*.4,d)*m*(.55+.45*cos(6.283*(f*.23+vec3(0.,.33,.67)))); kern+=smoothstep(b*.45,.0,d)*m; }
        float hauch=smoothstep(1.,.2,length(vec2(p.x*.8-.1,p.y)))*.13;
        vec3 f=uFarbe/max(uFarbe.r,max(uFarbe.g,uFarbe.b)); gl_FragColor=vec4((mix(f*a,bunt*1.1,uBunt*.5)*1.35+f*hauch*1.6+vec3(1.6,1.5,1.6)*kern*.55)*uAn,clamp(a*.92+hauch,0.,.92)*uAn); }`);
  }

  /** `richtung` in Bogenmaß, `weit` in Metern. */
  private rufe(x: number, y: number, richtung: number, weit: number, farbe: Color, dauer: number, voll = false, stark = 1, streck = 1): void {
    const w = this.wellen.find((o) => o.alter >= o.dauer) ?? (this.wellen.length < 40 ? this.neueWelle() : this.wellen[0]!), u = w.netz.material.uniforms;
    w.alter = 0;
    w.dauer = dauer;
    w.netz.geometry = voll ? this.eben : this.bogen;
    w.netz.position.set(x, y, 0.42);
    w.netz.rotation.set(0, 0, richtung);
    w.netz.scale.set(weit, voll ? weit * streck : weit * 1.15, 1);
    u.uVoll!.value = voll ? 1 : 0;
    u.uStark!.value = stark * (einstellungen.ruhig ? 0.6 : 1);
    u.uBunt!.value = this.bunt;
    toene(this.stil ?? this.teilchen.stil, farbe, u.uFarbe!.value as Color);
    if (this.stil) for (let i = 0; i < 4; i++) this.teilchen.beigabe(this.stil, x + Math.cos(richtung) * weit * Math.random() * 0.8, y + Math.sin(richtung) * weit * Math.random() * 0.8, 0.3);
  }
  /** Eigene Farbe für Adnayas Schläge: Ihre Stimme ist ihre Waffe. */
  private stil: Stil | null = null;
  /** Wie heißgeschrien die Ruferin gerade ist, 0 bis 1 (waffenglut.ts). */
  private bunt = 0;

  /** Funkelnde Sterne, die auseinanderfliegen. */
  private sterne(x: number, y: number, menge: number, v: number, farbe: Color, gross = 1): void {
    for (let i = 0; i < menge; i++) {
      const w = Math.random() * 6.283, s = v * (0.35 + Math.random());
      this.teilchen.neu({ x, y, z: 0.35, vx: Math.cos(w) * s, vy: Math.sin(w) * s + v * 0.2, form: Form.Funke, streck: 1, zug: 2.4, schwer: 3, g0: 0.24 * gross, g1: 0.03, dauer: 0.35 + Math.random() * 0.4, glut: 1 }, i % 3 ? farbe : WEISS, 1);
    }
  }

  ereignis(e: Ereignis, k: Kaempfer, farbe: Color, bunt = 0): Wucht | null { this.bunt = bunt; const w = this.zeige(e, k, farbe); this.bunt = 0; return w; }
  private zeige(e: Ereignis, k: Kaempfer, farbe: Color): Wucht | null {
    const t = this.teilchen, r = einstellungen.ruhig, x = k.x / 1000, y = k.y / 1000;
    if (e.art === 'geworfen' && e.was === Wurfding.Schall) {
      const laut = 1 + k.ladung / 44, mx = x + k.blick * 0.35, my = y + 0.62;
      this.rufe(mx, my, k.blick > 0 ? 0 : Math.PI, 1.7 * laut, farbe, 0.34);
      t.staub(x, y, Math.round(6 * laut), 0.8 * laut, -k.blick);
      if (!r && laut > 1.4) t.streifen(mx, my, Math.round(9 * laut), farbe, 0.6, 0.2);
      return { x: mx, y: my, welle: 0.012 * laut * laut, ruck: 0.04 * laut * laut, licht: farbe, hell: 0.5 * laut, dauer: 0.3 };
    }
    if (e.art === 'geschossEnde' && e.was === Wurfding.Schall) {
      const gx = e.x / 1000, gy = e.y / 1000;
      if (e.wie === 1) { this.rufe(gx, gy, 0, 0.8, farbe, 0.24, true, 0.4); return null; }
      this.rufe(gx, gy, 0, 1.5, farbe, 0.3, true);
      this.sterne(gx, gy, 10, 5, farbe);
      return { x: gx, y: gy, welle: 0.012, ruck: 0.05, licht: farbe, hell: 0.7 };
    }
    if (e.art === 'mond') return this.aufschlag(e.x / 1000, e.y / 1000, (RADIUS * e.gross) / 100);
    if (e.art === 'mondritt') {
      this.rufe(x, y + 0.4, 0, 2.6, MONDLICHT, 0.4, true);
      this.sterne(x, y + 0.4, 22, 6, MONDGOLD, 1.2);
      t.staub(x, y, 18, 1.4);
      return { x, y: y + 0.4, welle: 0.024, ruck: 0.12, licht: MONDLICHT, hell: 1.2, dauer: 0.5 };
    }
    if (e.art === 'hub' && k.angriff === Schlag.SpezialHoch) {
      this.sterne(x, y + 1.2, 16, 4.5, MONDGOLD);
      this.rufe(x, y + 0.3, -Math.PI / 2, 1.5, MONDLICHT, 0.35);
      t.staub(x, y, 8, 0.9);
      return { x, y, welle: 0.012, ruck: 0.04, licht: MONDGOLD, hell: 0.7, dauer: 0.4 };
    }
    return null;
  }

  private aufschlag(x: number, y: number, r: number): Wucht {
    const t = this.teilchen, ruhig = einstellungen.ruhig;
    const netz = this.platzt.find((o) => o.alter > 1)?.netz ?? this.netz('mond');
    const alt = this.platzt.find((o) => o.netz === netz);
    if (alt) Object.assign(alt, { x, y, r, alter: 0, stil: t.stil }); else this.platzt.push({ netz, x, y, r, alter: 0, stil: t.stil });
    netz.geometry = gefaerbt(netz, t.stil);
    if (!ruhig) t.neu({ x, y: y + r * 0.4, z: 0.6, form: Form.Weich, g0: r * 3, g1: r * 4.4, dauer: 0.07, glut: 1 }, MONDGOLD, 0.12);
    for (const s of [0, Math.PI]) this.rufe(x, y + 0.25, s, r * 3, MONDLICHT, 0.45, false, 0.75);
    this.rufe(x, y + r * 0.5, 0, r * 2.3, MONDGOLD, 0.4, true, 0.55);
    t.neu({ x, y: y + 0.05, z: 0.4, form: Form.Ring, dreh: 0, streck: 5, g0: 0.4, g1: r * 1.35, dauer: 0.45, glut: 0.9 }, MONDLICHT, 0.9);
    const n = Math.round(12 + r * 7);
    for (let i = 0; i < n; i++) {
      const w = Math.PI * (0.03 + (0.94 * i) / (n - 1)), v = (3 + Math.random() * 6) * (0.7 + r * 0.3);
      t.neu({ x: x + Math.cos(w) * r * 0.6, y: y + 0.15, z: i % 2 ? -0.5 : -1, vx: Math.cos(w) * v * 1.5, vy: Math.sin(w) * v * 0.55, form: Form.Staub, zug: 3.2, schwer: -1, g0: 0.6 * r, g1: 1.7 * r, dauer: 0.6 + Math.random() * 0.5, vd: 1 }, i % 3 ? NACHT : MONDLICHT, i % 3 ? 0.6 : 0.3);
    }
    this.sterne(x, y + r * 0.4, 30, 10, MONDGOLD, 1.5);
    this.sterne(x, y + r * 0.4, 18, 7, MONDLICHT, 1.2);
    t.staub(x, y, 34, 2.4);
    if (!ruhig) t.streifen(x, y + 0.3, 20, MONDLICHT, 0.7, 0.24);
    return { x, y: y + 0.4, welle: 0.034, ruck: 0.42, licht: MONDLICHT, hell: 0.9, dauer: 0.7 };
  }

  /** Jeder ihrer Schläge ist zu sehen: ein Bogen in Schlagrichtung, so weit er wirklich reicht. */
  private stimme(k: Kaempfer, i: number, f: FigurBild): void {
    const vor = this.letzte[i] ?? { angriff: -1, zeit: 0 }, an = k.lage === Lage.Angriff;
    this.letzte[i] = { angriff: an ? k.angriff : -1, zeit: k.zeit };
    if (!an || k.laedt > 0) return;
    const spez = spezialVon(k, f.werte), s = f.werte.angriffe[k.angriff] ?? spez;
    if (!s || s.schaden === 0) return;
    const seit = k.zeit - s.anlauf - 1, frueher = vor.angriff === k.angriff && vor.zeit <= k.zeit ? vor.zeit - s.anlauf - 1 : -1;
    if (seit < 0 || seit >= s.aktiv || seit === frueher) return;
    const alle = spez?.folge?.alle ?? (s.aktiv > 7 ? 6 : 99);
    if (frueher >= 0 && Math.floor(seit / alle) === Math.floor(frueher / alle)) return;
    const [x0, x1, y0, y1] = s.kasten, x = k.x / 1000, y = k.y / 1000, dick = Math.min(1, 0.62 + s.schaden * 0.05), dauer = 0.2 + s.schaden * 0.009;
    if (k.angriff === Schlag.LuftNeutral) return this.rufe(x, y + 0.5, 0, 1.0, f.farbe, dauer, true, dick * 0.8);
    if (s.beidseitig) {
      // Stampfen: Der Schall läuft am Boden nach beiden Seiten
      for (const r of [0, Math.PI]) this.rufe(x, y + 0.16, r, x1 / 1000 + 0.25, f.farbe, dauer + 0.08, false, dick);
      if (k.boden >= 0) {
        this.teilchen.neu({ x, y: y + 0.04, z: 0.3, form: Form.Ring, dreh: 0, streck: 5, g0: 0.1, g1: (x1 / 1000) * 0.72, dauer: 0.32, glut: 0.9 }, f.farbe, 0.8);
        this.teilchen.staub(x, y, 10, 1.2);
      }
      return;
    }
    const mx = (x0 + x1) / 2000, my = (y0 + y1) / 2000 - 0.55, l = Math.hypot(mx, my) || 1, steil = Math.abs(my) > Math.abs(mx) * 1.2;
    const weit = (steil ? Math.max(y1 / 1000 - 0.5, 0.5 - y0 / 1000) : Math.max(Math.abs(x0), x1) / 1000) + 0.12;
    this.rufe(x + (mx / l) * k.blick * 0.12, y + 0.55, Math.atan2(steil ? my : my * 0.4, mx * k.blick), weit, f.farbe, dauer, false, dick);
    if (s.wucht) {
      this.rufe(x, y + 0.55, Math.atan2(steil ? my : my * 0.4, mx * k.blick), weit * 0.8, WEISS, dauer + 0.1, false, 0.7);
      this.teilchen.staub(x, y, 12, 1.2, -k.blick);
    }
    if (k.angriff === Schlag.Lauf || k.angriff === Schlag.LuftHinten || k.angriff === Schlag.LuftTief) this.sterne(x + mx * k.blick, y + my + 0.5, 6, 3, MONDGOLD, 0.8);
  }

  schritt(dt: number, z: Zustand, a: number, figuren: readonly FigurBild[]): void {
    const t = this.teilchen;
    for (const w of this.wellen) {
      w.alter += dt;
      w.netz.visible = w.alter < w.dauer;
      w.netz.material.uniforms.uT!.value = Math.min(1, w.alter / w.dauer);
    }
    let schreie = 0, monde = 0;
    for (const g of z.geschosse) {
      const x = (g.x - g.vx * (1 - a)) / 1000, y = (g.y - g.vy * (1 - a)) / 1000, farbe = figuren[g.wer]?.farbe ?? MONDLICHT;
      t.stil = figuren[g.wer]?.stilVon(g.art) ?? null;
      if (g.art === Wurfding.Schall) this.bunt = figuren[g.wer]?.glut.hitze.zeigt ?? 0;
      if (g.art === Wurfding.Schall) this.fliege((this.schreie[schreie++] ??= this.neuerSchrei()), g, x, y, a, farbe, dt);
    }
    t.stil = null; this.bunt = 0;
    for (let i = schreie; i < this.schreie.length; i++) this.schreie[i]!.visible = false;
    for (const o of this.platzt) {
      o.alter += dt;
      const u = o.alter / 0.34;
      o.netz.visible = u < 1;
      if (u >= 1) continue;
      t.stil = o.stil;
      // Staucht sich wie ein Ball, federt hoch und zerfällt zu Sternen
      const flach = 1 - 0.42 * Math.sin(Math.min(1, u * 1.7) * Math.PI), rest = u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4;
      o.netz.scale.set(o.r * rest * (2 - flach) * 0.98, o.r * rest * flach, o.r * rest * 0.8);
      o.netz.position.set(o.x, o.y + o.r * flach * (0.92 + (1 - rest) * 0.5), -0.5 * o.r);
      if (dt > 0 && rest < 1) this.sterne(o.x + (Math.random() - 0.5) * o.r, o.y + o.r, 5, 5, MONDGOLD, 1.3);
      if (dt > 0) t.neu({ x: o.x, y: o.y + o.r, z: -1, form: Form.Weich, g0: o.r * 4.2 * rest, g1: o.r * 4 * rest, dauer: 0.035, glut: 1 }, MONDLICHT, 0.12);
    }
    t.stil = null;
    let sicheln = 0;
    z.kaempfer.forEach((k, i) => {
      const f = figuren[i], rollt = f?.name === 'adnaya' && reitet(k) && f.gruppe.visible, r = this.ritte[i];
      if (r && !rollt) r.an = false;
      if (f?.name !== 'adnaya' || !f.gruppe.visible) return;
      if (rollt) { t.stil = f.superstil; this.rolle((this.monde[monde++] ??= this.netz('mond')), i, k, f, dt); t.stil = null; }
      this.stil = f.spurstil; this.bunt = f.glut.hitze.zeigt; this.stimme(k, i, f); this.stil = null; this.bunt = 0;
      if (k.lage !== Lage.Angriff) return;
      if (k.angriff === Schlag.SpezialHoch && k.zeit > 4 && k.zeit < 31) {
        const m = (this.sicheln[sicheln++] ??= this.netz('sichel')), wachs = Math.min(1, (k.zeit - 4 + a) / 4) * Math.min(1, (31 - k.zeit) / 5);
        f.ort('handR', 0.05, this.p).lerp(f.ort('handL', 0.05, this.q), 0.5);
        m.visible = true;
        m.position.copy(this.p);
        m.rotation.set(0, 0, k.blick * -0.42 * Math.sin((k.zeit + a) * 0.28));
        m.scale.setScalar(1.35 * wachs + 0.01);
        if (dt > 0) {
          t.neu({ x: this.p.x, y: this.p.y + 0.4, z: -0.2, form: Form.Weich, g0: 1.7 * wachs, g1: 1.7 * wachs, dauer: 0.035, glut: 1 }, MONDGOLD, 0.35);
          if (Math.random() < 0.7) t.neu({ x: this.p.x + (Math.random() - 0.5) * 0.7, y: this.p.y + Math.random() * 0.4, z: 0.1, vy: -1.4, vx: (Math.random() - 0.5), form: Form.Funke, streck: 1, g0: 0.17, g1: 0.02, dauer: 0.5, glut: 1 }, Math.random() < 0.5 ? MONDGOLD : MONDLICHT, 0.9);
        }
      }
      // Tief Luft holen: Alles ringsum strömt in ihren Mund
      if (dt > 0 && k.ladung > 0 && ((k.angriff === Schlag.SpezialStand && k.zeit < 9) || k.laedt > 0)) {
        const u = Math.min(1, k.ladung / 44), x = k.x / 1000 + k.blick * 0.2, y = k.y / 1000 + 0.62;
        for (let j = 0; j < 2; j++) {
          const w = (Math.random() - 0.5) * 1.9, weit = 0.8 + u * 1.3;
          t.neu({ x: x + Math.cos(w) * weit * k.blick, y: y + Math.sin(w) * weit, z: 0.3, vx: -Math.cos(w) * weit * 5 * k.blick, vy: -Math.sin(w) * weit * 5, form: Form.Funke, streck: 8, zug: 0, g0: 0.05 + u * 0.05, g1: 0.02, dauer: 0.2, glut: 1 }, j ? f.farbe : WEISS, 0.8);
        }
      }
    });
    for (let i = sicheln; i < this.sicheln.length; i++) this.sicheln[i]!.visible = false;
    for (let i = monde; i < this.monde.length; i++) this.monde[i]!.visible = false;
  }

  private fliege(m: Flaeche, g: Geschoss, x: number, y: number, a: number, farbe: Color, dt: number): void {
    const s = GESCHOSSE[Wurfding.Schall]!, r = Math.sign(g.vx) || 1, h = (s.halb * g.gross) / 100000, rest = Math.min(1, (s.dauer - g.zeit + 1 - a) / 7), u = m.material.uniforms;
    m.visible = true;
    m.position.set(x - r * h * 0.55, y, 0.3);
    m.scale.set(r * h * 1.55, h * 1.12, 1);
    toene(this.teilchen.stil, farbe, u.uFarbe!.value as Color);
    u.uAn!.value = Math.max(0, rest) * Math.min(1, g.zeit / 3);
    u.uBunt!.value = this.bunt;
    if (dt > 0 && Math.random() < 0.6) this.teilchen.neu({ x: x - r * h, y: y + (Math.random() - 0.5) * h * 1.6, z: 0.2, vx: g.vx * 0.02, vy: (Math.random() - 0.5) * 2, form: Form.Funke, streck: 5, zug: 2, g0: 0.09, g1: 0.02, dauer: 0.26, glut: 1 }, farbe, 0.8 * rest);
  }

  /** Der Mond rollt unter ihr, mit hellem Hof, Sternenschweif und aufgewirbeltem Staub. */
  private rolle(m: Mesh, i: number, k: Kaempfer, f: FigurBild, dt: number): void {
    const t = this.teilchen, r = mondRadius(k) / 1000, x = f.gruppe.position.x, y = f.gruppe.position.y - r, o = (this.ritte[i] ??= { x, rollt: 0, an: false });
    if (!o.an) Object.assign(o, { x, rollt: 0, an: true });
    o.rollt -= (x - o.x) / Math.max(r, 0.3);
    o.x = x;
    m.visible = true;
    m.geometry = gefaerbt(m, t.stil);
    m.position.set(x, y, 0);
    m.rotation.set(0, 0, o.rollt);
    m.scale.setScalar(r);
    if (dt <= 0) return;
    const v = k.zielX * 0.06, z = Math.sign(v) || 1, schnell = Math.min(1, Math.abs(v) / 9);
    // In den letzten Augenblicken flackert er
    const hell = k.zielRest < 40 && Math.floor(k.zielRest / 4) % 2 ? 0.42 : 0.17;
    t.neu({ x, y, z: -1.6, form: Form.Weich, g0: r * 4.4, g1: r * 4.4, dauer: 0.035, glut: 1 }, MONDLICHT, hell);
    for (let n = 0; n < 2; n++) {
      const w = Math.random() * 2 - 1;
      t.neu({ x: x - z * r * (0.6 + Math.random() * 0.4), y: y + w * r * 0.8, z: -0.4, vx: -z * (1 + Math.random() * 3) * (0.3 + schnell), vy: w * 1.5, form: Form.Funke, streck: 1 + schnell * 8, zug: 1.2, g0: 0.18, g1: 0.02, dauer: 0.45, glut: 1 }, n ? MONDLICHT : MONDGOLD, 0.8 * (0.3 + schnell));
    }
    if (k.boden >= 0 && Math.random() < schnell * 0.8) t.staub(x - z * r * 0.5, y - r, 2, 0.9, -z);
  }
}
