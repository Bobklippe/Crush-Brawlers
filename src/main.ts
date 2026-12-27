import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './stil.css';
import { haltAktuell, installierKnopf, pruefeFassung } from './aktuell';
import { Welt } from './bild/welt';
import { Controller } from './eingabe/controller';
import { Tastatur } from './eingabe/tastatur';
import { TouchGamepad } from './eingabe/touch';
import { Oberflaeche, vollbild, type Modus } from './oberflaeche';
import { denke } from './regeln/computer';
import { neueUebung, uebe, werteAus } from './regeln/uebung';
import { beobachte, neuesGedaechtnis } from './regeln/lernen';
import { einstellungen } from './einstellungen';
import { DACHGARTEN } from './regeln/arena';
import { KEINE_EINGABE, kopiere, Lage, neuesSpiel, Phase, rechneSchritt, type Eingabe, type Ereignis, type Zustand } from './regeln/spiel';
import { FIGUREN, KAMPF, SCHRITTE_PRO_SEKUNDE, SPIELTEMPO } from './regeln/werte';
import { text } from './texte';

const SCHRITT = 1 / SCHRITTE_PRO_SEKUNDE;
const spielfeld = document.querySelector<HTMLElement>('#spiel')!;
const flaeche = document.querySelector<HTMLCanvasElement>('#bild')!;

let welt: Welt | null = null;
const oberflaeche = new Oberflaeche(spielfeld, () => welt?.neueStufe(), starte, zumTitel);
const touch = new TouchGamepad(spielfeld);
const ohneTouch = (geraet: 'tastatur' | 'controller') => () => { touch.zeige(false); oberflaeche.geraet = geraet; };
const tastatur = new Tastatur(ohneTouch('tastatur'));
const controller = new Controller(ohneTouch('controller'));

// Der Browser soll im Spiel nicht dazwischenfunken
for (const n of ['contextmenu', 'selectstart', 'gesturestart', 'dblclick']) {
  document.addEventListener(n, (e) => { if (!(e.target instanceof HTMLElement && e.target.closest('.menue'))) e.preventDefault(); });
}
document.addEventListener('touchmove', (e) => { if (!(e.target instanceof HTMLElement && e.target.closest('.menue'))) e.preventDefault(); }, { passive: false });
let mitFinger = false;
spielfeld.addEventListener('pointerdown', (e) => {
  mitFinger = e.pointerType === 'touch';
  if (mitFinger) oberflaeche.geraet = 'finger';
  if (mitFinger && laeuft && !oberflaeche.waehlt) touch.zeige(true);
}, { capture: true });

let laeuft = false;
haltAktuell(() => !laeuft);
installierKnopf(spielfeld.querySelector<HTMLElement>('.titel')!);
let modus: Modus = 'ueben';
/** Damit der Computer nicht in jeder Runde dasselbe tut. */
let laune = 0;
/** Was der Computer in dieser Runde über dich gelernt hat. */
let gedaechtnis = neuesGedaechtnis();
let uebung = neueUebung();
let zeitlupe = 0;
let ausgeteilt = [0, 0];
let endeGezeigt = false;
let jetzt: Zustand = neuesSpiel(DACHGARTEN, 20260101);
titelbild(jetzt);
let davor: Zustand = kopiere(jetzt);
let rest = 0;
let letzte = 0;
let werte = [FIGUREN.tilda, FIGUREN.onno];

function zusammen(...alle: (Eingabe | undefined)[]): Eingabe {
  const e = { x: 0, y: 0, tasten: 0 };
  for (const a of alle) {
    if (!a) continue;
    if (Math.abs(a.x) > Math.abs(e.x)) e.x = a.x;
    if (Math.abs(a.y) > Math.abs(e.y)) e.y = a.y;
    e.tasten |= a.tasten;
  }
  return e;
}

