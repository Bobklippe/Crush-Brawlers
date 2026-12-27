import { BufferAttribute, MathUtils, Matrix4, Group, Mesh, Quaternion, SphereGeometry, Vector3, type BufferGeometry, type Bone, type Material, type Object3D } from 'three';
import { EBENE_FIGUR } from './licht';

/** Mitte des Mundes im Modell, Neigung des Gesichts dort und Größe, in Metern. */
export interface MundOrt { y: number; z: number; neigt: number; breit: number; hoch: number }

/** Gesichter als Zahlen: Brauen (+ zornig, - erschrocken), Lider in Grad (62 geschlossen, unter 0 aufgerissen), Mund 0 bis 1 offen. */
export interface Miene { braue: number; lid: number; mund: number }
export const MIENE = {
  anstrengung: { braue: 24, lid: 14, mund: 0.55 },
  schrei: { braue: 28, lid: 6, mund: 1 },
  schmerz: { braue: 20, lid: 56, mund: 0.8 },
  schreck: { braue: -24, lid: -14, mund: 1 },
  sorge: { braue: -14, lid: 4, mund: 0.18 },
  freude: { braue: -9, lid: 26, mund: 0.5 },
  zugekniffen: { braue: 26, lid: 62, mund: 0.12 },
  luftholen: { braue: 16, lid: 22, mund: 0.22 },
  lachen: { braue: -14, lid: 44, mund: 0.95 },
  wach: { braue: 10, lid: 0, mund: 0 },
} satisfies Record<string, Miene>;

/** Offener Mund: dunkel, oben eine Zahnreihe, unten die Zunge. Liegt flach auf dem Gesicht und wird mit dem Aufreißen höher. */
let mundform: BufferGeometry | null = null;
function offenerMund(): BufferGeometry {
  if (mundform) return mundform;
  const g = new SphereGeometry(1, 20, 14), p = g.getAttribute('position'), n = p.count, f = new Float32Array(n * 3), w = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    // Oben fast gerade, unten rund
    p.setY(i, y > 0 ? y * 0.55 : y);
    const zahn = y > 0.42 && z > 0, zunge = y < -0.45 && z > 0 && Math.abs(x) < 0.62;
    f.set(zahn ? [0.86, 0.82, 0.74] : zunge ? [0.55, 0.10, 0.12] : [0.085, 0.012, 0.022], i * 3);
    w.set([zahn ? 1 : 0.7, 1], i * 2);
  }
  g.setAttribute('color', new BufferAttribute(f, 3));
  g.setAttribute('uv', new BufferAttribute(w, 2));
  return (mundform = g);
}

/** Feder, die nachschwingt: Wert und Tempo. */
class Feder {
  w = 0;
  v = 0;
  constructor(private readonly hart: number, private readonly zaeh: number) {}
  schritt(dt: number, ziel = 0): number {
    const n = Math.max(1, Math.ceil(dt / 0.012)), h = dt / n;
    for (let i = 0; i < n; i++) { this.v += ((ziel - this.w) * this.hart - this.v * this.zaeh) * h; this.w += this.v * h; }
    return this.w;
  }
}

interface Gesichtsteil { knochen: Bone; ruhe: Quaternion; raum: Quaternion }

/**
 * Legt sich über jede fertige Bewegung: Der Oberkörper hängt beim Anlaufen nach und schwingt beim Bremsen vor,
 * Treffer knicken Rücken und Kopf in Schlagrichtung, der Blick folgt dem Gegner, das Gesicht zeigt, was los ist.
 * Gilt für alle Figuren mit den üblichen Knochen.
 */
export class Ausdruck {
  private readonly ruecken: Bone[];
  private readonly gesicht: { lider: Gesichtsteil[]; brauen: [Gesichtsteil, number][]; mund: Bone };
  /** Beugen nach vorn und zur Bildseite, in Bogenmaß. */
  private readonly beuge = new Feder(150, 13);
  private readonly neige = new Feder(150, 13);
  private readonly nick = new Feder(210, 13);
  private readonly halter = new Group();
  private readonly offen: Mesh;
  private gierKopf = 0;
  private nickKopf = 0;
  private staerke = 0;
  private readonly jetzt: Miene = { braue: 0, lid: 0, mund: 0 };
  /** Der Mixer schreibt unveränderte Werte nicht neu. Deshalb merken, was von ihm kam und was von hier. */
  private readonly stand: { knochen: Bone; basis: Quaternion; gesetzt: Quaternion }[] = [];
  private readonly mundBasis = new Vector3(1, 1, 1);
  private readonly mundGesetzt = new Vector3();
  private readonly t = { a: new Vector3(), quer: new Vector3(), hoch: new Vector3(), vor: new Vector3(), q: new Quaternion(), p: new Quaternion(), d: new Quaternion() };

