/**
 * Gesichtseditor: den nackten Kopf eines Crush formen. Je Gesichtsteil eine Zeile mit fünf Vorschlägen und Reglern, darüber ein Stil für das ganze Gesicht.
 * Aufbau und Bedienung wie im Charaktereditor. Der Entwurf bleibt auf dem Gerät, gespeicherte Köpfe sieht der ganze Clan (`ablage.ts`).
 */
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '../diashow/diashow.css';
import './gesichtschau.css';
import { haltAktuell } from '../aktuell';
import { kleinst, NULLKOPF, pruefeKopf, REGLER, STILE, type Kopf, type Stil, type Teil } from '../bild/gesichtsform';
import type { Gesichtsnetz } from '../bild/gesichtsnetz';
import { stand } from '../diashow/anprobe';
import { Buehne, type Feld } from '../diashow/buehne';
import { SAMMLUNGEN } from '../diashow/sammlung';
import { diktiert, mitMikrofon } from '../diktat';
import { Ablehnung, konto } from '../netz/konto';
import { amMenue, GRIFF, MENUE, ziehgriff } from '../werkbank';
import { Ablage } from './ablage';
import { SCHRAEG, SEITE, STELLEN, type Vorlage } from './vorlagen';

const suche = new URLSearchParams(location.search), S = SAMMLUNGEN.find((s) => s.figur === suche.get('figur')) ?? SAMMLUNGEN[0]!, MERK = `gesicht:${S.figur}`, TEXTE = `gesichtwunsch:${S.figur}`;
const schau = document.querySelector<HTMLElement>('#schau')!, kai = S.figur === 'kai';
const zeichen = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ABSAGE: Partial<Record<string, string>> = { abgemeldet: 'Dafür musst du in diesem Browser im Spiel angemeldet sein. Dein Text bleibt hier stehen.', nurTeam: 'Wünsche schicken geht nur im Clan HenSoKai.', zuoft: 'Das war gerade sehr viel. Bitte in ein paar Minuten noch einmal.' };

/** Beepbobs Wimpern sind Teil der Haut und lassen sich nicht einzeln formen. */
const da = (t: Teil) => REGLER.filter((r) => r.teil === t && !(kai && r.art === 'wimper'));
const regler = (t: Teil) => da(t).map((r) => `<div class="zug${r.einfach ? '' : ' genau'}"><label for="r-${r.id}">${r.de}</label><input type="range" id="r-${r.id}" data-regler="${r.id}"${r.bahn ? ` class="bahn" style="--bahn:${r.bahn.join()}"` : ''} min="${kleinst(r)}" max="100" step="1" /><button data-null="${r.id}" aria-label="${r.de} zurücksetzen" title="Zurücksetzen">0</button></div>`).join('');
const zeile = (t: Teil) => `<details data-teil="${t}"><summary><b>${STELLEN[t].name}</b><span></span></summary><div class="wahl"></div>${regler(t)}
  <div class="taten">${da(t).some((r) => !r.einfach) ? '<button data-tu="genau" aria-pressed="false">Mehr Regler</button>' : ''}<button data-tu="wuerfeln">Würfeln</button><button data-tu="teilNull">Zurücksetzen</button></div>
  <div class="wunsch"><textarea rows="2" maxlength="600" aria-label="Wunsch zu ${STELLEN[t].name}" placeholder="Geht es mit den Reglern nicht? Schreib oder sprich, wie es aussehen soll."></textarea><button data-tu="wunsch">Wunsch abschicken</button><p class="gesagt" role="status"></p></div></details>`;
