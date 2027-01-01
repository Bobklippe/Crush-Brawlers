/**
 * Arena-Editor: jede Arena in 3D ansehen, durch die Zeit spulen, Kämpfer hereinsetzen, Dinge einkreisen und zu jedem einen Wunsch schreiben.
 * Die Wünsche gehen als Post an Claude, mit allem, was nötig ist, um genau dieses Bild wieder herzustellen (`werkzeuge/arenawunsch.mjs`).
 */
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './arenaschau.css';
import { MOUSE, PerspectiveCamera, TOUCH, Vector3 } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { haltAktuell } from '../aktuell';
import { diktiert, mitMikrofon } from '../diktat';
import { Welt } from '../bild/welt';
import { bildnis } from '../bildnisse';
import { WAHL, type Wahl } from '../einstellungen';
import { SPIELERFARBEN } from '../farben';
import { entpacke, gemerkteKaempfe, type Kampf, packe } from '../mitschnitt';
import { Ablehnung, konto } from '../netz/konto';
import { ARENA_WAHL, type ArenaName } from '../regeln/arena';
import { type Ereignis, kopiere, type Zustand } from '../regeln/spiel';
import { FIGUREN } from '../regeln/werte';
import { amMenue, GRIFF, MENUE, ziehgriff } from '../werkbank';
import { Band, flaechen, JE_SEKUNDE, type Kampfzeit, LAENGSTENS } from './band';

interface Wunsch {
  nr: number;
  ort: ArenaName;
  /** Schritt auf dem Zeitband. */
  zeit: number;
  figuren: Wahl[];
  kaempfe: Kampfzeit[];
  /** Kamera: Auge und Ziel. */
  auge: number[];
  ziel: number[];
  /** Kreis als Punkte im Raum, je drei Zahlen. So klebt er am Gegenstand, auch wenn man die Ansicht dreht. */
  kreis: number[];
  erkannt: string;
  bild: string;
  text: string;
  gesendet?: boolean;
  /** Aus dem Rückblick: der Kampf auf diesem Gerät und, wenn er schon abgeschickt ist, seine Nummer auf dem Server. */
  film?: number;
  filmNr?: number;
}

const HOECHSTENS = 8, SPEICHER = 'arenaschau', schau = document.querySelector<HTMLElement>('#schau')!;
const ORTSNAMEN: Record<ArenaName, string> = { dachgarten: 'Dachgarten', leuchtturm: 'Leuchtturm', traummond: 'Traummond', traeger: 'Trägerschiff', burgruine: 'Burgruine' };
const name = (o: ArenaName) => ORTSNAMEN[o];
const ANZEIGE: Record<Wahl, string> = { tilda: 'Tilda', onno: 'Onno', adnaya: 'Adnaya', kai: 'Beepbob', sojina: 'Sojina' };