function liesEingaben(): Eingabe[] {
  const [links, rechts] = tastatur.lies(), finger = touch.lies(), pads = controller.lies();
  if (!laeuft || oberflaeche.offen) return [KEINE_EINGABE, KEINE_EINGABE];
  // Ein einzelner Controller gehört zu zweit dem zweiten Spieler
  if (modus === 'zwei') return pads.length > 1 ? [zusammen(links, finger, pads[0]), zusammen(rechts, pads[1])] : [zusammen(links, finger), zusammen(rechts, pads[0])];
  return [zusammen(links, rechts, finger, ...pads), modus === 'computer' ? denke(jetzt, 1, DACHGARTEN, laune, gedaechtnis, werte[1]) : uebe(uebung, jetzt, DACHGARTEN, laune, gedaechtnis, werte[1])];
}

/** Rechnet probeweise voraus: Beendet dieser Treffer die Runde? Dann gibt es Zeitlupe und Nahaufnahme. */
function entscheidend(e: Ereignis): boolean {
  if (e.art !== 'treffer' || e.wucht < 250 || modus === 'ueben' || jetzt.kaempfer[e.wer]?.leben !== 1) return false;
  const probe = kopiere(jetzt);
  const k = probe.kaempfer[e.wer]!;
  for (let i = 0; i < 110; i++) {
    const fliegt = k.lage === Lage.Getroffen;
    if (rechneSchritt(probe, [], DACHGARTEN, werte).some((x) => x.art === 'hinaus' && x.wer === e.wer)) return fliegt;
    if (!fliegt) return false;
  }
  return false;
}

/** Treffer spürt man am Handy auch in der Hand, eigene Schmerzen stärker als ausgeteilte. */
function ruettle(e: Ereignis): void {
  if (!mitFinger || einstellungen.ruhig || !touch.sichtbar || e.art !== 'treffer') return;
  const kraft = Math.min(1, e.wucht / 560);
  if (e.wer !== 0 && e.von !== 0) return;
  try { navigator.vibrate?.(Math.round(e.wer === 0 ? 22 + kraft * 60 : 12 + kraft * 28)); } catch { /* nicht jedes Gerät kann das */ }
}

/** Handy hochkant: Man sieht nur den Hinweis zum Drehen, also steht der Kampf so lange still. */
const hochkant = matchMedia('(orientation: portrait) and (pointer: coarse)');
let atempause = 0;
// App gewechselt oder Bildschirm aus: Beim Zurückkommen wartet das Menü, statt dass man schon verprügelt wird
document.addEventListener('visibilitychange', () => {
  if (document.hidden && laeuft && !oberflaeche.waehlt && !endeGezeigt) oberflaeche.oeffne();
});

function rechne(e: readonly Eingabe[]): void {
  jetzt.kombosImmer = einstellungen.kombosImmer ? 1 : 0;
  davor = kopiere(jetzt);
  const ereignisse = rechneSchritt(jetzt, e, DACHGARTEN, werte);
  if (modus === 'ueben') werteAus(uebung, davor, jetzt, ereignisse);
  if (modus === 'computer' || (modus === 'ueben' && uebung.verhalten === 'kaempft')) beobachte(gedaechtnis, jetzt, ereignisse, 1);
  welt?.ereignisse(ereignisse, jetzt);
  for (const x of ereignisse) {
    ruettle(x);
    if (x.art === 'kampf') oberflaeche.rufe(text('los'));
    if (x.art === 'vorbei') oberflaeche.rufe(text('vorbei'), true);
    if (x.art !== 'treffer' && x.art !== 'griffstoss') continue;
    ausgeteilt[x.von] = (ausgeteilt[x.von] ?? 0) + x.schaden;
    if (x.art === 'treffer' && entscheidend(x)) {
      zeitlupe = 0.95;
      welt?.finale(x.x, x.y);
    }
  }
}