schau.dataset.art = 'mischen';
schau.insertAdjacentHTML('beforeend', `
  <header><h1>Gesichtseditor</h1><p>Forme den Kopf von ${S.name}</p></header>
  <div class="werkzeug"><div class="ansichten" role="group" aria-label="Ansicht"><button data-blick="0">Vorn</button><button data-blick="${SCHRAEG}">Schräg</button><button data-blick="${SEITE}">Seite</button></div>${kai ? '' : '<button data-tu="kahl" aria-pressed="false">Kahl</button>'}<button data-tu="hut"></button><button data-tu="lebt" aria-pressed="false">Bewegung</button><button data-tu="licht">Tageslicht</button></div>
  <footer><section class="tafel" aria-label="Gesichtsteile">${GRIFF}<div class="fach"><div class="innen"><div class="skin team abschnitte">
      <div class="ablage"><p><small></small><b></b></p><button data-tu="sichern">Speichern</button><button data-tu="koepfe">Laden</button></div>
      <details data-teil="stil"><summary><b>Stil</b><span></span></summary><div class="wahl"></div>
        <div class="zug"><label for="r-staerke">Stärke</label><input type="range" id="r-staerke" min="0" max="100" step="1" /><output></output></div>
        <p class="ausschau">Der Stil legt sich über alles. Deine eigenen Regler bleiben, wie sie sind.</p></details>
      ${(Object.keys(STELLEN) as Teil[]).filter((t) => !kai || (t !== 'schaedel' && t !== 'hals' && t !== 'ohren')).map(zeile).join('')}
      <div class="alles"><button data-tu="allesNull">Ganzen Kopf zurücksetzen</button><p class="ausschau">Dein Entwurf bleibt von selbst auf diesem Gerät. Mit „Speichern“ sieht ihn der ganze Clan, der Clan-Chef wählt unter „Laden“ den Kopf fürs Spiel.</p></div>
    </div></div></div></section>
    <div class="fuss">${MENUE('Figur', SAMMLUNGEN.map((s) => [s.figur, s.name]), S.figur)}<button data-tu="zurueck" aria-label="Rückgängig" title="Rückgängig">${zeichen('M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12h-3')}</button><button data-tu="vor" aria-label="Wiederholen" title="Wiederholen">${zeichen('m15 5 5 5-5 5M20 10H10a6 6 0 0 0 0 12h3')}</button><button data-tu="vorher" aria-pressed="false">Vorher</button></div></footer>
  <p class="laden">Der Kopf wird aufgestellt …</p>`);
const $ = <T extends HTMLElement>(s: string) => schau.querySelector<T>(s)!, alle = <T extends HTMLElement>(s: string) => [...schau.querySelectorAll<T>(s)];
const bild = $<HTMLCanvasElement>('#bild'), tafel = $('.tafel'), fach = $('.fach'), innen = $('.innen');
amMenue($<HTMLSelectElement>('.ortwahl'), () => S.figur, (f) => { location.href = `?figur=${f}`; });

