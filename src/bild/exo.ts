import { Color, Quaternion, Vector3, type Bone } from 'three';
import { einstellungen } from '../einstellungen';
import { Schlag } from '../regeln/angriffe';
import { Lage, type Kaempfer } from '../regeln/spiel';
import { Form, type Teilchensystem } from './effekte';
import type { Stil } from './spurstil';

export const TUERKIS = new Color(0.10, 2.3, 2.0), TUERKISHELL = new Color(1.5, 4.0, 3.7);
/** Fächerwinkel der vier Federn, wie `FAECHER` in blender/papakai_teile.py. */
const FEDERN = [['fa3', 64], ['fb3', 36], ['fc3', 8], ['fd3', -22]] as const;
const HOCH = new Vector3(0, 1, 0), HINTEN = new Vector3(0, 0, -1), TIEFE = new Vector3(0, 0, 1);
const GRAD = Math.PI / 180;
const GLUTROT = new Color(3.4, 0.20, 0.04), DAMPF = new Color(0.80, 0.84, 0.92);
/** Heißes Rohr: So viele Schüsse hintereinander bis zum Höchsten, so lange feuert der Super bis dorthin (Sekunden). Nach `pause` ohne Feuer gilt es als aufgehört: Es dampft und kühlt ab. */
export const HITZE = { schuesse: 5, super: 2, pause: 0.85, kuehlt: 0.24 } as const;

/** Ein Knochen, den nicht die Bewegung, sondern der Anzug selbst stellt. Gedreht wird um Achsen des Modells in Ruhehaltung. */
class Gelenk {
  private readonly ruhe: Quaternion;
  private readonly welt = new Quaternion();
  constructor(readonly b: Bone) { this.ruhe = b.quaternion.clone(); b.getWorldQuaternion(this.welt); }
  dreh(q: Quaternion): void { this.b.quaternion.copy(this.welt).invert().multiply(q).multiply(this.welt).premultiply(this.ruhe); }
}

/** Beepbobs Anzug: Flügel klappen nur im Flug aus, Düsen flammen, wenn sie schieben. */
export class Exo {
  private readonly federn: { g: Gelenk; q: number; w: number }[] = [];
  private readonly wurzeln: { g: Gelenk; q: number }[] = [];
  private readonly duesen: Bone[];
  private readonly k: (n: string) => Bone;
  /** Farben für das Plasma vor der Mündung. */
  stile: { wurf: Stil | null; strahl: Stil | null } = { wurf: null, strahl: null };
  private auf = 0;
  private schub = 0;
  private schlag = 0;
  private takt = 0;
  /** 0 kalt bis 1 rot glühend, dazu die Zeit seit dem letzten Feuern, was davon noch dampft und wie heiß es beim Aufhören war. */
  private hitze = 0;
  private zeigt = 0;
  private still = 9;
  private dampf = 0;
  private dampfTakt = 0;
  private neigt = 0;
  private folgt = 0;
  private readonly zielt: { b: Bone; vor: Quaternion; an: boolean }[];
  private readonly a = new Quaternion();
  private readonly c = new Quaternion();
  private readonly p = new Vector3();
  private readonly r = new Vector3();

  /** In Ruhehaltung übergeben, also bevor eine Bewegung läuft. */
  constructor(knochen: ReadonlyMap<string, Bone>, private readonly teilchen: Teilchensystem, private readonly glut: { value: number }) {
    const k = this.k = (n: string) => { const b = knochen.get(n); if (!b) throw new Error(`Knochen fehlt: ${n}`); return b; };
    for (const [s, q] of [['L', 1], ['R', -1]] as const) {
      this.wurzeln.push({ g: new Gelenk(k(`fluegel${s}`)), q });
      for (const [n, w] of FEDERN) this.federn.push({ g: new Gelenk(k(n + s)), q, w });
    }
    this.zielt = ['brust', 'oberarmR'].map((n) => ({ b: k(n), vor: new Quaternion(), an: false }));
    this.duesen = [k('dueseL'), k('dueseR')];
  }

