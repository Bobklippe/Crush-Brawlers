/**
 * Fenster für alles, was das Team in einem Editor gebaut hat, mit gemeinsamem Ablauf: Entwurf, wartet auf den Chef, zurück, bei Claude, fertig.
 * Zuerst im Musik-Editor. Was wer darf, entscheidet der Server (`server/eingang.js`), hier fehlen nur die Knöpfe dazu.
 */
import './eingang.css';
import { bilderreihe } from './bilder';
import { Ablehnung, konto, type Grund, type Werk, type Werkliste, type Werkstand, type Werktat } from './netz/konto';

export const STAND: Record<Werkstand, string> = { entwurf: 'Entwurf', chef: 'Wartet auf Chef', zurueck: 'Zurück an Ersteller', claude: 'Bei Claude', fertig: 'Fertig' };
export const ABSAGE: Partial<Record<Grund, string>> = {
  abgemeldet: 'Dafür musst du in diesem Browser im Spiel angemeldet sein. Dein Stand bleibt auf diesem Gerät.', nurTeam: 'Das geht nur im Clan HenSoKai.', nurChef: 'Das darf nur der Clan-Chef.',
  veraltet: 'Das hat inzwischen jemand geändert. Die Liste ist jetzt frisch, schau bitte noch einmal.', zuoft: 'Das war gerade sehr viel. Bitte in ein paar Minuten noch einmal.', eingabe: 'Da fehlt noch etwas.', unbekannt: 'Das gibt es nicht mehr.', netz: 'Keine Verbindung. Dein Stand ist noch da, versuch es gleich noch einmal.',
};
export const absage = (f: unknown): string => ABSAGE[f instanceof Ablehnung ? f.grund : 'netz'] ?? 'Das hat nicht geklappt. Versuch es bitte noch einmal.';
const el = <K extends keyof HTMLElementTagNameMap>(art: K, klasse = '', text = ''): HTMLElementTagNameMap[K] => { const e = document.createElement(art); if (klasse) e.className = klasse; if (text) e.textContent = text; return e; };
const knopf = (text: string, tu: () => void, klasse = ''): HTMLButtonElement => { const k = el('button', klasse, text); k.type = 'button'; k.addEventListener('click', (e) => { e.stopPropagation(); tu(); }); return k; };

export class Eingang {
  readonly fenster = el('dialog', 'eingang');
  private readonly inhalt = el('div', 'liste'); private readonly melde = el('p', 'leise'); private readonly filter = el('div', 'filter'); private readonly fuss = el('div', 'fuss');
  stand: Werkliste | null = null;
  private nur: 'mich' | 'alle' = 'alle'; private person = ''; private ort = '';
  private readonly gewaehlt = new Set<number>();
  /** Wird gerade ein Grund zum Zurückgeben geschrieben, bleibt die Liste stehen. */
  private grundFuer = 0;
  private uhr = 0;
  /** Der erste Blick in die Liste: Der Chef sieht zuerst, was auf ihn wartet. */
  private erster = true;

  /** `orte`: Namen der Arenen oder Crushes. `oeffne` lädt einen Eintrag in den Editor. */
  constructor(titel: string, private readonly orte: Record<string, string>, private readonly oeffne: (w: Werk, daten: string, fassung: number, alt: boolean) => void, private readonly neues: (l: Werkliste) => void = () => undefined) {
    const kopf = el('header');
    kopf.append(el('h2', '', titel), knopf('Schließen', () => this.fenster.close()));
    this.melde.setAttribute('role', 'status');
    this.fenster.append(kopf, this.filter, this.melde, this.inhalt, this.fuss);
    this.fenster.addEventListener('close', () => clearInterval(this.uhr));
    for (const a of ['keydown', 'keyup']) this.fenster.addEventListener(a, (e) => e.stopPropagation());
  }
  zeige(): void {
    document.body.append(this.fenster);
    this.fenster.showModal();
    this.male();
    void this.tu();
    clearInterval(this.uhr);
    this.uhr = window.setInterval(() => { if (!document.hidden && !this.grundFuer) void this.tu(undefined, true); }, 8000);
  }
  /** Ohne `t` nur nachsehen. Gibt zurück, ob es geklappt hat. */
  async tu(t?: Werktat, leise = false): Promise<boolean> {
    try {
      const neu = await konto.werke(t);
      // Hat der Chef inzwischen angefangen, einen Grund zu schreiben, bleibt sein Feld stehen
      if (!t && this.grundFuer) return true;
      this.stand = neu;
      if (this.erster) { this.erster = false; if (this.stand.chef && this.stand.werke.some((w) => w.stand === 'chef')) this.nur = 'mich'; }
      for (const id of this.gewaehlt) if (!this.stand.werke.some((w) => w.id === id && w.stand === 'chef')) this.gewaehlt.delete(id);
      if (!leise) this.melde.textContent = '';
      this.neues(this.stand); this.male();
      return true;
    } catch (f) {
      if (leise) return false;
      if (f instanceof Ablehnung && f.grund === 'veraltet') await this.tu(undefined, true);
      this.melde.textContent = absage(f);
      if (!this.stand) this.inhalt.replaceChildren();
      return false;
    }
  }
  wartend(): number { const s = this.stand; return s ? s.werke.filter((w) => this.fuerMich(w)).length : 0; }
  private fuerMich(w: Werk): boolean { return this.stand!.chef ? w.stand === 'chef' || (w.mein && w.stand === 'zurueck') : w.mein && w.stand === 'zurueck'; }