// ---------- Der Kopf, Rückgängig und Speicher ----------
let kopf: Kopf = NULLKOPF, netz: Gesichtsnetz | null = null, vorher = false, offen: Teil | 'stil' | null = null;
/** So stand der Kopf, bevor jemand an einem Regler zu ziehen begann. */
let zugAlt: Kopf | null = null;
try { kopf = pruefeKopf(JSON.parse(localStorage.getItem(MERK) ?? 'null')); } catch { /* neu */ }
const davor: Kopf[] = [], danach: Kopf[] = [];
const ablage = new Ablage(S.figur, S.name, { kopf: () => kopf, oeffne: (k) => nimm(k), foto: (k) => foto(k), neues: () => zeigAblage() });
function zeigAblage(): void {
  const o = ablage.offen, neu = ablage.geaendert;
  $('.ablage b').textContent = o?.name ?? 'Neuer Kopf'; $('.ablage small').textContent = o ? `${o.mein ? 'Von dir' : `Von ${o.von}`}, Fassung ${o.fassung}${neu ? ', geändert' : ''}` : 'Noch nicht gespeichert';
  $('[data-tu=sichern]').classList.toggle('haupt', neu);
}
const gleich = (a: Kopf, b: Kopf) => JSON.stringify(a) === JSON.stringify(b);
function sichere(): void { try { localStorage.setItem(MERK, JSON.stringify(kopf)); } catch { /* kein Speicher */ } zeigStand(); }
/** Schritt für Rückgängig. Ein ganzer Zug am Regler ist ein Schritt. */
function merke(alt: Kopf): void { if (gleich(alt, kopf)) return; davor.push(alt); if (davor.length > 200) davor.shift(); danach.length = 0; sichere(); }
function zeigVorher(an: boolean): void { vorher = an; $('[data-tu=vorher]').setAttribute('aria-pressed', String(an)); }
function nimm(neu: Kopf): void { const alt = kopf; kopf = pruefeKopf(neu); zeigVorher(false); merke(alt); forme(); }
const mitWerten = (w: Record<string, number>): Kopf => ({ ...kopf, werte: { ...kopf.werte, ...w } });
const ohneTeil = (t: Teil): Kopf => ({ ...kopf, werte: Object.fromEntries(Object.entries(kopf.werte).filter(([id]) => !REGLER.some((r) => r.id === id && r.teil === t))) });
let fein = 0, dran = false;
/** Beim Ziehen sofort grob, kurz danach mit Licht, Haaren und Hüten. */
function forme(ziehen = false): void {
  clearTimeout(fein);
  const jetzt = () => (vorher ? NULLKOPF : kopf);
  if (!ziehen) { netz?.forme(jetzt()); return; }
  fein = window.setTimeout(() => netz?.forme(jetzt()), 140);
  if (!dran) { dran = true; requestAnimationFrame(() => { dran = false; netz?.forme(jetzt(), false); }); }
}

// ---------- Figur, Ansicht, Kamera ----------
const buehne = new Buehne(bild);
const HUTNETZ = ['Kopfschmuck', 'Krone', 'Helm'].find((n) => S.teile.some((t) => t.netz === n))!;
/** Diesen Buchstaben hat kein Teil, es bleibt also unsichtbar. */
const OHNE = '-', heute = stand(S);
/** Anprobe: ohne, wie im Spiel, danach jeder Hut einmal. Bei Tilda und Adnaya heißt A schon „ohne“. */
const huete = [OHNE, ...new Set([heute[HUTNETZ]!, ...Object.keys(S.teile.find((t) => t.netz === HUTNETZ)!.varianten)])].filter((b) => b !== 'A' || (S.figur !== 'tilda' && S.figur !== 'adnaya'));
/** Für Schädel, Ohren und Hals nimmt der Editor Haare und Bart von selbst ab, für Mund und Kinn den Bart. Wer den Knopf drückt, bestimmt selbst. */
let vonHand: boolean | null = null;
const kahl = (): boolean => { const k = offen && offen !== 'stil' ? STELLEN[offen].kahl : undefined; return vonHand ?? (!hut && (k === true || (k === 'bart' && 'Bart' in heute))); };
let hut = 0, lebt = false, tag = false, mal = 1, platz: Feld = { x: 0, y: 0, b: 1, h: 1 };
/** Wohin die Kamera von selbst dreht, bis jemand zugreift. */
let ziel: number | null = SCHRAEG;
const schieb = { x: 0, y: 0 };
function wahl(): Record<string, string> {
  const w = { ...heute };
  // Beepbobs Gesicht sitzt im Helm, den gibt es dazu nur mit offenem Visier
  if (kai) return { ...w, Gesicht: 'I', Haare: 'I', Helm: hut ? huete[hut]! : heute.Helm! };
  w[HUTNETZ] = huete[hut]!;
  if (kahl()) { w.Haare = OHNE; if (w.Bart) w.Bart = OHNE; }
  return w;
}
function zieheAn(): void {
  buehne.zeige([wahl()], [platz]);
  if (!netz) { netz = buehne.gesicht(); buehne.halteStill(true); }
  forme();
  if (!kai) $('[data-tu=kahl]').setAttribute('aria-pressed', String(kahl()));
  $('[data-tu=hut]').textContent = hut ? `${kai ? 'Helm' : 'Hut'} ${hut}/${huete.length - 1}` : kai ? 'Anderer Helm' : 'Anprobe';
  $('[data-tu=hut]').setAttribute('aria-pressed', String(hut > 0));
}
const stelleVon = (t: typeof offen) => (t && t !== 'stil' ? STELLEN[t] : STELLEN.kopf);
/** Mitte einer Stelle in Ruhehaltung. */
function mitteVon(t: typeof offen, hoeher = 0): [number, number, number] { const { ort: [x, y, z], m } = stelleVon(t); return netz!.gross([x, y + (m ? netz!.masse.mund[1] : 0) + hoeher, z]); }
function schaue(winkel?: number): void {
  if (!netz) return;
  if (winkel !== undefined) { ziel = winkel; buehne.neigung = 0.04; }
  const o = mitteVon(offen, schieb.y), w = ziel ?? buehne.winkel;
  o[0] += Math.cos(w) * schieb.x * netz.masse.weit; o[2] += Math.sin(w) * schieb.x * netz.masse.weit;
  buehne.fokus = { ort: o, hoch: (stelleVon(offen).hoch * netz.masse.weit) / mal };
}
function zoome(f: number): void { mal = Math.min(5, Math.max(0.45, mal * f)); schaue(); }

