import { Quaternion, Vector3, type Bone } from 'three';

/** Schneller darf ein Gelenk seinen Schwung nicht mitnehmen (Bogenmaß und Meter je Sekunde), sonst überdreht es. */
const DREHT_HOECHSTENS = 13, RUTSCHT_HOECHSTENS = 2.5;

interface Gelenk {
  knochen: Bone;
  /** Was die Bewegung zuletzt vorgab. Der Mixer schreibt unveränderte Werte nicht neu, deshalb kommt das vorher zurück. */
  roh: Quaternion; rohOrt: Vector3;
  /** Was zuletzt zu sehen war, und wie schnell es sich änderte. */
  sicht: Quaternion; sichtOrt: Vector3; dreht: Vector3; rutscht: Vector3;
  /** Abstand zur neuen Bewegung als Drehachse mal Winkel, klingt gedämpft aus. */
  weit: Vector3; weitV: Vector3; ort: Vector3; ortV: Vector3;
}

/**
 * Übergänge mit Trägheit: Die neue Bewegung läuft sofort voll, jedes Gelenk startet aber mit Lage und Schwung der alten
 * und gleitet kritisch gedämpft hinüber. So bleibt nichts stehen und nichts springt.
 */
export class Traegheit {
  private readonly gelenke: Gelenk[];
  private zaeh = 20;
  private frisch = true;
  private readonly q = new Quaternion();
  private readonly v = new Vector3();

  constructor(knochen: Iterable<Bone>) {
    this.gelenke = [...knochen].map((k) => ({
      knochen: k, roh: k.quaternion.clone(), rohOrt: k.position.clone(), sicht: k.quaternion.clone(), sichtOrt: k.position.clone(),
      dreht: new Vector3(), rutscht: new Vector3(), weit: new Vector3(), weitV: new Vector3(), ort: new Vector3(), ortV: new Vector3(),
    }));
  }

  /** Vor `mixer.update`. */
  vorher(): void { for (const g of this.gelenke) { g.knochen.quaternion.copy(g.roh); g.knochen.position.copy(g.rohOrt); } }

  /** Beim nächsten `nachher` ohne Übergang beginnen, etwa beim Erscheinen. */
  loslassen(): void { this.frisch = true; }

  /**
   * Nach `mixer.update`. `wechsel`: Eine andere Bewegung hat begonnen. `zaeh`: wie schnell der Rest abklingt (je Sekunde),
   * `schwung` 0 bis 1: wie viel vom alten Tempo mitgeht.
   */
  nachher(dt: number, wechsel: boolean, zaeh: number, schwung: number): void {
    if (wechsel) this.zaeh = zaeh;
    const y = this.zaeh, ab = Math.exp(-y * dt), { q, v } = this;
    for (const g of this.gelenke) {
      const k = g.knochen;
      g.roh.copy(k.quaternion); g.rohOrt.copy(k.position);
      if (this.frisch) { g.weit.set(0, 0, 0); g.weitV.set(0, 0, 0); g.ort.set(0, 0, 0); g.ortV.set(0, 0, 0); }
      else if (wechsel) {
        achse(q.copy(g.roh).invert().premultiply(g.sicht), g.weit);
        g.weitV.copy(g.dreht).clampLength(0, DREHT_HOECHSTENS).multiplyScalar(schwung);
        g.ort.copy(g.sichtOrt).sub(g.rohOrt);
        g.ortV.copy(g.rutscht).clampLength(0, RUTSCHT_HOECHSTENS).multiplyScalar(schwung);
      }
      if (dt > 0) { klinge(g.weit, g.weitV, y, ab, dt, v); klinge(g.ort, g.ortV, y, ab, dt, v); }
      const w = g.weit.length();
      if (w > 1e-4) k.quaternion.premultiply(q.setFromAxisAngle(v.copy(g.weit).divideScalar(w), w));
      if (g.ort.lengthSq() > 1e-9) k.position.add(g.ort);
      if (dt > 0) {
        if (this.frisch) { g.dreht.set(0, 0, 0); g.rutscht.set(0, 0, 0); }
        else { achse(q.copy(g.sicht).invert().premultiply(k.quaternion), g.dreht).divideScalar(dt); g.rutscht.copy(k.position).sub(g.sichtOrt).divideScalar(dt); }
      }
      g.sicht.copy(k.quaternion); g.sichtOrt.copy(k.position);
    }
    this.frisch = false;
  }
}

/** Kritisch gedämpft gegen null: genau gelöst, also unabhängig von der Bildrate. */
function klinge(x: Vector3, t: Vector3, y: number, ab: number, dt: number, hilfe: Vector3): void {
  hilfe.copy(x).multiplyScalar(y).add(t);
  x.addScaledVector(hilfe, dt).multiplyScalar(ab);
  t.addScaledVector(hilfe, -y * dt).multiplyScalar(ab);
}

/** Drehung als Achse mal Winkel, immer der kurze Weg. */
function achse(q: Quaternion, ziel: Vector3): Vector3 {
  const s = q.w < 0 ? -1 : 1, sin = Math.hypot(q.x, q.y, q.z);
  if (sin < 1e-7) return ziel.set(0, 0, 0);
  return ziel.set(q.x, q.y, q.z).multiplyScalar((s * 2 * Math.atan2(sin, q.w * s)) / sin);
}
