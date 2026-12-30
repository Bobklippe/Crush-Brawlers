import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './diashow.css';
import { haltAktuell } from '../aktuell';
import { diktiert, mitMikrofon } from '../diktat';
import { Ablehnung, konto } from '../netz/konto';
import { amMenue, GRIFF, MENUE, ziehgriff } from '../werkbank';
import { Buehne, KOPFZUEGE, type Feld, type Wahl } from './buehne';
import { ABSCHNITTE, ausText, fehlend, type Abschnitt } from './abschnitte';
import { JETZT, SAMMLUNGEN } from './sammlung';
import { SkinEditor, type Vorlage } from './skin';
import { ohneWirkung, WIRKUNG } from './wirkung';

const gewuenscht = new URLSearchParams(location.search).get('figur');
/** Ein Skin aus der Wunschliste steht hinter dem # in der Adresse. */
function ausAdresse(): (Vorlage & { figur: string }) | null {
  try {
    if (!location.hash.startsWith('#skin=')) return null;
    const r = JSON.parse(decodeURIComponent(location.hash.slice(6))) as { nr?: unknown; fassung?: unknown; von?: unknown; text?: unknown }, { figur, skin } = ausText(String(r.text ?? ''));
    return { von: String(r.von ?? ''), figur, skin, ...(typeof r.nr === 'number' && typeof r.fassung === 'number' ? { nr: r.nr, fassung: r.fassung } : {}) };
  } catch { return null; }
}
const vorlage = ausAdresse();
const S = SAMMLUNGEN.find((s) => (vorlage ? s.name === vorlage.figur : s.figur === gewuenscht)) ?? SAMMLUNGEN[0]!;

type Seite = 'alle' | 'mischen' | (string & {});
const MERK = `diashow:${S.titel}`;
const schau = document.querySelector<HTMLElement>('#schau')!;
const bild = document.querySelector<HTMLCanvasElement>('#bild')!;
const kurz = (b: string) => (b === JETZT ? 'Alt' : b);
const ganz = S.figurweise;
const ZUEGE = KOPFZUEGE.map(([id, name]) => ({ id, name }));
const seiten: Seite[] = ['alle', ...S.varianten.map((v) => v.buchstabe), 'mischen'];

schau.classList.toggle('ganz', !!ganz);
schau.insertAdjacentHTML('beforeend', `
  <div class="felder"></div>
  <header><h1>${S.titel}</h1><p>${S.frage}</p></header>
  <div class="werkzeug">
    <button data-tu="nah"></button>${ganz ? '' : '<button data-tu="bewegung"></button>'}<button data-tu="licht"></button>${ganz ? `<div class="zuege" role="group" aria-label="Bewegung">${ganz.zuege.map((z) => `<button data-zug="${z.id}">${z.name}</button>`).join('')}</div>` : '<button data-tu="wind">Windstoß</button>'}
  </div>
  <button class="pfeil links" data-tu="zurueck" aria-label="Vorheriges Bild">‹</button>
  <button class="pfeil rechts" data-tu="weiter" aria-label="Nächstes Bild">›</button>
  <footer>
    <div class="karte"></div>
    <section class="tafel" aria-label="Mischen">
      ${GRIFF}
      <div class="fach"><div class="innen">
        <div class="modus" role="tablist"><button role="tab" data-modus="mischen">Mischen</button><button role="tab" data-modus="skin">Skin entwerfen</button></div>
        <div class="reihen"></div>
        <div class="antwort">
          <label for="wunsch">Deine Mischung und Sonderwünsche</label>
          <textarea id="wunsch" rows="3" maxlength="1500" placeholder="Zum Beispiel: ${S.beispiel}"></textarea>
          <div class="knoepfe"><button data-tu="uebernehmen">Übernehmen</button><button data-tu="abschicken" class="haupt">Abschicken</button></div>
        </div>
      </div></div>
    </section>
    <div class="fuss">${MENUE('Figur', SAMMLUNGEN.map((s) => [s.figur, s.name]), S.figur)}<nav aria-label="Bilder">${seiten.map((s) => `<button data-seite="${s}">${s === 'alle' ? 'Alle' : s === 'mischen' ? 'Mischen' : kurz(s)}</button>`).join('')}</nav></div>
  </footer>
  <dialog>
    <h2>So in die Wunschliste legen?</h2>
    <p class="brief"></p>
    <p class="hinweis" role="status"></p>
    <div class="knoepfe"><button data-tu="senden" class="haupt">Ja, hineinlegen</button><button data-tu="kopieren">Text kopieren</button><button data-tu="zu">Zurück</button></div>
  </dialog>
  <p class="laden">${ganz ? ganz.ding ? 'Die Entwürfe werden angelegt …' : 'Die Anzüge werden angelegt …' : 'Die Köpfe werden aufgestellt …'}</p>`);

