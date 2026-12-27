/** Eine Farbe je Platz im Kampf: Schilder, Schläge und Funken. In Teams zählen nur die ersten beiden. */
export const SPIELERFARBEN = ['#ff5a41', '#45a4ff', '#ffc933', '#5ed45a', '#c77dff', '#ff8ad0', '#35d9c8', '#ff9a3c'] as const;
/** Dieselben Farben als Leuchten im Bild, heller als Weiß. */
export const LEUCHTFARBEN = [[4.4, 0.95, 0.45], [0.5, 1.7, 4.6], [4.2, 2.5, 0.35], [0.7, 3.9, 0.7], [2.6, 0.9, 4.6], [4.4, 1.0, 2.6], [0.35, 3.6, 3.1], [4.5, 1.7, 0.3]] as const;
/** Farbton der Kleidung, wenn mehr als zwei dieselbe Figur spielen. */
export const FARBTON = [0.015, 0.575, 0.125, 0.33, 0.76, 0.91, 0.48, 0.065] as const;
