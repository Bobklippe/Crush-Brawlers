import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './stil.css';
import { haltAktuell, installierKnopf, pruefeFassung } from './aktuell';
import { STANDPLATZ } from './bild/kamerafahrt';
import { HEIMAT, Welt } from './bild/welt';
import { flaechen } from './bild/figur';
import { Controller } from './eingabe/controller';
import { Tastatur } from './eingabe/tastatur';
import { TouchGamepad } from './eingabe/touch';
import { Oberflaeche, vollbild, type Modus } from './oberflaeche';
import { denke } from './regeln/computer';
import { neueUebung, uebe, werteAus } from './regeln/uebung';
import { beobachte, neuesGedaechtnis } from './regeln/lernen';
import { beiAenderung, WAHL, einstellungen, STAERKEN, type Wahl } from './einstellungen';
import { gueltigerRing } from './ringe';
import { gleicheAb, skinCode } from './skins';
import { kamAusEditor } from './sammlung';
import { fotografiere, macheKoepfe } from './skinfoto';
import { meldungen } from './netz/meldungen';
import { Geschehen } from './klang/geschehen';
import { ton, type Kampfstueck } from './klang/ton';
import { ANLEITUNGEN } from './anleitung';
import { einsetzen } from './namen';
import { konto } from './netz/konto';
import { SERVER } from './netz/adresse';
import { merktTeam } from './clan';
import { merkeKampf, Schreiber } from './mitschnitt';
import { Gleichlauf } from './netz/gleichlauf';
import { freunde } from './netz/freunde';
import { Spielraum, type Start } from './netz/spielraum';
import { Lobby, nameVon, wertText, Post } from './lobby';
import { SPIELERFARBEN } from './farben';
import { schaufarben, schaunamen } from './schau';
import { istRaum, neuerRaum } from './netz/verbindung';
import { GREIFER } from './regeln/greifer';
import { daemmert, graut, istNacht, Spuk, spukzeit } from './regeln/burg';
import { neigung, Teil, teilVon } from './regeln/traeger';
import { SCHWEBEN } from './regeln/traummond';
import { ARENEN, DACHGARTEN, type Arena, type ArenaName, zerteilt } from './regeln/arena';
import { stelle } from './regeln/leuchtturm';
import { KEINE_EINGABE, kopiere, Lage, neuesSpiel, Phase, plaetze, rechneSchritt, verbuendet, type Eingabe, type Ereignis, type Zustand } from './regeln/spiel';
import { FIGUREN, KAMPF, SCHRITTE_PRO_SEKUNDE, SPIELTEMPO, SUPER, type FigurWerte } from './regeln/werte';
import { text } from './texte';
import { Vorspann } from './vorspann';

const SCHRITT = 1 / SCHRITTE_PRO_SEKUNDE;
const spielfeld = document.querySelector<HTMLElement>('#spiel')!;
const flaeche = document.querySelector<HTMLCanvasElement>('#bild')!;

const vorspann = new Vorspann(spielfeld);
let welt: Welt | null = null;
/** Spiel verlassen, aber das Fenster durfte nicht zugehen: Nichts rechnet oder klingt mehr. */
let ruht = false;
const lobby = new Lobby({ verlasse: zumTitel, anmelden: () => oberflaeche.oeffneRangliste(), vollbild: vollbildBeiFinger, umkleide: () => oberflaeche.zeigeUmkleide(), gefunden: (code) => { betrete(code, true); oberflaeche.zeigeRaum(true); } });
const post = new Post({ beitreten: (code) => { zumTitel(); betrete(code); }, clan: () => oberflaeche.oeffneClan() });
const oberflaeche = new Oberflaeche(spielfeld, lobby.el, () => welt?.neueStufe(), starte, zumTitel, {
  drehe: (weg, dt) => welt?.dreheHeld(weg, dt),
  hebe: (weg) => welt?.lupe.hebe(weg),
  zoome: (mal, wo) => welt?.lupe.zoome(mal, wo),
  springe: (wo) => welt?.lupe.springe(wo),
  ganz: () => welt?.lupe.zurueck(),
  oeffne: () => betrete(neuerRaum()),
  verlasse: verlasseRaum,
  zurueck: zurLobby,
  /** Den eben beendeten Kampf ansehen, solange der Rückblick ein Werkzeug des Teams ist. */
  get rueckblick() { return merktTeam() && modus !== 'ueben' ? () => { schreibeWeg(); void gemerkt.finally(() => { location.href = 'arena.html?rueckblick'; }); } : null; },
  seiteZurueck: () => lobby.seiteZurueck(),
  ruhe: (an) => { ruht = an; if (an && raum) verlasseRaum(); ton.ruhe(an); },
  konto: () => { freunde.richteEin(); raum?.meldeDich(); },
  // Neues Kürzel: Auch die Lobby soll es zeigen
  clanNeu: () => { raum?.meldeDich(); if (konto.angemeldet) void konto.lade().catch(() => undefined); },
});
spielfeld.append(post.el);
const touch = new TouchGamepad(spielfeld);
oberflaeche.stickplatz = touch;
oberflaeche.neuStarten = () => { if (modus !== 'online') starte(modus, true); };
const ohneTouch = (geraet: 'tastatur' | 'controller') => () => { touch.zeige(false); oberflaeche.geraet = geraet; };
const tastatur = new Tastatur(ohneTouch('tastatur'));
const controller = new Controller(ohneTouch('controller'));

document.addEventListener('click', (e) => { if (e.target instanceof Element && e.target.closest('button, select, input[type=checkbox]')) ton.spiele('klick'); }, { capture: true });

// Der Browser soll im Spiel nicht dazwischenfunken
for (const n of ['contextmenu', 'selectstart', 'gesturestart', 'dblclick']) {
  document.addEventListener(n, (e) => { if (!(e.target instanceof HTMLElement && e.target.closest('.menue'))) e.preventDefault(); });
}
document.addEventListener('touchmove', (e) => { if (!(e.target instanceof HTMLElement && e.target.closest('.menue'))) e.preventDefault(); }, { passive: false });
let mitFinger = false;
spielfeld.addEventListener('pointerdown', (e) => {
  mitFinger = e.pointerType === 'touch';
  if (mitFinger) oberflaeche.geraet = 'finger';
  if (mitFinger && laeuft && modus !== 'zuschauen' && !oberflaeche.waehlt) touch.zeige(true);
}, { capture: true });

