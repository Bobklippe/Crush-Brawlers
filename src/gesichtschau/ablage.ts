/**
 * Köpfe speichern und laden, für den ganzen Clan. Der Clan-Chef legt hier auch fest, welcher Kopf im Spiel gilt.
 * Was wer darf, entscheidet der Server (`server/koepfe.js`), hier fehlen nur die Knöpfe dazu.
 */
import '../eingang.css';
import { pruefeKopf, type Kopf } from '../bild/gesichtsform';
import { absage } from '../eingang';
import { Ablehnung, konto, type Kopfliste, type Kopftat, type Kopfwerk } from '../netz/konto';

/** Der geöffnete Kopf. `daten` ist sein gespeicherter Stand, daran sieht man, ob etwas geändert ist. */
export interface Offen { id: number; fassung: number; name: string; mein: boolean; von: string; daten: string }
const el = <K extends keyof HTMLElementTagNameMap>(art: K, klasse = '', text = ''): HTMLElementTagNameMap[K] => { const e = document.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; return e; };
const knopf = (text: string, tu: () => void, klasse = ''): HTMLButtonElement => { const k = el('button', klasse, text); k.type = 'button'; k.addEventListener('click', (e) => { e.stopPropagation(); tu(); }); return k; };
function fenster(titel: string, klasse: string): { d: HTMLDialogElement; melde: HTMLElement } {
  const d = el('dialog', `eingang ${klasse}`), k = el('header'), melde = el('p', 'leise');
  d.setAttribute('aria-label', titel); melde.setAttribute('role', 'status');
  k.append(el('h2', '', titel), knopf('Schließen', () => d.close())); d.append(k);
  for (const a of ['keydown', 'keyup', 'click']) d.addEventListener(a, (e) => e.stopPropagation());
  d.addEventListener('close', () => d.remove());
  return { d, melde };
}
const ohne = (w: { daten: string }): Kopf => { try { return pruefeKopf(JSON.parse(w.daten)); } catch { return pruefeKopf(null); } };

export class Ablage {
  stand: Kopfliste | null = null;
  offen: Offen | null = null;
  private readonly bilder = new Map<string, string>();
  private malt = 0;
  constructor(private readonly figur: string, private readonly name: string, private readonly h: { kopf(): Kopf; oeffne(k: Kopf): void; foto(k: Kopf): string; neues(): void }) {
    try { const o = JSON.parse(localStorage.getItem(this.merk) ?? 'null') as Offen | null; if (o && Number.isInteger(o.id) && typeof o.daten === 'string') this.offen = o; } catch { /* keiner */ }
  }
  private get merk(): string { return `gesichtkopf:${this.figur}`; }
  get geaendert(): boolean { return !this.offen || JSON.stringify(ohne(this.offen)) !== JSON.stringify(pruefeKopf(this.h.kopf())); }
  setze(o: Offen | null): void { this.offen = o; try { if (o) localStorage.setItem(this.merk, JSON.stringify(o)); else localStorage.removeItem(this.merk); } catch { /* egal */ } this.h.neues(); }

  private async frage(t?: Kopftat): Promise<Kopfliste> {
    if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
    this.stand = await konto.koepfe(t);
    const o = this.offen, w = o && this.stand.koepfe.find((k) => k.id === o.id);
    // Gelöscht: Was auf dem Schirm steht, bleibt, es gehört nur zu keinem gespeicherten Kopf mehr
    if (o && !w) this.setze(null);
    this.h.neues();
    return this.stand;
  }

