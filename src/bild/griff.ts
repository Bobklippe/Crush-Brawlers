import { MathUtils, Quaternion, Vector3, type Bone } from 'three';
import { Schlag } from '../regeln/angriffe';
import { HEBEN, griffart, type Griffart } from '../regeln/heben';
import { Lage, verbuendet, type Zustand } from '../regeln/spiel';
import { GRIFF, type FigurWerte } from '../regeln/werte';

/** Maße einer Figur in Ruhehaltung, in Metern. Kommen von selbst aus dem Skelett, auch bei neuen Figuren. */
export interface Koerpermass { huefte: number; taille: number; brust: number; knie: number; schulter: number; halb: number; arm: number; bein: number; scheitel: number }

/** Alles, was Greifender und Gegriffener voneinander wissen müssen. Orte in der Welt. */
export interface Griffpaar {
  art: Griffart;
  /** 0 unten zugepackt, 1 ganz oben. */
  hebt: number;
  /** Griffstelle am Körper: Ort in der Welt und Höhe über den Füßen. */
  x: number; y: number; stelle: number;
  /** Neigung des Gegriffenen in der Bildebene. */
  winkel: number;
  /** Körper des Gegriffenen an der Griffstelle: halbe Breite. */
  dick: number;
  /** Abstand der Hände, wenn er quer liegt. */
  weit: number;
  /** So fest liegen die Hände an, 0 bis 1. */
  fest: number;
  wirft: boolean;
  /** So stark gelten Bücken und Aufrichten, beim Wurf übernimmt nach und nach dessen Bewegung. */
  haltung: number;
  /** So weit liegt der andere vor der Kampfebene. */
  davor: number;
  boden: number;
}

/** Hier packt man jemanden: Kleine an der Mitte, Gleiche an der Hüfte, Große an den Beinen. */
function griffstelle(art: Griffart, o: Koerpermass): number {
  return art === 'klein' ? (o.taille + o.brust) / 2 : art === 'gleich' ? o.taille : o.knie;
}

/** Kürzere Arme kommen nicht über den eigenen Kopf: Dort liegt der andere vor der Stirn auf den Händen. */
const KURZ = 0.35;
const glatt = (x: number, a: number, b: number): number => MathUtils.smoothstep(x, a, b);

