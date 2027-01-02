import { Matrix4, MathUtils, Quaternion, Vector3, type Bone, type Object3D } from 'three';
import { druck } from './druck';

/**
 * Alles Weiche an einer Figur: Haare, Zöpfe, Tücher, Bänder, Mantelzipfel.
 * Jede Kette aus Knochen hängt mit einem Ende fest und bekommt sonst nur Schwerkraft, Fahrtwind und Trägheit.
 * Dadurch hängt sie im Stehen herunter, weht beim Laufen nach hinten, fliegt beim Drehen nach außen, wird von
 * Explosionen weggeblasen (druck.ts) und steht beim Fallen nach oben, ohne dass man dafür eigene Bewegungen bauen muss.
 *
 * Schweres an einer Kette (Onnos Laterne) rechnet kette.ts.
 *
 * Neue Figur: in Blender Ketten `name1`, `name2` … anlegen und hier in `WEICH` beschreiben.
 */
export interface WeichesTeil {
  kette: readonly string[];
  /** Schwerkraft in m/s². Bei Teilen, die schon hängend modelliert sind, klein. */
  schwer: number;
  /** Wie stark die Luft mitnimmt. Leichter Stoff viel, dicker Zopf wenig. */
  luft: number;
  /** Innere Reibung: bremst das Schwingen gegenüber dem Körper. */
  reibung: number;
  /** Federkraft zurück in die modellierte Form, je Glied. */
  feder: readonly number[];
  /** Größter Knick je Glied, in Grad. */
  knick: number;
  /** Flattern im Wind, 0 bis 1. */
  flattern: number;
  /** Halbe Dicke in Metern, damit nichts in den Körper sinkt. */
  dick: number;
}
/** Kugeln am Körper, an denen Weiches abgleitet. Ort im Modell in Ruhehaltung (x, y hoch, z vorn). */
export interface Koerperkugel { knochen: string; ort: readonly [number, number, number]; r: number; /** Gilt nur mit diesem Rückenteil und nur für Halstuch und Zöpfe, damit sie auf dem Gepäck liegen. */ gepaeck?: string; /** Zählt nur, wenn sie quer liegt oder hängt: Dann fällt Haar neben dem Gesicht herunter statt hindurch. */ liegt?: boolean }
export interface WeicheFigur { teile: readonly WeichesTeil[]; koerper: readonly Koerperkugel[] }

const schal = (s: string, schwer: number): WeichesTeil =>
  ({ kette: [1, 2, 3, 4].map((i) => `schal_${s}${i}`), schwer, luft: 2.7, reibung: 4, feder: [26, 5, 2, 1], knick: 72, flattern: 0.6, dick: 0.03 });
const pony = (s: string): WeichesTeil =>
  ({ kette: [`pony_${s}1`, `pony_${s}2`], schwer: 4, luft: 1.8, reibung: 9, feder: [520, 210], knick: 48, flattern: 0.35, dick: 0 });

/** Mantelschoß: schweres Öltuch. Hängt glatt, bläht sich beim Fallen wie ein Rock. */
const schoss = (s: string): WeichesTeil =>
  ({ kette: [1, 2, 3, 4].map((i) => `mantel_${s}${i}`), schwer: 20, luft: 1.8, reibung: 4.5, feder: [80, 26, 11, 6], knick: 54, flattern: 0.45, dick: 0.03 });
const haarkranz = (s: string): WeichesTeil =>
  ({ kette: [`haar_${s}1`, `haar_${s}2`], schwer: 9, luft: 1.8, reibung: 8, feder: [260, 80], knick: 48, flattern: 0.2, dick: 0 });

/** Ringellocken: federn bei jedem Tapser auf und ab. */
const locken = (s: string): WeichesTeil =>
  ({ kette: [`haar_${s}1`, `haar_${s}2`], schwer: 10, luft: 2.5, reibung: 4.5, feder: [150, 48], knick: 64, flattern: 0.3, dick: 0 });
const hemdsaum = (s: string): WeichesTeil =>
  ({ kette: [`mantel_${s}1`, `mantel_${s}2`], schwer: 10, luft: 2.9, reibung: 5, feder: [120, 34], knick: 56, flattern: 0.4, dick: 0.01 });

