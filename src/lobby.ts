import { ARENA_WAHL, type ArenaName } from './regeln/arena';
import { ANTWORT, GRUND } from './rangliste';
import { aendere, einstellungen, WAHL, type Wahl } from './einstellungen';
import { skinCode } from './skins';
import { hinterlege } from './skinfoto';
import { ANLEITUNGEN } from './anleitung';
import { SPIELERFARBEN } from './farben';
import { Chat } from './chat';
import { begruesse } from './klang/geschehen';
import { ton } from './klang/ton';
import { einsetzen, schreibeName, type Kuerzel } from './namen';
import { Ablehnung, konto } from './netz/konto';
import { freunde, type Freund } from './netz/freunde';
import { zeigeZuletzt } from './zuletzt';
import { meldungen } from './netz/meldungen';
import { FASSUNG, type Spielraum } from './netz/spielraum';
import type { ChatZeile, Mitglied } from './netz/verbindung';
import { satz, Schnellfenster } from './schnellchat';
import { Abstimmfenster } from './abstimmung';
import { beschrifte, text, type TextSchluessel } from './texte';
import { kopfbild } from './bildnisse';

const KRONE = '<svg viewBox="0 0 24 24"><path d="M3 18h18l1.5-11-5.5 4L12 4l-5 7-5.5-4z"/></svg>';
const PLAETZE = 6;

function el<K extends keyof HTMLElementTagNameMap>(art: K, klasse = '', s?: TextSchluessel): HTMLElementTagNameMap[K] {
  const e = document.createElement(art);
  if (klasse) e.className = klasse;
  if (s) beschrifte(e as HTMLElement, s);
  return e;
}
/** Name von Menschen: nie über die Texttabelle, immer als reiner Text. */
function wort<K extends keyof HTMLElementTagNameMap>(art: K, klasse: string, t: string): HTMLElementTagNameMap[K] {
  const e = el(art, klasse);
  e.textContent = t;
  return e;
}
function knopf(klasse: string, s: TextSchluessel, merk: string, tu: () => void): HTMLButtonElement {
  const k = el('button', klasse, s);
  k.type = 'button';
  k.dataset.merk = merk;
  k.addEventListener('click', tu);
  return k;
}
export const nameVon = (name: string | null, sitz: number): string => name ?? `${text('gast')} ${sitz + 1}`;

export const ARENATEXT: Record<ArenaName, TextSchluessel> = { dachgarten: 'karteDachgarten', leuchtturm: 'karteLeuchtturm', traummond: 'karteTraummond', traeger: 'karteTraeger', burgruine: 'karteBurgruine' };
/** Eine Arena oder Spielart, über die abgestimmt wird, in Worten. */
export const wertText = (w: string): string => text(w === 'alle' ? 'modusAlle' : w === 'teams' ? 'modusTeams' : ARENATEXT[w as ArenaName]);

/** Lobby mit zwei Seiten: „Leute“ zum Einladen und „Kampf“ für Regeln, Figuren und Start. */
export class Lobby {
  readonly el = el('div', 'auswahl raum');
  private raum: Spielraum | null = null;
  /** Welche Seite man gerade ansieht. Drückt der Anführer auf Weiter, gehen alle mit. */
  private seite: 'lobby' | 'kampf' | 'chat' = 'lobby';
  private readonly chat = new Chat((t) => this.raum?.sage({ art: '#chat', text: t }));
  private readonly fenster = new Schnellfenster((s) => this.raum?.sage({ art: '#schnell', ...s }));
  private readonly wahlfenster = new Abstimmfenster((n) => this.raum?.sage({ art: '#stimme', ...n }), () => this.raum?.stand ?? null);
  /** Was jemand gerade gesagt hat, steht kurz als Sprechblase an seiner Karte. */
  private readonly blasen = new Map<number, { text: string; bis: number }>();
  /** Jemand schlägt mir einen Crush vor. */
  private vorschlag: { von: string; figur: Wahl } | null = null;
  private ungelesen = 0;
  private schritt = '';
  private readonly neuerFreund = el('form', 'neuerFreund');
  private readonly name = el('input');
  private readonly antwort = el('p', 'antwort');
  private hinweisText = '';
  private hinweisUhr = 0;