/** Sucht zu jedem den, den er greift oder hält. `a` liegt zwischen zwei Schritten. */
export function griffpaar(z: Zustand, alt: Zustand, a: number, wer: number, mass: readonly (Koerpermass | undefined)[], werte: readonly (FigurWerte | undefined)[]): { mit: number; paar: Griffpaar } | null {
  const k = z.kaempfer[wer]!, ka = alt.kaempfer[wer] ?? k, wk = werte[wer], mk = mass[wer];
  if (!wk || !mk) return null;
  const kx = MathUtils.lerp(ka.x, k.x, a) / 1000, ky = MathUtils.lerp(ka.y, k.y, a) / 1000;
  if (k.lage === Lage.Greifen) {
    // Schon beim Zugreifen gehen die Hände dorthin, wo der nächste Gegner wirklich zu fassen ist
    let mit = -1, nah = 1750;
    z.kaempfer.forEach((o, i) => {
      const d = (o.x - k.x) * k.blick;
      if (i === wer || o.leben <= 0 || o.boden < 0 || o.boden !== k.boden || o.versteckt > 0 || verbuendet(z, i, wer) || d < 100 || d > nah) return;
      nah = d; mit = i;
    });
    const o = z.kaempfer[mit], mo = mass[mit], wo = werte[mit];
    if (!o || !mo || !wo) return null;
    const art = griffart(wk, wo), stelle = griffstelle(art, mo), zeit = k.zeit - 1 + a;
    const fest = glatt(zeit, 0, GRIFF.anlauf) * (1 - glatt(zeit, GRIFF.anlauf + GRIFF.aktiv + 3, GRIFF.anlauf + GRIFF.aktiv + 14));
    return { mit, paar: { art, hebt: 0, x: kx + k.blick * Math.min(nah / 1000, GRIFF.abstand / 1000 + 0.12), y: ky + stelle, stelle, winkel: 0, dick: mo.halb * 0.8, weit: 0.2, fest, wirft: false, haltung: fest, davor: 0, boden: ky } };
  }
  if (k.lage !== Lage.Halten && k.lage !== Lage.Werfen) return null;
  const o = z.kaempfer[k.partner], mo = mass[k.partner], wo = werte[k.partner];
  if (!o || !mo || !wo) return null;
  const art = griffart(wk, wo), unten = griffstelle(art, mo), vorher = ka.partner === k.partner ? ka.gehoben : 0;
  const hebt = glatt(MathUtils.lerp(vorher, k.gehoben, a) / HEBEN.schritte, 0, 1), dick = mo.halb * 0.8;
  // Unten kommen Kleine nur an die Beine. Beim Heben wandern die Hände zur Körpermitte, dort liegt jeder oben auf
  const stelle = art === 'gross' ? MathUtils.lerp(unten, mo.taille, glatt(hebt, 0.1, 0.8)) : unten;
  // Oben: Kleine mit gestreckten Armen vor der Brust, alle anderen quer über dem Kopf
  const vorn = art === 'klein' ? mk.arm * 0.86 + 0.02 : 0.02, hoch = art === 'klein' ? mk.schulter * 0.97 : mk.arm < KURZ ? mk.schulter + mk.arm * 1.62 + dick * 0.75 : Math.max(mk.scheitel + dick * 0.9, mk.schulter + mk.arm * 0.93 + dick * 0.6);
  // Erst nah am eigenen Körper hoch, dann über den Kopf
  const vor = art === 'klein' ? hebt : glatt(hebt, 0.35, 1), auf = art === 'klein' ? hebt : glatt(hebt, 0, 0.9);
  let x = kx + k.blick * MathUtils.lerp(GRIFF.abstand / 1000, vorn, vor), y = ky + MathUtils.lerp(unten, hoch, auf);
  const winkel = art === 'klein' ? 0 : -k.blick * 1.5 * glatt(hebt, 0.25, 1);
  let fest = 1, haltung = 1;
  const wirft = k.lage === Lage.Werfen;
  if (wirft) {
    const n = wk.wuerfe[k.angriff - Schlag.WurfVorn]?.anlauf ?? 14, t = Math.min(1, (k.zeit - 1 + a) / n), oa = alt.kaempfer[k.partner] ?? o, q = glatt(t, 0.12, 0.8);
    // Zum Loslassen hin gilt die Bahn aus den Regeln
    x = MathUtils.lerp(x, MathUtils.lerp(oa.x, o.x, a) / 1000 + Math.sin(winkel) * (mo.taille - stelle), q);
    y = MathUtils.lerp(y, MathUtils.lerp(oa.y, o.y, a) / 1000 + stelle * (winkel ? 0.4 : 1), q);
    // Bis kurz vor dem Loslassen nie weiter weg, als die Arme reichen
    const sx = kx, sy = ky + mk.schulter * 0.92, weit = Math.hypot(x - sx, y - sy), reicht = (mk.arm * (mk.arm < KURZ ? 1.68 : 1.04) + dick * 0.8) * (1 + glatt(t, 0.7, 1) * 1.5);
    if (weit > reicht) { x = sx + (x - sx) * reicht / weit; y = sy + (y - sy) * reicht / weit; }
    fest = 1 - glatt(t, 0.8, 1); haltung = 1 - glatt(t, 0.05, 0.6);
  }
  return { mit: k.partner, paar: { art, hebt, x, y, stelle, winkel, dick, weit: mk.halb + 0.08, fest, wirft, haltung, davor: art !== 'klein' && mk.arm < KURZ ? 0.2 * vor : 0, boden: ky } };
}

