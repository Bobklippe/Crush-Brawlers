import { AdditiveBlending, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, Quaternion, Vector3, type BufferGeometry } from 'three';
import type { Arena } from '../regeln/arena';
import { einstellungen } from '../einstellungen';
import { GESCHOSSE, Schlag, Wurfding } from '../regeln/angriffe';
import { Lage, type Ereignis, type Kaempfer, type Zustand } from '../regeln/spiel';
import { Form, type Teilchensystem } from './effekte';
import type { FigurBild } from './figur';
import { EBENE_FIGUR, EBENE_WEICH } from './licht';
import { gemaelde } from './material';
import { Plasmabild } from './plasma';
import { Ritterbild } from './ritter';
import { Schallbild } from './schall';
import { gefaerbt, toene } from './spurstil';
import { Stampferbild } from './stampfer';

const WARM = new Color(4.2, 2.3, 0.75), WEISS = new Color(5, 4.4, 3.2), TON = new Color(2.6, 0.75, 0.28), FEUER = new Color(4.4, 1.55, 0.32), STAHL = new Color(2.2, 2.9, 3.8), RUSS = new Color(0.30, 0.20, 0.26), STEIN = new Color(0.95, 0.74, 0.55), KERNLICHT = new Color(3.6, 2.2, 0.9);
const HOCH = new Vector3(0, 1, 0);
/** Nur was zu einem Geschoss gehört, folgt dem gewählten Stil. */
const GEWORFEN = new Set<Ereignis['art']>(['geworfen', 'geschossEnde', 'strahl', 'konter', 'mond', 'mondritt']);

/** Alles, was bei den Spezialangriffen fliegt, liegt oder in der Hand gehalten wird. */
export class Spezialbild {
  readonly gruppe = new Group();
  /** Schon gebaute Netze je Art. Wächst, wenn viele Spieler zugleich werfen. */
  private readonly vorrat: Mesh[][] = [[], [], [], [], []];
  /** Ziegel, die nur zum Schauen hinter den Kämpfern mit herunterkommen. */
  private readonly beiwerk: Mesh[] = [];
  private readonly baue: Record<number, () => Mesh>;
  private readonly inHand: { ziegel: Mesh; blech: Mesh; haken: Mesh; seil: Mesh }[] = [];
  private readonly hand: () => { ziegel: Mesh; blech: Mesh; haken: Mesh; seil: Mesh };
  private readonly schall: Schallbild;
  private readonly stampfer: Stampferbild;
  private readonly plasma: Plasmabild;
  private readonly ritter: Ritterbild;
  private readonly p = new Vector3();
  private readonly q = new Vector3();
  private readonly d = new Quaternion();

