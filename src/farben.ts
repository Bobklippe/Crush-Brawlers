/** Eine Farbe je Platz im Kampf: Schilder, Schläge und Funken. In Teams zählen nur die ersten beiden. */
export const SPIELERFARBEN = ['#ff5a41', '#45a4ff', '#ffc933', '#5ed45a', '#c77dff', '#ff8ad0', '#35d9c8', '#ff9a3c'] as const;
/** Dieselben Farben als Leuchten im Bild, heller als Weiß. */
export const LEUCHTFARBEN = [[4.4, 0.95, 0.45], [0.5, 1.7, 4.6], [4.2, 2.5, 0.35], [0.7, 3.9, 0.7], [2.6, 0.9, 4.6], [4.4, 1.0, 2.6], [0.35, 3.6, 3.1], [4.5, 1.7, 0.3]] as const;
/** Für Rückenlicht und Farbspur: satter und reiner, damit er auch vor warmem Holz und bunten Blumen heraussticht. */
export const REINFARBEN = [[4.2, 0.02, 0.12], [0.04, 0.75, 3.2], [2.6, 1.7, 0.02], [0.06, 2.3, 0.10], [1.25, 0.12, 3.0], [3.0, 0.22, 1.5], [0.03, 2.1, 1.7], [3.4, 0.30, 0.0]] as const;
/** So viele Designs hat jede Figur: das eigene, ein zweites von Hand abgestimmtes und sechs in einem dieser Farbtöne. */
export const FARBTON = [0, 0.575, 0.125, 0.33, 0.76, 0.91, 0.48, 0.065] as const;
export const KLEIDER = FARBTON.length;
/** Jeder trägt sein gewähltes Design. Hat schon jemand dieselbe Figur mit demselben Skin in dieser Farbe an, bekommt der Spätere die nächste freie. */
export function verteileKleider(figuren: readonly string[], wunsch: readonly (number | undefined)[], skins: readonly (string | undefined)[] = []): number[] {
  const an = new Set<string>();
  return figuren.map((g, i) => {
    const f = `${g} ${skins[i] ?? ''}`;
    let k = (wunsch[i] ?? 0) % KLEIDER;
    for (let n = 0; n < KLEIDER && an.has(`${f} ${k}`); n++) k = (k + 1) % KLEIDER;
    an.add(`${f} ${k}`);
    return k;
  });
}
