import { Traegheit } from './traegheit';
import {
  AnimationMixer, Color, Group, MathUtils, Mesh, MeshBasicMaterial, PlaneGeometry, Quaternion, SkinnedMesh, Vector3,
  type AnimationAction, type AnimationClip, type Bone, type Object3D, type ShaderMaterial,
} from 'three';
import { Farbspur } from './farbspur';
import { DACHGARTEN, hoeheBei, type Plattform } from '../regeln/arena';

/** Flächen der laufenden Arena, für die Schattenflecke unter den Füßen. Setzt `Welt` in jedem Bild. */
export const flaechen: { jetzt: readonly Plattform[] } = { jetzt: DACHGARTEN.plattformen };
import { GESCHOSSE, Schlag, type Spezial } from '../regeln/angriffe';
import { ausweichZeiten, Lage, spezialVon, unverwundbar, type Ereignis, type Kaempfer, fussVon, reitet } from '../regeln/spiel';
import { SCHRITTE_PRO_SEKUNDE, SPIELTEMPO, FIGUREN, GRIFF, KAMPF, KANTE, SCHILD, SUPER, type FigurWerte } from '../regeln/werte';
import { einstellungen } from '../einstellungen';
import { Exo } from './exo';
import { Ausdruck, MIENE, type Miene, type MundOrt } from './ausdruck';
import { Form, type Teilchensystem } from './effekte';
import { Griffhaltung, type Griffpaar, type Zappelart } from './griff';
import { Kette } from './kette';
import { Klingenbogen } from './klingenbogen';
import { stilVon, type Stil } from './spurstil';
import { EBENE_FIGUR, EBENE_WEICH, gemeinsam } from './licht';
import { gemaelde } from './material';
import { Schildblase } from './schildblase';
import { WEICH, weichFuer, Weiches } from './weich';
import { Waffenglut } from './waffenglut';
import type { Trageweise } from '../diashow/anprobe';

const NAMEN = ['stehen', 'gehen', 'rennen', 'absprung', 'steigen', 'gipfel', 'fallen', 'landen', 'salto', 'wenden', 'haengen', 'hochziehen',
  'leicht', 'nach', 'seite', 'hoch', 'tief', 'lauf', 'lneutral', 'lvorn', 'lhinten', 'lhoch', 'ltief', 'wseite', 'whoch', 'wtief',
  'getroffen', 'taumeln', 'liegen', 'sieg',
  'schild', 'rolle', 'ausweichen', 'luftweichen', 'greifen', 'halten', 'stossen', 'gehalten', 'benommen', 'wurfvorn', 'wurfzurueck', 'wurfhoch', 'wurftief',
  'sstand', 'sseite', 'shoch', 'stief', 'sturz', 'super', 'zielen', 'flug'] as const;
/** Diese Bewegungen hat nicht jede Figur. */
const NUR_MANCHE: readonly string[] = ['zielen', 'flug'];
type Name = (typeof NAMEN)[number];

type Waffe = 'hammer' | 'faust' | 'fuss';
type Schlagbild = readonly [Name, Waffe | null];
export type FigurName = keyof typeof FIGUREN;

/** Bewegung und Waffe zu jedem Angriff, in der Reihenfolge aus den Regeln. */
const TILDAS_SCHLAEGE: readonly Schlagbild[] = [
  ['leicht', 'faust'], ['nach', 'fuss'], ['seite', 'hammer'], ['hoch', 'hammer'], ['tief', 'fuss'], ['lauf', 'fuss'], ['lneutral', 'hammer'], ['lvorn', 'hammer'],
  ['lhinten', 'fuss'], ['lhoch', 'hammer'], ['ltief', 'hammer'], ['wseite', 'hammer'], ['whoch', 'hammer'], ['wtief', 'hammer'],
];
const ONNOS_SCHLAEGE: readonly Schlagbild[] = [
  ['leicht', 'faust'], ['nach', 'hammer'], ['seite', 'hammer'], ['hoch', 'hammer'], ['tief', 'hammer'], ['lauf', 'faust'], ['lneutral', 'hammer'], ['lvorn', 'hammer'],
  ['lhinten', 'fuss'], ['lhoch', 'hammer'], ['ltief', 'hammer'], ['wseite', 'hammer'], ['whoch', 'hammer'], ['wtief', 'hammer'],
];

/** Bei Adnaya sieht man statt eines Bogens den Schall, siehe schall.ts. */
const ADNAYAS_SCHLAEGE: readonly Schlagbild[] = [
  ['leicht', null], ['nach', null], ['seite', null], ['hoch', null], ['tief', 'fuss'], ['lauf', null], ['lneutral', null], ['lvorn', null],
  ['lhinten', null], ['lhoch', null], ['ltief', null], ['wseite', null], ['whoch', null], ['wtief', null],
];

/** Klinge links, Kanone rechts. Was sie nach oben schießt, malt plasma.ts. */
const BEEPBOBS_SCHLAEGE: readonly Schlagbild[] = [
  ['leicht', 'faust'], ['nach', 'fuss'], ['seite', 'hammer'], ['hoch', 'hammer'], ['tief', 'fuss'], ['lauf', 'fuss'], ['lneutral', 'hammer'], ['lvorn', 'hammer'],
  ['lhinten', 'fuss'], ['lhoch', null], ['ltief', 'hammer'], ['wseite', 'hammer'], ['whoch', null], ['wtief', 'hammer'],
];

/** Alles mit dem Schwert, auch der schnelle Schnitt. */
const SOJINAS_SCHLAEGE: readonly Schlagbild[] = [
  ['leicht', 'hammer'], ['nach', 'hammer'], ['seite', 'hammer'], ['hoch', 'hammer'], ['tief', 'hammer'], ['lauf', null], ['lneutral', 'hammer'], ['lvorn', 'hammer'],
  ['lhinten', 'hammer'], ['lhoch', 'hammer'], ['ltief', 'hammer'], ['wseite', 'hammer'], ['whoch', 'hammer'], ['wtief', 'hammer'],
];

