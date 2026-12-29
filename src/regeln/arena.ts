/** An den Ecken jeder Plattform, auf der man stehen kann, kann man sich auch festhalten. */
export interface Plattform {
  links: number;
  rechts: number;
  oben: number;
  /** Durchlässige Plattformen halten nur von oben. */
  durchlaessig: boolean;
  /** Gerade nicht da: Wer darauf stand, fällt. */
  weg?: boolean;
  /** An welchen Ecken man sich halten kann, links und rechts. Ohne Angabe an beiden. */
  griff?: readonly [boolean, boolean];
  /** So weit fährt sie in diesem Schritt und nimmt jeden mit, der darauf steht. */
  fahrt?: { x: number; y: number };
  /** Weg der linken und rechten Ecke in diesem Schritt, falls er anders ist als `fahrt`. */
  ecken?: readonly [number, number];
  /** Hügel und Senken: Stützpunkte als Ort und Höhe über `oben`, dazwischen weich verbunden. An beiden Ecken muss die Höhe 0 sein, sie wird nie negativ. */
  profil?: readonly (readonly [x: number, hoch: number])[];
  /** Gehört zu den bewegten oberen Etagen, siehe `etage.ts`. */
  hoch?: boolean;
  /** Burgruine: Geistermauer, nur nachts da. */
  geist?: boolean;
  /** Teil der Drehscheibe am Leuchtturm. */
  scheibe?: boolean;
}

/** Jede Figur hat eine Heimat-Arena: Tilda den Dachgarten, Onno den Leuchtturm, Adnaya den Traummond, Beepbob das Trägerschiff, Sojina die Burgruine. */
export type ArenaName = 'dachgarten' | 'leuchtturm' | 'traummond' | 'traeger' | 'burgruine';

export interface Arena {
  name: ArenaName;
  /** Mit Drehscheibe, Aufzügen und Flut statt Sturm, siehe `leuchtturm.ts`. */
  dreht?: boolean;
  /** Mit Bauklötzen und Schwerelosigkeit statt Sturm, siehe `traummond.ts`. */
  mond?: boolean;
  /** Mit Aufzügen, Raumschiffen, Sonnenaufgang und Schräglage statt Sturm, siehe `traeger.ts`. */
  schiff?: boolean;
  /** Mit Tag und Nacht, Geistermauern und Spuk statt Sturm, siehe `burg.ts`. */
  burg?: boolean;
  /** Ohne die bewegten oberen Etagen, für Tests. */
  flach?: boolean;
  /** Höhe, in der man nach einem Rauswurf wieder erscheint. */
  erscheint: number;
  plattformen: readonly Plattform[];
  start: { x: number; y: number };
  /** So weit links und rechts der Mitte beginnen zwei Kämpfer. */
  abstandStart: number;
  grenze: { links: number; rechts: number; unten: number; oben: number };
}

export const DACHGARTEN: Arena = {
  name: 'dachgarten',
  erscheint: 5600,
  plattformen: [
    { links: -9000, rechts: 9000, oben: 0, durchlaessig: false },
    { links: -6900, rechts: -2700, oben: 3100, durchlaessig: true },
    { links: 2700, rechts: 6900, oben: 3100, durchlaessig: true },
  ],
  start: { x: -1500, y: 0 },
  abstandStart: 3600,
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 17000 },
};

/** Onnos Heimat: drei Klippen im wilden Meer. Aufzüge (3, 4) und die beiden Viertel der Drehscheibe (5, 6) hängt `stelle` in jedem Schritt an. */
export const LEUCHTTURM: Arena = {
  name: 'leuchtturm',
  dreht: true,
  erscheint: 8400,
  plattformen: [
    { links: -4600, rechts: 4600, oben: 0, durchlaessig: false },
    { links: -11800, rechts: -6800, oben: 900, durchlaessig: false },
    { links: 6800, rechts: 11800, oben: 900, durchlaessig: false },
  ],
  start: { x: -1500, y: 0 },
  abstandStart: 3000,
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 17500 },
};

