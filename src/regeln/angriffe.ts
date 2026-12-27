/** Alle Angriffe mit ihren Werten. Zeiten in Einzelbildern, Längen in Tausendstel Meter, Schaden in Prozent. */
export const Schlag = {
  Leicht: 0, Nachschlag: 1, Seite: 2, Hoch: 3, Tief: 4, Lauf: 5,
  LuftNeutral: 6, LuftVorn: 7, LuftHinten: 8, LuftHoch: 9, LuftTief: 10,
  WuchtSeite: 11, WuchtHoch: 12, WuchtTief: 13,
  WurfVorn: 14, WurfZurueck: 15, WurfHoch: 16, WurfTief: 17,
} as const;

export interface Angriff {
  anlauf: number;
  aktiv: number;
  ende: number;
  schaden: number;
  /** Trefferfläche, gemessen von den Füßen: hinten, vorn, unten, oben. */
  kasten: readonly [number, number, number, number];
  /** Flugrichtung in Hundertsteln: nach vorn, nach oben. */
  stoss: readonly [number, number];
  /** Rückstoß: Grundstärke und Zuwachs je Prozent Schaden (in Hundertsteln). */
  basis: number;
  wachs: number;
  /** Schleudert immer vom Angreifer weg, auch nach hinten. */
  beidseitig?: boolean;
  /** Wuchtschlag: lässt sich aufladen. */
  wucht?: boolean;
  /** Starre, wenn man mitten im Luftangriff landet. */
  landung?: number;
  /** Schwung nach vorn beim Zuschlagen. */
  schub?: number;
  /** Mit „Kombos klappen immer“ fliegt der Gegner so, als hätte er genau so viel Schaden. */
  kombo?: number;
}

export const TILDA_ANGRIFFE: readonly Angriff[] = [
  { anlauf: 4, aktiv: 3, ende: 9, schaden: 4, kasten: [0, 1050, 750, 1550], stoss: [90, 40], basis: 70, wachs: 60, schub: 30, kombo: 30 },
  { anlauf: 4, aktiv: 3, ende: 13, schaden: 5, kasten: [0, 1150, 700, 1600], stoss: [80, 60], basis: 130, wachs: 110, schub: 45 },
  { anlauf: 6, aktiv: 4, ende: 14, schaden: 7, kasten: [0, 1350, 550, 1400], stoss: [84, 54], basis: 130, wachs: 150, schub: 40 },
  { anlauf: 5, aktiv: 5, ende: 13, schaden: 6, kasten: [-450, 850, 1100, 2450], stoss: [15, 99], basis: 190, wachs: 130, kombo: 65 },
  { anlauf: 4, aktiv: 4, ende: 12, schaden: 5, kasten: [0, 1350, 0, 500], stoss: [45, 89], basis: 165, wachs: 90, kombo: 90 },
  { anlauf: 6, aktiv: 9, ende: 15, schaden: 8, kasten: [-100, 1150, 0, 900], stoss: [60, 80], basis: 170, wachs: 130 },
  { anlauf: 5, aktiv: 10, ende: 9, schaden: 6, kasten: [-850, 850, 300, 1500], stoss: [80, 60], basis: 130, wachs: 140, beidseitig: true, landung: 6 },
  { anlauf: 7, aktiv: 5, ende: 13, schaden: 9, kasten: [0, 1350, 450, 1350], stoss: [82, 57], basis: 140, wachs: 185, landung: 9 },
  { anlauf: 7, aktiv: 4, ende: 14, schaden: 10, kasten: [-1400, 0, 450, 1300], stoss: [-85, 53], basis: 150, wachs: 200, landung: 10 },
  { anlauf: 5, aktiv: 6, ende: 13, schaden: 7, kasten: [-600, 700, 1200, 2500], stoss: [12, 99], basis: 160, wachs: 160, landung: 8 },
  { anlauf: 10, aktiv: 6, ende: 17, schaden: 10, kasten: [-450, 550, -450, 700], stoss: [15, -99], basis: 130, wachs: 160, landung: 14 },
  { anlauf: 13, aktiv: 4, ende: 24, schaden: 13, kasten: [-100, 1900, 250, 1950], stoss: [77, 64], basis: 190, wachs: 345, wucht: true, schub: 70 },
  { anlauf: 13, aktiv: 6, ende: 25, schaden: 12, kasten: [-900, 1100, 900, 3050], stoss: [8, 100], basis: 200, wachs: 385, wucht: true },
  { anlauf: 11, aktiv: 5, ende: 24, schaden: 11, kasten: [-1650, 1650, 0, 750], stoss: [80, 60], basis: 190, wachs: 310, wucht: true, beidseitig: true },
];

export interface Wurf {
  /** Einzelbilder bis zum Loslassen, danach bis man wieder frei ist. */
  anlauf: number;
  ende: number;
  schaden: number;
  stoss: readonly [number, number];
  basis: number;
  wachs: number;
  /** Bahn des Geworfenen bis zum Loslassen: Mitte und Ende, nach vorn und nach oben. */
  bahn: readonly [number, number, number, number];
  /** Wie bei `Angriff`. */
  kombo?: number;
}
/** Vorn, zurück, hoch, tief: in der Reihenfolge der Nummern ab WurfVorn. */
export const TILDA_WUERFE: readonly Wurf[] = [
  { anlauf: 13, ende: 16, schaden: 8, stoss: [86, 50], basis: 250, wachs: 105, bahn: [250, 250, 950, 350] },
  { anlauf: 16, ende: 17, schaden: 9, stoss: [-84, 54], basis: 250, wachs: 125, bahn: [100, 1500, -950, 500] },
  { anlauf: 14, ende: 18, schaden: 7, stoss: [6, 100], basis: 260, wachs: 110, bahn: [500, 0, 250, 1150], kombo: 50 },
  { anlauf: 17, ende: 16, schaden: 6, stoss: [38, 92], basis: 215, wachs: 60, bahn: [500, 1500, 800, 0], kombo: 70 },
];
