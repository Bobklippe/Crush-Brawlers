import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './stil.css';
import { Welt } from './bild/welt';
import { Controller } from './eingabe/controller';
import { Tastatur } from './eingabe/tastatur';
import { TouchGamepad } from './eingabe/touch';
import { Oberflaeche, vollbild } from './oberflaeche';
import { DACHGARTEN } from './regeln/arena';
import { KEINE_EINGABE, kopiere, neuesSpiel, rechneSchritt, type Eingabe, type Zustand } from './regeln/spiel';
import { FIGUREN, SCHRITTE_PRO_SEKUNDE } from './regeln/werte';
import { text } from './texte';

const SCHRITT = 1 / SCHRITTE_PRO_SEKUNDE;
const spielfeld = document.querySelector<HTMLElement>('#spiel')!;
const flaeche = document.querySelector<HTMLCanvasElement>('#bild')!;
document.title = text('titel');

let welt: Welt | null = null;
const oberflaeche = new Oberflaeche(spielfeld, () => welt?.neueStufe());
const touch = new TouchGamepad(spielfeld);
const ohneTouch = () => touch.zeige(false);
const tastatur = new Tastatur(ohneTouch);
const controller = new Controller(ohneTouch);
const mitTouch = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 1;

// Der Browser soll im Spiel nicht dazwischenfunken
for (const n of ['contextmenu', 'selectstart', 'gesturestart', 'dblclick']) {
  document.addEventListener(n, (e) => { if (!(e.target instanceof HTMLElement && e.target.closest('.menue'))) e.preventDefault(); });
}
document.addEventListener('touchmove', (e) => { if (!(e.target instanceof HTMLElement && e.target.closest('.menue'))) e.preventDefault(); }, { passive: false });
spielfeld.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && laeuft) touch.zeige(true); }, { capture: true });

let laeuft = false;
let jetzt: Zustand = neuesSpiel(DACHGARTEN, 20260101);
let davor: Zustand = kopiere(jetzt);
let rest = 0;
let letzte = 0;
const werte = [FIGUREN.tilda];

function liesEingabe(): Eingabe {
  const alle = [tastatur.lies(), touch.lies(), controller.lies()];
  if (!laeuft || oberflaeche.offen) return KEINE_EINGABE;
  const e = { x: 0, y: 0, tasten: 0 };
  for (const a of alle) {
    if (!a) continue;
    if (Math.abs(a.x) > Math.abs(e.x)) e.x = a.x;
    if (Math.abs(a.y) > Math.abs(e.y)) e.y = a.y;
    e.tasten |= a.tasten;
  }
  return e;
}

function rechne(e: Eingabe): void {
  davor = kopiere(jetzt);
  const ereignisse = rechneSchritt(jetzt, [e], DACHGARTEN, werte);
  welt?.ereignisse(ereignisse, jetzt);
}

function bild(t: number): void {
  requestAnimationFrame(bild);
  const dt = Math.max(0, (t - letzte) / 1000);
  letzte = t;
  if (!welt) return;
  if (!laeuft) {
    // Controller meldet sich nicht von selbst
    if (controller.lies()?.tasten) starte();
  }
  if (!oberflaeche.offen) {
    // Nach einer langen Pause nicht alles nachholen
    rest = Math.min(rest + dt, SCHRITT * 6);
    // Bei 60-Hertz-Bildschirmen winzige Schwankungen glätten, damit jedes Bild genau einen Schritt zeigt
    if (Math.abs(rest - SCHRITT) < 0.0012) rest = SCHRITT;
    while (rest >= SCHRITT) {
      rechne(liesEingabe());
      rest -= SCHRITT;
    }
  }
  welt.zeichne(dt, davor, jetzt, oberflaeche.offen ? 1 : rest / SCHRITT);
}

function starte(): void {
  if (laeuft || !welt) return;
  laeuft = true;
  oberflaeche.spielt();
  welt.starte();
}

async function los(): Promise<void> {
  const w = new Welt(flaeche);
  await w.lade((t) => oberflaeche.fortschritt(t));
  welt = w;
  const frage = new URLSearchParams(location.search);
  const pruefen = frage.has('pruefen');
  if (frage.has('beobachten')) Object.assign(window, { figur: () => ({ ...jetzt.kaempfer[0] }) });
  if (pruefen) {
    // Prüfmodus: Bilder und Messungen Schritt für Schritt, ohne echte Uhr
    Object.assign(window, {
      pruefung: {
        welt: w, starte, touch,
        lauf(schritte: number, e: Partial<Eingabe> = {}, zeichnen = true) {
          for (let i = 0; i < schritte; i++) {
            rechne({ ...KEINE_EINGABE, ...e });
            if (zeichnen || i === schritte - 1) w.zeichne(SCHRITT, davor, jetzt, 1, false);
          }
          return jetzt.kaempfer[0];
        },
      },
    });
  } else {
    addEventListener('resize', () => w.passeAn());
    requestAnimationFrame((t) => { letzte = t; bild(t); });
  }
  oberflaeche.bereit();
  addEventListener('keydown', (e) => { if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key !== 'Tab' && e.key !== 'F11') starte(); });
  spielfeld.addEventListener('pointerup', (e) => {
    if (laeuft || (e.target instanceof HTMLElement && e.target.closest('button, .menue'))) return;
    if (e.pointerType === 'touch') {
      if (matchMedia('(pointer: coarse)').matches) void vollbild();
      touch.zeige(true);
    }
    starte();
    if (mitTouch && e.pointerType !== 'mouse') touch.zeige(true);
  });
}

los().catch((e: unknown) => {
  console.error(e);
  oberflaeche.fehler();
});
