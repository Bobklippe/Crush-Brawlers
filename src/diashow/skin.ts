import { mitMikrofon } from '../diktat';
import { Ablehnung, konto } from '../netz/konto';
import type { Sammlung } from './sammlung';
import { ideen } from './vorschlaege';
import { einstellungen } from '../einstellungen';
import { stilVon, type Stilart } from '../bild/spurstil';
import { gleicheAb, loescheSkin, PLAETZE, skinsVon, speichereSkin, trage, type EigenerSkin } from '../skins';
import { grundbild, grundskinsVon, type Grundskin } from '../grundskins';
import { TEILNAMEN } from './teilnamen';
import { alsCode, alsTeile, anprobe, ausCode, fertige, gebaut, mehrere, OHNE_NETZ, verdraengt, zerlege } from './anprobe';
import { ohneWirkung, WIRKUNG, type Wirkungswahl } from './wirkung';
import { ABSCHNITTE, alsText, leererSkin, ueberschrift, type Abschnitt, type Skin } from './abschnitte';

/** Ein Skin aus der Wunschliste. Mit `nr` darf man ihn selbst ändern, sonst dient er als Vorlage. */
export interface Vorlage { nr?: number; fassung?: number; von: string; skin: Skin }
const ABSAGE: Partial<Record<string, string>> = {
  abgemeldet: 'Dafür musst du in diesem Browser im Spiel angemeldet sein. Dein Entwurf bleibt hier gespeichert.', nurTeam: 'Die Wunschliste gibt es nur für den Clan HenSoKai.',
  zuoft: 'Das war gerade sehr viel. Bitte in ein paar Minuten noch einmal.', netz: 'Keine Verbindung. Dein Entwurf ist noch da.', veraltet: 'Dieser Skin wurde inzwischen geändert oder freigegeben. Öffne ihn noch einmal aus der Wunschliste.', nurChef: 'Fremde Skins ändert nur der Clan-Chef. Du kannst ihn als eigenen neuen Skin vorschlagen.',
};
const HOECHSTENS = 1450;
/** Was jeder sieht, gibt es in beiden Sprachen. Die Felder für den Clan sind nur deutsch. */
const EN = (): boolean => einstellungen.sprache === 'en';
const T = (de: string, en: string): string => (EN() ? en : de);
const sicher = (x: string): string => x.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
/** Kachel für ein Teil mit Bild und Namen. */
function kachel(figur: Sammlung['figur'], a: Abschnitt, g: readonly [string, string], daten: string, name: string, nr: number): string {
  const zeigt = sicher(EN() ? TEILNAMEN[name] ?? `${a.en} ${nr}` : name);
  const stil = (OHNE_NETZ as readonly string[]).includes(g[0]) ? stilVon(figur, g[0] as Stilart, g[1]) : null;
  const ton = (c: { r: number; g: number; b: number }, m = Math.max(c.r, c.g, c.b)) => `rgb(${[c.r, c.g, c.b].map((x) => Math.round(Math.sqrt(x / m) * 255)).join(' ')})`;
  const bild = stil ? `<i class="${g[0]}" style="--a:${ton(stil.haupt)};--b:${ton(stil.zweite)}"></i>` : `<img src="${import.meta.env.BASE_URL}teile/${figur}/${g[0]}_${g[1]}.webp" alt="" loading="lazy" />`;
  return `<button class="kachel" ${daten} title="${zeigt}" aria-label="${zeigt}">${bild}<span>${zeigt}</span></button>`;
}