interface Glied { oben: Bone; unten: Bone; ende: Bone }

/** Legt sich über die laufende Bewegung: Bücken, Aufrichten und Hände, die wirklich anfassen. */
export class Griffhaltung {
  readonly mass: Koerpermass;
  private readonly arme: readonly [Glied, Glied];
  private readonly beine: readonly [Glied, Glied];
  private readonly huefte: Bone;
  private readonly bauch: Bone;
  private readonly brust: Bone;
  private readonly hals: Bone;
  private readonly stand: { b: Bone; q: Quaternion; p: Vector3 }[];
  private gemerkt = false;
  private staerke = 0;
  private tief = 0;
  private readonly t = { a: new Vector3(), b: new Vector3(), c: new Vector3(), d: new Vector3(), e: new Vector3(), f: new Vector3(), q: new Quaternion(), p: new Quaternion(), r: new Quaternion(), ziel: new Vector3(), pol: new Vector3() };
  private readonly fuss: readonly [Vector3, Vector3] = [new Vector3(), new Vector3()];

  /** In Ruhehaltung aufrufen, die Weltmatrizen müssen stimmen. `scheitel`: sichtbare Höhe in Metern. */
  constructor(knochen: ReadonlyMap<string, Bone>, scheitel: number) {
    const k = (n: string) => { const b = knochen.get(n); if (!b) throw new Error(`Knochen fehlt: ${n}`); return b; };
    const glied = (a: string, b: string, c: string, s: string): Glied => ({ oben: k(a + s), unten: k(b + s), ende: k(c + s) });
    this.arme = [glied('oberarm', 'unterarm', 'hand', 'L'), glied('oberarm', 'unterarm', 'hand', 'R')];
    this.beine = [glied('oberschenkel', 'unterschenkel', 'fuss', 'L'), glied('oberschenkel', 'unterschenkel', 'fuss', 'R')];
    this.huefte = k('huefte'); this.bauch = k('bauch'); this.brust = k('brust'); this.hals = k('hals');
    const o = (b: Bone) => new Vector3().setFromMatrixPosition(b.matrixWorld), lang = (g: Glied) => o(g.oben).distanceTo(o(g.unten)) + o(g.unten).distanceTo(o(g.ende));
    const [arm] = this.arme, [bein] = this.beine;
    this.mass = { huefte: o(this.huefte).y, taille: o(this.bauch).y, brust: o(this.brust).y, knie: o(bein.unten).y, schulter: o(arm.oben).y, halb: Math.abs(o(arm.oben).x), arm: lang(arm), bein: lang(bein), scheitel };
    this.stand = [this.huefte, this.bauch, this.brust, ...[...this.arme, ...this.beine].flatMap((g) => [g.oben, g.unten, g.ende])].map((b) => ({ b, q: new Quaternion(), p: new Vector3() }));
  }

  /** Ganz am Anfang jedes Bildes: Der Mixer schreibt unveränderte Werte nicht neu. */
  zurueck(): void {
    if (this.gemerkt) for (const s of this.stand) { s.b.quaternion.copy(s.q); s.b.position.copy(s.p); }
    this.gemerkt = false;
  }