  constructor(private readonly h: { verlasse(): void; anmelden(): void; vollbild(): void; umkleide(): void; gefunden(code: string): void }) {
    Object.assign(this.name, { type: 'text', autocomplete: 'off', maxLength: 48, enterKeyHint: 'send' });
    this.name.spellcheck = false;
    this.name.dataset.platzhalter = 'freundName';
    const k = el('button', '', 'freundDazu');
    this.neuerFreund.append(this.name, k);
    this.neuerFreund.addEventListener('submit', (e) => {
      e.preventDefault();
      if (this.name.value.trim()) freunde.frage(this.name.value.trim());
    });
    freunde.horche(() => {
      if (freunde.antwort === 'ok') this.name.value = '';
      this.male();
    });
  }

  zeige(r: Spielraum | null): void {
    if (r !== this.raum) { this.seite = 'lobby'; this.schritt = ''; this.hinweisText = ''; freunde.antwort = null; this.chat.leere(); this.ungelesen = 0; this.blasen.clear(); this.vorschlag = null; this.schliesse(); this.sucheEnde(); }
    this.raum = r;
    const s = r?.stand;
    // Jemand ist hereingekommen oder die Lobby ist zu: Ein fremder Gegner wird nicht mehr gebraucht
    if (r?.zu || (s && s.leute.length > 1)) this.sucheEnde();
    if (s && s.schritt !== this.schritt) {
      this.schritt = s.schritt;
      // Wer gerade etwas schreibt, wird nicht herausgerissen
      if (this.seite !== 'chat' || !this.chat.ein.value) this.seite = s.schritt;
    }
    this.male();
  }

  /** Neue Nachrichten, oder `null`, wenn man zu schnell schreibt. */
  chatte(zeilen: readonly ChatZeile[] | null): void {
    if (!zeilen) return this.chat.zuSchnell();
    const ich = this.raum?.stand?.ich, sagt = (z: ChatZeile) => z.schnell ? satz(z.schnell, z.schnell.an === undefined ? '' : nameVon(z.schnell.anName ?? null, z.schnell.an)) : z.text;
    const neu = this.chat.dazu(zeilen.map((z) => ({ ...z, text: sagt(z), name: nameVon(z.name, z.sitz), ich: z.sitz === ich }))), z = zeilen.at(-1);
    // Nur was gerade erst kommt, nicht der Verlauf beim Hereinkommen
    if (z && zeilen.length === 1 && Math.abs(Date.now() - z.zeit) < 60_000) {
      this.blasen.set(z.sitz, { text: sagt(z), bis: performance.now() + 6000 });
      window.setTimeout(() => this.male(), 6100);
      if (z.schnell?.was === 'crush' && z.schnell.an === ich && z.sitz !== ich) this.vorschlag = { von: nameVon(z.name, z.sitz), figur: z.schnell.figur! };
      if (!neu) this.male();
    }
    if (neu) ton.spiele('meldung', { laut: 0.6 });
    if (this.seite === 'chat' || !neu || !z) return;
    this.ungelesen += neu;
    // Wer gerade woanders ist, sieht die Nachricht kurz oben
    if (zeilen.length === 1) this.hinweis(`${nameVon(z.name, z.sitz)}: ${sagt(z)}`); else this.male();
  }

  /** Kurze Meldung oben in der Lobby, zum Beispiel wer jetzt Anführer ist. */
  hinweis(t: string): void {
    this.hinweisText = t;
    clearTimeout(this.hinweisUhr);
    this.hinweisUhr = window.setTimeout(() => { this.hinweisText = ''; this.male(); }, 6000);
    this.male();
  }

  /** Baut alles neu auf. Worauf der Finger oder die Tastatur gerade war, bleibt ausgewählt. */
  private male(): void {
    const r = this.raum;
    if (!r) return;
    const aktiv = document.activeElement as HTMLElement | null, drin = !!aktiv && this.el.contains(aktiv), merk = aktiv?.dataset.merk;
    const rollte = this.el.querySelector('.freunde')?.scrollTop ?? 0;
    const s = r.stand;
    if (r.zu) this.wahlfenster.schliesse(); else this.wahlfenster.frisch();
    if (r.zu || !s) this.el.replaceChildren(el('p', 'hinweis', r.zu === 'voll' ? 'raumVoll' : r.zu ? (r.zu === 'raus' ? 'raumRaus' : 'raumErsetzt') : 'raumSucht'));
    else if (this.seite === 'chat') {
      this.ungelesen = 0;
      // Beim Tippen darf das Feld nicht ausgetauscht werden, sonst springt die Tastatur am Handy
      if (this.chat.el.parentNode === this.el) this.el.firstElementChild!.replaceWith(this.kopf());
      else { this.el.replaceChildren(this.kopf(), this.chat.el); this.chat.richteAus(); this.chat.ansEnde(); }
    } else this.el.replaceChildren(this.kopf(), ...(this.seite === 'lobby' ? this.leuteSeite() : this.kampfSeite()));
    const f = this.el.querySelector('.freunde');
    if (f) f.scrollTop = rollte;
    this.name.placeholder = text('freundName');
    if (!drin) return;
    if (aktiv === this.chat.ein && this.seite === 'chat') return;
    if (aktiv === this.name) this.name.focus({ preventScroll: true });
    else (this.el.querySelector<HTMLElement>(`[data-merk="${CSS.escape(merk ?? '')}"]:not(:disabled)`) ?? this.el.querySelector<HTMLElement>('.kampflos:not(:disabled)'))?.focus({ preventScroll: true });
  }