  private male(): void {
    const s = this.stand;
    if (!s) { this.inhalt.replaceChildren(el('p', 'leise', 'Einen Moment …')); this.filter.replaceChildren(); this.fuss.replaceChildren(); return; }
    const wahl = (jetzt: string, alles: string, werte: [string, string][], setze: (w: string) => void) => { const f = el('select'); f.append(new Option(alles, ''), ...werte.map(([w, n]) => new Option(n, w))); f.value = jetzt; f.setAttribute('aria-label', alles); f.addEventListener('change', () => { setze(f.value); this.male(); }); return f; };
    const mich = knopf(`Wartet auf mich (${this.wartend()})`, () => { this.nur = 'mich'; this.male(); }), alle = knopf('Alles', () => { this.nur = 'alle'; this.male(); });
    mich.setAttribute('aria-pressed', String(this.nur === 'mich')); alle.setAttribute('aria-pressed', String(this.nur === 'alle'));
    const leute = [...new Set(s.werke.map((w) => w.von))].sort(), orte = [...new Set(s.werke.map((w) => w.ort))];
    this.filter.replaceChildren(mich, alle, ...(leute.length > 1 ? [wahl(this.person, 'Alle im Team', leute.map((n) => [n, n]), (w) => { this.person = w; })] : []), ...(orte.length > 1 ? [wahl(this.ort, 'Alle Orte', orte.map((o) => [o, this.orte[o] ?? o]), (w) => { this.ort = w; })] : []));
    const passt = (w: Werk) => (this.nur === 'alle' || this.fuerMich(w) || (s.chef && w.doch)) && (!this.person || w.von === this.person) && (!this.ort || w.ort === this.ort);
    const teile: HTMLElement[] = [], da = new Set(s.werke.map((w) => w.id));
    for (const o of orte) {
      const hier = s.werke.filter((w) => w.ort === o), karten: HTMLElement[] = [];
      for (const w of hier.filter((x) => x.art === 'lied')) {
        const kinder = hier.filter((x) => x.eltern === w.id && passt(x));
        if (!passt(w) && !kinder.length) continue;
        const k = this.karte(w);
        if (!passt(w)) k.classList.add('blass');
        for (const x of kinder) k.append(this.karte(x));
        karten.push(k);
      }
      const einzeln = hier.filter((x) => x.art === 'stelle' && (!x.eltern || !da.has(x.eltern)) && passt(x));
      if (einzeln.length) karten.push(el('h4', '', 'Einzelne Wünsche'), ...einzeln.map((x) => this.karte(x)));
      if (karten.length) teile.push(el('h3', '', this.orte[o] ?? o), ...karten);
    }
    this.inhalt.replaceChildren(...(teile.length ? teile : [el('p', 'leise', this.nur === 'mich' ? 'Auf dich wartet gerade nichts.' : 'Hier liegt noch nichts. Speichere ein Lied oder schick einen Wunsch.')]));
    // Der Chef hakt alles an oder ab, was er gerade sieht
    const wartet = s.werke.filter((w) => w.stand === 'chef' && passt(w));
    if (s.chef && wartet.length) {
      const feld = el('label', 'alle'), h = el('input'), da = wartet.filter((w) => this.gewaehlt.has(w.id)).length;
      h.type = 'checkbox'; h.checked = da === wartet.length; h.indeterminate = da > 0 && da < wartet.length;
      h.addEventListener('change', () => { for (const w of wartet) if (h.checked) this.gewaehlt.add(w.id); else this.gewaehlt.delete(w.id); this.male(); });
      feld.append(h, 'Alle'); this.inhalt.prepend(feld);
    }
    const n = this.gewaehlt.size;
    this.fuss.replaceChildren(...(s.chef && n ? [knopf(`${n} ${n === 1 ? 'Eintrag' : 'Einträge'} an Claude schicken`, () => void this.tu({ tat: 'claude', ids: [...this.gewaehlt] }), 'haupt')] : []));
  }