/** Sojina: langes glattes Haar, schwerer Rock. */
const lang = (s: string, steif: number): WeichesTeil =>
  ({ kette: [1, 2, 3].map((i) => `haar_${s}${i}`), schwer: 13, luft: 1.7, reibung: 6, feder: [steif, steif * 0.3, steif * 0.12], knick: 55, flattern: 0.18, dick: 0.015 });
const rock = (s: string): WeichesTeil =>
  ({ kette: [1, 2, 3].map((i) => `rock_${s}${i}`), schwer: 15, luft: 2.0, reibung: 5, feder: [120, 40, 16], knick: 44, flattern: 0.28, dick: 0.03 });

export const WEICH = {
  tilda: {
    teile: [
      { kette: ['zopf1', 'zopf2', 'zopf3', 'zopf4', 'zopf5'], schwer: 18, luft: 1.75, reibung: 5, feder: [120, 26, 8, 4, 3], knick: 62, flattern: 0.15, dick: 0.04 },
      pony('l'), pony('r'),
      { kette: ['locke1', 'locke2'], schwer: 6, luft: 2, reibung: 7, feder: [220, 60], knick: 60, flattern: 0.5, dick: 0 },
      schal('a', 17), schal('b', 19),
    ],
    koerper: [
      { knochen: 'kopf', ort: [0, 1.617, 0.005], r: 0.195 },
      { knochen: 'hals', ort: [0, 1.41, -0.01], r: 0.11 },
      { knochen: 'brust', ort: [0, 1.24, 0], r: 0.165 },
      { knochen: 'bauch', ort: [0, 1.07, 0], r: 0.155 },
      { knochen: 'huefte', ort: [0, 0.9, 0], r: 0.17 },
    ],
  },
  onno: {
    teile: [
      { kette: ['bart1', 'bart2', 'bart3'], schwer: 12, luft: 2.3, reibung: 7, feder: [150, 45, 18], knick: 58, flattern: 0.15, dick: 0.05 },
      schoss('vl'), schoss('vr'), schoss('sl'), schoss('sr'), schoss('hl'), schoss('hr'),
      haarkranz('l'), haarkranz('r'), haarkranz('h'),
    ],
    koerper: [
      { knochen: 'kopf', ort: [0, 1.7, 0], r: 0.13, liegt: true },
      { knochen: 'brust', ort: [0, 1.28, 0.02], r: 0.19 },
      { knochen: 'huefte', ort: [0, 0.82, 0], r: 0.17 },
      { knochen: 'oberschenkelL', ort: [0.135, 0.66, 0], r: 0.17 },
      { knochen: 'oberschenkelR', ort: [-0.135, 0.66, 0], r: 0.17 },
      { knochen: 'oberschenkelL', ort: [0.141, 0.54, 0.02], r: 0.17 },
      { knochen: 'oberschenkelR', ort: [-0.141, 0.54, 0.02], r: 0.17 },
      { knochen: 'unterschenkelL', ort: [0.147, 0.46, 0], r: 0.165 },
      { knochen: 'unterschenkelR', ort: [-0.147, 0.46, 0], r: 0.165 },
    ],
  },
  adnaya: {
    teile: [...['vl', 'sl', 'hl', 'vr', 'sr', 'hr'].map(locken), ...['v', 'l', 'h', 'r'].map(hemdsaum)],
    koerper: [
      { knochen: 'huefte', ort: [0, 0.32, 0.005], r: 0.10 },
      { knochen: 'kopf', ort: [0, 0.74, 0], r: 0.16, liegt: true },
      { knochen: 'oberschenkelL', ort: [0.055, 0.25, 0], r: 0.075 },
      { knochen: 'oberschenkelR', ort: [-0.055, 0.25, 0], r: 0.075 },
    ],
  },
  sojina: {
    teile: [
      ...['vl', 'vr', 'sl', 'sr', 'hl', 'hr'].map(rock), lang('vl', 90), lang('vr', 90), lang('hl', 70), lang('hr', 70), lang('m', 70),
      { kette: ['flecht1', 'flecht2', 'flecht3', 'flecht4'], schwer: 18, luft: 1.2, reibung: 5, feder: [70, 22, 9, 5], knick: 60, flattern: 0.08, dick: 0.03 },
      { kette: ['ohr1', 'ohr2'], schwer: 20, luft: 0.8, reibung: 3, feder: [10, 6], knick: 60, flattern: 0, dick: 0 },
    ],
    koerper: [
      { knochen: 'brust', ort: [0, 1.36, -0.01], r: 0.150 },
      { knochen: 'kopf', ort: [0, 1.66, 0], r: 0.12, liegt: true },
      { knochen: 'bauch', ort: [0, 1.18, -0.01], r: 0.115 },
      { knochen: 'huefte', ort: [0, 0.98, -0.01], r: 0.150 },
      { knochen: 'oberschenkelL', ort: [0.095, 0.78, 0.01], r: 0.135 },
      { knochen: 'oberschenkelR', ort: [-0.095, 0.78, 0.01], r: 0.135 },
      { knochen: 'unterschenkelL', ort: [0.1, 0.52, 0.02], r: 0.125 },
      { knochen: 'unterschenkelR', ort: [-0.1, 0.52, 0.02], r: 0.125 },
      { knochen: 'unterschenkelL', ort: [0.104, 0.32, 0], r: 0.10 },
      { knochen: 'unterschenkelR', ort: [-0.104, 0.32, 0], r: 0.10 },
    ],
  },
  /** Alles aus Metall. Weiches bringen nur seine Skins mit, die Kugeln halten es vom Panzer ab. */
  kai: { teile: [], koerper: [
    { knochen: 'huefte', ort: [0, 1.13, 0], r: 0.13 }, { knochen: 'brust', ort: [0, 1.62, -0.12], r: 0.2 }, { knochen: 'brust', ort: [0, 1.82, -0.06], r: 0.12 }, { knochen: 'kopf', ort: [0, 2.01, -0.01], r: 0.135 },
    { knochen: 'oberschenkelL', ort: [0.165, 0.98, 0], r: 0.115 }, { knochen: 'oberschenkelR', ort: [-0.165, 0.98, 0], r: 0.115 },
    { knochen: 'oberschenkelL', ort: [0.17, 0.84, 0], r: 0.115 }, { knochen: 'oberschenkelR', ort: [-0.17, 0.84, 0], r: 0.115 },
  ] },
} satisfies Record<string, WeicheFigur>;

