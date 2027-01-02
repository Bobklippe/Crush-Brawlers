/**
 * Klang-Editor: jede Bewegung jeder Figur in 3D ansehen und ihr zwei Klänge geben, aus Vorschlägen, dem Mikrofon oder einer Datei.
 * Im Spiel wechseln sich die beiden zufällig ab. Fertige Zuteilungen gehen als Wunsch in die gemeinsame Liste.
 * Eigene Aufnahmen gehen erst beim Abschicken mit, zugeschnitten und nur fürs Team.
 */
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '../arenaschau/arenaschau.css';
import './klangschau.css';
import { MOUSE, PerspectiveCamera, TOUCH, Vector3 } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { haltAktuell } from '../aktuell';
import { JE_SEKUNDE } from '../arenaschau/band';
import { Welt } from '../bild/welt';
import { diktiert, mitMikrofon } from '../diktat';
import { WAHL, type Wahl } from '../einstellungen';
import { Geschehen } from '../klang/geschehen';
import { ton as spielton } from '../klang/ton';
import { Ablehnung, konto } from '../netz/konto';
import type { Ereignis } from '../regeln/spiel';
import { FIGUREN } from '../regeln/werte';
import { deutsch } from '../texte';
import { amMenue, GRIFF, MENUE, ziehgriff } from '../werkbank';
import { alsWav, anschlag, entschluessle, hebeAuf, holeAuf, huelle, klingt, spiele, spitze, still, ton, versatz, wirfWeg, type Schnitt } from './klang';
import { bewegungen, fuehreVor, type Bewegung, type Vorfuehrung } from './zuege';

type Nr = 0 | 1;
/** Einer der beiden Klänge einer Bewegung. `q`: Nummer des Vorschlags oder 'eigen'. `s`: Millisekunden früher oder später. `vorlage`: nur als Muster für einen fertigen Klang. */
interface Platz extends Schnitt { q: number | 'eigen'; s: number; vorlage?: boolean; name: string; /** Liegt die Aufnahme schon beim Team: Nummer auf dem Server und welches Stück davon. */ t?: { nr: number; von: number; bis: number } }
interface Stand { k: [Platz | null, Platz | null]; text: string; gesendet?: boolean }
interface Vorschlag { name: string; ab: number; dauer: number }
/** Vorschläge je Bewegung. Was unter `*` steht, gibt es bei jeder Bewegung, so wie Adnayas echte Aufnahmen. */
interface Vorrat { b: AudioBuffer; l: Record<string, Vorschlag[]> }

const schau = document.querySelector<HTMLElement>('#schau')!, SPEICHER = 'klangschau', ANZEIGE: Record<Wahl, string> = { tilda: 'Tilda', onno: 'Onno', adnaya: 'Adnaya', kai: 'Beepbob', sojina: 'Sojina' };
const DREIECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z"/></svg>';
schau.innerHTML = `
  <div class="buehne"><canvas id="bild"></canvas><p class="jetzt" role="status"></p><p class="laden">Die Bühne wird aufgebaut …</p>
    <div class="kopf"><header><h1>Klang-Editor</h1></header>
      <div class="werkzeug"><button data-tu="ansicht" title="Ansicht zurücksetzen">Ansicht</button></div></div></div>
  <section class="zeit" aria-label="Zeit">
    <div class="balken"><div class="streifen"><i class="klangbeginn" title="Hier setzt der Klang ein"></i></div><input type="range" min="0" step="1" value="0" aria-label="Zeitpunkt" /></div>
    <div class="reihe">${MENUE('Figur', WAHL.map((f) => [f, ANZEIGE[f]]))}<button data-tu="spielen" class="haupt">Abspielen</button><button data-tu="zweimal" title="Spielt die Bewegung zweimal schnell hintereinander: erst Klang 1, dann Klang 2, wie im Spiel">Zweimal wie im Spiel</button><button data-tu="loop" title="Wiederholt den Klang, bis du ihn wieder ausschaltest. Sind zwei Klänge gewählt, wechseln sie sich ab">Loop</button><button data-tu="langsam">Zeitlupe</button></div>
  </section>
  <aside>${GRIFF}<div class="innen">
    <div class="wahl"><button data-tu="davor" aria-label="Vorige Bewegung">‹</button><select aria-label="Bewegung"></select><button data-tu="danach" aria-label="Nächste Bewegung">›</button></div>
    <div class="wuensche">
      <div class="plaetze" role="group" aria-label="Zwei Klänge, der zweite kommt bei schnellem Wiederholen"><button data-platz="0"></button><button data-platz="1"></button></div>
      <div class="quellen"></div>
      <div class="eigen"><button data-tu="aufnehmen">Selbst aufnehmen</button><button data-tu="datei">Ton oder Video wählen</button><input type="file" accept="audio/*,video/*" hidden /></div>
      <div class="fein">
        <div class="welle"><canvas></canvas><button data-griff="von" role="slider" aria-label="Anfang"></button><button data-griff="bis" role="slider" aria-label="Ende"></button></div>
        <div class="regler">
          <label for="r-laut">Lautstärke</label><input id="r-laut" data-regler="laut" type="range" min="10" max="200" step="5" /><output></output>
          <label for="r-hoehe">Tonhöhe</label><input id="r-hoehe" data-regler="hoehe" type="range" min="60" max="160" step="2" /><output></output>
          <label for="r-s">Einsatz</label><input id="r-s" data-regler="s" type="range" min="-200" max="400" step="10" /><output></output></div>
        <div class="zweck" role="group" aria-label="Wofür ist die Aufnahme?"><button data-zweck="so">Genau so verwenden</button><button data-zweck="vorlage">Nur als Vorlage</button></div>
        <p class="leise zweckhilfe"></p>
      </div>
      <div class="text"><textarea rows="2" maxlength="400" placeholder="Wie soll es klingen? Zum Beispiel: wie ein nasser Lappen auf Holz, dumpfer, kürzer …"></textarea></div>
    </div>
    <div class="unten"><p class="leise melde" role="status"></p><button data-tu="senden" class="haupt">In die Wunschliste legen</button><button data-tu="sichern">Aufnahme sichern</button></div>
  </div></aside>`;
