/**
 * Die Bühne hinter dem Charaktereditor für alles, was durch einen Angriff entsteht. Hier läuft das echte Spielbild mit den echten Regeln:
 * Die Figur führt ihren Angriff wirklich aus. Läuft in einem eigenen Rahmen (`vorschau.html`), weil sich zwei Zeichner Licht und Schatten nicht teilen können.
 * Bedient wird sie nur von `vorschau.ts`.
 */
import { Vector3 } from 'three';
import { JE_SEKUNDE } from '../arenaschau/band';
import { Welt } from '../bild/welt';
import { einstellungen, type Wahl } from '../einstellungen';
import { fuehreVor, type Regie, type Vorfuehrung } from '../klangschau/zuege';
import { FIGUREN } from '../regeln/werte';
import type { Ereignis } from '../regeln/spiel';
import type { Feld } from './buehne';
import { Wirkung } from './wirkung';

export type Handlung = 'spur' | 'wurf' | 'strahl' | 'treffer';
export interface Auftrag { figur: Wahl; /** Skin ohne Spur, Geschosse und Super. */ code: string; stile: { spur?: string; wurf?: string; strahl?: string }; handlung: Handlung; treffer: string }
export interface Vorfuehrer {
  /** `spiele` lässt die Handlung sofort von vorn ablaufen. */
  zeige(a: Auftrag, spiele: boolean): void;
  dauernd(an: boolean): void;
  ruhe(an: boolean): void;
  platz(f: Feld): void;
  ziehe(dx: number, dy: number): void;
  zoome(mal: number): void;
  schiebe(dx: number, dy: number): void;
}

/** Welche Angriffe eine Auswahl zeigen. Mehrere wechseln sich in der Dauerschleife ab. */
const ZUEGE: Record<Handlung, Partial<Record<Wahl, readonly string[]>> & { alle: readonly string[] }> = {
  spur: { alle: ['boden-2', 'wucht-11'] },
  wurf: { alle: ['spezial-18'], onno: ['spezial-18', 'spezial-21'], kai: ['spezial-18', 'stampfer-23'], sojina: ['stampfer-23', 'spezial-18'] },
  strahl: { alle: ['spezial-22'] },
  treffer: { alle: ['boden-2', 'wucht-11'] },
};
const REGIE: Record<Handlung, Regie> = { spur: { lang: 150 }, wurf: { lang: 170 }, strahl: { ganz: true, lang: 260 }, treffer: { nah: true, lang: 110 } };
/** Bildausschnitt in Metern für eine Figur von 1,75 m: Breite, Höhe und wie weit er vor ihr liegt. */
const AUSSCHNITT: Record<Handlung, readonly [breit: number, hoch: number, vor: number]> = { spur: [3.9, 3, 0.35], wurf: [6.4, 3.2, 1.9], strahl: [10.5, 5, 2.6], treffer: [4.4, 3, 0.7] };

const bild = document.querySelector<HTMLCanvasElement>('#bild')!, welt = new Welt(bild), auge = new Vector3(), blick = new Vector3();
welt.ohneHeimat = true;
let auftrag: Auftrag | null = null, feld: Feld = { x: 0, y: 0, b: innerWidth, h: innerHeight }, vor: Vorfuehrung | null = null, wirkung: Wirkung | null = null;
let stelle = 0, rest = 0, laeuft = false, dauernd = false, ruht = false, nr = 0, warte = 0, aufBuehne = '', gezeigt = false;
/** Eigene Einstellung der Kamera. Sie bleibt, bis eine andere Handlung dran ist. */
let sicht = { seite: 0.14, hoch: 0.1, nah: 1, x: 0, y: 0 };

function zugliste(a: Auftrag): readonly string[] { return ZUEGE[a.handlung][a.figur] ?? ZUEGE[a.handlung].alle; }
function starte(n: number): void {
  if (!auftrag) return;
  const l = zugliste(auftrag);
  nr = n % l.length;
  vor = fuehreVor(auftrag.figur, l[nr]!, REGIE[auftrag.handlung]);
  stelle = 0; rest = 0; laeuft = true; warte = 0.45;
}
const vorfuehrer: Vorfuehrer = {
  zeige(a, spiele) {
    const neu = auftrag?.handlung !== a.handlung || auftrag.figur !== a.figur;
    auftrag = a;
    if (neu) { sicht = { seite: 0.14, hoch: 0.1, nah: 1, x: 0, y: 0 }; blick.set(0, -99, 0); }
    if (neu || spiele) starte(0);
  },
  dauernd(an) { dauernd = an; },
  ruhe(an) { ruht = an; },
  platz(f) { feld = f; },
  ziehe(dx, dy) { sicht.seite = Math.min(1.2, Math.max(-1.2, sicht.seite - dx * 0.008)); sicht.hoch = Math.min(0.9, Math.max(-0.12, sicht.hoch + dy * 0.005)); },
  zoome(mal) { sicht.nah = Math.min(4, Math.max(0.4, sicht.nah * mal)); },
  schiebe(dx, dy) { sicht.x += dx; sicht.y += dy; },
};
Object.assign(window, { vorfuehrer });