/** Zahlen, Rufe und Siegerbild passend zum Spielstand. */
function zeigeStand(): void {
  if (!welt || !laeuft) return;
  if (modus === 'ueben') oberflaeche.kombo(uebung);
  oberflaeche.stand(jetzt.kaempfer);
  const [a, b] = [welt.ueberKopf(0), welt.ueberKopf(1)];
  [a, b].forEach((o, i) => oberflaeche.schadensbalken(i, jetzt.phase === Phase.Vorbei ? null : o, jetzt.kaempfer[i]?.prozent ?? 0, werte[i]!.rauswurfAb));
  // Stehen beide dicht zusammen, rücken die Namensschilder auseinander
  const eng = a && b ? 0.09 - Math.abs(a.x - b.x) : 0;
  if (a && b && eng > 0 && Math.abs(a.y - b.y) < 0.08) {
    const r = a.x <= b.x ? 1 : -1;
    a.x -= (r * eng) / 2;
    b.x += (r * eng) / 2;
  }
  [a, b].forEach((o, i) => oberflaeche.marke(i, jetzt.phase === Phase.Vorbei ? null : o));
  if (jetzt.phase === Phase.Bereit) {
    const n = Math.ceil((KAMPF.bereitDauer - jetzt.phaseZeit) / (KAMPF.bereitDauer / 3));
    if (n >= 1 && n <= 3 && jetzt.phaseZeit > 0) oberflaeche.rufe(String(n));
  }
  if (jetzt.phase === Phase.Vorbei && jetzt.phaseZeit > 80 && !endeGezeigt) {
    endeGezeigt = true;
    const s = jetzt.sieger;
    const satz = s < 0 ? 'unentschieden' : modus === 'zwei' ? (s === 0 ? 'sieg1' : 'sieg2') : s === 0 ? 'siegDu' : 'siegComputer';
    const sek = Math.round((jetzt.schritt - jetzt.phaseZeit - KAMPF.bereitDauer) / SCHRITTE_PRO_SEKUNDE / (SPIELTEMPO / 100));
    const namen = modus === 'zwei' ? (['spieler1', 'spieler2'] as const) : (['du', 'computer'] as const);
    oberflaeche.geschafft(satz, s, [
      [['dauer'], `${Math.floor(sek / 60)}:${String(sek % 60).padStart(2, '0')}`],
      ...namen.map((n, i) => [['ausgeteilt', n], `${ausgeteilt[i]}%`] as const),
    ], modus);
    touch.zeige(false);
  }
}

/** Controller bedient auch Titel und Siegerbild. */
let padDavor = 0;
function padMenue(): void {
  const e = zusammen(...controller.lies());
  const r = e.x > 60 || e.y < -60 ? 1 : e.x < -60 || e.y > 60 ? -1 : 0;
  const lage = r + 2 + (e.tasten ? 8 : 0);
  if (lage === padDavor) return;
  if (r && (padDavor & 7) === 2) oberflaeche.wandere(r);
  if (e.tasten && !(padDavor & 8)) oberflaeche.druecke();
  padDavor = lage;
}

function bild(t: number): void {
  requestAnimationFrame(bild);
  const dt = Math.max(0, (t - letzte) / 1000);
  letzte = t;
  if (!welt) return;
  welt.frei = touch.freierBereich();
  if (oberflaeche.waehlt && !oberflaeche.offen) padMenue();
  const tempo = (SPIELTEMPO / 100) * (laeuft && modus === 'ueben' ? uebung.tempo / 100 : 1) * (zeitlupe > 0 && !einstellungen.ruhig ? 0.16 : 1);
  oberflaeche.bildrate(dt, () => { const i = welt!.info(); return `${text(i.stufe)} ${i.pixel.join('×')}`; });
  if (hochkant.matches && laeuft) atempause = 0.7;
  else if (atempause > 0) atempause -= dt;
  const steht = oberflaeche.offen || atempause > 0;
  if (!steht) {
    zeitlupe -= dt;
    // Nach einer langen Pause nicht alles nachholen
    rest = Math.min(rest + dt * tempo, SCHRITT * 6);
    // Bei 60-Hertz-Bildschirmen winzige Schwankungen glätten, damit jedes Bild genau einen Schritt zeigt
    if (tempo === 1 && Math.abs(rest - SCHRITT) < 0.0012) rest = SCHRITT;
    while (rest >= SCHRITT) {
      rechne(liesEingaben());
      rest -= SCHRITT;
    }
  }
  welt.zeichne(dt, davor, jetzt, steht ? 1 : rest / SCHRITT, true, steht ? 0 : tempo);
  zeigeStand();
}

