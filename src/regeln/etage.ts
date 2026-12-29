/**
 * Die oberen Etagen jeder Arena: bewegte Flächen über der höchsten festen. Sie fahren seitlich, auf und ab oder kommen aus der
 * Tiefe nach vorn. Alles folgt allein aus dem Schritt, nur ganze Zahlen. Das Bild dazu macht `src/bild/etage.ts`.
 */
import type { ArenaName, Plattform } from './arena';

export interface Ort {
  x: number;
  y: number;
  /** Tiefe hinter der Kampfebene, 0 ist genau darin. Nur dort trägt sie. */
  z: number;
  halb: number;
  /** Schritte, bis sie nach hinten verschwindet. Darunter blinkt sie. Ohne Angabe bleibt sie. */
  rest?: number;
}
const FERN = 1_000_000;
/** Ab so vielen Schritten vor dem Verschwinden warnt sie. */
export const WARNT = 110;

/** Weich von a nach b in `dauer` Schritten. */
function weich(t: number, dauer: number, a: number, b: number): number {
  const u = Math.min(1000, Math.max(0, ((t * 1000) / dauer) | 0));
  return a + (((b - a) * ((u * u * (3000 - 2 * u) / 1000000) | 0)) / 1000 | 0);
}
/** Hin und her mit Pause an beiden Enden. */
function pendel(t: number, a: number, b: number, fahrt: number, pause: number): number {
  const r = t % ((fahrt + pause) * 2);
  return r < fahrt + pause ? weich(r, fahrt, a, b) : weich(r - fahrt - pause, fahrt, b, a);
}
/** Kommt aus der Tiefe, bleibt `da` Schritte und fährt wieder hinaus. */
function besuch(t: number, kommt: number, da: number, fort: number, tief: number): { z: number; rest: number } {
  const r = t % (kommt * 2 + da + fort);
  if (r < kommt) return { z: weich(r, kommt, tief, 0) || -1, rest: 0 };
  if (r < kommt + da) return { z: 0, rest: kommt + da - r };
  return { z: r < kommt * 2 + da ? weich(r - kommt - da, kommt, 0, tief) || -1 : tief, rest: 0 };
}

/** Wo alle Teile der oberen Etagen in diesem Schritt sind. */
export function orte(name: ArenaName, schritt: number): Ort[] {
  const s = schritt + 200000;
  if (name === 'dachgarten') return [
    { x: -pendel(s, 1500, 5000, 330, 60), y: 6000, z: 0, halb: 1000 },
    { x: pendel(s + 390, 1500, 5000, 330, 60), y: 6000, z: 0, halb: 1000 },
    { x: pendel(s, -2600, 2600, 420, 40), y: 8800 + pendel(s, 0, 260, 110, 0), halb: 1200, ...besuch(s + 500, 170, 760, 120, -26000) },
  ];
  if (name === 'leuchtturm') return [
    { x: -4300, y: pendel(s, 8000, 9900, 210, 60), z: 0, halb: 1250 },
    { x: 4300, y: pendel(s + 270, 8000, 9900, 210, 60), z: 0, halb: 1250 },
    { x: 0, y: 8900, halb: 1300, ...besuch(s, 110, 620, 130, -4200) },
  ];
  if (name === 'traummond') {
    const teil = (i: number): Ort => {
      const t = (s + i * 640) % 1920, y = 7600 + pendel(s + i * 90, 0, 420, 140, 0), halb = 1050;
      if (t < 1040) return { x: 6240 - t * 12, y, z: 0, halb, rest: 1040 - t };
      if (t < 1200) return { x: -6240, y, z: weich(t - 1040, 160, 0, -9000) || -1, halb, rest: 0 };
      return t < 1760 ? { x: weich(t - 1200, 560, -6240, 6240), y, z: -9000, halb, rest: 0 } : { x: 6240, y, z: weich(t - 1760, 160, -9000, 0) || -1, halb, rest: 0 };
    };
    return [teil(0), teil(1), teil(2), { x: pendel(s, -2600, 2600, 420, 60), y: 10400, z: 0, halb: 1150 }];
  }
  if (name === 'burgruine') return [
    { x: -2600, y: pendel(s, 7000, 8300, 250, 50), z: 0, halb: 1050 },
    { x: 2600, y: pendel(s + 300, 7000, 8300, 250, 50), z: 0, halb: 1050 },
    { x: pendel(s, -1500, 1500, 400, 60), y: 10200, halb: 1450, ...besuch(s + 200, 170, 740, 140, -22000) },
  ];
  return [
    { x: -pendel(s, 1500, 5600, 340, 60), y: 7500, z: 0, halb: 1000 },
    { x: 4300, y: pendel(s, 5400, 8300, 260, 60), z: 0, halb: 1000 },
    { x: pendel(s, -1800, 1800, 380, 60), y: 10300, halb: 1500, ...besuch(s + 300, 180, 800, 140, -30000) },
  ];
}

/** Dieselben Teile als Flächen für die Regeln. Was hinten ist, trägt nicht. */
export function etage(name: ArenaName, schritt: number): Plattform[] {
  const davor = orte(name, schritt - 1);
  return orte(name, schritt).map((o, i) => {
    const weg = o.z !== 0, v = davor[i]!;
    return {
      links: weg ? FERN : o.x - o.halb, rechts: weg ? FERN : o.x + o.halb, oben: o.y, durchlaessig: true, hoch: true, weg,
      fahrt: { x: v.z === 0 ? o.x - v.x : 0, y: v.z === 0 ? o.y - v.y : 0 },
    };
  });
}
