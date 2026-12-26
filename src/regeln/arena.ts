export interface Plattform {
  links: number;
  rechts: number;
  oben: number;
  /** Durchlässige Plattformen halten nur von oben. */
  durchlaessig: boolean;
  /** An den Ecken kann man sich festhalten. */
  greifbar: boolean;
}

export interface Arena {
  plattformen: readonly Plattform[];
  start: { x: number; y: number };
  grenze: { links: number; rechts: number; unten: number; oben: number };
}

export const DACHGARTEN: Arena = {
  plattformen: [
    { links: -9000, rechts: 9000, oben: 0, durchlaessig: false, greifbar: true },
    { links: -6900, rechts: -2700, oben: 3100, durchlaessig: true, greifbar: false },
    { links: 2700, rechts: 6900, oben: 3100, durchlaessig: true, greifbar: false },
  ],
  start: { x: -1500, y: 0 },
  grenze: { links: -21000, rechts: 21000, unten: -11000, oben: 22000 },
};
