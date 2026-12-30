import { Color, Float32BufferAttribute, type BufferGeometry, type Mesh } from 'three';

/**
 * Aussehen von Leuchtspuren und Geschossen, wählbar im Charaktereditor. Je Figur fünf für die Waffenspur, fünf für alles, was fliegt, und fünf für den Super-Angriff (`Strahl`),
 * in derselben Reihenfolge wie die Vorschläge in `diashow/vorschlaege.ts`. Nur das Bild ändert sich, die Regeln nie.
 */
export type Beigabe = 'funken' | 'blatt' | 'schnee' | 'stern' | 'rauch' | 'tropfen';
export interface Stil { haupt: Color; zweite: Color; beigabe: Beigabe }
export type Stilart = 'Spur' | 'Wurf' | 'Strahl';
type Figur = 'tilda' | 'onno' | 'adnaya' | 'kai' | 'sojina';

const L = {
  glut: [4.4, 1.2, 0.22], gold: [4.4, 2.8, 0.55], eis: [0.7, 2.3, 4.6], gruen: [0.6, 3.8, 0.9], violett: [2.6, 0.75, 4.6], rosa: [4.3, 1.0, 2.5],
  weiss: [4.0, 4.2, 4.6], tuerkis: [0.35, 3.8, 3.4], rot: [4.6, 0.45, 0.32], nacht: [0.6, 0.7, 3.6], kupfer: [3.9, 1.6, 0.7], moos: [1.6, 3.2, 0.5],
} as const;
const s = (haupt: keyof typeof L, zweite: keyof typeof L, beigabe: Beigabe): Stil => ({ haupt: new Color(...L[haupt]), zweite: new Color(...L[zweite]), beigabe });

export const STILE: Readonly<Record<Figur, Record<Stilart, readonly Stil[]>>> = {
  tilda: {
    Spur: [s('glut', 'gold', 'funken'), s('weiss', 'eis', 'blatt'), s('kupfer', 'tuerkis', 'funken'), s('rosa', 'violett', 'stern'), s('eis', 'nacht', 'tropfen')],
    Wurf: [s('glut', 'gold', 'rauch'), s('eis', 'weiss', 'schnee'), s('gold', 'weiss', 'stern'), s('moos', 'gruen', 'blatt'), s('violett', 'rosa', 'funken')],
    Strahl: [s('glut', 'gold', 'funken'), s('eis', 'weiss', 'schnee'), s('gold', 'weiss', 'stern'), s('gruen', 'moos', 'blatt'), s('violett', 'rosa', 'stern')],
  },
  onno: {
    Spur: [s('gold', 'glut', 'funken'), s('tuerkis', 'eis', 'tropfen'), s('weiss', 'eis', 'schnee'), s('gruen', 'violett', 'stern'), s('rot', 'glut', 'rauch')],
    Wurf: [s('eis', 'violett', 'funken'), s('gruen', 'gold', 'funken'), s('rot', 'gold', 'rauch'), s('gruen', 'violett', 'stern'), s('gold', 'moos', 'stern')],
    Strahl: [s('eis', 'weiss', 'funken'), s('gruen', 'tuerkis', 'stern'), s('rot', 'gold', 'rauch'), s('violett', 'eis', 'stern'), s('tuerkis', 'eis', 'tropfen')],
  },
  adnaya: {
    Spur: [s('gold', 'weiss', 'stern'), s('rosa', 'weiss', 'blatt'), s('tuerkis', 'eis', 'tropfen'), s('violett', 'nacht', 'stern'), s('gruen', 'gold', 'blatt')],
    Wurf: [s('gold', 'weiss', 'stern'), s('rosa', 'violett', 'blatt'), s('eis', 'weiss', 'schnee'), s('violett', 'tuerkis', 'stern'), s('glut', 'rosa', 'funken')],
    Strahl: [s('gold', 'weiss', 'stern'), s('rosa', 'weiss', 'blatt'), s('eis', 'weiss', 'schnee'), s('gruen', 'tuerkis', 'stern'), s('rot', 'glut', 'funken')],
  },
  kai: {
    Spur: [s('rot', 'glut', 'funken'), s('violett', 'eis', 'stern'), s('gruen', 'moos', 'funken'), s('weiss', 'eis', 'schnee'), s('gold', 'glut', 'funken')],
    Wurf: [s('rot', 'gold', 'rauch'), s('violett', 'rosa', 'stern'), s('gruen', 'moos', 'rauch'), s('eis', 'weiss', 'schnee'), s('gold', 'weiss', 'funken')],
    Strahl: [s('rot', 'glut', 'funken'), s('violett', 'rosa', 'stern'), s('gruen', 'moos', 'rauch'), s('weiss', 'eis', 'schnee'), s('gold', 'glut', 'funken')],
  },
  sojina: {
    Spur: [s('gruen', 'tuerkis', 'blatt'), s('eis', 'weiss', 'schnee'), s('glut', 'gold', 'funken'), s('violett', 'nacht', 'stern'), s('gold', 'weiss', 'stern')],
    Wurf: [s('gruen', 'tuerkis', 'blatt'), s('eis', 'weiss', 'schnee'), s('rot', 'glut', 'rauch'), s('violett', 'rosa', 'stern'), s('gold', 'weiss', 'funken')],
    Strahl: [s('gruen', 'moos', 'blatt'), s('eis', 'weiss', 'schnee'), s('glut', 'rot', 'rauch'), s('violett', 'nacht', 'stern'), s('gold', 'weiss', 'funken')],
  },
};
/** `wert` kommt aus dem Skin: `idee0` bis `idee4`, alles andere heißt wie im Spiel. */
export function stilVon(figur: Figur, was: Stilart, wert: string | undefined): Stil | null {
  const n = /^idee([0-4])$/.exec(wert ?? '');
  return n ? STILE[figur][was][Number(n[1])]! : null;
}

