import { MathUtils, Matrix4, Quaternion, Vector3, type Bone } from 'three';
import { Schlag } from '../regeln/angriffe';
import { HEBEN, griffart, type Griffart } from '../regeln/heben';
import { Lage, verbuendet, type Zustand } from '../regeln/spiel';
import { GRIFF, type FigurWerte } from '../regeln/werte';
import { WURFBILDER, liegtAn, wurfort, type Teil } from './wuerfe';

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
  /** Haltezeit, die noch bleibt. Sie sinkt schneller, wenn sich der Gehaltene wehrt. */
  rest: number;
  /** So stark reißt der Gehaltene gerade am Haltenden, etwa -1 bis 1. */
  zerrt: number;
  /** Kreis um den Werfenden, von oben gesehen gegen den Uhrzeiger. */
  kreist?: number;
  /** Beim Wurf: wie fest Hände und Füße gerade anliegen. */
  liegt?: Record<Teil, number>;
}

/**
 * So wehrt sich eine Figur, wenn sie festgehalten wird. Winkel im Bogenmaß bei vollem Einsatz.
 * Jede Figur bekommt ihre eigene Art (`zappelt` in `AUSSEHEN`), daran soll man sie erkennen.
 */
export interface Zappelart {
  /** Runden je Sekunde bei vollem Einsatz. */
  tempo: number;
  /** Ausschlag der Beine, Beugen der Knie, und um wie viele Runden das rechte Bein nachläuft (0 beide zugleich, 0.5 im Wechsel). */
  beine: number; knie: number; versatz: number;
  /** Beide Beine angezogen (vorn, positiv) oder nach hinten gestreckt. */
  hocke: number;
  /** Arme: angehoben, Ausschlag vor und zurück, Ausschlag zur Seite (beides zusammen rudert), Versatz, gestreckte Ellbogen. */
  heben: number; arme: number; seit: number; armversatz: number; streckt: number;
  /** Rumpf: um die eigene Achse gedreht, durchgebogen, zur Seite. */
  windet: number; baeumt: number; schlaengelt: number;
  kopf: number;
  /** Bewegt den ganzen Körper in den Händen. */
  zerrt: number;
  /** So weit geben Arme, Beine und Rücken der Schwerkraft nach, wenn sie quer liegt. Ohne Angabe 1, steife Rüstung weniger. */
  schlaff?: number;
}

/** Hier packt man jemanden: Kleine an der Mitte, Gleiche an der Hüfte, Große an den Beinen. */
function griffstelle(art: Griffart, o: Koerpermass): number {
  return art === 'klein' ? (o.taille + o.brust) / 2 : art === 'gleich' ? o.taille : o.knie;
}

/** Kürzere Arme kommen nicht über den eigenen Kopf: Dort liegt der andere vor der Stirn auf den Händen. */
const KURZ = 0.35;
const glatt = (x: number, a: number, b: number): number => MathUtils.smoothstep(x, a, b);