const $ = <T extends HTMLElement>(s: string) => schau.querySelector<T>(s)!, alle = (s: string) => schau.querySelectorAll<HTMLElement>(s), knopf = (t: string) => $<HTMLButtonElement>(`[data-tu=${t}]`);
const bild = $<HTMLCanvasElement>('#bild'), zeitregler = $<HTMLInputElement>('.balken input'), wahl = $<HTMLSelectElement>('.wahl select'), melde = $('.melde'), feld = $<HTMLTextAreaElement>('textarea'), datei = $<HTMLInputElement>('input[type=file]');

// --- Was ausgesucht ist ---

let alles: Record<string, Stand> = {};
try { const a: unknown = JSON.parse(localStorage.getItem(SPEICHER) ?? '{}'); if (a && typeof a === 'object') alles = a as typeof alles; } catch { /* kein Speicher */ }
/** Ein Wunsch aus der Liste wird nur angesehen und überschreibt nichts. */
let nurAnsehen = false;
/** Öffnet der Clan-Chef oder der Verfasser einen Wunsch, kann er ihn hier berichtigen, bevor er freigegeben wird. */
let berichtigt: { nr: number; fassung: number } | null = null;
const merke = () => { if (!nurAnsehen) try { localStorage.setItem(SPEICHER, JSON.stringify(alles)); } catch { /* voll */ } };
let figur: Wahl = 'tilda', liste: Bewegung[] = [], zug = '', platz: Nr = 0;
const kennung = () => `${figur}|${zug}`, name = (b: Bewegung) => ('text' in b.name ? deutsch[b.name.text] : b.name.fest);
const LEER: Stand = { k: [null, null], text: '' };
const stand = (): Stand => alles[kennung()] ?? LEER, jetzt = () => stand().k[platz];
function aendere(tu: (s: Stand) => void): void { const s = alles[kennung()] ??= { k: [null, null], text: '' }; tu(s); s.gesendet = false; merke(); }

// --- Klänge laden ---

const vorraete = new Map<Wahl, Promise<Vorrat | null>>(), eigene = new Map<string, AudioBuffer | null>();
let vorrat: Vorrat | null = null, laedt = true;
function ladeVorrat(f: Wahl): Promise<Vorrat | null> {
  let v = vorraete.get(f);
  if (!v) vorraete.set(f, v = (async () => {
    try {
      const [t, l] = await Promise.all([fetch(`./klangvorschlaege/${f}.mp3`), fetch(`./klangvorschlaege/${f}.json`)]);
      if (!t.ok || !l.ok) return null;
      const b = await entschluessle(await t.arrayBuffer()), alles = await l.json() as Vorrat['l'], um = versatz(b);
      for (const v of Object.values(alles).flat()) v.ab += um;
      return { b, l: alles };
    } catch { return null; }
  })());
  return v;
}
/** Klänge, die Claude nach euren Aufnahmen und Texten gemacht hat. Sie liegen beim Team auf dem Server, `nr` ist die Nummer des Tons. */
interface Fassung { nr: number; b: string; n: string; post: number }
let fertige: Fassung[] = [];
async function ladeFertige(f: Wahl): Promise<void> {
  if (!konto.angemeldet) return;
  try { const r = await konto.fassungen(f); if (figur === f) { fertige = r; maleKlang(); } } catch { /* nicht im Team oder kein Netz */ }
}
const hierFertig = (): Fassung[] => fertige.filter((x) => x.b === zug), istFertig = (p: Platz | null | undefined): boolean => !!p?.t && fertige.some((x) => x.nr === p.t!.nr);
async function nimmFertige(nr: number): Promise<void> {
  const v = fertige.find((x) => x.nr === nr)!, wohin = kennung(), n = platz;
  if (jetzt()?.t?.nr === nr) { hoere(); return; }
  melde.textContent = 'Der Klang wird geladen …';
  try {
    const roh = await konto.holeAnhang('ton', nr), b = await entschluessle(await roh.arrayBuffer());
    if (wohin !== kennung() || n !== platz) return;
    melde.textContent = '';
    if (!belege({ q: 'eigen', name: v.n, von: 0, bis: b.duration, laut: 1, hoehe: 1, s: 0, t: { nr, von: 0, bis: b.duration } })) return;
    eigene.set(eigenName(n), b);
    maleKlang(); hoere();
    if (!nurAnsehen) await hebeAuf(eigenName(n), roh).catch(() => undefined);
  } catch { melde.textContent = 'Der Klang ist gerade nicht zu bekommen. Versuch es bitte noch einmal.'; }
}
const auswahl = (): Vorschlag[] => vorrat?.l[zug] ?? vorrat?.l['*'] ?? [];
const eigenName = (n: Nr = platz) => `${kennung()}|${n}`;
const puffer = (p: Platz | null | undefined, n: Nr = platz): AudioBuffer | null => (!p ? null : p.q === 'eigen' ? eigene.get(eigenName(n)) ?? null : vorrat?.b ?? null);
/** Das Stück, aus dem geschnitten wird: beim Vorschlag nur dieser, sonst die ganze Aufnahme. */
function bereich(p: Platz, b: AudioBuffer): [number, number] { const v = typeof p.q === 'number' ? auswahl()[p.q] : undefined; return v ? [v.ab, v.ab + v.dauer] : [0, b.duration]; }
async function ladeEigene(): Promise<void> {
  const wer = kennung();
  for (const n of [0, 1] as const) {
    const e = `${wer}|${n}`;
    if (alles[wer]?.k[n]?.q !== 'eigen' || eigene.has(e)) continue;
    let b: AudioBuffer | null = null;
    try { const roh = await holeAuf(e); if (roh) b = await entschluessle(await roh.arrayBuffer()); } catch { /* fehlt auf diesem Gerät */ }
    eigene.set(e, b);
    if (wer === kennung()) maleKlang();
  }
}

