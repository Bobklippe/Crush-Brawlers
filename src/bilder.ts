/**
 * Bilder in Wunschtexten: per Knopf, Einfügen oder Hineinziehen. Im Text steht `[Bild 12]`, darunter erscheint es klein.
 * Das Bild wird vorher im Browser verkleinert und neu gezeichnet, dabei fallen Aufnahmeort und Kameradaten weg. Sehen kann es nur das Team.
 */
import './bilder.css';
import { Ablehnung, konto } from './netz/konto';

const TEXTE = {
  de: { dazu: 'Bild einfügen', moment: 'Das Bild wird hochgeladen …', weg: 'Bild entfernen', gross: 'Bild groß ansehen', zu: 'Schließen', fehlt: 'Dieses Bild gibt es nicht mehr.', unlesbar: 'Dieses Bild kann dein Browser nicht lesen. Mach am besten ein Bildschirmfoto davon.', voll: 'Das Textfeld ist voll. Kürze den Text, dann passt das Bild.',
    abgemeldet: 'Für Bilder musst du in diesem Browser im Spiel angemeldet sein.', nurTeam: 'Bilder einfügen geht nur im Clan HenSoKai.', zuoft: 'Das waren sehr viele Bilder. Bitte in ein paar Minuten noch einmal.', netz: 'Das Hochladen hat nicht geklappt. Versuch es bitte noch einmal.' },
  en: { dazu: 'Add picture', moment: 'Uploading the picture …', weg: 'Remove picture', gross: 'View picture', zu: 'Close', fehlt: 'This picture no longer exists.', unlesbar: 'Your browser cannot read this picture. Try a screenshot of it instead.', voll: 'The text field is full. Shorten the text to make room for the picture.',
    abgemeldet: 'You need to be signed in to add pictures.', nurTeam: 'Only the HenSoKai clan can add pictures.', zuoft: 'That was a lot of pictures. Please try again in a few minutes.', netz: 'The upload did not work. Please try again.' },
};
type Wort = keyof typeof TEXTE.de;
const sag = (w: Wort) => TEXTE[document.documentElement.lang === 'en' ? 'en' : 'de'][w];
const MARKE = /\[Bild (\d{1,9})\]/g;
export const bildnummern = (t: string): number[] => [...new Set([...t.matchAll(MARKE)].map((m) => Number(m[1])))];

/** Größer als so viele Bildpunkte braucht niemand, um einen Wunsch zu verstehen. */
const KANTE = 1280, HOECHSTENS = 380_000;
/** Zeichnet das Bild neu, bis es klein genug ist. Durchsichtiges bekommt einen hellen Grund. */
export async function verkleinere(roh: Blob): Promise<Blob> {
  const b = await createImageBitmap(roh);
  let mal = Math.min(1, KANTE / Math.max(b.width, b.height)), gut = 0.85;
  try {
    for (let i = 0; i < 8; i++) {
      const c = document.createElement('canvas'), s = c.getContext('2d')!;
      c.width = Math.max(1, Math.round(b.width * mal)); c.height = Math.max(1, Math.round(b.height * mal));
      s.fillStyle = '#fff'; s.fillRect(0, 0, c.width, c.height); s.drawImage(b, 0, 0, c.width, c.height);
      const f = await new Promise<Blob | null>((ja) => c.toBlob(ja, 'image/jpeg', gut));
      if (!f) break;
      if (f.size <= HOECHSTENS) return f;
      if (gut > 0.6) gut -= 0.12; else mal *= 0.75;
    }
  } finally { b.close(); }
  throw new Error('zu groß');
}

/** Schon geholte Bilder, damit dieselben nicht bei jedem Neuzeichnen noch einmal geladen werden. */
const geholt = new Map<number, Promise<string>>();
function hole(nr: number): Promise<string> {
  let p = geholt.get(nr);
  if (!p) { geholt.set(nr, p = konto.holeAnhang('bild', nr).then((b) => URL.createObjectURL(b))); p.catch(() => geholt.delete(nr)); }
  return p;
}
function zeigeGross(url: string): void {
  const d = document.createElement('dialog'), b = document.createElement('img'), k = document.createElement('button');
  d.className = 'wunschbild';
  b.src = url; b.alt = ''; k.type = 'button'; k.textContent = sag('zu');
  d.append(b, k);
  for (const a of ['keydown', 'keyup', 'pointerdown', 'wheel']) d.addEventListener(a, (e) => e.stopPropagation());
  d.addEventListener('click', (e) => { e.stopPropagation(); d.close(); });
  d.addEventListener('close', (e) => { e.stopPropagation(); d.remove(); });
  document.body.append(d);
  d.showModal();
}
/** Kleine Bilder zu allen Nummern im Text. `weg` macht sie entfernbar. */
export function bilderreihe(text: string, weg?: (nr: number) => void): HTMLElement {
  const r = document.createElement('div');
  r.className = 'bilderreihe';
  for (const nr of bildnummern(text)) {
    const h = document.createElement('span'), k = document.createElement('button'), b = document.createElement('img'), n = document.createElement('small');
    k.type = 'button'; k.title = sag('gross'); k.setAttribute('aria-label', `${sag('gross')} ${nr}`); k.disabled = true; b.alt = ''; n.textContent = String(nr);
    k.append(b, n); h.append(k);
    void hole(nr).then((u) => { b.src = u; k.disabled = false; k.onclick = (e) => { e.stopPropagation(); zeigeGross(u); }; }, () => { k.title = sag('fehlt'); n.textContent = `${nr} ?`; });
    if (weg) { const x = document.createElement('button'); x.type = 'button'; x.className = 'weg'; x.textContent = '×'; x.title = sag('weg'); x.setAttribute('aria-label', `${sag('weg')} ${nr}`); x.onclick = (e) => { e.stopPropagation(); weg(nr); }; h.append(x); }
    r.append(h);
  }
  return r;
}