// ---------- Leiste ----------
/** Der Kopf braucht das ganze Bild, deshalb steht die Leiste quer immer daneben, auch am PC. */
const neben = () => schau.clientWidth > schau.clientHeight * 1.15;
const GROESSE = 'gesichtseditor:groesse', anteil: Record<string, number> = { neben: 0.42, hoch: 0.44 }, auf = { ...anteil };
try { Object.assign(anteil, JSON.parse(localStorage.getItem(GROESSE) ?? '{}')); } catch { /* Vorgabe */ }
for (const l in anteil) if (anteil[l]! > 0) auf[l] = anteil[l]!;
const lage = () => (neben() ? 'neben' : 'hoch');
function stelle(): void {
  const t = anteil[lage()]!, b = schau.clientWidth, h = schau.clientHeight, n = neben();
  schau.classList.toggle('neben', n); tafel.classList.toggle('zu', t === 0);
  tafel.style.width = n && t ? `${Math.min(t * b, 620)}px` : '';
  fach.style.height = n ? '' : `${Math.max(0, Math.min(t * h, h - 360))}px`;
  schau.style.setProperty('--tafel', `${n ? tafel.offsetWidth : 0}px`);
  const oben = n ? 0 : $('.werkzeug').getBoundingClientRect().bottom + 4, unten = n ? 0 : $('footer').offsetHeight;
  platz = { x: 0, y: oben, b: b - (n ? tafel.offsetWidth : 0), h: Math.max(80, h - oben - unten) };
  if (netz) buehne.lege([platz]); else buehne.passeAn();
}
const merkeGroesse = () => { try { localStorage.setItem(GROESSE, JSON.stringify(anteil)); } catch { /* egal */ } };
function setzeAnteil(t: number): void { const l = lage(); anteil[l] = t < 0.07 ? 0 : Math.min(l === 'neben' ? 0.66 : 0.7, t); if (anteil[l]) auf[l] = anteil[l]!; stelle(); }
ziehgriff($('.griff'), schau, { neben, setze: setzeAnteil, merke: merkeGroesse, klappe: () => setzeAnteil(anteil[lage()] ? 0 : auf[lage()]!), groesse: () => (neben() ? (tafel.classList.contains('zu') ? 0 : tafel.offsetWidth / schau.clientWidth) : fach.offsetHeight / schau.clientHeight) });