let laeuft = false;
haltAktuell(() => !laeuft && !document.querySelector('.wunschliste[open]'));
installierKnopf(spielfeld.querySelector<HTMLElement>('.titel')!);
let modus: Modus = 'ueben';
/** Damit der Computer nicht in jeder Runde dasselbe tut. */
let laune = 0;
/** Was der Computer in dieser Runde über dich gelernt hat. */
let gedaechtnis = neuesGedaechtnis();
/** Für mehrere Computer auf einmal: „Nur Computer“, sonst nur zum Prüfen. */
let helfer = SPIELERFARBEN.map(() => neuesGedaechtnis());
let uebung = neueUebung();
let zeitlupe = 0;
/** Zuletzt angesagte Zahl vor dem Kampf. */
let gezaehlt = 0;
let ausgeteilt: number[] = [];
let endeGezeigt = false;
let arena: Arena = DACHGARTEN;
let jetzt: Zustand = neuesSpiel(arena, 20260101);
titelbild(jetzt);
let davor: Zustand = kopiere(jetzt);
let rest = 0;
let letzte = 0;
let werte: FigurWerte[] = [FIGUREN[einstellungen.figuren[0]]];
/** Online-Spiel: Warteraum, laufende Runde und eigener Platz. */
let raum: Spielraum | null = null;
let gleich: Gleichlauf | null = null;
/** Schreibt den laufenden Kampf für den Rückblick mit. */
let schreiber: Schreiber | null = null, gemerkt: Promise<void> = Promise.resolve();
function schreibeWeg(): void {
  const k = schreiber?.kampf();
  schreiber = null;
  if (k) gemerkt = merkeKampf(k).catch(() => undefined);
}
function schreibeMit(s: number, e: readonly Eingabe[], z: Zustand): void {
  schreiber?.schritt(s, e, z);
  if (schreiber?.fertig) schreibeWeg();
}
let ich = 0;
let stockt = 0;
let paketPause = 0;
let namen: string[] = [];
/** Nach einer Berichtigung gleiten die Figuren an die richtige Stelle, statt zu springen. */
const versatz = SPIELERFARBEN.map(() => ({ x: 0, y: 0 }));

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
  if (modus === 'zuschauen') return jetzt.kaempfer.map((_, i) => denke(jetzt, i, arena, laune + i, helfer[i]!, werte[i], werte));
  // Ein einzelner Controller gehört zu zweit dem zweiten Spieler
  if (modus === 'zwei') return pads.length > 1 ? [zusammen(links, finger, pads[0]), zusammen(rechts, pads[1])] : [zusammen(links, finger), zusammen(rechts, pads[0])];
  if (jetzt.kaempfer.length > 2) return jetzt.kaempfer.map((_, i) => (i ? denke(jetzt, i, arena, laune + i, helfer[i]!, werte[i], werte) : zusammen(links, rechts, finger, ...pads)));
  return [zusammen(links, rechts, finger, ...pads), modus === 'computer' ? denke(jetzt, 1, arena, laune, gedaechtnis, werte[1], werte) : uebe(uebung, jetzt, arena, laune, gedaechtnis, werte[1], werte)];
}

/** Rechnet probeweise voraus: Beendet dieser Treffer die Runde? Dann gibt es Zeitlupe und Nahaufnahme. */
function entscheidend(e: Ereignis): boolean {
  if (e.art !== 'treffer' || e.wucht < 250 || modus === 'ueben' || jetzt.kaempfer[e.wer]?.leben !== 1) return false;
  const probe = kopiere(jetzt);
  const k = probe.kaempfer[e.wer]!;
  for (let i = 0; i < 110; i++) {
    const fliegt = k.lage === Lage.Getroffen;
    if (rechneSchritt(probe, [], arena, werte).some((x) => x.art === 'hinaus' && x.wer === e.wer)) return fliegt;
    if (!fliegt) return false;
  }
  return false;
}

const geschehen = new Geschehen();
const wieFigur = (i: number): Wahl => WAHL.find((f) => FIGUREN[f] === werte[i]) ?? 'tilda';
/** Alles, was in den Regeln passiert, sieht und hört man. */
function geschieht(liste: readonly Ereignis[], z: Zustand): void {
  welt?.ereignisse(liste, z);
  if (laeuft) geschehen.hoere(liste, z, wieFigur);
}

const STUECKE: Record<ArenaName, Kampfstueck> = { dachgarten: 'dach', leuchtturm: 'turm', traummond: 'mond', traeger: 'traeger', burgruine: 'burg' };
/** Holt Bild und Musik der nächsten Arena, solange noch niemand kämpft. */
function bereiteArena(ort: ArenaName): void {
  welt?.bereite(ort);
  void ton.halteBereit(STUECKE[ort] ?? 'dach');
}
/** So lange wartet eine Runde höchstens auf ihre Klänge, danach beginnt sie ohne. Online wirft die Lobby erst nach 15 Sekunden jemanden hinaus. */
const TONGEDULD = 8000;
let tonBis = 0;
/** Der Kampf steht noch, weil Musik oder Geräusche fehlen. Online warten die anderen dabei von selbst mit. */
function wartetAufTon(): boolean {
  if (!tonBis || !laeuft) return false;
  if (performance.now() < tonBis && !ton.hat(STUECKE[arena.name])) { oberflaeche.netzHinweis(text('klangLaedt')); return true; }
  tonBis = 0;
  oberflaeche.netzHinweis(null);
  return false;
}