  constructor(dinge: ReadonlyMap<string, BufferGeometry>, guete: number, private readonly teilchen: Teilchensystem) {
    this.schall = new Schallbild(dinge, guete, teilchen);
    this.stampfer = new Stampferbild(dinge, guete, teilchen);
    this.plasma = new Plasmabild(teilchen);
    this.gruppe.add(this.schall.gruppe, this.stampfer.gruppe, this.plasma.gruppe);
    const stoff = gemaelde('figur', guete);
    this.ritter = new Ritterbild(dinge, stoff, teilchen);
    this.gruppe.add(this.ritter.gruppe);
    const netz = (n: string) => {
      const g = dinge.get(n);
      if (!g) throw new Error(`Gegenstand fehlt: ${n}`);
      const m = new Mesh(g, stoff);
      m.layers.set(EBENE_FIGUR);
      m.visible = false;
      m.frustumCulled = false;
      this.gruppe.add(m);
      return m;
    };
    const tau = new CylinderGeometry(0.02, 0.02, 1, 6).translate(0, 0.5, 0);
    this.hand = () => {
      const seil = new Mesh(tau, new MeshBasicMaterial({ color: new Color(0.62, 0.36, 0.16) }));
      seil.layers.set(EBENE_WEICH);
      seil.visible = false;
      this.gruppe.add(seil);
      return { ziegel: netz('ziegel'), blech: netz('blech'), haken: netz('haken'), seil };
    };
    // Leuchtender Kern des Lichtstoßes
    const kern = new CylinderGeometry(0.02, 0.30, 1.5, 14, 1, true).rotateZ(Math.PI / 2);
    const strahl = () => {
      const m = new Mesh(kern, new MeshBasicMaterial({ color: KERNLICHT.clone(), transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.55 }));
      m.layers.set(EBENE_WEICH);
      m.renderOrder = 78;
      m.visible = false;
      this.gruppe.add(m);
      return m;
    };
    this.baue = { [Wurfding.Ziegel]: () => netz('ziegel'), [Wurfding.Licht]: strahl, [Wurfding.Laterne]: () => netz('lampe'), [Wurfding.Hagel]: () => netz('ziegel'), [Wurfding.Schornstein]: () => netz('schornstein') };
    // Ein paar im Voraus, damit im Kampf nichts stockt
    for (const [art, menge] of [[0, 4], [1, 2], [2, 2], [3, 14], [4, 1]] as const) for (let i = 0; i < menge; i++) this.vorrat[art]!.push(this.baue[art]!());
    for (let i = 0; i < 42; i++) this.beiwerk.push(netz('ziegel'));
  }

