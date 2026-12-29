/**
 * Wie oft und wie lange die Gefahren der Arenen kommen, je nach Härte. Die Werte in den Arenen gelten für `Mittel` (Üben, zu zweit, online).
 * Auch ganz leicht kommen sie oft und dauern lange genug, denn sie gehören zum Spiel. Je härter, desto länger und häufiger.
 */
export const Haerte = { SehrLeicht: 0, Leicht: 1, Mittel: 2, Schwer: 3 } as const;
/** In Prozent: Ruhe zwischen zwei Gefahren und ihre Dauer. */
export const GEFAHR = [{ ruhe: 122, dauer: 80 }, { ruhe: 110, dauer: 90 }, { ruhe: 100, dauer: 100 }, { ruhe: 82, dauer: 115 }] as const;
interface Hart { haerte: number }
const von = (z: Hart) => GEFAHR[z.haerte] ?? GEFAHR[2];
/** So lange dauert eine Gefahr bei dieser Härte. */
export const lang = (z: Hart, n: number): number => ((n * von(z).dauer) / 100) | 0;
/** So lange ist davor Ruhe. */
export const ruhe = (z: Hart, n: number): number => ((n * von(z).ruhe) / 100) | 0;