/** Sucht zu jedem den, den er greift oder hält. `a` liegt zwischen zwei Schritten. */
export function griffpaar(z: Zustand, alt: Zustand, a: number, wer: number, mass: readonly (Koerpermass | undefined)[], werte: readonly (FigurWerte | undefined)[], namen: readonly string[]): { mit: number; paar: Griffpaar } | null {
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
    return { mit, paar: { art, hebt: 0, x: kx + k.blick * Math.min(nah / 1000, GRIFF.abstand / 1000 + 0.12), y: ky + stelle, stelle, winkel: 0, dick: mo.halb * 0.8, weit: 0.2, fest, wirft: false, haltung: fest, davor: 0, boden: ky, rest: 0, zerrt: 0 } };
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
  let winkel = art === 'klein' ? 0 : -k.blick * 1.5 * glatt(hebt, 0.25, 1);
  let haltung = 1, davor = art !== 'klein' && mk.arm < KURZ ? 0.2 * vor : 0, kreist = 0, griff = stelle;
  let liegt: Griffpaar['liegt'];
  const wirft = k.lage === Lage.Werfen;
  if (wirft) {
    const n = wk.wuerfe[k.angriff - Schlag.WurfVorn]?.anlauf ?? 14, t = Math.min(1, (k.zeit - 1 + a) / n), oa = alt.kaempfer[k.partner] ?? o, q = glatt(t, 0.9, 1);
    const bild = (WURFBILDER[namen[wer]!] ?? WURFBILDER.tilda!)[k.angriff - Schlag.WurfVorn] ?? WURFBILDER.tilda![0];
    const w = wurfort(bild, t, { vor: (x - kx) * k.blick, hoch: y - ky, kippt: -winkel * k.blick, kreist: 0, stelle }, mk, mo, dick);
    winkel = -k.blick * w.kippt; griff = w.stelle; kreist = w.kreist;
    x = kx + k.blick * w.vor * Math.cos(kreist); y = ky + w.hoch;
    davor = davor * (1 - glatt(t, 0, 0.3)) - k.blick * w.vor * Math.sin(kreist);
    // Zum Loslassen hin gilt der Ort aus den Regeln
    const seite = Math.cos(kreist) < 0 ? -1 : 1;
    x = MathUtils.lerp(x, MathUtils.lerp(oa.x, o.x, a) / 1000 + seite * Math.sin(winkel) * (mo.taille - griff), q);
    y = MathUtils.lerp(y, MathUtils.lerp(oa.y, o.y, a) / 1000 + MathUtils.lerp(mo.taille * 0.6, griff, Math.max(0, Math.cos(winkel))), q);
    const an = (n: Teil) => liegtAn(bild, n, t);
    liegt = { haende: an('haende'), handL: an('handL'), handR: an('handR'), fuesse: an('fuesse'), fussR: an('fussR') };
    haltung = 1 - glatt(t, 0, 0.28);
  }
  return { mit: k.partner, paar: { art, hebt, x, y, stelle: griff, winkel, dick, weit: mk.halb + 0.08, fest: 1, wirft, haltung, davor, boden: ky, rest: k.halteRest, zerrt: 0, kreist, ...(liegt && { liegt }) } };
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
  private readonly kopf: Bone;
  /** Lose Waffe in der Hand, hochgehoben hängt sie zur Erde. */
  private readonly waffe: Bone | null;
  private readonly stand: { b: Bone; q: Quaternion; p: Vector3 }[];
  private gemerkt = false;
  private staerke = 0;
  private tief = 0;
  private readonly t = { a: new Vector3(), b: new Vector3(), c: new Vector3(), d: new Vector3(), e: new Vector3(), f: new Vector3(), q: new Quaternion(), p: new Quaternion(), r: new Quaternion(), ziel: new Vector3(), pol: new Vector3() };
  private readonly fuss: readonly [Vector3, Vector3] = [new Vector3(), new Vector3()];

  /** In Ruhehaltung aufrufen, die Weltmatrizen müssen stimmen. `scheitel`: sichtbare Höhe in Metern. */
  constructor(knochen: ReadonlyMap<string, Bone>, scheitel: number, waffe = '') {
    this.waffe = knochen.get(waffe) ?? null;
    const k = (n: string) => { const b = knochen.get(n); if (!b) throw new Error(`Knochen fehlt: ${n}`); return b; };
    const glied = (a: string, b: string, c: string, s: string): Glied => ({ oben: k(a + s), unten: k(b + s), ende: k(c + s) });
    this.arme = [glied('oberarm', 'unterarm', 'hand', 'L'), glied('oberarm', 'unterarm', 'hand', 'R')];
    this.beine = [glied('oberschenkel', 'unterschenkel', 'fuss', 'L'), glied('oberschenkel', 'unterschenkel', 'fuss', 'R')];
    this.huefte = k('huefte'); this.bauch = k('bauch'); this.brust = k('brust'); this.hals = k('hals'); this.kopf = k('kopf');
    const o = (b: Bone) => new Vector3().setFromMatrixPosition(b.matrixWorld), lang = (g: Glied) => o(g.oben).distanceTo(o(g.unten)) + o(g.unten).distanceTo(o(g.ende));
    const [arm] = this.arme, [bein] = this.beine;
    this.mass = { huefte: o(this.huefte).y, taille: o(this.bauch).y, brust: o(this.brust).y, knie: o(bein.unten).y, schulter: o(arm.oben).y, halb: Math.abs(o(arm.oben).x), arm: lang(arm), bein: lang(bein), scheitel };
    this.stand = [this.huefte, this.bauch, this.brust, ...[...this.arme, ...this.beine].flatMap((g) => [g.oben, g.unten, g.ende]), ...(this.waffe ? [this.waffe] : [])].map((b) => ({ b, q: new Quaternion(), p: new Vector3() }));
  }

  /** Ganz am Anfang jedes Bildes: Der Mixer schreibt unveränderte Werte nicht neu. */
  zurueck(): void {
    if (this.gemerkt) for (const s of this.stand) { s.b.quaternion.copy(s.q); s.b.position.copy(s.p); }
    this.gemerkt = false;
  }

  private merke(): void {
    if (this.waffe) this.amGuertel.copy(this.huefte.matrixWorld).invert().multiply(this.waffe.matrixWorld);
    if (this.gemerkt) return;
    for (const s of this.stand) { s.q.copy(s.b.quaternion); s.p.copy(s.b.position); }
    this.gemerkt = true;
  }

  /**
   * Quer in der Luft oder umgehauen am Boden: Arme und Beine sinken zur Erde, der Rücken biegt sich leicht durch.
   * `boden`: Höhe der Fläche an einer Stelle. Nichts sinkt hindurch, neben der Kante hängt es herunter.
   */
  sinke(stark: number, koerper: Quaternion, boden: (x: number) => number): void {
    if (stark < 0.01) return;
    this.merke();
    const quer = this.achsen.quer.set(1, 0, 0).applyQuaternion(koerper), M = this.mass, dick = M.halb * 0.35;
    this.senke(this.bauch, this.brust, 0.08 * stark, boden, dick * 2);
    this.senke(this.brust, this.hals, 0.15 * stark, boden, dick * 2);
    this.senke(this.hals, this.kopf, 0.3 * stark, boden, dick * 2);
    for (const g of this.beine) {
      this.senke(g.oben, g.unten, 0.4 * stark, boden, dick);
      this.senke(g.unten, g.ende, 0.5 * stark, boden, dick, quer);
    }
    for (const g of this.arme) {
      this.senke(g.oben, g.unten, 1.25 * stark, boden, dick);
      this.senke(g.unten, g.ende, 1.1 * stark, boden, dick * 0.7);
    }
    if (!this.waffe) return;
    this.steckt();
  }

  /** Die Waffe steckt jetzt im Gürtel, im Skelett gehört sie aber zur Hand. Sie bleibt an der Hüfte, wenn der Arm fällt oder rudert. */
  private steckt(): void {
    const w = this.waffe!;
    this.m.copy(w.parent!.matrixWorld).invert().multiply(this.huefte.matrixWorld).multiply(this.amGuertel).decompose(w.position, w.quaternion, w.scale);
    w.updateMatrixWorld(true);
  }
  private readonly m = new Matrix4();
  private readonly amGuertel = new Matrix4();

  /** Dreht einen Knochen höchstens um `weit` so, dass sein Ende nach unten zeigt. `nur`: Das Knie beugt sich bloß um diese Achse. */
  private senke(k: Bone, ende: Bone | null, weit: number, boden: (x: number) => number, dick: number, nur?: Vector3): void {
    const { a, b, c, d } = this.t;
    a.setFromMatrixPosition(k.matrixWorld);
    if (ende) b.setFromMatrixPosition(ende.matrixWorld).sub(a); else b.set(0, 1, 0).transformDirection(k.matrixWorld);
    const l = b.length();
    d.set(b.z, 0, -b.x);        // Achse, um die es auf kürzestem Weg nach unten geht
    if (l < 1e-4 || d.lengthSq() < 1e-6 * l * l) return;
    d.normalize();
    let w = Math.min(weit, Math.acos(MathUtils.clamp(-b.y / l, -1, 1)));
    if (nur) { w *= Math.max(0, d.dot(nur)); d.copy(nur); }
    for (let i = 0; i < 5; i++, w *= 0.6) {
      c.copy(b).applyAxisAngle(d, w).add(a);
      const h = boden(c.x) + dick;
      if (c.y > h || c.y < h - 0.6) break;
      if (i === 4) return;
    }
    this.drehe(k, d, w);
  }

  /** Nach der Bewegung, vor dem Ausdruck: der Körper beugt sich und richtet sich auf. */
  beuge(dt: number, paar: Griffpaar | null, blick: number): void {
    this.staerke = MathUtils.damp(this.staerke, paar ? paar.haltung : 0, 26, dt);
    if (!paar && this.staerke < 0.01) { this.staerke = 0; return; }
    this.merke();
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
    const dreh = (soll - jetzt + (paar?.zerrt ?? 0) * 0.13) * s;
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

  /** Wie heftig sie sich wehrt, 0 bis 1. Jeder Druck zum Befreien facht es an, von selbst lässt es nach. */
  eifer = 0;
  private zeigt = 0;
  private ruck = 0;
  private runde = 0;
  private restAlt = -1;

  /** Vor jedem Bild für den Gehaltenen: Er reißt am Haltenden, beide bewegen sich mit. */
  wehre(dt: number, paar: Griffpaar | null, art: Zappelart): void {
    if (!paar) { this.eifer = this.zeigt = this.ruck = 0; this.restAlt = -1; return; }
    // Ohne Gegenwehr sinkt die Zeit um eins je Schritt, jeder Druck kostet auf einmal viel mehr
    const druck = this.restAlt < 0 || paar.wirft ? 0 : Math.max(0, Math.floor((this.restAlt - paar.rest) / GRIFF.strampeln));
    this.restAlt = paar.rest;
    if (druck > 0) { this.eifer = Math.min(1, this.eifer + 0.3 * druck); this.ruck = 1; }
    this.eifer *= Math.exp(-dt * 2); this.ruck *= Math.exp(-dt * 9);
    // Kurz vor dem Losreißen wird es immer heftiger, daran sieht der Haltende, dass er werfen muss
    const gleich = paar.wirft ? 0 : 1 - glatt(paar.rest, 2, 26);
    this.zeigt = MathUtils.damp(this.zeigt, paar.wirft ? 0.25 : Math.min(1.15, 0.36 + 0.7 * this.eifer + 0.3 * gleich), 16, dt);
    this.runde += dt * art.tempo * (0.5 + 0.5 * this.zeigt);
    const w = this.runde * Math.PI * 2, stark = this.zeigt * this.zeigt * art.zerrt * paar.fest * (paar.wirft ? 0 : 1) * (paar.art === 'gross' ? 1.5 : paar.art === 'klein' ? 0.8 : 1);
    paar.zerrt = Math.sin(w) * stark + this.ruck * 0.5 * art.zerrt * Math.sign(Math.sin(w) || 1);
    paar.x += paar.zerrt * 0.06;
    paar.y += Math.sin(w * 2 + 0.6) * 0.022 * stark * paar.hebt;
    paar.winkel += Math.sin(w + 1.1) * 0.10 * stark * (0.3 + 0.7 * paar.hebt);
  }

  /** Nach der Bewegung für den Gehaltenen: strampeln, rudern, winden. `koerper` dreht von der Figur in die Welt. */
  zappel(paar: Griffpaar, art: Zappelart, koerper: Quaternion, boden: (x: number) => number): void {
    this.merke();
    // Grundhaltung unter dem Zappeln. Wer sich heftig wehrt, spannt sich an
    const haengt = Math.abs(Math.sin(paar.winkel)) * glatt(paar.hebt, 0.2, 1) * (art.schlaff ?? 1) * (1 - 0.6 * Math.min(1, this.eifer));
    this.sinke(haengt, koerper, boden);
    const s = this.zeigt * (1 + 0.25 * this.ruck), w = this.runde * Math.PI * 2, { quer, hoch, vorn } = this.achsen;
    quer.set(1, 0, 0).applyQuaternion(koerper); hoch.set(0, 1, 0).applyQuaternion(koerper); vorn.set(0, 0, 1).applyQuaternion(koerper);
    // Unten am Boden ist für die Beine noch kein Platz
    const frei = s * (0.35 + 0.65 * paar.hebt);
    // Die Welle läuft vom Becken zum Kopf, jedes Stück kommt etwas später
    const rumpf = [[this.bauch, 0.45, 0.4], [this.brust, 0.55, 0.9], [this.hals, 0.2, 1.4]] as const;
    for (const [k, teil, spaeter] of rumpf) {
      const a = Math.sin(w - spaeter);
      this.drehe(k, hoch, a * art.windet * teil * s);
      this.drehe(k, quer, -Math.sin(w - spaeter + 0.8) * art.baeumt * teil * s);
      this.drehe(k, vorn, a * art.schlaengelt * teil * s);
    }
    this.drehe(this.kopf, hoch, Math.sin(w - 1.9) * art.kopf * s);
    this.beine.forEach((g, i) => {
      const p = w - i * art.versatz * Math.PI * 2, tritt = Math.sin(p) + 0.18 * Math.sin(p * 2);
      this.drehe(g.oben, quer, (-tritt * art.beine - art.hocke) * frei);
      // Das Knie streckt sich beim Zutreten und beugt sich beim Zurückholen
      this.drehe(g.unten, quer, (0.5 - 0.5 * Math.cos(p - 0.5)) * art.knie * frei + Math.max(0, art.hocke) * 1.3 * frei);
      this.drehe(g.ende, quer, Math.sin(p - 1.2) * 0.3 * frei);
    });
    this.arme.forEach((g, i) => {
      const seite = i === 0 ? 1 : -1, p = w + 0.7 - i * art.armversatz * Math.PI * 2;
      this.drehe(g.unten, quer, art.streckt * s);
      this.drehe(g.oben, quer, (-art.heben + Math.sin(p) * art.arme) * s);
      this.drehe(g.oben, vorn, seite * (0.5 + 0.5 * Math.cos(p)) * art.seit * s);
    });
    if (this.waffe) {
      this.steckt();
      this.senke(this.waffe, null, 0.9 * haengt, boden, 0.03);
    }
  }
  private readonly achsen = { quer: new Vector3(), hoch: new Vector3(), vorn: new Vector3() };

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
    const l = paar.liegt, { ziel, pol } = this.t, M = this.mass;
    // Beim Wurf zählt, wie er gerade liegt, beim Heben, wie hoch er schon ist
    const quer = l ? Math.abs(Math.sin(paar.winkel)) : paar.art === 'klein' ? 0 : MathUtils.smoothstep(paar.hebt, 0.3, 0.9);
    const ax = Math.sin(-paar.winkel), ay = Math.cos(paar.winkel), co = Math.cos(paar.kreist ?? 0), si = Math.sin(paar.kreist ?? 0);
    const dreht = (v: Vector3) => v.set(v.x * co + v.z * si, v.y, v.z * co - v.x * si);
    // Liegt er tief, drückt sie von oben, sonst trägt sie von unten
    const unter = l && paar.y - paar.boden < M.schulter * 0.7 ? 1 : -1;
    this.arme.forEach((g, i) => {
      const s = i === 0 ? 1 : -1, allein = l ? (i === 0 ? l.handL : l.handR) : 0, fest = l ? Math.max(l.haende, allein) : paar.fest;
      if (fest < 0.01) return;
      const eng = 1 - allein;
      // Unten von beiden Seiten um den Körper, oben nebeneinander von unten dagegen
      const lx = -blick * (1 - eng) * paar.dick, lz = -s * blick * paar.dick * 0.95 * eng;
      const kx = Math.abs(ax) * s * paar.weit * eng, ky = ay * s * paar.weit * Math.sign(ax || 1) * eng + unter * paar.dick * 0.75;
      dreht(ziel.set(MathUtils.lerp(lx, kx, quer), MathUtils.lerp(0, ky, quer), MathUtils.lerp(lz, 0.04, quer)));
      ziel.x += paar.x; ziel.y += paar.y; ziel.z += paar.davor;
      dreht(pol.set(MathUtils.lerp(-blick * 0.4, s, quer), MathUtils.lerp(-0.8, -0.1, quer), MathUtils.lerp(-s * blick * 0.8, -0.2, quer)));
      // Kurze Kinderarme dürfen sich etwas strecken
      this.reiche(g, ziel, pol, fest, M.arm < KURZ ? 1.65 : 1.16);
    });
    if (!l) return;
    this.beine.forEach((g, i) => {
      const s = i === 0 ? 1 : -1, fest = Math.max(l.fuesse, i === 1 ? l.fussR : 0);
      if (fest < 0.01) return;
      ziel.set(paar.x + s * blick * 0.05, paar.y, paar.davor - (l.fuesse > 0.01 ? s * blick * Math.min(0.12, M.halb * 0.5) : 0));
      // Der Fuß trifft auf der Seite, von der das Bein kommt
      this.von.setFromMatrixPosition(g.oben.matrixWorld).sub(ziel).normalize();
      ziel.addScaledVector(this.von, paar.dick * 0.8 + M.bein * 0.06);
      this.reiche(g, ziel, pol.set(blick * 0.7, 0.7, 0), fest, 1.12);
    });
  }
  private readonly von = new Vector3();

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