const $ = <T extends HTMLElement>(s: string) => schau.querySelector<T>(s)!;
const felder = $('.felder'), karte = $('.karte'), reihen = $('.reihen'), tafel = $('.tafel'), griff = $('.griff'), fach = $('.fach'), innen = $('.innen'), hinweis = $('.hinweis'), dialog = $<HTMLDialogElement>('dialog'), wunsch = $<HTMLTextAreaElement>('#wunsch');
const gleich = (b: string): Wahl => b === S.mischung?.buchstabe ? { ...S.mischung.wahl } : Object.fromEntries(S.teile.map((t) => [t.netz, t.kleid ? S.gewaehlt?.[t.netz] ?? 'A' : b]));
/** Hat die Figur neben Köpfen auch Kleidung zum Mischen? */
const kleidung = S.teile.some((t) => t.kleid);

let seite: Seite = S.start ?? 'alle';
let mix: Wahl = S.gewaehlt ?? gleich('A');
/** Gewählte Licht- und Grafikeffekte, A ist der Stand im Spiel. */
let fx = ohneWirkung();
let bewegung = 'stehen';
/** Die zuletzt übernommene Zeile im Textfeld. Nur sie wird beim nächsten Übernehmen ersetzt. */
let zeile = '';
let nah = !ganz && !kleidung, tag = false, dreht = true;
try {
  const m = JSON.parse(localStorage.getItem(MERK) ?? 'null') as { mix?: Wahl; fx?: Record<string, string>; wunsch?: string; zeile?: string } | null;
  // Früher gemerkte Mischungen kennen nur „Kleidung“ für beides
  if (m?.mix?.Kleid) m.mix = { ...m.mix, Oberteil: m.mix.Kleid, Unterteil: m.mix.Kleid };
  if (m?.mix?.Anzug) m.mix = { ...m.mix, Oberteil: m.mix.Anzug, Unterteil: m.mix.Anzug, Schuhe: m.mix.Anzug };
  // Kommt ein Teil neu dazu, bleibt die gemerkte Mischung und das neue Teil steht auf dem Stand im Spiel
  if (m?.mix) mix = Object.fromEntries(S.teile.map((t) => [t.netz, m.mix![t.netz]! in t.varianten ? m.mix![t.netz]! : mix[t.netz]!]));
  for (const k in WIRKUNG) if (m?.fx && m.fx[k]! in WIRKUNG[k]!) fx[k] = m.fx[k]!;
  wunsch.value = m?.wunsch ?? '';
  zeile = m?.zeile ?? '';
} catch { /* nichts gemerkt */ }
const merke = () => { try { localStorage.setItem(MERK, JSON.stringify({ mix, fx, wunsch: wunsch.value, zeile })); } catch { /* egal */ } };

amMenue($('.ortwahl'), () => S.figur, (f) => { location.href = `?figur=${f}`; });
const buehne = new Buehne(bild);
if (kleidung) buehne.nah = 0;
/** Mischen oder Skin entwerfen, beides in derselben Leiste. */
let modus: 'mischen' | 'skin' = vorlage || location.hash === '#entwerfen' ? 'skin' : 'mischen';
const skin = new SkinEditor(S, vorlage, {
  probier: () => { if (seite === 'mischen' && modus === 'skin') buehne.ziehAn(skin.wahl); },
  groesse: () => stelleTafel(),
  zeig: (a) => zeigAbschnitt(a),
});
innen.append(skin.el);
if (modus === 'skin') seite = 'mischen';
function wechsle(m: typeof modus, id = ''): void { modus = m; male(); verteile(true); fach.scrollTop = 0; if (id) skin.oeffne(id); }
const schreibt = () => !!document.activeElement?.matches('textarea, input');
haltAktuell(() => !diktiert() && !dialog.open && !schreibt() && !skin.geaendert);