  /** `knochen` in Ruhehaltung übergeben, `modell` ist der Knoten darüber. */
  constructor(knochen: ReadonlyMap<string, Bone>, private readonly modell: Object3D, material: Material, private readonly mund: MundOrt) {
    const k = (...n: string[]) => {
      const b = n.map((x) => knochen.get(x)).find(Boolean);
      if (!b) throw new Error(`Knochen fehlt: ${n[0]}`);
      return b;
    };
    modell.updateWorldMatrix(true, true);
    // Hängt am Kopf, ausgerichtet wie das Modell
    const kopf = k('kopf'), zumKopf = kopf.matrixWorld.clone().invert().multiply(modell.matrixWorld);
    this.offen = new Mesh(offenerMund(), material);
    this.halter.matrixAutoUpdate = false;
    this.halter.matrix.copy(zumKopf).multiply(new Matrix4().makeTranslation(0, mund.y, mund.z)).multiply(new Matrix4().makeRotationX(mund.neigt));
    this.offen.layers.set(EBENE_FIGUR);
    this.offen.frustumCulled = false;
    this.offen.visible = false;
    this.halter.add(this.offen);
    kopf.add(this.halter);
    const ab = modell.getWorldQuaternion(new Quaternion()).invert();
    const teil = (b: Bone): Gesichtsteil => ({ knochen: b, ruhe: b.quaternion.clone(), raum: ab.clone().multiply(b.getWorldQuaternion(new Quaternion())) });
    this.ruecken = [k('bauch'), k('brust'), k('hals'), k('kopf')];
    this.gesicht = { lider: [teil(k('lidL', 'lid.L')), teil(k('lidR', 'lid.R'))], brauen: [[teil(k('braueL', 'braue.L')), 1], [teil(k('braueR', 'braue.R')), -1]], mund: k('mund') };
    for (const b of [...this.ruecken, ...this.gesicht.lider.map((g) => g.knochen), ...this.gesicht.brauen.map((g) => g[0].knochen)]) this.stand.push({ knochen: b, basis: b.quaternion.clone(), gesetzt: new Quaternion(9, 9, 9, 9) });
  }

  /** Ein Treffer: `x`, `y` ist die Flugrichtung in der Welt, `kraft` 0 bis 1, `blick` wohin die Figur schaut. */
  treffer(x: number, y: number, kraft: number, blick: number): void {
    const l = Math.hypot(x, y) || 1, s = 5 + kraft * 13;
    // Der Körper wird weggeschoben, der Kopf kommt später nach
    this.beuge.v += (x / l) * blick * -s * 0.9 - (y / l) * s * 0.25;
    this.nick.v += (x / l) * blick * s * 1.1 - (y / l) * s * 0.8;
    this.neige.v += (Math.random() - 0.5) * s * 0.7;
  }
  /** Rückstoß für den, der getroffen hat. */
  rueckstoss(kraft: number): void { this.beuge.v -= 2 + kraft * 5; this.nick.v += 1 + kraft * 3; }

