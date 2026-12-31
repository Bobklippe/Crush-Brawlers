import { Color, Matrix4, Vector2, Vector3, type IUniform, type SkinnedMesh } from 'three';
import { einstellungen } from '../einstellungen';
import { Schlag } from '../regeln/angriffe';
import { Lage, reitet, type Kaempfer } from '../regeln/spiel';
import { Form, type Teilchensystem } from './effekte';
import type { Stil } from './spurstil';

/**
 * Waffen, die auf das Gespielte reagieren: Ein Wert je Waffe steigt mit jedem Einsatz in fünf Stufen und fällt nach einer Pause von selbst.
 * Jede Waffe antwortet in ihrem eigenen Stoff: Eisen glüht, Runen leuchten, Stein staubt, Backen werden rot, die Laserklinge wird weiß.
 * Nur Anzeige, nie ein Vorteil. Das Leuchten selbst malt `WAFFE` in material.ts, hier entstehen der Wert und die Teilchen.
 */
export const HITZE = { schuesse: 5, super: 2, pause: 0.85, kuehlt: 0.24 } as const;

/** 0 kalt bis 1 voll, dazu was nach dem Aufhören noch ausklingt. */
export class Hitze {
  /** Weich nachgezogen, für die Anzeige. */
  zeigt = 0;
  /** So heiß war es beim Aufhören. 0, solange nichts ausklingt. */
  nach = 0;
  private wert = 0;
  still = 9;
  private seitNach = 0;
  /** Zwei Treffer eines Schwungs zählen als einer. */
  einsatz(): void { if (this.still < 0.09) return; this.wert = Math.min(1, this.wert + 1 / HITZE.schuesse); this.feuert(); }
  private feuert(): void { this.still = 0; this.nach = 0; }
  /** `dauer`: Der Super läuft, es heizt durchgehend. `sofort`: Das Ausklingen wartet die Pause nicht ab. */
  schritt(dt: number, dauer: boolean, sofort: boolean): void {
    const vorher = this.still;
    this.still += dt; this.seitNach += dt;
    if (dauer) { this.wert = Math.min(1, this.wert + dt / HITZE.super); this.feuert(); }
    const pause = sofort ? 0.18 : HITZE.pause;
    if (vorher < pause && this.still >= pause && this.wert > 0) { this.nach = this.wert; this.seitNach = 0; }
    if (this.still > HITZE.pause * 1.5) this.wert = Math.max(0, this.wert - dt * HITZE.kuehlt);
    this.zeigt += (this.wert - this.zeigt) * (1 - Math.exp(-dt * 9));
    if (this.zeigt < 0.01) this.zeigt = 0;
  }
  /** Was vom Ausklingen übrig ist, 1 bis 0. `lang` in Sekunden. */
  rest(lang: number): number { return this.nach > 0 ? Math.max(0, 1 - this.seitNach / lang) : 0; }
  get seit(): number { return this.seitNach; }
  ruhe(): void { this.zeigt = this.nach = this.wert = 0; this.still = 9; }
}

const DAMPF = new Color(0.80, 0.84, 0.92), ROTDAMPF = new Color(1.05, 0.62, 0.50), GLUTROT = new Color(3.4, 0.30, 0.05), GOLDSTAUB = new Color(4.4, 2.9, 0.8), NEBEL = new Color(0.62, 0.86, 1.1);
const ZIEGEL = new Color(0.80, 0.27, 0.15), ZIEGELHELL = new Color(1.05, 0.50, 0.32), FUNKE = new Color(4.4, 2.0, 0.5), MONDSTAUB = new Color(2.7, 3.0, 5.0), MONDGOLD = new Color(4.6, 3.5, 1.5), BLITZ = new Color(1.8, 4.2, 4.0);

/** Dampfwolke, gemeinsam für Beepbobs Rohr und Onnos Laterne. */
export function dampfe(t: Teilchensystem, p: Vector3, voll: number, rest: number, seit: number, rot = false): void {
  const g = 0.5 + voll * 0.6;
  t.neu({ x: p.x + (Math.random() - 0.5) * 0.1, y: p.y + 0.04, z: p.z + 0.12, vx: Math.sin(seit * 5) * 0.35 + (Math.random() - 0.5) * 0.4, vy: 1.3 + Math.random() * (0.6 + voll * 1.3), form: Math.random() < 0.45 ? Form.Staub : Form.Weich, zug: 0.7, g0: 0.10 * g, g1: (0.45 + Math.random() * 0.45) * g, dauer: 0.7 + voll * 0.6 + Math.random() * 0.4, vd: 1.2 }, rot ? ROTDAMPF : DAMPF, (0.13 + voll * 0.09) * (0.4 + 0.6 * rest));
}