  /** Nach der Bewegung: Oberkörper und Arm folgen dem Dauerstrahl. Nächstes Bild nimmt `stelle` die Drehung zurück. */
  ziele(dt: number, zeit: number, k: Kaempfer): void {
    this.zielt[0]!.an = this.zielt[1]!.an = false;
    const feuert = k.strahlt || (k.lage === Lage.Angriff && k.angriff === Schlag.Super && k.zeit > 12);
    this.folgt += ((feuert ? 1 : 0) - this.folgt) * (1 - Math.exp(-dt * (feuert ? 22 : 10)));
    if (!feuert && this.folgt < 0.01) { this.folgt = 0; return; }
    this.neigt += ((k.strahlt ? Math.atan2(Math.sin(k.strahlWinkel * GRAD), Math.cos(k.strahlWinkel * GRAD) * k.blick) : 0) - this.neigt) * (1 - Math.exp(-dt * 34));
    // Der Oberkörper geht halb mit, beim Zielen steil nach oben oder unten nur so weit, wie es gesund aussieht, der Arm gleicht den Rest aus: Der Lauf zeigt immer genau in Richtung des Strahls
    this.kippe(this.zielt[0]!, Math.max(-0.5, Math.min(0.55, this.neigt * 0.5)) * k.blick * this.folgt);
    this.r.set(0, 1, 0).transformDirection(this.k('muendung').matrixWorld);
    const ist = Math.atan2(this.r.y, this.r.x * k.blick), weit = this.neigt + (k.strahlt ? Math.sin(zeit * 71) * 0.006 : 0) - ist;
    if (Math.abs(weit) < 2.2) this.kippe(this.zielt[1]!, weit * k.blick * this.folgt);
  }
  /** Dreht einen Knochen in der Bildebene. */
  private kippe(z: { b: Bone; vor: Quaternion; an: boolean }, w: number): void {
    z.vor.copy(z.b.quaternion); z.an = true;
    z.b.parent!.getWorldQuaternion(this.c);
    this.a.setFromAxisAngle(TIEFE, w).multiply(this.c);
    z.b.quaternion.premultiply(this.c.invert().multiply(this.a));
    z.b.updateMatrixWorld(true);
  }

  /** Vor der Bewegung aufrufen. */
  stelle(dt: number, zeit: number, k: Kaempfer, vy: number): void {
    for (const z of this.zielt) if (z.an) { z.b.quaternion.copy(z.vor); z.an = false; }
    const an = k.lage === Lage.Angriff, sturz = an && (k.angriff === Schlag.SpezialSturz || k.angriff === Schlag.LuftTief) && k.boden < 0;
    const start = an && k.angriff === Schlag.SpezialHoch && k.zeit >= 7 && k.zeit < 24, rutscht = an && (k.angriff === Schlag.SpezialSeite || k.angriff === Schlag.Lauf) && k.zeit > 7 && k.zeit < 26;
    const lager = an && k.angriff === Schlag.Super && k.boden < 0;
    const weit = k.fliegt || start || (sturz && k.zeit < 12) || lager ? 1 : 0;
    this.auf += (weit - this.auf) * (1 - Math.exp(-dt * (weit ? 15 : 9)));
    if (weit === 0 && this.auf < 0.03) this.auf = 0;
    const kraft = start || sturz ? 1.35 : k.fliegt ? 0.75 + (vy > 1 ? 0.3 : 0) : rutscht ? 0.8 : k.boden < 0 && vy > 4 ? 0.35 : 0;
    this.schub += (kraft - this.schub) * (1 - Math.exp(-dt * 24));
    this.schlag += dt * (k.fliegt ? 7.5 : 3);
    const u = this.auf, ruck = Math.sin(this.schlag) * 9 * u;
    for (const { g, q } of this.wurzeln) {
      this.a.setFromAxisAngle(HINTEN, -q * (6 + ruck) * GRAD * u);
      this.c.setFromAxisAngle(HOCH, q * (16 + 5 * Math.cos(this.schlag)) * GRAD * u);
      g.dreh(this.c.multiply(this.a));
    }
    for (const { g, q, w } of this.federn) {
      // Fächer auf dem Rücken zusammengeschoben, beim Ausklappen schießt jede Feder an ihren Platz
      this.a.setFromAxisAngle(HINTEN, q * (w - (w > 20 ? 84 : -86)) * (1 - u) * GRAD);
      g.dreh(this.a);
      g.b.scale.setScalar(u > 0.02 ? 0.52 + 0.48 * u : 0.001);
    }
    const flacker = 0.88 + 0.12 * Math.sin(zeit * 61) + 0.08 * Math.sin(zeit * 97);
    this.duesen.forEach((d) => d.scale.set(Math.max(0.001, Math.min(1, this.schub) * 0.9), Math.max(0.001, this.schub * flacker * 1.15), Math.max(0.001, Math.min(1, this.schub) * 0.9)));
  }