function satz(): string {
  const [erster] = S.teile;
  const b = mix[erster!.netz]!;
  if (S.varianten.some((v) => v.buchstabe === b) && S.teile.every((t) => mix[t.netz] === gleich(b)[t.netz])) return b === JETZT ? (S.varianten.find((v) => v.buchstabe === JETZT)!.name) : `${b} (${S.varianten.find((v) => v.buchstabe === b)!.name})`;
  return S.teile.map((t) => `${t.name} ${kurz(mix[t.netz]!)}`).join(', ');
}
const effekte = () => ABSCHNITTE.filter((a) => a.id in WIRKUNG && fx[a.id] !== 'A').map((a) => `, ${a.name} ${fx[a.id]} (${WIRKUNG[a.id]![fx[a.id]!]})`).join('');
const auswahl = () => `${S.titel}: ${satz()}${effekte()}`;

/** Handy quer: Die Auswahl steht rechts neben der Figur, sonst darunter. */
const quer = () => schau.clientWidth > schau.clientHeight * 1.15;
const neben = () => quer() && schau.clientHeight <= 480;
/** Größe der Auswahl als Anteil am Bildschirm, je Lage gemerkt. 0 heißt eingeklappt. */
const GROESSE = 'charaktereditor:groesse';
const lage = () => (neben() ? 'neben' : quer() ? 'quer' : 'hoch');
const teile: Record<string, number> = { neben: 0.46, quer: 0.4, hoch: innerHeight < 700 ? 0.38 : 0.46 };
const offen: Record<string, number> = { ...teile };
try { Object.assign(teile, JSON.parse(localStorage.getItem(GROESSE) ?? '{}')); } catch { /* Vorgabe */ }
for (const l in teile) if (teile[l]! > 0) offen[l] = teile[l]!;
/** Stellt die Auswahl auf ihre Größe. Mehr Platz, als der Inhalt braucht, bekommt sie nicht. */
function stelleTafel(): void {
  const l = lage(), t = teile[l]!;
  schau.classList.toggle('neben', l === 'neben');
  requestAnimationFrame(() => schau.style.setProperty('--tafel', `${l === 'neben' ? tafel.offsetWidth : 0}px`));
  tafel.classList.toggle('zu', t === 0);
  if (l === 'neben') { tafel.style.width = t ? `${t * schau.clientWidth}px` : ''; fach.style.height = ''; } else { tafel.style.width = ''; 
    // Hochkant bleibt von der Figur immer ein ordentliches Stück zu sehen
    const rest = quer() ? Infinity : schau.clientHeight - $('header').offsetHeight - ($('footer').offsetHeight - fach.offsetHeight) - 90;
    fach.style.height = `${Math.max(0, Math.min(t * schau.clientHeight, innen.offsetHeight, rest))}px`;
  }
}
/** Platz für die Figur beim Mischen: alles, was die Auswahl frei lässt. */
function mischfeld(): Feld {
  const b = schau.clientWidth, h = schau.clientHeight, oben = $('header').offsetHeight, unten = $('footer').offsetHeight;
  if (neben()) return { x: 0, y: 0, b: b - tafel.offsetWidth, h, unten: 56 };
  return quer() ? { x: 0, y: 0, b, h, unten: ganz && !nah ? unten : unten * 0.8 } : { x: 0, y: oben, b, h: Math.max(80, h - oben - unten) };
}