// --- Bühne ---

const welt = new Welt(bild), auge = new PerspectiveCamera(30, 16 / 9, 0.5, 400), dreh = new OrbitControls(auge, bild);
Object.assign(dreh, { enableDamping: true, dampingFactor: 0.16, minDistance: 3, maxDistance: 40, minAzimuthAngle: -1.25, maxAzimuthAngle: 1.25, minPolarAngle: 0.5, maxPolarAngle: 1.75, enablePan: false });
dreh.mouseButtons = { LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE };
dreh.touches = { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE };
let vor: Vorfuehrung = fuehreVor('tilda', 'boden-0'), aufBuehne = '', stelle = 0, laeuft = false, langsam = false, rest = 0;
/** Wie oft die Bewegung noch folgt, welcher Klang dran ist und ob er schon erklungen ist. */
let noch = 0, dran: Nr = 0, wieImSpiel = false, erklungen = false, loop = false;
const geschehen = new Geschehen(), mitte = new Vector3(), ziel = new Vector3();
/** Die Kamera folgt der Figur, der Blickwinkel gehört dem Benutzer. */
function folge(hart = false): void {
  const k = vor.staende[stelle]!.kaempfer[0]!;
  ziel.set(k.x / 1000 + 0.35, Math.max(-6, k.y / 1000 + 0.95), 0);
  if (hart) mitte.copy(ziel); else mitte.lerp(ziel, 0.14);
  auge.position.add(mitte).sub(dreh.target);
  dreh.target.copy(mitte);
}
function ansicht(): void { folge(true); auge.position.set(mitte.x + 0.6, mitte.y + 0.7, auge.aspect < 1 ? 12.5 : 9.5); dreh.update(); }

/** `oft` 1 spielt den gewählten Klang. Mehrmals: wie im Spiel erst Klang 1, dann im Wechsel. Der Loop hängt immer wieder eine Runde an. */
function starte(oft: number): void {
  void ton();
  still(); geschehen.neu();
  const [a, b] = stand().k;
  wieImSpiel = oft > 1;
  dran = wieImSpiel ? (b && !a ? 1 : 0) : platz;
  noch = oft - 1; stelle = 0; rest = 0; erklungen = false; laeuft = true;
  maleKnoepfe();
}
/** Nach einer Änderung noch einmal von vorn. Im Loop bleibt es beim Wechsel der zwei Klänge, der gerade bearbeitete kommt zuerst. */
function nochmal(): void { const beide = loop && wieImSpiel; starte(beide ? 2 : 1); if (beide && jetzt()) dran = platz; }
function schalteLoop(): void {
  loop = !loop;
  if (!loop) halte(); else if (laeuft) maleKnoepfe(); else starte(stand().k[0] && stand().k[1] ? 2 : 1);
}
function halte(): void { laeuft = wieImSpiel = false; still(); maleKnoepfe(); }
function zeige(f: Wahl, id?: string): void {
  if (berichtigt && (f !== figur || id !== zug)) { melde.textContent = 'Du änderst gerade einen Wunsch. Für andere Bewegungen öffne den Klang-Editor neu.'; wahl.value = zug; return; }
  if (f !== figur || !liste.length) {
    figur = f;
    liste = bewegungen(f);
    const gruppen = new Map<string, HTMLOptGroupElement>();
    for (const b of liste) { let g = gruppen.get(b.gruppe); if (!g) { g = document.createElement('optgroup'); g.label = b.gruppe; gruppen.set(b.gruppe, g); } g.append(new Option(name(b), b.id)); }
    wahl.replaceChildren(...gruppen.values());
    vorrat = null; laedt = true; fertige = [];
    void ladeFertige(f);
    void ladeVorrat(f).then((v) => { if (figur === f) { vorrat = v; laedt = false; maleKlang(); } });
  }
  zug = liste.some((b) => b.id === id) ? id! : liste[0]!.id;
  platz = 0;
  wahl.value = zug;
  still(); laeuft = false; melde.textContent = '';
  vor = fuehreVor(f, zug);
  if (aufBuehne !== vor.figuren.join()) { aufBuehne = vor.figuren.join(); welt.starte(2, vor.figuren, [0, 1], 'dachgarten'); }
  wieImSpiel = !!stand().k[0] && !!stand().k[1];
  stelle = 0; zeitregler.max = String(vor.staende.length - 1); zeitregler.value = '0';
  geschehen.neu(); ansicht(); void ladeEigene();
  feld.value = stand().text;
  maleKnoepfe(); maleKlang();
}

// --- Leiste ---