/** Schlagzeug, Bass und Streicher, ohne die wilden Spuren. */
const MENUEHITZE = 0.36;
/** Jede Arena hat ihr Lied. Im Menü (Heimat der eigenen Figur) und beim Üben spielt es ruhig, im Kampf treibend, zum Siegerruf ist Stille. */
function toene(dt: number, steht: boolean): void {
  const kampf = laeuft && modus !== 'ueben';
  ton.spieleMusik(vorspann.zeigtFilm ? null : kampf && jetzt.phase === Phase.Vorbei ? null : STUECKE[arena.name], !laeuft);
  if (!laeuft) ton.hitze(MENUEHITZE);
  ton.schwebe(kampf && !!arena.mond && jetzt.schwebeLage === 2);
  ton.nacht(laeuft && !!arena.burg && istNacht(jetzt));
  ton.daempfe(kampf && (steht || zeitlupe > 0));
  if (laeuft && !steht && arena.dreht) geschehen.meer(dt);
  if (laeuft && !steht && arena.burg) geschehen.burg(dt, istNacht(jetzt));
  if (laeuft && !steht && arena.mond) geschehen.mond(dt);
  if (laeuft && !steht) geschehen.begleite(jetzt, (i) => werte[i]!.rauswurfAb, wieFigur, kampf, dt * SPIELTEMPO / 100, (i) => welt?.waffenglut(i) ?? 0);
}

/** Treffer spürt man am Handy auch in der Hand, eigene Schmerzen stärker als ausgeteilte. */
function ruettle(e: Ereignis): void {
  if (!mitFinger || einstellungen.ruhig || !touch.sichtbar || e.art !== 'treffer') return;
  const kraft = Math.min(1, e.wucht / 560);
  if (e.wer !== ich && e.von !== ich) return;
  try { navigator.vibrate?.(Math.round(e.wer === ich ? 22 + kraft * 60 : 12 + kraft * 28)); } catch { /* nicht jedes Gerät kann das */ }
}

/** Handy hochkant: Man sieht nur den Hinweis zum Drehen, also steht der Kampf so lange still. */
const hochkant = matchMedia('(orientation: portrait) and (pointer: coarse)');
let atempause = 0;
// App gewechselt oder Bildschirm aus: Beim Zurückkommen wartet das Menü, statt dass man schon verprügelt wird
document.addEventListener('visibilitychange', () => {
  if (document.hidden && laeuft && modus !== 'online' && !oberflaeche.waehlt && !endeGezeigt) oberflaeche.oeffne();
});

/** Eigene Eingabe im Online-Kampf. Das Menü hält ihn nicht an, die Figur steht dann nur still. */
function onlineEingabe(): Eingabe {
  const [links, rechts] = tastatur.lies(), finger = touch.lies(), pads = controller.lies();
  return oberflaeche.offen || hochkant.matches ? KEINE_EINGABE : zusammen(links, rechts, finger, ...pads);
}

/** Zeigt, was endgültig passiert ist: Rauswurf, Ende und Schadenszähler. */
function zeigeSicheres(liste: readonly Ereignis[]): void {
  for (const x of liste) {
    // Vom Blitz getroffen: `von` ist man dann selbst, das zählt für niemanden
    if ((x.art === 'treffer' || x.art === 'griffstoss') && x.von !== x.wer) ausgeteilt[x.von] = (ausgeteilt[x.von] ?? 0) + x.schaden;
    if (x.art === 'hinaus') geschieht([x], jetzt);
    if (x.art === 'vorbei') { raum?.meldeEnde(plaetze(jetzt)); schreiber?.entschieden(); }
    if (x.art === 'vorbei') { geschieht([x], jetzt); oberflaeche.rufe(text('vorbei'), true); }
  }
}
function zeigeSofort(liste: readonly Ereignis[]): void {
  geschieht(liste, jetzt);
  for (const x of liste) {
    ruettle(x);
    if (x.art === 'kampf') oberflaeche.rufe(text('los'));
  }
}

/** Ein Bild im Online-Kampf: berichtigen, weiterrechnen, eigene Eingaben schicken. */
function onlineBild(dt: number): void {
  const g = gleich;
  if (!g || !raum) return;
  const vorher = g.jetzt.kaempfer.map((k) => ({ x: k.x, y: k.y }));
  const m = g.berichtige();
  g.jetzt.kaempfer.forEach((k, i) => {
    const v = versatz[i]!, dx = vorher[i]!.x - k.x, dy = vorher[i]!.y - k.y, bleibt = Math.exp(-dt * 16);
    const nah = Math.abs(dx) + Math.abs(dy) < 2500;
    v.x = (v.x + (nah ? dx : 0)) * bleibt;
    v.y = (v.y + (nah ? dy : 0)) * bleibt;
  });
  ({ jetzt, davor } = g);
  zeigeSofort(m.sofort);
  zeigeSicheres(m.sicher);
  rest = Math.min(rest + dt * (SPIELTEMPO / 100) * g.tempo, SCHRITT * 8);
  let neu = false;
  while (rest >= SCHRITT) {
    if (!g.kannVor) { rest = SCHRITT * 0.999; break; }
    const e = g.vor(onlineEingabe());
    ({ jetzt, davor } = g);
    zeigeSofort(e);
    rest -= SCHRITT;
    neu = true;
  }
  paketPause += dt;
  if (neu || paketPause > 0.05) {
    jetzt.kaempfer.forEach((_, i) => { if (i !== ich) raum!.sende(i, g.paket(i)); });
    raum.schub();
    paketPause = 0;
  }
  stockt = neu ? 0 : stockt + dt;
  if (jetzt.phase !== Phase.Vorbei) schliesseAus(g);
  if (endeGezeigt) return;
  const w = g.wartetAuf;
  if (g.auseinander) onlineEnde('netzAuseinander');
  else if (stockt > 40) onlineEnde('netzWeg');
  else if (stockt > 0.7) oberflaeche.netzHinweis(w < 0 ? text('netzWartet') : einsetzen(text('netzWartetAuf'), namen[w]!));
  else oberflaeche.netzHinweis(performance.now() < meldungBis ? meldung : null);
}
let meldung = '';
let meldungBis = 0;
const gemeldet = new Set<number>();
/**
 * Wer die Lobby verlässt oder viel zu lange stumm bleibt, scheidet aus. Damit das bei allen im selben Schritt passiert,
 * legt es der erste noch Anwesende fest. Der Server lässt nur eine Festlegung gelten und schickt sie an alle.
 */