let vonHinten = false;
/** Was auf dem Rücken sitzt, sieht man nur von hinten. */
function drehUm(hinten: boolean): void { if (hinten !== vonHinten) { vonHinten = hinten; dreht = false; buehne.winkel = hinten ? Math.PI - 0.5 : 0.45; } }
/** Fährt an die Stelle der Figur, um die es gerade geht. */
function zeigAbschnitt(a: Abschnitt | null): void {
  drehUm(a?.id === 'ruecken');
  const kopf = !ganz && !!a && (a.id === 'gesicht' || a.id === 'haare' || a.id === 'kopf');
  if (!ganz && nah !== kopf) { nah = kopf; buehne.nah = nah ? 1 : 0; male(); }
  if (!ganz && kopf) return;
  verteile(true);
  const f = grund[0];
  if (!f || a?.hoehe === undefined) return;
  // Die gemeinte Stelle rückt in die Mitte des freien Platzes, auch quer über den Knöpfen unten
  const frei = f.h - (f.unten ?? 0), rand = f.y + f.h, y = f.y + frei * (0.08 + a.hoehe * 0.84);
  lupe(a.id === 'waffe' ? 1.15 : 2.1, f.x + f.b / 2, y, 0, Math.max(f.y + frei / 2 - y, (rand - y) * -1.1));
}

/** Bildfelder: bei „Alle“ nebeneinander, hochkant zwei Spalten. */
function verteile(neu = false): void {
  if (seite === 'mischen') stelleTafel();
  const b = schau.clientWidth, h = schau.clientHeight, art = seite === 'alle' ? 'alle' : `${nah}`;
  // Wer nur den Buchstaben oder ein Teil wechselt, behält Zoom und Ausschnitt genau so, wie er sie eingestellt hat
  if (neu || art !== davorArt) { sicht = { k: 1, x: 0, y: 0 }; fuss = {}; }
  davorArt = art;
  // Auch ein längerer Text unten darf das Bild nicht verrücken
  const oben = $('header').offsetHeight, wo = seite === 'alle' ? seite : 'einzeln', unten = fuss[wo] = Math.max(fuss[wo] ?? 0, $('footer').offsetHeight);
  felder.replaceChildren();
  if (seite !== 'alle') {
    const f: Feld = seite === 'mischen' ? mischfeld() : quer() ? { x: 0, y: 0, b, h, unten: nah ? unten * 0.6 : unten } : { x: 0, y: oben, b, h: h - oben - unten };
    if (!quer()) felder.append(rahmen(f, ''));
    // Hochkant sitzen die Pfeile in der Mitte des Bildes, quer dort, wo das Stilblatt sie hinsetzt
    for (const k of schau.querySelectorAll<HTMLElement>('.pfeil')) k.style.top = quer() ? '' : `${Math.round(f.y + Math.max(4, f.h / 2 - 32))}px`;
    grund = [f];
    buehne.zeige([seite === 'mischen' ? (modus === 'skin' ? skin.wahl : mix) : gleich(seite)], [f]);
    if (sicht.k > 1) lupe(1, 0, 0);
    return;
  }
  const v = S.varianten.filter((x) => x.buchstabe !== JETZT);
  let sp = b > h ? v.length : 2;
  if (ganz) {      // so viele Spalten, dass die Figuren am größten werden
    const gross = (n: number) => Math.min(b / n / 0.72, (h - oben - unten) / Math.ceil(v.length / n));
    for (let n = 2; n <= v.length; n++) if (n === 2 || gross(n) > gross(sp)) sp = n;
  }
  const ze = Math.ceil(v.length / sp), l = 8;
  const fb = (b - l * (sp + 1)) / sp, fh = (h - oben - unten - l * (ze - 1)) / ze;
  const fe = v.map((_, i): Feld => ({ x: l + (i % sp) * (fb + l), y: oben + Math.floor(i / sp) * (fh + l), b: fb, h: fh }));
  v.forEach((x, i) => {
    const r = rahmen(fe[i]!, `<b>${x.buchstabe}</b><span>${x.name}</span>`);
    r.dataset.seite = x.buchstabe;
    felder.append(r);
  });
  grund = fe;
  buehne.zeige(v.map((x) => gleich(x.buchstabe)), fe);
}
/** Lupe über der ganzen Ansicht: k-fach vergrößert und verschoben. */
let sicht = { k: 1, x: 0, y: 0 };
let grund: Feld[] = [];
/** Welche Ansicht zuletzt zu sehen war und wie viel Platz unten je Ansicht frei bleibt. */
let davorArt = '', fuss: Record<string, number> = {};
/** Vergrößert um den Punkt (x, y) und verschiebt um (dx, dy). */
function lupe(mal: number, x: number, y: number, dx = 0, dy = 0): void {
  const k = Math.min(7, Math.max(1, sicht.k * mal)), q = k / sicht.k, b = schau.clientWidth, h = schau.clientHeight;
  sicht = { k, x: Math.min(0, Math.max(b * (1 - k), x + dx - (x - sicht.x) * q)), y: Math.min(0, Math.max(h * (1 - k), y + dy - (y - sicht.y) * q)) };
  const neu = grund.map((f): Feld => ({ x: f.x * k + sicht.x, y: f.y * k + sicht.y, b: f.b * k, h: f.h * k, unten: (f.unten ?? 0) * k }));
  [...felder.children].forEach((e, i) => lege(e as HTMLElement, neu[i]!));
  buehne.lege(neu);
}
function lege(e: HTMLElement, f: Feld): void { Object.assign(e.style, { left: `${f.x}px`, top: `${f.y}px`, width: `${f.b}px`, height: `${f.h}px` }); }
function rahmen(f: Feld, html: string): HTMLElement {
  const e = document.createElement(html ? 'button' : 'div');
  e.className = 'feld';
  lege(e, f);
  e.innerHTML = html;
  return e;
}