const sek = (s: number) => `${s.toFixed(2).replace('.', ',')} s`, mitZeichen = (n: number) => `${n > 0 ? '+' : '−'}${Math.abs(n)} %`;
const WERTE = {
  laut: (p: Platz): [number, string] => [Math.round(p.laut * 100), `${Math.round(p.laut * 100)} %`],
  hoehe: (p: Platz): [number, string] => { const n = Math.round(p.hoehe * 100); return [n, n === 100 ? 'normal' : mitZeichen(n - 100)]; },
  s: (p: Platz): [number, string] => [p.s, p.s ? `${p.s > 0 ? '+' : '−'}${sek(Math.abs(p.s) / 1000)}` : 'genau'],
};
function maleKnoepfe(): void {
  knopf('spielen').textContent = laeuft ? 'Anhalten' : 'Abspielen';
  knopf('langsam').setAttribute('aria-pressed', String(langsam)); knopf('loop').setAttribute('aria-pressed', String(loop));
  const b = liste.find((x) => x.id === zug);
  if (b) $('.jetzt').textContent = `${ANZEIGE[figur]}: ${name(b)}`;
  $<HTMLSelectElement>('.ortwahl').value = figur;
}
function hinweis(t: string): HTMLElement { const h = document.createElement('p'); h.className = 'leise'; h.textContent = t; return h; }
function zeile(q: string, t: string, an: boolean): HTMLElement {
  const k = document.createElement('button'), e = document.createElement('span');
  k.dataset.quelle = q; k.setAttribute('aria-pressed', String(an)); k.innerHTML = DREIECK; e.textContent = t; k.append(e);
  return k;
}
function maleKlang(): void {
  const s = stand(), p = jetzt(), da = auswahl(), b = puffer(p), gemacht = istFertig(p), eigen = p?.q === 'eigen' && !gemacht, quellen = $('.quellen'), rollt = quellen.scrollTop;
  for (const n of [0, 1] as const) {
    const k = $(`[data-platz="${n}"]`), q = s.k[n], u = document.createElement('small');
    u.textContent = q ? q.name + (q.vorlage ? ', Vorlage' : '') : 'wie bisher im Spiel';
    k.replaceChildren(`Klang ${n + 1}`, u);
    k.setAttribute('aria-pressed', String(n === platz));
  }
  quellen.replaceChildren(zeile('', 'Wie bisher im Spiel', !p), ...(eigen ? [zeile('eigen', p.name, true)] : []), ...hierFertig().map((v) => zeile(`f${v.nr}`, `${v.n} (für euch gemacht)`, p?.t?.nr === v.nr)), ...da.map((v, i) => zeile(String(i), vorrat?.l[zug] ? `${i + 1}. ${v.name}` : v.name, p?.q === i)));
  if (!da.length) quellen.append(hinweis(laedt ? 'Die Vorschläge werden geladen …' : 'Die fünf Vorschläge für diese Bewegung sind noch in Arbeit.'));
  if (p?.q === 'eigen' && !b && eigene.has(eigenName())) quellen.append(hinweis('Diese Aufnahme ist hier nicht zu hören. Dafür musst du im Spiel angemeldet und im Clan sein.'));
  quellen.scrollTop = rollt;
  $('.fein').hidden = !b;
  $('.zweck').hidden = $('.zweckhilfe').hidden = !eigen;
  knopf('sichern').hidden = p?.q !== 'eigen' || !b;
  if (p && b) {
    for (const r of alle('[data-regler]') as NodeListOf<HTMLInputElement>) { const [w, t] = WERTE[r.dataset.regler as keyof typeof WERTE](p); r.value = String(w); (r.nextElementSibling as HTMLOutputElement).value = t; }
    for (const k of alle('[data-zweck]')) k.setAttribute('aria-pressed', String((k.dataset.zweck === 'vorlage') === !!p.vorlage));
    $('.zweckhilfe').textContent = p.vorlage ? 'Claude macht daraus fünf fertige Klänge, die ähnlich verlaufen. Sie erscheinen später hier in der Liste. Beschreibe unten, wonach es klingen soll. Die Aufnahme geht erst beim Abschicken mit, hören kann sie nur euer Clan.' : 'So wie zugeschnitten kommt sie ins Spiel, sobald der Clan-Chef sie freigibt. Dann ist sie öffentlich zu hören. Bis dahin hört sie nur euer Clan.';
    maleWelle();
  }
  $('.klangbeginn').style.left = `${(100 * Math.max(0, vor.beginn + ((p?.s ?? 0) * JE_SEKUNDE) / 1000)) / (vor.staende.length - 1)}%`;
  for (const o of wahl.options) { const a = alles[`${figur}|${o.value}`], n = a ? a.k.filter(Boolean).length : 0; o.text = name(liste.find((x) => x.id === o.value)!) + (a?.gesendet ? ' ✓' : n ? ` (${n} von 2)` : ''); }
  maleSenden();
}
function maleSenden(): void {
  const s = stand(), k = knopf('senden');
  k.disabled = (nurAnsehen && !berichtigt) || !!s.gesendet || (!s.k[0] && !s.k[1] && !s.text.trim());
  k.textContent = s.gesendet ? 'Liegt in der Wunschliste' : berichtigt ? 'Änderung speichern' : 'In die Wunschliste legen';
}
const stueck = (b: AudioBuffer, a: number, z: number) => b.getChannelData(0).subarray(Math.floor(a * b.sampleRate), Math.max(Math.floor(a * b.sampleRate) + 1, Math.floor(z * b.sampleRate)));
function maleWelle(): void {
  const p = jetzt(), b = puffer(p), l = $<HTMLCanvasElement>('.welle canvas');
  if (!p || !b || !l.clientWidth) return;
  const f = devicePixelRatio || 1, w = l.width = Math.round(l.clientWidth * f), h = l.height = Math.round(l.clientHeight * f), s = l.getContext('2d')!, [a, z] = bereich(p, b), n = Math.floor(w / (3 * f));
  huelle(stueck(b, a, z), n).forEach((x, i) => { const t = a + ((i + 0.5) / n) * (z - a), y = Math.max(2 * f, x * h * 0.9); s.fillStyle = t >= p.von && t <= p.bis ? '#ffc861' : '#5a4490'; s.fillRect(i * 3 * f, (h - y) / 2, 2 * f, y); });
  for (const g of ['von', 'bis'] as const) { const k = $(`[data-griff=${g}]`); k.style.left = `${((p[g] - a) / (z - a)) * 100}%`; k.setAttribute('aria-valuetext', sek(p[g] - a)); k.setAttribute('aria-valuenow', String(Math.round((p[g] - a) * 100))); }
}
function hoere(): void { if (loop) { nochmal(); return; } const p = jetzt(), b = puffer(p); still(); if (p && b) spiele(b, p); }
function schneide(g: 'von' | 'bis', t: number): void {
  const p = jetzt(), b = puffer(p);
  if (!p || !b) return;
  const [a, z] = bereich(p, b);
  aendere(() => { p[g] = g === 'von' ? Math.max(a, Math.min(p.bis - 0.04, t)) : Math.min(z, Math.max(p.von + 0.04, t)); });
  maleWelle(); maleSenden();
}
for (const k of alle('[data-griff]')) {
  const g = k.dataset.griff as 'von' | 'bis';
  k.addEventListener('pointerdown', (e) => { k.setPointerCapture(e.pointerId); e.preventDefault(); k.focus(); });
  k.addEventListener('pointermove', (e) => {
    const p = jetzt(), b = puffer(p);
    if (!p || !b || !k.hasPointerCapture(e.pointerId)) return;
    const r = $('.welle').getBoundingClientRect(), [a, z] = bereich(p, b);
    schneide(g, a + ((e.clientX - r.left) / r.width) * (z - a));
  });
  k.addEventListener('pointerup', hoere);
  k.addEventListener('keydown', (e) => { const p = jetzt(); if (p && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); schneide(g, p[g] + (e.key === 'ArrowLeft' ? -0.01 : 0.01)); } });
}
$('.welle canvas').addEventListener('click', hoere);

