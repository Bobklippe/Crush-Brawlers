/**
 * Alle Werte zum Abstimmen. Nur ganze Zahlen.
 * Längen: 1000 Einheiten = 1 Meter. Tempo: Einheiten pro Einzelbild (1/60 Sekunde).
 */
export const SCHRITTE_PRO_SEKUNDE = 60;

export interface FigurWerte {
  gewicht: number;
  /** 100 ist normal. */
  lauftempo: number;
  absprungDauer: number;
  sprungKraft: number;
  kleinerSprungKraft: number;
  doppelsprungKraft: number;
  schwerkraft: number;
  fallTempo: number;
  schnellfallTempo: number;
  luftTempo: number;
  luftBeschleunigung: number;
  luftBremse: number;
  halbeBreite: number;
  hoehe: number;
}

export const FIGUREN = {
  tilda: {
    gewicht: 85,
    lauftempo: 120,
    absprungDauer: 3,
    sprungKraft: 336,
    kleinerSprungKraft: 222,
    doppelsprungKraft: 322,
    schwerkraft: 15,
    fallTempo: 215,
    schnellfallTempo: 335,
    luftTempo: 128,
    luftBeschleunigung: 10,
    luftBremse: 2,
    halbeBreite: 340,
    hoehe: 1800,
  },
} satisfies Record<string, FigurWerte>;

export const BODEN = {
  /** Renntempo bei Lauftempo 100. */
  renntempo: 130,
  gehtempo: 58,
  antritt: 105,
  beschleunigung: 14,
  bremse: 13,
  wendeBremse: 26,
  wendeDauer: 7,
  landeDauer: 3,
  harteLandeDauer: 6,
  /** Ab diesem Falltempo gilt eine Landung als hart. */
  hartAb: 225,
};

export const EINGABE = {
  tot: 18,
  rennenAb: 72,
  runterAb: 55,
  /** So schnell muss der Stick nach unten kippen, damit es als Antippen zählt. */
  tippFenster: 5,
  vormerkenPc: 6,
  vormerkenHandy: 9,
  /** Nach dem Verlassen einer Fläche darf man noch so lange normal abspringen. */
  kantenGnade: 5,
};

export const ERSCHEINEN_DAUER = 40;
