import { mitMikrofon } from '../diktat';
import { Ablehnung, konto } from '../netz/konto';
import type { Sammlung } from './sammlung';
import { ideen } from './vorschlaege';
import { einstellungen } from '../einstellungen';
import { loescheSkin, skinsVon, speichereSkin, trage, type EigenerSkin } from '../skins';
import { grundbild, grundskinsVon } from '../grundskins';
import { alsCode, alsTeile, anprobe, ausCode, fertige, gebaut, zerlege } from './anprobe';
import { ohneWirkung, WIRKUNG, type Wirkungswahl } from './wirkung';
import { ABSCHNITTE, alsText, leererSkin, type Abschnitt, type Skin } from './abschnitte';

/** Ein Skin aus der Wunschliste. Mit `nr` darf man ihn selbst ändern, sonst dient er als Vorlage. */
export interface Vorlage { nr?: number; fassung?: number; von: string; skin: Skin }
const ABSAGE: Partial<Record<string, string>> = {
  abgemeldet: 'Dafür musst du in diesem Browser im Spiel angemeldet sein. Dein Entwurf bleibt hier gespeichert.', nurTeam: 'Die Wunschliste gibt es nur für den Clan HenSoKai.',
  zuoft: 'Das war gerade sehr viel. Bitte in ein paar Minuten noch einmal.', netz: 'Keine Verbindung. Dein Entwurf ist noch da.', veraltet: 'Dieser Skin wurde inzwischen geändert oder freigegeben. Öffne ihn noch einmal aus der Wunschliste.', nurChef: 'Fremde Skins ändert nur der Clan-Chef. Du kannst ihn als eigenen neuen Skin vorschlagen.',
};
const HOECHSTENS = 1450;

/**
 * Eine Leiste für beides: aus vorhandenen Teilen eigene Skins bauen und speichern, so viele man will, und dem Clan neue Teile vorschlagen.
 * Nur Ausgefülltes wird anders, alles andere bleibt wie im Spiel.
 */
export class SkinEditor {
  readonly el = document.createElement('div');
  private skin: Skin;
  /** Ist gerade ein Skin aus der Liste offen und verändert? Dann darf sich die Seite nicht neu laden. */
  geaendert = false;
  private readonly merk: string;
  /** Alle gespeicherten Skins dieser Figur und welcher davon gerade offen ist. */
  private liste: EigenerSkin[] = [];
  private offen = '';
  private readonly figur: string;
  private readonly art: Sammlung['figur'];