// --- Eigener Klang ---

/** So lang darf ein eigener Klang höchstens sein, in Sekunden. Das reicht auch für den längsten Super. */
const LAENGSTENS = 12;
let recorder: MediaRecorder | null = null;
async function nimmTon(roh: Blob, benannt: string, wohin: string, n: Nr): Promise<void> {
  melde.textContent = 'Der Ton wird herausgeholt …';
  try {
    let b = await entschluessle(await roh.arrayBuffer());
    // Aus langen Videos nur den Anfang behalten, sonst läuft der Speicher voll
    const gekuerzt = b.duration > 90;
    if (gekuerzt) b = await entschluessle(await alsWav(b, 0, 90).arrayBuffer());
    const d = b.getChannelData(0);
    if (spitze(d) < 0.004) { melde.textContent = 'Darin ist nichts zu hören. Versuch es bitte noch einmal, etwas näher am Mikrofon.'; return; }
    if (wohin !== kennung()) return;
    const e = eigenName(n), a = anschlag(d, b.sampleRate);
    eigene.set(e, b);
    aendere((s) => { s.k[n] = { q: 'eigen', name: benannt, von: a.von, bis: Math.min(a.bis, a.von + LAENGSTENS), laut: 1, hoehe: 1, s: 0, vorlage: true }; });
    platz = n;
    melde.textContent = gekuerzt ? 'Die Datei ist lang, ich habe die ersten 90 Sekunden genommen.' : '';
    maleKlang(); hoere();
    await hebeAuf(e, alsWav(b)).catch(() => { melde.textContent = 'Der Speicher des Browsers nimmt die Aufnahme nicht an. Sie ist nach dem Schließen weg.'; });
  } catch { melde.textContent = 'Diesen Ton kann dein Browser nicht lesen. Nimm bitte eine andere Datei.'; }
}
async function nimmAuf(): Promise<void> {
  const k = knopf('aufnehmen');
  if (recorder) { recorder.stop(); return; }
  halte();
  k.disabled = true;
  try {
    // Alles Verschönern aus: Das Handy hält Geräusche sonst für Lärm und filtert sie weg
    const strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }), r = new MediaRecorder(strom), teile: Blob[] = [], wohin = kennung(), n = platz, ab = Date.now();
    const male = () => { const t = (Date.now() - ab) / 1000; k.textContent = `Fertig (${t.toFixed(1).replace('.', ',')} s)`; if (t > LAENGSTENS && r.state === 'recording') r.stop(); }, uhr = setInterval(male, 100);
    recorder = r;
    r.ondataavailable = (e) => { if (e.data.size) teile.push(e.data); };
    r.onstop = () => { clearInterval(uhr); recorder = null; strom.getTracks().forEach((t) => t.stop()); k.classList.remove('nimmt'); k.textContent = 'Selbst aufnehmen'; void nimmTon(new Blob(teile, { type: r.mimeType }), 'Eigene Aufnahme', wohin, n); };
    r.start();
    k.classList.add('nimmt'); male();
    melde.textContent = 'Ich nehme auf. Mach das Geräusch und tippe dann auf „Fertig“.';
  } catch (f) { melde.textContent = f instanceof DOMException && f.name === 'NotAllowedError' ? 'Das Mikrofon ist gesperrt. Tippe oben neben der Adresse auf das Symbol und erlaube das Mikrofon.' : 'Ich finde kein Mikrofon.'; }
  k.disabled = false;
}
/** Legt etwas anderes auf den Platz. Eine eigene Aufnahme geht dabei verloren, deshalb vorher fragen. */
function belege(neu: Platz | null): boolean {
  if (jetzt()?.q === 'eigen') {
    if (!nurAnsehen && !istFertig(jetzt()) && !confirm('Deine Aufnahme wird dabei gelöscht. Trotzdem?')) return false;
    if (!nurAnsehen) void wirfWeg(eigenName()).catch(() => undefined);
    eigene.delete(eigenName());
  }
  aendere((s) => { s.k[platz] = neu; });
  return true;
}

