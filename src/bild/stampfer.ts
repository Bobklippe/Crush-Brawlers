import { Color, Group, Mesh, Vector3, type BufferGeometry } from 'three';
import { einstellungen } from '../einstellungen';
import { Schlag } from '../regeln/angriffe';
import { Lage, stuerzt, type Ereignis, type Kaempfer, type Zustand } from '../regeln/spiel';
import { TAUCHEN } from '../regeln/werte';
import { Form, type Teilchensystem } from './effekte';
import { TUERKIS } from './exo';
import { BERNSTEIN } from './ritter';
import type { FigurBild } from './figur';
import { EBENE_FIGUR } from './licht';
import { gemaelde } from './material';

const STAHLBRUCH = new Color(0.55, 0.62, 0.70);
const TON = new Color(2.6, 0.75, 0.28), FUNKE = new Color(4.4, 2.6, 1.0), MEER = new Color(0.9, 2.6, 3.6), WEISS = new Color(4.6, 4.4, 4.8), MOND = new Color(3.6, 3.1, 1.7), ROSA = new Color(4.0, 1.5, 2.6), HEIL = new Color(1.0, 4.0, 1.7), STEIN = new Color(0.95, 0.74, 0.60);

export interface Wucht { x: number; y: number; welle: number; ruck: number; licht?: Color; hell?: number; dauer?: number }

/** Alles rund um die Stampfer aus der Luft: Sturz, Aufprall, die Luke im Dach und das Mondkissen. */
export class Stampferbild {
  readonly gruppe = new Group();
  private readonly luken: Mesh[] = [];
  /** Aufgeworfene Dachziegel über jeder, die unter dem Dach läuft. */
  private readonly haufen: Mesh[][] = [];
  private readonly kissen: Mesh[] = [];
  /** Wie platt das Kissen gerade gedrückt ist. */
  private readonly feder: { h: number; v: number }[] = [];
  private readonly p = new Vector3();
  private readonly satt = new Color();

  constructor(private readonly dinge: ReadonlyMap<string, BufferGeometry>, private readonly guete: number, private readonly teilchen: Teilchensystem) {
    // Je eins im Voraus, damit im Kampf nichts stockt
    this.luken.push(this.netz('blech'));
    this.kissen.push(this.netz('mond'));
    this.haufen.push(this.neuerHaufen());
  }
  private neuerHaufen(): Mesh[] { return Array.from({ length: 7 }, () => this.netz('ziegel')); }
  private netz(name: string): Mesh {
    const m = new Mesh(this.dinge.get(name), gemaelde('figur', this.guete));
    m.layers.set(EBENE_FIGUR);
    m.visible = m.frustumCulled = false;
    this.gruppe.add(m);
    return m;
  }

  private brocken(x: number, y: number, farbe: Color, menge: number, v: number): void {
    for (let i = 0; i < menge; i++) {
      const a = Math.PI * (0.1 + 0.8 * Math.random()), s = v * (0.4 + Math.random());
      this.teilchen.neu({ x: x + (Math.random() - 0.5) * 0.6, y: y + 0.05, z: 0.3, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: (Math.random() - 0.5) * 3, form: Form.Blatt, zug: 1.2, schwer: 18, vd: (Math.random() - 0.5) * 26, g0: 0.20, g1: 0.10, dauer: 0.6 + Math.random() * 0.3 }, farbe, 1);
    }
  }
  /** Flache Welle, die über den Boden nach beiden Seiten läuft. `weit` in Metern. */
  private bodenwelle(x: number, y: number, weit: number, farbe: Color, dauer: number, a = 0.85): void {
    const flach = 6;
    this.teilchen.neu({ x, y: y + 0.06, z: 0.35, form: Form.Ring, dreh: 0, streck: flach, g0: weit * 0.3 / flach, g1: weit * 2 / flach, dauer, glut: 0.9 }, farbe, a);
  }

