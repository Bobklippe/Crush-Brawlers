// Erzeugt von klang/zuteilen.py, nicht von Hand ändern. Je Figur und Bewegung zwei Klänge aus public/klang/zuege.mp3: Beginn, Länge, Lautstärke, Tonhöhe, Versatz in Sekunden.
export type Zugklang = readonly [ab: number, dauer: number, laut: number, hoehe: number, nach: number];
export const ZUEGE: Partial<Record<string, Readonly<Record<string, readonly [Zugklang, Zugklang?]>>>> = {};