// --- Abschicken ---

const rund = (x: number) => Math.round(x * 1000) / 1000;
/** Legt neue Aufnahmen auf den Server. Ein engerer Schnitt braucht keine neue Datei. */
async function ladeHoch(s: Stand): Promise<void> {
  for (const n of [0, 1] as const) {
    const p = s.k[n], b = p?.q === 'eigen' ? puffer(p, n) : null;
    if (!p || !b || (p.t && p.von >= p.t.von - 0.001 && p.bis <= p.t.bis + 0.001)) continue;
    melde.textContent = 'Deine Aufnahme wird hochgeladen …';
    p.t = { nr: await konto.schickeAnhang('ton', alsWav(b, p.von, p.bis)), von: p.von, bis: p.bis };
    merke();
  }
}
/** Alles, was nötig ist, um den Klang einzubauen. `t`: Nummer der Aufnahme auf dem Server, `m`: nur als Muster. */
function alsZeile(s: Stand): string {
  return `#${JSON.stringify({ f: figur, b: zug, k: s.k.map((p, i) => {
    if (!p) return null;
    const b = puffer(p, i as Nr), ab = p.t ? p.t.von : b ? bereich(p, b)[0] : 0;
    return { q: p.q, n: p.name.slice(0, 30), a: Math.max(0, rund(p.von - ab)), e: rund(p.bis - ab), l: rund(p.laut), h: rund(p.hoehe), s: p.s, ...(p.vorlage ? { m: 1 } : {}), ...(p.t ? { t: p.t.nr } : {}) };
  }) })}`;
}
const ABSAGE: Partial<Record<string, string>> = {
  abgemeldet: 'Dafür musst du in diesem Browser im Spiel angemeldet sein. Deine Auswahl bleibt gespeichert.', nurTeam: 'Die Wunschliste gibt es nur für den Clan HenSoKai.',
  veraltet: 'Der Wunsch wurde inzwischen geändert oder freigegeben. Öffne ihn bitte noch einmal aus der Wunschliste.', nurChef: 'Diesen Wunsch können nur der Verfasser und der Clan-Chef ändern.',
  zuoft: 'Das waren sehr viele Nachrichten. Bitte in ein paar Minuten noch einmal.', netz: 'Keine Verbindung. Deine Auswahl ist noch da, versuch es gleich noch einmal.',
};
async function sende(): Promise<void> {
  const s = stand(), b = liste.find((x) => x.id === zug)!;
  knopf('senden').disabled = true;
  try {
    if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
    await ladeHoch(s);
    const worte = s.k.map((p, i) => `Klang ${i + 1}: ${p ? p.name + (p.q !== 'eigen' ? '' : p.vorlage ? ' (nur als Vorlage)' : ' (genau so)') : 'wie bisher'}`).join('\n');
    const t = `${ANZEIGE[figur]}, ${name(b)}\n${worte}${s.text.trim() ? `\n„${s.text.trim()}“` : ''}`;
    if (berichtigt) { await konto.wuensche({ tat: 'aendere', ...berichtigt, text: t, zeile: alsZeile(s) }); berichtigt.fassung++; } else await konto.schicke(`${t}\n${alsZeile(s)}`, 'klang');
    s.gesendet = true;
    merke();
    melde.textContent = berichtigt ? 'Gespeichert. Freigeben kann ihn der Clan-Chef in der Wunschliste.' : 'Liegt in der Wunschliste unter „Klänge“. Der Clan-Chef entscheidet, was an Claude geht.';
  } catch (f) { melde.textContent = ABSAGE[f instanceof Ablehnung ? f.grund : 'netz'] ?? 'Das hat nicht geklappt. Versuch es bitte noch einmal.'; }
  maleKlang();
}
function sichere(): void {
  const p = jetzt(), b = puffer(p);
  if (!p || !b) return;
  const a = document.createElement('a'), u = URL.createObjectURL(alsWav(b, p.von, p.bis));
  a.href = u; a.download = `klang-${figur}-${zug}-${platz + 1}.wav`; a.click();
  setTimeout(() => URL.revokeObjectURL(u), 5000);
}

// --- Bedienung ---