  ereignis(e: Ereignis, name: string, farbe: Color): Wucht | null {
    const t = this.teilchen, r = einstellungen.ruhig;
    if (e.art === 'heilung') return null;
    if (e.art !== 'aufprall' && e.art !== 'auftauchen') return null;
    const x = e.x / 1000, y = e.y / 1000;
    if (e.art === 'auftauchen') {
      // Die Luke fliegt auf, Dachziegel spritzen nach oben
      this.brocken(x, y, TON, 26, 10);
      t.staub(x, y, 18, 1.5);
      this.bodenwelle(x, y, 1.4, farbe, 0.3);
      for (let i = 0; i < 9; i++) t.neu({ x: x + (i - 4) * 0.14, y: y + 0.3, z: 0.25, vx: (i - 4) * 0.5, vy: 9 + Math.random() * 6, form: Form.Funke, zug: 3, streck: 11, g0: 0.13, g1: 0.03, dauer: 0.28, glut: 1 }, i % 2 ? farbe : FUNKE, 0.9);
      return { x, y: y + 0.8, welle: 0.022, ruck: 0.14, licht: FUNKE, hell: 1, dauer: 0.3 };
    }
    const spezial = e.angriff === Schlag.SpezialSturz;
    if (name === 'tilda') {
      this.brocken(x, y, TON, spezial ? 20 : 14, spezial ? 6 : 8);
      t.staub(x, y, spezial ? 20 : 12, spezial ? 1.3 : 1.2);
      this.bodenwelle(x, y, spezial ? 0.9 : 1.4, spezial ? TON : FUNKE, 0.26);
      if (!spezial) {
        // Der Nagel sitzt: ein Funkenkranz direkt am Hammerkopf
        t.funken(x, y + 0.15, 20, FUNKE, 9);
        t.neu({ x, y: y + 0.3, z: 0.4, form: Form.Ring, dreh: 0, g0: 0.3, g1: 2.6, dauer: 0.2, glut: 0.9 }, WEISS, 0.6);
      }
      return { x, y: y + 0.3, welle: spezial ? 0.012 : 0.022, ruck: spezial ? 0.10 : 0.16, licht: FUNKE, hell: 0.9, dauer: 0.25 };
    }
    if (name === 'onno') {
      if (spezial) {
        // Den Blitz selbst zeichnet `Gewalten`
        this.bodenwelle(x, y, 1.6, WEISS, 0.3);
        this.brocken(x, y, STEIN, 12, 9);
        return { x, y: y + 1, welle: 0.045, ruck: 0.32 };
      }
      // Ankerschlag: der schwerste von allen, die Welle reicht genau so weit wie der Treffer
      this.brocken(x, y, STEIN, 34, 11);
      t.staub(x, y, 34, 2.5);
      this.bodenwelle(x, y, 2.4, MEER, 0.42);
      this.bodenwelle(x, y, 1.7, WEISS, 0.30, 0.6);
      for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
        const d = 0.4 + i * 0.24;
        t.neu({ x: x + s * d, y: y + 0.05, z: 0.1, vx: s * (3 + i * 0.6), vy: 6.5 - i * 0.55, form: Form.Staub, zug: 3, schwer: 12, g0: 0.35, g1: 0.95, dauer: 0.42 + i * 0.03, glut: 0.35, vd: s * 2 }, MEER, 0.45);
      }
      t.feuer(x, y + 0.2, 0.36, FUNKE, 0.3, 4);
      if (!r) t.streifen(x, y + 0.2, 13, FUNKE, 0.5, 0.2);
      return { x, y: y + 0.4, welle: 0.05, ruck: 0.38, licht: FUNKE, hell: 1.1, dauer: 0.4 };
    }
    if (name === 'kai') {
      // Triebwerksstampfer: Plasma schlägt nach beiden Seiten weg. Klingensturz: Das Schwert steckt im Boden und sprüht
      const c = TUERKIS;
      this.brocken(x, y, STAHLBRUCH, spezial ? 22 : 14, spezial ? 9 : 7);
      t.staub(x, y, spezial ? 26 : 14, spezial ? 2 : 1.3);
      this.bodenwelle(x, y, spezial ? 2 : 1.3, c, 0.34);
      if (spezial) { this.bodenwelle(x, y, 1.3, WEISS, 0.24, 0.6); t.feuer(x, y + 0.15, 0.34, c, 0.3, 4); }
      for (let i = 0; i < 18; i++) { const w = Math.PI * (0.08 + 0.84 * Math.random()), v = 5 + Math.random() * 8; t.neu({ x, y: y + 0.1, z: 0.35, vx: Math.cos(w) * v, vy: Math.sin(w) * v, form: Form.Funke, streck: 8, zug: 3, schwer: 9, g0: 0.11, g1: 0.02, dauer: 0.35, glut: 1 }, i % 3 ? c : WEISS, 1); }
      return { x, y: y + 0.3, welle: spezial ? 0.036 : 0.018, ruck: spezial ? 0.28 : 0.14, licht: c, hell: spezial ? 1.5 : 0.9, dauer: 0.35 };
    }
    if (name === 'sojina') {
      // Schwert voran: Steinsplitter und Stahlfunken. Kronenschlag: Bernstein bricht aus dem Boden
      const c = BERNSTEIN;
      this.brocken(x, y, STAHLBRUCH, spezial ? 12 : 18, spezial ? 6 : 8);
      t.staub(x, y, 18, 1.5);
      this.bodenwelle(x, y, spezial ? 1.5 : 1.3, c, 0.32);
      if (spezial) this.bodenwelle(x, y, 1.0, WEISS, 0.22, 0.6);
      for (let i = 0; i < 20; i++) { const w = Math.PI * (0.08 + 0.84 * Math.random()), v = 5 + Math.random() * 7; t.neu({ x, y: y + 0.1, z: 0.35, vx: Math.cos(w) * v, vy: Math.sin(w) * v, form: Form.Funke, streck: 7, zug: 3, schwer: 14, g0: 0.12, g1: 0.02, dauer: 0.42, glut: 1 }, i % 3 ? c : WEISS, 1); }
      return { x, y: y + 0.3, welle: 0.022, ruck: 0.18, licht: c, hell: 1, dauer: 0.35 };
    }
    if (spezial) {
      this.feder.forEach((f) => { f.v = -9; });
      for (let i = 0; i < 16; i++) { const w = Math.PI * (i / 15); t.neu({ x: x + Math.cos(w) * 0.4, y: y + 0.2, z: 0.3, vx: Math.cos(w) * 4, vy: Math.sin(w) * 3 + 0.5, form: Form.Weich, zug: 3, g0: 0.22, g1: 0.05, dauer: 0.6, glut: 0.9 }, i % 3 ? MOND : ROSA, 0.9); }
      this.bodenwelle(x, y, 1.4, MOND, 0.4, 0.6);
      return { x, y: y + 0.3, welle: 0.006, ruck: 0.03, licht: MOND, hell: 0.7, dauer: 0.6 };
    }
    // Popoklatscher: weicher Ring und lauter Sternchen
    this.bodenwelle(x, y, 1.15, ROSA, 0.28);
    t.staub(x, y, 12, 1.1);
    for (let i = 0; i < 16; i++) { const w = Math.PI * (0.06 + 0.88 * (i / 15)), v = 4 + Math.random() * 3; t.neu({ x, y: y + 0.15, z: 0.35, vx: Math.cos(w) * v, vy: Math.sin(w) * v, form: Form.Funke, streck: 1, zug: 2.4, schwer: 5, g0: 0.26, g1: 0.03, dauer: 0.45 + Math.random() * 0.25, glut: 1 }, i % 2 ? MOND : ROSA, 1); }
    return { x, y: y + 0.2, welle: 0.014, ruck: 0.08, licht: ROSA, hell: 0.6, dauer: 0.25 };
  }

  schritt(dt: number, zeit: number, z: Zustand, a: number, figuren: readonly FigurBild[]): void {
    const t = this.teilchen;
    let luken = 0, kissen = 0, haufen = 0;
    z.kaempfer.forEach((k, i) => {
      const f = figuren[i];
      if (!f || k.lage !== Lage.Angriff || (k.angriff !== Schlag.LuftTief && k.angriff !== Schlag.SpezialSturz)) return;
      const spezial = k.angriff === Schlag.SpezialSturz, x = (k.x - k.vx * (1 - a)) / 1000, y = k.y / 1000;
      if (stuerzt(k, f.werte) && dt > 0 && k.starre === 0) this.schweif(x, y, f, spezial);
      if (f.name === 'tilda' && spezial) {
        if (k.versteckt > 0) { this.wandere(dt, zeit, k, x, y, f.farbe, this.haufen[haufen++] ??= this.neuerHaufen()); return; }
        // Mit der Luke über dem Kopf wieder heraus
        const nach = k.zeit - 16;
        if (nach > 0 && nach < 14 && k.boden >= 0) {
          const m = (this.luken[luken++] ??= this.netz('blech'));
          m.visible = true;
          m.position.copy(f.ort('handR', 0.10, this.p));
          m.position.x = x;
          m.position.y += 0.08 + nach * 0.03;
          m.rotation.set(-Math.PI / 2 + nach * 0.05, 0, nach * 0.12);
          m.scale.setScalar(1.35 * Math.min(1, (14 - nach) / 4));
        }
      }
      if (f.name === 'adnaya' && spezial && k.zeit > 6 && k.zeit < 62) {
        const n = kissen++, m = (this.kissen[n] ??= this.netz('mond')), s = (this.feder[n] ??= { h: 1, v: 0 }), da = Math.min(1, (k.zeit - 6) / 4) * Math.min(1, (62 - k.zeit) / 6);
        const d = Math.min(dt, 1 / 40);
        s.v += ((1 - s.h) * 260 - s.v * 11) * d;
        s.h = Math.min(1.3, Math.max(0.55, s.h + s.v * d));
        // Müde Monde heilen nicht: Dann ist das Kissen klein und blass
        const wach = k.trost > 0 && k.zeit < 40 ? 0.7 : 1, b = 0.60 * da * wach;
        m.visible = true;
        m.position.set(x - k.blick * 0.10, y + (k.boden < 0 ? 0.10 : b * 0.80 * s.h), -0.62);
        m.rotation.set(0, k.blick * 0.35, Math.sin(zeit * 1.6) * 0.06);
        m.scale.set(b * 1.15 / Math.sqrt(s.h), b * 1.05 * s.h, b * 0.7);
        if (dt > 0 && wach === 1) t.neu({ x, y: y + 0.3, z: -0.4, form: Form.Weich, g0: 1.9 * da, g1: 1.9 * da, dauer: 0.035, glut: 0.8 }, MOND, 0.20);
        // Schlafbläschen
        if (dt > 0 && k.boden >= 0 && k.zeit < 44 && k.zeit % 9 === 0 && Math.random() < dt * 48) t.neu({ x: x + k.blick * 0.25, y: y + 0.75, z: 0.4, vx: k.blick * 0.5, vy: 0.9, form: Form.Ring, dreh: 0, g0: 0.08, g1: 0.34, dauer: 0.9, glut: 0.7 }, WEISS, 0.7);
      }
    });
    for (let i = luken; i < this.luken.length; i++) this.luken[i]!.visible = false;
    for (let i = haufen; i < this.haufen.length; i++) for (const m of this.haufen[i]!) m.visible = false;
    for (let i = kissen; i < this.kissen.length; i++) this.kissen[i]!.visible = false;
  }

  /** Streifen über der fallenden Figur, davor staut sich die Luft. */
  private schweif(x: number, y: number, f: FigurBild, spezial: boolean): void {
    const t = this.teilchen, onno = f.name === 'onno', c = f.name === 'kai' ? TUERKIS : f.name === 'sojina' ? BERNSTEIN : f.name === 'adnaya' ? (spezial ? MOND : ROSA) : onno && spezial ? WEISS : f.farbe, g = onno ? 1.35 : f.name === 'adnaya' ? 0.7 : 1;
    for (let i = 0; i < (einstellungen.ruhig ? 2 : 4); i++) t.neu({ x: x + (Math.random() - 0.5) * 0.9 * g, y: y + (0.9 + Math.random() * 1.4) * g, z: -0.9 + Math.random() * 0.4, vx: 0.001, vy: 5, form: Form.Funke, streck: 20 * g, g0: 0.13 * g, g1: 0.02, dauer: 0.22, glut: 0.9 }, i % 4 ? c : WEISS, 0.7);
    t.neu({ x, y: y - 0.02, z: -0.4, form: Form.Ring, dreh: 0, streck: 3.4, g0: 0.24 * g, g1: 0.34 * g, dauer: 0.07, glut: 0.9 }, c, 0.45);
  }

  /** Unter dem Dach: Ein wackelnder Buckel in Spielerfarbe zeigt, wo sie gerade läuft. */
  private wandere(dt: number, zeit: number, k: Kaempfer, x: number, y: number, hell: Color, ziegel: readonly Mesh[]): void {
    // Kräftig statt hell, sonst brennt die Spielerfarbe zu Weiß aus
    const farbe = this.satt.copy(hell).multiplyScalar(1.9 / Math.max(hell.r, hell.g, hell.b));
    farbe.r **= 2; farbe.g **= 2; farbe.b **= 2;
    const t = this.teilchen, bald = k.versteckt <= TAUCHEN.warnung, w = bald ? 0.22 : 0.07;
    // Ein Buckel aus klappernden Ziegeln: in der Mitte hoch, am Rand flach
    ziegel.forEach((m, i) => {
      const u = (i - 3) / 3, hub = Math.abs(Math.sin(zeit * (bald ? 31 : 12) + i * 1.7)) * w;
      m.visible = true;
      m.position.set(x + u * 0.62, y + 0.05 + (1 - u * u) * 0.24 + hub, 0.22 + (i % 2) * 0.16);
      m.rotation.set(0.35, u * 0.5, -u * 0.75 + Math.sin(zeit * (bald ? 37 : 14) + i) * w);
      m.scale.setScalar(1.15);
    });
    if (dt <= 0) return;
    if (Math.abs(k.vx) > 30 || bald) {
      if (Math.random() < dt * 40) this.brocken(x, y, TON, 1, bald ? 5 : 3);
      if (Math.random() < dt * 30) t.staub(x, y, 2, 0.5, Math.abs(k.vx) > 30 ? -Math.sign(k.vx) : 0);
    }
    // Schein in Spielerfarbe, damit man sie nie verliert
    t.neu({ x, y: y + 0.12, z: 0.2, form: Form.Ring, dreh: 0, streck: 4, g0: 0.52, g1: 0.52, dauer: 0.06, glut: 0.9 }, farbe, 1);
    for (const s of [-1, 1]) t.neu({ x: x + s * 0.5, y: y + 0.1, z: 0.3, vx: s * 0.6, vy: 2.2 + Math.random() * 2, form: Form.Funke, streck: 5, zug: 2, g0: 0.10, g1: 0.02, dauer: 0.3, glut: 1 }, farbe, 0.9);
    t.neu({ x, y: y + 0.2, z: 0.1, form: Form.Weich, g0: 2.4, g1: 2.4, dauer: 0.06, glut: 0.9 }, farbe, 0.5);
  }

  /** Heilung: grüne Kreuzchen und Sterne steigen auf. */
  heile(x: number, y: number): Wucht {
    const t = this.teilchen;
    for (let i = 0; i < 26; i++) t.neu({ x: x + (Math.random() - 0.5) * 1.1, y: y + Math.random() * 0.8, z: 0.3, vx: (Math.random() - 0.5) * 0.8, vy: 1.4 + Math.random() * 2.4, form: Form.Funke, streck: 1, zug: 1, g0: 0.24, g1: 0.03, dauer: 0.7 + Math.random() * 0.5, glut: 1 }, i % 3 ? HEIL : MOND, 1);
    t.neu({ x, y: y + 0.5, z: 0.3, form: Form.Ring, dreh: 0, g0: 0.4, g1: 2.6, dauer: 0.5, glut: 0.9 }, HEIL, 0.8);
    return { x, y: y + 0.5, welle: 0, ruck: 0, licht: HEIL, hell: 1.1, dauer: 0.7 };
  }
}