  /** Nach der Bewegung, vor dem Ausdruck: der Körper beugt sich und richtet sich auf. */
  beuge(dt: number, paar: Griffpaar | null, blick: number): void {
    this.staerke = MathUtils.damp(this.staerke, paar ? paar.haltung : 0, 26, dt);
    if (!paar && this.staerke < 0.01) { this.staerke = 0; return; }
    for (const s of this.stand) { s.q.copy(s.b.quaternion); s.p.copy(s.b.position); }
    this.gemerkt = true;
    if (this.staerke < 0.01) return;
    const { a, b, d, e } = this.t, M = this.mass;
    if (paar && !paar.wirft) this.tief = this.wieTief(paar) * (1 - MathUtils.smoothstep(paar.hebt, 0, 0.75));
    const hebt = paar?.hebt ?? 0, tief = this.tief, s = this.staerke;
    this.beine.forEach((g, i) => this.fuss[i]!.setFromMatrixPosition(g.ende.matrixWorld));
    // Beim Aufrichten kommen die Füße näher zusammen, sonst bleiben die Knie gebeugt
    a.setFromMatrixPosition(this.huefte.matrixWorld);
    for (const f of this.fuss) { f.x += (a.x - f.x) * 0.8 * hebt * s; f.z += (a.z - f.z) * 0.25 * hebt * s; }
    // Rumpf: Neigung zwischen Hüfte und Hals, oben ganz leicht zurückgelehnt
    a.setFromMatrixPosition(this.huefte.matrixWorld); b.setFromMatrixPosition(this.hals.matrixWorld).sub(a);
    const jetzt = Math.atan2(b.x * blick, b.y), soll = MathUtils.lerp(Math.max(0.12, tief * 1.25), paar?.art === 'klein' ? -0.10 : -0.04, hebt);
    const dreh = (soll - jetzt) * s;
    // Hüfte: beim Bücken tiefer und nach hinten, oben mit gestreckten Beinen
    const [f0, f1] = this.fuss, unten = Math.min(f0.y, f1.y), breit = Math.max(Math.hypot(f0.x - a.x, f0.z - a.z), Math.hypot(f1.x - a.x, f1.z - a.z));
    const gestreckt = unten + a.y - b.setFromMatrixPosition(this.beine[0].oben.matrixWorld).y + Math.sqrt(Math.max(0.01, (M.bein * 0.995) ** 2 - breit * breit));
    const hoehe = MathUtils.lerp(Math.min(a.y, unten + M.bein * (0.95 - 0.42 * tief)), gestreckt, hebt);
    d.set(-blick * 0.20 * tief * M.bein * s, (hoehe - a.y) * s, 0);
    this.schiebe(this.huefte, d);
    e.set(0, 0, 1);
    for (const [k, teil] of [[this.huefte, 0.42], [this.bauch, 0.26], [this.brust, 0.32]] as const) this.drehe(k, e, -blick * dreh * teil);
    this.huefte.updateMatrixWorld(true);
    this.beine.forEach((g, i) => this.reiche(g, this.fuss[i]!, this.t.pol.set(blick, 0.1, 0), 1, 1));
  }

  /** So weit muss sie sich bücken, damit die Hände bis zur Griffstelle reichen. */
  private wieTief(p: Griffpaar): number {
    const M = this.mass, vorn = GRIFF.abstand / 1000 - p.dick * 0.3, ziel = p.stelle, rumpf = M.schulter - M.huefte;
    for (let t = 0; t < 1; t += 0.05) {
      const x = -0.20 * t * M.bein + Math.sin(t * 1.25) * rumpf, y = M.huefte - 0.42 * t * M.bein + Math.cos(t * 1.25) * rumpf;
      if (Math.hypot(vorn - x, ziel - y) < M.arm * 1.08) return t;
    }
    return 1;
  }

  /** Nach Ausdruck und Atmen: Hände an den Körper des anderen. */
  fasse(paar: Griffpaar | null, blick: number): void {
    if (!paar || paar.fest < 0.01) return;
    const { ziel, pol } = this.t, quer = paar.art === 'klein' ? 0 : MathUtils.smoothstep(paar.hebt, 0.3, 0.9), M = this.mass;
    const ax = Math.sin(-paar.winkel), ay = Math.cos(paar.winkel);
    this.arme.forEach((g, i) => {
      const s = i === 0 ? 1 : -1;
      // Unten von beiden Seiten um den Körper, oben nebeneinander von unten dagegen
      const lx = 0, lz = -s * blick * paar.dick * 0.95;
      const kx = Math.abs(ax) * s * paar.weit, ky = ay * s * paar.weit * Math.sign(ax || 1) - paar.dick * 0.75;
      ziel.set(paar.x + MathUtils.lerp(lx, kx, quer), paar.y + MathUtils.lerp(0, ky, quer), MathUtils.lerp(lz, 0.04, quer) + paar.davor);
      pol.set(MathUtils.lerp(-blick * 0.4, s, quer), MathUtils.lerp(-0.8, -0.1, quer), MathUtils.lerp(-s * blick * 0.8, -0.2, quer));
      // Kurze Kinderarme dürfen sich etwas strecken
      this.reiche(g, ziel, pol, paar.fest, M.arm < KURZ ? 1.65 : 1.16);
    });
  }