const vz = (n: number) => (n > 0 ? `+${n}` : `${n}`);
function zeigStand(): void {
  for (const e of alle<HTMLInputElement>('[data-regler]')) {
    const w = kopf.werte[e.dataset.regler!] ?? 0, k = e.nextElementSibling as HTMLButtonElement;
    e.value = String(w); k.textContent = vz(w); k.disabled = !w; e.parentElement!.classList.toggle('anders', !!w);
  }
  for (const d of alle<HTMLDetailsElement>('details[data-teil]')) {
    const t = d.dataset.teil as Teil | 'stil', an = t === 'stil' ? !!kopf.stil : REGLER.some((r) => r.teil === t && kopf.werte[r.id]);
    d.classList.toggle('voll', an);
    d.querySelector('summary span')!.textContent = t === 'stil' ? (kopf.stil ? `${STILE[kopf.stil].de} ${kopf.staerke} %` : 'ohne') : an ? 'geändert' : 'wie im Spiel';
  }
  const st = $<HTMLInputElement>('#r-staerke');
  st.value = String(kopf.staerke); st.disabled = !kopf.stil; st.nextElementSibling!.textContent = String(kopf.staerke);
  $<HTMLButtonElement>('[data-tu=zurueck]').disabled = !davor.length; $<HTMLButtonElement>('[data-tu=vor]').disabled = !danach.length;
  $<HTMLButtonElement>('[data-tu=allesNull]').disabled = gleich(kopf, NULLKOPF);
  zeigKacheln(); zeigAblage();
}
const vorschlag = (t: Teil, i: number): Kopf => { const o = ohneTeil(t), v: Vorlage | undefined = STELLEN[t].vorlagen[i]; return pruefeKopf(v ? { ...o, werte: { ...o.werte, ...v.werte } } : o); };
/** Eine Kachel leuchtet, wenn das Teil genau so steht. */
function zeigKacheln(): void {
  for (const k of alle('[data-vorlage]')) k.setAttribute('aria-pressed', String(gleich(vorschlag(k.closest<HTMLElement>('details')!.dataset.teil as Teil, Number(k.dataset.vorlage)), pruefeKopf(kopf))));
  for (const k of alle('[data-stil]')) k.setAttribute('aria-pressed', String(k.dataset.stil === kopf.stil));
}

/** Die Kacheln zeigen den eigenen Kopf mit dem Vorschlag, eine nach der anderen, damit nichts stockt. */
let auftrag = 0;
function maleKacheln(): void {
  const t = offen, nr = ++auftrag;
  if (!t || !netz) return;
  const wo = $(`details[data-teil=${t}] .wahl`), knopf = (attr: string, name: string) => `<button class="kachel" ${attr} aria-pressed="false"><i></i><span>${name}</span></button>`;
  if (!wo.childElementCount) wo.innerHTML = t === 'stil' ? [['', 'Ohne'], ...Object.entries(STILE).map(([id, s]) => [id, s.de])].map(([id, n]) => knopf(`data-stil="${id}"`, n!)).join('') : [{ name: 'Wie im Spiel' }, ...STELLEN[t].vorlagen].map((v, i) => knopf(`data-vorlage="${i - 1}"`, v.name)).join('');
  zeigKacheln();
  const offene = [...wo.querySelectorAll<HTMLElement>('.kachel')], st = stelleVon(t);
  const naechste = () => {
    if (nr !== auftrag || !netz) return;
    // Solange jemand zieht oder dreht, warten
    if (finger.size || zugAlt || vorher || document.querySelector('dialog[open]')) { setTimeout(naechste, 200); return; }
    const k = offene.shift();
    if (!k) return;
    netz.forme(t === 'stil' ? { ...kopf, stil: k.dataset.stil as Stil | '' } : vorschlag(t, Number(k.dataset.vorlage)));
    const b = new Image(); b.alt = '';
    b.src = buehne.aufnahme({ ort: mitteVon(t), hoch: st.hoch * netz.masse.weit * 0.84 }, t === 'stil' ? 0.3 : st.winkel, 160);
    forme();
    k.firstElementChild!.replaceWith(b);
    setTimeout(naechste, 30);
  };
  setTimeout(naechste, 350);
}

/** Bild für die Liste der gespeicherten Köpfe. */
function foto(k: Kopf): string {
  if (!netz) return '';
  netz.forme(k);
  const o = STELLEN.kopf, b = buehne.aufnahme({ ort: netz.gross([...o.ort]), hoch: o.hoch * netz.masse.weit * 0.84 }, 0.4, 180);
  forme();
  return b;
}

