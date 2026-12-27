import { einstellungen } from './einstellungen';

/** Alle sichtbaren Texte. Jeder neue Text kommt in beide Tabellen, sonst startet das Spiel nicht. */
const deutsch = {
  titel: 'Crush Brawlers',
  untertitel: 'Dachgarten im Sturm',
  laedt: 'Der Sturm zieht auf …',
  modusComputer: 'Gegen den Computer',
  modusZwei: 'Zu zweit',
  modusUeben: 'Frei üben',
  installieren: 'Als App installieren',
  appSchritt1: 'Tippe im Browser auf „Teilen“. Auf dem iPad steht das Zeichen oben, auf dem iPhone meist unten.',
  appSchritt2: 'Wähle „Zum Home-Bildschirm“ und danach „Hinzufügen“. Siehst du es nicht, tippe erst auf „Mehr anzeigen“.',
  appSafari: 'Fehlt es ganz, zum Beispiel in Brave: Wähle in derselben Liste „In Safari öffnen“ und tippe dort noch einmal auf „Teilen“.',
  linkKopieren: 'Link kopieren',
  kopiert: 'Kopiert!',
  verstanden: 'Alles klar',
  du: 'Du',
  computer: 'Computer',
  spieler1: 'Spieler 1',
  spieler2: 'Spieler 2',
  los: 'Los!',
  vorbei: 'Schluss!',
  siegDu: 'Du gewinnst!',
  siegComputer: 'Der Computer gewinnt',
  sieg1: 'Spieler 1 gewinnt!',
  sieg2: 'Spieler 2 gewinnt!',
  unentschieden: 'Unentschieden!',
  nochmal: 'Nochmal',
  zumTitel: 'Zum Titelbild',
  ausgeteilt: 'Schaden ausgeteilt',
  dauer: 'Dauer',
  fehler: 'Das Spiel konnte nicht starten. Bitte Seite neu laden oder einen aktuellen Browser benutzen.',
  drehen: 'Bitte drehe dein Handy quer',
  springen: 'Springen',
  angriff: 'Angriff',
  spezial: 'Spezial',
  schild: 'Schild',
  einstellungen: 'Einstellungen',
  sprache: 'Sprache (Language)',
  schliessen: 'Weiterspielen',
  vollbild: 'Vollbild',
  qualitaet: 'Bildqualität',
  auto: 'Automatisch',
  niedrig: 'Niedrig',
  mittel: 'Mittel',
  hoch: 'Hoch',
  ruhig: 'Weniger Rucken und Blitze',
  balken: 'Sichtbarkeit der Schadensbalken',
  knopfGroesse: 'Größe der Tasten',
  knopfDeckkraft: 'Sichtbarkeit der Tasten',
  gespiegelt: 'Für Linkshänder spiegeln',
  steuerung: 'Steuerung',
  hilfeTasten: 'Tastatur: A und D laufen, Leertaste springt, in der Luft noch einmal. J schlägt, gehalten lädt J den Wuchtschlag auf. Mit W, S oder Laufen schlägst du in andere Richtungen. S fällt durch Plattformen. L hält den Schild.',
  hilfeZwei: 'Zu zweit an einer Tastatur: Links W, A, S, D, Leertaste springt, F schlägt, H hält den Schild. Rechts Pfeiltasten, M springt, Komma schlägt, Minus hält den Schild. Der Ziffernblock geht auch: 0 springt, 1 schlägt, 3 hält den Schild. Ein Controller steuert Spieler 2, zwei Controller steuern beide.',
  hilfeController: 'Controller: Linker Stick läuft, X oder Y springt, A schlägt, gehalten lädt A auf. Eine Schultertaste hält den Schild.',
  hilfeTouch: 'Handy: Linker Daumen läuft. Rechts unten springen, rechts außen schlagen, gehalten lädt auf. Oben ist der Schild.',
  hilfeSchild: 'Schild: Er fängt Schläge ab und schrumpft dabei. Zerbricht er, bist du benommen. Lässt du genau beim Treffer los, blockst du perfekt.',
  hilfeAusweichen: 'Ausweichen: Schild und eine Richtung. Zur Seite rollst du, nach unten weichst du auf der Stelle aus. In der Luft geht es einmal bis zur Landung.',
  hilfeGriff: 'Greifen: Schild und Angriff zusammen, auch durch einen Schild hindurch. Danach wirft eine Richtung, Angriff stößt zu. Wer festgehalten wird, drückt schnell viele Tasten.',
  hilfeKante: 'An jeder Kante kannst du dich festhalten: nach oben zieht hoch, nach unten lässt los.',
  hilfeBalken: 'Der Balken über dem Kopf zeigt den Schaden. Ist er voll, blinkt er: Der nächste Treffer wirft diese Figur sicher hinaus.',
} as const;