/** Knochen, die nur Sojinas Skins haben (blender/sojina_skins.py): Mantel, Flügel des Helmvogels und was am Gürtel hängt. */
const SOJINAS_SKINS: readonly WeichesTeil[] = [
  ...['l', 'm', 'r'].map((s): WeichesTeil => ({ kette: [1, 2, 3].map((i) => `mantel_${s}${i}`), schwer: 10, luft: 2.2, reibung: 5, feder: [170, 70, 30], knick: 46, flattern: 0.3, dick: 0.05 })),
  ...['l', 'r'].map((s): WeichesTeil => ({ kette: [`vogel_${s}1`, `vogel_${s}2`], schwer: 3, luft: 1.2, reibung: 3.5, feder: [170, 120], knick: 38, flattern: 0.1, dick: 0 })),
  { kette: ['haenge1', 'haenge2'], schwer: 22, luft: 0.7, reibung: 4, feder: [30, 14], knick: 50, flattern: 0, dick: 0.06 },
];
/** Nur Tildas Skins (blender/tilda_skins.py): zwei kurze Zöpfe, Seitenzopf, hoher Pferdeschwanz, Umhang, Ohrringe und was am Gürtel hängt. */
const TILDAS_SKINS: readonly WeichesTeil[] = [
  ...['L', 'R'].map((s): WeichesTeil => ({ kette: [1, 2, 3, 4].map((i) => `flechte${i}${s}`), schwer: 12, luft: 1.4, reibung: 5.5, feder: [170, 70, 26, 12], knick: 50, flattern: 0.1, dick: 0.03 })),
  { kette: [1, 2, 3, 4, 5].map((i) => `seite${i}`), schwer: 13, luft: 1.2, reibung: 5.5, feder: [200, 80, 30, 14, 9], knick: 48, flattern: 0.08, dick: 0.045 },
  { kette: [1, 2, 3, 4, 5].map((i) => `hoch${i}`), schwer: 9, luft: 1.9, reibung: 5, feder: [240, 70, 24, 10, 6], knick: 55, flattern: 0.25, dick: 0.05 },
  ...['l', 'm', 'r'].map((s): WeichesTeil => ({ kette: [1, 2, 3].map((i) => `umhang_${s}${i}`), schwer: 10, luft: 2.3, reibung: 5, feder: [150, 60, 26], knick: 50, flattern: 0.35, dick: 0.05 })),
  ...['L', 'R'].map((s): WeichesTeil => ({ kette: [`ohr1${s}`, `ohr2${s}`], schwer: 20, luft: 0.6, reibung: 3, feder: [10, 40], knick: 55, flattern: 0, dick: 0 })),
  { kette: ['haenge1', 'haenge2'], schwer: 20, luft: 0.8, reibung: 4, feder: [30, 14], knick: 55, flattern: 0, dick: 0.02 },
];
const ONNOS_SKINS: readonly WeichesTeil[] = [
  ...['l', 'm', 'r'].map((s): WeichesTeil => ({ kette: [1, 2, 3].map((i) => `umhang_${s}${i}`), schwer: 11, luft: 2.1, reibung: 5, feder: [160, 65, 28], knick: 50, flattern: 0.3, dick: 0.05 })),
  { kette: ['ohr1', 'ohr2'], schwer: 20, luft: 0.6, reibung: 3, feder: [10, 40], knick: 55, flattern: 0, dick: 0 },
  { kette: ['haenge1', 'haenge2'], schwer: 20, luft: 0.6, reibung: 4, feder: [30, 14], knick: 55, flattern: 0, dick: 0.03 },
  { kette: ['anhang1', 'anhang2'], schwer: 20, luft: 0.6, reibung: 4, feder: [26, 14], knick: 55, flattern: 0, dick: 0.03 },
];
/** Nur Adnayas Skins (blender/adnaya_skins.py): Schmusedecke, Teddy an der Hand, Schnuller am Hemd, Hasenohren. */
const ADNAYAS_SKINS: readonly WeichesTeil[] = [
  ...['l', 'm', 'r'].map((s): WeichesTeil => ({ kette: [1, 2, 3].map((i) => `umhang_${s}${i}`), schwer: 9, luft: 2.4, reibung: 5, feder: [170, 70, 30], knick: 50, flattern: 0.35, dick: 0.02 })),
  { kette: ['teddy1', 'teddy2'], schwer: 18, luft: 0.9, reibung: 3.5, feder: [18, 60], knick: 65, flattern: 0, dick: 0.04 },
  { kette: ['schnuller1', 'schnuller2'], schwer: 20, luft: 0.7, reibung: 4, feder: [30, 14], knick: 55, flattern: 0, dick: 0.02 },
  ...['l', 'r'].map((s): WeichesTeil => ({ kette: [`hase_${s}1`, `hase_${s}2`], schwer: 5, luft: 1.6, reibung: 4, feder: [210, 90], knick: 45, flattern: 0.15, dick: 0 })),
];
/** Nur Beepbobs Skins (blender/papakai_skins.py): Kabelzopf, Glasfasern, Lamellenschurz und die Drohne, die ihm federnd nachschwebt. */
const KAIS_SKINS: readonly WeichesTeil[] = [
  { kette: [1, 2, 3, 4].map((i) => `kabel${i}`), schwer: 18, luft: 0.9, reibung: 5, feder: [150, 55, 22, 12], knick: 52, flattern: 0.04, dick: 0.045 },
  { kette: [1, 2, 3].map((i) => `faser${i}`), schwer: 8, luft: 1.6, reibung: 4.5, feder: [190, 80, 32], knick: 55, flattern: 0.15, dick: 0.05 },
  ...['vl', 'vr', 'sl', 'sr', 'hl', 'hr'].map((s): WeichesTeil => ({ kette: [1, 2, 3].map((i) => `schurz_${s}${i}`), schwer: 20, luft: 0.7, reibung: 6, feder: [70, 30, 16], knick: 42, flattern: 0, dick: 0.012 })),
  { kette: ['drohne1', 'drohne2'], schwer: 0, luft: 0.7, reibung: 2.2, feder: [70, 60], knick: 34, flattern: 0.12, dick: 0 },
];
/** Rucksack, Leiter, Umhang und Köcher: Buchstabe, Höhe, Abstand nach hinten, Radius. Dazu `w`, die breiten Waffen Ziegel und Kupferblech. */
const TILDAS_GEPAECK: readonly Koerperkugel[] = [{ knochen: 'hammer', ort: [-0.09, 1.28, -0.07], r: 0.135, gepaeck: 'w' }, ...([['J', 1.24, -0.18, 0.16], ['J', 1.06, -0.18, 0.17], ['K', 1.26, -0.09, 0.17], ['K', 1.03, -0.09, 0.17], ['L', 1.24, -0.06, 0.185], ['L', 1.0, -0.1, 0.2], ['M', 1.22, -0.12, 0.17], ['M', 1.03, -0.12, 0.17]] as const)
  .map(([gepaeck, hoch, hinten, r]) => ({ knochen: 'brust', ort: [0, hoch, hinten] as const, r, gepaeck }))];