function oeffne(t: Teil | 'stil' | null): void {
  if (t === offen) return;
  offen = t; vonHand = null; mal = 1; schieb.x = schieb.y = 0;
  zieheAn(); schaue(t && t !== 'stil' ? STELLEN[t].winkel : 0.3); maleKacheln();
}
function liesTexte(): Record<string, string> { try { return JSON.parse(localStorage.getItem(TEXTE) ?? '{}') as Record<string, string>; } catch { return {}; } }
for (const d of alle<HTMLDetailsElement>('details[data-teil]')) {
  const t = d.dataset.teil as Teil | 'stil', f = d.querySelector('textarea');
  d.addEventListener('toggle', () => {
    // Immer nur ein Teil offen, dazu fährt die Kamera an die passende Stelle
    if (d.open) { for (const x of alle<HTMLDetailsElement>('details[data-teil]')) if (x !== d) x.open = false; oeffne(t); d.scrollIntoView({ block: 'nearest' }); } else if (offen === t) oeffne(null);
  });
  if (!f) continue;
  f.value = liesTexte()[t] ?? '';
  f.addEventListener('input', () => { try { localStorage.setItem(TEXTE, JSON.stringify({ ...liesTexte(), [t]: f.value })); } catch { /* egal */ } });
  mitMikrofon(f);
}

innen.addEventListener('input', (e) => {
  const r = e.target as HTMLInputElement;
  if (r.type !== 'range') return;
  zugAlt ??= kopf;
  zeigVorher(false);
  let w = Number(r.value);
  if (r.dataset.regler && Math.abs(w) < 4) w = 0;      // rastet in der Mitte ein
  kopf = pruefeKopf(r.dataset.regler ? mitWerten({ [r.dataset.regler]: w }) : { ...kopf, staerke: w });
  r.nextElementSibling!.textContent = r.dataset.regler ? vz(w) : String(w);
  forme(true);
});
innen.addEventListener('change', (e) => { if ((e.target as HTMLInputElement).type !== 'range' || !zugAlt) return; const alt = zugAlt; zugAlt = null; merke(alt); zeigStand(); });