  /** Mündung der Kanone. */
  muendung(ziel: Vector3, weit = 0): Vector3 { return ziel.set(0, weit, 0).applyMatrix4(this.k('muendung').matrixWorld); }

  /** Ein Plasmaschuss hat den Lauf verlassen. */
  schoss(): void { this.hitze = Math.min(1, this.hitze + 1 / HITZE.schuesse); this.still = 0; this.dampf = 0; }

  /** Heißgeschossenes Rohr: glüht beim Feuern an, dampft nach dem Aufhören, umso mehr, je heißer es war. */
  private heiz(dt: number, k: Kaempfer): void {
    const vorher = this.still;
    this.still += dt;
    if (k.strahlt) { this.hitze = Math.min(1, this.hitze + dt / HITZE.super); this.still = 0; this.dampf = 0; }
    // Nach dem Strahl dampft es sofort, zwischen zwei Schüssen noch nicht
    const pause = k.strahlRest > 0 || this.hitze > 0.98 ? 0.18 : HITZE.pause;
    if (vorher < pause && this.still >= pause) this.dampf = this.hitze;
    if (this.still > HITZE.pause * 1.5) this.hitze = Math.max(0, this.hitze - dt * HITZE.kuehlt);
    this.zeigt += (this.hitze - this.zeigt) * (1 - Math.exp(-dt * 9));
    this.glut.value = this.zeigt < 0.01 ? 0 : this.zeigt;
    const t = this.teilchen, ruhig = einstellungen.ruhig;
    if (this.zeigt > 0.05) {
      this.muendung(this.p, -0.12);
      t.neu({ x: this.p.x, y: this.p.y, z: this.p.z + 0.15, form: Form.Weich, g0: 0.5 + this.zeigt * 0.7, g1: 0.5 + this.zeigt * 0.7, dauer: 0.03, glut: 0.3 }, GLUTROT, 0.20 * this.zeigt);
    }
    if (this.dampf <= 0) return;
    // Ein Schuss: ein Wölkchen. Voll heiß: dichter Dampf aus dem ganzen Lauf, gut drei Sekunden lang
    const voll = this.dampf, lang = 0.6 + voll * 2.8, rest = 1 - (this.still - pause) / lang;
    if (rest <= 0) { this.dampf = 0; return; }
    this.dampfTakt -= dt * (4 + voll * 34) * (0.3 + 0.7 * rest) * (ruhig ? 0.6 : 1);
    while (this.dampfTakt < 0) {
      this.dampfTakt += 1;
      this.muendung(this.p, -Math.random() * (0.05 + 0.42 * voll));
      const g = 0.5 + voll * 0.6;
      t.neu({ x: this.p.x + (Math.random() - 0.5) * 0.1, y: this.p.y + 0.04, z: this.p.z + 0.12, vx: Math.sin(this.still * 5) * 0.35 + (Math.random() - 0.5) * 0.4, vy: 1.3 + Math.random() * (0.6 + voll * 1.3), form: Math.random() < 0.45 ? Form.Staub : Form.Weich, zug: 0.7, g0: 0.10 * g, g1: (0.45 + Math.random() * 0.45) * g, dauer: 0.7 + voll * 0.6 + Math.random() * 0.4, vd: 1.2 }, DAMPF, (0.13 + voll * 0.09) * (0.4 + 0.6 * rest));
    }
  }

