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
  /** Teil der Drehscheibe am Leuchtturm. */
  scheibe?: boolean;
}

/** Jede Figur hat eine Heimat-Arena: Tilda den Dachgarten, Onno den Leuchtturm, Adnaya den Traummond. */
export type ArenaName = 'dachgarten' | 'leuchtturm' | 'traummond';

export interface Arena {
  name: ArenaName;
  /** Mit Drehscheibe, Aufzügen und Flut statt Sturm, siehe `leuchtturm.ts`. */
  dreht?: boolean;
  /** Mit Bauklötzen und Schwerelosigkeit statt Sturm, siehe `traummond.ts`. */
  mond?: boolean;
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
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 15500 },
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
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 16500 },
};

/** Adnayas Heimat: drei Mondflächen, dazwischen tiefe Krater. Die Bauklötze (3, 4, 5) hängt `stelle` in jedem Schritt an. */
export const TRAUMMOND: Arena = {
  name: 'traummond',
  mond: true,
  erscheint: 6800,
  plattformen: [
    { links: -4800, rechts: 4800, oben: 0, durchlaessig: false, profil: [[-4800, 0], [-3100, 430], [-1300, 0], [-500, 40], [1900, 640], [3700, 60], [4800, 0]] },
    { links: -12000, rechts: -7000, oben: 500, durchlaessig: false, profil: [[-12000, 0], [-10300, 460], [-8900, 60], [-7900, 190], [-7000, 0]] },
    { links: 7000, rechts: 12000, oben: 500, durchlaessig: false, profil: [[7000, 0], [8300, 330], [9600, 20], [10900, 420], [12000, 0]] },
  ],
  start: { x: -1500, y: 0 },
  abstandStart: 3000,
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 15500 },
};

export const ARENEN: Record<ArenaName, Arena> = { dachgarten: DACHGARTEN, leuchtturm: LEUCHTTURM, traummond: TRAUMMOND };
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
