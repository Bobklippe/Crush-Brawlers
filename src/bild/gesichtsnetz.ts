/**
 * Legt eine Kopfform (`gesichtsform.ts`) auf die Netze einer Figur. Der Kopf ist unabhängig von allem, was darauf sitzt, deshalb drei Schichten:
 * Haut samt Augen, Lidern und Brauen wird wirklich verformt. Haare und Bart folgen der Haut an ihrer Wurzel, hängende Strähnen wandern als Ganzes mit und knicken nicht.
 * Hüte und Schmuck behalten ihre Form und werden nur passend gesetzt. Beepbobs Helm gehört zum Anzug und bleibt, wo er ist.
 */
import { BufferAttribute, Group, Matrix4, Skeleton, SkinnedMesh, Vector3, type Bone, type Object3D } from 'three';
import { formfeld, gemischt, malerei, masse, REGLER, type Kopf, type Marken, type Masse, type Punkt } from './gesichtsform';

type Schicht = 'haut' | 'haar' | 'bart' | 'hut' | 'schmuck';
const SCHICHT: Record<string, Schicht> = { Gesicht: 'haut', Koerper: 'haut', Haare: 'haar', Bart: 'bart', Kopfschmuck: 'hut', Krone: 'hut', Extra: 'schmuck' };
/** Beepbobs Gesicht hat keine Knochen für Lider und Mund, seine Maße sind am Modell abgelesen. */
const FEST: Record<string, Marken> = { kai: { links: [0.0345, 1.998, 0.09], rechts: [-0.0345, 1.998, 0.09], mund: [0, 1.937, 0.1], hals: 1.882 } };
const MITWANDERER = ['lidL', 'lidR', 'braueL', 'braueR', 'mund'] as const;
const OHR = -0.2, TIEFER = [-0.45, -0.7, -0.95];
const klemme = (x: number, a: number, b: number): number => Math.min(b, Math.max(a, x));
const weich = (a: number, b: number, x: number): number => { const t = klemme((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

interface Netz { netz: SkinnedMesh; schicht: Schicht; ort: Float32Array; normal: Float32Array; farbe: Float32Array; form: string; bunt: string; rund: boolean }

export class Gesichtsnetz {
  readonly masse: Masse;
  private readonly da = new Map<SkinnedMesh, Netz>();
  private readonly lage = new Map<string, Punkt>();
  private readonly versatz = new Map<string, Group>();
  private haut: Punkt | null = null;

  /** `ruhe` ist das Modell in Ruhehaltung, mit denselben Namen für Netze und Knochen wie die Figur. */
  constructor(private readonly figur: string, private readonly netze: readonly SkinnedMesh[], private readonly knochen: ReadonlyMap<string, Bone>, private readonly ruhe: Object3D) {
    ruhe.updateMatrixWorld(true);
    const v = new Vector3();
    ruhe.traverse((o) => { if ((o as Bone).isBone) this.lage.set(o.name, o.getWorldPosition(v).toArray()); });
    const ort = (n: string) => this.lage.get(n)!;
    this.masse = masse(FEST[figur] ?? { links: ort('lidL'), rechts: ort('lidR'), mund: ort('mund'), hals: ort('hals')[1] });
  }

  /** In Augenabständen, Nullpunkt zwischen den Augen. */
  private klein(a: ArrayLike<number>, i: number): Punkt { const m = this.masse; return [0, 1, 2].map((k) => (a[i * 3 + k]! - m.mitte[k]!) / m.weit) as Punkt; }
  /** Ort in Ruhehaltung, aus Augenabständen zurück in die Maße der Figur. */
  gross(q: Punkt): Punkt { const m = this.masse; return q.map((t, k) => t * m.weit + m.mitte[k]!) as Punkt; }
  /** Wo am Kopf ein Punkt des Netzes in Ruhe sitzt, für das Antippen. */
  wo(netz: SkinnedMesh, i: number): Punkt | null { const n = this.da.get(netz); return n ? this.klein(n.ort, i) : null; }

  private bereite(netz: SkinnedMesh): Netz | null {
    const alt = this.da.get(netz);
    if (alt) return alt;
    const art = netz.name.split('_')[0]!, schicht = this.figur === 'kai' && art === 'Haare' ? 'bart' : SCHICHT[art], vorlage = this.ruhe.getObjectByName(netz.name);
    if (!schicht || !(vorlage instanceof SkinnedMesh)) return null;
    // Die Punkte sind platzsparend gepackt, die Umrechnung steckt in den Bindematrizen. Ab hier gelten die echten Maße
    const m = new Matrix4().multiplyMatrices(vorlage.skeleton.bones[0]!.matrixWorld, vorlage.skeleton.boneInverses[0]!), g = netz.geometry.clone(), v = new Vector3();
    const P = netz.geometry.getAttribute('position'), N = netz.geometry.getAttribute('normal'), F = netz.geometry.getAttribute('color'), n = P.count, breit = F.itemSize;
    const ort = new Float32Array(n * 3), normal = new Float32Array(n * 3), farbe = new Float32Array(n * breit);
    let tief = Infinity;
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m).toArray(ort, i * 3); tief = Math.min(tief, v.y);
      v.fromBufferAttribute(N, i).transformDirection(m).toArray(normal, i * 3);
      for (let k = 0; k < breit; k++) farbe[i * breit + k] = F.getComponent(i, k);
    }
    // Taschen und Gürtel sind auch Schmuck, sitzen aber nicht am Kopf
    if (schicht === 'schmuck' && tief < this.masse.mitte[1] + this.masse.hals * this.masse.weit) return null;
    g.setAttribute('position', new BufferAttribute(ort.slice(), 3)); g.setAttribute('normal', new BufferAttribute(normal.slice(), 3)); g.setAttribute('color', new BufferAttribute(farbe.slice(), breit));
    netz.geometry = g;
    const zurueck = m.clone().invert();
    netz.bind(new Skeleton(netz.skeleton.bones, netz.skeleton.boneInverses.map((b) => b.clone().multiply(zurueck))), new Matrix4());
    const neu: Netz = { netz, schicht, ort, normal, farbe, form: '{}', bunt: '', rund: true };
    netz.userData.ruhe = netz.skeleton.boneInverses.map((b) => b.clone());
    this.da.set(netz, neu);
    return neu;
  }

  /** Hautton von der Stirn: An den Wangen verfälschen ihn Sommersprossen und Röte. */
  private hautton(n: Netz): Punkt {
    if (this.haut) return this.haut;
    const proben: number[][] = [[], [], []], b = n.farbe.length / (n.ort.length / 3);
    for (let i = 0; i < n.ort.length / 3; i++) { const [x, y, z] = this.klein(n.ort, i); if (Math.abs(x) < 0.3 && Math.abs(y - 0.68) < 0.2 && z > 0) proben.forEach((p, k) => p.push(n.farbe[i * b + k]!)); }
    return this.haut = proben.map((p) => p.sort((a, c) => a - c)[p.length >> 1] ?? 0.5) as Punkt;
  }

  /** Formt alles Sichtbare. `fein` rechnet auch Licht, Haare und Hüte neu, beim Ziehen an einem Regler reicht ohne. */
  forme(k: Kopf, fein = true): void {
    const alle = gemischt(k), nur = (ja: (r: (typeof REGLER)[number]) => boolean): Kopf => ({ fassung: 1, stil: '', staerke: 100, werte: Object.fromEntries(REGLER.filter((r) => alle[r.id] && ja(r)).map((r) => [r.id, alle[r.id]!])) });
    const form = nur((r) => !!r.feld), schaedel = nur((r) => r.art === 'ganz' ? r.teil === 'kopf' : !!r.feld && r.teil !== 'gruppen' && (r.art === 'gross' || r.teil === 'stirn')), farben = nur((r) => !r.feld);
    const ff = formfeld(form, this.masse), fs = formfeld(schaedel, this.masse), nf = JSON.stringify(form.werte), ns = JSON.stringify(schaedel.werte), nb = JSON.stringify(farben.werte);
    for (const netz of this.netze) {
      if (!netz.visible) continue;
      const n = this.bereite(netz);
      if (!n) continue;
      const soll = n.schicht === 'haar' || n.schicht === 'hut' ? ns : nf;
      if (n.schicht === 'haut') {
        if (n.form !== soll) { this.haeute(n, ff, soll === '{}', fein); n.rund = fein; n.form = soll; } else if (fein && !n.rund) { this.haeute(n, ff, soll === '{}', true); n.rund = true; }
        if (n.bunt !== nb && netz.name.startsWith('Gesicht')) { this.bemale(n, farben); n.bunt = nb; }
      } else if (fein && n.form !== soll) {
        if (n.schicht === 'haar') this.haare(n, fs); else if (n.schicht === 'bart') this.bart(n, ff); else this.setze(n, n.schicht === 'hut' ? fs : ff);
        n.form = soll;
      }
    }
    this.wandere(ff);
  }

  private haeute(n: Netz, f: (q: Punkt) => Punkt, leer: boolean, fein: boolean): void {
    const g = n.netz.geometry, P = g.getAttribute('position') as BufferAttribute, N = g.getAttribute('normal') as BufferAttribute, pa = P.array as Float32Array, na = N.array as Float32Array;
    pa.set(n.ort); na.set(n.normal);
    const unten = this.masse.mitte[1] + this.masse.hals * this.masse.weit, h = this.masse.weit * 0.01;
    if (!leer) for (let i = 0; i < n.ort.length; i += 3) {
      if (n.ort[i + 1]! <= unten) continue;
      const q: Punkt = [n.ort[i]!, n.ort[i + 1]!, n.ort[i + 2]!], v = f(q);
      pa.set(v, i);
      if (!fein) continue;
      // Wie sich die Fläche dreht, sagen drei winzige Schritte daneben
      const [a, b, c] = [0, 1, 2].map((k) => { const z: Punkt = [...q]; z[k]! += h; return f(z).map((t, j) => (t - v[j]!) / h); }) as [number[], number[], number[]], x = n.normal[i]!, y = n.normal[i + 1]!, z = n.normal[i + 2]!;
      let l = 0;
      for (let j = 0; j < 3; j++) { const p = (j + 1) % 3, r = (j + 2) % 3, t = (b[p]! * c[r]! - b[r]! * c[p]!) * x + (c[p]! * a[r]! - c[r]! * a[p]!) * y + (a[p]! * b[r]! - a[r]! * b[p]!) * z; na[i + j] = t; l += t * t; }
      l = Math.sqrt(l) || 1;
      for (let j = 0; j < 3; j++) na[i + j]! /= l;
    }
    P.needsUpdate = N.needsUpdate = true;
  }

  private bemale(n: Netz, k: Kopf): void {
    const C = n.netz.geometry.getAttribute('color') as BufferAttribute, c = C.array as Float32Array, b = C.itemSize, f = malerei(k, this.masse), haut = this.hautton(n);
    c.set(n.farbe);
    if (f) for (let i = 0; i < n.ort.length / 3; i++) {
      // Nur Haut, keine Augen, Brauen, Lippen oder Bemalung
      const ist = 1 - weich(0.3, 0.65, Math.max(...haut.map((t, j) => Math.abs(n.farbe[i * b + j]! / t - 1))));
      if (ist < 0.01) continue;
      const m = f([n.ort[i * 3]!, n.ort[i * 3 + 1]!, n.ort[i * 3 + 2]!], n.normal[i * 3 + 1]!);
      for (let j = 0; j < 3; j++) c[i * b + j]! *= 1 + ist * (m[j]! - 1);
    }
    C.needsUpdate = true;
  }

  /** Verschiebt jeden Punkt um das, was `d` in Augenabständen sagt. */
  private schiebe(n: Netz, d: (q: Punkt) => Punkt): void {
    const P = n.netz.geometry.getAttribute('position') as BufferAttribute, pa = P.array as Float32Array, w = this.masse.weit;
    for (let i = 0; i < n.ort.length / 3; i++) { const t = d(this.klein(n.ort, i)); for (let k = 0; k < 3; k++) pa[i * 3 + k] = n.ort[i * 3 + k]! + t[k]! * w; }
    P.needsUpdate = true;
  }
  private weg(f: (q: Punkt) => Punkt, q: Punkt): Punkt { const a = this.gross(q), b = f(a); return b.map((t, k) => (t - a[k]!) / this.masse.weit) as Punkt; }

  private haare(n: Netz, f: (q: Punkt) => Punkt): void {
    this.schiebe(n, ([x, y, z]) => {
      const a = this.weg(f, [klemme(x, -1.5, 1.5), Math.max(y, OHR), klemme(z, -2.2, 0.6)]);
      if (y >= OHR) return a;
      // Ab dem Ohr hängt das Haar. Wird der Kiefer darunter breiter, fällt es außen darüber
      const s = x < 0 ? -1 : 1, grund = a[0] * s;
      let aus = grund;
      for (const t of TIEFER) { const g = weich(t + 0.15, t - 0.1, y); if (g) aus = Math.max(aus, grund + g * (this.weg(f, [klemme(x, -1.1, 1.1), t, klemme(z, -2, 0.4)])[0] * s - grund)); }
      return [aus * s, a[1], a[2]];
    });
  }
  private bart(n: Netz, f: (q: Punkt) => Punkt): void {
    const kinn = this.masse.mund[1] - 0.5;
    this.schiebe(n, ([x, y, z]) => this.weg(f, [klemme(x, -1.1, 1.1), Math.max(y, kinn), klemme(z, -1.6, 0.35)]));
  }
  private setze(n: Netz, f: (q: Punkt) => Punkt): void {
    if (n.schicht === 'hut') {
      const [l, r, v, h, o] = ([[-1.25, 0.5, -0.8], [1.25, 0.5, -0.8], [0, 0.75, 0.25], [0, 0.4, -1.9], [0, 1.5, -0.7]] as Punkt[]).map((q) => this.weg(f, q)) as [Punkt, Punkt, Punkt, Punkt, Punkt];
      const mal = Math.max((r[0] - l[0]) / 2.5, (v[2] - h[2]) / 2.15), y = (l[1] + r[1] + v[1] + h[1]) / 4, hoch = y + Math.max(0, o[1] - y - mal) * 0.7, z = (v[2] + h[2]) / 2 + mal * 0.02;
      this.schiebe(n, (q) => [q[0] * mal, hoch + (q[1] - 0.5) * mal, z + (q[2] + 0.8) * mal]);
      return;
    }
    // Brille und Pfeife wandern als ein Stück, Ohrringe jeder für sich
    const mitten: [Punkt, Punkt] = [[0, 0, 0], [0, 0, 0]], zahl = [0, 0];
    let innen = false;
    for (let i = 0; i < n.ort.length / 3; i++) { const q = this.klein(n.ort, i), s = q[0] < 0 ? 0 : 1; zahl[s]!++; q.forEach((t, k) => { mitten[s]![k]! += t; }); if (Math.abs(q[0]) < 0.3) innen = true; }
    const ganz = mitten[0].map((t, k) => (t + mitten[1][k]!) / (zahl[0]! + zahl[1]!)) as Punkt, d = [0, 1].map((s) => this.weg(f, innen || !zahl[s] ? ganz : mitten[s]!.map((t) => t / zahl[s]!) as Punkt));
    this.schiebe(n, (q) => d[q[0] < 0 ? 0 : 1]!);
  }

  /** Lider, Brauen und Mund drehen sich um eigene Knochen. Die bekommen eine Zwischenstufe, so passen alle Bewegungen weiter. */
  private wandere(f: (q: Punkt) => Punkt): void {
    const um = new Map<string, Matrix4>();
    for (const name of MITWANDERER) {
      const k = this.knochen.get(name), q = this.lage.get(name);
      if (!k || !q) continue;
      let v = this.versatz.get(name);
      if (!v) { v = new Group(); k.parent!.add(v); v.add(k); this.versatz.set(name, v); }
      const d = f(q).map((t, i) => t - q[i]!) as Punkt;
      // In Ruhe stehen Kopf und Welt gleich ausgerichtet, sonst dreht die Umrechnung den Weg mit
      const eltern = this.ruhe.getObjectByName(name)!.parent!, w = new Vector3(...d);
      v.position.copy(w.applyMatrix4(new Matrix4().extractRotation(eltern.matrixWorld).invert())).divideScalar(eltern.getWorldScale(new Vector3()).x);
      um.set(name, new Matrix4().makeTranslation(-d[0], -d[1], -d[2]));
    }
    for (const { netz } of this.da.values()) netz.skeleton.bones.forEach((b, i) => { const t = um.get(b.name); if (t) netz.skeleton.boneInverses[i]!.copy((netz.userData.ruhe as Matrix4[])[i]!).multiply(t); });
  }
}
