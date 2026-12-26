/** Alle sichtbaren Texte. Für weitere Sprachen eine zweite Tabelle mit denselben Schlüsseln anlegen. */
const deutsch = {
  titel: 'Crush Brawlers',
  untertitel: 'Dachgarten im Sturm',
  laedt: 'Der Sturm zieht auf …',
  startTouch: 'Tippen zum Losspielen',
  startTasten: 'Beliebige Taste zum Losspielen',
  fehler: 'Das Spiel konnte nicht starten. Bitte Seite neu laden oder einen aktuellen Browser benutzen.',
  drehen: 'Bitte drehe dein Handy quer',
  springen: 'Springen',
  angriff: 'Angriff',
  spezial: 'Spezial',
  schild: 'Schild',
  einstellungen: 'Einstellungen',
  schliessen: 'Weiterspielen',
  vollbild: 'Vollbild',
  qualitaet: 'Bildqualität',
  auto: 'Automatisch',
  niedrig: 'Niedrig',
  mittel: 'Mittel',
  hoch: 'Hoch',
  ruhig: 'Weniger Rucken und Blitze',
  knopfGroesse: 'Größe der Tasten',
  knopfDeckkraft: 'Sichtbarkeit der Tasten',
  gespiegelt: 'Für Linkshänder spiegeln',
  steuerung: 'Steuerung',
  hilfeTasten: 'A und D laufen, Umschalt gehen, Leertaste springt, in der Luft noch einmal. S fällt durch Plattformen. An der Kante: W zieht hoch, S lässt los.',
  hilfeController: 'Controller: Linker Stick läuft, X oder Y springt, Stick nach unten fällt durch Plattformen, nach oben zieht an der Kante hoch.',
  hilfeTouch: 'Linker Daumen läuft, unten rechts springt. Stick kurz nach unten fällt durch Plattformen, nach oben zieht an der Kante hoch.',
} as const;

export type TextSchluessel = keyof typeof deutsch;
export function text(s: TextSchluessel): string {
  return deutsch[s];
}
