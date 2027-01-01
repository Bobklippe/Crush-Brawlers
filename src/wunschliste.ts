import { bilderreihe } from './bilder';
import { diktiert, mitMikrofon } from './diktat';
import { einstellungen } from './einstellungen';
import { einsetzen, schreibeName } from './namen';
import { Ablehnung, konto, type TeamWunsch, type WunschArt, type WunschStand, type WunschTat } from './netz/konto';
import { el, GRUND, knopf, zeigeMeldung } from './rangliste';
import { text, type TextSchluessel } from './texte';
import { kurzfassung } from './wunschkurz';
import { zurueckKnopf } from './zurueck';

const ARTEN: [WunschArt, TextSchluessel][] = [['allgemein', 'wunschArtAllgemein'], ['arena', 'wunschArtArena'], ['figur', 'wunschArtFigur'], ['skin', 'wunschArtSkin'], ['klang', 'wunschArtKlang']];
const ENTWURF = 'crush-brawlers-wunsch';
/** Die Ideenliste ist dieselbe Liste mit eigenen Worten. Was dort freigegeben wird, kommt auf die Geistesblitzliste und wird nicht sofort gebaut. */
const WORTE = {
  wunsch: { titel: 'wunschliste', wozu: 'wunschWozu', leer: 'wunschLeer', neu: 'wunschNeu', dazu: 'wunschDazu', frei: 'wunschFrei', gib: 'wunschFreigeben', frageWeg: 'wunschFrageWeg' },
  idee: { titel: 'ideen', wozu: 'ideeWozu', leer: 'ideeLeer', neu: 'ideeNeu', dazu: 'ideeDazu', frei: 'ideeFrei', gib: 'ideeFreigeben', frageWeg: 'ideeFrageWeg' },
} as const;

/** Gemeinsame Wunschliste des Teams. Was wer darf, entscheidet der Server, hier fehlen nur die Knöpfe dazu. */
export class Wunschliste {
  readonly fenster = el('dialog', 'menue rang wunschliste');
  private readonly inhalt = el('div');
  private readonly meldung = el('p', 'meldung');
  private readonly reiter = el('div', 'reiterwahl');
  private readonly neu = el('div', 'neu');
  private readonly entwurf = el('textarea');
  private art: WunschArt = 'allgemein';
  private stand: WunschStand | null = null;
  private gezeigt = '';
  private uhr = 0;
  private legt = false;
  /** Nummern der ausgeklappten Wünsche. Alle anderen sind nur eine Zeile. */
  private readonly offen = new Set<number>();
  /** Angefangene Änderungen, damit sie Reiterwechsel und neue Wünsche der anderen überstehen. `alt` ist der Text, auf dem sie beruhen. */
  private readonly angefangen = new Map<number, { alt: string; neu: string }>();

  constructor(private readonly was: 'wunsch' | 'idee' = 'wunsch') {
    const worte = WORTE[was], ablage = was === 'idee' ? 'crush-brawlers-idee' : ENTWURF;
    if (was === 'idee') this.art = 'idee';
    this.reiter.hidden = was === 'idee';
    this.fenster.append(el('h2', '', worte.titel), el('p', 'hilfe', worte.wozu), this.reiter, this.neu, this.meldung, this.inhalt, zurueckKnopf(() => this.fenster.close()));
    this.entwurf.maxLength = 1400;
    try { this.entwurf.value = localStorage.getItem(ablage) ?? ''; } catch { /* kein Speicher */ }
    this.entwurf.addEventListener('input', () => { try { localStorage.setItem(ablage, this.entwurf.value); } catch { /* kein Speicher */ } });
    this.fenster.addEventListener('close', (e) => { e.stopPropagation(); clearInterval(this.uhr); });
  }

  oeffne(): void {
    this.leereMeldung();
    this.stand = null;
    this.male();
    this.fenster.showModal();
    void this.tu();
    clearInterval(this.uhr);
    // Neue Wünsche der anderen von selbst zeigen, aber niemandem den Text unter den Fingern austauschen
    this.uhr = window.setInterval(() => { if (!document.hidden && !this.tippt()) void this.tu(undefined, true); }, 8000);
  }