  // ---------- Speichern ----------
  speichern(): void {
    const { d, melde } = fenster('Kopf speichern', 'sichern'), o = this.offen, feld = el('input'), taten = el('div', 'taten'), zeile = el('label', 'namenfeld', 'Name');
    feld.maxLength = 40; feld.value = o ? (o.mein || this.stand?.chef ? o.name : `${o.name} (Kopie)`.slice(0, 40)) : ''; feld.placeholder = `Zum Beispiel: ${this.name} ernst`;
    zeile.append(feld);
    const lege = async (alt: Offen | null) => {
      const name = feld.value.trim(), daten = JSON.stringify(pruefeKopf(this.h.kopf()));
      if (!name) { melde.textContent = 'Gib dem Kopf zuerst einen Namen.'; feld.focus(); return; }
      for (const k of taten.querySelectorAll('button')) k.disabled = true;
      melde.textContent = 'Wird gespeichert …';
      try {
        const r = await this.frage({ tat: 'lege', figur: this.figur, name, daten, ...(alt ? { id: alt.id, fassung: alt.fassung } : {}) }), w = r.koepfe.find((k) => k.id === r.id)!;
        this.setze({ id: w.id, fassung: w.fassung, name: w.name, mein: w.mein, von: w.von, daten });
        d.close();
      } catch (f) { melde.textContent = absage(f); if (f instanceof Ablehnung && f.grund === 'veraltet') void this.frage().catch(() => undefined); }
      for (const k of taten.querySelectorAll('button')) k.disabled = false;
    };
    const darf = o && (o.mein || this.stand?.chef), neu = knopf(darf ? 'Als neuen Kopf' : 'Speichern', () => void lege(null), darf ? '' : 'haupt');
    if (darf) taten.append(knopf(o.mein ? `Als Fassung ${o.fassung + 1}` : `Kopf von ${o.von} ändern`, () => void lege(o), 'haupt'));
    taten.append(neu);
    feld.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); taten.querySelector<HTMLButtonElement>('.haupt')!.click(); } });
    const inhalt = el('div', 'liste');
    inhalt.append(zeile, el('p', 'leise', o && !darf ? `Dieser Kopf ist von ${o.von}. Du speicherst deine eigene Kopie, das Original bleibt.` : 'Alle im Clan können den Kopf laden. Ältere Fassungen bleiben erhalten.'), melde, taten);
    d.append(inhalt); document.body.append(d); d.showModal(); feld.select();
  }

  // ---------- Laden ----------
  zeige(): void {
    const { d, melde } = fenster(`Köpfe von ${this.name}`, 'koepfe'), liste = el('div', 'liste');
    d.append(el('div', 'filter'), melde, liste); document.body.append(d); d.showModal();
    d.addEventListener('close', () => { this.malt++; });
    const tu = async (t?: Kopftat) => {
      try { await this.frage(t); melde.textContent = t?.tat === 'spiel' ? 'Gilt ab jetzt im Spiel. Jeder bekommt den Kopf beim nächsten Start.' : t?.tat === 'alt' ? 'Im Spiel gilt wieder der alte Kopf, bei jedem ab dem nächsten Start.' : ''; } catch (f) {
        if (f instanceof Ablehnung && f.grund === 'veraltet') await this.frage().catch(() => undefined);
        melde.textContent = absage(f);
      }
      if (d.open) male();
    };
    const male = () => {
      const s = this.stand, nr = ++this.malt;
      if (!s) { liste.replaceChildren(); return; }
      const hier = s.koepfe.filter((k) => k.figur === this.figur), fotos: [HTMLElement, Kopfwerk | null][] = [];
      const platz = (w: Kopfwerk | null) => { const i = el('i', 'kopffoto'); fotos.push([i, w]); return i; };
      const alt = el('article', 'kopfkarte'), mitte = el('div'), imSpiel = hier.some((w) => w.spiel);
      mitte.append(el('b', '', 'Der alte Kopf'), ...(imSpiel ? [] : [el('span', 'schild fertig', 'Im Spiel')]), el('small', 'leise', 'So kam der Crush ins Spiel'));
      const altTaten = el('div', 'taten'); altTaten.append(knopf('Öffnen', () => { this.setze(null); this.h.oeffne(pruefeKopf(null)); d.close(); }));
      if (s.chef && imSpiel) altTaten.append(knopf('Wieder im Spiel verwenden', () => { if (confirm(`Im Spiel bekommt ${this.name} wieder den alten Kopf. Die gespeicherten Köpfe bleiben hier.`)) void tu({ tat: 'alt', figur: this.figur }); }));
      mitte.append(altTaten); alt.append(platz(null), mitte);
      liste.replaceChildren(...hier.map((w) => this.karte(w, platz(w), s.chef, d, tu)), ...(hier.length ? [] : [el('p', 'leise', 'Hier liegt noch kein Kopf. Forme einen und tippe auf „Speichern“.')]), alt);
      // Ein Bild nach dem anderen, damit nichts stockt
      const naechstes = () => {
        const x = fotos.shift();
        if (!x || nr !== this.malt) return;
        const [i, w] = x, s2 = w ? `${w.id} ${w.fassung}` : 'alt';
        let b = this.bilder.get(s2);
        if (!b) this.bilder.set(s2, b = this.h.foto(w ? ohne(w) : pruefeKopf(null)));
        i.style.backgroundImage = `url(${b})`;
        setTimeout(naechstes, 20);
      };
      setTimeout(naechstes, 60);
    };
    melde.textContent = 'Einen Moment …';
    male(); void tu();
  }
  private karte(w: Kopfwerk, foto: HTMLElement, chef: boolean, d: HTMLDialogElement, tu: (t: Kopftat) => Promise<void>): HTMLElement {
    const k = el('article', 'kopfkarte'), mitte = el('div'), taten = el('div', 'taten');
    mitte.append(el('b', '', w.name), ...(w.spiel ? [el('span', 'schild fertig', w.spiel === w.fassung ? 'Im Spiel' : `Im Spiel: Fassung ${w.spiel}`)] : []),
      el('small', 'leise', `von ${w.mein ? 'dir' : w.von}, Fassung ${w.fassung}, ${new Date(w.zeit).toLocaleString('de', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}`));
    const nimm = (daten: string) => { this.setze({ id: w.id, fassung: w.fassung, name: w.name, mein: w.mein, von: w.von, daten }); this.h.oeffne(ohne({ daten })); d.close(); };
    taten.append(knopf('Öffnen', () => nimm(w.daten), 'haupt'));
    if (w.fassung > 1) {
      const f = el('select'); f.setAttribute('aria-label', 'Ältere Fassung öffnen'); f.append(new Option('Fassungen', ''));
      for (let i = w.fassung - 1; i >= 1; i--) if (i === 1 || i > w.fassung - 10 || i === w.spiel) f.append(new Option(i === 1 ? '1 (die erste)' : String(i), String(i)));
      f.addEventListener('change', () => { const nr = Number(f.value); if (nr) konto.holeKopf(w.id, nr).then((r) => nimm(r.daten), (x: unknown) => { d.querySelector('[role=status]')!.textContent = absage(x); f.value = ''; }); });
      taten.append(f);
    }
    if (chef && w.spiel !== w.fassung) taten.append(knopf('Im Spiel verwenden', () => { if (confirm(`„${w.name}“ im Spiel verwenden? Alle Spieler sehen ${this.name} dann mit diesem Kopf.`)) void tu({ tat: 'spiel', id: w.id, fassung: w.fassung }); }, 'ja'));
    if ((chef || w.mein) && !w.spiel) taten.append(knopf('Löschen', () => { if (confirm(`„${w.name}“ löschen?`)) void tu({ tat: 'weg', id: w.id }); }));
    mitte.append(taten); k.append(foto, mitte);
    return k;
  }
  /** Leise nachsehen, damit der Editor weiß, ob hier der Chef sitzt. */
  async schau(): Promise<void> { if (konto.angemeldet) await this.frage().catch(() => undefined); }
}