  /** Zurück führt erst von Kampf und Chat zu den Leuten, von dort hinaus. */
  seiteZurueck(): boolean {
    if (!this.raum?.stand || this.raum.zu || this.seite === 'lobby') return false;
    this.seite = 'lobby';
    this.male();
    return true;
  }

  /** Fenster zu, zum Beispiel weil der Kampf beginnt. */
  schliesse(): void { this.fenster.schliesse(); this.wahlfenster.schliesse(); }

  private setzeCrush(f: Wahl): void {
    this.vorschlag = null;
    begruesse(f);
    aendere({ figuren: [f, einstellungen.figuren[1]] });
    this.zieheUm();
  }
  private umzug = 0;
  /** Crush, Skin oder Farbe haben gewechselt: Die anderen sehen es gleich. Wer sich durch die Farben tippt, schickt nur die letzte. */
  zieheUm(): void {
    clearTimeout(this.umzug);
    this.umzug = window.setTimeout(() => {
      const f = einstellungen.figuren[0], ich = this.raum?.ich, kleid = einstellungen.kleid[f], skin = skinCode(f);
      if (ich && (ich.figur !== f || ich.kleid !== kleid || (ich.skin ?? '') !== skin)) this.raum!.sage({ art: '#setze', figur: f, kleid, skin, bereit: false });
    }, 200);
  }
  /** Öffnet die Sammlung mit der drehbaren Figur. Wer sich umzieht, ist so lange nicht bereit. */
  private umkleide(): void {
    if (this.raum?.ich?.bereit) this.raum.sage({ art: '#setze', bereit: false });
    this.h.umkleide();
  }

  /** Karte angetippt: bei mir die Umkleide, bei anderen die Schnellnachrichten an sie. */
  private tippe(m: Mitglied): void {
    const s = this.raum!.stand!;
    if (m.sitz === s.ich) this.umkleide();
    else this.fenster.an(m, nameVon(m.name, m.sitz), s.modus === 'teams');
  }
  private blase(m: Mitglied): HTMLElement[] {
    const b = this.blasen.get(m.sitz);
    return b && b.bis > performance.now() ? [wort('span', 'blase', b.text)] : [];
  }

  private get chef(): boolean { const s = this.raum?.stand; return !!s && s.chef === s.ich; }
  private unten(k: HTMLElement[]): HTMLElement { const d = el('div', 'unten'); d.append(...k); return d; }

  private kopf(): HTMLElement {
    const r = this.raum!, s = r.stand!, kopf = el('div', 'kopf'), reiter = el('div', 'reiterwahl');
    for (const [seite, t] of [['lobby', 'lobbyLeute'], ['kampf', 'lobbyKampf'], ['chat', 'chat']] as const) {
      const k = knopf('', t, `seite ${seite}`, () => { this.seite = seite; this.male(); });
      k.setAttribute('aria-selected', String(this.seite === seite));
      // Die Zahl gehört nicht zum Text, sonst hält `fremdUebersetzt` sie für einen Übersetzer im Browser
      if (seite === 'chat' && this.ungelesen) { delete k.dataset.text; k.replaceChildren(el('span', '', t), wort('b', 'zahl', String(this.ungelesen))); }
      reiter.append(k);
    }
    kopf.append(reiter, knopf('schnellknopf', 'schnellchat', 'schnellchat', () => this.fenster.alle()));
    if (s.krone === s.ich) {
      kopf.classList.add('fragt');
      const f = el('div', 'kronenfrage'), chef = s.leute.find((m) => m.sitz === s.chef);
      const p = wort('p', '', einsetzen(text('kroneFrage'), nameVon(chef?.name ?? null, s.chef)));
      f.append(p, knopf('ja', 'annehmen', 'krone ja', () => r.sage({ art: '#kroneAntwort', ja: true })), knopf('', 'ablehnen', 'krone nein', () => r.sage({ art: '#kroneAntwort', ja: false })));
      kopf.append(f);
    } else if (this.vorschlag && this.vorschlag.figur !== r.ich?.figur) {
      const v = this.vorschlag, f = el('div', 'kronenfrage');
      kopf.classList.add('fragt');
      f.append(wort('p', '', einsetzen(text('crushFrage'), v.von, text(ANLEITUNGEN[v.figur].kurz))), knopf('ja', 'annehmen', 'crush ja', () => { this.setzeCrush(v.figur); this.male(); }), knopf('', 'ablehnen', 'crush nein', () => { this.vorschlag = null; this.male(); }));
      kopf.append(f);
    } else kopf.append(this.lage());
    return kopf;
  }