  /** Reiter und darunter der Weg zu einem neuen Wunsch dieser Art. */
  private maleKopf(): void {
    this.reiter.replaceChildren(...ARTEN.map(([a, s]) => {
      const k = knopf('', s, () => { this.art = a; this.leereMeldung(); this.gezeigt = ''; this.male(); }), n = this.stand?.wuensche.filter((w) => w.art === a && !w.frei).length;
      k.setAttribute('aria-selected', String(a === this.art));
      if (n) { const z = el('span', 'zahl'); z.textContent = String(n); k.append(z); }
      return k;
    }));
    const art = this.neu.dataset.art === this.art;
    this.neu.dataset.art = this.art;
    if (art) return;
    if (this.art !== 'allgemein' && this.art !== 'idee') return this.neu.replaceChildren(this.art === 'klang' ? knopf('', 'wunschNeuKlang', () => { location.href = 'klang.html'; }) : this.art === 'skin' ? knopf('', 'wunschNeuSkin', () => { location.href = 'diashow.html'; }) : this.art === 'arena' ? knopf('', 'wunschNeuArena', () => { location.href = 'arena.html'; }) : knopf('', 'wunschNeuFigur', () => { location.href = 'diashow.html'; }));
    this.entwurf.placeholder = text(WORTE[this.was].neu);
    this.neu.replaceChildren(this.entwurf, knopf('haupt', WORTE[this.was].dazu, () => void this.lege()));
    mitMikrofon(this.entwurf);
  }
  private async lege(): Promise<void> {
    const t = this.entwurf.value.trim();
    if (!t || this.legt) return;
    this.legt = true;
    try {
      await konto.schicke(t, this.was === 'idee' ? 'idee' : 'allgemein');
      this.entwurf.value = '';
      this.entwurf.dispatchEvent(new Event('input'));
      this.leereMeldung();
      await this.tu(undefined, true);
    } catch (e) { zeigeMeldung(this.meldung, GRUND[e instanceof Ablehnung ? e.grund : 'netz']); }
    this.legt = false;
  }
  private leereMeldung(): void { delete this.meldung.dataset.text; this.meldung.textContent = ''; }
  private tippt(): boolean { return diktiert() || (this.inhalt.contains(document.activeElement) && document.activeElement instanceof HTMLTextAreaElement); }

  private async tu(t?: WunschTat, leise = false): Promise<void> {
    try {
      const neu = await konto.wuensche(t);
      if (leise && this.tippt()) return;
      this.stand = neu;
      if (t) this.leereMeldung();
      this.male(t?.nr);
    } catch (e) {
      if (leise) return;
      const grund = e instanceof Ablehnung ? e.grund : 'netz';
      if (grund === 'veraltet') { this.stand = await konto.wuensche().catch(() => this.stand); this.male(t?.nr); }
      zeigeMeldung(this.meldung, GRUND[grund]);
    }
  }

  /** `erledigt`: Dessen Textfeld gilt als gespeichert, angefangene Änderungen an den anderen bleiben stehen. */
  private male(erledigt?: number): void {
    const s = this.stand, neu = JSON.stringify(s);
    if (s && neu === this.gezeigt && erledigt === undefined) return;
    this.gezeigt = neu;
    if (erledigt !== undefined) this.angefangen.delete(erledigt);
    this.maleKopf();
    if (!s) return this.inhalt.replaceChildren(el('p', 'hilfe', 'moment'));
    const offen = s.wuensche.filter((w) => w.art === this.art && !w.frei), frei = s.wuensche.filter((w) => w.art === this.art && w.frei && !w.fertig), fertig = s.wuensche.filter((w) => w.art === this.art && w.frei && w.fertig);
    this.inhalt.replaceChildren(
      ...(offen.length + frei.length + fertig.length ? [] : [el('p', 'hilfe', WORTE[this.was].leer)]),
      ...(offen.length ? [el('h3', '', 'wunschOffen'), ...offen.map((w) => this.karte(w, s.chef))] : []),
      ...(frei.length ? [el('h3', '', WORTE[this.was].frei), ...frei.map((w) => this.karte(w, s.chef))] : []),
      ...(fertig.length ? [el('h3', '', 'wunschFertige'), ...fertig.map((w) => this.karte(w, s.chef))] : []),
    );
  }

  /** Stichwort, Kurzfassung und rechts oben der Pfeil. Die ganze Zeile klappt auf und zu. */
  private zeile(w: TeamWunsch, karte: HTMLElement, offen: boolean): HTMLElement {
    const z = el('button', 'zeile1'), wort = el('b'), satz = el('span', 'satz'), kurz = kurzfassung(w, einstellungen.sprache);
    z.type = 'button';
    z.setAttribute('aria-expanded', String(offen));
    wort.textContent = kurz.wort;
    satz.textContent = kurz.satz;
    z.append(wort, satz);
    if (w.antworten?.length) { const n = el('span', 'menge'); n.textContent = String(w.antworten.length); n.title = text('wunschAntwort'); z.append(n); }
    if (w.fertig) { const h = el('span', 'erledigt'); h.textContent = '✓'; h.title = text('wunschFertig'); z.append(h); }
    z.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>');
    z.addEventListener('click', () => {
      if (offen) this.offen.delete(w.nr); else this.offen.add(w.nr);
      const neu = this.karte(w, !!this.stand?.chef);
      karte.replaceWith(neu);
      neu.querySelector<HTMLElement>('.zeile1')!.focus({ preventScroll: true });
      neu.scrollIntoView({ block: 'nearest' });
    });
    return z;
  }