/** Alles Weiche, das dieses Modell wirklich hat. Skins bringen eigene Ketten mit. */
export function weichFuer(art: keyof typeof WEICH, da: (knochen: string) => boolean): WeicheFigur {
  const w: WeicheFigur = WEICH[art];
  const skins = art === 'sojina' ? SOJINAS_SKINS : art === 'tilda' ? TILDAS_SKINS : art === 'onno' ? ONNOS_SKINS : art === 'adnaya' ? ADNAYAS_SKINS : art === 'kai' ? KAIS_SKINS : [];
  return skins.length ? { koerper: art === 'tilda' ? [...w.koerper, ...TILDAS_GEPAECK] : w.koerper, teile: [...w.teile, ...skins.filter((t) => t.kette.every(da))] } : w;
}

interface Glied { knochen: Bone; ruhe: Quaternion; laenge: number; p: Vector3; v: Vector3; q: Quaternion }
interface Kette { teil: WeichesTeil; eltern: Object3D; glieder: Glied[]; ort: Vector3; ortAlt: Vector3; dreh: Quaternion; drehAlt: Quaternion; mitte: Vector3; wirbel: Vector3; mass: number; ph: number; /** Oben in Ruhehaltung, vom Elternknochen aus. */ oben: Vector3; /** So weit liegt oder hängt der Körper quer, 0 bis 1. */ kippt: number; haengt: boolean }
interface Kugel { liegt: boolean; gepaeck: string | undefined; knochen: Bone; lokal: Vector3; r: number; ort: Vector3; alt: Vector3 }

