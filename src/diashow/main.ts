import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './diashow.css';
import { haltAktuell } from '../aktuell';
import { Buehne, KOPFZUEGE, type Feld, type Wahl } from './buehne';
import { JETZT, SAMMLUNGEN } from './sammlung';

const gewuenscht = new URLSearchParams(location.search).get('figur');
const S = SAMMLUNGEN.find((s) => s.figur === gewuenscht) ?? SAMMLUNGEN[0]!;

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
  <header><h1>${S.titel}</h1><p>${S.frage}</p>
    <div class="figuren">${SAMMLUNGEN.map((s) => `<a href="?figur=${s.figur}"${s === S ? ' aria-current="page"' : ''}>${s.name}</a>`).join('')}</div></header>
  <div class="werkzeug">
    <button data-tu="nah"></button>${ganz ? '' : '<button data-tu="bewegung"></button>'}<button data-tu="licht"></button>${ganz ? `<div class="zuege" role="group" aria-label="Bewegung">${ganz.zuege.map((z) => `<button data-zug="${z.id}">${z.name}</button>`).join('')}</div>` : '<button data-tu="wind">Windstoß</button>'}
  </div>
  <button class="pfeil links" data-tu="zurueck" aria-label="Vorheriges Bild">‹</button>
  <button class="pfeil rechts" data-tu="weiter" aria-label="Nächstes Bild">›</button>
  <footer>
    <div class="karte"></div>
    <nav aria-label="Bilder">${seiten.map((s) => `<button data-seite="${s}">${s === 'alle' ? 'Alle' : s === 'mischen' ? 'Mischen' : kurz(s)}</button>`).join('')}</nav>
  </footer>
  <dialog>
    <h2>Deine Antwort</h2>
    <p class="satz"></p>
    <label for="wunsch">Möglichkeit X: eigene Wünsche</label>
    <textarea id="wunsch" rows="4" placeholder="Zum Beispiel: ${S.beispiel}"></textarea>
    <p class="hinweis">Kopieren und im Chat bei Claude einfügen.</p>
    <div class="knoepfe"><button data-tu="kopieren" class="haupt">Antwort kopieren</button><button data-tu="zu">Weiter ansehen</button></div>
  </dialog>
  <p class="laden">${ganz ? ganz.ding ? 'Die Entwürfe werden angelegt …' : 'Die Anzüge werden angelegt …' : 'Die Köpfe werden aufgestellt …'}</p>`);

const $ = <T extends HTMLElement>(s: string) => schau.querySelector<T>(s)!;
const felder = $('.felder'), karte = $('.karte'), dialog = $<HTMLDialogElement>('dialog'), wunsch = $<HTMLTextAreaElement>('#wunsch');
const gleich = (b: string): Wahl => Object.fromEntries(S.teile.map((t) => [t.netz, b]));

let seite: Seite = S.start ?? 'alle';
let mix: Wahl = S.gewaehlt ?? gleich('A');
let bewegung = 'stehen';
let nah = !ganz, tag = false, dreht = true;
try {
  const m = JSON.parse(localStorage.getItem(MERK) ?? 'null') as { mix?: Wahl; wunsch?: string } | null;
  if (m?.mix && S.teile.every((t) => m.mix![t.netz]! in t.varianten)) mix = m.mix;
  wunsch.value = m?.wunsch ?? '';
} catch { /* nichts gemerkt */ }
const merke = () => { try { localStorage.setItem(MERK, JSON.stringify({ mix, wunsch: wunsch.value })); } catch { /* egal */ } };

const buehne = new Buehne(bild);
haltAktuell(() => !dialog.open);

function satz(): string {
  const [erster] = S.teile;
  const b = mix[erster!.netz]!;
  if (S.teile.every((t) => mix[t.netz] === b)) return b === JETZT ? (S.varianten.find((v) => v.buchstabe === JETZT)!.name) : `${b} (${S.varianten.find((v) => v.buchstabe === b)!.name})`;
  return S.teile.map((t) => `${t.name} ${kurz(mix[t.netz]!)}`).join(', ');
}
const antwort = () => `${S.titel}: ${satz()}${wunsch.value.trim() ? `\nMöglichkeit X: ${wunsch.value.trim()}` : ''}`;

/** Bildfelder: bei „Alle“ nebeneinander, hochkant zwei Spalten. */
function verteile(neu = false): void {
  const b = schau.clientWidth, h = schau.clientHeight, art = seite === 'alle' ? 'alle' : `${nah}`;
  // Wer nur den Buchstaben oder ein Teil wechselt, behält Zoom und Ausschnitt genau so, wie er sie eingestellt hat
  if (neu || art !== davorArt) { sicht = { k: 1, x: 0, y: 0 }; fuss = {}; }
  davorArt = art;
  // Auch ein längerer Text unten darf das Bild nicht verrücken
  const oben = $('header').offsetHeight, wo = seite === 'alle' || seite === 'mischen' ? seite : 'einzeln', unten = fuss[wo] = Math.max(fuss[wo] ?? 0, $('footer').offsetHeight);
  felder.replaceChildren();
  if (seite !== 'alle') {
    const quer = b > h * 1.15;
    const neben = !!ganz && quer && h <= 480 && seite === 'mischen';
    const f: Feld = neben ? { x: 0, y: 0, b: b - karte.offsetWidth - 16, h, unten: 56 } : quer ? { x: 0, y: 0, b, h, unten: (seite === 'mischen' && !ganz) || nah ? unten * 0.6 : unten } : { x: 0, y: oben, b, h: h - oben - unten };
    if (!quer) felder.append(rahmen(f, ''));
    grund = [f];
    buehne.zeige([seite === 'mischen' ? mix : gleich(seite)], [f]);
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
    karte.innerHTML = `<div class="reihen">${S.teile.map((t) => `<div class="reihe" role="group" aria-label="${t.name}"><span>${t.name}</span>${Object.entries(t.varianten).map(([b, n]) =>
      `<button data-teil="${t.netz}" data-wert="${b}" aria-pressed="${mix[t.netz] === b}" title="${n}">${kurz(b)}</button>`).join('')}</div>`).join('')}</div><button class="haupt" data-tu="fertig">Mischung nehmen</button>`;
  } else {
    karte.innerHTML = '<p>Tippe auf ' + (ganz ? ganz.ding ?? 'einen Anzug' : 'einen Kopf') + ', um ihn groß zu sehen. Ziehen dreht, zwei Finger oder Mausrad zoomen.</p>';
  }
  schau.querySelectorAll<HTMLElement>('nav button').forEach((k) => k.setAttribute('aria-current', String(k.dataset.seite === seite)));
  $('[data-tu=nah]').textContent = nah ? 'Ganze Figur' : ganz ? ganz.nah ?? 'Helm nah' : 'Nur Kopf';
  if (!ganz) $('[data-tu=bewegung]').textContent = naechster().name;
  schau.querySelectorAll<HTMLElement>('[data-zug]').forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.zug === bewegung)));
  $('[data-tu=licht]').textContent = tag ? 'Abendlicht' : 'Tageslicht';
  verteile();
}
const naechster = () => ZUEGE[(ZUEGE.findIndex((z) => z.id === bewegung) + 1) % ZUEGE.length]!;
function gehe(s: Seite): void { seite = s; male(); }
const blaettere = (n: number) => gehe(seiten[(seiten.indexOf(seite) + n + seiten.length) % seiten.length]!);
function fertig(): void { merke(); $('.satz').textContent = satz(); $('[data-tu=kopieren]').textContent = 'Antwort kopieren'; dialog.showModal(); }

async function kopiere(knopf: HTMLElement): Promise<void> {
  merke();
  try {
    await navigator.clipboard.writeText(antwort());
  } catch {
    const t = document.createElement('textarea');
    t.value = antwort(); dialog.append(t); t.select();
    document.execCommand('copy'); t.remove();
  }
  knopf.textContent = 'Kopiert!';
}

const TUN: Record<string, (k: HTMLElement) => void> = {
  nah: () => { nah = !nah; buehne.nah = nah ? 1 : 0; male(); },
  bewegung: () => { bewegung = naechster().id; buehne.bewege(bewegung); male(); },
  licht: () => { tag = !tag; buehne.licht(tag); male(); },
  wind: () => buehne.windstoss(),
  zurueck: () => blaettere(-1), weiter: () => blaettere(1),
  nehmen: () => { mix = gleich(seite); fertig(); },
  fertig, kopieren: (k) => void kopiere(k), zu: () => dialog.close(),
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
schau.addEventListener('wheel', (e) => { if (dialog.open) return; e.preventDefault(); lupe(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
schau.addEventListener('contextmenu', (e) => { if (!dialog.open) e.preventDefault(); });
schau.addEventListener('click', (e) => {
  const k = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!k) return;
  if (k.classList.contains('feld') && weg > 8) return;      // war Drehen, kein Tippen
  if (k.dataset.seite) gehe(k.dataset.seite);
  else if (k.dataset.zug) { bewegung = k.dataset.zug; buehne.bewege(bewegung); male(); }
  else if (k.dataset.teil) {
    mix = { ...mix, [k.dataset.teil]: k.dataset.wert! }; merke(); male();
    schau.querySelector<HTMLElement>(`[data-teil="${k.dataset.teil}"][data-wert="${k.dataset.wert}"]`)?.focus();
  } else TUN[k.dataset.tu ?? '']?.(k);
});
addEventListener('keydown', (e) => {
  if (dialog.open) return;
  if (e.key === 'ArrowRight') blaettere(1);
  else if (e.key === 'ArrowLeft') blaettere(-1);
  else if (S.varianten.some((v) => v.buchstabe === e.key.toUpperCase())) gehe(e.key.toUpperCase());
});
wunsch.addEventListener('input', merke);
addEventListener('resize', () => verteile(true));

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
  $('.laden').textContent = 'Die Dia-Show konnte nicht starten. Bitte die Seite neu laden.';
});