async function schickeWunsch(t: Teil, d: HTMLElement, k: HTMLButtonElement): Promise<void> {
  const f = d.querySelector('textarea')!, sagt = d.querySelector('.gesagt')!, text = f.value.trim();
  if (!text) { sagt.textContent = 'Schreib zuerst, was anders werden soll.'; return; }
  k.disabled = true;
  try {
    if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
    const w = REGLER.filter((r) => r.teil === t && kopf.werte[r.id]).map((r) => `${r.de} ${vz(kopf.werte[r.id]!)}`).join(', ');
    await konto.schicke(`Gesicht von ${S.name}, ${STELLEN[t].name}:\n${text}${w ? `\nRegler stehen auf: ${w}` : ''}${kopf.stil ? `\nStil: ${STILE[kopf.stil].de} ${kopf.staerke} %` : ''}`, 'figur');
    f.value = ''; f.dispatchEvent(new Event('input')); sagt.textContent = 'Liegt in der Wunschliste unter „Figuren“. Der Clan-Chef gibt ihn frei.';
  } catch (e) { sagt.textContent = ABSAGE[e instanceof Ablehnung ? e.grund : 'netz'] ?? 'Keine Verbindung. Dein Text ist noch da.'; }
  k.disabled = false;
}
function springe(von: Kopf[], nach: Kopf[]): void { const a = von.pop(); if (!a) return; nach.push(kopf); kopf = a; zeigVorher(false); sichere(); forme(); }
const TUN: Record<string, (k: HTMLButtonElement) => void> = {
  zurueck: () => springe(davor, danach), vor: () => springe(danach, davor),
  vorher: () => { zeigVorher(!vorher); forme(); },
  kahl: () => { vonHand = !kahl(); zieheAn(); }, hut: () => { hut = (hut + 1) % huete.length; zieheAn(); },
  lebt: (k) => { lebt = !lebt; k.setAttribute('aria-pressed', String(lebt)); buehne.halteStill(!lebt); },
  licht: (k) => { tag = !tag; buehne.licht(tag); k.textContent = tag ? 'Abendlicht' : 'Tageslicht'; },
  genau: (k) => { const an = k.closest('details')!.classList.toggle('alleregler'); k.setAttribute('aria-pressed', String(an)); k.textContent = an ? 'Weniger Regler' : 'Mehr Regler'; },
  wuerfeln: () => nimm(mitWerten(Object.fromEntries(REGLER.filter((r) => r.teil === offen && !r.bahn).map((r) => [r.id, (kopf.werte[r.id] ?? 0) + Math.round((Math.random() - 0.5) * 70)])))),
  teilNull: () => nimm(ohneTeil(offen as Teil)), allesNull: () => nimm(NULLKOPF),
  sichern: () => ablage.speichern(), koepfe: () => ablage.zeige(),
  wunsch: (k) => void schickeWunsch(offen as Teil, k.closest<HTMLElement>('details')!, k),
};
schau.addEventListener('click', (e) => {
  const k = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!k) return;
  if (k.dataset.null) nimm(mitWerten({ [k.dataset.null]: 0 }));
  else if (k.dataset.vorlage) nimm(vorschlag(offen as Teil, Number(k.dataset.vorlage)));
  else if (k.dataset.stil !== undefined) nimm({ ...kopf, stil: k.dataset.stil as Stil | '' });
  else if (k.dataset.blick) { mal = 1; schieb.x = schieb.y = 0; schaue(Number(k.dataset.blick)); }
  else TUN[k.dataset.tu ?? '']?.(k);
});
addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || !/^[zy]$/i.test(e.key) || (e.target as HTMLElement).matches('textarea, input:not([type=range])')) return;
  e.preventDefault();
  if (e.key.toLowerCase() === 'y' || e.shiftKey) springe(danach, davor); else springe(davor, danach);
});