/** Manche Handytastaturen setzen die Schreibmarke nach dem Buchstaben an den Anfang, dann schriebe man rückwärts. Sie kommt zurück an ihre Stelle. */
function haltMarke(f: HTMLInputElement | HTMLTextAreaElement): void {
  const wert = f.value, soll = f.selectionStart || wert.length;
  const pruefe = () => { if (document.activeElement === f && f.value === wert && f.selectionStart === 0 && f.selectionEnd === 0 && soll > 0) f.setSelectionRange(soll, soll); };
  pruefe(); requestAnimationFrame(pruefe); setTimeout(pruefe, 60);
}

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
  /** Offen zugänglich, damit die Prüfung kein echtes Konto braucht. */
  readonly konto = konto;

  /** Entwickler sehen zusätzlich die Felder für neue Teile und die Wunschliste. */
  private team = false;
  setzeTeam(an: boolean): void { if (an !== this.team) { this.team = an; this.male(); this.maleListe(); } }

  /** `start` ist der Skin, den die Figur beim Öffnen trug: eigener, Grundskin oder keiner. */
  constructor(private readonly s: Sammlung, private readonly vorlage: Vorlage | null, private readonly start: string | null, private readonly h: { zeig(a: Abschnitt | null): void; groesse(): void; probier(): void; foto(w: Record<string, string>): string }) {
    this.figur = s.name;
    this.art = s.figur;
    this.merk = `skin:${s.name}`;
    this.skin = vorlage ? structuredClone(vorlage.skin) : this.lies();
    if (vorlage && !vorlage.nr) this.skin.nach ||= vorlage.von;
    this.el.className = 'skin';
    this.male();
    void this.holeListe().then(() => this.beginne());
    window.addEventListener('skins-neu', () => { if (this.el.isConnected) void this.holeListe(); });
    void gleicheAb();
    this.el.addEventListener('input', (e) => this.nimm(e.target as HTMLInputElement));
    this.el.addEventListener('click', (e) => {
      const q = (e.target as HTMLElement).closest<HTMLElement>('[data-fx]');
      if (q) this.waehle(q.dataset.fx!, q.dataset.wert === 'A' ? '' : WIRKUNG[q.dataset.fx!]![q.dataset.wert!]!);
      if ((e.target as HTMLElement).closest('[data-formen]')) location.href = `gesicht.html?figur=${this.art}`;
      const i = (e.target as HTMLElement).closest<HTMLElement>('[data-idee]');
      if (i) this.waehleIdee(i.dataset.idee as Abschnitt['id'], Number(i.dataset.nr));
      const d = (e.target as HTMLElement).closest<HTMLElement>('[data-fertig]');
      if (d) this.setzeEin(d.dataset.fertig as Abschnitt['id'], Number(d.dataset.nr));
      const o = (e.target as HTMLElement).closest<HTMLElement>('[data-oeffne]');
      if (o && this.darfWeg()) this.lade(this.liste.find((x) => x.id === o.dataset.oeffne) ?? null);
      const v = (e.target as HTMLElement).closest<HTMLElement>('[data-vorlage]'), gs = v && grundskinsVon(this.art).find((x) => x.id === v.dataset.vorlage);
      if (gs && this.darfWeg()) this.nimmGrund(gs);
      const g = (e.target as HTMLElement).closest<HTMLElement>('[data-grund]');
      if (g) this.schreib(this.feld(g.dataset.grund!), [zerlege(this.s, g.dataset.grund as Abschnitt['id'], this.feld(g.dataset.grund!).value).rest]);
      const w = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-einzeln]');
      if (w) void this.sendeEinzeln(w);
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-skin]')?.dataset.skin;
      const tun: Record<string, () => unknown> = { neu: () => this.sende('neu'), figur: () => this.sende('figur'), aendern: () => this.sende('aendern'), speichern: () => this.speichere(this.offen), kopie: () => this.speichere(''), tragen: () => this.zieheAn(), loeschen: () => this.loesche() };
      if (t) tun[t]?.();
    });
  }

  private nimmGrund(g: Grundskin): void {
    this.offen = '';
    this.setze({ ...leererSkin(), name: T(g.de, g.en), teile: alsTeile(this.s, ausCode(this.s, g.code)) });
    this.melde(T('Das ist jetzt deine Kopie. Bau sie um und speichere sie unter deinem Namen.', 'This is your copy now. Change it and save it under your own name.'));
  }
  /** Aus der Charaktersammlung kommt man mit dem getragenen Skin an. Ein ungespeicherter Entwurf geht dabei vor. */
  private beginne(): void {
    if (this.start === null || this.vorlage || (this.anders && !this.offen)) return;
    const x = this.liste.find((q) => q.id === this.start), g = grundskinsVon(this.art).find((q) => q.id === this.start);
    if (x) { if (this.offen !== x.id || !this.anders) this.lade(x); } else if (g) this.nimmGrund(g); else if (!this.anders) this.lade(null);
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
    this.el.innerHTML = `<div class="meine" role="group" aria-label="${T('Meine Skins', 'My skins')}"></div>
      <div class="kopf"><input data-feld="name" maxlength="40" placeholder="${T('Name des Skins', 'Skin name')}" aria-label="${T('Name des Skins', 'Skin name')}" autocomplete="off" />
        <div class="knoepfe"><button data-skin="speichern" class="haupt">${T('Speichern', 'Save')}</button><button data-skin="tragen">${T('Im Spiel tragen', 'Wear in game')}</button><button data-skin="kopie">${T('Kopie', 'Copy')}</button><button data-skin="loeschen">${T('Löschen', 'Delete')}</button></div>
        <p class="skinmeldung" role="status"></p></div>
      <div class="abschnitte">${ABSCHNITTE.map((a) => `<details data-id="${a.id}"${a.id in WIRKUNG || a.id === 'super' ? ' class="nurteam"' : ''}><summary><b>${ueberschrift(a, this.art, EN())}</b><span></span></summary>${a.id in WIRKUNG ? `<div class="wahl">${Object.entries(WIRKUNG[a.id]!).map(([b, n]) => `<button data-fx="${a.id}" data-wert="${b}" aria-pressed="${b === 'A'}">${n}</button>`).join('')}</div>` : this.auswahl(a)}<textarea data-feld="${a.id}" rows="2" maxlength="300" aria-label="Neues vorschlagen: ${a.name}" placeholder="Neues vorschlagen, mit Text, Diktat oder Bild. Zum Beispiel: ${a.beispiel}"></textarea><div class="einzeln nurteam"><button data-einzeln="${a.id}" disabled>Diesen Vorschlag abschicken</button><p role="status"></p></div></details>`).join('')}</div>
      <div class="vorschlag nurteam"><h2>Dem Clan vorschlagen</h2><p class="skinhilfe"></p>
        <textarea data-feld="thema" rows="2" maxlength="300" aria-label="Thema" placeholder="Die Idee in einem Satz, zum Beispiel: Herrscherin über einen gefrorenen See"></textarea>
        <div class="knoepfe">${v?.nr ? '<button data-skin="aendern" class="haupt">Änderung speichern</button>' : ''}<button data-skin="neu">Als neuen Skin</button><button data-skin="figur">${this.figur} selbst ändern</button></div>
        <p class="gesendet" role="status"></p></div>`;
    this.el.classList.toggle('team', this.team);
    this.el.querySelector('.skinhilfe')!.textContent = v ? (v.nr ? `Skin aus der Wunschliste, von ${v.von}.` : `Vorlage von ${v.von}. Baue sie um und schlage sie als eigenen Skin vor.`) : 'Fehlt dir ein Teil? Schreib deine Idee oben in den passenden Abschnitt. Dort kannst du sie auch einzeln abschicken. Hier legst du alles zusammen in die Wunschliste.';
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
  /** Oben die Teile, die es gibt, als Bilder für alle. Darunter Ideen, die noch gebaut werden müssen, nur für den Clan. */
  private auswahl(a: Abschnitt): string {
    const alle = ideen(this.art, a.id), da = alle.map((n, i) => ({ n, i, g: gebaut(this.art, a.id, i) })), f = fertige(this.s, a.id);
    const teile = da.filter((x) => x.g).map((x, k) => kachel(this.art, a, x.g!, `data-idee="${a.id}" data-nr="${x.i}"`, x.n, k + 1)), offen = da.filter((x) => !x.g), n = teile.length;
    return `${a.id === 'gesicht' ? `<div class="einzeln nurteam"><button data-formen>Gesicht selbst formen</button></div>` : ''}${mehrere(this.s, a.id) ? `<p class="ausschau">${T('Mehrere zugleich möglich. Nochmal antippen nimmt ein Teil ab.', 'Wear several at once. Tap again to take one off.')}</p>` : ''}<div class="wahl"><button class="kachel" data-grund="${a.id}"><i>↺</i><span>${a.id === 'strahl' ? T('Wie die Geschosse', 'Like projectiles') : T('Wie im Spiel', 'Default')}</span></button>${teile.join('')}${f.map((x, i) => kachel(this.art, a, [x.teil.netz, x.buchstabe], `data-fertig="${a.id}" data-nr="${i}"`, x.name, n + i + 1)).join('')}</div>
      ${offen.length ? `<div class="nurteam"><p class="ausschau">Ideen, noch nicht gebaut</p><div class="wahl">${offen.map((x) => `<button data-idee="${a.id}" data-nr="${x.i}" class="nuridee">${x.n}</button>`).join('')}</div></div>` : ''}<p class="nochnicht nurteam" hidden></p>`;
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
      n.textContent = x ? x.name : T('Neuer Skin', 'New skin');
      k.append(n);
      if (x && x.id === an) { const t = document.createElement('small'); t.textContent = T('im Spiel', 'worn'); k.append(t); }
      return k;
    });
    const grund = grundskinsVon(this.art).map((g) => {
      const k = document.createElement('button'), i = new Image(), n = document.createElement('span'), t = document.createElement('small');
      k.dataset.vorlage = g.id; 
      i.src = grundbild(g); i.alt = ''; n.textContent = T(g.de, g.en); t.textContent = T('Vorlage', 'Preset');
      k.append(i, n, t);
      return k;
    });
    l.replaceChildren(...eigene, ...grund);
    const da = !!this.offen;
    for (const t of ['kopie', 'loeschen']) this.el.querySelector<HTMLElement>(`[data-skin=${t}]`)!.hidden = !da;
    this.el.querySelector('[data-skin=tragen]')!.textContent = da && an === this.offen ? T('Ausziehen', 'Take off') : T('Im Spiel tragen', 'Wear in game');
    this.h.groesse();
  }
  /** Weicht der Entwurf vom gespeicherten Stand ab? */
  private get anders(): boolean {
    const g = this.liste.find((x) => x.id === this.offen), da = Object.entries(this.skin.teile).filter(([, t]) => t.trim());
    if (!g) return da.length > 0;
    return g.name !== (this.skin.name.trim() || g.name) || g.thema !== this.skin.thema || da.length !== Object.keys(g.teile).length || da.some(([k, x]) => g.teile[k] !== x);
  }
  private darfWeg(): boolean { return !this.anders || confirm(T('Dein Entwurf ist noch nicht gespeichert. Trotzdem verlassen?', 'Your skin is not saved yet. Leave anyway?')); }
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
    if (!id && !this.team && this.liste.length >= PLAETZE) { this.melde(T(`Alle ${PLAETZE} Plätze sind belegt. Lösche einen Skin oder ändere einen vorhandenen.`, `All ${PLAETZE} slots are full. Delete a skin or change an existing one.`)); return false; }
    const schon = this.liste.map((x) => x.name), feld = this.el.querySelector<HTMLInputElement>('[data-feld=name]')!;
    let name = this.skin.name.trim() || `Skin ${this.liste.length + 1}`;
    if (!id && schon.includes(name)) { const stamm = name.replace(/ \d+$/, ''); let n = 2; while (schon.includes(`${stamm} ${n}`)) n++; name = `${stamm} ${n}`; }
    this.skin.name = feld.value = name;
    const teile = Object.fromEntries(Object.entries(this.skin.teile).filter(([, t]) => t.trim()));
    const s: EigenerSkin = { id: id || crypto.randomUUID(), figur: this.art, name, thema: this.skin.thema, nach: this.skin.nach, teile, code: alsCode(this.s, this.wahl), bild: this.h.foto(this.wahl), zeit: Date.now() };
    try { await speichereSkin(s); } catch { this.melde(T('Dieser Browser lässt das Speichern nicht zu, vielleicht wegen eines privaten Fensters.', 'This browser does not allow saving, maybe because of a private window.')); return false; }
    this.offen = s.id;
    this.merke();
    await this.holeListe();
    const voll = this.team ? '' : ` ${this.liste.length}/${PLAETZE}`, gut = T(`„${name}“ ist gespeichert.`, `“${name}” is saved.`) + voll;
    if (!konto.angemeldet) this.melde(`${gut} ${T('Nur auf diesem Gerät. Melde dich im Spiel an, dann ist er überall da.', 'Only on this device. Sign in to the game to have it everywhere.')}`);
    else {
      this.melde(gut);
      // Die Meldung ergänzt sich, sobald er im Konto liegt. Inzwischen darf schon etwas anderes dort stehen
      void gleicheAb().then((da) => { if (this.el.querySelector('.skinmeldung')?.textContent === gut) this.melde(`${gut} ${da ? T('Auch in deinem Konto.', 'Also in your account.') : T('Noch nicht in deinem Konto, das holt das Spiel beim nächsten Start nach.', 'Not in your account yet, the game will retry on the next start.')}`); });
    }
    return true;
  }
  private async zieheAn(): Promise<void> {
    if (this.offen && einstellungen.skin[this.art]?.id === this.offen) { trage(this.art, null); this.maleListe(); this.melde(T(`${this.figur} sieht im Spiel wieder normal aus.`, `${this.figur} looks normal in the game again.`)); return; }
    if ((!this.offen || this.anders) && !(await this.speichere(this.offen))) return;
    const s = this.liste.find((x) => x.id === this.offen)!;
    trage(this.art, s);
    this.maleListe();
    this.melde(T(`${this.figur} trägt jetzt „${s.name}“ im Spiel.`, `${this.figur} is now wearing “${s.name}” in the game.`));
  }
  private async loesche(): Promise<void> {
    const s = this.liste.find((x) => x.id === this.offen);
    if (!s || !confirm(T(`„${s.name}“ wirklich löschen?`, `Really delete “${s.name}”?`))) return;
    await loescheSkin(s);
    void gleicheAb();
    this.lade(null);
    await this.holeListe();
    this.melde(T(`„${s.name}“ ist gelöscht.`, `“${s.name}” is deleted.`));
  }
  /** Für `werkzeuge/grundskin.mjs`. */
  auskunft(): { figur: string; code: string; bild: string; offen: string[] } {
    const offen = ABSCHNITTE.flatMap(({ id }) => { if (id in WIRKUNG) return []; const z = zerlege(this.s, id, this.skin.teile[id] ?? ''); return [...z.ideen.filter((i) => !gebaut(this.art, id, i)).map((i) => ideen(this.art, id)[i]!), z.rest].filter(Boolean); });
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

  /** Licht und Effekte: Die Auswahl steht als Text im Feld. Eigenes bleibt stehen, nur die vorige Auswahl wird ersetzt. */
  private waehle(id: string, neu: string): void {
    const feld = this.feld(id), alt = ideen(this.art, id as Abschnitt['id']).find((n) => feld.value.startsWith(n));
    this.schreib(feld, [neu, (alt ? feld.value.slice(alt.length) : feld.value).replace(/^[,\s]+/, '')]);
  }
  /** Ein Vorschlag an oder ab. Kopfschmuck, Rücken und Accessoires sammeln sich, sonst ersetzt er die vorige Auswahl. */
  private waehleIdee(id: Abschnitt['id'], nr: number): void {
    const feld = this.feld(id), z = zerlege(this.s, id, feld.value), viele = mehrere(this.s, id), an = z.ideen.includes(nr);
    const netz = (x: number) => gebaut(this.art, id, x)?.[0] ?? '', neu = netz(nr);
    const da = an ? z.ideen.filter((x) => x !== nr) : [...(viele ? z.ideen.filter((x) => !neu || !verdraengt(netz(x), neu)) : []), nr];
    this.schreib(feld, [...da.map((x) => ideen(this.art, id)[x]!), ...(viele ? z.teile.filter((x) => an || !verdraengt(x.teil.netz, neu)).map((x) => x.text) : []), z.rest]);
  }
  private feld(id: string): HTMLTextAreaElement { return this.el.querySelector<HTMLTextAreaElement>(`textarea[data-feld=${id}]`)!; }
  private schreib(feld: HTMLTextAreaElement, teile: string[]): void {
    feld.value = teile.filter(Boolean).join(', ');
    feld.dispatchEvent(new Event('input', { bubbles: true }));
  }
  /** Ein Teil aus der Dia-Show an- oder ausziehen. Haare und Bart dürfen zusammen sein, sonst je Netz nur eines, außer bei `mehrere`. */
  private setzeEin(id: Abschnitt['id'], nr: number): void {
    const f = fertige(this.s, id)[nr]!, feld = this.feld(id), z = zerlege(this.s, id, feld.value), an = z.teile.some((x) => x.text === f.text), viele = mehrere(this.s, id);
    const teile = [...z.teile.filter((x) => x.text !== f.text && (viele ? !verdraengt(x.teil.netz, f.teil.netz) : x.teil.netz !== f.teil.netz)), ...(an ? [] : [f])].map((x) => x.text);
    this.schreib(feld, [...(viele ? z.ideen.filter((x) => an || !verdraengt(gebaut(this.art, id, x)?.[0] ?? '', f.teil.netz)).map((x) => ideen(this.art, id)[x]!) : []), ...teile, z.rest]);
  }
  private zeigWahl(w: Wirkungswahl): void { for (const k of this.el.querySelectorAll<HTMLElement>('[data-fx]')) k.setAttribute('aria-pressed', String(w[k.dataset.fx!] === k.dataset.wert)); }

  private nimm(f: HTMLInputElement): void {
    const id = f.dataset.feld;
    if (!id) return;
    if (id === 'name' || id === 'thema') this.skin[id] = f.value; else if (f.value.trim()) this.skin.teile[id] = f.value; else delete this.skin.teile[id];
    this.merke();
    haltMarke(f);
    // Der Name ändert nichts an der Figur. Umbauten bei jedem Buchstaben bringen Handytastaturen durcheinander
    if (id === 'name') return;
    this.zaehle();
    this.h.groesse();
    this.h.probier();
  }
  private melde(t: string): void { this.el.querySelector('.skinmeldung')!.textContent = t; this.h.groesse(); }
  private zaehle(): void {
    for (const d of this.el.querySelectorAll('details')) { const t = this.skin.teile[d.dataset.id!] ?? ''; d.classList.toggle('voll', !!t.trim()); const k = d.querySelector<HTMLButtonElement>('[data-einzeln]')!, schon = this.gesendet.get(d.dataset.id!) === t.trim(); k.disabled = !t.trim() || schon; if (!schon) k.nextElementSibling!.textContent = ''; d.querySelector('summary span')!.textContent = !t.trim() ? T('wie im Spiel', 'default') : EN() ? 'changed' : t.trim(); }
    for (const a of ABSCHNITTE) {
      if (a.id in WIRKUNG) continue;
      const z = zerlege(this.s, a.id, this.skin.teile[a.id] ?? ''), f = fertige(this.s, a.id), d = this.el.querySelector(`details[data-id=${a.id}]`)!;
      d.querySelector('[data-grund]')?.setAttribute('aria-pressed', String(z.idee < 0 && !z.teile.length));
      // Nach der Nummer, nicht nach dem Platz: Gebaute Teile stehen vor den Ideen
      d.querySelectorAll<HTMLElement>('[data-idee]').forEach((k) => k.setAttribute('aria-pressed', String(z.ideen.includes(Number(k.dataset.nr)))));
      d.querySelectorAll<HTMLElement>('[data-fertig]').forEach((k) => k.setAttribute('aria-pressed', String(z.teile.some((x) => x.text === f[Number(k.dataset.nr)]!.text))));
      const offen = z.ideen.some((x) => !gebaut(this.art, a.id, x)), g = z.idee < 0 ? null : gebaut(this.art, a.id, z.idee), hinweis = d.querySelector<HTMLElement>('.nochnicht')!;
      hinweis.textContent = z.idee < 0 ? '' : offen ? 'Diesen Vorschlag gibt es noch nicht als Modell, deshalb siehst du ihn noch nicht an der Figur. Schick ihn unten ab, dann kann er gebaut werden.' : g && this.s.gewaehlt?.[g[0]] === g[1] ? `So trägt ${this.figur} es schon im Spiel.` : '';
      hinweis.hidden = !hinweis.textContent;
    }
    this.zeigWahl(this.wirkung);
    const lang = alsText(this.figur, this.skin).length, leer = !this.skin.thema.trim() && !Object.keys(this.skin.teile).length;
    for (const k of this.el.querySelectorAll<HTMLButtonElement>('.vorschlag [data-skin]')) k.disabled = leer || lang > HOECHSTENS;
    this.el.querySelector('.gesendet')!.textContent = lang > HOECHSTENS ? `Zu lang, bitte ${lang - HOECHSTENS} Zeichen kürzen.` : '';
    this.el.querySelector('.skinmeldung')!.textContent = this.anders ? T('Noch nicht gespeichert.', 'Not saved yet.') : '';
  }
  /** Nur diese eine Sparte als Wunsch in die Liste legen, der übrige Entwurf bleibt, wie er ist. */
  private async sendeEinzeln(k: HTMLButtonElement): Promise<void> {
    const a = ABSCHNITTE.find((x) => x.id === k.dataset.einzeln)!, t = this.skin.teile[a.id]?.trim(), sagt = k.nextElementSibling!;
    if (!t) return;
    k.disabled = true;
    try {
      if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
      await konto.schicke(alsText(this.figur, { ...leererSkin(), name: `Einzelteil: ${a.name}`, teile: { [a.id]: t } }), 'skin');
      this.gesendet.set(a.id, t);
      sagt.textContent = 'Liegt in der Wunschliste unter „Skins“. Gibt der Clan-Chef es frei, wird es gebaut und erscheint danach hier.';
    } catch (e) { k.disabled = false; sagt.textContent = ABSAGE[e instanceof Ablehnung ? e.grund : 'netz'] ?? 'Das hat nicht geklappt. Dein Text ist noch da.'; }
    this.h.groesse();
    sagt.scrollIntoView({ block: 'nearest' });
  }
  /** Was je Sparte schon abgeschickt ist, damit es nicht doppelt in der Liste landet. */
  private readonly gesendet = new Map<string, string>();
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
