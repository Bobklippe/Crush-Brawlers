/**
 * Legt eine Kopfform (`gesichtsform.ts`) auf die Netze einer Figur. Der Kopf ist unabhängig von allem, was darauf sitzt, deshalb drei Schichten:
 * Haut samt Augen, Lidern und Brauen wird wirklich verformt. Haare und Bart folgen der Haut an ihrer Wurzel, hängende Strähnen wandern als Ganzes mit und knicken nicht.
 * Hüte und Schmuck behalten ihre Form und werden nur passend gesetzt. Beepbobs Helm gehört zum Anzug und bleibt, wo er ist.
 */
import { BufferAttribute, Group, Matrix4, Skeleton, SkinnedMesh, Vector3, type Bone, type Object3D } from 'three';
import { farbtausch, formfeld, gemischt, irisGroesse, irisringe, kanten, malerei, masse, REGLER, type Kopf, type Marken, type Masse, type Punkt } from './gesichtsform';
import SCHICHTEN from './kopfschicht.json';

type Schicht = 'haut' | 'haar' | 'bart' | 'hut' | 'schmuck';
const SCHICHT: Record<string, Schicht> = { Gesicht: 'haut', Koerper: 'haut', Haare: 'haar', Bart: 'bart', Kopfschmuck: 'hut', Krone: 'hut', Extra: 'schmuck' };
/** Beepbobs Gesicht hat keine Knochen für Lider und Mund, seine Maße sind am Modell abgelesen. */
const FEST: Record<string, Marken> = { kai: { links: [0.0345, 1.998, 0.09], rechts: [-0.0345, 1.998, 0.09], mund: [0, 1.937, 0.1], hals: 1.882 } };
const MITWANDERER = ['lidL', 'lidR', 'braueL', 'braueR', 'mund'] as const;
const OHR = -0.2, TIEFER = [-0.45, -0.7, -0.95];
/** Zahl je Schicht für `kopfschicht.json`: 0 bleibt, 1 Gesicht, 2 übriger Körper, 3 Haar, 4 Bart, 5 Hut, ab 6 jedes Schmuckstück für sich. */
export const KENNUNG = (figur: string, netz: string): number => { const art = netz.split('_')[0]!, s = figur === 'kai' && art === 'Haare' ? 'bart' : SCHICHT[art]; return art === 'Gesicht' ? 1 : s === 'haut' ? 2 : s === 'haar' ? 3 : s === 'bart' ? 4 : s === 'hut' ? 5 : s ? 6 : 0; };
const klemme = (x: number, a: number, b: number): number => Math.min(b, Math.max(a, x));
const weich = (a: number, b: number, x: number): number => { const t = klemme((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** Ein Teil der Figur mit allem, was in Ruhe gilt (`ort`, `normal`, `farbe`), und dem, was man sieht (`pos`, `nor`, `bunt`). */
interface Netz {
  netz: SkinnedMesh; name: string; schicht: Schicht; ort: Float32Array; normal: Float32Array; farbe: Float32Array; pos: Float32Array; nor: Float32Array; col: Float32Array; breit: number;
  /** Dreiecke und stärkster Knochen je Punkt, in der Zählung dieses Teils. */
  ecken: ArrayLike<number>; an: readonly string[]; form: string; bunt: string; rund: boolean;
  augen?: Auge[]; wimpern?: Wimper[]; glatt?: { ort: Float32Array; normal: Float32Array };
}
/** Ein Auge: Kugel mit Blickachse. `winkel` zählt von der Mitte der Pupille, `rand` ist der Rand der Iris. */
interface Auge { mitte: Punkt; weit: number; achse: Punkt; rand: number; punkte: { i: number; winkel: number }[]; glanz: number[][] }
interface Wimper { i: number; /** Mitte des Strichs an dieser Stelle. */ mitte: Punkt; aussen: number; seite: number }
/** Weiß des Auges in allen Modellen aus `blender/echtkopf.py`, daran erkennt der Editor die Augen. */
const WEISS = [0.94, 0.84, 0.76], GRAD = Math.PI / 180;
/** Mitte und Radius der Kugel durch diese Punkte. */
function kugel(p: readonly Punkt[]): { mitte: Punkt; weit: number } | null {
  const A = [0, 1, 2, 3].map(() => [0, 0, 0, 0, 0]);
  for (const q of p) { const z = [2 * q[0], 2 * q[1], 2 * q[2], 1, q[0] ** 2 + q[1] ** 2 + q[2] ** 2]; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) A[i]![j]! += z[i]! * z[j]!; }
  for (let i = 0; i < 4; i++) {
    let b = i; for (let k = i; k < 4; k++) if (Math.abs(A[k]![i]!) > Math.abs(A[b]![i]!)) b = k;
    [A[i], A[b]] = [A[b]!, A[i]!];
    if (Math.abs(A[i]![i]!) < 1e-9) return null;
    for (let k = 0; k < 4; k++) if (k !== i) { const g = A[k]![i]! / A[i]![i]!; for (let j = i; j < 5; j++) A[k]![j]! -= g * A[i]![j]!; }
  }
  const mitte = [0, 1, 2].map((i) => A[i]![4]! / A[i]![i]!) as Punkt;
  return { mitte, weit: Math.sqrt(Math.max(0, A[3]![4]! / A[3]![3]! + mitte[0] ** 2 + mitte[1] ** 2 + mitte[2] ** 2)) };
}
/** Der stärkste Knochen jedes Punktes. */
function staerkste(netz: SkinnedMesh): string[] {
  const H = netz.geometry.getAttribute('skinIndex'), G = netz.geometry.getAttribute('skinWeight');
  return Array.from({ length: H.count }, (_, i) => { let b = 0; for (let k = 1; k < 4; k++) if (G.getComponent(i, k) > G.getComponent(i, b)) b = k; return netz.skeleton.bones[H.getComponent(i, b)]?.name ?? ''; });
}
/** Packt die platzsparend abgelegten Punkte aus. Die Umrechnung steckt in den Bindematrizen, ab hier gelten die echten Maße. */
function packeAus(netz: SkinnedMesh, vorlage: SkinnedMesh): { ort: Float32Array; normal: Float32Array; farbe: Float32Array; breit: number } {
  const m = new Matrix4().multiplyMatrices(vorlage.skeleton.bones[0]!.matrixWorld, vorlage.skeleton.boneInverses[0]!), g = netz.geometry.clone(), v = new Vector3();
  const P = netz.geometry.getAttribute('position'), N = netz.geometry.getAttribute('normal'), F = netz.geometry.getAttribute('color'), n = P.count, breit = F.itemSize;
  const ort = new Float32Array(n * 3), normal = new Float32Array(n * 3), farbe = new Float32Array(n * breit);
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(P, i).applyMatrix4(m).toArray(ort, i * 3);
    v.fromBufferAttribute(N, i).transformDirection(m).toArray(normal, i * 3);
    for (let k = 0; k < breit; k++) farbe[i * breit + k] = F.getComponent(i, k);
  }
  g.setAttribute('position', new BufferAttribute(ort.slice(), 3)); g.setAttribute('normal', new BufferAttribute(normal.slice(), 3)); g.setAttribute('color', new BufferAttribute(farbe.slice(), breit));
  netz.geometry = g;
  const zurueck = m.clone().invert();
  netz.bind(new Skeleton(netz.skeleton.bones, netz.skeleton.boneInverses.map((b) => b.clone().multiply(zurueck))), new Matrix4());
  netz.userData.ruhe = netz.skeleton.boneInverses.map((b) => b.clone());
  return { ort, normal, farbe, breit };
}

export class Gesichtsnetz {
  readonly masse: Masse;
  private readonly da = new Map<SkinnedMesh, Netz[]>();
  private readonly lage = new Map<string, Punkt>();
  private readonly versatz = new Map<string, Group>();
  private haut: Punkt | null = null;
  /** Wie weit der Mund gewandert ist, für den offenen Mund im Spiel. */
  mundweg: Punkt = [0, 0, 0];

  /** `ruhe` ist das Modell in Ruhehaltung, mit denselben Namen für Netze und Knochen wie die Figur. */
  constructor(private readonly figur: string, private netze: readonly SkinnedMesh[], private readonly knochen: ReadonlyMap<string, Bone>, private readonly ruhe: Object3D) {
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
  wo(netz: SkinnedMesh, i: number): Punkt | null { const n = this.da.get(netz)?.[0]; return n ? this.klein(n.ort, i) : null; }

  private bereite(netz: SkinnedMesh): readonly Netz[] {
    const alt = this.da.get(netz);
    if (alt) return alt;
    const art = netz.name.split('_')[0]!, schicht = this.figur === 'kai' && art === 'Haare' ? 'bart' : SCHICHT[art], vorlage = this.ruhe.getObjectByName(netz.name);
    if (!schicht || !(vorlage instanceof SkinnedMesh)) return [];
    // Taschen und Gürtel sind auch Schmuck, sitzen aber nicht am Kopf
    if (schicht === 'schmuck' && !this.amKopf(netz, vorlage)) { this.da.set(netz, []); return []; }
    const roh = packeAus(netz, vorlage), g = netz.geometry, feld = (n: string) => (g.getAttribute(n) as BufferAttribute).array as Float32Array;
    const neu: Netz = { netz, name: netz.name, schicht, ...roh, pos: feld('position'), nor: feld('normal'), col: feld('color'), ecken: g.index!.array, an: staerkste(netz), form: '{}', bunt: '', rund: true };
    this.da.set(netz, [neu]);
    return [neu];
  }
  /** Was seine Farbe geändert hat, lässt `faerbeUm` in Ruhe, sonst hielte es dunkle Haut für Haare. */
  merkeBemaltes(): void { for (const [netz, [n]] of this.da) if (n) netz.geometry.userData.bemalt = Uint8Array.from(n.an, (_, i) => +[0, 1, 2].some((k) => Math.abs(n.col[i * n.breit + k]! - n.farbe[i * n.breit + k]!) > 1e-4)); }
  /** Ab jetzt gelten diese Netze. */
  nimm(netze: readonly SkinnedMesh[]): void { this.netze = netze; }
  private amKopf(netz: SkinnedMesh, vorlage: SkinnedMesh): boolean {
    const m = new Matrix4().multiplyMatrices(vorlage.skeleton.bones[0]!.matrixWorld, vorlage.skeleton.boneInverses[0]!), P = netz.geometry.getAttribute('position'), v = new Vector3(), unten = this.masse.mitte[1] + this.masse.hals * this.masse.weit;
    for (let i = 0; i < P.count; i++) if (v.fromBufferAttribute(P, i).applyMatrix4(m).y < unten) return false;
    return true;
  }
  /** Die Spielfigur ist ein einziges Netz. `lauf` sagt, welche Punkte zu welcher Schicht gehören, siehe `werkzeuge/kopfschicht.mjs`. */
  nimmGanz(netz: SkinnedMesh, lauf: readonly number[]): void {
    const roh = packeAus(netz, netz), an = staerkste(netz), I = netz.geometry.index!, je = new Map<number, number[]>(), platz = new Int32Array(an.length), von = new Uint8Array(an.length);
    let i = 0;
    for (let l = 0; l < lauf.length; l += 2) for (let n = 0; n < lauf[l + 1]!; n++, i++) { const c = lauf[l]!; if (!c) continue; let a = je.get(c); if (!a) je.set(c, a = []); von[i] = c; platz[i] = a.length; a.push(i); }
    const teile = [...je].map(([c, idx]): Netz => {
      const hole = (q: Float32Array, b: number) => { const z = new Float32Array(idx.length * b); idx.forEach((j, k) => { for (let t = 0; t < b; t++) z[k * b + t] = q[j * b + t]!; }); return z; }, ecken: number[] = [];
      for (let e = 0; e < I.count; e += 3) if (von[I.getX(e)] === c && von[I.getX(e + 1)] === c && von[I.getX(e + 2)] === c) ecken.push(platz[I.getX(e)]!, platz[I.getX(e + 1)]!, platz[I.getX(e + 2)]!);
      const ort = hole(roh.ort, 3), normal = hole(roh.normal, 3), farbe = hole(roh.farbe, roh.breit);
      return { netz, name: c === 1 ? 'Gesicht' : 'Teil', schicht: (['haut', 'haut', 'haar', 'bart', 'hut'] as const)[c - 1] ?? 'schmuck', ort, normal, farbe, pos: ort.slice(), nor: normal.slice(), col: farbe.slice(), breit: roh.breit, ecken, an: idx.map((j) => an[j]!), form: '{}', bunt: '', rund: true };
    });
    this.netze = [netz]; this.da.set(netz, teile);
    this.zurueck = () => {
      const g = netz.geometry, gross = (['position', 'normal', 'color'] as const).map((n) => (g.getAttribute(n) as BufferAttribute).array as Float32Array);
      // Was hier bemalt ist, lässt `faerbeUm` in Ruhe, sonst hielte es dunkle Haut für Haare
      const bemalt = new Uint8Array(an.length); g.userData.bemalt = bemalt;
      teile.forEach((t, n) => [...je.values()][n]!.forEach((j, k) => { for (let q = 0; q < 3; q++) { gross[0]![j * 3 + q] = t.pos[k * 3 + q]!; gross[1]![j * 3 + q] = t.nor[k * 3 + q]!; const neu = t.col[k * roh.breit + q]!; if (Math.abs(neu - t.farbe[k * roh.breit + q]!) > 1e-4) bemalt[j] = 1; gross[2]![j * roh.breit + q] = neu; } }));
    };
  }
  private zurueck: (() => void) | null = null;

  /** Hautton von der Stirn: An den Wangen verfälschen ihn Sommersprossen und Röte. */
  private hautton(n: Netz): Punkt {
    if (this.haut) return this.haut;
    const proben: number[][] = [[], [], []], b = n.breit;
    for (let i = 0; i < n.ort.length / 3; i++) { const [x, y, z] = this.klein(n.ort, i); if (Math.abs(x) < 0.3 && Math.abs(y - 0.68) < 0.2 && z > 0) proben.forEach((p, k) => p.push(n.farbe[i * b + k]!)); }
    return this.haut = proben.map((p) => p.sort((a, c) => a - c)[p.length >> 1] ?? 0.5) as Punkt;
  }

  /** Formt alles Sichtbare. `fein` rechnet auch Licht, Haare und Hüte neu, beim Ziehen an einem Regler reicht ohne. */
  forme(k: Kopf, fein = true): void {
    const alle = gemischt(k), nur = (ja: (r: (typeof REGLER)[number]) => boolean): Kopf => ({ fassung: 1, stil: '', staerke: 100, werte: Object.fromEntries(REGLER.filter((r) => alle[r.id] && ja(r)).map((r) => [r.id, alle[r.id]!])) });
    const form = nur((r) => r.art !== 'farbe'), schaedel = nur((r) => r.art === 'ganz' ? r.teil === 'kopf' || r.teil === 'hals' : !!r.feld && r.teil !== 'gruppen' && (r.art === 'gross' || r.teil === 'stirn')), farben = nur((r) => r.art === 'farbe');
    const ff = formfeld(form, this.masse), fs = formfeld(schaedel, this.masse), nf = JSON.stringify(form.werte), ns = JSON.stringify(schaedel.werte), nb = JSON.stringify(farben.werte);
    for (const netz of this.netze) {
      if (!netz.visible) continue;
      // Den Hautton misst das Gesicht, der übrige Körper übernimmt ihn
      for (const n of this.bereite(netz)) if (n.name.startsWith('Gesicht')) this.hautton(n);
    }
    for (const netz of this.netze) {
      if (!netz.visible) continue;
      for (const n of this.bereite(netz)) {
        const soll = n.schicht === 'haar' || n.schicht === 'hut' ? ns : nf;
        if (n.schicht === 'haut') {
          if (n.form !== soll) { this.haeute(n, ff, form, soll === '{}', fein); n.rund = fein; n.form = soll; } else if (fein && !n.rund) { this.haeute(n, ff, form, soll === '{}', true); n.rund = true; }
          if (n.bunt !== nb && this.haut) { this.bemale(n, farben); n.bunt = nb; }
        } else if (fein && n.form !== soll) {
          if (n.schicht === 'haar') this.haare(n, fs); else if (n.schicht === 'bart') this.bart(n, ff); else this.setze(n, n.schicht === 'hut' ? fs : ff);
          n.form = soll;
        }
      }
      for (const a of ['position', 'normal', 'color']) { const q = netz.geometry.getAttribute(a); if (q instanceof BufferAttribute) q.needsUpdate = true; }
    }
    this.zurueck?.();
    this.wandere(ff);
    const m = this.gross(this.masse.mund);
    this.mundweg = ff(m).map((t, i) => t - m[i]!) as Punkt;
  }

  /** Sucht beide Augen im Gesicht. Jedes ist eine Kugel aus Farbringen: Pupille, Iris, Weiß. */
  private augen(n: Netz): Auge[] {
    if (n.augen) return n.augen;
    const aus: Auge[] = [], N = n.ort.length / 3, f = (i: number, k: number) => n.farbe[i * n.breit + k]!;
    if (n.name.startsWith('Gesicht')) for (const s of [1, -1]) {
      const nah = Array.from({ length: N }, (_, i) => i).filter((i) => { const q = this.klein(n.ort, i); return q[0] * s > 0.05 && Math.hypot(q[0] - s * 0.5, q[1], q[2]) < 0.75; });
      const weiss = nah.filter((i) => WEISS.every((t, k) => Math.abs(f(i, k) - t) < 0.03)), k = weiss.length > 11 ? kugel(weiss.map((i) => this.klein(n.ort, i))) : null;
      if (!k) continue;
      const l = Math.hypot(0.06, 0.07, 1); let achse: Punkt = [(0.06 * s) / l, -0.07 / l, 1 / l];
      const winkel = (i: number) => { const q = this.klein(n.ort, i).map((t, j) => t - k.mitte[j]!); return Math.acos(klemme(q.reduce((a, t, j) => a + t * achse[j]!, 0) / (Math.hypot(...q) || 1), -1, 1)) / GRAD; };
      const fern = (i: number) => { const q = this.klein(n.ort, i); return Math.abs(Math.hypot(q[0] - k.mitte[0], q[1] - k.mitte[1], q[2] - k.mitte[2]) / k.weit - 1); };
      // Die Blickachse geht durch die Mitte des innersten weißen Rings
      for (let mal = 0; mal < 3; mal++) {
        const w = weiss.map((i) => ({ i, t: winkel(i) })), innen = Math.min(...w.map((x) => x.t)), ring = w.filter((x) => x.t < innen + 12).map((x) => this.klein(n.ort, x.i).map((t, j) => t - k.mitte[j]!)), m = [0, 1, 2].map((j) => ring.reduce((a, q) => a + q[j]!, 0)), ml = Math.hypot(...m) || 1;
        achse = m.map((t) => t / ml) as Punkt;
      }
      const rand = Math.min(...weiss.map(winkel)) - 2, licht = new Set(nah.filter((i) => f(i, 0) > 0.98 && f(i, 1) > 0.98 && f(i, 2) > 0.98));
      const punkte = nah.filter((i) => !licht.has(i) && !/^(lid|braue)/.test(n.an[i]!) && fern(i) < 0.035).map((i) => ({ i, winkel: winkel(i) })).filter((p) => p.winkel < rand + 1 || weiss.includes(p.i));
      // Jeder Lichtpunkt ist ein eigenes Stück
      const e = new Map([...licht].map((i) => [i, i])), wurzel = (i: number): number => { while (e.get(i) !== i) i = e.get(i)!; return i; };
      for (let j = 0; j < n.ecken.length; j += 3) { const [a, b, c] = [n.ecken[j]!, n.ecken[j + 1]!, n.ecken[j + 2]!]; if (licht.has(a) && licht.has(b) && licht.has(c)) { e.set(wurzel(a), wurzel(b)); e.set(wurzel(b), wurzel(c)); } }
      const je = new Map<number, number[]>(); for (const i of licht) { const w = wurzel(i); je.set(w, [...(je.get(w) ?? []), i]); }
      aus.push({ mitte: k.mitte, weit: k.weit, achse, rand, punkte, glanz: [...je.values()] });
    }
    return n.augen = aus;
  }
  private wimpern(n: Netz): Wimper[] {
    if (n.wimpern) return n.wimpern;
    const da = n.an.flatMap((a, i) => (/^lid/.test(a) && Math.max(n.farbe[i * n.breit]!, n.farbe[i * n.breit + 1]!, n.farbe[i * n.breit + 2]!) < 0.06 ? [{ i, q: this.klein(n.ort, i) }] : []));
    return n.wimpern = da.map(({ i, q }) => {
      const nah = da.filter((d) => Math.hypot(...d.q.map((t, k) => t - q[k]!)) < 0.065), s = q[0] < 0 ? -1 : 1;
      return { i, mitte: [q[0], ...[1, 2].map((k) => nah.reduce((a, d) => a + d.q[k]!, 0) / nah.length)] as Punkt, aussen: weich(-0.1, 0.42, Math.abs(q[0]) - 0.5), seite: s };
    });
  }
  /** Dieselbe Haut, glatt gestrichen. Der Unterschied zur echten sind ihre Kanten und Falten. */
  private glatt(n: Netz): { ort: Float32Array; normal: Float32Array } {
    if (n.glatt) return n.glatt;
    const N = n.ort.length / 3, gleich = new Map<string, number>(), id = new Int32Array(N);
    for (let i = 0; i < N; i++) { const k = `${Math.round(n.ort[i * 3]! * 2e4)} ${Math.round(n.ort[i * 3 + 1]! * 2e4)} ${Math.round(n.ort[i * 3 + 2]! * 2e4)}`; let g = gleich.get(k); if (g === undefined) gleich.set(k, g = gleich.size); id[i] = g; }
    const M = gleich.size, nachbarn = Array.from({ length: M }, () => new Set<number>()), seiten = new Map<number, number>();
    for (let e = 0; e < n.ecken.length; e += 3) for (let k = 0; k < 3; k++) { const a = id[n.ecken[e + k]!]!, b = id[n.ecken[e + ((k + 1) % 3)]!]!; if (a === b) continue; nachbarn[a]!.add(b); nachbarn[b]!.add(a); const s = Math.min(a, b) * M + Math.max(a, b); seiten.set(s, (seiten.get(s) ?? 0) + 1); }
    // Ränder (Augenhöhle, Mund, Halsabschluss) bleiben fest, sonst klaffen dort Lücken
    const fest = new Uint8Array(M);
    for (const [s, z] of seiten) if (z !== 2) { fest[Math.floor(s / M)] = 1; fest[s % M] = 1; }
    const streiche = (q: Float32Array): Float32Array => {
      let a = new Float32Array(M * 3);
      for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) a[id[i]! * 3 + k] = q[i * 3 + k]!;
      for (let mal = 0; mal < 10; mal++) { const b = a.slice(); for (let i = 0; i < M; i++) { const nb = nachbarn[i]!; if (fest[i] || !nb.size) continue; for (let k = 0; k < 3; k++) { let s = 0; for (const j of nb) s += a[j * 3 + k]!; b[i * 3 + k] = (a[i * 3 + k]! + s / nb.size) / 2; } } a = b; }
      const aus = new Float32Array(N * 3); for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) aus[i * 3 + k] = a[id[i]! * 3 + k]!; return aus;
    };
    return n.glatt = { ort: streiche(n.ort), normal: streiche(n.normal) };
  }
  /** Was sich in Ruhe ändert, bevor das Feld alles formt: Kanten der Haut, Iris, Pupille, Lichtpunkte und Wimpern. */
  private vorform(n: Netz, k: Kopf): { ort: Float32Array; normal: Float32Array } {
    const g = irisGroesse(k), kante = n.name.startsWith('Gesicht') ? kanten(k, this.masse) : null, lidstrich = g.dick || g.lang, auge = g.iris || g.pupille || g.glanz;
    if (!kante && !lidstrich && !auge) return n;
    const ort = n.ort.slice(), normal = n.normal.slice(), w = this.masse.weit;
    if (kante) {
      const s = this.glatt(n);
      for (let i = 0; i < ort.length; i += 3) {
        if (/^(braue|brust)/.test(n.an[i / 3]!)) continue;
        const t = kante([n.ort[i]!, n.ort[i + 1]!, n.ort[i + 2]!]);
        if (Math.abs(t) < 0.01) continue;
        const d = [0, 1, 2].map((j) => n.ort[i + j]! - s.ort[i + j]!), mal = t * (t > 0 ? 1.1 : 0.9) * Math.min(1, (0.07 * w) / (Math.hypot(...d) || 1));
        let l = 0;
        for (let j = 0; j < 3; j++) { ort[i + j]! += d[j]! * mal; normal[i + j]! += (n.normal[i + j]! - s.normal[i + j]!) * t * 1.1; l += normal[i + j]! ** 2; }
        l = Math.sqrt(l) || 1; for (let j = 0; j < 3; j++) normal[i + j]! /= l;
      }
    }
    if (auge) for (const a of this.augen(n)) {
      const pr = a.rand * 0.375, rand = a.rand * (1 + g.iris);
      for (const { i, winkel } of a.punkte) {
        // Pupille und Iris wachsen auf der Kugel, das Weiß dahinter bleibt
        const neu = winkel <= pr * 1.1 ? winkel * (1 + g.iris) * (1 + g.pupille) : winkel <= a.rand + 4 ? (() => { const p = pr * (1 + g.iris) * (1 + g.pupille), t = klemme((winkel - pr) / (a.rand - pr), 0, 1.2); return p + (rand - p) * t; })() : winkel;
        const q = this.klein(n.ort, i).map((t, j) => t - a.mitte[j]!) as Punkt, l = Math.hypot(...q), c = q.reduce((s, t, j) => s + t * a.achse[j]!, 0), quer = q.map((t, j) => t - c * a.achse[j]!), ql = Math.hypot(...quer) || 1, b = neu * GRAD;
        const p = this.gross(a.achse.map((t, j) => a.mitte[j]! + l * (t * Math.cos(b) + (quer[j]! / ql) * Math.sin(b))) as Punkt);
        for (let j = 0; j < 3; j++) { normal[i * 3 + j]! += (p[j]! - n.ort[i * 3 + j]!) / (l * w); ort[i * 3 + j] = p[j]!; }
      }
      for (const fleck of a.glanz) for (let j = 0; j < 3; j++) { const m = fleck.reduce((s, i) => s + n.ort[i * 3 + j]!, 0) / fleck.length; for (const i of fleck) ort[i * 3 + j] = m + (n.ort[i * 3 + j]! - m) * (1 + g.glanz); }
    }
    if (lidstrich) for (const { i, mitte, aussen, seite } of this.wimpern(n)) {
      const q = this.klein(n.ort, i), d = g.dick * (g.dick > 0 ? 1.3 : 0.8), z = g.lang * (g.lang < 0 ? 0.45 : 1) * aussen * aussen;
      const p = this.gross([q[0] + seite * z * 0.8, q[1] + (q[1] - mitte[1]) * d + Math.max(0, d) * 0.012 + z, q[2] + (q[2] - mitte[2]) * Math.min(0, d)]);
      for (let j = 0; j < 3; j++) ort[i * 3 + j] = p[j]!;
    }
    return { ort, normal };
  }

  private haeute(n: Netz, f: (q: Punkt) => Punkt, k: Kopf, leer: boolean, fein: boolean): void {
    const { pos: pa, nor: na } = n, { ort, normal } = this.vorform(n, k);
    pa.set(ort); na.set(normal);
    const unten = this.masse.mitte[1] + this.masse.hals * this.masse.weit, h = this.masse.weit * 0.01;
    if (!leer) for (let i = 0; i < ort.length; i += 3) {
      if (ort[i + 1]! <= unten) continue;
      const q: Punkt = [ort[i]!, ort[i + 1]!, ort[i + 2]!], v = f(q);
      pa.set(v, i);
      if (!fein) continue;
      // Wie sich die Fläche dreht, sagen drei winzige Schritte daneben
      const [a, b, c] = [0, 1, 2].map((j) => { const z: Punkt = [...q]; z[j]! += h; return f(z).map((t, m) => (t - v[m]!) / h); }) as [number[], number[], number[]], x = normal[i]!, y = normal[i + 1]!, z = normal[i + 2]!;
      let l = 0;
      for (let j = 0; j < 3; j++) { const p = (j + 1) % 3, r = (j + 2) % 3, t = (b[p]! * c[r]! - b[r]! * c[p]!) * x + (c[p]! * a[r]! - c[r]! * a[p]!) * y + (a[p]! * b[r]! - a[r]! * b[p]!) * z; na[i + j] = t; l += t * t; }
      l = Math.sqrt(l) || 1;
      for (let j = 0; j < 3; j++) na[i + j]! /= l;
    }
  }

  private bemale(n: Netz, k: Kopf): void {
    const c = n.col, b = n.breit, haut = this.haut!, gesicht = n.name.startsWith('Gesicht'), f = gesicht ? malerei(k, this.masse) : null, t = farbtausch(k, haut), m = this.masse.mund, N = n.ort.length / 3;
    c.set(n.farbe);
    if (!f && !t.haut && !t.lippen && !t.iris && !t.braue) return;
    const auge = new Set(gesicht ? this.augen(n).flatMap((a) => [...a.punkte.map((p) => p.i), ...a.glanz.flat()]) : []), eigen = (i: number) => [0, 1, 2].map((j) => n.farbe[i * b + j]!) as Punkt;
    // Gleiche Farbe wie die Haut, egal wie hell: Schatten und Ohren gehören dazu, Lippen, Messing und Leder nicht
    const fremd = (q: Punkt) => Math.max(Math.abs(q[1] / (q[0] || 1) / (haut[1] / haut[0]) - 1), Math.abs(q[2] / (q[0] || 1) / (haut[2] / haut[0]) - 1));
    for (let i = 0; i < N; i++) {
      if (auge.has(i)) continue;
      const q = eigen(i), an = n.an[i]!, hell = q[0] / haut[0];
      if (/^braue/.test(an)) { if (t.braue) t.braue(q).forEach((x, j) => { c[i * b + j] = x; }); continue; }
      if (!gesicht) {
        if (t.haut && hell > 0.35 && hell < 1.3) { const ist = 1 - weich(0.2, 0.45, fremd(q)); for (let j = 0; j < 3; j++) c[i * b + j]! *= 1 + ist * (t.haut[j]! - 1); }
        continue;
      }
      const o = this.klein(n.ort, i), warm = q[0] > 0.12 && q[0] >= q[1] && q[2] > q[0] * 0.06;
      if (t.haut && warm) for (let j = 0; j < 3; j++) c[i * b + j] = Math.min(1, c[i * b + j]! * t.haut[j]!);
      // Lippen sind röter als die Haut und sitzen am Mund
      const lippe = t.lippen && warm && o[2] > m[2] - 0.35 ? weich(0.5, 0.34, Math.abs(o[0])) * weich(0.24, 0.16, o[1] - m[1]) * weich(0.19, 0.12, m[1] - o[1]) * weich(0.16, 0.34, 1 - q[1] / q[0] / (haut[1] / haut[0])) : 0;
      if (lippe) for (let j = 0; j < 3; j++) c[i * b + j] = c[i * b + j]! + (t.lippen![j]! * klemme(hell * 1.35, 0.5, 1.25) - c[i * b + j]!) * lippe * 0.85;
      if (!f) continue;
      // Gemalt wird nur auf Haut, nicht auf Lippen oder Bemalung
      const ist = 1 - weich(0.3, 0.65, Math.max(...haut.map((x, j) => Math.abs(q[j]! / x - 1))));
      if (ist < 0.01) continue;
      const g = f([n.ort[i * 3]!, n.ort[i * 3 + 1]!, n.ort[i * 3 + 2]!], n.normal[i * 3 + 1]!);
      for (let j = 0; j < 3; j++) c[i * b + j]! *= 1 + ist * (g[j]! - 1);
    }
    if (t.iris && gesicht) for (const a of this.augen(n)) {
      const mitte = a.punkte.find((p) => Math.abs(p.winkel - a.rand * 0.64) < 2.5);
      if (!mitte) continue;
      const ringe = irisringe(t.iris(eigen(mitte.i))), grenzen = [0.52, 0.75, 0.88, 1.03];
      for (const { i, winkel } of a.punkte) { const w = winkel / a.rand, r = Math.max(...eigen(i)) < 0.03 && w < 0.6 ? -1 : grenzen.findIndex((x) => w < x); if (r >= 0) ringe[r]!.forEach((x, j) => { c[i * b + j] = x; }); }
    }
  }

  /** Verschiebt jeden Punkt um das, was `d` in Augenabständen sagt. */
  private schiebe(n: Netz, d: (q: Punkt) => Punkt): void {
    const pa = n.pos, w = this.masse.weit;
    for (let i = 0; i < n.ort.length / 3; i++) { const t = d(this.klein(n.ort, i)); for (let k = 0; k < 3; k++) pa[i * 3 + k] = n.ort[i * 3 + k]! + t[k]! * w; }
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
    for (const [netz, teile] of this.da) if (teile.length) netz.skeleton.bones.forEach((b, i) => { const t = um.get(b.name); if (t) netz.skeleton.boneInverses[i]!.copy((netz.userData.ruhe as Matrix4[])[i]!).multiply(t); });
  }
}