// ---------- Am Bild: ziehen dreht, zwei Finger oder Mausrad zoomen, antippen wählt das Teil ----------
const finger = new Map<number, { x: number; y: number }>();
let weg = 0, spreiz = 0, mitte = { x: 0, y: 0 };
function schiebe(x: number, y: number): void {
  const m = buehne.fokus!.hoch / platz.h / netz!.masse.weit, eng = (t: number) => Math.min(2, Math.max(-2, t));
  schieb.x = eng(schieb.x - x * m); schieb.y = eng(schieb.y + y * m);
}
bild.addEventListener('pointerdown', (e) => { bild.setPointerCapture(e.pointerId); finger.set(e.pointerId, { x: e.clientX, y: e.clientY }); weg = finger.size > 1 ? 99 : 0; spreiz = 0; });
bild.addEventListener('pointermove', (e) => {
  const p = finger.get(e.pointerId);
  if (!p || !netz) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  finger.set(e.pointerId, { x: e.clientX, y: e.clientY }); weg += Math.abs(dx) + Math.abs(dy);
  if (finger.size === 2) {
    const [a, b] = [...finger.values()], d = Math.hypot(a!.x - b!.x, a!.y - b!.y), m = { x: (a!.x + b!.x) / 2, y: (a!.y + b!.y) / 2 };
    if (spreiz) { schiebe(m.x - mitte.x, m.y - mitte.y); zoome(d / spreiz); }
    spreiz = d; mitte = m;
  } else if (e.pointerType === 'mouse' && e.buttons & 6) { schiebe(dx, dy); schaue(); } else if (weg > 8) {
    ziel = null; buehne.winkel += dx * 0.011; buehne.neigung = Math.min(0.9, Math.max(-0.6, buehne.neigung + dy * 0.006));
    if (schieb.x) schaue();
  }
});
for (const n of ['pointerup', 'pointercancel'] as const) bild.addEventListener(n, (e) => {
  const war = finger.delete(e.pointerId); spreiz = 0;
  if (n === 'pointerup' && war && weg <= 8 && !finger.size) tippe(e.clientX, e.clientY);
});
schau.addEventListener('wheel', (e) => { if (e.target !== bild) return; e.preventDefault(); zoome(Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
schau.addEventListener('contextmenu', (e) => { if (!(e.target as HTMLElement).matches('textarea')) e.preventDefault(); });
/** Welches Teil liegt unter dem Finger? */
function tippe(x: number, y: number): void {
  const t = buehne.triff(x, y), q = t && netz?.wo(t.netz, t.punkt);
  if (!t || !q) return;
  const d = alle<HTMLDetailsElement>('details[data-teil]').find((k) => k.dataset.teil === teilAn(t.netz.name, q));
  if (!d) return;
  if (!anteil[lage()]) setzeAnteil(auf[lage()]!);
  d.open = true;
}
function teilAn(name: string, [x, y, z]: readonly [number, number, number]): Teil {
  const a = Math.abs(x), m = netz!.masse.mund[1];
  if (!/^(Gesicht|Bart)/.test(name)) return y < m ? 'hals' : 'schaedel';
  if (a > 1.02 && z < -0.35 && Math.abs(y + 0.2) < 0.55) return 'ohren';
  if (z < -1) return y < m + 0.15 ? 'hals' : 'schaedel';
  if (y > 1.35) return 'schaedel';
  if (y > 0.62) return 'stirn';
  if (y > 0.34) return 'brauen';
  if (a < 0.24 && y < 0.15 && y > m * 0.78) return 'nase';
  if (y > -0.3 && a < 0.95) return 'augen';
  if (Math.abs(y - m) < 0.2 && a < 0.42) return 'mund';
  if (y > m * 0.95 && a >= 0.24) return 'wangen';
  if (a < 0.45) return y > m - 0.62 ? 'kinn' : 'hals';
  return y > m - 0.55 ? 'kiefer' : 'hals';
}

// ---------- Start ----------
const schreibt = () => !!document.activeElement?.matches('textarea');
haltAktuell(() => !diktiert() && !schreibt() && !zugAlt && !document.querySelector('dialog[open]'));
addEventListener('resize', () => { if (!schreibt()) stelle(); });
/** Die Leiste rückt über die Bildschirmtastatur. */
const ueberTastatur = () => {
  const v = visualViewport, zu = v && schreibt() ? Math.max(0, innerHeight - v.offsetTop - v.height) : 0;
  $('footer').style.transform = zu > 60 && !neben() ? `translateY(${-zu}px)` : '';
  if (zu > 60) document.activeElement!.scrollIntoView({ block: 'nearest' });
};
visualViewport?.addEventListener('resize', ueberTastatur);
innen.addEventListener('focusout', () => setTimeout(() => { ueberTastatur(); stelle(); }));
zeigStand();
void ablage.schau();
buehne.nah = 1;
buehne.lade(S).then(() => {
  schau.classList.add('bereit'); stelle(); zieheAn(); schaue(SCHRAEG);
  void document.fonts.ready.then(stelle);
  let zuletzt = performance.now();
  const lauf = (jetzt: number) => {
    const dt = Math.min(0.1, (jetzt - zuletzt) / 1000); zuletzt = jetzt;
    if (ziel !== null) buehne.winkel += (ziel - buehne.winkel) * (1 - Math.exp(-dt * 8));
    buehne.zeichne(dt); requestAnimationFrame(lauf);
  };
  requestAnimationFrame(lauf);
  if (suche.has('pruefen')) Object.assign(window, { gesicht: { buehne, netz: () => netz, kopf: () => kopf, nimm, schaue, oeffne: (t: string) => { $<HTMLDetailsElement>(`details[data-teil=${t}]`).open = true; } } });
}).catch((f: unknown) => { console.error(f); $('.laden').textContent = 'Der Gesichtseditor konnte nicht starten. Bitte die Seite neu laden.'; });