/** Was eine Figur im Bild ausmacht. Jede neue Figur bekommt hier einen Eintrag und einen in `WEICH`. */
interface Aussehen {
  schlaege: readonly Schlagbild[];
  /** Im Stand, zur Seite, nach oben, nach unten, Super. */
  spezial: readonly Schlagbild[];
  /** In diesem Einzelbild ist bei Wuchtschlägen fertig ausgeholt (siehe Bewegungsskripte). */
  ausgeholt: number;
  /** Knochen und Abstand für den Leuchtbogen, außen und innen. */
  waffe: Record<Waffe, readonly [string, number, string, number]>;
  /** Meter je Runde der Bewegung. */
  rennt: number; geht: number;
  /** Schulterbreite und Höhe über der Körpermitte für Balken und Namen. */
  breite: number; kopf: number;
  /** Höhe der Körpermitte in Metern und Größe im Verhältnis zu Tilda. */
  mitte: number; gross: number;
  /** Kämpft mit der Stimme: Beim Schlagen steht der Mund weit offen. */
  ruft?: boolean;
  /** So weit dreht sie sich vom Betrachter weg, 1 ist normal. */
  weg?: number;
  /** So wehrt sie sich, wenn jemand sie festhält. */
  zappelt: Zappelart;
  mund: MundOrt;
  /** Schweres an einer Kette: Glieder von der Hand nach außen, Länge und Radius des Gewichts, Kugeln am Körper. */
  kette?: { glieder: readonly string[]; ende: number; dick: number; koerper: readonly (readonly [string, number])[] };
  /** Anzug mit Düsen, Flügeln und Kanone, siehe exo.ts. */
  exo?: true;
  /** Knochen und Abstand einer Lampe, die immer leuchtet. */
  lampe?: readonly [string, number];
}
export const AUSSEHEN: Record<FigurName, Aussehen> = {
  tilda: {
    // Strampelt wie auf dem Fahrrad und trommelt mit den Fäusten
    zappelt: { tempo: 2.5, beine: 0.85, knie: 1.3, versatz: 0.5, hocke: 0.35, heben: 0.3, arme: 0.6, seit: 0.15, armversatz: 0.5, streckt: 0.5, windet: 0.2, baeumt: 0.12, schlaengelt: 0.1, kopf: 0.3, zerrt: 0.8 },
    schlaege: TILDAS_SCHLAEGE, spezial: [['sstand', null], ['sseite', 'fuss'], ['shoch', 'faust'], ['stief', null], ['super', null], ['sturz', null]], ausgeholt: 7,
    waffe: { hammer: ['hammer', 0.68, 'hammer', 0.20], faust: ['handR', 0.16, 'unterarmR', 0.05], fuss: ['fussR', 0.17, 'unterschenkelR', 0.06] },
    rennt: 3.7, geht: 1.5, breite: 0.86, kopf: 1.1, mitte: 0.95, gross: 1, mund: { y: 1.498, z: 0.194, neigt: 0.12, breit: 0.032, hoch: 0.036 },
  },
  onno: {
    // Bäumt sich schwer auf, beide Beine zugleich, und rudert mit den Armen
    zappelt: { tempo: 1.35, beine: 0.55, knie: 0.7, versatz: 0.08, hocke: 0.1, heben: 0.5, arme: 0.7, seit: 0.8, armversatz: 0.12, streckt: 0.9, windet: 0.15, baeumt: 0.5, schlaengelt: 0.1, kopf: 0.15, zerrt: 1.3 },
    schlaege: ONNOS_SCHLAEGE, spezial: [['sstand', null], ['sseite', 'hammer'], ['shoch', null], ['stief', null], ['super', null], ['sturz', 'hammer']], ausgeholt: 10,
    waffe: { hammer: ['kette6', 0.32, 'kette2', 0], faust: ['handL', 0.18, 'unterarmL', 0.02], fuss: ['fussR', 0.19, 'unterschenkelR', 0.04] },
    rennt: 3.1, geht: 1.4, breite: 1.06, kopf: 1.3, mitte: 0.95, gross: 1, mund: { y: 1.597, z: 0.258, neigt: 0.12, breit: 0.040, hoch: 0.040 }, lampe: ['kette6', 0.22],
    kette: { glieder: [1, 2, 3, 4, 5, 6].map((i) => `kette${i}`), ende: 0.36, dick: 0.13, koerper: [['oberschenkelL', 0.15], ['oberschenkelR', 0.15], ['bauch', 0.24], ['brust', 0.25], ['kopf', 0.22]] },
  },
  adnaya: {
    // Trotzanfall: winzige schnelle Tritte, Arme hoch, Kopfschütteln
    zappelt: { tempo: 3.1, beine: 1.05, knie: 0.9, versatz: 0.5, hocke: 0.5, heben: 1.9, arme: 0.7, seit: 1.1, armversatz: 0.5, streckt: 1.3, windet: 0.25, baeumt: 0.1, schlaengelt: 0.12, kopf: 0.55, zerrt: 0.7 },
    schlaege: ADNAYAS_SCHLAEGE, spezial: [['sstand', null], ['sseite', null], ['shoch', null], ['stief', null], ['super', null], ['sturz', null]], ausgeholt: 7,
    waffe: { hammer: ['handR', 0.08, 'unterarmR', 0], faust: ['handR', 0.08, 'unterarmR', 0], fuss: ['fussR', 0.10, 'unterschenkelR', 0] },
    rennt: 1.9, geht: 0.72, breite: 0.70, kopf: 0.60, mitte: 0.52, gross: 0.56, mund: { y: 0.616, z: 0.160, neigt: 0.30, breit: 0.026, hoch: 0.040 }, ruft: true, weg: 0.74,
  },
  kai: {
    // Rudert im schweren Anzug wie eine Windmühle, die Beine stapfen in der Luft
    zappelt: { tempo: 1.6, beine: 0.6, knie: 0.6, versatz: 0.5, hocke: 0.15, heben: 0.6, arme: 0.95, seit: 0.75, armversatz: 0.5, streckt: 1.2, windet: 0.3, baeumt: 0.05, schlaengelt: 0.05, kopf: 0.35, zerrt: 1.2, schlaff: 0.45 },
    schlaege: BEEPBOBS_SCHLAEGE, spezial: [['sstand', null], ['sseite', 'fuss'], ['shoch', null], ['stief', 'hammer'], ['super', null], ['sturz', null]], ausgeholt: 8,
    waffe: { hammer: ['klinge', 1.28, 'klinge', 0.30], faust: ['muendung', 0.05, 'unterarmR', 0.10], fuss: ['fussR', 0.24, 'unterschenkelR', 0.06] },
    // Der Helm hat keinen Mund, die Augen zeigen die Stimmung
    rennt: 4.2, geht: 2, breite: 1.12, kopf: 1.46, mitte: 1.12, gross: 1.22, mund: { y: 1.98, z: 0.12, neigt: 0, breit: 0, hoch: 0 }, exo: true,
  },
  sojina: {
    // Windet sich geschmeidig wie ein Fisch, Beine eng zusammen
    zappelt: { tempo: 1.8, beine: 0.75, knie: 1, versatz: 0.12, hocke: 0.05, heben: 0.2, arme: 0.55, seit: 0.4, armversatz: 0.3, streckt: 0.6, windet: 0.9, baeumt: 0.5, schlaengelt: 0.4, kopf: 0.25, zerrt: 1 },
    schlaege: SOJINAS_SCHLAEGE, spezial: [['sstand', 'hammer'], ['sseite', null], ['shoch', 'hammer'], ['stief', 'hammer'], ['super', null], ['sturz', null]], ausgeholt: 7,
    waffe: { hammer: ['griff', 1.0, 'griff', 0.30], faust: ['handL', 0.16, 'unterarmL', 0.05], fuss: ['fussR', 0.17, 'unterschenkelR', 0.06] },
    rennt: 3.9, geht: 1.6, breite: 0.92, kopf: 1.22, mitte: 1.02, gross: 1.08, mund: { y: 1.594, z: 0.196, neigt: 0.12, breit: 0.033, hoch: 0.036 }, weg: 0.76,
  },
};
const LAMPE = new Color(3.4, 1.9, 0.7), LAMPE_ROT = new Color(3.2, 0.42, 0.07);
const WUERFE = ['wurfvorn', 'wurfzurueck', 'wurfhoch', 'wurftief'] as const;
const GOLD = new Color(4.2, 2.1, 0.7);
const SCHWEIF = new Color(1.0, 0.72, 0.62);

/** Was stufenlos ineinander übergeht, zählt als eine Bewegung. */
function gruppeVon(w: Partial<Record<Name, number>>): string {
  let stark: Name = 'stehen', g = -1;
  for (const n of NAMEN) if ((w[n] ?? 0) > g) { g = w[n] ?? 0; stark = n; }
  return stark === 'gehen' || stark === 'rennen' ? 'lauf' : stark === 'steigen' || stark === 'gipfel' || stark === 'fallen' ? 'luft' : stark;
}

export class FigurBild {
  readonly gruppe = new Group();
  /** Mitte des Körpers, für Kamera und Schatten. */
  readonly mitte = new Vector3();
  private readonly dreh = new Group();
  /** Kippt die ganze Figur in der Bildebene. */
  private readonly kipp = new Group();
  private readonly mixer: AnimationMixer;
  private readonly akt = {} as Record<Name, AnimationAction>;
  private readonly gewicht = {} as Record<Name, number>;
  private readonly weiches: Weiches;
  private readonly traeg: Traegheit;
  /** Läuft gerade, siehe `gruppeVon`. */
  private laeuft = '';
  private readonly wind = new Vector3();
  private readonly material: ShaderMaterial;
  /** Weicher Schatten unter den Füßen. Wo er liegt, liegt auch der Ring (`ringlicht.ts`). */
  readonly fleck: Mesh;
  private readonly farbspur: Farbspur;
  private gier = 1.12;
  /** Auf dem Titelbild bestimmt der Finger, wohin sie schaut. */
  fest: number | null = null;
  /** So weit rückt sie vor die Kampfebene, solange der Drache sie trägt. */
  vor = 0;
  private staucht = 1;
  private stauchV = 0;
  private salto = 9;
  private kreiselt = false;
  private lande = 9;
  private landeStaerke = 0;
  private schrittWeg = 0;
  private letztX = 0;
  /** Stelle im Schritt, 0 bis 1, bei 0 setzt der linke Fuß auf. */
  private takt = 0;
  private spur = 0;
  private auraZeit = 0;
  /** Im Spiel, auch wenn sie gerade unter dem Dach steckt: Namensschild und Kamera bleiben dann bei ihr. */
  da = true;
  /** Eigene Leuchtspur, eigene Geschosse und eigener Super-Angriff, wenn der Skin sie mitbringt. */
  spurstil: Stil | null = null;
  wurfstil: Stil | null = null;
  /** Ohne eigene Wahl sieht der Super aus wie die Geschosse. */
  superstil: Stil | null = null;
  private readonly bogen: Klingenbogen;
  private readonly qa = new Vector3();
  private readonly qi = new Vector3();
  /** Ort, Drehung und Neigung beim letzten Bild des Schwungs. */
  private schwungOrt: readonly [number, number, number, number] = [0, 0, 0, 0];
  private readonly waffe: Record<Waffe, { aussen: [Bone, number]; innen: [Bone, number] }>;
  readonly aussehen: Aussehen;
  readonly werte: FigurWerte;
  private readonly knochen = new Map<string, Bone>();
  private readonly lampe: [Bone, number] | null;
  private readonly lampenton = new Color();
  private readonly kette: Kette | null;
  readonly exo: Exo | null;
  /** Die Waffe reagiert darauf, wie oft sie gerade im Einsatz ist. */
  readonly glut: Waffenglut;
  private straff = 0;
  private readonly pa = new Vector3();
  private readonly pi = new Vector3();
  private blitz = 0;
  private schwungZeit = -1;
  private taumel = 0;
  private stoss = 9;
  private readonly blase: Schildblase;
  private readonly ausdruck: Ausdruck;
  /** Ausholen und Nachschwingen des ganzen Körpers: Neigung und Versatz, beide federn. */
  private lehnt = 0;
  private lehntV = 0;
  /** Freut sich so viele Sekunden über einen Rauswurf. */
  private jubel = 0;
  private vxAlt = 0;
  /** Diesen Punkt sieht sie an, meist den nächsten Gegner. */
  schau: Vector3 | null = null;