  private schiebe(k: Bone, welt: Vector3): void {
    const { a, c } = this.t, e = k.parent!;
    a.setFromMatrixPosition(k.matrixWorld).add(welt);
    k.position.copy(e.worldToLocal(c.copy(a)));
    k.updateMatrixWorld(true);
  }
  private drehe(k: Bone, achse: Vector3, winkel: number): void { this.t.r.setFromAxisAngle(achse, winkel); this.wende(k, this.t.r); }
  /** Dreht einen Knochen um eine Drehung im Raum der Welt. */
  private wende(k: Bone, r: Quaternion): void {
    const { q, p } = this.t;
    k.parent!.getWorldQuaternion(p);
    k.quaternion.premultiply(q.copy(p).invert().multiply(r).multiply(p));
    k.updateMatrixWorld(true);
  }

  /** Zwei Knochen so stellen, dass das Ende den Punkt erreicht. `pol`: dorthin zeigt Knie oder Ellbogen. `dehnt`: so viel länger darf es höchstens werden. */
  private reiche(g: Glied, ort: Vector3, pol: Vector3, gewicht: number, dehnt: number): void {
    const { a, b, c, d, e, f, r } = this.t;
    a.setFromMatrixPosition(g.oben.matrixWorld); b.setFromMatrixPosition(g.unten.matrixWorld); c.setFromMatrixPosition(g.ende.matrixWorld);
    let l1 = a.distanceTo(b), l2 = b.distanceTo(c);
    const ziel = d.copy(c).lerp(ort, gewicht).sub(a), weit = Math.max(ziel.length(), 1e-3), mehr = MathUtils.clamp(weit / ((l1 + l2) * 0.985), 1, dehnt);
    if (mehr > 1) {
      g.unten.position.multiplyScalar(mehr); g.ende.position.multiplyScalar(mehr); g.oben.updateMatrixWorld(true);
      l1 *= mehr; l2 *= mehr;
      b.setFromMatrixPosition(g.unten.matrixWorld);
    }
    const w = MathUtils.clamp(weit, Math.abs(l1 - l2) + 0.01, (l1 + l2) * 0.998);
    ziel.divideScalar(weit);
    // Ellbogen: auf der Strecke und dann quer dazu in Richtung Pol
    const am = (l1 * l1 - l2 * l2 + w * w) / (2 * w), ab = Math.sqrt(Math.max(0, l1 * l1 - am * am));
    e.copy(b).sub(a); e.addScaledVector(ziel, -e.dot(ziel));
    f.copy(pol).normalize().lerp(e.normalize(), 1 - gewicht);
    f.addScaledVector(ziel, -f.dot(ziel)).normalize();
    const ende = c.copy(a).addScaledVector(ziel, w);
    const knick = f.multiplyScalar(ab).addScaledVector(ziel, am);
    r.setFromUnitVectors(b.sub(a).normalize(), e.copy(knick).normalize());
    this.wende(g.oben, r);
    a.setFromMatrixPosition(g.unten.matrixWorld);
    b.setFromMatrixPosition(g.ende.matrixWorld).sub(a).normalize();
    r.setFromUnitVectors(b, ende.sub(a).normalize());
    this.wende(g.unten, r);
  }
}