  private karte(w: Werk): HTMLElement {
    const k = el('article', w.art), kopf = el('div', 'kopfzeile'), titel = el('b', '', w.name), schild = el('span', `schild ${w.stand}`, STAND[w.stand]), chef = this.stand!.chef, darf = chef || w.mein, taten = el('div', 'taten');
    if (chef && w.stand === 'chef') { const h = el('input'); h.type = 'checkbox'; h.checked = this.gewaehlt.has(w.id); h.setAttribute('aria-label', `${w.name} auswählen`); h.addEventListener('change', () => { if (h.checked) this.gewaehlt.add(w.id); else this.gewaehlt.delete(w.id); this.male(); }); kopf.append(h); }
    kopf.append(titel, schild);
    k.append(kopf, el('small', 'leise', `von ${w.mein ? 'dir' : w.von}, Fassung ${w.fassung}, ${new Date(w.zeit).toLocaleString('de', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}`));
    if (w.text) k.append(el('p', '', w.text), bilderreihe(w.text));
    if (w.grund) k.append(el('p', 'grund', w.stand === 'fertig' ? `Claude: ${w.grund}` : `Vom Chef: ${w.grund}`));
    taten.append(knopf(chef && !w.mein && w.stand === 'chef' ? 'Anhören und ändern' : 'Öffnen', () => void this.lade(w), 'haupt'));
    if (w.fassung > 1) { const f = el('select'); f.setAttribute('aria-label', 'Ältere Fassung öffnen'); f.append(new Option('Fassungen', '')); for (let i = w.fassung; i >= 1; i--) f.append(new Option(i === w.fassung ? `${i} (neueste)` : i === 1 ? '1 (die erste)' : String(i), String(i))); f.addEventListener('change', () => { if (f.value) void this.lade(w, Number(f.value)); }); taten.append(f); }
    if (w.mein && (w.stand === 'entwurf' || w.stand === 'zurueck')) taten.append(knopf(chef ? 'In den Eingang legen' : 'An den Chef schicken', () => void this.tu({ tat: 'vorlegen', id: w.id })));
    if (chef && w.stand === 'chef') {
      taten.append(knopf('An Claude', () => void this.tu({ tat: 'claude', ids: [w.id] }), 'ja'));
      if (!w.mein) taten.append(knopf('Zurückgeben', () => { this.grundFuer = w.id; this.male(); this.inhalt.querySelector<HTMLTextAreaElement>('.grundfeld')?.focus(); }));
    }
    if (chef && w.doch) taten.append(knopf('Doch nicht, zurückholen', () => void this.tu({ tat: 'doch', ids: [w.id] })));
    if (darf && w.stand === 'claude' && !w.doch) taten.append(knopf('Ist fertig', () => void this.tu({ tat: 'fertig', id: w.id })));
    if (darf && w.stand !== 'claude') taten.append(knopf('Löschen', () => { if (confirm(`„${w.name}“ löschen?`)) void this.tu({ tat: 'weg', id: w.id }); }));
    k.append(taten);
    if (this.grundFuer === w.id) {
      const f = el('textarea', 'grundfeld'), r = el('div', 'taten'), ok = knopf('Zurückgeben', () => { const g = f.value.trim(); if (!g) { f.focus(); return; } this.grundFuer = 0; void this.tu({ tat: 'zurueck', id: w.id, grund: g }); }, 'haupt');
      f.rows = 2; f.maxLength = 400; f.placeholder = 'Was soll anders werden? Ein Satz genügt.';
      r.append(ok, knopf('Abbrechen', () => { this.grundFuer = 0; this.male(); }));
      k.append(f, r);
    }
    return k;
  }
  private async lade(w: Werk, fassung?: number): Promise<void> {
    try { const d = await konto.holeWerk(w.id, fassung); this.fenster.close(); this.oeffne({ ...w, text: d.text }, d.daten, d.fassung, d.fassung !== w.fassung); } catch (f) { this.melde.textContent = absage(f); }
  }
}