  /**
   * Nach dem Mischen der Bewegungen aufrufen, die Weltmatrizen müssen stimmen.
   * `schwung`: Beschleunigung in Blickrichtung (m/s²). `schau`: Punkt, den sie ansieht. `folgt` 0 bis 1: wie stark der Blick folgt.
   * `muede` 0 bis 1 lässt Schultern und Kopf hängen. `miene`: null überlässt das Gesicht der Bewegung.
   */
  schritt(dt: number, zeit: number, schwung: number, schau: Vector3 | null, folgt: number, muede: number, miene: Miene | null, biegsam: number): void {
    const { a, quer, hoch, vor, q, p, d } = this.t;
    for (const s of this.stand) if (s.knochen.quaternion.equals(s.gesetzt)) s.knochen.quaternion.copy(s.basis); else s.basis.copy(s.knochen.quaternion);
    const mund = this.gesicht.mund.scale;
    if (mund.equals(this.mundGesetzt)) mund.copy(this.mundBasis); else this.mundBasis.copy(mund);
    this.ruecken[0]!.updateMatrixWorld(true);
    this.modell.getWorldQuaternion(q);
    quer.set(1, 0, 0).applyQuaternion(q);
    hoch.set(0, 1, 0);
    vor.set(0, 0, 1).applyQuaternion(q);
    const zieht = MathUtils.clamp(schwung * -0.0042, -0.30, 0.30);
    const atem = Math.sin(zeit * (3.1 + muede * 3.4));
    const b = MathUtils.clamp(this.beuge.schritt(dt, zieht), -0.75, 0.75) * biegsam + muede * (0.17 + 0.05 * atem);
    const n = MathUtils.clamp(this.neige.schritt(dt), -0.5, 0.5) * biegsam;
    const kopf = MathUtils.clamp(this.nick.schritt(dt, zieht * 0.5), -0.8, 0.8) * biegsam + muede * (0.12 - 0.05 * atem);

    // Wohin schaut sie? Winkel im Raum der Figur, begrenzt wie bei einem echten Hals
    let gier = 0, nick = 0;
    if (schau && folgt > 0) {
      a.setFromMatrixPosition(this.ruecken[3]!.matrixWorld).negate().add(schau);
      const x = a.dot(quer), z = a.dot(vor), y = a.y;
      if (z > -0.4 * Math.abs(x)) {
        gier = MathUtils.clamp(Math.atan2(x, Math.max(z, 0.05)), -0.62, 0.62) * folgt;
        nick = MathUtils.clamp(-Math.atan2(y, Math.hypot(x, z) + 0.6), -0.55, 0.45) * folgt;
      }
    }
    const zu = 1 - Math.exp(-dt * 9);
    this.gierKopf += (gier - this.gierKopf) * zu;
    this.nickKopf += (nick - this.nickKopf) * zu;

    const teile = [[b * 0.42, n * 0.4, this.gierKopf * 0.05], [b * 0.58, n * 0.6, this.gierKopf * 0.15], [kopf * 0.45 + this.nickKopf * 0.4, n * 0.3, this.gierKopf * 0.35], [kopf * 0.55 + this.nickKopf * 0.6 - b * 0.25, n * 0.3, this.gierKopf * 0.45]] as const;
    this.ruecken.forEach((k, i) => {
      const [vorn, seite, dreh] = teile[i]!;
      if (Math.abs(vorn) + Math.abs(seite) + Math.abs(dreh) < 1e-4) return;
      // Drehung im Raum der Welt, umgerechnet in den Raum des Elternknochens
      d.setFromAxisAngle(quer, vorn).multiply(q.setFromAxisAngle(vor, seite)).multiply(q.setFromAxisAngle(hoch, dreh));
      k.parent!.getWorldQuaternion(p);
      k.quaternion.premultiply(q.copy(p).invert().multiply(d).multiply(p));
      k.updateMatrix();
      k.matrixWorld.multiplyMatrices(k.parent!.matrixWorld, k.matrix);
    });
    this.ruecken[0]!.updateMatrixWorld(true);
    this.zeigeMiene(dt, miene);
    for (const s of this.stand) s.gesetzt.copy(s.knochen.quaternion);
    this.mundGesetzt.copy(mund);
  }

  private zeigeMiene(dt: number, miene: Miene | null): void {
    const { a, q, d } = this.t;
    const G = this.gesicht;
    this.staerke = MathUtils.damp(this.staerke, miene ? 1 : 0, 16, dt);
    if (miene) for (const w of ['braue', 'lid', 'mund'] as const) this.jetzt[w] = MathUtils.damp(this.jetzt[w], miene[w], 22, dt);
    const auf = this.jetzt.mund * this.staerke, M = this.mund;
    this.offen.visible = auf > 0.08;
    // Weit offen wird er schmaler, wie beim Rufen
    this.offen.scale.set(M.breit * (1.08 - 0.25 * auf) * Math.min(1, auf * 4), M.hoch * auf, 0.016);
    this.offen.position.set(0, -M.hoch * 0.35 * auf, 0);
    if (this.staerke < 0.01) return;
    const stelle = (g: Gesichtsteil, x: number, y: number, z: number, grad: number) => {
      d.setFromAxisAngle(a.set(x, y, z), MathUtils.degToRad(grad));
      q.copy(g.raum).invert().multiply(d).multiply(g.raum).premultiply(g.ruhe);
      g.knochen.quaternion.slerp(q, this.staerke);
    };
    for (const l of G.lider) stelle(l, 1, 0, 0, this.jetzt.lid);
    for (const [r, s] of G.brauen) stelle(r, 0, 0, 1, this.jetzt.braue * s);
    const m = this.jetzt.mund;
    // Die Lippen bleiben als Oberlippe stehen und ziehen sich etwas zusammen
    G.mund.scale.lerp(a.set(1 - 0.2 * m, 1, 1), this.staerke);
    for (const g of [...G.lider, ...G.brauen.map((r) => r[0])]) g.knochen.updateMatrixWorld(true);
    G.mund.updateMatrixWorld(true);
  }
}
