/** Winkel in ganzen Grad, 0 ist rechts, 90 ist oben. Feste Tabelle statt Math.sin, damit alle Geräte gleich rechnen. */
/** Hunderttausendstel, damit sich auch 89 und 90 Grad unterscheiden. */
const VIERTEL: readonly number[] = [
  0, 1745, 3490, 5234, 6976, 8716, 10453, 12187, 13917, 15643, 17365, 19081, 20791,
  22495, 24192, 25882, 27564, 29237, 30902, 32557, 34202, 35837, 37461, 39073, 40674, 42262,
  43837, 45399, 46947, 48481, 50000, 51504, 52992, 54464, 55919, 57358, 58779, 60182, 61566,
  62932, 64279, 65606, 66913, 68200, 69466, 70711, 71934, 73135, 74314, 75471, 76604, 77715,
  78801, 79864, 80902, 81915, 82904, 83867, 84805, 85717, 86603, 87462, 88295, 89101, 89879,
  90631, 91355, 92050, 92718, 93358, 93969, 94552, 95106, 95630, 96126, 96593, 97030, 97437,
  97815, 98163, 98481, 98769, 99027, 99255, 99452, 99619, 99756, 99863, 99939, 99985, 100000,
];
function fein(grad: number): number {
  const g = ((grad % 360) + 360) % 360, h = g % 180, w = VIERTEL[h > 90 ? 180 - h : h]!;
  return g >= 180 && w ? -w : w;
}
/** Sinus in Tausendsteln. */
export const sinus = (grad: number): number => { const f = fein(grad); return f < 0 ? -((50 - f) / 100 | 0) : (f + 50) / 100 | 0; };
/** Kosinus in Tausendsteln. */
export const kosinus = (grad: number): number => sinus(grad + 90);
/** In welche Richtung ein Pfeil zeigt, auf ganze Grad. */
export function richtungVon(x: number, y: number): number {
  let beste = 0, weit = -Infinity;
  for (let g = 0; g < 360; g++) { const n = x * fein(g + 90) + y * fein(g); if (n > weit) { weit = n; beste = g; } }
  return beste;
}
/** Dreht auf kürzestem Weg um höchstens `um` Grad auf das Ziel zu. Genau gegenüber geht es oben herum. */
export function schwenke(von: number, nach: number, um: number): number {
  let d = ((nach - von) % 360 + 540) % 360 - 180;
  if (d === -180 && sinus(von + 90) > 0) d = 180;
  return (von + Math.max(-um, Math.min(um, d)) + 360) % 360;
}