/** `art` wählt den Stoff in material.ts. `knochen` bis `bis` gehören zur Waffe, gemessen wird im Raum des ersten. */
interface Waffenart { art: number; knochen: string; bis?: string; zaehlt: 'treffer' | 'schlag' }
export const WAFFEN = {
  onno: { art: 1, knochen: 'kette6', bis: 'kette3', zaehlt: 'treffer' },
  sojina: { art: 2, knochen: 'griff', zaehlt: 'treffer' },
  tilda: { art: 3, knochen: 'hammer', zaehlt: 'treffer' },
  adnaya: { art: 4, knochen: 'kopf', zaehlt: 'schlag' },
  kai: { art: 5, knochen: 'klinge', zaehlt: 'schlag' },
} as const satisfies Record<string, Waffenart>;
type Figur = keyof typeof WAFFEN;

export class Waffenglut {
  readonly hitze = new Hitze();
  readonly art: Waffenart;
  /** Wert, Ausklingen von 0 bis 1, Schein nach dem Super. */
  private readonly werte = new Vector3();
  readonly uniforms: Record<string, IUniform> = { uWaffe: { value: this.werte }, uWaffeM: { value: new Matrix4() }, uWaffenkn: { value: new Vector2(-1, -1) } };
  /** Nach dem Super: Sekunden, in denen Nebel oder Mondstaub bleibt. */
  private zauber = 0;
  private imSuper = false;
  private takt = 0;
  private atem = 0;
  private gezaehlt = 0;
  private readonly p = new Vector3();

  constructor(readonly figur: Figur, private readonly teilchen: Teilchensystem, private readonly ort: (knochen: string, weit: number, ziel: Vector3) => Vector3) { this.art = WAFFEN[figur]; }

  /** Merkt sich, wo die Waffe in Ruhehaltung sitzt. Geht mit jedem Skin, weil nur die Knochen zählen. */
  miss(netz: SkinnedMesh): void {
    const nr = (n: string) => netz.skeleton.bones.findIndex((b) => b.name === n), i = nr(this.art.knochen), j = this.art.bis ? nr(this.art.bis) : i;
    if (i < 0 || j < 0) return;
    (this.uniforms.uWaffeM!.value as Matrix4).multiplyMatrices(netz.skeleton.boneInverses[i]!, netz.bindMatrix);
    (this.uniforms.uWaffenkn!.value as Vector2).set(Math.min(i, j), Math.max(i, j));
  }

  treffer(): void { if (this.art.zaehlt === 'treffer') this.zaehle(); }
  /** `mitWaffe`: Schläge mit Fuß oder Faust lassen Beepbobs Klinge kalt. */
  schlag(mitWaffe: boolean): void { if (this.art.zaehlt === 'schlag' && (mitWaffe || this.figur === 'adnaya')) this.zaehle(); }
  /** Ohne Treffer, aber doch ein Einsatz: Onnos Lichtstoß. */
  zaehle(): void { this.hitze.einsatz(); this.gezaehlt++; }
  ruhe(): void { this.hitze.ruhe(); this.zauber = 0; this.imSuper = false; this.werte.set(0, 0, 0); }

  private streue(n: number, dt: number, tu: () => void): void {
    this.takt += dt * n * (einstellungen.ruhig ? 0.5 : 1);
    for (let i = Math.min(4, Math.floor(this.takt)); i > 0; i--) tu();
    this.takt %= 1;
  }