const blaettere = (n: number) => { const i = liste.findIndex((b) => b.id === zug); zeige(figur, liste[(i + n + liste.length) % liste.length]!.id); nochmal(); };
const TUN: Record<string, () => void> = {
  ansicht, davor: () => blaettere(-1), danach: () => blaettere(1), langsam: () => { langsam = !langsam; maleKnoepfe(); },
  loop: schalteLoop, spielen: () => { if (laeuft) halte(); else starte(1); }, zweimal: () => starte(2),
  aufnehmen: () => void nimmAuf(), datei: () => datei.click(), senden: () => void sende(), sichern: sichere,
};
schau.addEventListener('click', (e) => {
  const k = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!k) return;
  const { tu, platz: n, quelle, zweck } = k.dataset;
  // Während der Aufnahme beendet jeder andere Knopf nur die Aufnahme
  if (recorder && tu !== 'aufnehmen') { recorder.stop(); return; }
  // Beim Diktieren stört der Loop
  if (k.matches('.mikro')) halte();
  if (tu) TUN[tu]?.();
  else if (n) { platz = Number(n) as Nr; maleKlang(); hoere(); }
  else if (quelle === 'eigen') hoere();
  else if (quelle === '') { if (!jetzt() || belege(null)) { maleKlang(); nochmal(); } }
  else if (quelle?.startsWith('f')) void nimmFertige(Number(quelle.slice(1)));
  else if (quelle) {
    const i = Number(quelle), v = auswahl()[i]!;
    if (jetzt()?.q !== i && !belege({ q: i, name: v.name, von: v.ab, bis: v.ab + v.dauer, laut: 1, hoehe: 1, s: 0 })) return;
    maleKlang(); hoere();
  } else if (zweck) { aendere((s) => { s.k[platz]!.vorlage = zweck === 'vorlage'; }); maleKlang(); }
});
// Auch hier beendet ein Wechsel während der Aufnahme nur die Aufnahme
amMenue($('.ortwahl'), () => figur, (f) => { if (recorder) { recorder.stop(); $<HTMLSelectElement>('.ortwahl').value = figur; } else { zeige(f as Wahl, zug); if (loop) nochmal(); } });
wahl.addEventListener('change', () => { zeige(figur, wahl.value); nochmal(); wahl.blur(); });
datei.addEventListener('change', () => { const d = datei.files?.[0]; datei.value = ''; if (d) void nimmTon(d, d.name.replace(/\.\w+$/, '').slice(0, 30), kennung(), platz); });
zeitregler.addEventListener('input', () => { halte(); stelle = Number(zeitregler.value); folge(true); });
feld.addEventListener('input', () => { aendere((s) => { s.text = feld.value; }); maleSenden(); });
for (const r of alle('[data-regler]') as NodeListOf<HTMLInputElement>) {
  const w = r.dataset.regler as keyof typeof WERTE;
  r.addEventListener('input', () => { aendere((s) => { s.k[platz]![w] = w === 's' ? Number(r.value) : Number(r.value) / 100; }); maleKlang(); });
  // Den Einsatz beurteilt man nur zusammen mit der Bewegung
  r.addEventListener('change', () => { if (w === 's') nochmal(); else hoere(); });
}
addEventListener('keydown', (e) => { if (e.code === 'Space' && !(e.target as HTMLElement).matches('textarea, input, button, select')) { e.preventDefault(); TUN.spielen!(); } });
mitMikrofon(feld);

// --- Seitenleiste: quer rechts, hochkant unten ---

const LEISTE = 'klangschau-leiste', leiste = $('aside'), neben = () => schau.clientWidth > schau.clientHeight, lage = () => (neben() ? 'neben' : 'unten');
let teil: Partial<Record<string, number>> = {}, offen = 0;
try { teil = JSON.parse(localStorage.getItem(LEISTE) ?? '{}') as typeof teil; } catch { /* kein Speicher */ }
const ueblich = () => (neben() ? Math.min(0.44, 390 / schau.clientWidth) : 0.48), anteil = () => teil[lage()] ?? ueblich();
function stelleLeiste(): void {
  const t = anteil();
  schau.classList.toggle('neben', neben()); leiste.classList.toggle('zu', !t);
  schau.style.setProperty('--leiste', t ? `${Math.round(t * (neben() ? schau.clientWidth : schau.clientHeight))}px` : neben() ? 'calc(30px + env(safe-area-inset-right))' : 'calc(30px + env(safe-area-inset-bottom))');
  maleWelle();
}
function setzeLeiste(t: number): void {
  // Schmaler als ein Daumen breit ist sie nutzlos, dann lieber ganz zu
  const klein = (neben() ? 150 : 90) / (neben() ? schau.clientWidth : schau.clientHeight);
  teil[lage()] = t < klein ? 0 : Math.min(0.66, t);
  if (anteil()) offen = anteil();
  stelleLeiste();
}
ziehgriff($('.griff'), schau, { neben, groesse: anteil, setze: setzeLeiste, klappe: () => { const t = anteil(); if (t) offen = t; setzeLeiste(t ? 0 : offen || ueblich()); }, merke: () => { try { localStorage.setItem(LEISTE, JSON.stringify(teil)); } catch { /* egal */ } } });

// --- Schleife ---

