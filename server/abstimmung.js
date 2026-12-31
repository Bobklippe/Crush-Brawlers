/**
 * Abstimmen über Arena und Spielart in der Lobby. Antippen kann jeder. Beim Anführer gilt es sofort, bei den anderen zählt es als Stimme.
 * Ist der Chef des Teams dabei (`oberster`, erkannt am angemeldeten Konto, nie am Namen), hat immer er das letzte Wort:
 * Was er entschieden hat (`fest`), kann bis zur nächsten Runde niemand sonst ändern.
 */
export const WERTE = { karte: ['dachgarten', 'leuchtturm', 'traummond', 'traeger', 'burgruine'], modus: ['alle', 'teams'] };
const FELDER = Object.keys(WERTE);

/** Der Sitz mit dem letzten Wort. */
export const wort = (l) => l.leute.find((m) => m.oberster)?.sitz ?? l.chef;
const darf = (l, m, feld) => !!m.oberster || (m.sitz === l.chef && !l.fest?.[feld]);

/** Tippt `m` etwas an. Ändert die Lobby `l` und gibt zurück, was die anderen darüber erfahren sollen. */
export function stimme(l, m, n) {
  const meldungen = [];
  for (const feld of FELDER) {
    const wert = n?.[feld];
    if (!WERTE[feld].includes(wert)) continue;
    if (darf(l, m, feld)) {
      const neu = l[feld] !== wert;
      l[feld] = wert;
      if (m.sitz !== l.chef) l.fest = { ...l.fest, [feld]: true };
      let betrifft = m.sitz !== l.chef;
      for (const x of l.leute) {
        if (x.stimme?.[feld]) { betrifft = true; delete x.stimme[feld]; }
        // Zugestimmt hat man dem alten Stand, also bitte noch einmal
        if (neu && x !== m && x.bereit) { betrifft = true; x.bereit = false; }
      }
      if (betrifft) meldungen.push({ was: 'entschieden', wert });
    } else if (m.stimme?.[feld] === wert) delete m.stimme[feld];
    else {
      m.stimme = { ...m.stimme, [feld]: wert };
      if (wert !== l[feld]) m.bereit = false;
      meldungen.push({ was: 'stimme', wert });
    }
  }
  return meldungen;
}
/** Wer auf „Bereit“ tippt, stimmt dem zu, was gerade gilt. */
export function stimmtZu(l, m) { for (const feld of FELDER) if (m.stimme?.[feld] && m.stimme[feld] !== l[feld]) delete m.stimme[feld]; }
/** Nach dem Start fängt die Abstimmung von vorn an. */
export function neueAbstimmung(l) { l.fest = {}; for (const m of l.leute) delete m.stimme; }
