/**
 * Was die Dia-Show zeigt. Für neue Entwürfe (Figuren, Arenen …) hier eine Sammlung anlegen und unten eintragen.
 * Im Modell heißen die Netze `<teil>_<buchstabe>`, alles andere ist immer zu sehen.
 */
export interface Variante { buchstabe: string; name: string; text: string }
export interface Teil { netz: string; name: string; varianten: Record<string, string> }
export interface Sammlung { figur: 'tilda' | 'onno' | 'adnaya'; name: string; /** Vorschlag im Feld für eigene Wünsche. */ beispiel: string; /** Körpermitte und sichtbare Höhe bei ganzer Figur, in Metern. */ mitte?: number; ganz?: number; /** So viel höher sitzt der Kopf, so viel größer ist er als bei Tilda. */ kopf: number; gross: number; /** Bild, mit dem die Dia-Show beginnt. */ start?: string; /** Im Spiel eingebaute Mischung, steht beim Mischen schon bereit. */ gewaehlt?: Record<string, string>; titel: string; frage: string; modell: string; varianten: Variante[]; teile: Teil[] }

/** Buchstabe im Modell für den allerersten Entwurf. */
export const JETZT = '0';

export const TILDAS_KOPF: Sammlung = {
  figur: 'tilda', name: 'Tilda', beispiel: 'Augen etwas größer, Haare dunkler', kopf: 0, gross: 1,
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
    { buchstabe: JETZT, name: 'Erster Entwurf', text: 'Der alte Kopf zum Vergleich' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'sanft', B: 'frech', C: 'elegant', D: 'entschlossen', E: 'elegant mit Zügen von D', [JETZT]: 'erster Entwurf' } },
    { netz: 'Haare', name: 'Haare', varianten: { A: 'Mittelscheitel', B: 'wild', C: 'Flechtzopf', D: 'kinnlang', E: 'Flechtzopf mit Pony von B', [JETZT]: 'erster Entwurf' } },
  ],
};

export const ONNOS_KOPF: Sammlung = {
  figur: 'onno', name: 'Onno', beispiel: 'Nase etwas größer, Bart dunkler', kopf: 0.10, gross: 1.28,
  start: 'mischen',
  gewaehlt: { Gesicht: 'B', Bart: 'D', Haare: 'D' },
  titel: 'Onnos Kopf',
  frage: 'Im Spiel: Gesicht B, Bart D, Haare D',
  modell: 'modelle/koepfe-onno.glb',
  varianten: [
    { buchstabe: 'A', name: 'Gutmütig', text: 'Runde Nase, warme blaue Augen, Lachfalten, langer weicher Vollbart, schulterlange Haare' },
    { buchstabe: 'B', name: 'Sturmerprobt', text: 'Adlernase, schmale Augen, tiefe Falten, wilder Bart und zerzauste Haare' },
    { buchstabe: 'C', name: 'Kapitän', text: 'Gerade Nase, klarer Blick, gestutzter Bart mit gezwirbeltem Schnauzer, kurze Haare' },
    { buchstabe: 'D', name: 'Raubein', text: 'Einmal gebrochene Nase, Narbe, geflochtener Bart mit Messingringen, kleiner Zopf im Nacken' },
    { buchstabe: JETZT, name: 'Grundform', text: 'Der erste Kopf zum Vergleich' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'gutmütig', B: 'wettergegerbt', C: 'vornehm', D: 'Narbe und krumme Nase', [JETZT]: 'Grundform' } },
    { netz: 'Bart', name: 'Bart', varianten: { A: 'lang und weich', B: 'wild', C: 'gestutzt, gezwirbelt', D: 'geflochten', [JETZT]: 'Grundform' } },
    { netz: 'Haare', name: 'Haare', varianten: { A: 'schulterlang', B: 'zerzaust', C: 'kurz', D: 'kleiner Zopf', [JETZT]: 'Grundform' } },
  ],
};

export const ADNAYAS_KOPF: Sammlung = {
  figur: 'adnaya', name: 'Adnaya', beispiel: 'Haare etwas röter, Zöpfchen kleiner', kopf: -0.82, gross: 0.72, mitte: 0.5, ganz: 1.35,
  start: 'A',
  gewaehlt: { Gesicht: 'A', Haare: 'A' },
  titel: 'Adnayas Kopf',
  frage: 'Im Spiel: Kopf A',
  modell: 'modelle/koepfe-adnaya.glb',
  varianten: [
    { buchstabe: 'A', name: 'Verträumt', text: 'Riesige sanfte Augen, leises Lächeln, weiche große Locken bis über das Kinn' },
    { buchstabe: 'B', name: 'Frech', text: 'Schiefes Grinsen, viele Sommersprossen, wild explodierte Locken' },
    { buchstabe: 'C', name: 'Trotzig', text: 'Zusammengezogene Brauen, Schmollmund, zwei Lockenzöpfchen mit goldener Kugel' },
    { buchstabe: 'D', name: 'Sonnenschein', text: 'Rundes Gesicht, breites Lächeln, dichte kleine Ringellocken mit goldener Mondspange' },
    { buchstabe: JETZT, name: 'Grundform', text: 'Der erste Kopf zum Vergleich' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'verträumt', B: 'frech', C: 'trotzig', D: 'strahlend', [JETZT]: 'Grundform' } },
    { netz: 'Haare', name: 'Haare', varianten: { A: 'weiche Locken', B: 'explodiert', C: 'Lockenzöpfchen', D: 'Ringellocken mit Mondspange', [JETZT]: 'Grundform' } },
  ],
};

/** Die neueste Sammlung steht vorn und ist voreingestellt. Andere über `?figur=tilda`. */
export const SAMMLUNGEN: readonly Sammlung[] = [ADNAYAS_KOPF, ONNOS_KOPF, TILDAS_KOPF];