  /** Liefert, wie stark sie in diesem Augenblick ausatmet, sonst 0. `schwingt`: Die Waffe ist gerade im Schwung. */
  schritt(dt: number, zeit: number, k: Kaempfer, schwingt: boolean, stil: Stil | null): number {
    if (dt <= 0) return 0;
    const h = this.hitze, w = this.werte, t = this.teilchen, p = this.p, q = () => Math.random() - 0.5, neu = this.gezaehlt > 0;
    this.gezaehlt = 0;
    const tobt = this.figur !== 'kai' && ((k.lage === Lage.Angriff && k.angriff === Schlag.Super) || (this.figur === 'adnaya' && reitet(k)));
    if (this.imSuper && !tobt) this.zauber = 4.5;
    h.schritt(dt, tobt, this.imSuper && !tobt || (this.figur === 'onno' && h.zeigt > 0.95));
    this.imSuper = tobt;
    this.zauber = tobt ? 0 : Math.max(0, this.zauber - dt);
    w.set(h.zeigt, h.nach > 0 ? Math.min(1, h.seit / 2.6) : 0, Math.min(1, this.zauber / 1.2));
    if (h.zeigt === 0 && h.nach === 0 && this.zauber === 0) return 0;
    const g = h.zeigt, aus = h.nach;
    t.stil = null;
    let haucht = 0;
    if (this.figur === 'onno') {
      if (g > 0.05) { this.ort('kette6', 0.24, p); t.neu({ x: p.x, y: p.y, z: p.z + 0.13, form: Form.Weich, g0: 0.7 + g * 0.7, g1: 0.7 + g * 0.7, dauer: 0.03, glut: 0.6 }, GLUTROT, 0.16 * g); }
      const rest = h.rest(0.6 + aus * 2.8);
      if (rest > 0) this.streue((4 + aus * 30) * (0.3 + 0.7 * rest), dt, () => { this.ort('kette6', 0.05 + Math.random() * 0.06, p); dampfe(t, p, aus, rest, h.seit, Math.random() < 0.45); });
    } else if (this.figur === 'sojina') {
      const rest = h.rest(1.2 + aus * 1.4);
      if (rest > 0) this.streue(10 + aus * 34 * rest, dt, () => {
        this.ort('griff', 0.12 + Math.random() * aus * 0.92, p);
        t.neu({ x: p.x + q() * 0.06, y: p.y + q() * 0.06, z: p.z + 0.1, vx: q() * 0.7, vy: 0.35 + Math.random() * 0.7, form: Form.Funke, streck: 1, zug: 1.2, g0: 0.11 + Math.random() * 0.07, g1: 0.02, dauer: 0.6 + Math.random() * 0.6, glut: 1 }, GOLDSTAUB, 0.9);
      });
      // Volles Muster: Der Stein an der Parierstange blitzt auf
      if (g > 0.92 && (neu || Math.sin(zeit * 5) > 0.995)) { this.ort('griff', 0.08, p); t.neu({ x: p.x, y: p.y, z: p.z + 0.2, form: Form.Funke, streck: 1, g0: 0.62, g1: 0.05, dauer: 0.32, glut: 1 }, GOLDSTAUB, 1); }
      if (this.zauber > 0) this.streue(26 * Math.min(1, this.zauber / 1.5), dt, () => {
        this.ort('griff', 0.1 + Math.random() * 0.95, p);
        t.neu({ x: p.x, y: p.y, z: p.z - 0.05 + q() * 0.3, vx: q() * 0.4, vy: 0.15 + Math.random() * 0.3, form: Form.Staub, zug: 0.8, g0: 0.14, g1: 0.5 + Math.random() * 0.25, dauer: 0.9, vd: q() * 2, glut: 0.35 }, NEBEL, 0.17);
      });
    } else if (this.figur === 'tilda') {
      if (neu) { this.ort('hammer', 0.62, p); for (let i = 0; i < 3 + g * 9; i++) { const a = Math.random() * 6.283, v = 2 + Math.random() * 4; t.neu({ x: p.x, y: p.y, z: p.z + 0.15, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 1, form: Form.Funke, streck: 6, zug: 2.5, schwer: 11, g0: 0.08, g1: 0.02, dauer: 0.3 + Math.random() * 0.2, glut: 1 }, FUNKE, 1); } }
      const staub = (x: number, y: number, z: number, vx: number, vy: number, gr: number, a: number) => t.neu({ x, y, z, vx, vy, form: Form.Staub, zug: 2.6, schwer: 0.8, g0: 0.12 * gr, g1: (0.4 + Math.random() * 0.35) * gr, dauer: 0.45 + Math.random() * 0.4, vd: q() * 3 }, Math.random() < 0.4 ? ZIEGELHELL : ZIEGEL, a);
      // Ab drei Treffern zieht jeder Schwung roten Ziegelstaub mit
      if (schwingt && g > 0.5) this.streue(60 * g, dt, () => { this.ort('hammer', 0.55 + Math.random() * 0.12, p); staub(p.x + q() * 0.15, p.y + q() * 0.15, p.z - 0.1, q(), 0.2 + q(), 0.9, 0.42); });
      // Danach klopft sie den Hammer ab, je staubiger, desto öfter
      if (aus > 0.3 && !schwingt) for (let i = 0; i < Math.round(aus * 3); i++) {
        const wann = 0.15 + i * 0.34;
        if (h.seit - dt < wann && h.seit >= wann) { this.ort('hammer', 0.60, p); haucht = Math.max(haucht, 0.5); for (let j = 0; j < 9; j++) staub(p.x + q() * 0.2, p.y - 0.03, p.z + 0.1, q() * 2.6, -0.5 - Math.random() * 1.2, 0.85, 0.5 * (1 - i * 0.2)); }
      }
    } else if (this.figur === 'adnaya') {
      // Sie schnauft: kleine Wölkchen im Takt, erst schnell, dann ruhiger
      const zuege = Math.round(1 + aus * 4);
      this.atem = aus > 0 ? this.atem - dt : 0.1;
      if (aus > 0 && this.atem <= 0 && h.rest(zuege * 0.62) > 0 && k.lage !== Lage.Angriff) {
        this.atem = 0.42 + h.seit * 0.07; haucht = 0.4 + aus * 0.6;
        this.ort('mund', 0, p);
        for (let j = 0; j < 4; j++) t.neu({ x: p.x + k.blick * (0.06 + j * 0.03), y: p.y - 0.01, z: p.z + 0.14, vx: k.blick * (0.9 + Math.random() * 0.6), vy: 0.15 + q() * 0.4, form: j % 2 ? Form.Staub : Form.Weich, zug: 2.4, schwer: -0.5, g0: 0.07, g1: 0.24 + aus * 0.16, dauer: 0.55, vd: 1, glut: 0.2 }, DAMPF, 0.34);
      }
      if (this.zauber > 0) this.streue(22 * Math.min(1, this.zauber / 1.5), dt, () => {
        this.ort('kopf', 0.24 + Math.random() * 0.2, p);
        t.neu({ x: p.x + q() * 0.42, y: p.y, z: p.z + 0.2, vx: q() * 0.2, vy: -0.15 - Math.random() * 0.3, form: Form.Funke, streck: 1, zug: 0.5, g0: 0.05 + Math.random() * 0.09, g1: 0.01, dauer: 0.35 + Math.random() * 0.5, glut: 1 }, Math.random() < 0.35 ? MONDGOLD : MONDSTAUB, 1);
      });
    } else if (g > 0.15) {
      // Am Griff springen kleine Zickzackblitze über, beim Abkühlen seltener
      t.stil = stil;
      this.streue((aus > 0 ? 5 : 3 + g * 13) * g, dt, () => {
        this.ort('klinge', Math.random() * 0.16, p);
        let x = p.x, y = p.y, a = Math.random() * 6.283;
        for (let j = 0; j < 4; j++) {
          const l = 0.035 + Math.random() * 0.03 * (1 + g);
          a += q() * 2.2;
          t.neu({ x: x + Math.cos(a) * l, y: y + Math.sin(a) * l, z: p.z + 0.2, vx: Math.cos(a) * 0.001, vy: Math.sin(a) * 0.001, form: Form.Funke, streck: 6, zug: 0, g0: l * 0.36, g1: l * 0.25, dauer: 0.07 + Math.random() * 0.05, glut: 1 }, BLITZ, 1);
          x += Math.cos(a) * l * 1.7; y += Math.sin(a) * l * 1.7;
        }
      });
      this.ort('klinge', 0.66, p);
      t.neu({ x: p.x, y: p.y, z: p.z - 0.1, form: Form.Weich, g0: 1.5, g1: 1.5, dauer: 0.03, glut: 1 }, BLITZ, 0.10 * g * (0.75 + 0.25 * Math.sin(zeit * 53)));
      t.stil = null;
    }
    return haucht;
  }
}