const TAKT = 1 / 120;
const HOCH = new Vector3(0, 1, 0);
/** Zuschlag auf die Fliehkraft, weil die Reibung einen Teil schluckt. Klein halten: Bei langsamem Drehen soll alles hängen. */
const FLIEH = 0.22;
/** Liegt der Körper quer oder kopfüber, zieht die Erde stärker als die Form: Schwerkraft, Rest der Federkraft, größter Knick. */
const LIEGT = { schwer: 34, feder: 0.1, knick: 1.5, ansatz: 2.5 };
/** Was von selbst steht oder fliegt, hängt nie herunter. */
const STEHT = /^(drohne|vogel_)/;
export type Boden = (x: number) => number;

export class Weiches {
  private readonly ketten: Kette[] = [];
  private readonly kugeln: Kugel[] = [];
  private neu = true;
  /** Unter einer Mütze liegt das Haar oben an, nur die Spitzen schwingen. Sonst stechen Locken durch den Stoff. */
  haube = false;
  /** Adnaya hat laut geschrien: So weit stehen die Haare vom Kopf ab, 0 bis 1. */
  straeubt = 0;
  /** Buchstabe des Rückenteils, dazu `w` bei einer breiten Waffe, leer ohne Gepäck. */
  gepaeck = '';
  /** Knoten, der die ganze Figur trägt, und sein Weg seit dem letzten Bild. */
  private readonly traeger: Object3D;
  private readonly stelle = new Vector3();
  private readonly fahrt = new Vector3();
  private readonly t = { a: new Vector3(), b: new Vector3(), c: new Vector3(), s: new Vector3(), m: new Matrix4(), w: new Vector3(), m2: new Vector3(), f: new Vector3(), q: new Quaternion(), r: new Quaternion(), d: new Quaternion() };

