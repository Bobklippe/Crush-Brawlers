import type { Koerpermass } from './griff';

/**
 * Eigene Würfe je Figur und Richtung, nur fürs Bild. Schaden, Weite und Loslassen bestimmen die Regeln (`wuerfe` in `angriffe.ts`),
 * die Körperbewegung des Werfenden steht in `blender/wuerfe.py`. Beides läuft auf derselben Uhr: 0 Wurfbeginn, 1 Loslassen.
 */
export type Teil = 'haende' | 'handL' | 'handR' | 'fuesse' | 'fussR';
/** Zeit, Abstand nach vorn, Höhe der Griffstelle (beides in Größen des Werfenden), gekippt (0 aufrecht, 1.5 waagerecht mit dem Kopf nach vorn, negativ nach hinten), Kreis um den Werfenden. */
export type Wurfstelle = readonly [t: number, vor: number, hoch: number, kippt: number, kreist?: number];
export interface Wurfbild {
  bahn: readonly Wurfstelle[];
  /** Hier wird er angefasst. Ohne Angabe an der Körpermitte. */
  greift?: 'brust' | 'fuesse';
  /** Was wann am Körper des Gegners anliegt. */
  liegt: readonly (readonly [Teil, number, number])[];
}

const PI = Math.PI;
/** Reihenfolge: vorn, zurück, hoch, tief. Jede neue Figur bekommt hier vier eigene. */
export const WURFBILDER: Readonly<Record<string, readonly [Wurfbild, Wurfbild, Wurfbild, Wurfbild]>> = {
  tilda: [
    // Mit links in die Luft gehalten, mit rechts weggeboxt
    { greift: 'brust', bahn: [[0.32, 0.40, 0.86, 0], [0.74, 0.37, 0.90, -0.08], [0.9, 0.38, 0.88, 0]], liegt: [['haende', -1, 0.2], ['handL', 0.12, 0.9], ['handR', 0.86, 0.99]] },
    // Rolle rückwärts, mit beiden Füßen weggetreten
    { bahn: [[0.25, 0.34, 0.62, 0.2], [0.48, 0.10, 0.52, -0.9], [0.7, -0.16, 0.56, -1.7], [0.9, -0.38, 0.72, -2.4]], liegt: [['haende', -1, 0.72], ['fuesse', 0.36, 0.98]] },
    // Hochgeworfen, Salto rückwärts, Fuß von unten
    { bahn: [[0.25, 0.14, 0.88, 1.5], [0.48, 0.16, 1.28, 1.5], [0.7, 0.18, 1.36, 1.5], [0.88, 0.18, 1.18, 1.5]], liegt: [['haende', -1, 0.46], ['fussR', 0.78, 0.98]] },
    // Hingestellt und mit dem Hammer eingeschlagen wie ein Nagel
    { bahn: [[0.28, 0.42, 0.1, 0], [0.5, 0.46, 0.1, 0], [0.92, 0.46, 0.1, 0]], liegt: [['haende', -1, 0.32]] },
  ],
  onno: [
    // Vor den Bauch genommen und mit einem Bauchstoß weggeschubst
    { bahn: [[0.32, 0.34, 0.60, 0], [0.62, 0.42, 0.62, 0], [0.88, 0.36, 0.60, 0]], liegt: [['haende', -1, 0.86]] },
    // Karussell: an den Füßen gepackt und eineinhalb Mal herumgeschleudert
    { greift: 'fuesse', bahn: [[0.2, 0.40, 0.62, 1.2, 0], [0.32, 0.42, 0.58, 1.35, 0.6], [0.55, 0.43, 0.60, 1.45, PI * 1.05], [0.78, 0.43, 0.64, 1.45, PI * 2.05], [1, 0.43, 0.68, 1.4, PI * 3]], liegt: [['haende', -1, 0.99]] },
    // Kurz hochgeworfen und mit der Laterne von unten in den Himmel geschlagen
    { bahn: [[0.2, 0.10, 0.90, 1.5], [0.42, 0.24, 1.24, 1.5], [0.6, 0.30, 1.26, 1.45], [0.88, 0.30, 0.98, 1.3]], liegt: [['haende', -1, 0.38]] },
    // Hochgesprungen und im Hinsetzen auf den Boden geschmettert
    { bahn: [[0.25, 0.05, 0.98, 1.5], [0.58, 0.04, 1.32, 1.5], [0.72, 0.14, 1.26, 1.5], [0.92, 0.40, 0.16, 1.5]], liegt: [['haende', -1, 0.98]] },
  ],
  adnaya: [
    // Stellt ihn vor sich hin, holt tief Luft und schreit ihn weg
    { bahn: [[0.24, 0.62, 0.1, 0], [0.5, 0.66, 0.1, 0.05], [0.8, 0.66, 0.1, 0.18], [0.92, 0.70, 0.1, -0.1]], liegt: [['haende', -1, 0.3]] },
    // Zu schwer: Sie kippt um und lässt ihn hinter sich fallen
    { bahn: [[0.25, 0.06, 1.04, 1.5], [0.5, -0.10, 1.02, 1.3], [0.85, -0.52, 0.66, 0.7]], liegt: [['haende', -1, 0.92]] },
    // Fußtrampolin: liegt auf dem Rücken und lässt ihn auf den Füßen hüpfen
    { bahn: [[0.18, 0.02, 0.86, 1.5], [0.3, 0, 0.60, 1.5], [0.42, 0, 1.05, 1.66], [0.54, 0, 0.58, 1.5], [0.67, 0, 1.22, 1.34], [0.8, 0, 0.54, 1.5], [0.95, 0, 0.84, 1.5]], liegt: [['haende', -1, 0.2], ['fuesse', 0.2, 0.36], ['fuesse', 0.48, 0.60], ['fuesse', 0.74, 0.99]] },
    // Hingeworfen und mit dem Po draufgehüpft
    { bahn: [[0.18, 0.30, 0.90, 1.5], [0.34, 0.62, 0.1, 1.5], [0.92, 0.62, 0.1, 1.5]], liegt: [['haende', -1, 0.26]] },
  ],
  kai: [
    // Zieht ihn mit links heran, setzt die Plasmakanone an und drückt ab
    { greift: 'brust', bahn: [[0.28, 0.38, 0.72, 0], [0.6, 0.40, 0.74, 0], [0.86, 0.40, 0.74, 0.05]], liegt: [['haende', -1, 0.2], ['handL', 0.12, 0.9]] },
    // Kran: Der Oberkörper dreht sich auf den stehenden Beinen nach hinten
    { greift: 'brust', bahn: [[0.28, 0.40, 0.74, 0, 0], [0.4, 0.40, 0.76, 0, 0.12], [0.78, 0.40, 0.76, 0, PI], [1, 0.46, 0.70, 0, PI]], liegt: [['haende', -1, 0.98]] },
    // Senkrechtstart mit dem Gegner über dem Kopf
    { bahn: [[0.4, 0.05, 0.93, 1.5], [0.58, 0.05, 0.97, 1.5], [0.94, 0.05, 1.56, 1.5]], liegt: [['haende', -1, 0.98]] },
    // Abgelegt und mit dem schweren Stiefel gestampft
    { bahn: [[0.18, 0.28, 0.84, 1.5], [0.36, 0.36, 0.1, 1.5], [0.92, 0.36, 0.1, 1.5]], liegt: [['haende', -1, 0.32], ['fussR', 0.85, 0.99]] },
  ],
  sojina: [
    // Walzerdrehung und losgelassen
    { bahn: [[0.18, 0.34, 0.66, 0, 0], [0.3, 0.33, 0.68, 0, 0.8], [0.6, 0.34, 0.70, -0.1, PI * 1.05], [1, 0.42, 0.66, -0.25, PI * 2]], liegt: [['haende', -1, 0.98]] },
    // Schulterwurf: geht auf ein Knie und zieht ihn über sich hinweg
    { bahn: [[0.28, 0.30, 0.66, 0], [0.52, 0.06, 0.92, -0.9], [0.72, -0.20, 0.86, -1.8], [0.92, -0.42, 0.52, -2.7]], liegt: [['haende', -1, 0.97]] },
    // Mit einer Hand über dem Kopf gedreht wie ein Kreisel
    { bahn: [[0.2, 0.02, 1.10, 1.5, 0], [0.4, 0, 1.12, 1.5, PI * 0.7], [0.7, 0, 1.08, 1.5, PI * 2.3], [0.95, 0, 1.18, 1.5, PI * 3.9], [1, 0, 1.2, 1.5, PI * 4]], liegt: [['haende', -1, 0.24], ['handR', 0.14, 0.99]] },
    // Fußfeger, dann von oben mit dem Schwertknauf
    { greift: 'brust', bahn: [[0.2, 0.34, 0.74, 0], [0.34, 0.34, 0.72, -0.12], [0.52, 0.40, 0.1, 1.5], [0.92, 0.40, 0.1, 1.5]], liegt: [['haende', -1, 0.48]] },
  ],
};