function schliesseAus(g: Gleichlauf): void {
  const r = raum;
  if (!r?.stand || !r.kampf) return;
  const stumm = stockt > 15 ? g.wartetAuf : -1;
  const fehlt = jetzt.kaempfer.map((_, i) => i).filter((i) => i !== ich && !g.istWeg(i) && (!r.dabei(i) || i === stumm));
  if (!fehlt.length || jetzt.kaempfer.some((_, i) => i < ich && !g.istWeg(i) && !fehlt.includes(i) && r.dabei(i)?.da)) return;
  for (const i of fehlt) {
    if (gemeldet.has(i)) continue;
    const x = g.schliesseAus(i);
    if (!x) continue;
    gemeldet.add(i);
    r.sage({ art: '#ausstieg', kampf: r.kampf.startwert, ...x });
  }
}

/** Der Kampf bricht für uns ab. Die Lobby bleibt. */
function onlineEnde(grund: 'netzWeg' | 'netzAuseinander'): void {
  endeGezeigt = true;
  raum?.meldeEnde(null);
  oberflaeche.geschafft(grund, SPIELERFARBEN[0], [], 'online');
  touch.zeige(false);
}

function zeigeLobby(): void {
  const r = raum;
  if (!r) return;
  lobby.zeige(r);
  if (r.stand?.karte && !laeuft) bereiteArena(r.stand.karte as ArenaName);
  if (r.stand?.leute.some((m) => m.fassung !== r.ich?.fassung) && !laeuft) void pruefeFassung(() => !laeuft);
  if (laeuft) { if (endeGezeigt && modus === 'online' && r.punkte) oberflaeche.zeigePunkte(r.punkte); } else oberflaeche.zeigeRaum(!!r.zu);
}

function merkeRaum(code: string | null): void {
  const u = new URL(location.href);
  if (code) u.searchParams.set('raum', code); else u.searchParams.delete('raum');
  history.replaceState(null, '', u);
}
function betrete(code: string, schnell = false): void {
  raum?.verlasse();
  merkeRaum(code);
  raum = new Spielraum(code, schnell, {
    aendert: zeigeLobby,
    start: starteOnline,
    paket: (platz, p) => { gleich?.empfange(platz, p); },
    ausstieg: (x) => {
      if (x.wer === ich) { if (laeuft && !endeGezeigt) onlineEnde('netzWeg'); return; }
      if (gleich?.scheide(x)) { meldung = einsetzen(text('gegangen'), namen[x.wer]!); meldungBis = performance.now() + 3500; }
    },
    chat: (z) => lobby.chatte(z),
    hinweis: (n) => lobby.hinweis(einsetzen(text(({ kroneNein: 'kroneAbgelehnt', absage: 'absageVon', neuerChef: 'neuerAnfuehrer', stimme: 'stimmtFuer', entschieden: raum?.stand?.chef === raum?.stand?.ich ? 'hatBestimmt' : 'hatEntschieden' } as const)[n.was]), nameVon(n.name, n.sitz), 'wert' in n ? wertText(n.wert) : '')),
  });
  zeigeLobby();
}
function verlasseRaum(): void {
  lobby.sucheEnde();
  raum?.verlasse();
  raum = gleich = null;
  ich = 0;
  merkeRaum(null);
}
/** Vollbild erlaubt der Browser nur direkt beim Antippen. */
function vollbildBeiFinger(): void { if (mitFinger && matchMedia('(pointer: coarse)').matches) void vollbild(); }

/** Nach dem Kampf zurück zu den anderen. */
function zurLobby(): void {
  if (!raum) return zumTitel();
  gleich = null;
  zeigeTitelbild();
  raum.sage({ art: '#zurueck' });
  zeigeLobby();
}

function starteOnline(s: Start, platz: number): void {
  if (!welt || platz < 0) return;
  lobby.schliesse();
  neueRunde('online', s.startwert, s.figuren.length, s.figuren, { leben: s.leben, teams: s.teams, wind: !!s.wind, karte: s.karte });
  ich = platz;
  jetzt.kombosImmer = s.kombosImmer;
  gleich = new Gleichlauf(platz, s.runde, jetzt, arena, werte);
  stockt = paketPause = meldungBis = 0;
  gemeldet.clear();
  for (const v of versatz) v.x = v.y = 0;
  laeuft = true;
  namen = s.namen.map((n, i) => nameVon(n, s.sitze[i]!));
  const farben = s.modus === 'teams' ? s.teams : s.figuren.map((_, i) => i);
  oberflaeche.spielt('online', s.figuren, platz, { namen, clans: s.clans, farben, leben: s.leben, kleider: s.kleider ?? [], skins: s.skins ?? [] });
  welt.starte(s.figuren.length, s.figuren, farben, arena.name, s.kleider ?? [], s.skins ?? [], s.ringe ?? []);
  schreiber = new Schreiber({ id: Date.now(), ort: arena.name, figuren: [...s.figuren], namen: [...namen], farben: [...farben], kleider: s.figuren.map((_, i) => s.kleider?.[i] ?? 0), skins: s.figuren.map((_, i) => s.skins?.[i] ?? ''), ringe: s.figuren.map((_, i) => gueltigerRing(s.ringe?.[i])), start: s.startwert, regeln: { leben: s.leben, teams: [...s.teams], wind: !!s.wind } });
  gleich.fest = schreibeMit;
  if (mitFinger) touch.zeige(true);
}

function rechne(e: readonly Eingabe[]): void {
  jetzt.kombosImmer = einstellungen.kombosImmer ? 1 : 0;
  // Beim Üben bleibt es windstill, sonst wären die Kombos Glückssache. Die Flut kommt auch dort, den Weg nach oben will man ja üben.
  jetzt.windAn = einstellungen.wind && (modus !== 'ueben' || zerteilt(arena)) && jetzt.kaempfer.length > 1 ? 1 : 0;
  davor = kopiere(jetzt);
  if (!laeuft) return rechneTitel();
  schreibeMit(jetzt.schritt, e, davor);
  const ereignisse = rechneSchritt(jetzt, e, arena, werte);
  if (modus === 'ueben') werteAus(uebung, davor, jetzt, ereignisse);
  if (modus === 'computer' || (modus === 'ueben' && uebung.verhalten === 'kaempft')) beobachte(gedaechtnis, jetzt, ereignisse, 1);
  if (modus === 'zuschauen') jetzt.kaempfer.forEach((_, i) => beobachte(helfer[i]!, jetzt, ereignisse, i));
  geschieht(ereignisse, jetzt);
  for (const x of ereignisse) {
    ruettle(x);
    if (x.art === 'kampf') oberflaeche.rufe(text('los'));
    if (x.art === 'vorbei') { oberflaeche.rufe(text('vorbei'), true); schreiber?.entschieden(); }
    if (x.art !== 'treffer' && x.art !== 'griffstoss') continue;
    if (x.von !== x.wer) ausgeteilt[x.von] = (ausgeteilt[x.von] ?? 0) + x.schaden;
    if (x.art === 'treffer' && entscheidend(x)) {
      zeitlupe = 0.95;
      welt?.finale(x.x, x.y);
    }
  }
}

