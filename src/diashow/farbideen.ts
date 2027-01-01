/** Die Farbvorschläge aus `vorschlaege.ts` zum Anprobieren, gleiche Reihenfolge. */

/** Beepbob und Sojina haben zwölf Farbplätze, Reihenfolge wie bei `farben` in `sammlung.ts`. */
export const PALETTEN: Partial<Record<string, readonly (readonly string[])[]>> = {
  kai: [
    ['#1c1d20', '#121316', '#33363b', '#1f2125', '#6d7278', '#232529', '#0b0c0e', '#70757c', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
    ['#8d8b86', '#605e5a', '#24262a', '#17181b', '#b07a34', '#4a3a24', '#141518', '#989ca1', '#e59a35', '#fff0cf', '#08090b', '#40260a'],
    ['#3f4042', '#2a2b2d', '#1c1d1f', '#131416', '#a4603a', '#5c3420', '#101113', '#b0714a', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
    ['#1c2f52', '#121f38', '#a9b0b8', '#6d747c', '#d3d8dd', '#2a3140', '#0c1018', '#c0c6cc', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
    ['#36383c', '#242629', '#5e1420', '#3a0c14', '#8d9298', '#2b1216', '#0f1012', '#7f848a', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
  ],
  sojina: [
    ['#0b5a3c', '#063824', '#128058', '#d8c79a', '#b08a3a', '#6e5220', '#2fd48a', '#eafff4', '#4a2f1a', '#27170a', '#9a9a92', '#052418'],
    ['#5a1022', '#380812', '#7c1c30', '#cdb296', '#a06a38', '#5e3a1c', '#f0a01e', '#fff4d8', '#3c2016', '#20100a', '#958f88', '#24060e'],
    ['#10183f', '#090e29', '#26347a', '#b9c2d6', '#b4bcc6', '#606a78', '#8fb8ff', '#ffffff', '#1c2030', '#0e1018', '#a8b0bc', '#070a1c'],
    ['#38481c', '#232e10', '#566a2a', '#c4b48c', '#a4603a', '#5c3420', '#e88a4a', '#fff0dc', '#4a3018', '#28180a', '#95938a', '#161c0a'],
    ['#cfc2a4', '#a39677', '#0d4a50', '#f1ead8', '#a8873e', '#6e5020', '#19c9c0', '#eafffb', '#123a40', '#08212a', '#a2a7ab', '#0a3036'],
  ],
};

/** Tilda, Onno und Adnaya: erste Farbe oben, zweite unten. Leder, Metall, Weiß und Haut bleiben. */
export const ZWEIFARBIG: Partial<Record<string, readonly (readonly [string, string])[]>> = {
  tilda: [['#a8442a', '#4c5866'], ['#b0683a', '#4f9a80'], ['#d9582e', '#5e2c56'], ['#c99a26', '#22335c'], ['#5a7434', '#8a4a26']],
  onno: [['#1e2c50', '#a8842e'], ['#b52a24', '#d8d4c8'], ['#3f6238', '#a4603a'], ['#59636e', '#c8862a'], ['#2e2c30', '#c2d2d0']],
  adnaya: [['#28306e', '#e6c040'], ['#9d86cc', '#b4bac6'], ['#c23a68', '#ecdcbc'], ['#74c4a4', '#eca878'], ['#e08a9a', '#8aa8dc']],
};