/** Weiche Kurve durch alle Stellen, `start` gilt bei 0. */
function kurve(b: readonly Wurfstelle[], start: Wurfstelle, t: number, n: 1 | 2 | 3 | 4): number {
  const p = [start, ...b], w = (i: number) => p[i]![n] ?? 0, z = (i: number) => p[i]![0], ende = p.length - 1;
  if (t >= z(ende)) return w(ende);
  let i = 0;
  while (t > z(i + 1)) i++;
  // Steigung wie bei `monotoneX`: schwingt nie über eine Stelle hinaus
  const s = (j: number) => (w(j + 1) - w(j)) / (z(j + 1) - z(j));
  const m = (j: number) => { if (j <= 0) return 0; if (j >= ende) return s(ende - 1); const a = s(j - 1), c = s(j); return a * c <= 0 ? 0 : (2 * a * c) / (a + c); };
  const h = z(i + 1) - z(i), u = (t - z(i)) / h, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * w(i) + (u3 - 2 * u2 + u) * h * m(i) + (3 * u2 - 2 * u3) * w(i + 1) + (u3 - u2) * h * m(i + 1);
}

export interface Wurfort { vor: number; hoch: number; kippt: number; kreist: number; stelle: number }

/** Wo der Geworfene gerade ist. `von` ist seine Lage beim Halten, Längen in Metern über dem Boden des Werfenden. */
export function wurfort(b: Wurfbild, t: number, von: Wurfort, wer: Koerpermass, wen: Koerpermass, dick: number): Wurfort {
  const g = wer.scheitel, start: Wurfstelle = [0, von.vor / g, von.hoch / g, von.kippt, 0], n = (i: 1 | 2 | 3 | 4) => kurve(b.bahn, start, t, i);
  const u = Math.min(1, t / 0.2), da = u * u * (3 - 2 * u), kippt = n(3);
  const ziel = b.greift === 'brust' ? (wen.brust + wen.taille) / 2 : b.greift === 'fuesse' ? wen.knie * 0.45 : wen.taille;
  const stelle = von.stelle + (ziel - von.stelle) * da;
  // Dicke Körper halten von selbst Abstand, und keiner steckt im Boden
  const vor = n(1) * g, weg = Math.abs(vor) > 0.15 * g && b.greift !== 'fuesse' ? Math.sign(vor) * Math.max(0, dick - 0.2) * da : 0;
  const auf = Math.cos(kippt), unten = Math.min(-stelle * auf, (wen.scheitel - stelle) * auf) - dick * Math.abs(Math.sin(kippt));
  return { vor: vor + weg, hoch: Math.max(n(2) * g, -unten), kippt, kreist: n(4), stelle };
}

/** So fest liegt ein Körperteil gerade an, 0 bis 1. */
export function liegtAn(b: Wurfbild, teil: Teil, t: number): number {
  let v = 0;
  for (const [n, von, bis] of b.liegt) if (n === teil) v = Math.max(v, Math.min(1, Math.max(0, (t - von) / 0.1)) * Math.min(1, Math.max(0, (bis - t) / 0.08)));
  return v * v * (3 - 2 * v);
}
