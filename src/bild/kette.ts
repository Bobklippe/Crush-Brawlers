import { Quaternion, Vector3, type Bone, type Object3D } from 'three';
import { druck } from './druck';

/**
 * Eisenkette mit einem schweren Gewicht am Ende, zum Beispiel Onnos Laterne.
 * Jedes Gelenk ist ein Punkt mit Masse, die Glieder halten nur ihren Abstand. Schwerkraft, Pendeln und
 * Fliehkraft entstehen dadurch von selbst: Schwingt die Hand schnell, zieht das Gewicht die Kette straff.
 */
const TAKT = 1 / 240, RUNDEN = 14, SCHWER = 24, LUFT = 0.5, GLIEDREIBUNG = 3;
const HOCH = new Vector3(0, 1, 0);

/** Kugeln am Körper, an denen das Gewicht abprallt. */
export interface Hindernis { knochen: Bone; r: number }

export class Kette {
  private readonly p: Vector3[];
  private readonly alt: Vector3[];
  private readonly laenge: number[];
  /** Kehrwert der Masse. Der Anfang hängt fest, die Laterne ist viel schwerer als ein Glied. */
  private readonly leicht: number[];
  private readonly hier = new Vector3();
  private readonly davor = new Vector3();
  private readonly richtung = new Vector3();
  private readonly richtungAlt = new Vector3();
  private neu = true;
  private readonly stelle = new Vector3();
  private readonly mit = new Vector3();
  private readonly fahrt = new Vector3();
  private readonly t = { a: new Vector3(), b: new Vector3(), s: new Vector3(), w: new Vector3(), q: new Quaternion(), r: new Quaternion(), d: new Quaternion() };

  /** `glieder` von der Hand nach außen, das letzte trägt das Gewicht und ist `ende` Meter lang. `dick` ist der Radius des Gewichts. */
  constructor(private readonly glieder: readonly Bone[], ende: number, private readonly dick: number, private readonly hindernisse: readonly Hindernis[], private readonly traeger: Object3D) {
    this.laenge = glieder.map((_, i) => glieder[i + 1]?.position.length() ?? ende);
    this.p = Array.from({ length: glieder.length + 1 }, () => new Vector3());
    this.alt = this.p.map(() => new Vector3());
    this.leicht = this.p.map((_, i) => (i === 0 ? 0 : i === glieder.length ? 0.10 : i === glieder.length - 1 ? 0.25 : 1));
  }

  loslassen(): void { this.neu = true; }