  /** `knochen` in Ruhehaltung übergeben, also bevor eine Bewegung läuft. */
  constructor(knochen: ReadonlyMap<string, Bone>, figur: WeicheFigur) {
    const k = (n: string) => {
      const b = knochen.get(n);
      if (!b) throw new Error(`Knochen fehlt: ${n}`);
      return b;
    };
    figur.teile.forEach((teil, nr) => {
      const kn = teil.kette.map(k);
      const glieder = kn.map((b, i): Glied => ({
        knochen: b, ruhe: b.quaternion.clone(), laenge: (kn[i + 1] ?? b).position.length(), p: new Vector3(), v: new Vector3(), q: new Quaternion(),
      }));
      this.ketten.push({ teil, eltern: kn[0]!.parent!, glieder, ort: new Vector3(), ortAlt: new Vector3(), dreh: new Quaternion(), drehAlt: new Quaternion(), mitte: new Vector3(), wirbel: new Vector3(), mass: 1, ph: nr * 1.7, oben: new Vector3(), kippt: 0, haengt: !STEHT.test(teil.kette[0]!) });
    });
    // Modellraum: alles oberhalb des Skeletts zählt nicht mit
    let wurzel: Object3D = k(figur.koerper[0]!.knochen);
    while ((wurzel.parent as Bone | null)?.isBone) wurzel = wurzel.parent!;
    const oben = wurzel.parent!;
    oben.updateWorldMatrix(true, true);
    this.traeger = oben;
    for (const k of this.ketten) k.oben.copy(HOCH).transformDirection(oben.matrixWorld).applyQuaternion(k.eltern.getWorldQuaternion(new Quaternion()).invert());
    const zurueck = new Matrix4().copy(oben.matrixWorld);
    for (const { knochen: n, ort, r, gepaeck, liegt = false } of figur.koerper) {
      const b = k(n);
      const lokal = new Vector3(...ort).applyMatrix4(zurueck).applyMatrix4(new Matrix4().copy(b.matrixWorld).invert());
      this.kugeln.push({ liegt, gepaeck, knochen: b, lokal, r, ort: new Vector3(), alt: new Vector3() });
    }
  }

  /** Nach einem Ortswechsel neu anfangen, statt quer durchs Bild zu peitschen. */
  loslassen(): void { this.neu = true; }