/** Gibt einem Textfeld den Bildknopf und die kleine Vorschau. `suche` wie beim Mikrofon: Listen werden zwischendurch neu gezeichnet. */
export function mitBildern(huelle: HTMLElement, feld: HTMLTextAreaElement, suche: () => HTMLTextAreaElement | null): void {
  const k = document.createElement('button'), wahl = document.createElement('input'), sagt = document.createElement('p');
  k.type = 'button'; k.className = 'bildknopf'; k.title = sag('dazu'); k.setAttribute('aria-label', k.title);
  k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6" fill="currentColor"/><path d="m4 17.5 5-4.5 3.5 3 3.5-4 5 5"/></svg>';
  wahl.type = 'file'; wahl.accept = 'image/*'; wahl.multiple = true; wahl.hidden = true;
  sagt.className = 'bildsagt'; sagt.setAttribute('role', 'status');
  let reihe = bilderreihe(''), gezeigt = '';
  const male = () => {
    const n = bildnummern(feld.value).join();
    if (n === gezeigt) return;
    gezeigt = n;
    const neu = bilderreihe(feld.value, (nr) => { feld.value = feld.value.replaceAll(`[Bild ${nr}]`, '').replace(/ {2,}/g, ' ').trim(); feld.dispatchEvent(new Event('input', { bubbles: true })); });
    reihe.replaceWith(neu); reihe = neu;
  };
  const nimm = async (dateien: File[]) => {
    if (!dateien.length || k.disabled) return;
    k.disabled = true; sagt.textContent = sag('moment');
    let klage: Wort | '' = '';
    for (const d of dateien.slice(0, 6)) {
      try {
        const klein = await verkleinere(d).catch(() => null);
        if (!klein) { klage = 'unlesbar'; continue; }
        const nr = await konto.schickeAnhang('bild', klein), f = suche() ?? feld, marke = `${f.value && !/\s$/.test(f.value) ? ' ' : ''}[Bild ${nr}]`;
        geholt.set(nr, Promise.resolve(URL.createObjectURL(klein)));
        if (f.maxLength > 0 && f.value.length + marke.length > f.maxLength) { klage = 'voll'; break; }
        f.value += marke;
        f.dispatchEvent(new Event('input', { bubbles: true }));
      } catch (f) { const g = f instanceof Ablehnung ? f.grund : 'netz'; klage = g in TEXTE.de ? g as Wort : 'netz'; break; }
    }
    sagt.textContent = klage ? sag(klage) : '';
    k.disabled = false;
  };
  const bilder = (l: DataTransfer | null) => [...l?.files ?? []].filter((d) => d.type.startsWith('image/'));
  k.addEventListener('click', (e) => { e.stopPropagation(); wahl.click(); });
  wahl.addEventListener('click', (e) => e.stopPropagation());
  wahl.addEventListener('change', (e) => { e.stopPropagation(); const l = [...wahl.files ?? []]; wahl.value = ''; void nimm(l); });
  feld.addEventListener('paste', (e) => { const l = bilder(e.clipboardData); if (l.length) { e.preventDefault(); void nimm(l); } });
  huelle.addEventListener('dragover', (e) => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); huelle.classList.add('zieht'); } });
  huelle.addEventListener('dragleave', () => huelle.classList.remove('zieht'));
  huelle.addEventListener('drop', (e) => { huelle.classList.remove('zieht'); const l = bilder(e.dataTransfer); if (l.length) { e.preventDefault(); void nimm(l); } });
  feld.addEventListener('input', male);
  huelle.append(k, wahl, sagt, reihe);
  male();
  // Wer das Feld nach dem Bauen füllt, löst kein Ereignis aus
  queueMicrotask(male);
}