export type TextSchluessel = keyof typeof deutsch;

const englisch: Record<TextSchluessel, string> = {
  titel: 'Crush Brawlers',
  untertitel: 'Storm over the Roof Garden',
  laedt: 'A storm is brewing …',
  modusComputer: 'Versus Computer',
  modusZwei: 'Two Players',
  modusUeben: 'Free Practice',
  installieren: 'Install as App',
  appSchritt1: 'Tap “Share” in your browser. On iPad the icon is at the top, on iPhone usually at the bottom.',
  appSchritt2: 'Choose “Add to Home Screen”, then “Add”. If you don’t see it, tap “View More” first.',
  appSafari: 'Not there at all, for example in Brave? Choose “Open in Safari” from the same list and tap “Share” again there.',
  linkKopieren: 'Copy Link',
  kopiert: 'Copied!',
  verstanden: 'Got it',
  du: 'You',
  computer: 'Computer',
  spieler1: 'Player 1',
  spieler2: 'Player 2',
  los: 'Go!',
  vorbei: 'Game!',
  siegDu: 'You win!',
  siegComputer: 'The computer wins',
  sieg1: 'Player 1 wins!',
  sieg2: 'Player 2 wins!',
  unentschieden: 'It’s a draw!',
  nochmal: 'Play Again',
  zumTitel: 'Title Screen',
  ausgeteilt: 'Damage dealt',
  dauer: 'Time',
  fehler: 'The game could not start. Please reload the page or use an up-to-date browser.',
  drehen: 'Please turn your phone sideways',
  springen: 'Jump',
  angriff: 'Attack',
  spezial: 'Special',
  schild: 'Shield',
  einstellungen: 'Settings',
  sprache: 'Language (Sprache)',
  schliessen: 'Resume',
  vollbild: 'Fullscreen',
  qualitaet: 'Graphics quality',
  auto: 'Automatic',
  niedrig: 'Low',
  mittel: 'Medium',
  hoch: 'High',
  ruhig: 'Less shaking and flashing',
  balken: 'Damage bar visibility',
  knopfGroesse: 'Button size',
  knopfDeckkraft: 'Button visibility',
  gespiegelt: 'Mirror for left-handers',
  steuerung: 'Controls',
  hilfeTasten: 'Keyboard: A and D run, Space jumps, and once more in the air. J attacks, hold J to charge a smash. Use W, S or run to attack in other directions. S drops through platforms. L holds the shield.',
  hilfeZwei: 'Two players on one keyboard: Left side W, A, S, D, Space jumps, F attacks, H shields. Right side arrow keys, M jumps, comma attacks, the key to the right of the period shields. The number pad works too: 0 jumps, 1 attacks, 3 shields. One controller plays Player 2, two controllers play both.',
  hilfeController: 'Controller: Left stick moves, X or Y jumps, A attacks, hold A to charge. Any shoulder button shields.',
  hilfeTouch: 'Phone: Move with your left thumb. On the right, the bottom button jumps and the outer one attacks, hold it to charge. The top button shields.',
  hilfeSchild: 'Shield: It blocks hits and shrinks as it does. If it breaks, you are dazed. Let go exactly as a hit lands for a perfect block.',
  hilfeAusweichen: 'Dodge: Shield plus a direction. Sideways rolls, down dodges on the spot. In the air you can dodge once until you land.',
  hilfeGriff: 'Grab: Shield and attack together, even through a shield. Then a direction throws and attack hits. If you are being held, mash the buttons.',
  hilfeKante: 'You can hang on to any ledge: up climbs, down lets go.',
  hilfeBalken: 'The bar above each head shows damage. When it is full, it blinks: the next hit is sure to knock that fighter out.',
};

export function text(s: TextSchluessel): string {
  return (einstellungen.sprache === 'en' ? englisch : deutsch)[s];
}

/** Beschriftet ein Element so, dass es beim Wechsel der Sprache mitwechselt. */
export function beschrifte<E extends HTMLElement>(e: E, ...s: TextSchluessel[]): E {
  e.dataset.text = s.join(' ');
  e.textContent = s.map(text).join(', ');
  return e;
}

/** Nach einem Wechsel der Sprache alles neu beschriften. */
export function uebersetze(): void {
  document.documentElement.lang = einstellungen.sprache;
  document.title = text('titel');
  document.querySelectorAll<HTMLElement>('[data-text]').forEach((e) => {
    if (e.dataset.text) beschrifte(e, ...(e.dataset.text.split(' ') as TextSchluessel[]));
  });
  document.querySelectorAll<HTMLElement>('[data-label]').forEach((e) => e.setAttribute('aria-label', text(e.dataset.label as TextSchluessel)));
}