  /** Nach der Bewegung des Körpers aufrufen, wenn alle Weltmatrizen stimmen. `wind` in m/s.
   * `sog` (0 oder negativ, m/s²): So stark bremst die Schwerkraft des Spiels die Figur in der Luft. Sie ist viel stärker
   * als die echte und muss auch am Stoff ziehen, sonst flöge beim Hochspringen alles nach oben.
   * `boden`: Höhe der Fläche an einer Stelle. Darauf bleibt liegen, was an einem liegenden Körper herabhängt. */
  schritt(dt: number, zeit: number, wind: Vector3, sog = 0, boden?: Boden): void {
    const { a, b, c, s, q, r, d, w: luftzug, f: flieh } = this.t;
    for (const g of this.kugeln) {
      g.alt.copy(g.ort);
      g.ort.copy(g.lokal).applyMatrix4(g.knochen.matrixWorld);
    }
    for (const k of this.ketten) {
      k.ortAlt.copy(k.ort);
      k.drehAlt.copy(k.dreh);
      k.eltern.matrixWorld.decompose(a, k.dreh, s);
      k.mass = s.y;
      k.mitte.copy(a);
      k.ort.copy(k.glieder[0]!.knochen.position).applyMatrix4(k.eltern.matrixWorld);
      if (k.ort.distanceToSquared(k.ortAlt) > 9) this.neu = true;
    }
    const neu = this.neu;
    this.neu = false;
    a.setFromMatrixPosition(this.traeger.matrixWorld);
    this.fahrt.copy(a).sub(this.stelle);
    this.stelle.copy(a);
    if (neu) this.fahrt.set(0, 0, 0);
    if (neu) for (const g of this.kugeln) g.alt.copy(g.ort);
    // Nach einem Neustart kurz vorausrechnen, damit alles schon hängt
    const zeitraum = neu ? 0.6 : Math.min(dt, 1 / 15);
    const n = Math.max(1, Math.ceil(zeitraum / TAKT - 0.01)), h = zeitraum / n;
    for (const k of this.ketten) {
      const { teil, glieder, mass } = k;
      if (neu) {
        k.ortAlt.copy(k.ort);
        k.drehAlt.copy(k.dreh);
      }
      // Aufrecht bleibt alles beim Alten. Quer oder kopfüber gibt die Form nach und die Schwerkraft gewinnt, bei schnellen Saltos kaum
      const quer = k.haengt ? MathUtils.smoothstep(Math.acos(MathUtils.clamp(b.copy(k.oben).applyQuaternion(k.dreh).y, -1, 1)), 0.7, 1.35) : 0;
      k.kippt = neu ? quer : MathUtils.damp(k.kippt, quer, quer > k.kippt ? 14 : 30, zeitraum);
      const kippt = k.kippt < 0.01 ? 0 : k.kippt, schwer = MathUtils.lerp(teil.schwer, Math.max(teil.schwer, LIEGT.schwer), kippt), weich = 1 - (1 - LIEGT.feder) * kippt;
      const reib = teil.reibung, takt = h > 0 ? 1 / (h * n) : 0;
      const kx = (k.ort.x - k.ortAlt.x) * takt, ky = (k.ort.y - k.ortAlt.y) * takt, kz = (k.ort.z - k.ortAlt.z) * takt;
      const eng = MathUtils.degToRad(teil.knick), knick = MathUtils.lerp(eng, Math.max(eng, LIEGT.knick), kippt), fest = this.haube && teil.kette[0]!.startsWith('haar_') ? 0.06 : 1, spitze = fest < 1 && teil.kette[0]!.startsWith('haar_v') ? 0.15 : 1;
      // Wippen und Drehen des Körpers macht alles Weiche größtenteils mit, sonst schleudert jeder Schritt es hoch.
      // Nur die Fortbewegung der ganzen Figur (Laufen, Springen, Fallen) wirkt voll.
      const mit = this.t.m2.set(kx, ky, kz).addScaledVector(this.fahrt, -takt).multiplyScalar(0.65 * h);
      // Drehung des Körpers in rad/s, kurz geglättet
      d.copy(k.drehAlt).invert().premultiply(k.dreh);
      if (d.w < 0) d.set(-d.x, -d.y, -d.z, -d.w);
      c.set(d.x, d.y, d.z).multiplyScalar(2 * takt).clampLength(0, 15);
      if (neu) k.wirbel.set(0, 0, 0); else k.wirbel.lerp(c, 1 - Math.exp(-zeitraum * 22));
      const aufGepaeck = this.gepaeck !== '' && /^(schal|zopf|hoch)/.test(teil.kette[0]!);
      const absteht = teil.kette[0]!.startsWith('haar_') && !this.haube ? this.straeubt : 0;
      luftzug.copy(wind);
      druck.wehe(k.ort, luftzug);
      for (let j = 1; j <= (h > 0 ? n : 0); j++) {
        const u = j / n;
        a.lerpVectors(k.ortAlt, k.ort, u);         // Anfang des Glieds
        q.slerpQuaternions(k.drehAlt, k.dreh, u);  // Drehung des Elternknochens
        for (let i = 0; i < glieder.length; i++) {
          const g = glieder[i]!, l = g.laenge * mass;
          q.multiply(g.ruhe);
          const form = b.copy(HOCH).applyQuaternion(q);
          if (neu && j === 1) {
            g.p.copy(a).addScaledVector(form, l);
            g.v.set(0, 0, 0);
          }
          // Kräfte: Schwerkraft, Luft gegen die eigene Geschwindigkeit, Feder zur Form
          const f = teil.flattern, w = zeit - (n - j) * h;
          const stoss = Math.sin(w * 7.3 + k.ph - i * 1.2) + 0.6 * Math.sin(w * 11.9 + k.ph * 2 - i * 1.9);
          const fahrt = Math.min(1, 0.12 + g.v.length() * 0.10) * f * 9;
          const luft = teil.luft * (1 + i * 0.12), feder = (teil.feder[i] ?? 0) * weich;
          c.copy(a).addScaledVector(form, l).sub(g.p).multiplyScalar(feder);
          // Fliehkraft: von der Drehachse weg nach außen
          flieh.copy(g.p).sub(k.mitte);
          c.addScaledVector(flieh, FLIEH * k.wirbel.lengthSq()).addScaledVector(k.wirbel, -FLIEH * k.wirbel.dot(flieh));
          if (absteht > 0) c.addScaledVector(flieh, absteht * 24 / Math.max(flieh.length(), 0.01)).y += absteht * teil.schwer;
          c.x += (luftzug.x - g.v.x) * luft + (kx - g.v.x) * reib + stoss * fahrt * 0.35;
          c.y += (luftzug.y - g.v.y) * luft + (ky - g.v.y) * reib - schwer + sog + stoss * fahrt * 0.6;
          c.z += (luftzug.z - g.v.z) * luft + (kz - g.v.z) * reib + Math.cos(w * 5.7 + k.ph - i) * fahrt * 0.6;
          g.p.add(mit);
          s.copy(g.p);
          g.v.addScaledVector(c, h);
          g.p.addScaledVector(g.v, h);
          // Länge halten, nicht in den Körper, nicht zu stark knicken
          if (teil.dick > 0 || kippt > 0) {
            for (const o of this.kugeln) {
              if (o.gepaeck && !(aufGepaeck && this.gepaeck.includes(o.gepaeck))) continue;
              c.lerpVectors(o.alt, o.ort, u);
              const weg = c.distanceTo(g.p), soll = (o.r * (o.liegt || !teil.dick ? kippt : 1) + teil.dick) * mass;
              if (weg < soll && weg > 1e-5) g.p.sub(c).multiplyScalar(soll / weg).add(c);
            }
          }
          if (boden && kippt > 0) {
            const tief = boden(g.p.x) + 0.015 + teil.dick * mass * 0.5 - g.p.y;
            if (tief > 0 && tief < 0.3) g.p.y += tief;
          }
          c.copy(g.p).sub(a);
          if (c.lengthSq() < 1e-10) c.copy(form);
          c.normalize();
          const winkel = form.angleTo(c);
          d.setFromUnitVectors(form, c);
          const grenze = i ? knick * spitze : MathUtils.lerp(knick, LIEGT.ansatz, kippt) * fest;
          if (winkel > grenze) {
            r.identity().slerp(d, grenze / winkel);
            d.copy(r);
            c.copy(form).applyQuaternion(d);
          }
          g.p.copy(a).addScaledVector(c, l);
          g.v.copy(g.p).sub(s).divideScalar(h);
          if (g.v.lengthSq() > 1600) g.v.setLength(40);
          q.premultiply(d);
          g.q.copy(q);
          a.copy(g.p);
        }
      }
      // In Knochendrehungen umrechnen
      q.copy(k.dreh);
      for (const g of glieder) {
        g.knochen.quaternion.copy(q.invert()).multiply(g.q);
        g.knochen.updateMatrix();
        g.knochen.updateWorldMatrix(false, false);
        q.copy(g.q);
      }
    }
  }
}