function male(): void {
  schau.dataset.art = seite === 'alle' || seite === 'mischen' ? seite : 'einzeln';
  const v = S.varianten.find((x) => x.buchstabe === seite);
  if (v) {
    karte.innerHTML = `${v.buchstabe === JETZT ? '' : `<strong>${v.buchstabe}</strong>`}<div><h2>${v.name}</h2><p>${v.text}</p></div><button class="haupt" data-tu="nehmen">${v.buchstabe === JETZT ? 'Den alten nehmen' : `${v.buchstabe} nehmen`}</button>`;
  } else if (seite === 'mischen') {
    reihen.innerHTML = S.teile.map((t) => `<div class="reihe${Object.keys(t.varianten).length > 8 ? ' viele' : ''}" role="group" aria-label="${t.name}"><span>${t.name}</span>${Object.entries(t.varianten).map(([b, n]) =>
      `<button data-teil="${t.netz}" data-wert="${b}" aria-pressed="${mix[t.netz] === b}" title="${n}">${kurz(b)}</button>`).join('')}</div>`).join('') +
      fehlend(S.teile.map((t) => t.netz)).map((a) => `<div class="reihe fehlt"><span>${a.name}</span><em>wie im Spiel</em><button data-wunsch="${a.id}">5 Vorschläge</button></div>`).join('') +
      ABSCHNITTE.filter((a) => a.id in WIRKUNG).map((a) => `<div class="reihe" role="group" aria-label="${a.name}"><span>${a.name}</span>${Object.entries(WIRKUNG[a.id]!).map(([b, n]) =>
        `<button data-fx="${a.id}" data-wert="${b}" aria-pressed="${fx[a.id] === b}" title="${n}">${b}</button>`).join('')}</div>`).join('');
    schau.dataset.modus = modus;
    schau.querySelectorAll<HTMLElement>('[data-modus]').forEach((k) => { if (k !== schau) k.setAttribute('aria-selected', String(k.dataset.modus === modus)); });
  } else {
    karte.innerHTML = '<p>Tippe auf ' + (ganz ? ganz.ding ?? 'einen Anzug' : 'einen Kopf') + ', um ihn groß zu sehen. Ziehen dreht, zwei Finger oder Mausrad zoomen.</p>';
  }
  schau.querySelectorAll<HTMLElement>('nav button').forEach((k) => k.setAttribute('aria-current', String(k.dataset.seite === seite)));
  $('[data-tu=nah]').textContent = nah ? 'Ganze Figur' : ganz ? ganz.nah ?? 'Helm nah' : 'Nur Kopf';
  if (!ganz) $('[data-tu=bewegung]').textContent = naechster().name;
  schau.querySelectorAll<HTMLElement>('[data-zug]').forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.zug === bewegung)));
  $('[data-tu=licht]').textContent = tag ? 'Abendlicht' : 'Tageslicht';
  verteile();
  buehne.wirke(seite === 'mischen' ? fx : ohneWirkung());
}
const naechster = () => ZUEGE[(ZUEGE.findIndex((z) => z.id === bewegung) + 1) % ZUEGE.length]!;
function gehe(s: Seite): void { seite = s; male(); }
const blaettere = (n: number) => gehe(seiten[(seiten.indexOf(seite) + n + seiten.length) % seiten.length]!);
const knopf = (tu: string) => $<HTMLButtonElement>(`[data-tu=${tu}]`);
function melde(k: HTMLElement, text: string, sonst: string): void { k.textContent = text; setTimeout(() => { k.textContent = sonst; }, 1600); }