  constructor(private readonly s: Sammlung, private readonly vorlage: Vorlage | null, private readonly h: { zeig(a: Abschnitt | null): void; groesse(): void; probier(): void; foto(w: Record<string, string>): string }) {
    this.figur = s.name;
    this.art = s.figur;
    this.merk = `skin:${s.name}`;
    this.skin = vorlage ? structuredClone(vorlage.skin) : this.lies();
    if (vorlage && !vorlage.nr) this.skin.nach ||= vorlage.von;
    this.el.className = 'skin';
    this.male();
    void this.holeListe();
    this.el.addEventListener('input', (e) => this.nimm(e.target as HTMLInputElement));
    this.el.addEventListener('click', (e) => {
      const q = (e.target as HTMLElement).closest<HTMLElement>('[data-fx]');
      if (q) this.waehle(q.dataset.fx!, q.dataset.wert === 'A' ? '' : WIRKUNG[q.dataset.fx!]![q.dataset.wert!]!);
      const i = (e.target as HTMLElement).closest<HTMLElement>('[data-idee]');
      if (i) this.waehle(i.dataset.idee!, i.getAttribute('aria-pressed') === 'true' ? '' : ideen(this.art, i.dataset.idee as Abschnitt['id'])[Number(i.dataset.nr)]!);
      const d = (e.target as HTMLElement).closest<HTMLElement>('[data-fertig]');
      if (d) this.setzeEin(d.dataset.fertig as Abschnitt['id'], Number(d.dataset.nr));
      const o = (e.target as HTMLElement).closest<HTMLElement>('[data-oeffne]');
      if (o && this.darfWeg()) this.lade(this.liste.find((x) => x.id === o.dataset.oeffne) ?? null);
      const v = (e.target as HTMLElement).closest<HTMLElement>('[data-vorlage]'), gs = v && grundskinsVon(this.art).find((x) => x.id === v.dataset.vorlage);
      if (gs && this.darfWeg()) { this.offen = ''; this.setze({ ...leererSkin(), name: gs.de, teile: alsTeile(this.s, ausCode(this.s, gs.code)) }); this.melde('Das ist jetzt deine Kopie. Bau sie um und speichere sie.'); }
      const g = (e.target as HTMLElement).closest<HTMLElement>('[data-grund]');
      if (g) this.schreib(this.feld(g.dataset.grund!), [zerlege(this.s, g.dataset.grund as Abschnitt['id'], this.feld(g.dataset.grund!).value).rest]);
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-skin]')?.dataset.skin;
      const tun: Record<string, () => unknown> = { neu: () => this.sende('neu'), figur: () => this.sende('figur'), aendern: () => this.sende('aendern'), speichern: () => this.speichere(this.offen), kopie: () => this.speichere(''), tragen: () => this.zieheAn(), loeschen: () => this.loesche() };
      if (t) tun[t]?.();
    });
  }

  private lies(): Skin {
    try { const m = JSON.parse(localStorage.getItem(this.merk) ?? 'null') as (Partial<Skin> & { offen?: string }) | null; this.offen = m?.offen ?? ''; return { ...leererSkin(), ...m, teile: { ...m?.teile } }; } catch { return leererSkin(); }
  }
  private merke(): void {
    if (this.vorlage) { this.geaendert = true; return; }
    try { localStorage.setItem(this.merk, JSON.stringify({ ...this.skin, offen: this.offen })); } catch { /* kein Speicher */ }
  }

  private male(): void {
    const v = this.vorlage;
    this.el.innerHTML = `<div class="meine" role="group" aria-label="Meine Skins"></div>
      <div class="kopf"><input data-feld="name" maxlength="40" placeholder="Name des Skins" aria-label="Name des Skins" autocomplete="off" />
        <div class="knoepfe"><button data-skin="speichern" class="haupt">Speichern</button><button data-skin="tragen">Im Spiel tragen</button><button data-skin="kopie">Kopie</button><button data-skin="loeschen">Löschen</button></div>
        <p class="skinmeldung" role="status"></p></div>
      <div class="abschnitte">${ABSCHNITTE.map((a) => `<details data-id="${a.id}"><summary><b>${a.name}</b><span></span></summary>${a.id in WIRKUNG ? `<div class="wahl">${Object.entries(WIRKUNG[a.id]!).map(([b, n]) => `<button data-fx="${a.id}" data-wert="${b}" aria-pressed="${b === 'A'}">${n}</button>`).join('')}</div>` : `<div class="wahl"><button data-grund="${a.id}">Wie im Spiel</button>${ideen(this.art, a.id).map((n, i) => `<button data-idee="${a.id}" data-nr="${i}"${gebaut(this.art, a.id, i) ? '' : ' class="nuridee"'}>${n}</button>`).join('')}</div>${this.dazu(a.id)}<p class="nochnicht" hidden></p>`}<textarea data-feld="${a.id}" rows="2" maxlength="300" aria-label="Eigene Idee: ${a.name}" placeholder="Eigene Idee, zum Beispiel: ${a.beispiel}"></textarea></details>`).join('')}</div>
      <div class="vorschlag"><h2>Dem Clan vorschlagen</h2><p class="skinhilfe"></p>
        <textarea data-feld="thema" rows="2" maxlength="300" aria-label="Thema" placeholder="Die Idee in einem Satz, zum Beispiel: Herrscherin über einen gefrorenen See"></textarea>
        <div class="knoepfe">${v?.nr ? '<button data-skin="aendern" class="haupt">Änderung speichern</button>' : ''}<button data-skin="neu">Als neuen Skin</button><button data-skin="figur">${this.figur} selbst ändern</button></div>
        <p class="gesendet" role="status"></p></div>`;
    this.el.querySelector('.skinhilfe')!.textContent = v ? (v.nr ? `Skin aus der Wunschliste, von ${v.von}.` : `Vorlage von ${v.von}. Baue sie um und schlage sie als eigenen Skin vor.`) : 'Fehlt dir ein Teil? Schreib deine Idee oben in den passenden Abschnitt. Hier legst du alles zusammen in die Wunschliste.';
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
  /** Was gerade an Licht und Effekten gewählt ist. */
  get wirkung(): Wirkungswahl {
    const w = ohneWirkung();
    for (const k in WIRKUNG) for (const [b, n] of Object.entries(WIRKUNG[k]!)) if (b !== 'A' && this.skin.teile[k]?.startsWith(n)) w[k] = b;
    return w;
  }
  private async holeListe(): Promise<void> { this.liste = await skinsVon(this.art); if (!this.liste.some((x) => x.id === this.offen)) this.offen = ''; this.maleListe(); }
  private maleListe(): void {
    const an = einstellungen.skin[this.art]?.id, l = this.el.querySelector('.meine')!;
    const eigene = [null, ...this.liste].map((x) => {
      const k = document.createElement('button'), n = document.createElement('span');
      k.dataset.oeffne = x?.id ?? '';
      k.setAttribute('aria-pressed', String(this.offen === (x?.id ?? '')));
      if (x?.bild) { const i = new Image(); i.src = x.bild; i.alt = ''; k.append(i); } else { const i = document.createElement('i'); i.textContent = x ? '?' : '+'; k.append(i); }
      n.textContent = x ? x.name : 'Neuer Skin';
      k.append(n);
      if (x && x.id === an) { const t = document.createElement('small'); t.textContent = 'im Spiel'; k.append(t); }
      return k;
    });
    const grund = grundskinsVon(this.art).map((g) => {
      const k = document.createElement('button'), i = new Image(), n = document.createElement('span'), t = document.createElement('small');
      k.dataset.vorlage = g.id; k.title = `${g.de} als Vorlage nehmen`;
      i.src = grundbild(g); i.alt = ''; n.textContent = g.de; t.textContent = 'Vorlage';
      k.append(i, n, t);
      return k;
    });
    l.replaceChildren(...eigene, ...grund);
    const da = !!this.offen;
    for (const t of ['kopie', 'loeschen']) this.el.querySelector<HTMLElement>(`[data-skin=${t}]`)!.hidden = !da;
    this.el.querySelector('[data-skin=tragen]')!.textContent = da && an === this.offen ? 'Ausziehen' : 'Im Spiel tragen';
    this.h.groesse();
  }
  /** Weicht der Entwurf vom gespeicherten Stand ab? */
  private get anders(): boolean {
    const g = this.liste.find((x) => x.id === this.offen), da = Object.entries(this.skin.teile).filter(([, t]) => t.trim());
    if (!g) return da.length > 0;
    return g.name !== (this.skin.name.trim() || g.name) || g.thema !== this.skin.thema || da.length !== Object.keys(g.teile).length || da.some(([k, x]) => g.teile[k] !== x);
  }
  private darfWeg(): boolean { return !this.anders || confirm('Dein Entwurf ist noch nicht gespeichert. Trotzdem verlassen?'); }
  private lade(x: EigenerSkin | null): void {
    this.offen = x?.id ?? '';
    this.setze(x ? { name: x.name, thema: x.thema, nach: x.nach, teile: { ...x.teile } } : leererSkin());
  }
  private setze(skin: Skin): void {
    this.skin = skin;
    this.merke(); this.male(); this.maleListe(); this.h.zeig(null); this.h.probier();
  }
  /** Eine fertige Mischung übernehmen, etwa einen Kopf aus der Dia-Show. Was sie nicht betrifft, bleibt. */
  nimmMischung(w: Record<string, string>): void {
    const neu = alsTeile(this.s, { ...this.wahl, ...w }), teile = { ...this.skin.teile };
    for (const { id } of ABSCHNITTE) if (!(id in WIRKUNG)) { const x = [neu[id], zerlege(this.s, id, teile[id] ?? '').rest].filter(Boolean).join(', '); if (x) teile[id] = x; else delete teile[id]; }
    this.setze({ ...this.skin, teile });
  }
  private async speichere(id: string): Promise<boolean> {
    const schon = this.liste.map((x) => x.name), feld = this.el.querySelector<HTMLInputElement>('[data-feld=name]')!;
    let name = this.skin.name.trim() || `Skin ${this.liste.length + 1}`;
    if (!id && schon.includes(name)) { const stamm = name.replace(/ \d+$/, ''); let n = 2; while (schon.includes(`${stamm} ${n}`)) n++; name = `${stamm} ${n}`; }
    this.skin.name = feld.value = name;
    const teile = Object.fromEntries(Object.entries(this.skin.teile).filter(([, t]) => t.trim()));
    const s: EigenerSkin = { id: id || crypto.randomUUID(), figur: this.art, name, thema: this.skin.thema, nach: this.skin.nach, teile, code: alsCode(this.s, this.wahl), bild: this.h.foto(this.wahl), zeit: Date.now() };
    try { await speichereSkin(s); } catch { this.melde('Dieser Browser lässt das Speichern nicht zu, vielleicht wegen eines privaten Fensters.'); return false; }
    this.offen = s.id;
    this.merke();
    await this.holeListe();
    this.melde(`„${name}“ ist gespeichert.`);
    return true;
  }
  private async zieheAn(): Promise<void> {
    if (this.offen && einstellungen.skin[this.art]?.id === this.offen) { trage(this.art, null); this.maleListe(); this.melde(`${this.figur} sieht im Spiel wieder normal aus.`); return; }
    if ((!this.offen || this.anders) && !(await this.speichere(this.offen))) return;
    const s = this.liste.find((x) => x.id === this.offen)!;
    trage(this.art, s);
    this.maleListe();
    this.melde(`${this.figur} trägt jetzt „${s.name}“ im Spiel.`);
  }
  private async loesche(): Promise<void> {
    const s = this.liste.find((x) => x.id === this.offen);
    if (!s || !confirm(`„${s.name}“ wirklich löschen?`)) return;
    await loescheSkin(s);
    this.lade(null);
    await this.holeListe();
    this.melde(`„${s.name}“ ist gelöscht.`);
  }
  /** Für `werkzeuge/grundskin.mjs`. */
  auskunft(): { figur: string; code: string; bild: string; offen: string[] } {
    const offen = ABSCHNITTE.flatMap(({ id }) => { if (id in WIRKUNG) return []; const z = zerlege(this.s, id, this.skin.teile[id] ?? ''); return [z.idee >= 0 && !gebaut(this.art, id, z.idee) ? ideen(this.art, id)[z.idee]! : '', z.rest].filter(Boolean); });
    return { figur: this.art, code: alsCode(this.s, this.wahl), bild: this.h.foto(this.wahl), offen };
  }
  /** Was früher unter „Mischen“ gemerkt war, wird einmal zum gespeicherten Skin. */
  async uebernimmAlt(w: Record<string, string>, worte: string): Promise<void> {
    const code = alsCode(this.s, w);
    if (!code) return;
    await speichereSkin({ id: crypto.randomUUID(), figur: this.art, name: 'Meine Mischung', thema: worte.slice(0, 300), nach: '', teile: alsTeile(this.s, w), code, bild: this.h.foto(w), zeit: Date.now() });
    await this.holeListe();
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
  private zeigWahl(w: Wirkungswahl): void { for (const k of this.el.querySelectorAll<HTMLElement>('[data-fx]')) k.setAttribute('aria-pressed', String(w[k.dataset.fx!] === k.dataset.wert)); }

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
      d.querySelector('[data-grund]')?.setAttribute('aria-pressed', String(z.idee < 0 && !z.teile.length));
      d.querySelectorAll('[data-idee]').forEach((k, i) => k.setAttribute('aria-pressed', String(i === z.idee)));
      d.querySelectorAll('[data-fertig]').forEach((k, i) => k.setAttribute('aria-pressed', String(z.teile.some((x) => x.text === f[i]!.text))));
      const g = z.idee < 0 ? null : gebaut(this.art, a.id, z.idee), hinweis = d.querySelector<HTMLElement>('.nochnicht')!;
      hinweis.textContent = z.idee < 0 ? '' : !g ? 'Diesen Vorschlag gibt es noch nicht als Modell, deshalb siehst du ihn noch nicht an der Figur. Aufschreiben kannst du ihn schon.' : this.s.gewaehlt?.[g[0]] === g[1] ? `So trägt ${this.figur} es schon im Spiel.` : '';
      hinweis.hidden = !hinweis.textContent;
    }
    this.zeigWahl(this.wirkung);
    const lang = alsText(this.figur, this.skin).length, leer = !this.skin.thema.trim() && !Object.keys(this.skin.teile).length;
    for (const k of this.el.querySelectorAll<HTMLButtonElement>('.vorschlag [data-skin]')) k.disabled = leer || lang > HOECHSTENS;
    this.el.querySelector('.gesendet')!.textContent = lang > HOECHSTENS ? `Zu lang, bitte ${lang - HOECHSTENS} Zeichen kürzen.` : '';
    this.el.querySelector('.skinmeldung')!.textContent = this.anders ? 'Noch nicht gespeichert.' : '';
  }
  private async sende(art: 'neu' | 'aendern' | 'figur'): Promise<void> {
    const v = this.vorlage, knoepfe = this.el.querySelectorAll<HTMLButtonElement>('.vorschlag [data-skin]');
    knoepfe.forEach((k) => { k.disabled = true; });
    let sagt: string;
    try {
      if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
      const text = alsText(this.figur, this.skin);
      if (art === 'aendern' && v?.nr) { const s = await konto.wuensche({ tat: 'aendere', nr: v.nr, fassung: v.fassung!, text }); v.fassung = s.wuensche.find((w) => w.nr === v.nr)?.fassung ?? v.fassung!; sagt = 'Gespeichert. Alle im Clan sehen die neue Fassung.'; }
      else if (art === 'figur') { await konto.schicke([`${this.figur} selbst ändern:`, ...text.split('\n').slice(1)].join('\n')); sagt = 'Liegt in der Wunschliste unter „Figuren“. Der Clan-Chef entscheidet, was an Claude geht.'; }
      else { await konto.schicke(text, 'skin'); sagt = 'Liegt in der Wunschliste unter „Skins“. Der Clan-Chef entscheidet, was an Claude geht.'; }
      this.geaendert = false;
    } catch (e) { sagt = ABSAGE[e instanceof Ablehnung ? e.grund : 'netz'] ?? 'Das hat nicht geklappt. Dein Entwurf ist noch da.'; }
    knoepfe.forEach((k) => { k.disabled = false; });
    this.el.querySelector('.gesendet')!.textContent = sagt; this.h.groesse();
    this.el.querySelector('.gesendet')!.scrollIntoView({ block: 'nearest' });
  }
}