/** Auf dem Titel steht Tilda rechts neben der Schrift. */
function titelbild(z: Zustand): void {
  Object.assign(z.kaempfer[0]!, { x: 2300, blick: -1 });
}

function neueRunde(m: Modus, startwert: number, anzahl = 2): void {
  modus = m;
  // Auf dem Titelbild steht immer Tilda
  werte = anzahl > 1 ? einstellungen.figuren.map((f) => FIGUREN[f]) : [FIGUREN.tilda];
  laune = startwert;
  gedaechtnis = neuesGedaechtnis(einstellungen.gegner);
  jetzt = neuesSpiel(DACHGARTEN, startwert, anzahl);
  uebung = neueUebung(uebung);
  if (m === 'ueben') {
    jetzt.phase = Phase.Kampf;
    // Etwas links der Mitte, damit am Handy keine Taste die Übungsfigur verdeckt
    jetzt.kaempfer[0]!.x = -2700;
    if (jetzt.kaempfer[1]) jetzt.kaempfer[1].x = 400;
  }
  davor = kopiere(jetzt);
  rest = zeitlupe = 0;
  ausgeteilt = [0, 0];
  endeGezeigt = false;
}

function starte(m: Modus = 'ueben'): void {
  if (!welt || (laeuft && !oberflaeche.waehlt)) return;
  const zuerst = !laeuft;
  neueRunde(m, (Date.now() & 0xfffff) + 1);
  laeuft = true;
  oberflaeche.spielt(m);
  if (m === 'ueben') oberflaeche.uebungsleiste(uebung, () => { neueRunde('ueben', laune); oberflaeche.uebungsleiste(uebung); });
  welt.starte(2, einstellungen.figuren);
  if (mitFinger) {
    if (zuerst && matchMedia('(pointer: coarse)').matches) void vollbild();
    touch.zeige(true);
  }
}

function zumTitel(): void {
  if (!welt) return;
  laeuft = false;
  void pruefeFassung(() => !laeuft);
  neueRunde('ueben', 20260101, 1);
  titelbild(jetzt);
  davor = kopiere(jetzt);
  touch.zeige(false);
  welt.zumTitel();
  oberflaeche.zeigeTitel();
}

async function los(): Promise<void> {
  const w = new Welt(flaeche);
  await w.lade((t) => oberflaeche.fortschritt(t));
  welt = w;
  const frage = new URLSearchParams(location.search);
  const pruefen = frage.has('pruefen');
  if (frage.has('beobachten')) Object.assign(window, { figur: (i = 0) => ({ ...jetzt.kaempfer[i] }), runde: () => ({ figuren: einstellungen.figuren, geschosse: jetzt.geschosse.length, phase: jetzt.phase, sieger: jetzt.sieger, gegner: gedaechtnis.stufe }) });
  if (pruefen) {
    // Prüfmodus: Bilder und Messungen Schritt für Schritt, ohne echte Uhr
    Object.assign(window, {
      pruefung: {
        welt: w, starte, touch,
        zustand: () => jetzt,
        denke: (wer: number) => denke(jetzt, wer, DACHGARTEN, laune, gedaechtnis, werte[wer]),
        stand: zeigeStand,
        lauf(schritte: number, e: Partial<Eingabe> = {}, zeichnen = true, e2: Partial<Eingabe> = {}) {
          for (let i = 0; i < schritte; i++) {
            w.frei = touch.freierBereich();
            rechne([{ ...KEINE_EINGABE, ...e }, { ...KEINE_EINGABE, ...e2 }]);
            if (zeichnen || i === schritte - 1) w.zeichne(SCHRITT / (SPIELTEMPO / 100), davor, jetzt, 1, false);
          }
          zeigeStand();
          return jetzt.kaempfer[0];
        },
      },
    });
  } else {
    addEventListener('resize', () => w.passeAn());
    requestAnimationFrame((t) => { letzte = t; bild(t); });
  }
  oberflaeche.bereit();
}

los().catch((e: unknown) => {
  console.error(e);
  oberflaeche.fehler();
});