/** Schreibt die gewählten Buchstaben ins Textfeld. Alles, was sonst darin steht, bleibt. */
function uebernimm(): void {
  const neu = auswahl();
  if (zeile && wunsch.value.includes(zeile)) wunsch.value = wunsch.value.replace(zeile, () => neu);
  else wunsch.value = wunsch.value.trim() ? `${neu}\n${wunsch.value}` : `${neu}\n`;
  zeile = neu;
  merke();
  melde(knopf('uebernehmen'), 'Übernommen', 'Übernehmen');
}
function abschicken(): void {
  if (!wunsch.value.trim()) uebernimm();
  $('.brief').textContent = wunsch.value.trim();
  const alt = zeile && wunsch.value.includes(zeile) && zeile !== auswahl();
  hinweis.innerHTML = alt ? 'Achtung: Oben sind inzwischen andere Buchstaben gewählt als hier im Text. Mit „Zurück“ und „Übernehmen“ holst du sie dazu.'
    : konto.angemeldet ? '' : 'Zum Abschicken musst du in diesem Browser <a href="./">im Spiel angemeldet</a> und im Clan HenSoKai sein.';
  knopf('senden').disabled = false;
  knopf('senden').hidden = false;
  knopf('zu').textContent = 'Zurück';
  dialog.showModal();
}
const ABSAGE: Partial<Record<string, string>> = {
  abgemeldet: 'Dafür musst du in diesem Browser <a href="./">im Spiel angemeldet</a> sein. Danach hierher zurückkommen, dein Text bleibt gespeichert.',
  nurTeam: 'Die Wunschliste gibt es nur für den Clan HenSoKai.', zuoft: 'Das waren sehr viele Nachrichten. Bitte in ein paar Minuten noch einmal.',
  netz: 'Keine Verbindung. Dein Text ist noch da, versuch es gleich noch einmal.',
};
async function sende(): Promise<void> {
  const k = knopf('senden');
  k.disabled = true;
  hinweis.textContent = 'Wird abgeschickt …';
  try {
    if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
    await konto.schicke(wunsch.value.trim());
    hinweis.textContent = 'Liegt in der Wunschliste im Clan-Fenster. Der Clan-Chef entscheidet, was an Claude geht.';
    k.hidden = true;
    knopf('zu').textContent = 'Fertig';
  } catch (f) {
    hinweis.innerHTML = ABSAGE[f instanceof Ablehnung ? f.grund : 'netz'] ?? 'Das hat nicht geklappt. Kopiere den Text und schick ihn im Chat.';
    k.disabled = false;
  }
}