/** Zahlen, Rufe und Siegerbild passend zum Spielstand. */
function zeigeStand(dt = 1 / 60): void {
  if (!welt || !laeuft) return;
  if (modus === 'ueben') oberflaeche.kombo(uebung);
  oberflaeche.stand(jetzt.kaempfer);
  const voll = (i: number) => (jetzt.kaempfer[i]?.super ?? 0) >= SUPER.voll, meins = voll(modus === 'online' ? ich : 0);
  tastatur.superBereit = [meins, modus === 'zwei' ? voll(1) : meins];
  touch.setzeSuper(meins);
  if (arena.dreht) oberflaeche.wind(jetzt.flutLage === 2 && jetzt.flutRest < 200 ? 0 : jetzt.flutLage, jetzt.flutRichtung, 'flut');
  else if (arena.mond) {
    const s = jetzt.schwebeLage, endet = s === 2 && jetzt.schwebeRest <= SCHWEBEN.zurueck;
    oberflaeche.wind(endet ? 1 : s, endet ? -1 : 1, endet ? 'schwebe3' : s === 2 ? 'schwebe2' : 'schwebe1');
  } else if (arena.schiff) {
    const t = teilVon(jetzt), s = jetzt.jaegerSeite, r = jetzt.ablaufRichtung;
    if (t === Teil.Anflug || t === Teil.Landet) oberflaeche.wind(1, s, 'schiffLandet');
    else if (t === Teil.Zuendet || t === Teil.Startet) oberflaeche.wind(1, -s, 'schiffStartet');
    else if (t === Teil.SonneWarnt || t === Teil.Sonne) oberflaeche.wind(t === Teil.Sonne ? 2 : 1, -r, t === Teil.Sonne ? 'sonneBrennt' : 'sonneWarnt');
    else if (t === Teil.RollWarnt || t === Teil.Rollt) oberflaeche.wind(t === Teil.Rollt ? 2 : 1, neigung(jetzt) || r, t === Teil.Rollt ? 'rollt' : 'rollWarnt');
    else oberflaeche.wind(0, 1);
  } else if (arena.burg) {
    // Eine Zeile zur Zeit, das Dringendste zuerst
    const selbst = modus === 'online' ? jetzt.beute === ich : modus === 'zwei' || (modus !== 'zuschauen' && jetzt.beute === 0);
    const da = (s: number, bis: number) => { const t = spukzeit(jetzt, s); return t >= 0 && t < bis; };
    if (graut(jetzt)) oberflaeche.wind(2, -1, 'morgenNaht');
    else if (daemmert(jetzt)) oberflaeche.wind(1, 1, 'nachtNaht');
    else if (jetzt.beute >= 0) oberflaeche.wind(2, jetzt.dracheSeite, selbst ? 'dracheTraegt' : 'dracheHat');
    else if (jetzt.drache > 0 && jetzt.drache <= GREIFER.warnung) oberflaeche.wind(1, jetzt.dracheSeite, 'dracheNaht');
    else if (da(Spuk.Glocke, 480)) oberflaeche.wind(1, -1, 'glockeSchlaegt');
    else if (da(Spuk.Gift, 200)) oberflaeche.wind(1, 1, 'giftNaht');
    else if (da(Spuk.Besessen, 170)) oberflaeche.wind(1, 1, 'geistNaht');
    else if (da(Spuk.Haende, 170)) oberflaeche.wind(1, 1, 'haendeNahen');
    else oberflaeche.wind(0, 1);
  } else oberflaeche.wind(jetzt.windLage, jetzt.windRichtung);
  const orte = jetzt.kaempfer.map((_, i) => (jetzt.phase === Phase.Vorbei ? null : welt!.ueberKopf(i)));
  orte.forEach((o, i) => oberflaeche.schadensbalken(i, o, jetzt.kaempfer[i]!.prozent, werte[i]!.rauswurfAb));
  touch.setzeKralle(jetzt.beute >= 0 && jetzt.beute === (modus === 'online' ? ich : 0));
  oberflaeche.befreie(jetzt.beute >= 0 ? orte[jetzt.beute] ?? null : null, jetzt.befreit / GREIFER.voll, modus === 'online' ? jetzt.beute === ich : modus === 'zwei' || (modus !== 'zuschauen' && jetzt.beute === 0));
  // Stehen welche dicht zusammen, rücken die Namensschilder auseinander
  orte.forEach((a, i) => orte.slice(i + 1).forEach((b) => {
    const eng = a && b ? 0.09 - Math.abs(a.x - b.x) : 0;
    if (!a || !b || eng <= 0 || Math.abs(a.y - b.y) >= 0.08) return;
    const r = a.x <= b.x ? 1 : -1;
    a.x -= (r * eng) / 2;
    b.x += (r * eng) / 2;
  }));
  const nah = oberflaeche.fernsicht(jetzt, orte.length > 1 && jetzt.phase !== Phase.Vorbei ? { orte, plattformen: stelle(arena, jetzt).plattformen, grenze: arena.grenze, sicht: welt.sicht(), daumen: touch.freierBereich()?.oben ?? 1 } : null, dt);
  orte.forEach((o, i) => oberflaeche.marke(i, nah[i] ? null : o));
  if (jetzt.phase === Phase.Bereit) {
    const n = Math.ceil((KAMPF.bereitDauer - jetzt.phaseZeit) / (KAMPF.bereitDauer / 3));
    if (n >= 1 && n <= 3 && jetzt.phaseZeit > 0) {
      oberflaeche.rufe(String(n));
      if (n !== gezaehlt) ton.spiele('zaehl', { hoehe: 1 + (3 - n) * 0.06 });
      gezaehlt = n;
    }
  }
  if (jetzt.phase === Phase.Vorbei && jetzt.phaseZeit > 80 && !endeGezeigt) {
    endeGezeigt = true;
    ton.spiele('sieg');
    const s = jetzt.sieger;
    geschehen.jubel(s, s >= 0 ? wieFigur(s) : undefined);
    const sek = Math.round((jetzt.schritt - jetzt.phaseZeit - KAMPF.bereitDauer) / SCHRITTE_PRO_SEKUNDE / (SPIELTEMPO / 100));
    const dauer = [['dauer'], `${Math.floor(sek / 60)}:${String(sek % 60).padStart(2, '0')}`] as const;
    if (modus === 'online') {
      const teams = raum?.kampf?.modus === 'teams', meins = s >= 0 && verbuendet(jetzt, s, ich);
      const satz = s < 0 ? 'unentschieden' : teams ? (['siegRot', 'siegBlau', 'siegGelb'] as const)[jetzt.teams[s] ?? 0] ?? 'siegRot' : meins ? 'siegDu' : 'gewinnt';
      oberflaeche.geschafft(satz, SPIELERFARBEN[Math.max(0, teams ? jetzt.teams[s] ?? 0 : s)]!, [dauer, ...namen.map((n, i) => [`${text('ausgeteilt')} ${n}`, `${ausgeteilt[i] ?? 0}%`] as const)], modus, satz === 'gewinnt' ? namen[s] : '');
      zeigeLobby();
    } else if (modus === 'zuschauen') {
      const teams = einstellungen.schau.teams;
      const satz = s < 0 ? 'unentschieden' : teams ? (['siegRot', 'siegBlau', 'siegGelb'] as const)[jetzt.teams[s] ?? 0] ?? 'siegRot' : 'gewinnt';
      oberflaeche.geschafft(satz, SPIELERFARBEN[Math.max(0, teams ? jetzt.teams[s] ?? 0 : s)]!, [dauer, ...namen.map((n, i) => [`${text('ausgeteilt')} ${n}`, `${ausgeteilt[i] ?? 0}%`] as const)], modus, satz === 'gewinnt' ? namen[s] : '');
    } else {
      const satz = s < 0 ? 'unentschieden' : modus === 'zwei' ? (s === 0 ? 'sieg1' : 'sieg2') : s === 0 ? 'siegDu' : 'siegComputer';
      const wer = modus === 'zwei' ? (['spieler1', 'spieler2'] as const) : (['du', 'computer'] as const);
      oberflaeche.geschafft(satz, SPIELERFARBEN[Math.max(0, s)]!, [dauer, ...wer.map((n, i) => [['ausgeteilt', n], `${ausgeteilt[i] ?? 0}%`] as const)], modus);
    }
    touch.zeige(false);
  }
}