  /** Ein Satz: Worauf warten wir? */
  private lage(): HTMLElement {
    const s = this.raum!.stand!, chef = s.leute.find((m) => m.sitz === s.chef);
    if (this.hinweisText) return wort('p', 'hinweis neu', this.hinweisText);
    if (s.leute.some((m) => m.fassung !== FASSUNG)) return el('p', 'hinweis', 'raumFassung');
    if (this.seit) return el('p', 'hinweis', 'suchtHinweis');
    if (s.leute.length < 2) return el('p', 'hinweis', konto.angemeldet ? 'raumAllein' : 'raumWartet');
    if (s.leute.some((m) => m.kaempft && m.sitz !== s.ich)) return el('p', 'hinweis', 'raumKaempft');
    if (this.seite === 'lobby') return this.chef ? el('p', 'hinweis', 'raumWeiter') : wort('p', 'hinweis', einsetzen(text('raumWartetChef'), nameVon(chef?.name ?? null, s.chef)));
    if (s.modus === 'teams' && new Set(s.leute.map((m) => m.team)).size < 2) return el('p', 'hinweis', 'raumTeams');
    if (this.chef) return el('p', 'hinweis', this.kannLos() ? 'raumAlleBereit' : 'raumNochNicht');
    return this.raum!.ich?.bereit ? wort('p', 'hinweis', einsetzen(text('raumBereitWartet'), nameVon(chef?.name ?? null, s.chef))) : el('p', 'hinweis', 'raumWaehle');
  }
  private kannLos(): boolean {
    const s = this.raum!.stand!;
    return s.leute.length > 1 && s.leute.every((m) => m.da && m.fassung === FASSUNG && (m.sitz === s.chef || (m.bereit && !m.kaempft))) && (s.modus === 'alle' || new Set(s.leute.map((m) => m.team)).size > 1);
  }

  private teilen(): HTMLElement {
    const k = knopf('teilen', 'linkTeilen', 'teilen', () => {
      const url = this.raum!.link;
      const kopiere = () => navigator.clipboard.writeText(url).then(() => this.hinweis(text('kopiert')), () => this.hinweis(url));
      if (matchMedia('(pointer: coarse)').matches && 'share' in navigator) navigator.share({ title: text('titel'), url }).catch((e: Error) => { if (e.name !== 'AbortError') void kopiere(); });
      else void kopiere();
    });
    return k;
  }

  // ---- Gegnersuche: Ein fremder Spieler mit ähnlich vielen Punkten, für alle, die allein in der Lobby sind

  /** Seit wann gesucht wird, 0 heißt: gar nicht. */
  private seit = 0;
  private uhr = 0;
  private lauf = 0;

  private suchknopf(): HTMLElement {
    const k = knopf('suche', 'gegnerSuchen', 'gegner', () => { if (!konto.angemeldet) this.h.anmelden(); else { if (this.seit) this.sucheEnde(); else this.suche(); this.male(); } });
    if (this.seit) this.zeigeUhr(k);
    return k;
  }
  private zeigeUhr(k: HTMLElement | null): void {
    if (!k) return;
    const s = Math.floor((Date.now() - this.seit) / 1000);
    k.classList.add('laeuft');
    delete k.dataset.text;
    k.replaceChildren(el('span', '', 'sucht'), wort('b', '', `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`));
  }
  private suche(): void {
    const lauf = ++this.lauf;
    this.seit = Date.now();
    let n = 0;
    const frage = async (): Promise<void> => {
      // Jede Sekunde die Uhr, nur alle drei Sekunden eine Anfrage an den Server
      if (n++ % 3 === 0) try {
        const r = await konto.suche(einstellungen.figuren[0], FASSUNG);
        if (lauf !== this.lauf) return;
        if (r.raum) { this.seit = 0; this.lauf++; this.h.gefunden(r.raum); return; }
      } catch (e) {
        if (lauf !== this.lauf) return;
        this.sucheEnde();
        this.hinweis(text(GRUND[e instanceof Ablehnung ? e.grund : 'netz']));
        return;
      }
      this.zeigeUhr(this.el.querySelector<HTMLElement>('.suche'));
      this.uhr = window.setTimeout(() => void frage(), 1000);
    };
    void frage();
  }
  sucheEnde(): void {
    if (!this.seit) return;
    clearTimeout(this.uhr);
    this.seit = 0;
    this.lauf++;
    void konto.suche('tilda', FASSUNG, true).catch(() => undefined);
  }