async function kopiere(knopf: HTMLElement): Promise<void> {
  const text = wunsch.value.trim();
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const t = document.createElement('textarea');
    t.value = text; t.readOnly = true; dialog.append(t); t.select(); t.setSelectionRange(0, text.length);
    ok = document.execCommand('copy'); t.remove();
  }
  if (!ok) {      // Dann wenigstens alles markieren, damit ein langer Druck genügt
    getSelection()?.selectAllChildren($('.brief'));
    hinweis.textContent = 'Dieser Browser lässt das Kopieren nicht zu. Der Text ist markiert: lange darauf drücken und „Kopieren“ wählen.';
  }
  melde(knopf, ok ? 'Kopiert!' : 'Ging nicht', 'Text kopieren');
}

const TUN: Record<string, (k: HTMLElement) => void> = {
  nah: () => { nah = !nah; buehne.nah = nah ? 1 : 0; male(); },
  bewegung: () => { bewegung = naechster().id; buehne.bewege(bewegung); male(); },
  licht: () => { tag = !tag; buehne.licht(tag); male(); },
  wind: () => buehne.windstoss(),
  zurueck: () => blaettere(-1), weiter: () => blaettere(1),
  nehmen: () => { const kopf = gleich(seite); mix = Object.fromEntries(S.teile.map((t) => [t.netz, t.kleid ? mix[t.netz]! : kopf[t.netz]!])); gehe('mischen'); uebernimm(); },
  uebernehmen: uebernimm, abschicken, senden: () => void sende(), kopieren: (k) => void kopiere(k), zu: () => dialog.close(),
};