  /** Gibt die Stärke der Druckwelle zurück, 0 heißt keine. */
  ereignis(e: Ereignis, k: Kaempfer, farbe: Color): ReturnType<Spezialbild['zeigeEreignis']> {
    const f = GEWORFEN.has(e.art) ? this.wer.get(k) : undefined, s = this.teilchen.stil = (e.art === 'geworfen' || e.art === 'geschossEnde' ? f?.stilVon(e.was) : e.art === 'konter' ? f?.wurfstil : f?.superstil) ?? null, w = this.zeigeEreignis(e, k, farbe);
    this.teilchen.stil = null;
    return s && w?.licht ? { ...w, licht: toene(s, w.licht, new Color()) } : w;
  }
  private zeigeEreignis(e: Ereignis, k: Kaempfer, farbe: Color): { x: number; y: number; welle: number; ruck: number; /** Lichtblitz: Farbe, Stärke, Dauer. */ licht?: Color; hell?: number; dauer?: number } | null {
    if (e.art === 'heilung') return this.stampfer.heile(k.x / 1000, k.y / 1000);
    if (e.art === 'aufprall' || e.art === 'auftauchen') return this.stampfer.ereignis(e, this.wer.get(k)?.name ?? '', farbe);
    if (e.art === 'mond' || e.art === 'mondritt' || ((e.art === 'geworfen' || e.art === 'geschossEnde') && e.was === Wurfding.Schall) || (e.art === 'hub' && this.wer.get(k)?.name === 'adnaya')) return this.schall.ereignis(e, k, farbe, this.wer.get(k)?.glut.hitze.zeigt);
    if (e.art === 'konter' || ((e.art === 'geworfen' || e.art === 'geschossEnde') && e.was >= Wurfding.Ritter) || (e.art === 'hub' && this.wer.get(k)?.name === 'sojina')) return this.ritter.ereignis(e, k);
    if (e.art === 'strahl' || e.art === 'flug' || ((e.art === 'geworfen' || e.art === 'geschossEnde') && e.was >= Wurfding.Plasma) || (e.art === 'hub' && this.wer.get(k)?.name === 'kai')) return this.plasma.ereignis(e, k, this.wer.get(k));
    const t = this.teilchen, r = einstellungen.ruhig, x = k.x / 1000, y = k.y / 1000;
    const ring = (rx: number, ry: number, g: number, dauer: number, f: Color, a = 0.85, streck = 1) =>
      t.neu({ x: rx, y: ry, z: 0.45, form: Form.Ring, dreh: 0, streck, g0: g * 0.2, g1: g, dauer, glut: 0.9 }, f, a);
    switch (e.art) {
      case 'geworfen':
        if (e.was === Wurfding.Licht) {
          const mx = x + k.blick * 0.95, my = y + 1.15;
          t.neu({ x: mx, y: my, z: 0.5, form: Form.Weich, g0: 2.6, g1: 1.0, dauer: 0.13, glut: 1 }, WARM, r ? 0.2 : 0.5);
          ring(mx, my, 3.6, 0.28, WARM); ring(mx, my, 2.0, 0.2, WEISS, 0.8, 0.45);
          t.funken(mx, my, 22, WARM, 7);
          if (!r) t.streifen(mx, my, 8, WARM, 0.7, 0.2);
          return { x: mx, y: my, welle: 0.016, ruck: 0.08, licht: WARM, hell: 0.9, dauer: 0.35 };
        }
        if (e.was === Wurfding.Hagel) {
          // Der Pfiff steigt auf, oben kommt das Dach ins Rutschen
          for (let i = 0; i < 16; i++) t.neu({ x: x + (Math.random() - 0.5) * 0.5, y: y + 1.6, z: 0.2, vx: k.blick * (2 + Math.random() * 5), vy: 9 + Math.random() * 15, form: Form.Funke, zug: 0.8, streck: 10, g0: 0.12, g1: 0.02, dauer: 0.5, glut: 1 }, i % 3 ? TON : WEISS, 1);
          ring(x, y + 1.3, 4.6, 0.26, farbe, 0.4); t.staub(x, y, 14, 1.3);
          return { x, y: y + 1.2, welle: 0.02, ruck: 0.14, licht: TON, hell: 1.2, dauer: 0.4 };
        }
        if (e.was === Wurfding.Laterne) t.staub(x + k.blick * 0.65, y, 6, 0.6);
        else t.funken(x + k.blick * 0.7, y + 1.2, 6, TON, 3);
        return null;
      case 'geschossEnde': {
        const gx = e.x / 1000, gy = e.y / 1000;
        if (e.was === Wurfding.Ziegel) {
          this.splitter(gx, gy, TON, 14, 5);
          t.staub(gx, gy - 0.1, 7, 0.8);
          return { x: gx, y: gy, welle: 0, ruck: 0.03 };
        }
        if (e.was === Wurfding.Hagel) {
          if (e.wie === 1) return null;
          this.splitter(gx, gy, TON, 7, 5);
          t.staub(gx, gy - 0.1, 3, 0.8);
          return { x: gx, y: gy, welle: 0, ruck: 0.05 };
        }
        if (e.was === Wurfding.Schornstein) {
          if (e.wie === 1) return null;
          // Der Schornstein zerbirst: Ziegel, Ruß und eine breite Staubwelle
          if (!r) t.neu({ x: gx, y: gy + 0.4, z: 0.5, form: Form.Weich, g0: 3.4, g1: 4.4, dauer: 0.08, glut: 1 }, FEUER, 0.4);
          this.splitter(gx, gy + 0.3, TON, 40, 11);
          this.splitter(gx, gy + 0.6, STEIN, 14, 8);
          for (let i = 0; i < 16; i++) {
            const w = Math.PI * (0.05 + 0.9 * (i / 15)), v = 3 + Math.random() * 5;
            t.neu({ x: gx, y: gy + 0.2, z: i % 2 ? -0.4 : -0.9, vx: Math.cos(w) * v, vy: Math.sin(w) * v * 0.7, form: Form.Staub, zug: 3, schwer: -1.2, g0: 0.7, g1: 2.3, dauer: 0.7 + Math.random() * 0.5, vd: 1 }, i % 3 ? RUSS : STEIN, 0.6);
          }
          t.feuer(gx, gy + 0.5, 0.8, FEUER, 0.55, 6);
          t.staub(gx, gy, 30, 2.4);
          ring(gx, gy + 0.2, 5.6, 0.32, TON, 0.6); if (gy < 0.4) ring(gx, gy + 0.05, 1.7, 0.4, TON, 0.6, 5);
          if (!r) t.streifen(gx, gy + 0.3, 16, FEUER, 0.6, 0.2);
          return { x: gx, y: gy + 0.4, welle: 0.042, ruck: 0.34, licht: FEUER, hell: 2.2, dauer: 0.55 };
        }
        if (e.was === Wurfding.Licht) {
          t.funken(gx, gy, e.wie === 1 ? 10 : 26, WARM, e.wie === 1 ? 2.5 : 8);
          if (e.wie !== 1) { ring(gx, gy, 3.2, 0.3, WARM); t.feuer(gx, gy, 0.55, FEUER, 0.38, 4); t.glut(gx, gy, 8, WARM); return { x: gx, y: gy, welle: 0.014, ruck: 0.05, licht: WARM, hell: 0.8 }; }
          return null;
        }
        if (e.wie === 1) { t.funken(gx, gy + 0.2, 10, WARM, 2.5); return null; }
        // Laterne zerspringt: Stichflamme, Rauch, Glas und zwei Ringe
        if (!r) t.neu({ x: gx, y: gy + 0.4, z: 0.55, form: Form.Weich, g0: 3.6, g1: 4.4, dauer: 0.07, glut: 1 }, FEUER, 0.4);
        for (let i = 0; i < 9; i++) {
          const a = Math.PI * (0.08 + 0.84 * (i / 8)), v = 3 + Math.random() * 6;
          t.neu({ x: gx, y: gy + 0.2, z: 0.35, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: (Math.random() - 0.5) * 2, form: Form.Staub, zug: 5, g0: 0.55, g1: 1.3, dauer: 0.2 + Math.random() * 0.15, glut: 0.75, vd: 3 }, FEUER, 0.35);
          if (i % 2) t.neu({ x: gx, y: gy + 0.3, z: -0.1, vx: Math.cos(a) * v * 0.6, vy: Math.sin(a) * v * 0.7, form: Form.Staub, zug: 3, schwer: -2.5, g0: 0.5, g1: 1.9, dauer: 0.75 + Math.random() * 0.4, vd: 1 }, RUSS, 0.6);
        }
        t.feuer(gx, gy + 0.55, 1.2, FEUER, 0.95, 9);
        t.glut(gx, gy + 0.4, 26, FEUER, 1.5);
        if (!r) t.streifen(gx, gy + 0.5, 20, FEUER, 0.7, 0.22);
        this.splitter(gx, gy + 0.2, WEISS, 18, 9);
        ring(gx, gy + 0.3, 4.6, 0.26, FEUER, 0.4); ring(gx, gy + 0.05, 1.9, 0.3, FEUER, 0.5, 5);
        t.staub(gx, gy - 0.1, 12, 1.4);
        return { x: gx, y: gy + 0.5, welle: 0.04, ruck: 0.24, licht: FEUER, hell: 2.2, dauer: 0.7 };
      }
      case 'gespiegelt':
        ring(e.x / 1000, e.y / 1000, 2.8, 0.24, STAHL);
        t.funken(e.x / 1000, e.y / 1000, 24, STAHL, 8);
        return { x: e.x / 1000, y: e.y / 1000, welle: 0.014, ruck: 0.07, licht: STAHL, hell: 0.8 };
      case 'panzer':
        ring(e.x / 1000, e.y / 1000, 2.4, 0.2, WARM);
        t.funken(e.x / 1000, e.y / 1000, 16, WARM, 6);
        return { x: e.x / 1000, y: e.y / 1000, welle: 0, ruck: 0.07 };
      case 'hub':
        if (k.angriff === Schlag.SpezialHoch && this.hornt(k)) {
          // Schallwellen schieben ihn hoch
          for (let i = 0; i < 4; i++) t.neu({ x, y: y + 0.35 - i * 0.12, z: 0.3, vy: -5 - i * 3.2, vx: 0.001, form: Form.Ring, dreh: 0, streck: 2.4, g0: 0.35, g1: 1.5 + i * 0.35, zug: 2.4, dauer: 0.34 + i * 0.07, glut: 0.9 }, i % 2 ? WEISS : WARM, 0.8);
          t.staub(x, y - 0.1, 16, 1.4);
          return { x, y: y - 0.3, welle: 0.026, ruck: 0.12 };
        }
        t.funken(x + k.blick * 0.4, y + 2.6, 14, farbe, 5);
        t.staub(x, y, 7, 0.9);
        return null;
      default: return null;
    }
  }
  /** Nur Onno hat das Horn, das merkt man an der Figur. */
  private hornt(k: Kaempfer): boolean { return this.wer.get(k)?.name === 'onno'; }
  private readonly wer = new Map<Kaempfer, FigurBild>();