  // ---- Seite „Leute“

  private leuteSeite(): HTMLElement[] {
    const r = this.raum!, s = r.stand!, plaetze = el('div', `plaetze8 leute${s.leute.length}`), rest = el('div', 'restplaetze');
    for (const m of s.leute) plaetze.append(this.platz(m));
    for (const name of s.geladen) {
      const p = el('div', 'platz geladen');
      p.append(wort('span', 'name', name), el('small', '', 'eingeladen'));
      if (konto.angemeldet) p.append(this.kreuz('ladeNicht', `nicht ${name}`, () => r.sage({ art: '#ladeNicht', name })));
      rest.append(p);
    }
    const frei = PLAETZE - s.leute.length - s.geladen.length;
    if (frei > 0) rest.append(wort('div', 'platz frei', einsetzen(text(frei === 1 ? 'platzFrei' : 'plaetzeFrei'), String(frei))));
    const links = el('div', 'links'), k: HTMLElement[] = [];
    links.append(plaetze, rest);
    k.push(this.chef
      ? knopf('kampflos', 'lobbyWeiter', 'weiter', () => { this.seite = 'kampf'; r.sage({ art: '#regeln', schritt: 'kampf' }); this.male(); })
      : knopf('kampflos', 'lobbyWeiter', 'weiter', () => { this.seite = 'kampf'; this.male(); }));
    k.push(this.teilen());
    if (s.leute.length < 2) k.push(this.suchknopf());
    links.append(this.unten(k));
    const spalten = el('div', 'spalten');
    spalten.append(links, this.freundeliste());
    return [spalten];
  }

  private kreuz(s: TextSchluessel, merk: string, tu: () => void): HTMLElement {
    const k = wort('button', 'kreuz', '×');
    k.type = 'button';
    k.dataset.merk = merk;
    k.title = text(s);
    k.setAttribute('aria-label', text(s));
    k.addEventListener('click', tu);
    return k;
  }

  private platz(m: Mitglied): HTMLElement {
    const r = this.raum!, s = r.stand!, p = el('div', `platz${m.da ? '' : ' weg'}${m.sitz === s.ich ? ' ich' : ''}`), bild = el('button', 'crushbild'), name = nameVon(m.name, m.sitz);
    bild.type = 'button';
    bild.dataset.merk = `crush ${m.sitz}`;
    // Hinter dem Bild derselbe Verlauf wie im Bild, damit breite Karten keine Kante zeigen
    hinterlege(bild, m.figur, m.kleid, m.skin, 'ganz', ', linear-gradient(#1a0371, #2f167d 33%, #37197d 55%, #321675 83%, #1c046d)');
    bild.setAttribute('aria-label', `${name}: ${text(m.sitz === s.ich ? 'umziehen' : 'schnellchat')}`);
    bild.addEventListener('click', () => this.tippe(m));
    p.append(schreibeName(el('span', 'name'), name, m.clan), bild, ...this.blase(m));
    const fuss = el('span', 'fuss');
    fuss.append(el('small', 'spielt', ANLEITUNGEN[m.figur].kurz), el('small', '', m.sitz === s.chef ? 'anfuehrer' : m.sitz === s.krone ? 'kroneGefragt' : !m.da ? 'platzWeg' : m.kaempft && m.sitz !== s.ich ? 'platzKaempft' : m.sitz === s.ich ? 'du' : 'platzDa'));
    if (m.sitz === s.ich) fuss.prepend(el('span', 'umziehen', 'umziehen'));
    p.append(fuss);
    if (m.sitz === s.chef) p.insertAdjacentHTML('afterbegin', `<b class="krone">${KRONE}</b>`);
    if (this.chef && m.sitz !== s.ich) {
      const gib = el('button', 'gibKrone');
      gib.type = 'button';
      gib.innerHTML = KRONE;
      gib.dataset.merk = `krone ${m.sitz}`;
      gib.title = text('kroneGeben');
      gib.setAttribute('aria-label', `${text('kroneGeben')}: ${nameVon(m.name, m.sitz)}`);
      gib.setAttribute('aria-pressed', String(s.krone === m.sitz));
      gib.addEventListener('click', () => r.sage({ art: '#krone', sitz: s.krone === m.sitz ? s.chef : m.sitz }));
      p.append(gib, this.kreuz('entfernen', `raus ${m.sitz}`, () => r.sage({ art: '#raus', sitz: m.sitz })));
    }
    return p;
  }