const spielschichten = SCHICHTEN as Record<string, { netz: string; punkte: number; lauf: number[] }[]>;
/** Gibt der Spielfigur gleich nach dem Laden einen geformten Kopf. `figur` steht in Ruhehaltung. Danach passt alles Weitere von selbst: Kopien, Farben, Porträts. */
export function formeSpielfigur(figur: Object3D, name: string, k: Kopf): void {
  const netze: SkinnedMesh[] = [], knochen = new Map<string, Bone>();
  figur.updateMatrixWorld(true);
  figur.traverse((o) => { if (o instanceof SkinnedMesh) netze.push(o); if ((o as Bone).isBone) knochen.set(o.name, o as Bone); });
  for (const netz of netze) {
    const s = spielschichten[name]?.find((x) => x.netz === netz.name), P = netz.geometry.getAttribute('position');
    // Passt die Liste nicht zum Modell, bleibt der alte Kopf. Dann fehlt ein Lauf von werkzeuge/kopfschicht.mjs
    if (!s || s.punkte !== P.count) { console.warn('Kopfschicht passt nicht', name); continue; }
    if (!s.lauf.some((c, i) => i % 2 === 0 && c)) continue;
    const g = new Gesichtsnetz(name, [], knochen, figur);
    g.nimmGanz(netz, s.lauf); g.forme(k);
    figur.userData.mundweg = g.mundweg;
  }
  figur.updateMatrixWorld(true);
}
const skinkoepfe = new WeakMap<Object3D, Gesichtsnetz>();
/** Dasselbe für die Einzelteile eines Skins. Die Knochen kommen dort aus der Spielfigur und stehen schon richtig. */
export function formeTeile(modell: Object3D, teile: readonly SkinnedMesh[], name: string, k: Kopf): void {
  let g = skinkoepfe.get(modell);
  if (!g) skinkoepfe.set(modell, g = new Gesichtsnetz(name, [], new Map(), modell));
  g.nimm(teile); g.forme(k); g.merkeBemaltes();
}