  /** Färbt Leuchtspur, Geschosse und Super um, auch mitten in der Bewegung. */
  setzeStile(w: { spur?: string; wurf?: string; strahl?: string }): void {
    this.spurstil = stilVon(this.name, 'Spur', w.spur); this.wurfstil = stilVon(this.name, 'Wurf', w.wurf);
    this.superstil = stilVon(this.name, 'Strahl', w.strahl) ?? this.wurfstil;
    this.bogen.faerbe(this.farbe, this.spurstil);
    if (this.exo) this.exo.stile = { wurf: this.wurfstil, strahl: this.superstil };
  }
  /** Stil eines Geschosses, je nachdem ob es zum Super gehört. */
  stilVon(ding: number): Stil | null { return GESCHOSSE[ding]?.schlag === Schlag.Super ? this.superstil : this.wurfstil; }

  constructor(readonly name: FigurName, figur: Object3D, clips: AnimationClip[], guete: number, private readonly teilchen: Teilchensystem, readonly farbe: Color = new Color(3.2, 0.42, 0.34), reinfarbe: Color = farbe, skin: Trageweise | null = null) {
    this.material = gemaelde('figur', guete, { uKante: { value: farbe.clone().multiplyScalar(0.34).lerp(new Color(0.22, 0.42, 1.0), 0.3) } });
    const knochen = this.knochen, bild = AUSSEHEN[name];
    this.glut = new Waffenglut(name, teilchen, (n, weit, ziel) => this.ort(n, weit, ziel));
    this.material.defines.WAFFE = this.glut.art.art;
    Object.assign(this.material.uniforms, this.glut.uniforms);
    if (bild.exo) {
      this.material.defines.METALL = 1;
      Object.assign(this.material.uniforms, { uGlut: { value: 0 }, uLaufOrt: { value: new Vector3(0, 99, 0) }, uLaufRichtung: { value: new Vector3(0, 1, 0) } });
    }
    this.aussehen = bild;
    this.werte = FIGUREN[name];
    figur.traverse((o) => {
      if (o instanceof SkinnedMesh) {
        o.material = this.material;
        o.frustumCulled = false;
        o.layers.set(EBENE_FIGUR);
        this.glut.miss(o);
        // Wo der Lauf in Ruhehaltung sitzt: Dort glüht er
        const lauf = bild.exo ? o.skeleton.bones.findIndex((b) => b.name === 'muendung') : -1;
        if (lauf >= 0) {
          const m = o.skeleton.boneInverses[lauf]!.clone().invert().premultiply(o.bindMatrixInverse), u = this.material.uniforms;
          (u.uLaufOrt!.value as Vector3).setFromMatrixPosition(m);
          (u.uLaufRichtung!.value as Vector3).set(0, 1, 0).transformDirection(m);
        }
      }
      if ((o as Bone).isBone) knochen.set(o.name, o as Bone);
    });
    this.farbspur = new Farbspur(reinfarbe, 0.18 + 0.34 * bild.gross);
    this.gruppe.add(this.farbspur.netz);
    this.dreh.add(figur);
    this.kipp.add(this.dreh);
    this.gruppe.add(this.kipp);
    const kette = (...n: string[]) => n.map((x) => {
      const k = knochen.get(x);
      if (!k) throw new Error(`Knochen fehlt: ${x}`);
      return k;
    });
    figur.updateWorldMatrix(true, true);
    this.griff = new Griffhaltung(knochen, (this.werte.bildHoehe ?? this.werte.hoehe) / 1000, name === 'sojina' ? 'griff' : '');
    // Ein selbst gebauter Skin bringt eigene schwingende Teile mit, siehe skinmodell.ts
    this.weiches = new Weiches(knochen, skin ? weichFuer(name, (n) => knochen.has(n)) : WEICH[name]);
    if (skin) Object.assign(this.weiches, { haube: skin.haube, gepaeck: skin.gepaeck });
    // Ein Kopf aus dem Gesichtseditor kann den Mund verschieben, siehe gesichtsnetz.ts
    const mundweg = figur.userData.mundweg as readonly number[] | undefined;
    this.exo = bild.exo ? new Exo(knochen, teilchen, this.material.uniforms.uGlut!) : null;
    this.ausdruck = new Ausdruck(knochen, figur, this.material, { ...bild.mund, y: bild.mund.y + (mundweg?.[1] ?? 0), z: bild.mund.z + (mundweg?.[2] ?? 0) });
    const k = (n: string) => kette(n)[0]!;
    const waffe = (w: Waffe) => { const [a, b, c, d] = bild.waffe[w]; return { aussen: [k(a), b] as [Bone, number], innen: [k(c), d] as [Bone, number] }; };
    this.waffe = { hammer: waffe('hammer'), faust: waffe('faust'), fuss: waffe('fuss') };
    const kt = bild.kette;
    this.kette = kt ? new Kette(kette(...kt.glieder), kt.ende, kt.dick, kt.koerper.map(([n, r]) => ({ knochen: k(n), r })), this.gruppe) : null;
    this.lampe = bild.lampe ? [k(bild.lampe[0]), bild.lampe[1]] : null;
    this.bogen = new Klingenbogen(farbe);
    this.setzeStile(skin ?? {});
    this.gruppe.add(this.bogen.netz);
    this.blase = new Schildblase(farbe, bild.mitte, 0.4 + 0.6 * bild.gross);
    this.gruppe.add(this.blase.netz);
    this.bogen.netz.matrixAutoUpdate = false;
    this.mixer = new AnimationMixer(figur);
    const fest = /^(zopf|pony|locke|schal_|bart|mantel|kette|haar_|fluegel|f[abcd]3|duese|muendung)/;
    for (const n of NAMEN) {
      const clip = (clips.find((c) => c.name === n) ?? (NUR_MANCHE.includes(n) ? clips.find((c) => c.name === 'stehen') : undefined))?.clone();
      if (!clip) throw new Error(`Bewegung fehlt: ${n}`);
      clip.tracks = clip.tracks.filter((t) => !fest.test(t.name));
      const a = this.mixer.clipAction(clip);
      a.play();
      a.timeScale = 0;
      this.gewicht[n] = n === 'stehen' ? 1 : 0;
      a.setEffectiveWeight(this.gewicht[n]);
      this.akt[n] = a;
    }
    const bewegt = new Set(NAMEN.flatMap((n) => this.akt[n].getClip().tracks.map((t) => t.name.split('.')[0]!)));
    this.traeg = new Traegheit([...bewegt].map((n) => knochen.get(n)).filter((b): b is Bone => !!b));
    // Weicher Kontaktschatten zeigt beim Springen, wo man landet
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    this.fleck = new Mesh(new PlaneGeometry(1.5, 0.8).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0x1a0c22, transparent: true, depthWrite: false, opacity: 0.5 }));
    const mat = this.fleck.material as MeshBasicMaterial;
    mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec2 vQ; void main() { vQ=uv*2.-1.;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying vec2 vQ; void main() {').replace('#include <opaque_fragment>', 'diffuseColor.a*=pow(max(1.-dot(vQ,vQ),0.),1.3);\n#include <opaque_fragment>');
    };
    this.fleck.layers.set(EBENE_WEICH);
    this.fleck.renderOrder = 56;   // nach Himmel (50) und Drehdeck am Leuchtturm (55), sonst übermalen sie Schatten und Ring
    this.gruppe.add(this.fleck);
  }

  /** Gibt den Speicher frei. Was sich Figuren teilen, bleibt. */
  raeumeAuf(): void {
    this.mixer.stopAllAction();
    this.material.dispose();
    this.farbspur.raeumeAuf();
    this.gruppe.traverse((o) => { if (o instanceof SkinnedMesh) { o.skeleton.dispose(); if (o.userData.eigen) o.geometry.dispose(); } });
  }

  /** Ort eines Knochens in der Welt, `weit` Meter Richtung Spitze. */
  ort(knochen: string, weit: number, ziel: Vector3): Vector3 {
    const b = this.knochen.get(knochen);
    return b ? ziel.set(0, weit, 0).applyMatrix4(b.matrixWorld) : ziel.copy(this.mitte);
  }
  /** Gier der Figur, damit Gegenstände in der Hand mitdrehen. */
  get drehung(): number { return this.gier; }

  /** Sie hat jemanden getroffen: Der Aufprall läuft durch ihren Körper. */
  trifft(kraft: number): void { this.ausdruck.rueckstoss(kraft); this.lehntV -= 1.2 + kraft * 2.6; }
  /** Sie hat jemanden hinausgeworfen. */
  freue(): void { this.jubel = 1.7; }

  /** Kurzer Kniestoß, während sie jemanden festhält. */
  stosse(): void { this.stoss = 0; }

  ereignis(e: Ereignis, k: Kaempfer): void {
    const x = k.x / 1000, y = k.y / 1000;
    const t = this.teilchen, m = this.aussehen.mitte;
    switch (e.art) {
      case 'sprung':
        this.stauchV = 5.5;
        this.staucht = Math.max(this.staucht, 1);
        t.staub(x, y, 7, 0.75);
        break;
      case 'doppelsprung':
        this.salto = 0;
        // Der letzte von mehreren Luftsprüngen ist eine Pirouette
        this.kreiselt = this.werte.luftspruenge > 1 && k.doppelsprungFrei === 0;
        this.stauchV = 5;
        t.ring(new Vector3(x, y + 0.1, 0), GOLD, 2.6, 0.32, 3.2);
        t.funken(x, y + 0.4, 12, GOLD, 4.2);
        break;
      case 'landung':
        this.lande = 0;
        this.salto = 9;
        this.landeStaerke = e.hart ? 1 : 0.62;
        this.stauchV = e.hart ? -8.5 : -4.6;
        t.staub(x, y, e.hart ? 20 : 9, e.hart ? 1.55 : 0.8);
        if (e.hart) t.ring(new Vector3(x, y + 0.06, 0.5), new Color(1.5, 0.8, 0.42), 4.6, 0.32, 5.5);
        break;
      case 'wende':
        t.staub(x + k.vx / 300, y, 9, 0.9, Math.sign(k.vx) || 1);
        break;
      case 'antritt':
        t.staub(x, y, 6, 0.7, -k.blick);
        break;
      case 'schnellfall':
        t.funken(x, y + 1.2, 7, new Color(3, 2.6, 2.2), 2.4);
        this.stauchV = 4;
        break;
      case 'kante':
        this.salto = 9;
        this.stauchV = -1.6;
        t.staub(e.x / 1000, e.y / 1000 + 0.02, 6, 0.55, k.blick);
        t.funken(e.x / 1000, e.y / 1000 + 0.05, 5, GOLD, 2.2);
        break;
      case 'hochziehen':
        t.staub(x + k.blick * 0.4, y + this.werte.kante.tiefe / 1000, 4, 0.5, -k.blick);
        break;
      case 'erscheinen':
        this.weiches.loslassen();
        this.traeg.loslassen();
        this.kette?.loslassen();
        this.exo?.ruhe();
        this.glut.ruhe();
        t.neu({ x, y: 8.6, z: -0.1, form: Form.Saeule, dreh: 0, streck: 0.24, g0: 9, g1: 10, dauer: 0.95, glut: 1 }, this.farbe, 0.8);
        t.funken(x, 6.4, 22, GOLD, 5);
        this.bogen.leere();
        break;
      case 'schlag':
        this.salto = 9;
        this.lande = 9;
        this.glut.schlag((this.aussehen.schlaege[e.angriff] ?? this.aussehen.spezial[e.angriff - Schlag.SpezialStand])?.[1] === 'hammer');
        if (this.name === 'onno' && e.angriff === Schlag.SpezialStand) this.glut.zaehle();
        if (e.angriff >= Schlag.WuchtSeite && e.angriff <= Schlag.WuchtTief) {
          t.staub(x, y, 10, 1.1);
          this.stauchV = 3;
        }
        break;
      case 'superbereit':
        t.ring(new Vector3(x, y + m, 0.3), this.farbe, 4.2, 0.4);
        t.ring(new Vector3(x, y + 0.05, 0.3), GOLD, 4.4, 0.45, 5);
        t.funken(x, y + 1, 20, GOLD, 6);
        this.blitz = 0.6;
        break;
      case 'treffer':
        this.salto = 9;
        this.lande = 9;
        this.taumel = 0;
        this.ausdruck.treffer(e.stossX, e.stossY, Math.min(1, e.wucht / 560), k.blick);
        // Bei vielen schnellen Treffern hintereinander bliebe sie sonst nur noch weiß
        this.blitz = e.angriff === Schlag.Super && e.wucht < 200 ? 0.35 : 1;
        this.stauchV = -3.5;
        this.blase.weg();
        break;
      case 'schild':
        this.salto = this.lande = 9;
        this.stauchV = -2;
        t.ring(new Vector3(x, y + m, 0.3), this.farbe, 2.8 * this.aussehen.gross, 0.2);
        break;
      case 'block':
        this.blase.treffer(e.x / 1000 - x, e.y / 1000 - y - this.aussehen.mitte, e.perfekt);
        this.stauchV = -1.6;
        this.ausdruck.treffer(-k.blick, 0, Math.min(0.6, e.schaden * 0.03), k.blick);
        break;
      case 'schildbruch':
        this.blase.weg();
        this.blitz = 1;
        t.scherben(x, y + m, this.farbe);
        break;
      case 'ausweichen':
        this.salto = this.lande = 9;
        this.stauchV = 2.5;
        if (e.luft) t.ring(new Vector3(x, y + m, 0.2), new Color(2.4, 2.8, 3.6), 2.4, 0.26);
        else t.staub(x, y, 8, 0.8, k.lage === Lage.Rolle ? -k.weichtAus : 0);
        break;
      case 'griff':
        this.salto = this.lande = 9;
        break;
      case 'gepackt':
        this.salto = this.lande = 9;
        this.stauchV = 2.5;
        t.funken(x, y + m * 1.3, 8, GOLD, 3);
        break;
      case 'griffstoss':
        this.blitz = 0.6;
        this.stauchV = -2;
        this.ausdruck.treffer(-k.blick, 0.4, 0.2, k.blick);
        break;
      case 'losgerissen':
        t.ring(new Vector3(x + k.blick * 0.36, y + 1, 0.3), GOLD, 2.6, 0.24);
        t.staub(x, y, 6, 0.7);
        break;
      case 'aufprall':
        this.stauchV = k.boden < 0 ? 3 : -5;
        this.ausdruck.treffer(0, 0.5, 0.5, k.blick);
        break;
      case 'auftauchen':
        this.stauchV = 5;
        break;
      default:
    }
  }

  /** Blick, Haltung und Gesicht über der laufenden Bewegung. */
  private zeigeAusdruck(dt: number, zeit: number, k: Kaempfer, vx: number, vy: number, ende: number): void {
    const L = k.lage, voll = Math.min(1, k.prozent / this.werte.rauswurfAb), ruht = L === Lage.Stehen || L === Lage.Gehen || L === Lage.Schild;
    this.jubel = Math.max(0, this.jubel - dt);
    let m: Miene | null = null;
    if (L === Lage.Getroffen) m = k.starre > 0 || k.zeit < 12 ? MIENE.schmerz : k.taumelt ? MIENE.schreck : MIENE.schmerz;
    else if (L === Lage.Schild && this.aussehen.ruft) m = MIENE.zugekniffen;
    else if (L === Lage.Angriff && this.aussehen.ruft) m = k.laedt > 0 || (k.angriff === Schlag.SpezialStand && k.zeit < 10) ? MIENE.luftholen : k.zielRest > 0 ? MIENE.lachen : k.zeit <= ende + 4 || k.zeit < 16 ? (k.angriff === Schlag.SpezialSeite || k.angriff === Schlag.SpezialHoch ? MIENE.lachen : MIENE.schrei) : null;
    else if (L === Lage.Angriff) m = k.laedt > 0 ? MIENE.anstrengung : k.zeit <= ende + 4 ? ((k.angriff >= Schlag.WuchtSeite && k.angriff <= Schlag.WuchtTief) || k.angriff === Schlag.Super ? MIENE.schrei : MIENE.anstrengung) : null;
    else if (L === Lage.Gehalten) m = this.griff.eifer > 0.4 ? MIENE.anstrengung : MIENE.schreck;
    else if (L === Lage.Liegen) m = MIENE.schmerz;
    else if (L === Lage.Sieg || this.jubel > 0) m = MIENE.freude;
    else if (L === Lage.Haengen || L === Lage.Hochziehen || L === Lage.Halten) m = MIENE.anstrengung;
    else if (k.boden < 0 && (k.y < -900 || vy < -17)) m = MIENE.schreck;
    else if (voll >= 1) m = MIENE.sorge;
    const folgt = ruht || L === Lage.Landen || L === Lage.Wenden ? 1 : L === Lage.Luft || L === Lage.Rennen || L === Lage.Absprung ? 0.75 : L === Lage.Angriff ? 0.25 : 0;
    // Tempoänderung in Blickrichtung. Sprünge durch Treffer oder Schritte zurück zählen nicht.
    const takt = SCHRITTE_PRO_SEKUNDE * (SPIELTEMPO / 100), dv = Math.abs(vx - this.vxAlt) < 9 && dt > 0 ? (vx - this.vxAlt) / Math.max(dt, 1 / takt) : 0;
    this.vxAlt = vx;
    const muede = ruht ? MathUtils.smoothstep(voll, 0.45, 1) : 0;
    this.ausdruck.schritt(k.starre > 0 ? dt * 0.35 : dt, zeit, L === Lage.Getroffen ? 0 : dv * k.blick, this.schau, folgt, muede, m, L === Lage.Haengen || L === Lage.Hochziehen ? 0.3 : 1);
  }

  /** Setzt `Welt` vor jedem Bild: wen sie greift, und von wem sie gehalten wird. */
  packt: Griffpaar | null = null;
  gehaltenVon: Griffpaar | null = null;
  /** Kreis um den, der mich gerade herumschleudert. */
  private kreist = 0;
  readonly griff: Griffhaltung;
  private readonly koerper = new Quaternion();
  /** Quer in den Händen eines anderen, und der Rest vom Weg nach dem Loslassen. */
  private quer = 0;
  private wurdeGehalten = false;
  private readonly rest = new Vector3();
  private readonly zuletzt = new Vector3();

  private fussHoehe = 0;
  /** Oberste Fläche unter ihr an der Stelle `x`, in Metern. Neben der Kante geht es tief hinunter. */
  private readonly bodenBei = (x: number): number => {
    let h = -999;
    for (const p of flaechen.jetzt) if (x * 1000 >= p.links && x * 1000 <= p.rechts && p.oben <= this.fussHoehe + 60) h = Math.max(h, hoeheBei(p, x * 1000) / 1000);
    return h;
  };

  /** Schwerelosigkeit, 0 bis 1: Dann legt sie sich in die Bewegung und wiegt sich. */
  schwebt = 0;

  /** Vor allen `schritt`: Der Gehaltene reißt an den Händen, der Haltende spürt es. */
  wehre(dt: number): void { this.griff.wehre(dt, this.gehaltenVon, this.aussehen.zappelt); }

  schritt(dt: number, zeit: number, alt: Kaempfer, neu: Kaempfer, a: number): void {
    this.fussHoehe = neu.y;
    const altY = fussVon(alt), neuY = fussVon(neu), sprung = Math.abs(neu.x - alt.x) > 1500 || Math.abs(neuY - altY) > 1500;
    const u = sprung ? 1 : a;
    this.griff.zurueck();
    let x = MathUtils.lerp(alt.x, neu.x, u) / 1000;
    // Beim Mondritt steht sie oben auf dem Mond
    let y = MathUtils.lerp(altY, neuY, u) / 1000;
    const g0 = this.gehaltenVon;
    if (g0) {
      // In fremden Händen: Die Griffstelle liegt genau in den Händen, der Körper dreht sich darum
      this.quer = g0.winkel;
      this.kreist = g0.kreist ?? 0;
      x = g0.x + Math.cos(this.kreist) * Math.sin(g0.winkel) * g0.stelle;
      y = g0.y - Math.cos(g0.winkel) * g0.stelle;
    } else {
      if (this.wurdeGehalten) {
        // Losgelassen: dieselbe Haltung ohne Kreis und ohne überzählige Umdrehungen ausdrücken
        if (Math.cos(this.kreist) < 0) { this.quer = -this.quer; this.gier += Math.PI; }
        this.kreist = 0; this.quer = Math.atan2(Math.sin(this.quer), Math.cos(this.quer)); this.gier = Math.atan2(Math.sin(this.gier), Math.cos(this.gier));
      }
      this.quer = MathUtils.damp(this.quer, 0, 15, dt);
    }
    this.gruppe.rotation.y = this.kreist;
    // Beim Packen und Loslassen gleitet sie hinüber, statt zu springen
    if (this.wurdeGehalten !== !!g0) { this.rest.set(this.zuletzt.x - x, this.zuletzt.y - y, 0); if (sprung || this.rest.length() > 2.6) this.rest.set(0, 0, 0); this.wurdeGehalten = !!g0; }
    this.rest.multiplyScalar(Math.exp(-dt * (neu.lage === Lage.Getroffen ? 24 : 16)));
    x += this.rest.x; y += this.rest.y;
    this.zuletzt.set(x, y, 0);
    const vx = neu.vx * 0.06, vy = neu.vy * 0.06;   // Meter pro Sekunde
    this.da = neu.lage !== Lage.Besiegt;
    this.gruppe.visible = this.da && neu.versteckt === 0;
    if (!this.gruppe.visible) {
      if (this.da) this.mitte.set(x, y + this.aussehen.mitte, 0);     // unter dem Dach: Schild und Kamera laufen mit
      return;
    }
    // Beim Einschlag zittert das Opfer, beim Aufladen die Kämpferin
    const zitter = neu.starre > 0 && neu.lage === Lage.Getroffen ? 0.055 : neu.laedt > 0 ? 0.006 + neu.ladung * 0.0004 : 0;
    this.gruppe.position.set(x + Math.sin(zeit * 190) * zitter, y, this.vor + (g0 ? g0.davor - Math.sin(this.kreist) * Math.sin(g0.winkel) * g0.stelle : 0));
    this.salto += dt;
    this.lande += dt;
    this.stoss += dt;
    this.blase.schritt(dt, neu.lage === Lage.Schild, neu.schild / SCHILD.voll);

    // Drehen geht immer über vorn, damit man ihr Gesicht sieht
    // An der Kante dreht sie sich fast ganz zur Wand
    const amRand = neu.lage === Lage.Haengen || neu.lage === Lage.Hochziehen;
    if (this.fest !== null) this.gier = this.fest;
    else this.gier += (neu.blick * (this.packt && !this.packt.wirft && this.packt.art !== 'klein' && this.packt.hebt > 0.3 ? 0.55 : g0 && g0.winkel !== 0 ? 0.95 : amRand ? 1.42 : neu.lage === Lage.Angriff || neu.lage === Lage.Getroffen || neu.lage === Lage.Rolle || neu.lage >= Lage.Greifen ? (this.exo && neu.lage === Lage.Angriff && (neu.angriff === Schlag.SpezialStand || neu.angriff === Schlag.Super) ? Math.PI / 2 : 1.34) : neu.lage === Lage.Sieg ? 0.5 : 1.12) * (amRand ? 1 : this.aussehen.weg ?? 1) - this.gier) * (1 - Math.exp(-dt * 20));
    this.dreh.rotation.y = this.gier;
    this.dreh.rotation.z = MathUtils.damp(this.dreh.rotation.z, neu.boden < 0 && !g0 && !amRand && neu.lage !== Lage.Getroffen ? MathUtils.clamp(-vx * 0.014, -0.3, 0.3) + this.schwebt * (Math.sin(zeit * 0.9 + x) * 0.13 - MathUtils.clamp(vx * 0.05, -0.4, 0.4)) : 0, this.schwebt > 0.3 ? 4 : 9, dt);

    // Federndes Stauchen und Strecken
    const ziel = amRand ? 1 : neu.lage === Lage.Absprung ? 0.90 : neu.boden < 0 ? 1 + Math.min(0.10, Math.abs(vy) * 0.0055) : 1;
    this.stauchV += ((ziel - this.staucht) * 420 - this.stauchV * 26) * Math.min(dt, 1 / 40);
    this.staucht = MathUtils.clamp(this.staucht + this.stauchV * Math.min(dt, 1 / 40), 0.74, 1.24);
    // Ausholen, zustoßen, nachschwingen: Der ganze Körper geht mit, schwere Schläge weiter
    const hieb = neu.lage === Lage.Angriff ? this.werte.angriffe[neu.angriff] ?? spezialVon(neu, this.werte) : undefined;
    let lehnZiel = 0;
    if (hieb && !hieb.sturz && hieb.schaden > 0 && neu.angriff !== Schlag.SpezialHoch) {
      const wucht = hieb.wucht ? 1 : 0.55, hin = neu.angriff === Schlag.LuftHinten ? -1 : 1;
      if (neu.laedt > 0) lehnZiel = -0.10 - neu.ladung * 0.0014;
      else if (neu.zeit < hieb.anlauf - 2) lehnZiel = -0.15 * wucht * hin;
      else if (neu.zeit <= hieb.anlauf + hieb.aktiv + 2) lehnZiel = 0.24 * wucht * hin;
    }
    const lh = neu.starre > 0 ? 0 : Math.min(dt, 1 / 40);
    this.lehntV += ((lehnZiel - this.lehnt) * 520 - this.lehntV * 25) * lh;
    this.lehnt = MathUtils.clamp(this.lehnt + this.lehntV * lh, -0.4, 0.4);
    this.kipp.rotation.z = 0;
    if (!amRand) {
      this.kipp.rotation.z = -this.lehnt * neu.blick;
      this.gruppe.position.x += this.lehnt * neu.blick * 0.42;
    }
    this.kipp.rotation.z += this.quer;
    // Vor dem großen Schrei bläst sie sich auf
    const luftig = this.aussehen.ruft && neu.lage === Lage.Angriff && neu.ladung > 0 && (neu.laedt > 0 || (neu.angriff === Schlag.SpezialStand && neu.zeit < 9)) ? Math.min(44, neu.ladung) * 0.0042 : 0;
    const quer = 1 / Math.sqrt(this.staucht) + luftig;
    this.dreh.scale.set(quer, this.staucht + luftig * 0.5, quer);

    // Welche Bewegung wie stark?
    const w: Partial<Record<Name, number>> = {};
    const luft = neu.boden < 0;
    let tempo = 22;
    const s = neu.lage === Lage.Angriff ? this.aussehen.schlaege[neu.angriff] ?? this.aussehen.spezial[neu.angriff - Schlag.SpezialStand] : undefined;
    const werte = this.werte.angriffe[neu.angriff] ?? spezialVon(neu, this.werte);
    const AUSGEHOLT = this.aussehen.ausgeholt;
    // Einzelbild im laufenden Angriff, auch zwischen zwei Schritten
    const gleich = alt.lage === neu.lage && alt.angriff === neu.angriff && neu.zeit >= alt.zeit;
    const z = gleich ? MathUtils.lerp(alt.zeit, neu.zeit, u) : neu.zeit;
    const aufMond = reitet(neu);
    if (aufMond) {
      // Balanciert mit trippelnden Schritten, je schneller er rollt, desto mehr
      const v = MathUtils.smoothstep(Math.abs(vx), 1, 5);
      w.zielen = 1 - v;
      w.rennen = v;
      tempo = 16;
    } else if (s && werte) {
      let dauer = werte.anlauf + werte.aktiv + werte.ende, bildNr = z;
      const gebaut = (werte as Spezial).gebaut;
      if (gebaut) {
        // Der lange Teil läuft langsamer ab, Ausholen und Ausklingen behalten ihr Tempo
        dauer += gebaut - werte.aktiv;
        bildNr = z <= werte.anlauf ? z : z < werte.anlauf + werte.aktiv ? werte.anlauf + ((z - werte.anlauf) * gebaut) / werte.aktiv : z + gebaut - werte.aktiv;
      }
      if (werte.wucht) bildNr = neu.laedt > 0 ? Math.min(neu.ladung, AUSGEHOLT) : z < werte.anlauf ? AUSGEHOLT + (z * (werte.anlauf - AUSGEHOLT)) / werte.anlauf : z;
      w[s[0]] = 1;
      tempo = 75;
      this.akt[s[0]].time = Math.min(bildNr / dauer, 0.995) * this.akt[s[0]].getClip().duration;
    } else if (neu.lage === Lage.Getroffen) {
      tempo = 90;
      if (neu.taumelt) {
        w.taumeln = 1;
        if (neu.starre === 0) this.taumel += dt * MathUtils.clamp(Math.hypot(vx, vy) * 0.11, 0.9, 2.6);
        this.akt.taumeln.time = (this.taumel % 1) * this.akt.taumeln.getClip().duration;
      } else {
        w.getroffen = 1;
        this.akt.getroffen.time = Math.min(z / 20, 0.6) * this.akt.getroffen.getClip().duration;
      }
    } else if (neu.lage === Lage.Liegen) {
      w.liegen = 1;
      tempo = 40;
      this.akt.liegen.time = Math.min(z / KAMPF.liegen, 0.995) * this.akt.liegen.getClip().duration;
    } else if (neu.lage === Lage.Schild || neu.lage === Lage.Benommen || neu.lage === Lage.Gehalten) {
      w[neu.lage === Lage.Schild ? 'schild' : neu.lage === Lage.Benommen ? 'benommen' : 'gehalten'] = 1;
      tempo = neu.lage === Lage.Benommen ? 12 : 45;
    } else if ((neu.lage === Lage.Rolle && (neu.boden >= 0 || z < ausweichZeiten(neu).dauer)) || neu.lage === Lage.Ausweichen || neu.lage === Lage.LuftAusweichen) {
      const n = neu.lage === Lage.Rolle ? 'rolle' : neu.lage === Lage.Ausweichen ? 'ausweichen' : 'luftweichen';
      const t = Math.min(z / ausweichZeiten(neu).dauer, 0.995);
      w[n] = 1;
      tempo = 50;
      this.akt[n].time = (neu.lage === Lage.Rolle && neu.weichtAus !== neu.blick ? 0.995 - t : t) * this.akt[n].getClip().duration;
    } else if (neu.lage === Lage.Greifen) {
      w.greifen = 1;
      tempo = 70;
      this.akt.greifen.time = MathUtils.clamp(z / GRIFF.dauer, 0, 0.995) * this.akt.greifen.getClip().duration;
    } else if (neu.lage === Lage.Halten) {
      const s = this.stoss < 0.2;
      w[s ? 'stossen' : 'halten'] = 1;
      tempo = 50;
      if (s) this.akt.stossen.time = (this.stoss / 0.2) * this.akt.stossen.getClip().duration * 0.99;
    } else if (neu.lage === Lage.Werfen) {
      const nr = neu.angriff - Schlag.WurfVorn, n = WUERFE[nr] ?? 'wurfvorn', wurf = this.werte.wuerfe[nr];
      w[n] = 1;
      tempo = 60;
      if (wurf) this.akt[n].time = Math.min(z / (wurf.anlauf + wurf.ende), 0.995) * this.akt[n].getClip().duration;
    } else if (neu.lage === Lage.Sieg) {
      w.sieg = 1;
      tempo = 9;
    } else if (amRand) {
      w[neu.lage === Lage.Haengen ? 'haengen' : 'hochziehen'] = 1;
      tempo = 38;
    } else if (luft) {
      if (this.salto < 0.42) {
        w[this.kreiselt ? 'lneutral' : 'salto'] = 1;
        tempo = 40;
      } else if (neu.fliegt) {
        w.flug = 1;
        tempo = 14;
      } else {
        const auf = MathUtils.smoothstep(vy, 1.5, 9), ab = MathUtils.smoothstep(-vy, 0.5, 8);
        w.steigen = auf;
        w.fallen = ab;
        w.gipfel = Math.max(0, 1 - auf - ab);
        tempo = 16;
      }
    } else if (neu.lage === Lage.Absprung) {
      w.absprung = 1;
      tempo = 60;
    } else if (neu.lage === Lage.Wenden) {
      w.wenden = 1;
      tempo = 34;
    } else {
      const v = Math.abs(vx);
      const laeuft = neu.lage === Lage.Rennen || neu.lage === Lage.Gehen;
      const renn = MathUtils.smoothstep(v, 4.2, 6.2);
      const geh = laeuft ? Math.min(1, v / 0.9) * (1 - renn) : MathUtils.smoothstep(v, 1.5, 4) * (1 - renn);
      w.rennen = renn;
      w.gehen = geh;
      const rest = Math.max(0, 1 - renn - geh);
      const l = this.lande < 0.55 ? this.landeStaerke : 0;
      w.landen = rest * l;
      w.stehen = rest * (1 - l);
      if (this.lande < 0.1) tempo = 45;
    }
    // Eine andere Bewegung gilt sofort ganz, die Gelenke gleiten mit ihrem alten Schwung hinüber (traegheit.ts)
    const jetztLaeuft = gruppeVon(w), neuerSchlag = !!s && !gleich;
    const wechsel = jetztLaeuft !== this.laeuft || neuerSchlag;
    this.laeuft = jetztLaeuft;
    const zaeh = MathUtils.clamp(tempo, 15, 60), schwung = neu.lage === Lage.Getroffen || s ? 0.35 : 0.8;
    let summe = 0;
    for (const n of NAMEN) {
      this.gewicht[n] += ((w[n] ?? 0) - this.gewicht[n]) * (wechsel ? 1 : 1 - Math.exp(-dt * tempo));
      summe += this.gewicht[n];
    }
    const weg = Math.abs(x - this.letztX);
    const L = (n: Name) => this.akt[n].getClip().duration;
    /** Auf dem rollenden Mond läuft sie rückwärts, sonst fiele sie vorn herunter. */
    const herum = aufMond ? -1 : 1;
    const lauf = (n: Name, d: number) => { this.akt[n].time = (this.akt[n].time + d + L(n)) % L(n); };
    lauf('stehen', dt);
    lauf('haengen', dt);
    lauf('sieg', dt);
    lauf('zielen', dt); lauf('flug', dt);
    lauf('schild', dt); lauf('halten', dt); lauf('gehalten', dt); lauf('benommen', dt);
    this.akt.hochziehen.time = Math.min(1, (neu.zeit + a) / KANTE.ziehDauer) * L('hochziehen') * 0.995;
    lauf('steigen', dt); lauf('gipfel', dt); lauf('fallen', dt * 1.4);
    if (weg < 1) {
      // Beide Gangarten teilen sich den Takt, sonst mischen sich beim Schnellerwerden linker und rechter Schritt
      const g = this.gewicht.rennen / Math.max(this.gewicht.rennen + this.gewicht.gehen, 1e-4);
      this.takt = (this.takt + herum * weg / MathUtils.lerp(this.aussehen.geht, this.aussehen.rennt, g) + 1) % 1;
      this.akt.rennen.time = this.takt * L('rennen');
      this.akt.gehen.time = this.takt * L('gehen');
    }
    this.akt.absprung.time = Math.min(1, (neu.zeit + a) / this.werte.absprungDauer) * L('absprung') * 0.98;
    this.akt.salto.time = Math.min(this.salto / 0.44, 0.99) * L('salto');
    if (this.kreiselt && this.salto < 0.42) this.akt.lneutral.time = Math.min(this.salto / 0.44, 0.99) * L('lneutral');
    this.akt.landen.time = Math.min(this.lande / 0.56, 0.99) * L('landen');
    for (const n of NAMEN) this.akt[n].setEffectiveWeight(this.gewicht[n] / summe);
    this.exo?.stelle(neu.starre > 0 ? 0 : dt, zeit, neu, vy);
    // Bogen hinter der Waffe. Schnelle Schwünge werden zwischen den Bildern mehrfach abgetastet, damit sie rund sind.
    const waffe = s?.[1];
    const schwingt = s && waffe && werte && neu.laedt === 0 && z >= werte.anlauf - 3;
    const altern = neu.starre > 0 ? 0 : dt;
    // Kurz vor dem Treffer strafft sich die Kette, danach schwingt sie frei aus
    const spannt = waffe === 'hammer' || (neu.lage === Lage.Angriff && (neu.angriff === Schlag.SpezialStand || neu.angriff === Schlag.Super));
    this.straff = spannt && werte && neu.laedt === 0 && z >= werte.anlauf - 4 && z <= werte.anlauf + werte.aktiv + 1 ? 1 : Math.max(0, this.straff - dt * 9);
    // Tempoänderung im freien Flug, in m/s²: zieht beim Steigen auch an allem Weichen. Beim Fallen lässt der Zug nach, dann bläst der Fahrtwind es hoch
    const takt = SCHRITTE_PRO_SEKUNDE * (SPIELTEMPO / 100);
    const sog = neu.boden < 0 && neu.starre === 0 ? MathUtils.clamp((neu.vy - alt.vy) * 0.001 * takt * takt, -60, 0) : 0;
    const pendle = (d: number) => this.kette?.schritt(d, this.straff, this.bodenBei, gemeinsam.uWind.value + gemeinsam.uBoe.value * 9, sog);     // Eisen bleibt auch im Fallen schwer
    if (schwingt) {
      const { aussen, innen } = this.waffe[waffe];
      const akt = this.akt[s[0]], ziel = akt.time;
      const von = this.schwungZeit >= 0 && this.schwungZeit < ziel ? this.schwungZeit : ziel;
      const teile = ziel - von > 0.001 ? 5 : 1;
      this.bogen.beginne();
      // Auch Lauf, Drehung und Vorbeugen gehen zwischen den Bildern mit, sonst läge der Bogen neben der Waffe
      const jetzt = [this.gruppe.position.x, this.gruppe.position.y, this.dreh.rotation.y, this.kipp.rotation.z] as const, vor = teile > 1 ? this.schwungOrt : jetzt;
      for (let i = 1; i <= teile; i++) {
        const q = i / teile, zwischen = (k: 0 | 1 | 2 | 3) => vor[k] + (jetzt[k] - vor[k]) * q;
        this.gruppe.position.x = zwischen(0); this.gruppe.position.y = zwischen(1); this.dreh.rotation.y = zwischen(2); this.kipp.rotation.z = zwischen(3);
        akt.time = von + ((ziel - von) * i) / teile;
        this.traeg.vorher();
        this.mixer.update(0);
        this.traeg.nachher(dt / teile, wechsel && i === 1, zaeh, schwung);
        this.gruppe.updateMatrixWorld(true);
        pendle(altern / teile);
        this.pa.set(0, aussen[1], 0).applyMatrix4(aussen[0].matrixWorld);
        this.pi.set(0, innen[1], 0).applyMatrix4(innen[0].matrixWorld);
        this.bogen.schritt(altern / teile, this.pa, this.pi, MathUtils.smoothstep(z, werte.anlauf - 3, werte.anlauf) * (1 - MathUtils.smoothstep(z, werte.anlauf + werte.aktiv + 1, werte.anlauf + werte.aktiv + 7)));
      }
      if (this.spurstil && altern > 0 && z >= werte.anlauf && z <= werte.anlauf + werte.aktiv + 2) for (let i = 0; i < 2; i++) { const q = this.qi.lerpVectors(this.pi, this.pa, 0.4 + Math.random() * 0.6); this.teilchen.beigabe(this.spurstil, q.x, q.y, q.z); }
      this.schwungZeit = ziel;
      this.schwungOrt = jetzt;
    } else {
      this.schwungZeit = -1;
      this.bogen.schritt(altern, null, null);
      this.traeg.vorher();
      this.mixer.update(0);
      this.traeg.nachher(dt, wechsel, zaeh, schwung);
      this.gruppe.updateMatrixWorld(true);
      pendle(altern);
    }
    this.griff.beuge(dt, this.packt, neu.blick);
    if (g0) this.griff.zappel(g0, this.aussehen.zappelt, this.dreh.getWorldQuaternion(this.koerper), this.bodenBei);
    // Umgehauen: schlaff auf dem Boden, bis sie sich wieder aufrappelt
    else if (neu.lage === Lage.Liegen) this.griff.sinke(MathUtils.smoothstep(z, 2, 10) * (1 - MathUtils.smoothstep(z, KAMPF.liegen * 0.45, KAMPF.liegen * 0.7)) * 0.8 * (this.aussehen.zappelt.schlaff ?? 1), this.dreh.getWorldQuaternion(this.koerper), this.bodenBei);
    this.exo?.ziele(neu.starre > 0 ? 0 : dt, zeit, neu);
    this.exo?.glimme(neu.starre > 0 ? 0 : dt, zeit, neu);
    // Beim Abklopfen und Schnaufen geht der Körper mit
    this.stauchV -= this.glut.schritt(altern, zeit, neu, !!schwingt, this.spurstil) * 1.5;
    if (this.name === 'adnaya') this.weiches.straeubt = this.glut.hitze.zeigt;
    this.zeigeAusdruck(dt, zeit, neu, vx, vy, hieb ? hieb.anlauf + hieb.aktiv : 0);
    this.griff.fasse(this.packt, neu.blick);
    if (schwingt && altern > 0) {
      // Atmen und Vorbeugen kommen erst nach der Bewegung dazu und nehmen die Waffe mit
      const { aussen, innen } = this.waffe[waffe];
      this.gruppe.updateMatrixWorld(true);
      this.bogen.ruecke(this.qa.set(0, aussen[1], 0).applyMatrix4(aussen[0].matrixWorld).sub(this.pa), this.qi.set(0, innen[1], 0).applyMatrix4(innen[0].matrixWorld).sub(this.pi));
    }
    // Leichte Brise von links, der Fahrtwind kommt von selbst dazu
    this.weiches.schritt(dt, zeit, this.wind.set(gemeinsam.uWind.value * (1.4 + Math.sin(zeit * 0.8)) + gemeinsam.uBoe.value * (8.5 + 2.5 * Math.sin(zeit * 9 + this.mitte.x)), 0, 0), sog * MathUtils.smoothstep(vy, -2, 3), this.bodenBei);

    // Die Laterne wirft immer einen warmen Schein, beim Aufladen einen großen
    if (this.lampe && dt > 0) {
      const p = this.pa.set(0, this.lampe[1], 0).applyMatrix4(this.lampe[0].matrixWorld);
      const g = 1.15 + 0.07 * Math.sin(zeit * 13) + neu.ladung * (neu.laedt > 0 ? 0.03 : 0) + (neu.lage === Lage.Angriff && neu.angriff === Schlag.SpezialStand ? Math.min(z, 18) * 0.07 : 0);
      this.teilchen.neu({ x: p.x, y: p.y, z: p.z + 0.12, form: Form.Weich, g0: g, g1: g, dauer: 0.03, glut: 1 }, this.lampenton.copy(LAMPE).lerp(LAMPE_ROT, this.glut.hitze.zeigt), 0.30 - 0.10 * this.glut.hitze.zeigt);
    }

    const gr = this.aussehen.gross;
    // Schweif im Flug, je schneller, desto dichter
    const v = Math.hypot(vx, vy);
    if (neu.lage === Lage.Getroffen && neu.taumelt && neu.starre === 0 && v > 9) {
      this.spur -= dt;
      if (this.spur <= 0) {
        this.spur = 0.016;
        const ho = y + this.aussehen.mitte;
        this.teilchen.neu({ x: x + (Math.random() - 0.5) * 0.3, y: ho + (Math.random() - 0.5) * 0.3, z: -0.25, vx: vx * 0.05, vy: vy * 0.05, form: Form.Staub, g0: 0.75, g1: 1.25, zug: 1, dauer: 0.42, vd: 2 }, SCHWEIF, 0.5);
        this.teilchen.neu({ x, y: ho + (Math.random() - 0.5) * 0.7, z: -0.2, vx: vx * 0.25, vy: vy * 0.25, form: Form.Funke, g0: 0.16, g1: 0.03, streck: 12, zug: 1, dauer: 0.26, glut: 1 }, this.farbe, 0.9);
      }
    }
    if (neu.laedt > 0) {
      this.spur -= dt;
      if (this.spur <= 0) {
        this.spur = 0.045;
        const w0 = Math.random() * 6.28, r = 1.1;
        this.teilchen.neu({ x: x + Math.cos(w0) * r, y: y + this.aussehen.mitte + Math.sin(w0) * r, z: 0.3, vx: -Math.cos(w0) * 4.4, vy: -Math.sin(w0) * 4.4, form: Form.Funke, g0: 0.06, g1: 0.05, streck: 7, zug: 0.5, dauer: 0.22, glut: 1 }, GOLD, 0.9);
      }
    }

    // Volle Superleiste: Funken steigen in ihrer Farbe auf, zwei Lichter umkreisen sie
    const bereit = neu.super >= SUPER.voll && neu.leben > 0 && neu.lage !== Lage.Erscheinen;
    if (bereit && dt > 0) {
      this.auraZeit -= dt;
      if (this.auraZeit <= 0) {
        this.auraZeit = 0.045;
        const w0 = zeit * 4.4, s = Math.random() * 2 - 1;
        this.teilchen.neu({ x: x + s * 0.55, y: y + 0.05, z: Math.random() * 0.6 - 0.3, vx: -s * 0.4, vy: 2.4 + Math.random() * 2.2, form: Form.Funke, streck: 7, zug: 0.5, g0: 0.09, g1: 0.02, dauer: 0.55, glut: 1 }, this.farbe, 0.85);
        for (const v of [0, Math.PI]) this.teilchen.neu({ x: x + Math.cos(w0 + v) * 0.62, y: y + this.aussehen.mitte + Math.sin(w0 * 0.7 + v) * 0.55 * gr, z: Math.sin(w0 + v) * 0.6, form: Form.Weich, g0: 0.24, g1: 0.05, dauer: 0.32, glut: 1 }, GOLD, 0.8);
      }
    }

    // Sterne kreisen um den Kopf, solange sie benommen ist
    if (neu.lage === Lage.Benommen) {
      this.spur -= dt;
      if (this.spur <= 0) {
        this.spur = 0.02;
        for (let i = 0; i < 3; i++) {
          const w0 = zeit * 5.2 + i * 2.094;
          this.teilchen.neu({ x: x + neu.blick * 0.30 + Math.cos(w0) * 0.46 * (0.4 + 0.6 * gr), y: y + 1.66 * (0.2 + 0.8 * gr) + Math.sin(w0) * 0.12, z: Math.sin(w0) * 0.4 + 0.45, form: Form.Funke, streck: 1, g0: 0.30, g1: 0.05, dauer: 0.26, glut: 1 }, GOLD, 1);
        }
      }
    }
    // Beim Ausweichen wehen helle Striche hinterher
    if ((neu.lage === Lage.Rolle || neu.lage === Lage.LuftAusweichen) && unverwundbar(neu)) {
      this.spur -= dt;
      if (this.spur <= 0) {
        this.spur = 0.024;
        this.teilchen.neu({ x: x + (Math.random() - 0.5) * 0.4, y: y + 0.25 * gr + Math.random() * 1.3 * gr, z: -0.2, vx: vx * 0.35 + 0.001, vy: vy * 0.35, form: Form.Funke, streck: 11, g0: 0.07, g1: 0.02, dauer: 0.22, glut: 0.9 }, this.farbe, 0.7);
      }
    }

    // Staub an den Füßen und Spur beim schnellen Fall
    if (!luft && Math.abs(vx) > 6) {
      this.schrittWeg += weg;
      if (this.schrittWeg > 1.85) {
        this.schrittWeg = 0;
        this.teilchen.staub(x - neu.blick * 0.2, y, 3, 0.5, -neu.blick);
      }
    }
    this.spur -= dt;
    if (neu.schnellfall && this.spur <= 0) {
      this.spur = 0.022;
      this.teilchen.neu({ x: x + (Math.random() - 0.5) * 0.6, y: y + 1.9 * gr + Math.random() * 0.4, z: -0.2, vy: -3, vx: 0.001, form: Form.Funke, streck: 9, g0: 0.10, g1: 0.02, dauer: 0.24, glut: 0.9 }, this.farbe, 0.7);
    }
    this.letztX = x;
    this.mitte.set(x - Math.sin(this.quer) * this.aussehen.mitte, y + Math.cos(this.quer) * this.aussehen.mitte, 0);

    const erscheint = neu.lage === Lage.Erscheinen;
    const zeitE = erscheint ? 1 - Math.min(1, neu.zeit / 32) : 0;
    this.blitz = Math.max(0, this.blitz - dt * 12);
    const schutz = neu.schutz > 0 && neu.lage !== Lage.Haengen ? 0.035 + 0.035 * Math.sin(zeit * 26) : 0;
    const weicht = neu.lage >= Lage.Ausweichen && neu.lage <= Lage.LuftAusweichen && unverwundbar(neu) ? 0.028 : 0;
    const glut = neu.laedt > 0 ? (0.012 + neu.ladung * 0.0009) * (1 + Math.sin(zeit * 50)) : 0;
    this.material.uniforms.uTreffer!.value = Math.max(zeitE * 0.9, this.blitz * (einstellungen.ruhig ? 0.15 : 0.42), schutz, glut, weicht, bereit ? 0.012 + 0.012 * Math.sin(zeit * 7) : 0);

    if (gemeinsam.uKampf.value > 0 && !erscheint && neu.leben > 0) this.farbspur.schritt(altern, this.mitte, MathUtils.smoothstep(Math.max(v, schwingt ? Math.abs(vx) * 2 : 0), 5, 10.5));
    else this.farbspur.leere();

    // Kontaktschatten auf der nächsten Fläche darunter
    let boden = -999, hang = 0;
    for (const p of flaechen.jetzt) {
      if (x * 1000 >= p.links && x * 1000 <= p.rechts && p.oben <= neu.y + 60) { const h = hoeheBei(p, x * 1000) / 1000; if (h > boden) { boden = h; hang = p.profil ? Math.atan((hoeheBei(p, x * 1000 + 150) - hoeheBei(p, x * 1000 - 150)) / 300) : 0; } }
    }
    const hoch = y - boden;
    this.fleck.visible = hoch < 9;
    this.fleck.position.set(0, -hoch + 0.015, 0.02);
    this.fleck.rotation.z = hang;
    const g = (1 + hoch * 0.10) * (0.35 + 0.65 * this.aussehen.gross);
    this.fleck.scale.set(g, 1, g);
    (this.fleck.material as MeshBasicMaterial).opacity = 0.62 / (1 + hoch * 0.42);
  }
}