  private freundeliste(): HTMLElement {
    const r = this.raum!, s = r.stand!, d = el('div', 'freunde');
    d.append(el('h3', '', 'freunde'));
    if (!konto.angemeldet) {
      d.append(el('p', 'hilfe', 'freundeOhneKonto'), knopf('ja', 'kontoAnmelden', 'anmelden', () => this.h.anmelden()));
      return d;
    }
    const zeile = (klasse: string, name: string, clan: Kuerzel | null, s2: TextSchluessel, ...k: HTMLElement[]) => {
      const z = el('div', `freund ${klasse}`), wer = el('span', 'wer');
      wer.append(schreibeName(el('span', 'name'), name, clan), el('small', '', s2));
      z.append(wer, ...k);
      return z;
    };
    for (const n of freunde.anfragen) d.append(zeile('neu', n, null, 'freundWill', knopf('ja', 'annehmen', `ja ${n}`, () => freunde.frage(n)), this.kreuz('ablehnen', `nein ${n}`, () => freunde.entferne(n))));
    const voll = s.leute.length + s.geladen.length >= PLAETZE;
    const person = (f: Freund, freund: boolean): void => {
      const drin = s.leute.some((m) => m.name === f.name), geladen = s.geladen.includes(f.name);
      const k = knopf('ja', drin ? 'istDrin' : geladen ? 'eingeladen' : 'einladen', `lade ${f.name}`, () => r.sage({ art: '#lade', name: f.name }));
      const nurWeg = f.lage === 'weg' && !f.meldung && !geladen;
      k.disabled = drin || geladen || voll || nurWeg;
      // Nicht einfach „kampf“: So heißt schon die Anzeige im Kampf, und die ist hier unsichtbar
      const z = zeile(f.lage === 'kampf' ? 'spielend' : f.lage, f.name, f.clan, ({ da: 'freundDa', lobby: 'freundLobby', kampf: 'freundKampf', weg: f.meldung ? 'freundMeldung' : 'freundWeg' } as const)[f.lage], ...(freund && f.lage === 'weg' && !geladen ? [...(nurWeg ? [] : [k]), this.kreuz('freundEntfernen', `weg ${f.name}`, () => { if (confirm(`${text('freundEntfernen')}: ${f.name}?`)) freunde.entferne(f.name); })] : [k]));
      if (f.lage === 'weg' && f.zuletzt) { const s3 = z.querySelector('small')!; delete s3.dataset.text; zeigeZuletzt(s3, f.zuletzt, f.meldung ? ' 🔔' : ''); if (f.meldung) s3.title = text('freundMeldung'); }
      z.firstElementChild!.classList.add('mitBild');
      z.firstElementChild!.prepend(kopfbild(f.bild));
      d.append(z);
    };
    freunde.freunde.forEach((f) => person(f, true));
    for (const n of freunde.gefragt) d.append(zeile('weg', n, null, 'freundGefragt', this.kreuz('entfernen', `weg ${n}`, () => freunde.entferne(n))));
    if (!freunde.freunde.length && !freunde.anfragen.length && !freunde.gefragt.length) d.append(el('p', 'hilfe', 'freundeLeer'));
    if (freunde.clanLeute.length) { d.append(el('h3', '', 'ausDemClan')); freunde.clanLeute.forEach((f) => person(f, false)); }
    const a = freunde.antwort;
    this.antwort.className = `antwort${a === 'ok' ? ' gut' : ''}`;
    if (a) beschrifte(this.antwort, ANTWORT[a]);
    else this.antwort.textContent = this.antwort.dataset.text = '';
    d.append(this.neuerFreund, this.antwort);
    const m = meldungen.lage;
    if (m === 'aus' || m === 'an') {
      const k = knopf('meldeknopf', meldungen.wartet ? 'meldungenMoment' : m === 'an' ? 'meldungenAn' : 'meldungenAus', 'meldungen', () => void freunde.schalteMeldungen(m === 'aus'));
      k.disabled = meldungen.wartet;
      d.append(k);
    }
    if (meldungen.fehler && m === 'aus') d.append(el('p', 'hilfe', 'meldungenFehler'));
    if (m === 'gesperrt' || m === 'erstApp') d.append(el('p', 'hilfe', m === 'gesperrt' ? 'meldungenGesperrt' : 'meldungenErstApp'));
    return d;
  }