// Ziehen dreht, Mausrad und zwei Finger holen heran
const finger = new Map<number, { x: number; y: number }>();
let weg = 0, spreiz = 0, mitte = { x: 0, y: 0 };
schau.addEventListener('pointerdown', (e) => {
  const t = e.target as HTMLElement;
  if (t !== bild && !t.closest('.feld')) return;
  finger.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (finger.size === 1) weg = 0;
  spreiz = 0;
  dreht = false;
});
addEventListener('pointermove', (e) => {
  const p = finger.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  finger.set(e.pointerId, { x: e.clientX, y: e.clientY });
  weg += Math.abs(dx) + Math.abs(dy);
  if (finger.size === 2) {
    const [a, b] = [...finger.values()];
    const d = Math.hypot(a!.x - b!.x, a!.y - b!.y);
    const m = { x: (a!.x + b!.x) / 2, y: (a!.y + b!.y) / 2 };
    if (spreiz) lupe(d / spreiz, mitte.x, mitte.y, m.x - mitte.x, m.y - mitte.y);
    spreiz = d; mitte = m;
    return;
  }
  if (finger.size > 2) return;
  if (e.pointerType === 'mouse' && e.buttons & 6) { lupe(1, 0, 0, dx, dy); return; }      // rechte Maustaste verschiebt
  buehne.winkel += dx * 0.011;
  buehne.neigung = Math.min(0.6, Math.max(-0.35, buehne.neigung + dy * 0.005));
});
for (const n of ['pointerup', 'pointercancel'] as const) addEventListener(n, (e) => { finger.delete(e.pointerId); spreiz = 0; });
schau.addEventListener('wheel', (e) => { if (dialog.open || (e.target as HTMLElement).closest('.tafel')) return; e.preventDefault(); lupe(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
schau.addEventListener('contextmenu', (e) => { if (!dialog.open && !(e.target as HTMLElement).matches('textarea, input')) e.preventDefault(); });
schau.addEventListener('click', (e) => {
  const k = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!k) return;
  if (k.classList.contains('feld') && weg > 8) return;      // war Drehen, kein Tippen
  if (k.dataset.modus) wechsle(k.dataset.modus as typeof modus);
  else if (k.dataset.wunsch) wechsle('skin', k.dataset.wunsch);
  else if (k.dataset.seite) gehe(k.dataset.seite);
  else if (k.dataset.zug) { bewegung = k.dataset.zug; buehne.bewege(bewegung); male(); }
  else if (k.dataset.teil) {
    mix = { ...mix, [k.dataset.teil]: k.dataset.wert! }; merke();
    // In der Nahansicht wäre ein neues Kleidungsstück gar nicht zu sehen
    if (!ganz && nah && k.dataset.teil !== 'Kopfschmuck' && S.teile.find((t) => t.netz === k.dataset.teil)?.kleid) { nah = false; buehne.nah = 0; }
    drehUm(k.dataset.teil === 'Ruecken');
    male();
    schau.querySelector<HTMLElement>(`[data-teil="${k.dataset.teil}"][data-wert="${k.dataset.wert}"]`)?.focus();
  } else if (k.dataset.fx) {
    const { fx: teil, wert } = k.dataset;
    fx = { ...fx, [teil!]: wert! }; merke();
    if (modus === 'mischen') { male(); schau.querySelector<HTMLElement>(`.reihen [data-fx="${teil}"][data-wert="${wert}"]`)?.focus(); }
    skin.zeigWahl(fx);
    buehne.wirke(fx, teil === 'treffer');
  } else TUN[k.dataset.tu ?? '']?.(k);
});
addEventListener('keydown', (e) => {
  if (dialog.open || (e.target as HTMLElement).matches('textarea, input, summary') || e.target === griff || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') blaettere(1);
  else if (e.key === 'ArrowLeft') blaettere(-1);
  else if (S.varianten.some((v) => v.buchstabe === e.key.toUpperCase())) gehe(e.key.toUpperCase());
});
wunsch.addEventListener('input', merke);
mitMikrofon(wunsch);

// Der Griff zieht die Auswahl stufenlos auf und zu, Antippen klappt sie ein und aus
function setzeTeil(t: number): void {
  const l = lage();
  teile[l] = t < 0.07 ? 0 : Math.min(l === 'neben' ? 0.66 : 0.7, t);
  if (teile[l]) offen[l] = teile[l]!;
  stelleTafel();
  // Nur das Feld ändert sich, Zoom und Blickwinkel bleiben
  grund = [mischfeld()];
  lupe(1, 0, 0);
}
const merkeTeil = () => { try { localStorage.setItem(GROESSE, JSON.stringify(teile)); } catch { /* egal */ } };
const klappe = () => { setzeTeil(teile[lage()] ? 0 : offen[lage()]!); merkeTeil(); };
ziehgriff(griff, schau, {
  neben, klappe, merke: merkeTeil, setze: setzeTeil,
  groesse: () => (neben() ? (tafel.classList.contains('zu') ? 0 : tafel.offsetWidth / schau.clientWidth) : fach.offsetHeight / schau.clientHeight),
});

// Die Bildschirmtastatur ändert nur die Höhe: Dann bleibt der Zoom, und die Auswahl rückt über die Tastatur
let breite = innerWidth;
addEventListener('resize', () => { verteile(innerWidth !== breite); breite = innerWidth; });
const ueberTastatur = () => {
  const v = visualViewport, zu = v && schreibt() ? Math.max(0, innerHeight - v.offsetTop - v.height) : 0;
  $('footer').style.transform = zu > 60 ? `translateY(${-zu}px)` : '';
  if (zu > 60) document.activeElement!.scrollIntoView({ block: 'nearest' });
};
visualViewport?.addEventListener('resize', ueberTastatur);
visualViewport?.addEventListener('scroll', ueberTastatur);
innen.addEventListener('focusout', () => setTimeout(ueberTastatur));

const pruefen = new URLSearchParams(location.search).has('pruefen');
buehne.lade(S).then(() => {
  schau.classList.add('bereit');
  male();
  void document.fonts.ready.then(() => verteile(true));
  let davor = performance.now();
  const lauf = (jetzt: number) => {
    const dt = Math.min(0.1, (jetzt - davor) / 1000);
    davor = jetzt;
    // Von selbst leicht hin und her drehen, bis jemand zugreift
    if (dreht && !pruefen) buehne.winkel = 0.45 * Math.cos(jetzt / 2600);
    buehne.zeichne(dt);
    requestAnimationFrame(lauf);
  };
  requestAnimationFrame(lauf);
  if (pruefen) Object.assign(window, { diashow: buehne });
}).catch((f: unknown) => {
  console.error(f);
  $('.laden').textContent = 'Der Charaktereditor konnte nicht starten. Bitte die Seite neu laden.';
});