/** Controller bedient auch Titel und Siegerbild. */
let padDavor = 3;
function padMenue(): void {
  const e = zusammen(...controller.lies());
  const x = e.x > 60 ? 1 : e.x < -60 ? -1 : 0, y = x ? 0 : e.y < -60 ? 1 : e.y > 60 ? -1 : 0;
  const lage = (x || y * 2) + 3 + (e.tasten ? 8 : 0);
  if (lage === padDavor) return;
  if ((x || y) && (padDavor & 7) === 3) oberflaeche.wandere(x, y);
  if (e.tasten && !(padDavor & 8)) oberflaeche.druecke();
  padDavor = lage;
}

function bild(t: number): void {
  requestAnimationFrame(bild);
  const dt = Math.max(0, (t - letzte) / 1000);
  letzte = t;
  if (!welt || ruht) return;
  freunde.zeigeLage(laeuft && modus !== 'ueben' ? 'kampf' : raum ? 'lobby' : 'da');
  post.ruhe(laeuft && modus === 'online' && !endeGezeigt, laeuft);
  welt.frei = touch.freierBereich();
  welt.ich = !laeuft || modus === 'zwei' || modus === 'zuschauen' ? -1 : modus === 'online' ? ich : 0;
  welt.zuZweit = laeuft && modus === 'zwei';
  if (controller.start() && laeuft) { if (oberflaeche.pausiert) oberflaeche.schliessePause(); else if (!oberflaeche.waehlt) oberflaeche.oeffne(); }
  if (oberflaeche.waehlt && (!oberflaeche.offen || oberflaeche.pausiert)) padMenue();
  const tempo = (SPIELTEMPO / 100) * (laeuft && modus === 'ueben' ? uebung.tempo / 100 : laeuft && modus === 'zuschauen' ? oberflaeche.schautempo / 100 : 1) * (zeitlupe > 0 && !einstellungen.ruhig ? 0.16 : 1);
  oberflaeche.bildrate(dt, () => { const i = welt!.info(); return `${text(i.stufe)} ${i.pixel.join('×')}`; });
  if (hochkant.matches && laeuft && modus !== 'online') atempause = 0.7;
  else if (atempause > 0) atempause -= dt;
  const online = laeuft && modus === 'online';
  const wartet = wartetAufTon(), steht = !online && (oberflaeche.offen || atempause > 0 || wartet);
  if (online) { if (!wartet) onlineBild(dt); }
  else if (!steht) {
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
  welt.zeichne(dt, online ? verschoben(davor) : davor, online ? verschoben(jetzt) : jetzt, steht ? 1 : rest / SCHRITT, true, steht ? 0 : tempo);
  zeigeStand(dt);
  toene(dt, steht);
}

/** Kopie für die Anzeige, in der die Figuren noch zur berichtigten Stelle gleiten. */
function verschoben(z: Zustand): Zustand {
  if (versatz.every((v) => Math.abs(v.x) + Math.abs(v.y) < 1)) return z;
  return { ...z, kaempfer: z.kaempfer.map((k, i) => ({ ...k, x: k.x + versatz[i]!.x, y: k.y + versatz[i]!.y })) };
}

/** Im Hauptmenü steht die eigene Figur an einem festen Platz in ihrer Arena und atmet nur. */
function titelbild(z: Zustand, zeit = 0): void {
  z.kaempfer[0] = { ...neuesSpiel(DACHGARTEN, 1).kaempfer[0]!, x: STANDPLATZ[arena.name].x, y: STANDPLATZ[arena.name].y, blick: -1, zeit };
}
/** Die Arena dahinter lebt weiter, aber ohne die Figur: Sie zählt so lange als besiegt. */
function rechneTitel(): void {
  const zeit = jetzt.kaempfer[0]!.zeit + 1;
  Object.assign(jetzt.kaempfer[0]!, { leben: 0, lage: Lage.Besiegt, boden: -1 });
  const e = rechneSchritt(jetzt, [], arena, werte);
  titelbild(jetzt, zeit);
  welt?.ereignisse(e.filter((x) => x.wer !== 0), jetzt);
}

function neueRunde(m: Modus, startwert: number, anzahl = 2, paar: readonly Wahl[] = einstellungen.figuren, regeln: { leben?: number; teams?: readonly number[]; wind?: boolean; karte?: string } = {}): void {
  schreibeWeg();
  modus = m;
  tonBis = anzahl > 1 ? performance.now() + TONGEDULD : 0;
  // Im Hauptmenü die Heimat der eigenen Figur, sobald sie geladen ist
  arena = anzahl > 1 ? ARENEN[(regeln.karte ?? einstellungen.arena) as ArenaName] ?? DACHGARTEN : ARENEN[welt?.schauplatz ?? 'dachgarten'];
  // Auf dem Titelbild steht die eigene Figur
  werte = anzahl > 1 ? paar.map((f) => FIGUREN[f]) : [FIGUREN[einstellungen.figuren[0]]];
  laune = startwert;
  gedaechtnis = neuesGedaechtnis(einstellungen.gegner);
  // Nur gegen den Computer hängen auch die Gefahren am Schwierigkeitsgrad, sonst gilt die mittlere Härte
  jetzt = neuesSpiel(arena, startwert, anzahl, m === 'computer' ? { ...regeln, haerte: STAERKEN.indexOf(einstellungen.gegner) } : regeln);
  uebung = neueUebung(uebung);
  if (m === 'ueben') {
    jetzt.phase = Phase.Kampf;
    // Etwas links der Mitte, damit am Handy keine Taste die Übungsfigur verdeckt
    jetzt.kaempfer[0]!.x = -2700;
    if (jetzt.kaempfer[1]) jetzt.kaempfer[1].x = 400;
  }
  davor = kopiere(jetzt);
  rest = zeitlupe = 0;
  ausgeteilt = [];
  endeGezeigt = false;
  gezaehlt = 0;
  geschehen.neu();
}

function starte(m: Modus = 'ueben', vonVorn = false): void {
  if (!welt || (laeuft && !vonVorn && !oberflaeche.waehlt)) return;
  if (m === 'zuschauen') return starteSchau();
  const zuerst = !laeuft;
  neueRunde(m, (Date.now() & 0xfffff) + 1);
  laeuft = true;
  oberflaeche.spielt(m);
  if (m === 'ueben') oberflaeche.uebungsleiste(uebung, () => { neueRunde('ueben', laune); oberflaeche.uebungsleiste(uebung); });
  // Computer und Übungsfigur haben immer die Lichtwand
  const ringe = [einstellungen.ring, m === 'zwei' ? einstellungen.ring : 1];
  welt.starte(2, einstellungen.figuren, undefined, arena.name, [einstellungen.kleid[einstellungen.figuren[0]]], [skinCode(einstellungen.figuren[0])], ringe);
  if (m !== 'ueben') schreiber = new Schreiber({ id: Date.now(), ort: arena.name, figuren: [...einstellungen.figuren], namen: [], farben: [0, 1], kleider: [einstellungen.kleid[einstellungen.figuren[0]], 0], skins: [skinCode(einstellungen.figuren[0]), ''], ringe, start: laune, regeln: m === 'computer' ? { haerte: STAERKEN.indexOf(einstellungen.gegner) } : {} });
  if (mitFinger) {
    if (zuerst && matchMedia('(pointer: coarse)').matches) void vollbild();
    touch.zeige(true);
  }
}

/** Nur Computer: Alle denken selbst, die Kamera hält jeden im Bild. */
function starteSchau(): void {
  if (!welt) return;
  const s = einstellungen.schau, dabei = s.plaetze.slice(0, s.zahl), figuren = dabei.map((p) => p.figur), farben = schaufarben(s), leer = figuren.map(() => 0);
  const regeln = s.teams ? { teams: dabei.map((p) => p.team) } : {};
  const zuerst = !laeuft;
  neueRunde('zuschauen', (Date.now() & 0xfffff) + 1, figuren.length, figuren, regeln);
  helfer = dabei.map((p) => neuesGedaechtnis(p.staerke));
  namen = schaunamen(figuren.map((f) => text(ANLEITUNGEN[f].kurz)));
  laeuft = true;
  oberflaeche.spielt('zuschauen', figuren, -1, { namen, clans: [], farben, leben: 3, kleider: leer });
  welt.starte(figuren.length, figuren, farben, arena.name, leer, figuren.map(() => ''), figuren.map(() => 1));
  schreiber = new Schreiber({ id: Date.now(), ort: arena.name, figuren: [...figuren], namen: [...namen], farben, kleider: leer, skins: figuren.map(() => ''), ringe: figuren.map(() => 1), start: laune, regeln });
  touch.zeige(false);
  if (mitFinger && zuerst) vollbildBeiFinger();
}

function zumTitel(): void {
  if (!welt) return;
  if (raum) verlasseRaum();
  zeigeTitelbild();
}
function zeigeTitelbild(): void {
  if (!welt) return;
  laeuft = false;
  void pruefeFassung(() => !laeuft);
  welt.zumTitel();
  titelwelt();
  touch.zeige(false);
  oberflaeche.zeigeTitel();
  if (!raum) bereiteArena(einstellungen.arena);
}
function titelwelt(): void {
  neueRunde('ueben', 20260101, 1);
  titelbild(jetzt);
  davor = kopiere(jetzt);
}

// Neue Figur oder neues Design in der Sammlung: gleich auf dem Titelbild zeigen
let heldWar = '';
const heldIst = () => { const f = einstellungen.figuren[0]; return `${f} ${einstellungen.kleid[f]} ${skinCode(f)}`; };
beiAenderung(() => {
  if (!laeuft && !raum) bereiteArena(einstellungen.arena);
  if (heldWar === heldIst()) return;
  heldWar = heldIst();
  if (!laeuft) lobby.zieheUm();
  if (laeuft || !welt) return;
  werte = [FIGUREN[einstellungen.figuren[0]]];
  welt.zeigeHeld();
});

async function los(): Promise<void> {
  heldWar = heldIst();
  const w = new Welt(flaeche);
  // Klänge laden neben den Modellen her. Das Menü wartet auf beides, bei hängendem Netz aber nicht ewig auf den Ton
  let modelle = 0, klang = 0;
  const balken = () => oberflaeche.fortschritt(modelle * 0.85 + klang * 0.15);
  const tonDa = new Promise<void>((da) => { void ton.lade(STUECKE[HEIMAT[einstellungen.figuren[0]]], () => { klang = 1; balken(); da(); }); });
  await w.lade((t) => { modelle = t; balken(); });
  await Promise.race([tonDa, new Promise((r) => setTimeout(r, TONGEDULD * 2))]);
  welt = w;
  fotografiere((f, kleid, code, art) => w.foto(f, kleid, code, art));
  macheKoepfe(einstellungen.kleid);
  w.beiKulisse = () => { if (!laeuft) titelwelt(); };
  titelwelt();
  w.drachenlaut = (was, laut) => { if (laeuft) ton.spiele(was, { laut: laut * 0.8 }); };
  bereiteArena(einstellungen.arena);
  const frage = new URLSearchParams(location.search);
  const pruefen = frage.has('pruefen');
  if (frage.has('beobachten')) Object.assign(window, {
    lupe: () => ({ nah: w.lupe.nah, mitte: w.lupe.mitte, dreh: w.heldDreh }),
    gruppe: (n: number, art?: Wahl, ringe: number[] = []) => {
      const f = Array.from({ length: n }, (_, i): Wahl => art ?? WAHL[i % WAHL.length]!);
      helfer = helfer.map(() => neuesGedaechtnis('mittel'));
      neueRunde('computer', 77, n, f, { leben: 5 });
      laeuft = true;
      oberflaeche.spielt('online', f, 0, { namen: f.map((_, i) => `Spieler ${i + 1}`), clans: f.map((_, i) => (i % 3 ? { kuerzel: ['ABC', '=★→', 'Zx9'][i % 3]!, farbe: i, schrift: i % 6 } : null)), farben: f.map((_, i) => i), leben: 5, kleider: [] });
      w.starte(n, f, undefined, arena.name, undefined, undefined, ringe);
    }, wetter: (richtung = 1) => { Object.assign(jetzt, { windLage: 1, windRest: 1, windRichtung: richtung }); }, uhr: (uhr: number) => { Object.assign(jetzt, { windAn: 1, uhr }); }, ton: () => ton.info(), held: () => w.heldDreh, figur: (i = 0) => ({ ...jetzt.kaempfer[i] }), stelle: (i: number, w2: object) => { Object.assign(jetzt.kaempfer[i]!, w2); }, runde: () => ({ figuren: einstellungen.figuren, geschosse: jetzt.geschosse.length, phase: jetzt.phase, sieger: jetzt.sieger, gegner: gedaechtnis.stufe }), netz: () => ({ modus, laeuft, ich, schritt: jetzt.schritt, direkt: raum?.direkt, auseinander: gleich?.auseinander, stockt, zahl: jetzt.kaempfer.length, ringe: w.ringe.arten, lobby: raum?.stand }) });
  if (pruefen) {
    // Prüfmodus: Bilder und Messungen Schritt für Schritt, ohne echte Uhr
    Object.assign(window, {
      pruefung: {
        welt: w, starte, touch, orte: STANDPLATZ, flaechen: () => flaechen.jetzt,
        zustand: () => jetzt,
        denke: (wer: number) => denke(jetzt, wer, arena, laune, gedaechtnis, werte[wer], werte),
        stand: () => zeigeStand(),
        lauf(schritte: number, e: Partial<Eingabe> = {}, zeichnen = true, e2: Partial<Eingabe> = {}) {
          for (let i = 0; i < schritte; i++) {
            w.frei = touch.freierBereich();
            w.ich = modus === 'zwei' ? -1 : 0;
            w.zuZweit = modus === 'zwei';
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
  oberflaeche.geladen();
  const daheim = w.zeigeHeimat();
  await vorspann.bisMenue();
  // Beim ersten Bild steht die Figur schon in ihrer Arena, bei langsamem Netz kommt die etwas später nach
  await Promise.race([daheim, new Promise((r) => setTimeout(r, 4000))]);
  // Nach und nach alle Heimat-Arenen samt Lied, damit im Menü jeder Wechsel sofort klappt
  if (!pruefen) void w.waermeVor((ort) => ton.halteBereit(STUECKE[ort]));
  oberflaeche.bereit();
  if (kamAusEditor()) oberflaeche.zeigeSammlung();
  await meldungen.pruefe().catch(() => undefined);
  freunde.richteEin();
  // Eine Meldung wurde angetippt, während das Spiel schon offen war
  navigator.serviceWorker?.addEventListener('message', (e: MessageEvent<{ raum?: unknown }>) => {
    const c = typeof e.data?.raum === 'string' ? e.data.raum : null;
    if (SERVER && istRaum(c) && raum?.code !== c) { zumTitel(); betrete(c); }
  });
  if (konto.angemeldet) { void konto.lade().catch(() => undefined); void gleicheAb(); }
  const code = frage.get('raum');
  if (SERVER && istRaum(code)) betrete(code);
}

los().catch((e: unknown) => {
  console.error(e);
  oberflaeche.fehler();
});