  // ---- Seite „Kampf“

  private kampfSeite(): HTMLElement[] {
    const r = this.raum!, s = r.stand!, ich = r.ich!, chef = this.chef;
    const regeln = el('div', 'regeln');
    const gruppe = (titel: TextSchluessel, ...k: HTMLElement[]) => { const g = el('div', 'gruppe'), w = el('div', 'wahl'); w.append(...k); g.append(el('span', '', titel), w); regeln.append(g); };
    const wahl = (k: HTMLButtonElement, an: boolean) => { k.setAttribute('aria-pressed', String(an)); k.disabled = !chef; return k; };
    // Arena und Spielart darf jeder antippen: Entweder gilt es sofort, oder es zählt als Stimme
    const stimmbar = (k: HTMLButtonElement, feld: 'karte' | 'modus', w: string) => {
      const n = s.leute.filter((m) => m.stimme?.[feld] === w).length;
      k.setAttribute('aria-pressed', String(s[feld] === w));
      k.classList.toggle('meineStimme', ich.stimme?.[feld] === w);
      if (n) { delete k.dataset.text; k.replaceChildren(document.createTextNode(wertText(w)), wort('b', 'stimmen', String(n))); }
      return k;
    };
    gruppe('regelModus', ...(['alle', 'teams'] as const).map((m) => stimmbar(knopf('', m === 'alle' ? 'modusAlle' : 'modusTeams', `modus ${m}`, () => r.sage({ art: '#stimme', modus: m })), 'modus', m)));
    gruppe('regelLeben', ...[1, 2, 3, 4, 5].map((n) => { const k = wort('button', '', String(n)); k.type = 'button'; k.dataset.merk = `leben ${n}`; k.addEventListener('click', () => r.sage({ art: '#regeln', leben: n })); return wahl(k, s.leben === n); }));
    gruppe('regelKarte', ...ARENA_WAHL.map((a) => stimmbar(knopf('', ARENATEXT[a], `karte ${a}`, () => r.sage({ art: '#stimme', karte: a })), 'karte', a)));
    gruppe('windKurz', ...[1, 0].map((n) => wahl(knopf('', s.karte === 'traummond' ? (n ? 'mitSchwebe' : 'ohneSchwebe') : s.karte === 'traeger' || s.karte === 'burgruine' ? (n ? 'mitGefahr' : 'ohneGefahr') : s.karte === 'leuchtturm' ? (n ? 'mitFlut' : 'ohneFlut') : n ? 'mitWind' : 'ohneWind', `wind ${n}`, () => r.sage({ art: '#regeln', wind: n })), s.wind === n)));

    const meine = el('div', 'meine');
    for (const f of WAHL) {
      const k = el('button', `karte ${f}`);
      k.type = 'button';
      k.dataset.merk = `figur ${f}`;
      k.append(el('i'), el('span', '', ANLEITUNGEN[f].kurz));
      hinterlege(k.querySelector('i')!, f, f === ich.figur ? ich.kleid : einstellungen.kleid[f], f === ich.figur ? ich.skin : '');
      k.setAttribute('aria-pressed', String(ich.figur === f));
      k.addEventListener('click', () => this.setzeCrush(f));
      meine.append(k);
    }
    meine.append(knopf('umziehknopf', 'umziehen', 'umziehen', () => this.umkleide()));
    if (s.modus === 'teams') {
      const t = el('div', 'teamwahl');
      for (const n of [0, 1, 2] as const) {
        const k = knopf(`team${n}`, (['teamRot', 'teamBlau', 'teamGelb'] as const)[n], `team ${n}`, () => r.sage({ art: '#setze', team: n, bereit: false }));
        k.setAttribute('aria-pressed', String(ich.team === n));
        t.append(k);
      }
      meine.append(t);
    }

    meine.append(el('p', `wertet${s.wertet ? '' : ' nicht'}`, s.wertet ? 'zaehltMit' : 'zaehltNicht'));

    const alle = el('div', 'kaempfer'), folge = [...s.leute].sort((a, b) => (s.modus === 'teams' ? a.team - b.team : 0) || a.nr - b.nr);
    folge.forEach((m, i) => {
      const fertig = m.bereit || m.sitz === s.chef, c = el('button', `chip${fertig ? ' bereit' : ''}${m.da ? '' : ' weg'}`), b = el('i');
      c.type = 'button';
      c.dataset.merk = `chip ${m.sitz}`;
      c.addEventListener('click', () => this.tippe(m));
      c.style.setProperty('--f', SPIELERFARBEN[s.modus === 'teams' ? m.team : i]!);
      hinterlege(b, m.figur, m.kleid, m.skin);
      c.append(b, schreibeName(el('span', 'name'), nameVon(m.name, m.sitz), m.clan));
      if (s.wertet && m.punkte) c.append(wort('small', '', String(m.punkte)));
      if (m.sitz === s.chef) c.insertAdjacentHTML('beforeend', `<b class="krone">${KRONE}</b>`);
      else c.append(wort('b', 'haken', fertig ? '✓' : '…'));
      c.append(...this.blase(m));
      alle.append(c);
    });

    const los = chef
      ? knopf('kampflos', 'kampfStarten', 'los', () => { this.h.vollbild(); r.sage({ art: '#start', kombosImmer: einstellungen.kombosImmer ? 1 : 0 }); })
      : knopf('kampflos', ich.bereit ? 'dochNicht' : 'bereit', 'los', () => { if (!ich.bereit) this.h.vollbild(); r.sage({ art: '#setze', bereit: !ich.bereit }); });
    los.disabled = chef ? !this.kannLos() : s.leute.length < 2;
    const seite: HTMLElement[] = [regeln, meine, alle];
    seite.push(this.unten([los, knopf('abstimmknopf', 'abstimmen', 'abstimmen', () => this.wahlfenster.auf()), knopf('', 'lobbyEinladen', 'zurLobby', () => { this.seite = 'lobby'; this.male(); })]));
    return seite;
  }
}