/** Adnayas Heimat: vier Mondflächen, dazwischen drei Krater ohne Boden, einer genau in der Mitte. Die Bauklötze (4, 5, 6) hängt `stelle` in jedem Schritt an. */
export const TRAUMMOND: Arena = {
  name: 'traummond',
  mond: true,
  erscheint: 6800,
  plattformen: [
    { links: -5400, rechts: -1400, oben: 0, durchlaessig: false, profil: [[-5400, 0], [-4200, 380], [-3100, 20], [-2300, 420], [-1400, 0]] },
    { links: 1400, rechts: 5400, oben: 0, durchlaessig: false, profil: [[1400, 0], [2300, 300], [3200, 60], [4400, 620], [5400, 0]] },
    { links: -12200, rechts: -8000, oben: 500, durchlaessig: false, profil: [[-12200, 0], [-10600, 460], [-9400, 60], [-8700, 240], [-8000, 0]] },
    { links: 8000, rechts: 12200, oben: 500, durchlaessig: false, profil: [[8000, 0], [9100, 340], [10200, 20], [11300, 420], [12200, 0]] },
  ],
  start: { x: -3400, y: 0 },
  abstandStart: 3400,
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 17000 },
};
/** Traummond: Hier beginnen und erscheinen mehr als zwei, nie über einem Krater. Die ersten so vielen, von links nach rechts. */
const MONDPLAETZE = [-4700, -2100, 2100, 4700, -9000, 9000, -11000, 11000] as const;
export function mondplatz(wer: number, anzahl: number): number {
  return MONDPLAETZE.slice(0, anzahl).sort((a, b) => a - b)[wer] ?? -3400;
}

/** Beepbobs Heimat: Flugdeck eines Trägerschiffs im Erdorbit. Zwischen den drei Deckteilen fahren Aufzüge in offenen Schächten, darüber Hangardächer und die Brücke. */
export const TRAEGER: Arena = {
  name: 'traeger',
  schiff: true,
  erscheint: 7600,
  plattformen: [
    { links: -3600, rechts: 3600, oben: 0, durchlaessig: false },
    { links: -11600, rechts: -6200, oben: 0, durchlaessig: false },
    { links: 6200, rechts: 11600, oben: 0, durchlaessig: false },
    { links: -3500, rechts: -1300, oben: 2700, durchlaessig: true },
    { links: 1300, rechts: 3500, oben: 2700, durchlaessig: true },
    { links: -1300, rechts: 1300, oben: 4900, durchlaessig: true },
  ],
  start: { x: -1500, y: 0 },
  abstandStart: 2800,
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 17000 },
};

/** Sojinas Heimat: zwei Hälften eines Burghofs, dazwischen die große Schlucht. Rechts unten der Rosengarten, darüber Turmrest und Torbogen. Die Geistermauern der Nacht hängt `stelleBurg` an. */
export const BURGRUINE: Arena = {
  name: 'burgruine',
  burg: true,
  erscheint: 7400,
  plattformen: [
    { links: -7600, rechts: -1700, oben: 0, durchlaessig: false },
    { links: 1700, rechts: 7600, oben: 0, durchlaessig: false },
    { links: 8500, rechts: 11700, oben: -1300, durchlaessig: true },
    { links: -7000, rechts: -4300, oben: 2900, durchlaessig: true },
    { links: 4300, rechts: 7000, oben: 2900, durchlaessig: true },
  ],
  start: { x: -3600, y: 0 },
  abstandStart: 3600,
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 17000 },
};
/** Burgruine: Hier beginnen und erscheinen mehr als zwei, nie über der Schlucht. */
const HOFPLAETZE = [-4900, 4900, -2600, 2600, -6800, 6800, -3700, 3700] as const;
export function hofplatz(wer: number, anzahl: number): number {
  return HOFPLAETZE.slice(0, anzahl).sort((a, b) => a - b)[wer] ?? -3600;
}

/** Arenen aus mehreren Flächen mit Abgründen dazwischen. */
export const zerteilt = (a: Arena): boolean => !!(a.dreht || a.mond || a.schiff || a.burg);

export const ARENEN: Record<ArenaName, Arena> = { dachgarten: DACHGARTEN, leuchtturm: LEUCHTTURM, traummond: TRAUMMOND, traeger: TRAEGER, burgruine: BURGRUINE };
export const ARENA_WAHL = Object.keys(ARENEN) as ArenaName[];

/** Höhe der Fläche an dieser Stelle. */
export function hoeheBei(p: Plattform, x: number): number {
  if (!p.profil) return p.oben;
  for (let i = 1; i < p.profil.length; i++) {
    const [b, hb] = p.profil[i]!, [a, ha] = p.profil[i - 1]!;
    if (x > b) continue;
    const t = Math.max(0, (((x - a) * 1000) / (b - a)) | 0);
    return p.oben + ha + (((hb - ha) * Math.floor((t * t * (3000 - 2 * t)) / 1000000)) / 1000 | 0);
  }
  return p.oben;
}