/** Legt die Handlung in den Platz, den die Auswahl frei lässt. */
function kamera(dt: number, x: number, y: number): void {
  const a = auftrag!, [breit, hoch, vorn] = AUSSCHNITT[a.handlung], g = Math.max(0.62, FIGUREN[a.figur].hoehe / 1750), W = innerWidth, H = innerHeight;
  const frei = Math.max(60, feld.h - (feld.unten ?? 0)), k = welt.kamera, tan = Math.tan((k.fov * Math.PI) / 360);
  // Aus der Höhe fällt sie ins Bild, statt dass die Kamera mitspringt. Auf dem Mond rollt Adnaya in beide Richtungen
  const reitet = a.figur === 'adnaya' && a.handlung === 'strahl', zx = x + (reitet ? 0 : vorn * g), zy = Math.min(1.4, Math.max(-1, y)) * (a.handlung === 'spur' ? 1 : 0.35) + hoch * g * 0.42;
  // Springt die Figur zum Anfang zurück, springt die Kamera mit
  if (Math.abs(blick.x - zx) > 2.5 || blick.y < -50) blick.set(zx, zy, 0);
  else { const f = 1 - Math.exp(-dt * 7); blick.x += (zx - blick.x) * f; blick.y += (zy - blick.y) * f; }
  const weit = Math.max((hoch * g * H) / frei, (breit * g * H) / feld.b) / 2 / tan / sicht.nah;
  auge.set(Math.sin(sicht.seite) * Math.cos(sicht.hoch), Math.sin(sicht.hoch), Math.cos(sicht.seite) * Math.cos(sicht.hoch)).multiplyScalar(weit).add(blick);
  k.setViewOffset(W, H, W / 2 - (feld.x + feld.b / 2) - sicht.x, H / 2 - (feld.y + frei / 2) - sicht.y, W, H);
  welt.fest = { auge, ziel: blick };
}

let letztes = 0;
function schleife(t: number): void {
  requestAnimationFrame(schleife);
  const dt = Math.min(0.1, (t - letztes) / 1000 || 0);
  letztes = t;
  if (ruht || !auftrag || !vor) return;
  const a = auftrag, treffer = a.handlung === 'treffer', platz = `${a.figur} ${a.code} ${treffer}`;
  // Der andere ist nur beim Treffer zu sehen
  if (aufBuehne !== platz) { aufBuehne = platz; welt.starte(treffer ? 2 : 1, vor.figuren, [0, 1], 'dachgarten', [0, 0], [a.code, '']); }
  if (welt.skinLaedt) return;
  welt.tilda.setzeStile(a.stile);
  if (!laeuft && dauernd && (warte -= dt) <= 0) starte(nr + 1);
  let davor = vor.staende[stelle]!;
  if (laeuft) {
    rest += dt * JE_SEKUNDE;
    while (rest >= 1) {
      rest--;
      if (stelle >= vor.staende.length - 1) { laeuft = false; stelle = 0; rest = 1; davor = vor.staende[0]!; break; }
      davor = vor.staende[stelle++]!;
      melde(vor.ereignisse[stelle]!, treffer);
    }
  }
  const neu = vor.staende[stelle]!, k = neu.kaempfer[0]!;
  kamera(dt, k.x / 1000, k.y / 1000);
  welt.zeichne(dt, davor, neu, laeuft ? rest : 1, laeuft);
  if (!gezeigt) { gezeigt = true; parent.postMessage('vorfuehrung-bereit', location.origin); }
}
function melde(alle: readonly Ereignis[], treffer: boolean): void {
  const eigen = treffer && auftrag!.treffer !== 'A';
  const da = alle.filter((e) => {
    if (eigen && e.art === 'treffer') { wirkung!.treffer(auftrag!.treffer, e.x / 1000, e.y / 1000, einstellungen.ruhig); return false; }
    return treffer || !('wer' in e) || e.wer === 0;
  });
  if (da.length) welt.ereignisse(da, vor!.staende[stelle]!);
}

addEventListener('resize', () => welt.passeAn());
async function los(): Promise<void> {
  // Nur hier im Rahmen, nichts davon wird gespeichert: Die gezeigte Figur lädt zuerst
  const f = new URLSearchParams(location.search).get('figur') as Wahl;
  if (f in FIGUREN) einstellungen.figuren = [f, f === 'onno' ? 'tilda' : 'onno'];
  einstellungen.skin = {};
  await welt.lade(() => { /* der Editor zeigt solange die ruhende Figur */ });
  wirkung = new Wirkung(welt.funken);
  requestAnimationFrame(schleife);
}
los().catch((f: unknown) => { console.error(f); parent.postMessage('vorfuehrung-fehlt', location.origin); });
