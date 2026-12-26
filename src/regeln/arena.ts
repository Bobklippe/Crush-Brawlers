/** An den Ecken jeder Plattform, auf der man stehen kann, kann man sich auch festhalten. */
export interface Plattform {
  links: number;
  rechts: number;
  oben: number;
  /** Durchlässige Plattformen halten nur von oben. */
  durchlaessig: boolean;
}

export interface Arena {
  plattformen: readonly Plattform[];
  start: { x: number; y: number };
  /** So weit links und rechts der Mitte beginnen zwei Kämpfer. */
  abstandStart: number;
  grenze: { links: number; rechts: number; unten: number; oben: number };
}

export const DACHGARTEN: Arena = {
  plattformen: [
    { links: -9000, rechts: 9000, oben: 0, durchlaessig: false },
    { links: -6900, rechts: -2700, oben: 3100, durchlaessig: true },
    { links: 2700, rechts: 6900, oben: 3100, durchlaessig: true },
  ],
  start: { x: -1500, y: 0 },
  abstandStart: 3600,
  grenze: { links: -18500, rechts: 18500, unten: -9500, oben: 15500 },
};