const hell = (c: Color): number => Math.max(c.r, c.g, c.b, 0.001);
/** Dieselbe Helligkeit wie `alt`, aber im Ton des Stils. Ganz helle Kerne bleiben etwas heller. */
export function toene(stil: Stil | null | undefined, alt: Color, ziel: Color, zweite = false): Color {
  if (!stil) return ziel.copy(alt);
  const f = zweite ? stil.zweite : stil.haupt, m = hell(alt) / hell(f), blass = Math.min(alt.r, alt.g, alt.b) / hell(alt) * 0.55;
  return ziel.setRGB((f.r * (1 - blass) + hell(f) * blass) * m, (f.g * (1 - blass) + hell(f) * blass) * m, (f.b * (1 - blass) + hell(f) * blass) * m);
}

/** Ziegel, Laterne, Splitter und Schornstein im Ton des Stils. Jede Fassung entsteht einmal und bleibt. */
const toenungen = new Map<string, BufferGeometry>();
export function gefaerbt(m: Mesh, stil: Stil | null): BufferGeometry {
  const grund = (m.userData.grund ??= m.geometry) as BufferGeometry;
  if (!stil) return grund;
  const k = `${grund.uuid} ${stil.haupt.toArray().join()} ${stil.zweite.toArray().join()}`, da = toenungen.get(k);
  if (da) return da;
  const g = grund.clone(), F = grund.getAttribute('color'), neu = new Float32Array(F.count * 3), alt = new Color(), ton = new Color();
  for (let i = 0; i < F.count; i++) {
    alt.setRGB(F.getX(i), F.getY(i), F.getZ(i));
    ton.copy(stil.haupt).multiplyScalar(Math.min(1, hell(alt) * 1.25) / hell(stil.haupt));
    alt.lerp(ton, 0.72).toArray(neu, i * 3);
  }
  g.setAttribute('color', new Float32BufferAttribute(neu, 3));
  toenungen.set(k, g);
  return g;
}