  /** `straff` 0 bis 1 spannt die Kette in Richtung des Griffs, damit sie im Treffer dort ist, wo die Regeln ihn zählen. */
  schritt(dt: number, straff: number, boden: (x: number) => number, wind: number, sog = 0): void {
    const { a, b, s, q } = this.t, erstes = this.glieder[0]!, halter = erstes.parent!;
    this.davor.copy(this.hier);
    this.richtungAlt.copy(this.richtung);
    halter.matrixWorld.decompose(a, q, s);
    const mass = s.y;
    this.hier.copy(erstes.position).applyMatrix4(halter.matrixWorld);
    this.richtung.copy(HOCH).applyQuaternion(this.t.d.copy(q).multiply(erstes.quaternion.identity()));
    if (this.hier.distanceToSquared(this.davor) > 9) this.neu = true;
    const n = this.p.length;
    if (this.neu) {
      this.davor.copy(this.hier);
      this.richtungAlt.copy(this.richtung);
      let y = this.hier.y;
      for (let i = 0; i < n; i++) {
        this.p[i]!.set(this.hier.x, y, this.hier.z);
        this.alt[i]!.copy(this.p[i]!);
        y -= (this.laenge[i] ?? 0) * mass;
      }
      this.neu = false;
      this.stelle.setFromMatrixPosition(this.traeger.matrixWorld);
    }
    // Armschwung beim Laufen und Drehen trägt die schwere Laterne mit, statt sie hochzuschleudern. Im Schlag wirkt alles voll.
    a.setFromMatrixPosition(this.traeger.matrixWorld);
    this.mit.copy(this.hier).sub(this.davor).sub(a).add(this.stelle).multiplyScalar(0.88 * (1 - Math.min(1, straff)));
    this.fahrt.copy(a).sub(this.stelle);
    this.stelle.copy(a);
    const zeitraum = Math.min(dt, 1 / 15), teile = Math.ceil(zeitraum / TAKT - 0.01), h = teile > 0 ? zeitraum / teile : 0;
    // Die Laterne ist schwer: Eine Explosion schubst sie nur an, während Stoff und Haare davonfliegen
    const zug = this.t.w.set(wind * 0.5, 0, 0);
    druck.wehe(this.p[n - 1]!, zug);
    zug.multiplyScalar(0.9);
    // Reibung in den Gliedern: Das Schwingen gegenüber dem Körper kommt träge zur Ruhe
    const reibt = straff > 0 ? 0 : 1 - Math.exp(-GLIEDREIBUNG * h);
    if (teile > 0) this.fahrt.divideScalar(teile);
    for (let j = 1; j <= teile; j++) {
      const u = j / teile, bremse = Math.exp(-LUFT * h);
      for (let i = 1; i < n; i++) {
        const p = this.p[i]!, o = this.alt[i]!;
        a.copy(p).sub(o).multiplyScalar(bremse);
        a.lerp(this.fahrt, reibt);
        // Schneller als 45 m/s wird nichts, sonst reißt die Kette im Bild
        a.clampLength(0, 45 * h);
        p.addScaledVector(this.mit, 1 / teile);
        o.copy(p);
        p.add(a);
        p.addScaledVector(zug, h * h);
        p.y -= (SCHWER - sog) * h * h;
      }
      this.p[0]!.lerpVectors(this.davor, this.hier, u);
      if (straff > 0) {
        // Zug nach außen: sanft genug zum Ausschwingen, stark genug für den Treffer
        const spannt = 1 - Math.exp(-h * 70 * straff);
        b.lerpVectors(this.richtungAlt, this.richtung, u).normalize();
        a.copy(this.p[0]!);
        for (let i = 1; i < n; i++) this.p[i]!.lerp(a.addScaledVector(b, this.laenge[i - 1]! * mass), spannt);
      }
      for (let r = 0; r < RUNDEN; r++) {
        for (let i = 1; i < n; i++) {
          const v = this.p[i - 1]!, w = this.p[i]!, gv = this.leicht[i - 1]!, gw = this.leicht[i]!;
          a.copy(w).sub(v);
          const l = a.length() || 1e-6, k = (l - this.laenge[i - 1]! * mass) / l / (gv + gw);
          v.addScaledVector(a, k * gv);
          w.addScaledVector(a, -k * gw);
        }
      }
      // Gewicht und Glieder bleiben über dem Boden und außerhalb des Körpers
      for (let i = 1; i < n; i++) {
        const p = this.p[i]!, r = i >= n - 2 ? this.dick * mass : 0.02;
        const unten = boden(p.x) + r;
        if (p.y < unten && p.y > unten - 0.6) {
          // Neben der Kante hing sie tiefer als die Fläche: dann zügig, aber ohne Sprung wieder hinauf
          p.y = unten - p.y > 0.25 ? p.y + 6 * h : unten;
          this.alt[i]!.lerp(p, 0.06);   // schleift
        }
        if (straff < 0.5) for (const o of this.hindernisse) {
          a.setFromMatrixPosition(o.knochen.matrixWorld);
          const weg = p.distanceTo(a), soll = o.r + r * 0.7;
          if (weg < soll && weg > 1e-4) p.sub(a).multiplyScalar(soll / weg).add(a);
        }
      }
    }
    // Knochen entlang der Glieder ausrichten, ohne unnötiges Verdrehen
    const welt = this.t.q, dreh = this.t.r, d = this.t.d;
    halter.matrixWorld.decompose(a, welt, s);
    this.glieder.forEach((g, i) => {
      a.copy(this.p[i + 1]!).sub(this.p[i]!).normalize();
      b.copy(HOCH).applyQuaternion(welt);
      dreh.copy(d.setFromUnitVectors(b, a)).multiply(welt);
      g.quaternion.copy(welt.invert()).multiply(dreh);
      g.updateMatrix();
      g.updateWorldMatrix(false, true);
      welt.copy(dreh);
    });
  }
}