/** Einladungen und Freundschaftsanfragen, oben im Bild. Wartet, solange man online kämpft. */
export class Post {
  readonly el = el('div', 'post');
  private stumm = false;
  private kampf = false;
  private readonly weg = new Set<string>();
  constructor(private readonly h: { beitreten(raum: string): void; clan(): void }) {
    this.el.setAttribute('role', 'status');
    freunde.horche(() => this.male());
  }
  /** `kampf`: Es wird gerade gekämpft, auch ohne Netz. Die Frage nach Meldungen wartet dann bis zum Menü. */
  ruhe(an: boolean, kampf: boolean): void { if (an !== this.stumm || kampf !== this.kampf) { this.stumm = an; this.kampf = kampf; this.male(); } }
  private male(): void {
    const e = this.stumm ? undefined : freunde.einladungen[0], a = this.stumm || e ? undefined : freunde.anfragen.find((n) => !this.weg.has(n));
    for (const n of this.weg) if (!freunde.anfragen.includes(n) && !freunde.clanLadungen.some((l) => n === `clan ${l.id}`)) this.weg.delete(n);
    const c = this.stumm || e || a ? undefined : freunde.clanLadungen.find((l) => !this.weg.has(`clan ${l.id}`));
    const m = !this.stumm && !this.kampf && !e && !a && !c && konto.angemeldet && meldungen.fragt;
    if ((e || a || c) && !this.el.classList.contains('an')) ton.spiele('meldung');
    this.el.classList.toggle('an', !!e || !!a || !!c || m);
    if (e) {
      this.el.replaceChildren(wort('p', '', einsetzen(text('einladungVon'), e.von)),
        knopf('ja', 'annehmen', 'post ja', () => { freunde.erledigt(e.raum, false); this.h.beitreten(e.raum); }),
        knopf('', 'ablehnen', 'post nein', () => freunde.erledigt(e.raum, true)));
    } else if (a) {
      this.el.replaceChildren(wort('p', '', einsetzen(text('anfrageVon'), a)),
        knopf('ja', 'annehmen', 'post ja', () => freunde.frage(a)),
        knopf('', 'spaeter', 'post nein', () => { this.weg.add(a); this.male(); }));
    } else if (c) {
      const weg = () => { this.weg.add(`clan ${c.id}`); this.male(); };
      this.el.replaceChildren(wort('p', '', einsetzen(text('clanEinladung'), c.von, c.name)), knopf('ja', 'ansehen', 'post ja', () => { weg(); this.h.clan(); }), knopf('', 'spaeter', 'post nein', weg));
    } else if (m) {
      this.el.replaceChildren(el('p', '', 'meldungenFrage'), knopf('ja', 'meldungenWeiter', 'post ja', () => void freunde.schalteMeldungen(true)), knopf('', 'meldungenNein', 'post nein', () => void freunde.schalteMeldungen(false)));
    }
  }
}