  private karte(w: TeamWunsch, chef: boolean): HTMLElement {
    const k = el('article', w.frei ? 'frei' : ''), offen = this.offen.has(w.nr);
    k.append(this.zeile(w, k, offen));
    if (!offen) return k;
    const kopf = el('header'), wann = el('small'), taten = el('div', 'taten'), darf = !w.frei && (chef || w.mein);
    const zeit = (z: number) => new Date(z).toLocaleString(document.documentElement.lang || undefined, { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
    wann.textContent = zeit(w.zeit) + (w.hand ? `, ${einsetzen(text('wunschHand'), w.hand)}` : '');
    kopf.append(schreibeName(el('span', 'name'), w.name), wann);
    k.append(kopf);
    if (w.bild) taten.append(knopf('', w.art === 'klang' ? 'wunschKlangAuf' : 'wunschAnsehen', () => { location.href = w.art === 'klang' ? `klang.html#${encodeURIComponent(JSON.stringify({ ...JSON.parse(w.bild.slice(1)) as object, text: w.text, ...(darf ? { nr: w.nr, fassung: w.fassung } : {}) }))}` : `arena.html#${encodeURIComponent(w.bild.slice(1))}`; }));
    // Den eigenen Skin ändert man dort direkt, ein fremder dient als Vorlage für einen eigenen
    if (w.art === 'skin') taten.append(knopf('', 'wunschSkinAuf', () => { location.href = `diashow.html#skin=${encodeURIComponent(JSON.stringify({ von: w.name, text: w.text, ...(darf ? { nr: w.nr, fassung: w.fassung } : {}) }))}`; }));
    if (darf) {
      const feld = el('textarea'), sichern = knopf('', 'wunschSpeichern', () => void this.tu({ tat: 'aendere', nr: w.nr, fassung: w.fassung, text: feld.value }));
      feld.maxLength = 1500;
      feld.defaultValue = w.text;
      feld.dataset.nr = String(w.nr);
      const a = this.angefangen.get(w.nr);
      // Hat inzwischen jemand anders gespeichert, gilt dessen Text
      if (a?.alt === w.text) feld.value = a.neu; else this.angefangen.delete(w.nr);
      feld.addEventListener('input', () => {
        sichern.hidden = feld.value === w.text;
        if (sichern.hidden) this.angefangen.delete(w.nr); else this.angefangen.set(w.nr, { alt: w.text, neu: feld.value });
      });
      sichern.hidden = feld.value === w.text;
      k.append(feld);
      mitMikrofon(feld, () => this.inhalt.querySelector(`textarea[data-nr="${w.nr}"]`));
      taten.append(knopf('', 'wunschLoeschen', () => { if (confirm(einsetzen(text(WORTE[this.was].frageWeg), w.name))) void this.tu({ tat: 'weg', nr: w.nr, fassung: w.fassung }); }), sichern);
      if (chef) taten.append(knopf('ja', WORTE[this.was].gib, () => void this.tu({ tat: 'frei', nr: w.nr, fassung: w.fassung, text: feld.value })));
    } else {
      const p = el('p');
      p.textContent = (einstellungen.sprache === 'en' && w.en) || w.text;
      k.append(p, bilderreihe(w.text));
    }
    if (w.fertig) kopf.append(el('span', 'haken', 'wunschFertig'));
    if (w.frei && w.fertig !== undefined && (chef || w.mein)) taten.append(knopf(w.fertig ? '' : 'ja', w.fertig ? 'wunschDochOffen' : 'wunschHaken', () => void this.tu({ tat: w.fertig ? 'offen' : 'fertig', nr: w.nr })));
    if (taten.childElementCount) k.append(taten);
    for (const m of w.antworten ?? []) {
      const a = el('section', 'antwort'), oben = el('header'), p = el('p'), am = el('small');
      am.textContent = zeit(m.zeit);
      oben.append(el('b', '', 'wunschAntwort'), am);
      p.textContent = m[einstellungen.sprache];
      a.append(oben, p);
      k.append(a);
    }
    return k;
  }
}