function schritt(was: Ereignis[]): void {
  const neu = vor.ereignisse[++stelle]!, p = stand().k[dran], b = puffer(p, dran);
  was.push(...neu);
  // Der alte Klang der Bewegung schweigt, sobald ein neuer ausgesucht ist. Alles andere klingt weiter
  geschehen.hoere(b && stelle === vor.beginn ? neu.filter((e) => e.wer !== 0) : neu, vor.staende[stelle]!, (i) => vor.figuren[i]!);
  if (p && b && !erklungen && stelle >= vor.beginn + (p.s * JE_SEKUNDE) / 1000) { erklungen = true; spiele(b, { ...p, hoehe: p.hoehe * (wieImSpiel ? 0.97 + Math.random() * 0.06 : 1) }); }
}
let letztes = 0;
function schleife(t: number): void {
  requestAnimationFrame(schleife);
  const dt = Math.min(0.1, (t - letztes) / 1000 || 0), breit = bild.clientWidth / Math.max(1, bild.clientHeight), ende = vor.staende.length - 1, was: Ereignis[] = [];
  letztes = t;
  if (Math.abs(breit - auge.aspect) > 0.001) { const kippt = breit < 1 !== auge.aspect < 1; auge.aspect = breit; auge.updateProjectionMatrix(); welt.passeAn(); if (kippt) ansicht(); }
  let davor = vor.staende[stelle]!;
  if (laeuft) {
    rest += dt * JE_SEKUNDE * (langsam ? 0.25 : 1);
    while (rest >= 1 && laeuft) {
      rest--;
      // Beim schnellen Doppel beginnt die zweite Runde gleich nach dem Schlag
      if (stelle >= (noch || (loop && wieImSpiel) ? Math.min(ende, vor.beginn + 26) : ende)) {
        if (!noch && !loop) { laeuft = false; maleKnoepfe(); break; }
        // Einzeln darf ein langer Klang erst ausklingen
        if (!wieImSpiel) { if (klingt()) continue; geschehen.neu(); }
        noch = Math.max(0, noch - 1); stelle = 0; erklungen = false;
        if (wieImSpiel && stand().k[0] && stand().k[1]) dran = dran ? 0 : 1;
      }
      davor = vor.staende[stelle]!;
      schritt(was);
    }
    zeitregler.value = String(stelle);
    if (zug !== 'rennen' || !stand().k[dran]) geschehen.begleite(vor.staende[stelle]!, (i) => FIGUREN[vor.figuren[i]!].rauswurfAb, (i) => vor.figuren[i]!, false, dt);
  }
  folge(); dreh.update();
  const neu = vor.staende[stelle]!;
  if (was.length) welt.ereignisse(was, neu);
  welt.fest = { auge: auge.position, ziel: dreh.target };
  welt.zeichne(laeuft ? dt : 0, davor, neu, laeuft ? rest : 1, laeuft && !langsam, laeuft ? (langsam ? 0.25 : 1) : 0);
}

haltAktuell(() => !recorder && !diktiert() && !document.activeElement?.matches('textarea'));
addEventListener('resize', () => { stelleLeiste(); welt.passeAn(); });
stelleLeiste();

interface Vorgabe { nr?: number; fassung?: number; text?: string; f: Wahl; b: string; k: ({ q: number | 'eigen'; n: string; a: number; e: number; l: number; h: number; s: number; m?: number; t?: number } | null)[] }
/** In der Adresse steht ein ganzer Wunsch aus der Liste oder nur `figur|bewegung`. */
async function ausAdresse(): Promise<void> {
  const h = decodeURIComponent(location.hash.slice(1));
  let w: Vorgabe | null = null;
  try { w = JSON.parse(h) as Vorgabe; } catch { /* kein Wunsch */ }
  if (!w || !WAHL.includes(w.f) || !Array.isArray(w.k)) { const [f, b] = h.split('|'); zeige(WAHL.includes(f as Wahl) ? f as Wahl : 'tilda', b); return; }
  nurAnsehen = true; alles = {};
  vorrat = await ladeVorrat(w.f);
  zeige(w.f, w.b);
  vorrat = await ladeVorrat(w.f); laedt = false;
  const laengen = [0, 0];
  for (const n of [0, 1] as const) {
    const p = w.k[n];
    if (p?.q !== 'eigen') continue;
    let b: AudioBuffer | null = null;
    try { if (p.t) b = await entschluessle(await (await konto.holeAnhang('ton', p.t)).arrayBuffer()); } catch { /* nicht angemeldet oder schon weg */ }
    eigene.set(eigenName(n), b);
    laengen[n] = b?.duration ?? p.e;
  }
  aendere((s) => { for (const n of [0, 1] as const) { const p = w.k[n], ab = p && typeof p.q === 'number' ? auswahl()[p.q]?.ab ?? 0 : 0; s.k[n] = p ? { q: p.q, name: String(p.n), von: ab + p.a, bis: ab + p.e, laut: p.l, hoehe: p.h, s: p.s, ...(p.m ? { vorlage: true } : {}), ...(p.t ? { t: { nr: p.t, von: 0, bis: laengen[n]! } } : {}) } : null; } s.text = /\nKlang 2:[^\n]*\n„([^]*)“$/.exec(String(w.text ?? ''))?.[1] ?? ''; });
  if (typeof w.nr === 'number' && typeof w.fassung === 'number') berichtigt = { nr: w.nr, fassung: w.fassung };
  feld.value = stand().text;
  melde.textContent = berichtigt ? 'Du änderst einen Wunsch aus der Liste. Deine eigene Auswahl bleibt unberührt.' : 'Du siehst dir einen Wunsch aus der Liste an. Deine eigene Auswahl bleibt unberührt.';
  maleKlang();
}
async function los(): Promise<void> {
  void spielton.lade();
  await welt.lade((t) => { $('.laden').textContent = `Die Bühne wird aufgebaut … ${Math.round(t * 100)} %`; });
  await welt.nachgeladen;
  auge.aspect = bild.clientWidth / Math.max(1, bild.clientHeight); auge.updateProjectionMatrix(); welt.passeAn();
  await ausAdresse();
  schau.classList.add('bereit');
  requestAnimationFrame(schleife);
}
los().catch((f: unknown) => { console.error(f); $('.laden').textContent = 'Der Editor konnte nicht starten. Bitte lade die Seite neu.'; });
