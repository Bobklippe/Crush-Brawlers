import { mitMikrofon } from '../diktat';
import { Ablehnung, konto } from '../netz/konto';
import type { Sammlung } from './sammlung';
import { ideen } from './vorschlaege';
import { anprobe, fertige, gebaut, zerlege } from './anprobe';
import { WIRKUNG, type Wirkungswahl } from './wirkung';
import { ABSCHNITTE, alsText, leererSkin, type Abschnitt, type Skin } from './abschnitte';

/** Ein Skin aus der Wunschliste. Mit `nr` darf man ihn selbst ändern, sonst dient er als Vorlage. */
export interface Vorlage { nr?: number; fassung?: number; von: string; skin: Skin }
const ABSAGE: Partial<Record<string, string>> = {
  abgemeldet: 'Dafür musst du in diesem Browser im Spiel angemeldet sein. Dein Entwurf bleibt hier gespeichert.', nurTeam: 'Die Wunschliste gibt es nur für den Clan HenSoKai.',
  zuoft: 'Das war gerade sehr viel. Bitte in ein paar Minuten noch einmal.', netz: 'Keine Verbindung. Dein Entwurf ist noch da.', veraltet: 'Dieser Skin wurde inzwischen geändert oder freigegeben. Öffne ihn noch einmal aus der Wunschliste.', nurChef: 'Fremde Skins ändert nur der Clan-Chef. Du kannst ihn als eigenen neuen Skin speichern.',
};
const HOECHSTENS = 1450;

/** Skin-Editor: erst das Thema, dann je Abschnitt ein Wunsch. Nur Ausgefülltes wird anders, alles andere bleibt wie im Spiel. */
export class SkinEditor {
  readonly el = document.createElement('div');
  private skin: Skin;
  /** Ist gerade ein Skin aus der Liste offen und verändert? Dann darf sich die Seite nicht neu laden. */
  geaendert = false;
  private readonly merk: string;
  private readonly figur: string;
  private readonly art: Sammlung['figur'];

