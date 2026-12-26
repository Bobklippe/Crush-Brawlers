/**
 * Was die Dia-Show zeigt. Für neue Entwürfe (Onno, Arenen …) hier eine Sammlung anlegen.
 * Im Modell heißen die Netze `<teil>_<buchstabe>`, alles andere ist immer zu sehen.
 */
export interface Variante { buchstabe: string; name: string; text: string }
export interface Teil { netz: string; name: string; varianten: Record<string, string> }
export interface Sammlung { /** Bild, mit dem die Dia-Show beginnt. */ start?: string; titel: string; frage: string; modell: string; varianten: Variante[]; teile: Teil[] }

/** Buchstabe im Modell für den Stand, der gerade im Spiel ist. */
export const JETZT = '0';

export const TILDAS_KOPF: Sammlung = {
  start: 'E',
  titel: 'Tildas Kopf',
  frage: 'Welcher Kopf passt zu Tilda?',
  modell: 'modelle/koepfe.glb',
  varianten: [
    { buchstabe: 'A', name: 'Sanft', text: 'Große ruhige Augen, weiches Lächeln, Pferdeschwanz mit Mittelscheitel' },
    { buchstabe: 'B', name: 'Frech', text: 'Schiefes Grinsen, viele Sommersprossen, wilder Pferdeschwanz' },
    { buchstabe: 'C', name: 'Elegant', text: 'Schmales Gesicht, blaue Mandelaugen, geflochtener Zopf' },
    { buchstabe: 'D', name: 'Entschlossen', text: 'Ruhiger Blick, gerade Brauen, kinnlange Haare, oben zusammengebunden' },
    { buchstabe: 'E', name: 'Eure Mischung', text: 'Gesicht und Zopf von C, Brauen, Augenfarbe und Sommersprossen von D, Pony von B' },
    { buchstabe: JETZT, name: 'Wie jetzt im Spiel', text: 'Der erste Entwurf zum Vergleich' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'sanft', B: 'frech', C: 'elegant', D: 'entschlossen', E: 'elegant mit Zügen von D', [JETZT]: 'wie jetzt' } },
    { netz: 'Haare', name: 'Haare', varianten: { A: 'Mittelscheitel', B: 'wild', C: 'Flechtzopf', D: 'kinnlang', E: 'Flechtzopf mit Pony von B', [JETZT]: 'wie jetzt' } },
  ],
};