  private splitter(x: number, y: number, farbe: Color, menge: number, v: number): void {
    for (let i = 0; i < menge; i++) {
      const a = Math.random() * Math.PI, s = v * (0.4 + Math.random());
      this.teilchen.neu({ x, y, z: 0.3, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: (Math.random() - 0.5) * 3, form: Form.Blatt, zug: 1.5, schwer: 16, vd: (Math.random() - 0.5) * 26, g0: 0.18, g1: 0.10, dauer: 0.5 + Math.random() * 0.4, glut: 0.4 }, farbe, 1);
    }
  }

  merke(z: Zustand, figuren: readonly FigurBild[]): void {
    this.wer.clear();
    z.kaempfer.forEach((k, i) => { const f = figuren[i]; if (f) this.wer.set(k, f); });
  }

  schritt(dt: number, zeit: number, z: Zustand, a: number, figuren: readonly FigurBild[], arena: Arena): void {
    const zahl = [0, 0, 0, 0, 0], t = this.teilchen;
    let bei = 0;
    this.schall.schritt(dt, z, a, figuren);
    this.stampfer.schritt(dt, zeit, z, a, figuren);
    this.plasma.schritt(dt, zeit, z, a, figuren, arena);
    this.ritter.schritt(dt, zeit, z, a, figuren);
    for (const g of z.geschosse) {
      const art = GESCHOSSE[g.art], reihe = this.vorrat[g.art];
      if (!art || !reihe) continue;
      const m = (reihe[zahl[g.art]!++] ??= this.baue[g.art]!());
      const x = (g.x - (g.liegt < 0 ? g.vx * (1 - a) : 0)) / 1000, y = (g.y - (g.liegt < 0 ? g.vy * (1 - a) : 0)) / 1000;
      const zz = g.zeit - 1 + a, r = Math.sign(g.vx) || 1, stil = t.stil = figuren[g.wer]?.stilVon(g.art) ?? null;
      m.visible = true;
      if (g.art === Wurfding.Licht) toene(stil, KERNLICHT, (m.material as MeshBasicMaterial).color); else m.geometry = gefaerbt(m, stil);
      if (g.art === Wurfding.Ziegel) {
        m.position.set(x, y, 0);
        m.rotation.set(0.5, 0, -r * zz * 0.42);
        m.scale.setScalar(1.35);
        if (dt > 0) t.neu({ x: x - r * 0.25, y, z: -0.1, vx: g.vx * 0.012, vy: g.vy * 0.012, form: Form.Funke, streck: 8, g0: 0.12, g1: 0.03, dauer: 0.2, glut: 0.9 }, TON, 0.7);
      } else if (g.art === Wurfding.Hagel) {
        const w = g.x * 0.013;
        m.position.set(x, y, Math.sin(w * 7) * 0.35);
        m.rotation.set(zz * 0.23 + w, w * 3, -r * zz * 0.31);
        m.scale.setScalar(2.1);
        for (let j = 0; j < 3; j++) {
          const h = Math.sin(w * 17 + j * 5.1) * 43.7, zufall = h - Math.floor(h), b = this.beiwerk[bei], by = y + 1.5 + zufall * 3 - j * 1.4;
          if (!b || by < 0.1) continue;
          bei++;
          b.visible = true;
          b.geometry = gefaerbt(b, stil);
          b.position.set(x + (zufall - 0.5) * 9, by, -1.3 - j * 1.1);
          b.rotation.set(zz * 0.2 + h, h, zz * 0.27);
          b.scale.setScalar(1.5 + zufall);
        }
        if (dt > 0) t.neu({ x, y: y + 0.5, z: -0.1, vx: g.vx * 0.012, vy: g.vy * 0.03, form: Form.Funke, streck: 16, g0: 0.20, g1: 0.03, dauer: 0.18, glut: 0.9 }, TON, 0.7);
      } else if (g.art === Wurfding.Schornstein) {
        m.position.set(x, y, 0);
        m.rotation.set(Math.sin(zz * 0.05) * 0.12, 0.5 + zz * 0.012, Math.sin(zz * 0.06) * 0.16);
        m.scale.setScalar(1.5);
        if (dt > 0) {
          t.neu({ x: x + (Math.random() - 0.5) * 0.5, y: y + 1.1, z: -0.4, vy: -4, form: Form.Staub, zug: 1, g0: 0.6, g1: 1.7, dauer: 0.5, vd: 2 }, RUSS, 0.55);
          for (const s of [-0.5, 0.5]) t.neu({ x: x + s, y: y + 0.8, z: 0.1, vy: -9, vx: 0.001, form: Form.Funke, streck: 18, g0: 0.14, g1: 0.03, dauer: 0.16, glut: 0.9 }, FEUER, 0.7);
          // Ring am Boden: Dort kommt er herunter
          if (g.zeit % 6 === 0 && y > 1) t.neu({ x: x + (g.vx * y) / Math.abs(g.vy), y: 0.04, z: 0.3, form: Form.Ring, dreh: 0, streck: 5, g0: 0.42, g1: 0.16, dauer: 0.22, glut: 0.9 }, FEUER, 0.9);
        }
      } else if (g.art === Wurfding.Licht) {
        const rest = Math.min(1, (art.dauer - zz) / 9), puls = 1 + 0.12 * Math.sin(zz * 1.7);
        m.position.set(x - r * 0.55, y, 0.1);
        m.rotation.set(0, r > 0 ? Math.PI : 0, 0);
        m.scale.set(1.1, puls * rest * 1.2, puls * rest * 1.2);
        if (dt > 0) {
          t.neu({ x, y, z: 0.3, form: Form.Weich, g0: 1.9 * puls * rest, g1: 1.9 * rest, dauer: 0.035, glut: 1 }, WARM, 0.75);
          t.neu({ x, y, z: 0.35, form: Form.Weich, g0: 0.85 * rest, g1: 0.8 * rest, dauer: 0.035, glut: 1 }, WEISS, 0.9);
          for (let i = 0; i < 2; i++) t.neu({ x: x - r * Math.random() * 0.6, y: y + (Math.random() - 0.5) * 0.6, z: 0.2, vx: g.vx * 0.02, vy: (Math.random() - 0.5) * 2, form: Form.Funke, streck: 7, zug: 2, g0: 0.09, g1: 0.02, dauer: 0.3, glut: 1 }, WARM, 0.9);
        }
        if (dt > 0 && g.zeit % 5 === 0) t.neu({ x, y, z: 0.1, vx: 0.001, form: Form.Ring, dreh: 0, streck: 0.45, g0: 0.6, g1: 1.7, dauer: 0.26, glut: 0.9 }, WARM, 0.5 * rest);
      } else {
        const scharf = g.zeit >= (art.scharfAb ?? 0), bald = art.dauer - g.zeit < 90;
        m.position.set(x, y - (g.liegt < 0 ? 0.12 : 0), 0.05);
        m.rotation.set(0, zz * 0.01, g.liegt < 0 ? Math.sin(zz * 0.3) * 0.2 : 0);
        m.scale.setScalar(1.15);
        const p = scharf ? 0.75 + 0.25 * Math.sin(zeit * (bald ? 26 : 7)) : 0.35;
        if (dt > 0) t.neu({ x, y: m.position.y + 0.18, z: 0.25, form: Form.Weich, g0: 0.9 + p * 0.8, g1: 0.9 + p * 0.8, dauer: 0.035, glut: 1 }, WARM, 0.42 * p);
        // Scharf: Am Boden läuft ein Ring nach außen, so sieht man die Reichweite
        if (dt > 0 && scharf && g.zeit % 40 === 0) t.neu({ x, y: y + 0.03, z: 0.3, form: Form.Ring, dreh: 0, streck: 5, g0: 0.05, g1: 0.27, dauer: 0.55, glut: 0.9 }, z.kaempfer[g.wer] ? figuren[g.wer]?.farbe ?? WARM : WARM, 0.8);
      }
    }
    t.stil = null;
    for (; bei < this.beiwerk.length; bei++) this.beiwerk[bei]!.visible = false;
    this.vorrat.forEach((v, n) => { for (let i = zahl[n]!; i < v.length; i++) v[i]!.visible = false; });
    z.kaempfer.forEach((k, i) => {
      const f = figuren[i], h = (this.inHand[i] ??= this.hand());
      h.ziegel.visible = h.blech.visible = h.haken.visible = h.seil.visible = false;
      if (f?.name !== 'tilda' || k.lage !== Lage.Angriff || !f.gruppe.visible) return;
      if (k.angriff === Schlag.SpezialStand && k.zeit < 11) {
        h.ziegel.visible = true;
        h.ziegel.geometry = gefaerbt(h.ziegel, f.wurfstil);
        f.ort('handR', 0.14, h.ziegel.position);
        h.ziegel.rotation.set(0.4, f.drehung, 0.3);
        h.ziegel.scale.setScalar(1.35);
      } else if (k.angriff === Schlag.SpezialTief && k.zeit < 30) {
        h.blech.visible = true;
        f.ort('handR', 0.12, this.p).lerp(f.ort('handL', 0.12, this.q), 0.5);
        h.blech.position.copy(this.p);
        h.blech.position.x += k.blick * 0.07;
        // Im Modell zeigt die Fläche nach vorn (+z im Spiel), also in Blickrichtung drehen
        h.blech.rotation.set(-0.10, f.drehung, 0, 'YXZ');
        h.blech.scale.setScalar(Math.min(1, k.zeit / 3) * Math.min(1, (30 - k.zeit) / 4) * 1.12);
        if (dt > 0 && k.zeit > 2 && k.zeit < 25 && Math.random() < 0.35) t.funken(this.p.x + k.blick * 0.12, this.p.y + (Math.random() - 0.5) * 0.7, 1, STAHL, 1.6);
      } else if (k.angriff === Schlag.SpezialHoch && k.zeit > 3 && k.zeit < 26) {
        const raus = Math.min(1, (k.zeit - 3) / 6), ein = Math.max(0, (k.zeit - 12) / 14);
        f.ort('handR', 0.10, this.p);
        const lang = 2.6 * raus * (1 - ein) + 0.1;
        this.q.set(k.blick * 0.28, 1, 0).normalize();
        this.d.setFromUnitVectors(HOCH, this.q);
        h.seil.visible = h.haken.visible = true;
        h.seil.position.copy(this.p);
        h.seil.quaternion.copy(this.d);
        h.seil.scale.set(1, lang, 1);
        h.haken.position.copy(this.p).addScaledVector(this.q, lang);
        h.haken.quaternion.copy(this.d);
        h.haken.scale.setScalar(1.5);
      }
    });
  }
}