  constructor(private readonly s: Sammlung, private readonly vorlage: Vorlage | null, private readonly h: { zeig(a: Abschnitt | null): void; groesse(): void; probier(): void }) {
    this.figur = s.name;
    this.art = s.figur;
    this.merk = `skin:${s.name}`;
    this.skin = vorlage ? structuredClone(vorlage.skin) : this.lies();
    if (vorlage && !vorlage.nr) this.skin.nach ||= vorlage.von;
    this.el.className = 'skin';
    this.male();
    this.el.addEventListener('input', (e) => this.nimm(e.target as HTMLInputElement));
    this.el.addEventListener('click', (e) => {
      const q = (e.target as HTMLElement).closest<HTMLElement>('[data-fx]');
      if (q) this.waehle(q.dataset.fx!, q.dataset.wert === 'A' ? '' : WIRKUNG[q.dataset.fx!]![q.dataset.wert!]!);
      const i = (e.target as HTMLElement).closest<HTMLElement>('[data-idee]');
      if (i) this.waehle(i.dataset.idee!, i.getAttribute('aria-pressed') === 'true' ? '' : ideen(this.art, i.dataset.idee as Abschnitt['id'])[Number(i.dataset.nr)]!);
      const d = (e.target as HTMLElement).closest<HTMLElement>('[data-fertig]');
      if (d) this.setzeEin(d.dataset.fertig as Abschnitt['id'], Number(d.dataset.nr));
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-skin]')?.dataset.skin;
      if (t === 'neu') void this.sende(false); else if (t === 'aendern') void this.sende(true); else if (t === 'leeren' && confirm('Diesen Entwurf wirklich leeren?')) { this.skin = leererSkin(); this.merke(); this.male(); this.h.zeig(null); this.h.probier(); }
    });
  }

  private lies(): Skin {
    try { const m = JSON.parse(localStorage.getItem(this.merk) ?? 'null') as Partial<Skin> | null; return { ...leererSkin(), ...m, teile: { ...m?.teile } }; } catch { return leererSkin(); }
  }
  private merke(): void {
    if (this.vorlage) { this.geaendert = true; return; }
    try { localStorage.setItem(this.merk, JSON.stringify(this.skin)); } catch { /* kein Speicher */ }
  }

  private male(): void {
    const v = this.vorlage;
    this.el.innerHTML = `<p class="skinhilfe"></p>
      <label>Name des Skins<input data-feld="name" maxlength="40" placeholder="Zum Beispiel: Eiskönigin" autocomplete="off" /></label>
      <label for="skinthema">Thema, die Idee in einem Satz</label><textarea id="skinthema" data-feld="thema" rows="2" maxlength="300" placeholder="Zum Beispiel: Herrscherin über einen gefrorenen See"></textarea>
      <div class="abschnitte">${ABSCHNITTE.map((a) => `<details data-id="${a.id}"><summary><b>${a.name}</b><span></span></summary>${a.id in WIRKUNG ? `<div class="wahl">${Object.entries(WIRKUNG[a.id]!).map(([b, n]) => `<button data-fx="${a.id}" data-wert="${b}" aria-pressed="${b === 'A'}">${n}</button>`).join('')}</div>` : `<div class="wahl">${ideen(this.art, a.id).map((n, i) => `<button data-idee="${a.id}" data-nr="${i}"${gebaut(this.art, a.id, i) ? '' : ' class="nuridee"'}>${n}</button>`).join('')}</div>${this.dazu(a.id)}<p class="nochnicht" hidden></p>`}<textarea data-feld="${a.id}" rows="2" maxlength="300" aria-label="${a.name}" placeholder="Zum Beispiel: ${a.beispiel}"></textarea></details>`).join('')}</div>
      <p class="skinmeldung" role="status"></p>
      <div class="knoepfe">${v?.nr ? '<button data-skin="aendern" class="haupt">Änderung speichern</button><button data-skin="neu">Als neuen Skin</button>' : `<button data-skin="neu" class="haupt">${v ? 'Als eigenen Skin' : 'In die Wunschliste legen'}</button>`}${v ? '' : '<button data-skin="leeren">Leeren</button>'}</div>`;
    this.el.querySelector('.skinhilfe')!.textContent = v ? (v.nr ? `Skin aus der Wunschliste, von ${v.von}.` : `Vorlage von ${v.von}. Baue sie um und speichere sie als eigenen Skin.`) : `Tippe einen Abschnitt an: Fünf Vorschläge stehen bereit, eigene Ideen schreibst du dazu. Fülle nur aus, was anders werden soll. Alles andere bleibt wie bei ${this.figur} im Spiel.`;
    for (const f of this.el.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-feld]')) {
      const id = f.dataset.feld!;
      f.value = id === 'name' || id === 'thema' ? this.skin[id] : this.skin.teile[id] ?? '';
      if (f instanceof HTMLTextAreaElement) mitMikrofon(f);
    }
    for (const d of this.el.querySelectorAll('details')) d.addEventListener('toggle', () => {
      // Immer nur ein Abschnitt offen, dazu fährt die Lupe an die passende Stelle
      if (d.open) for (const x of this.el.querySelectorAll('details')) if (x !== d) x.open = false;
      this.h.groesse();
      if (d.open) { this.h.zeig(ABSCHNITTE.find((a) => a.id === d.dataset.id)!); d.scrollIntoView({ block: 'nearest' }); } else if (!this.el.querySelector('details[open]')) this.h.zeig(null);
    });
    this.zaehle();
  }
  /** Die fertigen Teile aus der Dia-Show, dieselben wie beim Mischen. */
  private dazu(id: Abschnitt['id']): string {
    const f = fertige(this.s, id), mehrere = new Set(f.map((x) => x.teil.netz)).size > 1;
    return f.length ? `<p class="ausschau">Aus der Dia-Show</p><div class="wahl">${f.map((x, i) => `<button data-fertig="${id}" data-nr="${i}">${mehrere ? `${x.teil.name}: ` : ''}${x.name}</button>`).join('')}</div>` : '';
  }
  /** Die Figur in diesem Skin, soweit es die Teile schon gibt. */
  get wahl(): Record<string, string> { return anprobe(this.s, this.skin); }
  oeffne(id: string): void { const d = this.el.querySelector<HTMLDetailsElement>(`details[data-id=${id}]`); if (d) d.open = true; }

  /** Ein gewählter Vorschlag steht als Text im Feld. Eigenes bleibt stehen, nur die vorige Auswahl wird ersetzt. */
  private waehle(id: string, neu: string): void {
    const feld = this.feld(id);
    let rest: string;
    if (id in WIRKUNG) {
      const alt = ideen(this.art, id as Abschnitt['id']).find((n) => feld.value.startsWith(n));
      rest = (alt ? feld.value.slice(alt.length) : feld.value).replace(/^[,\s]+/, '');
    } else rest = zerlege(this.s, id as Abschnitt['id'], feld.value).rest;
    this.schreib(feld, [neu, rest]);
  }
  private feld(id: string): HTMLTextAreaElement { return this.el.querySelector<HTMLTextAreaElement>(`textarea[data-feld=${id}]`)!; }
  private schreib(feld: HTMLTextAreaElement, teile: string[]): void {
    feld.value = teile.filter(Boolean).join(', ');
    feld.dispatchEvent(new Event('input', { bubbles: true }));
  }
  /** Ein Teil aus der Dia-Show an- oder ausziehen. Je Netz nur eines, Haare und Bart dürfen zusammen sein. */
  private setzeEin(id: Abschnitt['id'], nr: number): void {
    const f = fertige(this.s, id)[nr]!, feld = this.feld(id), z = zerlege(this.s, id, feld.value), an = z.teile.some((x) => x.text === f.text);
    this.schreib(feld, [...z.teile.filter((x) => x.teil.netz !== f.teil.netz), ...(an ? [] : [f])].map((x) => x.text).concat(z.rest));
  }
  zeigWahl(w: Wirkungswahl): void { for (const k of this.el.querySelectorAll<HTMLElement>('[data-fx]')) k.setAttribute('aria-pressed', String(w[k.dataset.fx!] === k.dataset.wert)); }

  private nimm(f: HTMLInputElement): void {
    const id = f.dataset.feld;
    if (!id) return;
    if (id === 'name' || id === 'thema') this.skin[id] = f.value; else if (f.value.trim()) this.skin.teile[id] = f.value; else delete this.skin.teile[id];
    this.merke();
    this.zaehle();
    this.h.groesse();
    this.h.probier();
  }
  private melde(t: string): void { this.el.querySelector('.skinmeldung')!.textContent = t; this.h.groesse(); }
  private zaehle(): void {
    for (const d of this.el.querySelectorAll('details')) { const t = this.skin.teile[d.dataset.id!] ?? ''; d.classList.toggle('voll', !!t.trim()); d.querySelector('span')!.textContent = t.trim() || 'wie im Spiel'; }
    for (const a of ABSCHNITTE) {
      if (a.id in WIRKUNG) continue;
      const z = zerlege(this.s, a.id, this.skin.teile[a.id] ?? ''), f = fertige(this.s, a.id), d = this.el.querySelector(`details[data-id=${a.id}]`)!;
      d.querySelectorAll('[data-idee]').forEach((k, i) => k.setAttribute('aria-pressed', String(i === z.idee)));
      d.querySelectorAll('[data-fertig]').forEach((k, i) => k.setAttribute('aria-pressed', String(z.teile.some((x) => x.text === f[i]!.text))));
      const g = z.idee < 0 ? null : gebaut(this.art, a.id, z.idee), hinweis = d.querySelector<HTMLElement>('.nochnicht')!;
      hinweis.textContent = z.idee < 0 ? '' : !g ? 'Diesen Vorschlag gibt es noch nicht als Modell, deshalb siehst du ihn noch nicht an der Figur. Aufschreiben kannst du ihn schon.' : this.s.gewaehlt?.[g[0]] === g[1] ? `So trägt ${this.figur} es schon im Spiel.` : '';
      hinweis.hidden = !hinweis.textContent;
    }
    const lang = alsText(this.figur, this.skin).length, leer = !this.skin.thema.trim() && !Object.keys(this.skin.teile).length;
    for (const k of this.el.querySelectorAll<HTMLButtonElement>('[data-skin=neu], [data-skin=aendern]')) k.disabled = leer || lang > HOECHSTENS;
    this.el.querySelector('.skinmeldung')!.textContent = lang > HOECHSTENS ? `Zu lang, bitte ${lang - HOECHSTENS} Zeichen kürzen.` : '';
  }
  private async sende(aendern: boolean): Promise<void> {
    const v = this.vorlage, knoepfe = this.el.querySelectorAll<HTMLButtonElement>('[data-skin]');
    knoepfe.forEach((k) => { k.disabled = true; });
    let sagt: string;
    try {
      if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
      const text = alsText(this.figur, this.skin);
      if (aendern && v?.nr) { const s = await konto.wuensche({ tat: 'aendere', nr: v.nr, fassung: v.fassung!, text }); v.fassung = s.wuensche.find((w) => w.nr === v.nr)?.fassung ?? v.fassung!; sagt = 'Gespeichert. Alle im Clan sehen die neue Fassung.'; }
      else { await konto.schicke(text, 'skin'); sagt = 'Liegt in der Wunschliste unter „Skins“. Der Clan-Chef entscheidet, was an Claude geht.'; }
      this.geaendert = false;
    } catch (e) { sagt = ABSAGE[e instanceof Ablehnung ? e.grund : 'netz'] ?? 'Das hat nicht geklappt. Dein Entwurf ist noch da.'; }
    knoepfe.forEach((k) => { k.disabled = false; });
    this.melde(sagt);
    this.el.querySelector('.skinmeldung')!.scrollIntoView({ block: 'nearest' });
  }
}