  /** Nach der Bewegung: Abgas, Licht an der Mündung, Glühen der Klinge. */
  glimme(dt: number, zeit: number, k: Kaempfer): void {
    if (dt <= 0) return;
    const t = this.teilchen, ruhig = einstellungen.ruhig;
    this.heiz(dt, k);
    this.takt -= dt;
    const jetzt = this.takt <= 0;
    if (jetzt) this.takt = 0.018;
    if (this.schub > 0.2) for (const d of this.duesen) {
      d.getWorldPosition(this.p);
      this.r.set(0, 1, 0).transformDirection(d.matrixWorld);
      t.neu({ x: this.p.x, y: this.p.y, z: this.p.z + 0.1, form: Form.Weich, g0: 0.75 * this.schub, g1: 0.7 * this.schub, dauer: 0.03, glut: 1 }, TUERKIS, 0.32);
      if (jetzt) t.neu({ x: this.p.x + this.r.x * 0.2, y: this.p.y + this.r.y * 0.2, z: this.p.z - 0.1, vx: this.r.x * 6 + (Math.random() - 0.5), vy: this.r.y * 6 + (Math.random() - 0.5), form: Form.Funke, zug: 3, streck: 5, g0: 0.09 * this.schub, g1: 0.02, dauer: 0.22, glut: 1 }, TUERKISHELL, 0.7);
    }
    const an = k.lage === Lage.Angriff, laedt = an && k.angriff === Schlag.SpezialStand && k.zeit < 13, sonne = an && k.angriff === Schlag.Super && k.zeit > 8 && !k.strahlt && k.strahlRest === 0;
    if (laedt || sonne) {
      t.stil = sonne ? this.stile.strahl : this.stile.wurf;
      // Plasma sammelt sich vor der Mündung, Funken stürzen hinein
      const voll = sonne ? Math.min(1, (k.zeit - 8) / 17) : Math.min(1, 0.25 + k.ladung / 40), g = sonne ? 0.35 + voll * 1.15 : 0.25 + voll * 0.5;
      this.muendung(this.p, sonne ? 0.15 + voll * 0.45 : 0.08);
      const zuck = 1 + 0.08 * Math.sin(zeit * 47);
      t.neu({ x: this.p.x, y: this.p.y, z: this.p.z + 0.2, form: Form.Weich, g0: g * 1.7 * zuck, g1: g * 1.7, dauer: 0.03, glut: 1 }, TUERKIS, ruhig ? 0.22 : 0.38);
      t.neu({ x: this.p.x, y: this.p.y, z: this.p.z + 0.25, form: Form.Weich, g0: g * 0.75 * zuck, g1: g * 0.7, dauer: 0.03, glut: 1 }, TUERKISHELL, 0.9);
      if (jetzt) for (let i = 0; i < (sonne ? 3 : 1); i++) {
        const w = Math.random() * 6.28, r = 0.6 + g * 0.8;
        t.neu({ x: this.p.x + Math.cos(w) * r, y: this.p.y + Math.sin(w) * r, z: 0.35, vx: -Math.cos(w) * r * 6, vy: -Math.sin(w) * r * 6, form: Form.Funke, streck: 7, zug: 0.3, g0: 0.07, g1: 0.03, dauer: 0.15, glut: 1 }, TUERKISHELL, 0.9);
      }
    }
    // Unterbrochen, aber noch Energie übrig: Die Mündung glüht nach und dampft
    t.stil = null;
    if (k.strahlRest > 0 && !k.strahlt) {
      t.stil = this.stile.strahl;
      this.muendung(this.p, 0.05);
      const g = 0.75 + 0.12 * Math.sin(zeit * 19);
      t.neu({ x: this.p.x, y: this.p.y, z: this.p.z + 0.2, form: Form.Weich, g0: g, g1: g, dauer: 0.03, glut: 1 }, TUERKIS, 0.5);
      t.neu({ x: this.p.x, y: this.p.y, z: this.p.z + 0.25, form: Form.Weich, g0: g * 0.4, g1: g * 0.4, dauer: 0.03, glut: 1 }, TUERKISHELL, 0.9);
      if (jetzt && Math.random() < 0.4) t.neu({ x: this.p.x, y: this.p.y, z: 0.3, vx: (Math.random() - 0.5) * 1.5, vy: 1.2 + Math.random(), form: Form.Funke, streck: 4, zug: 1, g0: 0.06, g1: 0.02, dauer: 0.35, glut: 1 }, TUERKISHELL, 0.8);
    }
    t.stil = null;
    // Die Klinge wirft einen schwachen Schein
    const klinge = this.k('klinge');
    if (klinge.scale.y > 0.3) {
      this.p.set(0, 0.62, 0).applyMatrix4(klinge.matrixWorld);
      const g = 0.9 + 0.05 * Math.sin(zeit * 31);
      t.neu({ x: this.p.x, y: this.p.y, z: this.p.z - 0.1, form: Form.Weich, g0: g, g1: g, dauer: 0.03, glut: 1 }, TUERKIS, 0.10);
    }
  }

  /** Neu erschienen: Flügel sofort eingeklappt. */
  ruhe(): void { this.auf = this.schub = this.hitze = this.zeigt = this.dampf = this.glut.value = 0; this.still = 9; }
}