schau.innerHTML = `
  <div class="buehne"><canvas id="bild"></canvas><canvas id="striche"></canvas>
    <p class="tipp"></p><p class="jetzt" role="status"></p><p class="laden">Die Arena wird aufgebaut …</p>
    <div class="kopf"><header><h1>Arena-Editor</h1></header>
      <div class="werkzeug"><button data-tu="kreisen">Einkreisen</button><button data-tu="kamera">Spielkamera</button><button data-tu="uebersicht">Ganze Arena</button><button data-tu="flaechen">Flächen zeigen</button></div></div></div>
  <section class="zeit" aria-label="Zeit">
    <div class="balken"><div class="streifen"></div><input type="range" min="0" step="1" value="0" aria-label="Zeitpunkt" /></div>
    <div class="reihe">${MENUE('Arena', ARENA_WAHL.map((o) => [o, name(o)]))}<button data-tu="spielen" class="haupt"></button>
      <button data-tu="langsam">Zeitlupe</button><button data-tu="kampf">Kämpfen lassen</button><select class="sprung" aria-label="Zu einer Gefahr springen"></select><span class="schritt"><button data-tu="zurueck" title="Ein Bild zurück" aria-label="Ein Bild zurück">◀</button><button data-tu="vor" title="Ein Bild vor" aria-label="Ein Bild vor">▶</button></span><span class="uhr"></span></div>
  </section>
  <aside>${GRIFF}<div class="innen">
    <div><h2>Kämpfer</h2><div class="figuren neu">${WAHL.map((f) => `<button data-neu="${f}" style="background-image:${bildnis(f).replace(/"/g, '&quot;')}" title="${ANZEIGE[f]} hereinsetzen" aria-label="${ANZEIGE[f]} hereinsetzen"></button>`).join('')}</div>
      <div class="figuren da"></div><p class="leise ohne">Tippe eine Figur an, sie erscheint in der Arena. Bis zu acht, auch mehrmals dieselbe.</p><p class="leise wer"></p></div>
    <div class="wuensche"></div>
    <div class="unten"><p class="leise melde" role="status"></p><button data-tu="senden" class="haupt">In die Wunschliste legen</button><button data-tu="kopieren">Als Text kopieren</button></div>
  </div></aside>`;

const $ = <T extends HTMLElement>(s: string) => schau.querySelector<T>(s)!;
const knopf = (t: string) => $<HTMLButtonElement>(`[data-tu=${t}]`);

// --- Seitenleiste: quer rechts, hochkant unten. Bild und Zeitleiste rücken mit ---

const LEISTE = 'arenaschau-leiste', leiste = $('aside');
type Lage = 'neben' | 'unten';
const neben = () => schau.clientWidth > schau.clientHeight, lage = (): Lage => (neben() ? 'neben' : 'unten');
/** Anteil am Bildschirm je Lage, 0 heißt eingeklappt. `offen` merkt sich die Größe vor dem Einklappen. */
const teile: Partial<Record<Lage, number>> = {}, offen: Partial<Record<Lage, number>> = {};
try {
  const g = JSON.parse(localStorage.getItem(LEISTE) ?? '{}') as Record<string, unknown>;
  for (const l of ['neben', 'unten'] as const) { const x = g[l]; if (typeof x === 'number' && x >= 0 && x <= 0.7) teile[l] = x; }
} catch { /* kein Speicher */ }
const ueblich = () => (neben() ? Math.min(0.37, 340 / schau.clientWidth) : 0.36);
const anteil = () => teile[lage()] ?? ueblich();
function stelleLeiste(): void {
  const t = anteil();
  schau.classList.toggle('neben', neben());
  leiste.classList.toggle('zu', !t);
  schau.style.setProperty('--leiste', t ? `${Math.round(t * (neben() ? schau.clientWidth : schau.clientHeight))}px` : neben() ? 'calc(30px + env(safe-area-inset-right))' : 'calc(30px + env(safe-area-inset-bottom))');
}
function setzeLeiste(t: number): void {
  // Schmaler als ein Daumen breit ist sie nutzlos, dann lieber ganz zu
  const l = lage(), klein = (neben() ? 150 : 90) / (neben() ? schau.clientWidth : schau.clientHeight);
  teile[l] = t < klein ? 0 : Math.min(0.66, t);
  if (teile[l]) offen[l] = teile[l]!;
  stelleLeiste();
}
const klappe = () => setzeLeiste(anteil() ? 0 : offen[lage()] ?? ueblich());
ziehgriff($('.griff'), schau, { neben, klappe, setze: setzeLeiste, groesse: () => anteil(), merke: () => { try { localStorage.setItem(LEISTE, JSON.stringify(teile)); } catch { /* egal */ } } });
stelleLeiste();
const bild = $<HTMLCanvasElement>('#bild'), striche = $<HTMLCanvasElement>('#striche'), regler = $<HTMLInputElement>('input[type=range]'), melde = $('.melde');
const stift = striche.getContext('2d')!;

function lies(): Wunsch[] {
  try { const w: unknown = JSON.parse(localStorage.getItem(SPEICHER) ?? '[]'); return Array.isArray(w) ? (w as Wunsch[]).filter((x) => ARENA_WAHL.includes(x.ort) && Array.isArray(x.kreis)) : []; } catch { return []; }
}
let wuensche = lies();
/** Ein Bild aus der Adresse darf die eigenen Wünsche nicht überschreiben. */
let nurAnsehen = false;
function merke(): void {
  if (nurAnsehen) return;
  try { localStorage.setItem(SPEICHER, JSON.stringify(wuensche)); }
  catch { melde.textContent = 'Der Speicher des Browsers ist voll. Bitte schick deine Wünsche ab und lösche alte.'; }
}

let ort: ArenaName = 'dachgarten', figuren: Wahl[] = [], band = new Band(ort, figuren);
let stelle = 0, davor: Zustand = kopiere(band.bei(0)), laeuft = false, langsam = false, kampf = false, kreist = false, zeigtFlaechen = false;
/** Nach einem Sprung läuft die Zeit davor im Schnellgang noch einmal ab, damit Funken, Nebel und Haare stimmen. */
let anlauf = 0;
/** Rückblick: die gespeicherten Kämpfe, und ob die Kamera wie im Spiel mitgeht. */
let filme: Kampf[] = [], mitSpiel = false;
let gewaehlt = -1, rest = 0, zug: { x: number; y: number }[] | null = null;

const welt = new Welt(bild);
const auge = new PerspectiveCamera(30, 16 / 9, 0.5, 400);
const griff = new OrbitControls(auge, bild);
Object.assign(griff, { enableDamping: true, dampingFactor: 0.16, zoomToCursor: true, screenSpacePanning: true, minDistance: 2.5, maxDistance: 75, minAzimuthAngle: -1.25, maxAzimuthAngle: 1.25, minPolarAngle: 0.5, maxPolarAngle: 1.85 });
griff.mouseButtons = { LEFT: MOUSE.PAN, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE };
griff.touches = { ONE: TOUCH.PAN, TWO: TOUCH.DOLLY_ROTATE };

/** Die ganze Arena im Bild, von vorn. */
/** Zeigt gerade die ganze Arena, also hat niemand herangeholt: Dann passt sie sich der Größe des Bildes an. */
let ganz = true;
griff.addEventListener('start', () => { ganz = false; if (mitSpiel) { mitSpiel = false; maleKnoepfe(); } });
function uebersicht(): void {
  ganz = true; mitSpiel = false;
  const oben = 13.5, unten = -4.5, halb = 14.5, tan = Math.tan((auge.fov * Math.PI) / 360);
  griff.target.set(0, (oben + unten) / 2, 0);
  auge.position.set(0, (oben + unten) / 2, Math.min(74, Math.max((oben - unten) / 2, halb / auge.aspect) / tan));
  griff.update();
}

const uhr = (s: number) => { const n = s / JE_SEKUNDE; return `${Math.floor(n / 60)}:${(n % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`; };
const FARBEN: [RegExp, string][] = [[/: Rauswurf|Entschieden/, '#a1382a'], [/: Super/, '#8a5a12'], [/kündigt|naht|geht auf|fliegt an|Dämmerung|Abend|grauen|greift an/, '#8a5a12'], [/Sturm|Flut/, '#2566a3'], [/Drache|brennt|zünden|startet/, '#a1382a'], [/Nacht:/, '#6d3ba8'], [/Nacht/, '#3d3a86']];

function maleBalken(): void {
  regler.max = String(band.laenge);
  const anteil = (s: number) => `${(100 * s) / band.laenge}%`;
  // Im Rückblick zählen die großen Momente, und man will sehen, wie es dazu kam
  const film = band.film, liste = film ? band.marken.map((m) => ({ von: m.schritt, bis: Math.min(band.laenge, m.schritt + 48), name: m.art === 'vorbei' ? 'Entschieden' : `${wer(film, m.wer)}: ${m.art === 'super' ? 'Super' : 'Rauswurf'}` })) : band.abschnitte();
  const hinein = (a: { von: number; bis: number }) => String(film ? Math.max(0, a.von - 96) : a.von + Math.min(30, (a.bis - a.von) >> 1));
  $('.sprung').replaceChildren(new Option('Springe zu …', ''), ...liste.map((a) => new Option(`${uhr(a.von)}  ${a.name}`, hinein(a))));
  $('.streifen').replaceChildren(...liste.map((a) => {
    const k = document.createElement('button');
    k.title = a.name;
    // Halbe Wörter liest niemand, dafür gibt es die Liste darunter
    if ((a.bis - a.von) / band.laenge > a.name.length * 0.0062) k.textContent = a.name;
    k.dataset.zu = hinein(a);
    k.style.cssText = `left:${anteil(a.von)};width:${anteil(a.bis - a.von + 1)};--farbe:${FARBEN.find(([r]) => r.test(a.name))?.[1] ?? '#43306b'}`;
    k.tabIndex = -1;
    return k;
  }), ...(film ? [] : band.kaempfe).map(([von, bis]) => { const i = document.createElement('i'); i.title = 'Kampf'; i.style.cssText = `left:${anteil(von)};width:${anteil(bis - von)}`; return i; }));
}
function maleKnoepfe(): void {
  schau.classList.toggle('kreist', kreist);
  schau.classList.toggle('film', !!band.film);
  $('h1').textContent = band.film ? 'Kampf-Rückblick' : 'Arena-Editor';
  griff.enabled = !kreist;
  knopf('spielen').textContent = laeuft ? 'Anhalten' : 'Abspielen';
  for (const [t, an] of [['langsam', langsam], ['kampf', kampf], ['kreisen', kreist], ['kamera', mitSpiel], ['flaechen', zeigtFlaechen]] as const) knopf(t).setAttribute('aria-pressed', String(an));
  knopf('kampf').textContent = kampf ? 'Kampf beenden' : 'Kämpfen lassen';
  knopf('kampf').disabled = figuren.length < 2;
  knopf('kampf').title = figuren.length < 2 ? 'Setze zuerst mindestens zwei Kämpfer herein' : 'Ab diesem Zeitpunkt kämpfen alle gegeneinander';
  $<HTMLSelectElement>('.ortwahl').value = gewaehltesMenue();
  for (const k of schau.querySelectorAll<HTMLButtonElement>('[data-neu]')) k.disabled = figuren.length >= HOECHSTENS;
  $('.tipp').textContent = kreist ? 'Zieh einen Kreis um etwas oder tippe es an. Jeder Kreis bekommt sein eigenes Textfeld.' : 'Ziehen verschiebt, Mausrad oder zwei Finger holen heran, rechte Maustaste oder zwei Finger drehen.';
}
/** Anzeigename im Kampf: der Spieler, wenn einer bekannt ist, sonst die Figur. */
const wer = (k: Kampf, i: number): string => (i < 0 ? 'Niemand' : k.namen[i] || ANZEIGE[k.figuren[i]!]);
const wann = (k: Kampf) => new Date(k.id).toLocaleString('de', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
const gewaehltesMenue = () => (band.film ? `film:${band.film.id}` : ort);
/** Unter den Arenen stehen die eigenen Kämpfe, neueste zuerst. */
function maleMenue(): void {
  const m = $<HTMLSelectElement>('.ortwahl');
  m.querySelector('optgroup')?.remove();
  if (filme.length) {
    const g = document.createElement('optgroup');
    g.label = 'Kampf-Rückblick';
    g.append(...filme.map((k) => new Option(`${wann(k)}: ${k.figuren.length > 2 ? `${k.figuren.length} Kämpfer` : k.figuren.map((f) => ANZEIGE[f]).join(' gegen ')}, ${name(k.ort)}`, `film:${k.id}`)));
    m.insertBefore(g, m.querySelector('[value=spiel]'));
  }
  m.value = gewaehltesMenue();
}
function maleFiguren(): void {
  const da = $('.figuren.da');
  $('.ohne').hidden = figuren.length > 0;
  $('.wer').textContent = band.film ? `${band.film.figuren.map((f, i) => `${ANZEIGE[f]}${band.film!.namen[i] ? ` (${band.film!.namen[i]})` : ''}`).join(', ')}. ${name(ort)}, ${wann(band.film)} Uhr.` : '';
  da.replaceChildren(...figuren.map((f, i) => {
    const k = document.createElement('button');
    k.dataset.raus = String(i);
    k.disabled = !!band.film;
    k.title = k.ariaLabel = band.film ? ANZEIGE[f] : `${ANZEIGE[f]} herausnehmen`;
    k.style.backgroundImage = bildnis(f, figuren.slice(0, i).filter((x) => x === f).length);
    k.style.setProperty('--farbe', SPIELERFARBEN[band.film?.farben[i] ?? i]!);
    return k;
  }));
}
function maleWuensche(): void {
  const liste = $('.wuensche'), h = document.createElement('h2');
  h.textContent = 'Deine Wünsche';
  const karten = wuensche.map((w) => {
    const d = document.createElement('div');
    d.className = `wunsch${w.nr === gewaehlt ? ' an' : ''}`;
    d.dataset.nr = String(w.nr);
    d.innerHTML = '<div class="oben"><img alt="" title="Hinspringen" data-hin /><div><b></b><p class="leise"></p></div><button class="weg" data-weg aria-label="Wunsch löschen" title="Löschen">×</button></div><textarea rows="2" maxlength="700" placeholder="Zum Beispiel: Das hier größer machen und langsam von links nach rechts bewegen"></textarea>';
    d.querySelector('img')!.src = w.bild;
    d.querySelector('b')!.textContent = `${w.nr}${w.gesendet ? ' ✓ in der Wunschliste' : ''}`;
    d.querySelector('p')!.textContent = `${w.film ? 'Kampf, ' : ''}${name(w.ort)}, ${uhr(w.zeit)}. ${w.erkannt}`;
    const feld = d.querySelector('textarea')!;
    feld.value = w.text;
    mitMikrofon(feld, () => schau.querySelector(`.wunsch[data-nr="${w.nr}"] textarea`));
    return d;
  });
  if (!karten.length) { const p = document.createElement('p'); p.className = 'leise'; p.textContent = 'Noch keine. Tippe auf „Einkreisen“ und zieh einen Kreis um etwas in der Arena.'; liste.replaceChildren(h, p); }
  else liste.replaceChildren(h, ...karten);
  const offen = wuensche.filter((w) => !w.gesendet && w.text.trim()).length;
  knopf('senden').disabled = !offen;
  knopf('senden').textContent = offen > 1 ? `${offen} Wünsche in die Wunschliste` : 'In die Wunschliste legen';
}

/** Springt an eine Stelle der Zeit. */
function springe(s: number, genau = true): void {
  stelle = Math.max(0, Math.min(band.laenge, Math.round(s)));
  anlauf = genau ? Math.min(110, stelle) : 0;
  davor = kopiere(band.bei(stelle - anlauf));
  rest = 0;
  regler.value = String(stelle);
}
function baue(neuOrt: ArenaName, neueFiguren: Wahl[], zeit: number, kaempfe: readonly Kampfzeit[] = [], film: Kampf | null = null): void {
  ort = neuOrt; figuren = neueFiguren;
  laeuft = kampf = false;
  band = new Band(ort, figuren, kaempfe, film);
  mitSpiel = !!film; kreist = false;
  welt.starte(band.figuren.length, band.figuren, film?.farben ?? band.figuren.map((_, i) => i), ort, film?.kleider ?? [], film?.skins ?? [], film?.ringe ?? []);
  welt.ohneFiguren = !figuren.length;
  springe(zeit);
  maleBalken(); maleFiguren(); maleKnoepfe();
}
function zeigeFilm(k: Kampf, zeit = 0): void {
  baue(k.ort, [...k.figuren], zeit, [], k);
  melde.textContent = band.stimmt ? '' : 'Seit diesem Kampf hat sich das Spiel geändert. Er verläuft hier deshalb anders, als ihr ihn gespielt habt.';
}
function beendeKampf(): void {
  if (!kampf) return;
  kampf = laeuft = false;
  band.fuelle();
  maleBalken(); maleKnoepfe();
}

// --- Einkreisen ---

const ndc = (p: { x: number; y: number }) => [(p.x / bild.clientWidth) * 2 - 1, 1 - (p.y / bild.clientHeight) * 2] as const;
function drin(p: { x: number; y: number }, v: readonly { x: number; y: number }[]): boolean {
  let innen = false;
  for (let i = 0, j = v.length - 1; i < v.length; j = i++) {
    const a = v[i]!, b = v[j]!;
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) innen = !innen;
  }
  return innen;
}
const raum = new Vector3();
/** Stelle im Raum auf der Zeichenfläche, null hinter der Kamera. */
function aufsBild(x: number, y: number, z: number): { x: number; y: number } | null {
  raum.set(x, y, z).project(welt.kamera);
  return raum.z > 1 ? null : { x: (raum.x * 0.5 + 0.5) * bild.clientWidth, y: (0.5 - raum.y * 0.5) * bild.clientHeight };
}
/** Was im Kreis liegt, in Worten. Das hilft beim Lesen, maßgeblich ist immer das Bild. */
function erkenne(v: readonly { x: number; y: number }[], gesehen: ReadonlySet<string>): string {
  const z = band.bei(stelle), trifft = (x: number, y: number) => { const p = aufsBild(x / 1000, y / 1000, 0); return !!p && drin(p, v); }, liste: string[] = [];
  if (figuren.length) z.kaempfer.forEach((k, i) => { const h = FIGUREN[band.figuren[i]!].hoehe; if ([0.25, 0.5, 0.8].some((t) => trifft(k.x, k.y + h * t))) liste.push(`Kämpfer ${ANZEIGE[band.figuren[i]!]} (Platz ${i + 1})`); });
  if (z.geschosse.some((g) => trifft(g.x, g.y))) liste.push('ein Geschoss');
  if (z.brocken.some((g) => !g.warte && trifft(g.x, g.y))) liste.push('ein fliegender Brocken');
  for (const f of flaechen(band.arena, z)) {
    let n = 0;
    for (let i = 0; i <= 20; i++) { const x = f.p.links + ((f.p.rechts - f.p.links) * i) / 20; if (trifft(x, f.p.oben) || trifft(x, f.p.oben - 350)) n++; }
    if (n) liste.push(`${f.name}${n < 12 ? ' (ein Teil davon)' : ''}`);
  }
  const teile = [...gesehen].filter(Boolean).slice(0, 4);
  if (teile.length) liste.push(`Modell: ${teile.join(', ')}`);
  return liste.length ? `Erkannt: ${[...new Set(liste)].join(', ')}` : 'Kulisse oder Himmel';
}
const runde = (n: number) => Math.round(n * 100) / 100;

function schliesseKreis(v: { x: number; y: number }[]): void {
  const x0 = Math.min(...v.map((p) => p.x)), x1 = Math.max(...v.map((p) => p.x)), y0 = Math.min(...v.map((p) => p.y)), y1 = Math.max(...v.map((p) => p.y));
  const mitte = { x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
  // Angetippt statt umkreist: ein kleiner Kreis um die Stelle
  if (x1 - x0 < 14 && y1 - y0 < 14) v = Array.from({ length: 20 }, (_, i) => ({ x: mitte.x + 34 * Math.cos(i * Math.PI / 10), y: mitte.y + 34 * Math.sin(i * Math.PI / 10) }));
  // Wenige Punkte genügen, der Rest würde die Nachricht füllen
  const sparsam = Array.from({ length: Math.min(20, v.length) }, (_, i) => v[Math.floor((i * v.length) / Math.min(20, v.length))]!);
  // In welcher Tiefe liegt das Eingekreiste? Der Median einiger Proben, sonst die Kampfebene
  const gesehen = new Set<string>(), tiefen: number[] = [];
  for (let i = 0; i < 9; i++) {
    const p = { x: mitte.x + ((i % 3) - 1) * (x1 - x0) * 0.24, y: mitte.y + (Math.floor(i / 3) - 1) * (y1 - y0) * 0.24 };
    if (i !== 4 && !drin(p, sparsam)) continue;
    const t = welt.sucheBei(...ndc(p));
    if (t) { gesehen.add(t.name); tiefen.push(t.ort.clone().sub(welt.kamera.position).dot(welt.kamera.getWorldDirection(new Vector3()))); }
  }
  tiefen.sort((a, b) => a - b);
  const blick = welt.kamera.getWorldDirection(new Vector3()), tief = tiefen[tiefen.length >> 1] ?? Math.max(5, -welt.kamera.position.z / Math.min(-0.2, blick.z));
  const kreis = sparsam.flatMap((p) => {
    const r = new Vector3(...ndc(p), 0.5).unproject(welt.kamera).sub(welt.kamera.position).normalize();
    r.multiplyScalar(tief / r.dot(blick)).add(welt.kamera.position);
    return [runde(r.x), runde(r.y), runde(r.z)];
  });
  const nr = Math.max(0, ...wuensche.map((w) => w.nr)) + 1;
  wuensche.push({
    nr, ort, zeit: stelle, figuren: [...figuren], kaempfe: band.film ? [] : band.kaempfe.filter((k) => k[0] < stelle).map(([a, b]) => [a, Math.min(b, stelle)]),
    ...(band.film ? { film: band.film.id } : {}),
    auge: welt.kamera.position.toArray().map(runde), ziel: griff.target.toArray().map(runde), kreis, erkannt: erkenne(sparsam, gesehen), bild: ausschnitt(sparsam, mitte, Math.max(x1 - x0, (y1 - y0) * 1.6, 90)), text: '',
  });
  gewaehlt = nr;
  merke(); maleWuensche();
  if (!anteil()) klappe();
  const feld = $(`[data-nr="${nr}"]`);
  feld.scrollIntoView({ block: 'nearest' });
  feld.querySelector('textarea')!.focus();
}
/** Kleines Bild vom Eingekreisten. */
function ausschnitt(v: readonly { x: number; y: number }[], m: { x: number; y: number }, breit: number): string {
  welt.zeichne(0, davor, band.bei(stelle) as Zustand, 1, false, 0);     // Direkt nach dem Zeichnen lässt sich das Bild auslesen
  const c = document.createElement('canvas'), s = c.getContext('2d')!, w = Math.min(bild.clientWidth, breit * 1.7), h = w / 1.58, f = bild.width / bild.clientWidth, g = 260 / w;
  c.width = 260; c.height = 165;
  const x = Math.max(0, Math.min(bild.clientWidth - w, m.x - w / 2)), y = Math.max(0, Math.min(Math.max(0, bild.clientHeight - h), m.y - h / 2));
  s.drawImage(bild, x * f, y * f, w * f, h * f, 0, 0, 260, 165);
  s.beginPath();
  v.forEach((p) => s.lineTo((p.x - x) * g, (p.y - y) * g));
  s.closePath(); s.strokeStyle = '#ffc861'; s.lineWidth = 3; s.stroke();
  return c.toDataURL('image/jpeg', 0.72);
}

function maleStriche(): void {
  const f = window.devicePixelRatio || 1, b = Math.round(striche.clientWidth * f), h = Math.round(striche.clientHeight * f);
  if (striche.width !== b || striche.height !== h) { striche.width = b; striche.height = h; }
  stift.setTransform(f, 0, 0, f, 0, 0);
  stift.clearRect(0, 0, b, h);
  stift.lineJoin = stift.lineCap = 'round';
  const linie = (p: ({ x: number; y: number } | null)[], zu: boolean, farbe: string, dick: number) => {
    stift.beginPath();
    for (const q of p) if (q) stift.lineTo(q.x, q.y);
    if (zu) stift.closePath();
    stift.strokeStyle = 'rgb(29 18 51 / 0.8)'; stift.lineWidth = dick + 3; stift.stroke();
    stift.strokeStyle = farbe; stift.lineWidth = dick; stift.stroke();
  };
  const schrift = (t: string, x: number, y: number, farbe: string, gross: number) => {
    stift.font = `600 ${gross}px 'Barlow Condensed', sans-serif`; stift.textAlign = 'center';
    stift.strokeStyle = 'rgb(29 18 51 / 0.9)'; stift.lineWidth = 5; stift.strokeText(t, x, y);
    stift.fillStyle = farbe; stift.fillText(t, x, y);
  };
  const z = band.bei(stelle - anlauf);
  if (zeigtFlaechen) for (const { p, name: n } of flaechen(band.arena, z)) {
    const punkte = (p.profil ?? [[p.links, 0], [p.rechts, 0]] as const).map(([x, y]) => aufsBild(x / 1000, (p.oben + y) / 1000, 0)), m = aufsBild((p.links + p.rechts) / 2000, p.oben / 1000, 0);
    linie(punkte, false, p.durchlaessig ? '#7fe3ff' : '#8dff9a', 3);
    if (m) schrift(n, m.x, m.y + 19, '#fff1da', 16);
  }
  for (const w of wuensche) {
    if (w.ort !== ort || w.film !== band.film?.id) continue;
    const p: ({ x: number; y: number } | null)[] = [];
    for (let i = 0; i < w.kreis.length; i += 3) p.push(aufsBild(w.kreis[i]!, w.kreis[i + 1]!, w.kreis[i + 2]!));
    stift.globalAlpha = w.nr === gewaehlt || Math.abs(w.zeit - stelle) < JE_SEKUNDE ? 1 : 0.35;
    linie(p, true, w.nr === gewaehlt ? '#ffc861' : '#fff1da', 3);
    const o = p.reduce((a, q) => (q && (!a || q.y < a.y) ? q : a), null);
    if (o) schrift(String(w.nr), o.x, o.y - 8, '#ffc861', 24);
    stift.globalAlpha = 1;
  }
  if (zug) linie(zug, false, '#ffc861', 4);
}

const wo = (e: PointerEvent) => { const r = bild.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
bild.addEventListener('pointerdown', (e) => {
  if (!kreist || e.button > 0 || zug) return;
  if (laeuft) { laeuft = false; maleKnoepfe(); }
  bild.setPointerCapture(e.pointerId);
  zug = [wo(e)];
});
bild.addEventListener('pointermove', (e) => { if (zug && e.isPrimary) { const p = wo(e), l = zug[zug.length - 1]!; if (Math.hypot(p.x - l.x, p.y - l.y) > 2) zug.push(p); } });
bild.addEventListener('pointerup', (e) => { if (zug && e.isPrimary) { const v = zug; zug = null; schliesseKreis(v); } });
bild.addEventListener('pointercancel', () => { zug = null; });
bild.addEventListener('contextmenu', (e) => e.preventDefault());

// --- Abschicken ---

const inWorten = (w: Wunsch) => `${w.film ? 'Kampf' : 'Arena'}-Wunsch ${w.nr}, ${w.film ? `Kampf vom ${wann({ id: w.film } as Kampf)}, ` : ''}${name(w.ort)} bei ${uhr(w.zeit)} (Schritt ${w.zeit}${band.ort === w.ort && band.name(w.zeit) ? `, ${band.name(w.zeit)}` : ''})\n„${w.text.trim()}“\n${w.erkannt}`;
/** Alles, was nötig ist, um das Bild wieder herzustellen. */
const alsZeile = (w: Wunsch) => `#${JSON.stringify({ o: w.ort, z: w.zeit, f: w.figuren, k: w.kaempfe, a: w.auge, b: w.ziel, l: w.kreis, ...(w.filmNr ? { r: w.filmNr } : {}) })}`;
/** Legt den Kampf zu einem Wunsch auf den Server, aber nur einmal und ohne die Namen der Spieler. */
async function schickeFilm(w: Wunsch): Promise<void> {
  if (!w.film || w.filmNr) return;
  const k = filme.find((x) => x.id === w.film);
  w.filmNr = wuensche.find((x) => x.film === w.film && x.filmNr)?.filmNr ?? (k && await konto.schickeAnhang('kampf', await packe({ ...k, namen: [] })));
  if (!w.filmNr) throw new Ablehnung('konto');
}
const ABSAGE: Partial<Record<string, string>> = {
  abgemeldet: 'Dafür musst du in diesem Browser im Spiel angemeldet sein. Deine Wünsche bleiben gespeichert.', nurTeam: 'Die Wunschliste gibt es nur für den Clan HenSoKai.',
  konto: 'Dieser Kampf ist auf dem Gerät nicht mehr gespeichert, deshalb lässt sich der Wunsch nicht abschicken.',
  zuoft: 'Das waren sehr viele Nachrichten. Der Rest wartet hier, bitte in ein paar Minuten noch einmal.', netz: 'Keine Verbindung. Deine Wünsche sind noch da, versuch es gleich noch einmal.',
};
async function sende(): Promise<void> {
  knopf('senden').disabled = true;
  let n = 0;
  try {
    if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
    for (const w of wuensche.filter((x) => !x.gesendet && x.text.trim())) {
      melde.textContent = `Wunsch ${w.nr} wird abgelegt …`;
      await schickeFilm(w);
      await konto.schicke(`${inWorten(w).slice(0, 1490 - alsZeile(w).length)}\n${alsZeile(w)}`);
      w.gesendet = true; n++;
      merke();
    }
    melde.textContent = `${n === 1 ? 'Dein Wunsch liegt' : `Alle ${n} Wünsche liegen`} in der Wunschliste im Clan-Fenster. Der Clan-Chef entscheidet, was an Claude geht.`;
  } catch (f) { melde.textContent = ABSAGE[f instanceof Ablehnung ? f.grund : 'netz'] ?? 'Das hat nicht geklappt. Kopiere den Text und schick ihn im Chat.'; }
  maleWuensche();
}
async function kopiereText(): Promise<void> {
  const t = wuensche.filter((w) => !w.gesendet).map((w) => `${inWorten(w)}\n${alsZeile(w)}`).join('\n\n');
  try { await navigator.clipboard.writeText(t); melde.textContent = 'Kopiert. Du kannst es jetzt im Chat einfügen.'; } catch { melde.textContent = 'Dieser Browser lässt das Kopieren nicht zu.'; }
}
/** Zeigt genau das Bild, zu dem ein Wunsch gehört. */
function zuWunsch(w: Pick<Wunsch, 'film' | 'ort' | 'figuren' | 'kaempfe' | 'zeit' | 'auge' | 'ziel'>): void {
  const film = w.film ? filme.find((x) => x.id === w.film) : null;
  if (w.film && !film) { melde.textContent = 'Dieser Kampf ist auf dem Gerät nicht mehr gespeichert.'; return; }
  if (film && film !== band.film) zeigeFilm(film, w.zeit);
  ganz = mitSpiel = false;
  if (film) { laeuft = false; springe(w.zeit); maleKnoepfe(); }
  else if (band.film || w.ort !== ort || w.figuren.join() !== figuren.join() || JSON.stringify(w.kaempfe) !== JSON.stringify(band.kaempfe.filter((k) => k[0] < w.zeit).map(([a, b]) => [a, Math.min(b, w.zeit)]))) baue(w.ort, [...w.figuren], w.zeit, w.kaempfe);
  else { beendeKampf(); laeuft = false; springe(w.zeit); maleKnoepfe(); }
  griff.target.fromArray(w.ziel); auge.position.fromArray(w.auge); griff.update();
}

// --- Bedienung ---

const TUN: Record<string, () => void> = {
  kreisen: () => { kreist = !kreist; if (kreist) { beendeKampf(); laeuft = mitSpiel = false; } maleKnoepfe(); },
  kamera: () => { mitSpiel = !mitSpiel; if (mitSpiel) kreist = false; maleKnoepfe(); },
  uebersicht, flaechen: () => { zeigtFlaechen = !zeigtFlaechen; maleKnoepfe(); },
  spielen: () => {
    if (kampf && laeuft) beendeKampf();
    else { laeuft = !laeuft; if (laeuft && stelle >= band.laenge) springe(0, false); }
    if (laeuft) kreist = false;
    maleKnoepfe();
  },
  // Nur noch über die Pfeiltasten am PC
  zurueck: () => { beendeKampf(); laeuft = false; springe(stelle - (band.film ? 1 : 2)); maleKnoepfe(); },
  vor: () => { beendeKampf(); laeuft = false; springe(stelle + (band.film ? 1 : 2)); maleKnoepfe(); },
  langsam: () => { langsam = !langsam; maleKnoepfe(); },
  kampf: () => {
    if (kampf) { beendeKampf(); return; }
    if (stelle >= LAENGSTENS) springe(0);
    band.schneide(stelle); band.beginneKampf();
    stelle = band.laenge; anlauf = 0; davor = kopiere(band.bei(stelle));
    kampf = laeuft = true; kreist = false;
    maleBalken(); maleKnoepfe();
  },
  senden: () => void sende(), kopieren: () => void kopiereText(),
};
schau.addEventListener('click', (e) => {
  const k = (e.target as HTMLElement).closest<HTMLElement>('button, img[data-hin]');
  if (!k) return;
  const { tu, neu, raus, zu } = k.dataset, karte = k.closest<HTMLElement>('.wunsch');
  if (tu) TUN[tu]?.();
  else if (neu) { melde.textContent = band.kaempfe.length ? 'Neue Aufstellung: Der Kampf beginnt von vorn.' : ''; baue(ort, [...figuren, neu as Wahl], stelle); }
  else if (raus) baue(ort, figuren.filter((_, i) => i !== Number(raus)), stelle);
  else if (zu) { beendeKampf(); laeuft = false; springe(Number(zu)); maleKnoepfe(); }
  else if (karte) {
    const nr = Number(karte.dataset.nr), w = wuensche.find((x) => x.nr === nr);
    if ('weg' in k.dataset) { wuensche = wuensche.filter((x) => x !== w); merke(); maleWuensche(); }
    else if (w) { gewaehlt = nr; zuWunsch(w); maleWuensche(); }
  }
});
$('.wuensche').addEventListener('input', (e) => {
  const t = e.target as HTMLTextAreaElement, w = wuensche.find((x) => x.nr === Number(t.closest<HTMLElement>('.wunsch')?.dataset.nr));
  if (!w) return;
  w.text = t.value;
  if (w.gesendet) { w.gesendet = false; t.closest('.wunsch')!.querySelector('b')!.textContent = String(w.nr); }
  merke();
  const offen = wuensche.filter((x) => !x.gesendet && x.text.trim()).length;
  knopf('senden').disabled = !offen;
  knopf('senden').textContent = offen > 1 ? `${offen} Wünsche in die Wunschliste` : 'In die Wunschliste legen';
});
regler.addEventListener('input', () => { const s = Number(regler.value); beendeKampf(); laeuft = false; springe(s, false); maleKnoepfe(); });
amMenue($('.ortwahl'), gewaehltesMenue, (o) => {
  const film = filme.find((k) => `film:${k.id}` === o);
  if (film) { zeigeFilm(film); gewaehlt = -1; maleWuensche(); return; }
  melde.textContent = '';
  baue(o as ArenaName, band.film ? [] : figuren, 0); uebersicht(); gewaehlt = -1; maleWuensche();
});
$<HTMLSelectElement>('.sprung').addEventListener('change', (e) => {
  const w = e.target as HTMLSelectElement, s = Number(w.value);
  if (!w.value) return;
  beendeKampf(); laeuft = false; springe(s); maleKnoepfe();
  w.value = ''; w.blur();
});
regler.addEventListener('change', () => springe(Number(regler.value)));
addEventListener('keydown', (e) => {
  if ((e.target as HTMLElement).matches('textarea, input, button, select')) return;
  if (e.code === 'Space') { e.preventDefault(); TUN.spielen!(); }
  if (e.code === 'ArrowLeft') TUN.zurueck!();
  if (e.code === 'ArrowRight') TUN.vor!();
});

// --- Schleife ---

let letztes = 0;
function schleife(t: number): void {
  requestAnimationFrame(schleife);
  const dt = Math.min(0.1, (t - letztes) / 1000 || 0);
  letztes = t;
  const breit = bild.clientWidth / Math.max(1, bild.clientHeight);
  if (Math.abs(breit - auge.aspect) > 0.001) { auge.aspect = breit; auge.updateProjectionMatrix(); welt.passeAn(); if (ganz) uebersicht(); }
  // Solange die Spielkamera mitgeht, läuft die freie mit. So übernimmt sie beim ersten Ziehen ohne Sprung
  if (mitSpiel) {
    const k = welt.kamera, blick = k.getWorldDirection(raum);
    auge.position.copy(k.position); auge.fov = k.fov; auge.updateProjectionMatrix();
    griff.target.copy(k.position).addScaledVector(blick, Math.max(5, -k.position.z / Math.min(-0.2, blick.z)));
  }
  griff.update();
  const was: Ereignis[] = [];
  let a = 1, bildzeit = 0, tempo = 0, neu: Readonly<Zustand>;
  if (anlauf > 0) {
    // Vorlauf nach einem Sprung: vier Schritte je Bild
    const n = Math.min(4, anlauf);
    anlauf -= n;
    davor = kopiere(band.bei(stelle - anlauf - 1));
    neu = band.bei(stelle - anlauf, was);
    bildzeit = n / JE_SEKUNDE; tempo = 1;
  } else if (laeuft) {
    rest += dt * JE_SEKUNDE * (langsam ? 0.2 : 1);
    while (rest >= 1 && laeuft) {
      rest -= 1;
      if (kampf) {
        if (band.laenge >= LAENGSTENS) { beendeKampf(); break; }
        band.haenge(true);
      } else if (stelle >= band.laenge) { laeuft = false; maleKnoepfe(); break; }
      davor = kopiere(band.bei(stelle));
      band.bei(++stelle, was);
    }
    neu = band.bei(stelle);
    a = laeuft ? rest : 1; bildzeit = dt; tempo = langsam ? 0.2 : 1;
    if (kampf) { regler.max = String(band.laenge); if (stelle % 48 === 0) maleBalken(); }
    regler.value = String(stelle);
  } else neu = band.bei(stelle);
  if (was.length) welt.ereignisse(was, neu as Zustand);
  welt.fest = mitSpiel ? null : { auge: auge.position, ziel: griff.target };
  welt.zeichne(bildzeit, davor, neu as Zustand, a, laeuft && !langsam, tempo);
  maleStriche();
  $('.uhr').textContent = `${uhr(stelle)} / ${uhr(band.laenge)}`;
  $('.jetzt').textContent = band.name(stelle) || 'Ruhe';
}

haltAktuell(() => !kampf && !diktiert() && !document.activeElement?.matches('textarea'));
addEventListener('resize', () => { stelleLeiste(); welt.passeAn(); });
maleWuensche(); maleKnoepfe();

interface Vorgabe { o: ArenaName; z: number; f: Wahl[]; k: Kampfzeit[]; a: number[]; b: number[]; l: number[]; /** Nummer des aufgezeichneten Kampfes auf dem Server. */ r?: number }
function vorgabe(): Vorgabe | null {
  try { const v = JSON.parse(decodeURIComponent(location.hash.slice(1))) as Vorgabe; return ARENA_WAHL.includes(v.o) ? v : null; } catch { return null; }
}
/** Ein Kampf zu einem Wunsch. `werkzeuge/arenawunsch.mjs` gibt ihn direkt mit, sonst kommt er vom Server. */
async function holeFilm(nr: number): Promise<Kampf> {
  const da = (window as { kampfdatei?: string }).kampfdatei;
  return entpacke(da ? new Blob([Uint8Array.from(atob(da), (c) => c.charCodeAt(0))]) : await konto.holeAnhang('kampf', nr));
}
async function los(): Promise<void> {
  filme = await gemerkteKaempfe().catch(() => []);
  await welt.lade((t) => { $('.laden').textContent = `Die Arena wird aufgebaut … ${Math.round(t * 100)} %`; });
  await welt.nachgeladen;
  auge.aspect = bild.clientWidth / Math.max(1, bild.clientHeight);
  auge.updateProjectionMatrix();
  welt.passeAn();
  // Ein Wunsch in der Adresse öffnet genau sein Bild, damit arbeitet `werkzeuge/arenawunsch.mjs`
  const v = vorgabe();
  if (v) {
    nurAnsehen = true;
    wuensche = [{ nr: 1, ort: v.o, zeit: v.z, figuren: v.f, kaempfe: v.k, auge: v.a, ziel: v.b, kreis: v.l, erkannt: '', bild: '', text: '' }];
    gewaehlt = 1;
    const film = v.r ? await holeFilm(v.r).catch(() => null) : null;
    if (film) { filme = [film]; Object.assign(wuensche[0]!, { film: film.id, filmNr: v.r }); } else baue(v.o, v.f, v.z, v.k);
    zuWunsch(wuensche[0]!);
    if (v.r && !film) melde.textContent = 'Der Kampf zu diesem Wunsch ließ sich nicht laden. Melde dich im Spiel an und versuch es noch einmal.';
    maleWuensche();
  } else {
    const o = new URLSearchParams(location.search).get('arena') as ArenaName;
    if (new URLSearchParams(location.search).has('rueckblick') && filme[0]) { zeigeFilm(filme[0]); laeuft = true; }
    else {
      baue(ARENA_WAHL.includes(o) ? o : 'dachgarten', [], 0);
      uebersicht();
      if (new URLSearchParams(location.search).has('rueckblick')) melde.textContent = 'Auf diesem Gerät ist noch kein Kampf gespeichert. Spiel einen, dann kannst du ihn hier ansehen.';
    }
  }
  maleMenue(); maleKnoepfe();
  schau.classList.add('bereit');
  requestAnimationFrame(schleife);
}
los().catch((f: unknown) => { console.error(f); $('.laden').textContent = 'Der Editor konnte nicht starten. Bitte lade die Seite neu.'; });

// Für Prüfungen
if (import.meta.env.DEV) Object.assign(window, { arenaschau: { welt, springe, baue, get stand() { return { film: band.film && { id: band.film.id, stimmt: band.stimmt, marken: band.marken }, mitSpiel, stelle, anlauf, laeuft, kampf, laenge: band.laenge, wuensche, kaempfe: band.kaempfe }; } } });
