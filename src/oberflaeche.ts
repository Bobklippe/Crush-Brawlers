import { Lupenfinger, type Lupenziel } from './eingabe/lupe';
import { ARENA_WAHL } from './regeln/arena';
import { ARENATEXT } from './lobby';
import { ordneTeams, SCHAU_MAX, SCHAU_MIN, schaufarben, SCHAUTEMPI, stelleZahl, wechsleTeam } from './schau';
import { STICK_VORGABE, aendere, einstellungen, MODI, STAERKEN, WAHL, type Modus, type Wahl } from './einstellungen';
import { FIGUREN, SUPER } from './regeln/werte';
import { SERVER } from './netz/adresse';
import { ANLEITUNGEN, baueAnleitung, GERAETE, type Geraet } from './anleitung';
import { ClanFenster } from './clan';
import { einsetzen, schreibeName, type Kuerzel } from './namen';
import { begruesse } from './klang/geschehen';
import { ton } from './klang/ton';
import { freunde } from './netz/freunde';
import { Rangliste } from './rangliste';
import { arenabild } from './bildnisse';
import type { Zustand } from './regeln/spiel';
import { Fernsicht, type Blick } from './fernsicht';
import { SPIELERFARBEN, verteileKleider } from './farben';
import { Sammlung } from './sammlung';
import { skinbild, skinCode } from './skins';
import { hinterlege } from './skinfoto';
import { SCHAEDEN, TEMPI, VERHALTEN, type Uebung } from './regeln/uebung';
import { beschrifte, fremdUebersetzt, text, uebersetze, type TextSchluessel } from './texte';
import { verlasse } from './verlassen';
import { zurueckKnopf } from './zurueck';

function el<K extends keyof HTMLElementTagNameMap>(art: K, klasse = '', inhalt = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(art);
  if (klasse) e.className = klasse;
  if (inhalt) e.textContent = inhalt;
  return e;
}

/** Wie `el`, aber mit einem Text aus der Tabelle. */
function et<K extends keyof HTMLElementTagNameMap>(art: K, klasse: string, ...s: TextSchluessel[]): HTMLElementTagNameMap[K] {
  return beschrifte(el(art, klasse) as HTMLElement, ...s) as HTMLElementTagNameMap[K];
}

export type { Modus };
const MODUSTEXT: Record<Modus, TextSchluessel> = { computer: 'modusComputer', online: 'modusOnline', zwei: 'modusZwei', ueben: 'modusUeben', zuschauen: 'modusZuschauen' };
const TEAMTEXT = ['teamRot', 'teamBlau', 'teamGelb'] as const;

/** Werte für die Anzeige unten im Bild. */
export interface Stand { prozent: number; leben: number; super: number; /** Verflogener Treibstoff, nur bei Figuren, die fliegen. */ flugWeg?: number; }

interface Tafel { el: HTMLElement; kopf: HTMLElement; zahl: HTMLElement; leben: HTMLElement; name: HTMLElement; marke: HTMLElement; balken: HTMLElement; kraft: HTMLElement; prozent: number; stand: number; super: number; flug: HTMLElement; flugWeg: number }

const HERZ = '<svg viewBox="0 0 32 32"><path d="M4 18L16 6l12 12h-4v8H8v-8z"/></svg>';

export class Oberflaeche {
  private readonly wahl = el('div', 'auswahl hauptwahl');
  /** Der große Knopf und darunter, was er startet. */
  private readonly spielen = el('button', 'spielen');
  private readonly spielenWas = el('span', 'was');
  /** Alles vor dem Kampf auf einem Bild: Stärke, beide Crushes und die Arena. */
  private readonly besetzung = el('div', 'auswahl besetzung');
  private readonly staerke = el('div', 'staerke');
  private readonly staerken: HTMLButtonElement[] = [];
  /** Zwei Plätze, einer davon ist dran. Die Karten darunter gelten für ihn. */
  private readonly plaetze: HTMLButtonElement[] = [];
  private platz: 0 | 1 = 0;
  /** Nur bei „Nur Computer“: Zahl, Teams und bis zu sechs Plätze. */
  private readonly schau = el('div', 'schau');
  private readonly schauplaetze: HTMLButtonElement[] = [];
  private schauplatz = 0;
  private maleSchau: () => void = () => {};
  private maleStaerke: () => void = () => {};
  /** Zuschautempo in Prozent, bleibt bis zum Neuladen. */
  schautempo: number = SCHAUTEMPI[0];
  private readonly schauleiste = el('div', 'leiste schauleiste');
  private crushes!: HTMLElement;
  private readonly karten: HTMLButtonElement[] = [];
  private readonly gegenName = el('span', 'seite');
  private readonly deinName = el('span', 'seite');
  /** Lobby für das Online-Spiel, siehe `lobby.ts`. */
  private readonly raum: HTMLElement;
  private readonly netz = el('p', 'netz');
  private readonly boe = el('div', 'boe');
  private rang: Rangliste | null = null;
  private clan: ClanFenster | null = null;
  private schritt: 'modus' | 'figuren' | 'raum' | 'sammlung' = 'modus';
  /** Die eigene Figur auf dem Titelbild: ziehen dreht sie, der Knopf führt zur Sammlung. */
  private readonly held = el('div', 'held');
  private readonly heldName = el('b');
  private readonly heldTipp = et('p', 'heldtipp', matchMedia('(pointer: coarse)').matches ? 'heldTippFinger' : 'heldTippMaus');
  private readonly sammlung = new Sammlung(() => this.zurueck());
  /** Die Sammlung wurde aus der Lobby geöffnet, dorthin geht es auch zurück. */
  private umkleide = false;
  private readonly zurueckknopf = zurueckKnopf(() => this.zurueck());
  private naechster: Modus = 'ueben';
  private readonly kampf = el('div', 'kampf');
  private readonly reihe = el('div', 'tafeln');
  /** So viele kämpfen gerade. */
  private zahl = 2;
  /** Wer gerade kämpft, für die Anleitung. Online ist das nicht dasselbe wie die gespeicherte Wahl. */
  private paar: readonly Wahl[] = einstellungen.figuren;
  private ich = 0;
  /** Nur in „Frei üben“: Einstellungen der Übungsfigur und Trefferzähler. */
  private readonly leiste = el('div', 'leiste');
  private readonly zaehler = el('div', 'zaehler');
  private uebung: Uebung | null = null;
  private vonVorn: () => void = () => {};
  private zaehlt = '';
  private readonly ruf = el('div', 'ruf');
  private readonly ende = el('div', 'ende');
  private readonly tafeln: Tafel[];
  private rufText = '';
  private readonly titel = el('div', 'titel');
  private readonly start = el('p', 'start');
  private readonly balken = el('i');
  private readonly kampfart = el('p', 'unter figurfrage');
  private readonly menue = el('dialog', 'menue');
  /** Kleines Menü mitten im Kampf. Optionen und Angriffe gehen von hier aus auf und führen hierher zurück. */
  private readonly pause = el('dialog', 'menue pause');
  private zurPause = false;
  private zeigeSeite: (n: number, einzeln: boolean) => void = () => {};
  /** Denselben Kampf noch einmal von vorn, kommt aus `main.ts`. */
  neuStarten: () => void = () => {};
  private readonly zuege = el('div', 'reiter');
  private readonly tastenWahl = el('select', 'geraet');
  private readonly werSpielt = el('span', 'wer');
  private modus: Modus = 'ueben';
  /** Womit zuletzt gespielt wurde. Danach richtet sich die Anleitung. */
  geraet: 'tastatur' | 'controller' | 'finger' = matchMedia('(pointer: coarse)').matches ? 'finger' : 'tastatur';
  offen = false;

  constructor(private readonly wurzel: HTMLElement, raum: HTMLElement, beiQualitaet: () => void, private readonly beiStart: (m: Modus) => void, private readonly beiTitel: () => void,
    private readonly online: Lupenziel & { ganz(): void; oeffne(): void; verlasse(): void; zurueck(): void; konto(): void; clanNeu(): void; seiteZurueck(): boolean; ruhe(an: boolean): void; readonly rueckblick: (() => void) | null }) {
    this.raum = raum;
    const [a = '', b = ''] = text('titel').split(' ');
    const logo = el('h1');
    logo.append(el('span', 'zeile', a), el('span', 'zeile zwei', b));
    const lade = el('div', 'balken');
    lade.append(this.balken);
    beschrifte(this.start, 'laedt');
    this.spielen.type = 'button';
    this.spielen.append(et('b', '', 'spielen'), this.spielenWas);
    this.spielen.addEventListener('click', () => this.beginne(this.zuletzt()));
    this.wahl.append(this.spielen);
    for (const m of MODI) {
      if (m === 'online' && !SERVER) continue;
      const k = et('button', `art ${m}`, MODUSTEXT[m]);
      k.type = 'button';
      k.addEventListener('click', () => this.beginne(m));
      this.wahl.append(k);
    }
    if (SERVER) {
      const r = this.rang = new Rangliste({ offen: (an) => { this.offen = an; }, konto: online.konto });
      const l = et('button', 'neben rangknopf', 'rangliste');
      l.type = 'button';
      l.addEventListener('click', () => r.oeffne());
      this.wahl.append(l);
      const clan = this.clan = new ClanFenster({ offen: (an) => { this.offen = an; }, anmelden: () => r.oeffne(), geaendert: online.clanNeu });
      const c = et('button', 'neben clanknopf', 'clan');
      c.type = 'button';
      c.addEventListener('click', () => clan.oeffne());
      freunde.horche(() => c.classList.toggle('neues', freunde.clanUngelesen + freunde.clanLadungen.length > 0));
      this.wahl.append(c);
    }
    this.baueBesetzung();
    this.baueHeld();
    this.maleSpielen();
    this.titel.append(logo, et('p', 'unter', 'untertitel'), this.start, lade, this.wahl, this.kampfart, this.besetzung, et('p', 'unter raumfrage', 'onlineTitel'), this.raum, this.sammlung.el, this.held, this.zurueckknopf);
    this.kampf.append(this.reihe);
    this.tafeln = SPIELERFARBEN.map((farbe, i) => {
      const t = el('div', `tafel t${i + 1}`);
      const bild = el('i', 'bildnis'), name = el('span', 'name'), zahl = el('b', 'zahl', '0%'), leben = el('span', 'leben'), kraft = el('span', 'kraft');
      t.append(bild, name, zahl, leben, kraft);
      this.reihe.append(t);
      t.style.setProperty('--f', farbe);
      const marke = el('div', `marke t${i + 1}`);
      marke.style.setProperty('--f', farbe);
      const balken = el('div', 'schadensbalken'), flug = el('i', 'treibstoff');
      balken.append(flug);
      this.kampf.append(balken, marke);
      return { el: t, kopf: bild, zahl, leben, name, marke, balken, kraft, prozent: -1, stand: -1, super: -1, flug, flugWeg: 0 };
    });
    this.ruf.setAttribute('aria-live', 'polite');
    const drehen = el('div', 'drehen');
    drehen.innerHTML = '<svg viewBox="0 0 64 64"><rect x="20" y="8" width="24" height="44" rx="4"/><path d="M50 40a22 22 0 01-14 18m0 0l1-7m-1 7l7 1"/></svg>';
    drehen.append(et('p', '', 'drehen'));
    const rad = el('button', 'rad');
    rad.type = 'button';
    rad.dataset.label = 'einstellungen';
    rad.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg>';
    rad.addEventListener('click', () => this.oeffne());
    this.baueMenue(beiQualitaet);
    this.bauePause();
    this.baueLeiste();
    this.baueSchauleiste();
    const pfeile = el('div', 'pfeile');
    pfeile.append(el('i'), el('i'), el('i'));
    this.boe.append(pfeile, et('span', '', 'boe'));
    wurzel.append(this.titel, this.kampf, this.leiste, this.schauleiste, this.zaehler, this.ruf, this.boe, this.netz, this.ende, rad, this.menue, this.pause, drehen);
    if (this.rang) wurzel.append(this.rang.fenster);
    if (this.clan) wurzel.append(this.clan.fenster);
    uebersetze();
    this.achteAufUebersetzer(wurzel);
    // Pfeiltasten wandern durch die Knöpfe, Leertaste drückt
    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.code === 'Escape' && this.kaempftGerade && !this.offen) {
        // Ohne preventDefault schlösse derselbe Tastendruck das Fenster gleich wieder
        e.preventDefault();
        if (!e.repeat) this.oeffne();
        return;
      }
      if ((this.offen && !this.pause.open) || (this.pause.open && e.code === 'Escape') || !this.knoepfe().length || e.ctrlKey || e.altKey || e.metaKey) return;
      const r = ({ ArrowRight: [1, 0], KeyD: [1, 0], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowDown: [0, 1], KeyS: [0, 1], ArrowUp: [0, -1], KeyW: [0, -1] } as Record<string, [number, number]>)[e.code];
      if (e.code === 'Escape' && this.schritt !== 'modus') this.zurueck();
      else if (r) this.wandere(...r);
      else if (['Space', 'Enter', 'NumpadEnter'].includes(e.code) && !(document.activeElement instanceof HTMLButtonElement && document.activeElement.classList.contains('rad'))) { if (!e.repeat) this.druecke(); }
      else return;
      e.preventDefault();
    });
  }

  fortschritt(t: number): void { this.balken.style.transform = `scaleX(${t})`; }

  /** Fertig geladen, aber das Hauptmenü kommt erst nach dem Vorspann. */
  geladen(): void { this.wurzel.classList.add('geladen'); }

  bereit(): void {
    this.start.textContent = this.start.dataset.text = '';
    this.titel.classList.add('bereit');
    this.wurzel.classList.add('bereit');
    this.waehleErsten();
  }

  /** Die Knöpfe, zwischen denen man gerade wählen kann. */
  private knoepfe(): HTMLButtonElement[] {
    const w = this.wurzel.classList;
    if (!w.contains('bereit')) return [];
    if (this.pause.open) return [...this.pause.querySelectorAll('button')].filter((b) => b.offsetParent !== null);
    const wo = !w.contains('spielt') ? ({ modus: this.wahl, figuren: this.besetzung, raum: this.raum, sammlung: this.sammlung.el })[this.schritt] : w.contains('geschafft') ? this.ende : null;
    return wo ? [...wo.querySelectorAll('button'), ...(wo === this.wahl ? this.held.querySelectorAll('button') : wo === this.ende ? [] : [this.zurueckknopf])].filter((b) => b.offsetParent !== null) : [];
  }
  get pausiert(): boolean { return this.pause.open; }
  /** Mitten im Kampf oder beim Üben, also weder Titel noch Siegerbild. */
  private get kaempftGerade(): boolean { const w = this.wurzel.classList; return w.contains('spielt') && !w.contains('geschafft'); }
  get waehlt(): boolean { return this.knoepfe().length > 0; }
  private waehleErsten(): void { this.knoepfe()[0]?.focus({ preventScroll: true }); }

  zeigeSammlung(): void { this.zeige('sammlung'); }
  /** Skin und Farbe wählen, ohne die Lobby zu verlassen. */
  zeigeUmkleide(): void { this.umkleide = true; this.zeige('sammlung'); }
  private zeige(s: 'modus' | 'figuren' | 'raum' | 'sammlung'): void {
    if (s !== this.schritt) this.online.ganz();
    this.schritt = s;
    if (s !== 'sammlung') this.umkleide = false;
    this.sammlung.el.classList.toggle('umkleide', this.umkleide);
    this.titel.classList.toggle('besetzt', s === 'figuren');
    this.titel.classList.toggle('imRaum', s === 'raum');
    this.titel.classList.toggle('sammelt', s === 'sammlung');
    beschrifte(this.heldName, ANLEITUNGEN[einstellungen.figuren[0]].kurz);
    if (s === 'sammlung') this.sammlung.male();
    if (s === 'modus') this.maleSpielen();
    if (s === 'sammlung') this.sammlung.el.querySelector<HTMLElement>('.karte[aria-pressed=true]')?.focus({ preventScroll: true });
    else if (s === 'figuren') this.besetzung.querySelector<HTMLElement>('.kampflos')?.focus({ preventScroll: true });
    else this.waehleErsten();
  }
  /** Lobby aufschlagen, falls sie nicht schon zu sehen ist. */
  zeigeRaum(zu = false): void { if (this.schritt !== 'raum' && (zu || !this.umkleide)) this.zeige('raum'); }
  oeffneClan(): void { this.clan?.oeffne(); }
  oeffneRangliste(): void { this.rang?.oeffne(); }

  /** Hinweis mitten im Online-Kampf, zum Beispiel wenn die Leitung hakt. */
  netzHinweis(t: string | null): void {
    if (this.netz.textContent === (t ?? '') || (!t && !this.netz.classList.contains('an'))) return;
    if (t) this.netz.textContent = t;
    this.netz.classList.toggle('an', !!t);
  }

  /** Pfeile oben im Bild: Es kommt eine Böe, und dorthin weht sie. */
  wind(lage: number, richtung: number, was: 'boe' | 'flut' | 'schwebe1' | 'schwebe2' | 'schwebe3' | 'schiffLandet' | 'schiffStartet' | 'sonneWarnt' | 'sonneBrennt' | 'rollWarnt' | 'rollt' | 'dracheNaht' | 'dracheHat' | 'dracheTraegt' | 'nachtNaht' | 'morgenNaht' | 'haendeNahen' | 'geistNaht' | 'giftNaht' | 'glockeSchlaegt' = 'boe'): void {
    if (lage) beschrifte(this.boe.lastElementChild as HTMLElement, was);
    const s = lage ? `boe an ${lage === 1 ? 'warnt' : 'weht'} ${was.startsWith('schwebe') ? (richtung > 0 ? 'auf rechts' : 'ab rechts') : richtung > 0 ? 'rechts' : 'links'}` : this.boe.className.replace(' an', '');
    if (s !== this.boe.className) this.boe.className = s;
  }

  private zurueck(): void { if (this.umkleide) { this.zeige('raum'); return; } if (this.schritt === 'raum') { if (this.online.seiteZurueck()) return; this.online.verlasse(); } this.zeige('modus'); }

  /** Was der große Knopf startet. Am Handy gibt es kein „Zu zweit“, ohne Server kein „Online“. */
  private zuletzt(): Modus {
    const m = einstellungen.zuletzt;
    return (m === 'online' && !SERVER) || (m === 'zwei' && matchMedia('(pointer: coarse)').matches) ? 'computer' : m;
  }
  private maleSpielen(): void { beschrifte(this.spielenWas, MODUSTEXT[this.zuletzt()]); }
  private beginne(m: Modus): void {
    if (m === 'online') { aendere({ zuletzt: m }); this.online.oeffne(); } else this.waehleFiguren(m);
  }

  private waehleFiguren(m: Modus): void {
    this.naechster = m;
    this.platz = 0;
    beschrifte(this.kampfart, MODUSTEXT[m]);
    const schaut = m === 'zuschauen';
    this.schauplatz = 0;
    this.staerke.hidden = m !== 'computer' && !schaut;
    this.titel.classList.toggle('mitStaerke', m === 'computer' || schaut);
    this.besetzung.classList.toggle('nurComputer', schaut);
    if (!schaut) this.crushes.style.removeProperty('--f');
    this.maleStaerke();
    beschrifte(this.deinName, m === 'zwei' ? 'spieler1' : 'du');
    beschrifte(this.gegenName, m === 'zwei' ? 'spieler2' : m === 'ueben' ? 'uebungsfigur' : 'computer');
    this.maleKarten();
    this.zeige('figuren');
  }

  private baueHeld(): void {
    const k = el('button', 'sammlungsknopf');
    k.type = 'button';
    beschrifte(this.heldName, ANLEITUNGEN[einstellungen.figuren[0]].kurz);
    k.append(this.heldName, et('span', '', 'sammlung'));
    k.addEventListener('click', () => this.zeige('sammlung'));
    this.held.append(k);
    this.held.append(this.heldTipp);
    // Wer einmal gezoomt hat, braucht den Hinweis nicht mehr
    const zoome = (mal: number, wo: number) => { this.heldTipp.hidden = true; this.online.zoome(mal, wo); };
    const finger = new Lupenfinger({ drehe: (weg, dt) => this.online.drehe(weg, dt), hebe: (weg) => this.online.hebe(weg), springe: (wo) => this.online.springe(wo), zoome }, () => ({ b: innerWidth, h: innerHeight }));
    this.held.addEventListener('pointerdown', (e) => {
      if (k.contains(e.target as Node) || e.button > 0) return;
      this.held.setPointerCapture(e.pointerId);
      finger.runter(e.pointerId, e.clientX, e.clientY, e.timeStamp);
    });
    this.held.addEventListener('pointermove', (e) => finger.zieh(e.pointerId, e.clientX, e.clientY, e.timeStamp));
    for (const a of ['pointerup', 'pointercancel'] as const) this.held.addEventListener(a, (e) => finger.hoch(e.pointerId, e.timeStamp, a === 'pointercancel'));
    this.held.addEventListener('wheel', (e) => {
      e.preventDefault();
      // Manche Mäuse melden Zeilen statt Bildpunkte
      const weg = Math.max(-240, Math.min(240, e.deltaY * (e.deltaMode ? 33 : 1)));
      zoome(Math.exp(-weg * (e.ctrlKey ? 0.01 : 0.0015)), 1 - (2 * e.clientY) / innerHeight);
    }, { passive: false });
  }

  private baueBesetzung(): void {
    const gruppe = (klasse: string, label: TextSchluessel, ...kinder: HTMLElement[]) => {
      const g = el('div', klasse);
      g.setAttribute('role', 'group');
      g.dataset.label = label;
      g.append(...kinder);
      return g;
    };
    const schaut = () => this.naechster === 'zuschauen';
    const maleStaerke = this.maleStaerke = () => { const s = schaut() ? einstellungen.schau.plaetze[this.schauplatz]!.staerke : einstellungen.gegner; this.staerken.forEach((k, i) => k.setAttribute('aria-pressed', String(s === STAERKEN[i]))); };
    for (const s of STAERKEN) {
      const k = et('button', s, s);
      k.type = 'button';
      k.addEventListener('click', () => { if (schaut()) this.besetzeSchau({ staerke: s }); else aendere({ gegner: s }); maleStaerke(); });
      this.staerken.push(k);
    }
    maleStaerke();
    this.staerke.setAttribute('role', 'group');
    this.staerke.dataset.label = 'gegner';
    this.staerke.append(...this.staerken);
    for (const i of [0, 1] as const) {
      const k = el('button', `platzwahl t${i + 1}`), wort = el('span', 'worte');
      k.type = 'button';
      wort.append(i ? this.gegenName : this.deinName, el('b'));
      k.append(el('i'), wort);
      k.addEventListener('click', () => { this.platz = i; this.maleKarten(); });
      this.plaetze.push(k);
    }
    for (const f of WAHL) {
      const k = el('button', `karte ${f}`);
      k.type = 'button';
      k.append(el('i'), et('span', '', ANLEITUNGEN[f].kurz));
      k.addEventListener('click', () => {
        if (schaut()) { this.besetzeSchau({ figur: f }); begruesse(f); return; }
        const neu: typeof einstellungen.figuren = [...einstellungen.figuren];
        neu[this.platz] = f;
        aendere({ figuren: neu });
        begruesse(f);
        this.maleKarten();
      });
      this.karten.push(k);
    }
    const orte = ARENA_WAHL.map((a) => {
      const k = el('button', `ort ${a}`);
      k.type = 'button';
      k.style.backgroundImage = arenabild(a);
      k.append(et('span', '', ARENATEXT[a]));
      k.addEventListener('click', () => { aendere({ arena: a }); maleOrte(); });
      return k;
    });
    const maleOrte = () => orte.forEach((k, i) => k.setAttribute('aria-pressed', String(einstellungen.arena === ARENA_WAHL[i])));
    maleOrte();
    const los = et('button', 'kampflos', 'kampflos');
    los.type = 'button';
    los.addEventListener('click', () => { aendere({ zuletzt: this.naechster }); this.beiStart(this.naechster); });
    const crushes = this.crushes = gruppe('crushes', 'figurfrage', ...this.karten);
    // So viele nebeneinander: bis sieben in einer Reihe, danach in zwei
    crushes.style.setProperty('--n', String(WAHL.length > 7 ? Math.ceil(WAHL.length / 2) : Math.max(5, WAHL.length)));
    crushes.classList.toggle('zweireihig', WAHL.length > 7);
    this.baueSchau();
    this.besetzung.append(this.schau, this.staerke, gruppe('plaetze2', 'figurfrage', ...this.plaetze), crushes, gruppe('orte', 'regelKarte', ...orte), los);
  }
  /** Zahl der Computer, jeder gegen jeden oder Teams, darunter die Plätze. Stärke und Crush gelten für den gewählten Platz. */
  private baueSchau(): void {
    const knopf = (klasse: string, tu: () => void, label?: TextSchluessel, zeichen = '') => {
      const k = el('button', klasse, zeichen);
      k.type = 'button';
      if (label) k.dataset.label = label;
      k.addEventListener('click', () => { tu(); this.maleSchau(); });
      return k;
    };
    const setze = (s: typeof einstellungen.schau) => { aendere({ schau: s }); this.schauplatz = Math.min(this.schauplatz, s.zahl - 1); };
    const weniger = knopf('zahlknopf', () => setze(stelleZahl(einstellungen.schau, einstellungen.schau.zahl - 1)), 'wenigerComputer', '−');
    const mehr = knopf('zahlknopf', () => { setze(stelleZahl(einstellungen.schau, einstellungen.schau.zahl + 1)); this.schauplatz = einstellungen.schau.zahl - 1; }, 'mehrComputer', '+');
    const zahl = el('b', 'zahl'), art = knopf('schauart', () => setze(ordneTeams({ ...einstellungen.schau, teams: !einstellungen.schau.teams })));
    const team = knopf('schauteam', () => setze(wechsleTeam(einstellungen.schau, this.schauplatz)));
    const oben = el('div', 'schauzeile'), reihe = el('div', 'schauplaetze');
    oben.append(weniger, zahl, mehr, art, team);
    for (let i = 0; i < SCHAU_MAX; i++) {
      const k = knopf('schauplatz', () => { this.schauplatz = i; });
      k.append(el('i'), el('span', 'punkte'));
      this.schauplaetze.push(k);
      reihe.append(k);
    }
    this.schau.append(oben, reihe);
    this.maleSchau = () => {
      const s = einstellungen.schau, farben = schaufarben(s), dabei = s.plaetze.slice(0, s.zahl), dran = dabei[this.schauplatz]!;
      const kleider = verteileKleider(dabei.map((p) => p.figur), []), farbe = SPIELERFARBEN[farben[this.schauplatz]!]!;
      zahl.textContent = einsetzen(text('computerZahl'), String(s.zahl));
      weniger.disabled = s.zahl <= SCHAU_MIN;
      mehr.disabled = s.zahl >= SCHAU_MAX;
      beschrifte(art, s.teams ? 'modusTeams' : 'modusAlle');
      team.hidden = !s.teams;
      beschrifte(team, TEAMTEXT[dran.team]!);
      team.style.setProperty('--f', farbe);
      this.schauplaetze.forEach((k, i) => {
        const p = dabei[i];
        k.hidden = !p;
        if (!p) return;
        k.style.setProperty('--f', SPIELERFARBEN[farben[i]!]!);
        k.setAttribute('aria-pressed', String(i === this.schauplatz));
        k.setAttribute('aria-label', `${i + 1}: ${text(ANLEITUNGEN[p.figur].kurz)}, ${text(p.staerke)}`);
        hinterlege(k.querySelector('i')!, p.figur, kleider[i], '');
        k.querySelector('span')!.replaceChildren(...STAERKEN.map((_, n) => el('u', n <= STAERKEN.indexOf(p.staerke) ? 'an' : '')));
      });
      this.crushes.style.setProperty('--f', farbe);
      this.karten.forEach((k, n) => {
        k.setAttribute('aria-pressed', String(WAHL[n] === dran.figur));
        k.classList.remove('istIch', 'istEr');
        hinterlege(k.querySelector('i')!, WAHL[n]!, 0, '');
      });
      this.maleStaerke();
    };
  }
  private besetzeSchau(neu: Partial<(typeof einstellungen.schau.plaetze)[number]>): void {
    const s = einstellungen.schau;
    aendere({ schau: { ...s, plaetze: s.plaetze.map((p, i) => (i === this.schauplatz ? { ...p, ...neu } : p)) } });
    this.maleSchau();
  }
  /** Beim Zuschauen: Tempo und ob Namen, Balken und Tafeln zu sehen sind. */
  private baueSchauleiste(): void {
    const knopf = (s: TextSchluessel, taste: string, tu: () => void) => {
      const k = el('button'), v = el('b');
      k.type = 'button';
      k.tabIndex = -1;
      k.append(el('kbd', '', taste), et('span', '', s), v);
      for (const n of ['pointerdown', 'mousedown']) k.addEventListener(n, (e) => e.preventDefault());
      k.addEventListener('click', tu);
      this.schauleiste.append(k);
      return [k, v] as const;
    };
    const zeigeTempo = () => { tempo[1].textContent = `${String(this.schautempo / 100).replace('0.5', '½')}×`; };
    const tempo = knopf('uebtTempo', '1', () => { this.schautempo = SCHAUTEMPI[(SCHAUTEMPI.findIndex((t) => t === this.schautempo) + 1) % SCHAUTEMPI.length]!; zeigeTempo(); });
    const anzeige = knopf('anzeige', '2', () => beschrifte(anzeige[1], this.wurzel.classList.toggle('ohneAnzeige') ? 'aus' : 'an'));
    zeigeTempo();
    beschrifte(anzeige[1], 'an');
    addEventListener('keydown', (e) => {
      const k = e.code === 'Digit1' ? tempo : e.code === 'Digit2' ? anzeige : null;
      if (k && !e.repeat && !this.offen && !e.ctrlKey && !e.metaKey && !e.altKey && this.wurzel.classList.contains('schaut')) k[0].click();
    });
  }
  private maleKarten(): void {
    if (this.naechster === 'zuschauen') { this.maleSchau(); return; }
    const [ich, er] = einstellungen.figuren, seite = this.platz;
    // Nehmen beide dieselbe Figur, trägt der andere ein anderes Design
    const kleidVon = (f: Wahl, i: number) => (i ? verteileKleider([ich, f], [einstellungen.kleid[ich]], [skinCode(ich)])[1] : einstellungen.kleid[f]);
    this.plaetze.forEach((k, i) => {
      const f = i ? er : ich;
      k.setAttribute('aria-pressed', String(i === seite));
      beschrifte(k.querySelector('b')!, ANLEITUNGEN[f].kurz);
      hinterlege(k.querySelector('i')!, f, kleidVon(f, i), i ? '' : skinCode(f));
    });
    this.besetzung.classList.toggle('fuerGegner', seite === 1);
    this.karten.forEach((k, n) => {
      const f = WAHL[n]!;
      k.setAttribute('aria-pressed', String(einstellungen.figuren[seite] === f));
      k.classList.toggle('istIch', f === ich);
      k.classList.toggle('istEr', f === er);
      hinterlege(k.querySelector('i')!, f, kleidVon(f, seite), seite || f !== ich ? '' : skinCode(f));
    });
  }

  /** Zum nächsten Knopf in dieser Richtung. Liegt dort keiner, geht es der Reihe nach weiter. */
  wandere(rechts: number, runter: number): void {
    const k = this.knoepfe(), jetzt = k.find((b) => b === document.activeElement);
    if (!jetzt) { k[0]?.focus({ preventScroll: true }); return; }
    const a = jetzt.getBoundingClientRect();
    let bester: HTMLButtonElement | null = null, weit = Infinity;
    for (const b of k) {
      if (b === jetzt) continue;
      const r = b.getBoundingClientRect();
      // Abstand der Ränder in Laufrichtung, quer zählt nur, was sich nicht überdeckt
      const vor = rechts > 0 ? r.left - a.right : rechts < 0 ? a.left - r.right : runter > 0 ? r.top - a.bottom : a.top - r.bottom;
      const quer = rechts ? Math.max(0, r.top - a.bottom, a.top - r.bottom) : Math.max(0, r.left - a.right, a.left - r.right);
      const mitte = rechts ? Math.abs(r.top + r.height / 2 - a.top - a.height / 2) : Math.abs(r.left + r.width / 2 - a.left - a.width / 2);
      if (vor < -6 || (rechts && quer > 0)) continue;
      const w = Math.max(0, vor) + quer * 3 + mitte * 0.2;
      if (w < weit) { weit = w; bester = b; }
    }
    const r = rechts || runter, i = k.indexOf(jetzt);
    (bester ?? k[(i + r + k.length) % k.length])?.focus({ preventScroll: true });
  }

  druecke(): void {
    const k = this.knoepfe();
    (k.find((b) => b === document.activeElement) ?? k[0])?.click();
  }

  /** `namen` sind online die Namen aller Kämpfer, `teams` ihre Farben. */
  spielt(modus: Modus, figuren: readonly Wahl[] = einstellungen.figuren, ich = 0, online: { namen: readonly string[]; clans: readonly (Kuerzel | null)[]; farben: readonly number[]; leben: number; kleider: readonly number[]; skins?: readonly string[] } | null = null): void {
    const kleider = verteileKleider(figuren, online?.kleider ?? [einstellungen.kleid[figuren[0]!]], online?.skins ?? [skinCode(figuren[0]!)]);
    if (this.umkleide) this.zeige('modus');
    this.modus = modus;
    this.zahl = figuren.length;
    this.paar = figuren;
    this.ich = ich;
    this.netzHinweis(null);
    (document.activeElement as HTMLElement | null)?.blur();
    const w = this.wurzel.classList;
    w.add('spielt');
    w.remove('geschafft');
    w.add('mitKampf');
    w.toggle('uebt', modus === 'ueben');
    w.toggle('schaut', modus === 'zuschauen');
    w.toggle('viele', this.zahl > 2);
    const namen = modus === 'zwei' ? (['spieler1', 'spieler2'] as const) : modus === 'ueben' ? (['du', 'uebungsfigur'] as const) : (['du', 'computer'] as const);
    this.tafeln.forEach((t, i) => {
      t.el.hidden = i >= this.zahl;
      t.marke.style.opacity = t.balken.style.opacity = '0';
      const f = figuren[i];
      if (!f) return;
      const farbe = SPIELERFARBEN[online?.farben[i] ?? i]!;
      t.el.style.setProperty('--f', farbe);
      t.marke.style.setProperty('--f', farbe);
      t.el.classList.toggle('ich', !!online && i === ich);
      if (online) {
        for (const e of [t.name, t.marke]) schreibeName(e, online.namen[i]!, online.clans?.[i]);
        if (i === ich) beschrifte(t.marke, 'du');
      } else {
        beschrifte(t.name, namen[i] === 'computer' ? einstellungen.gegner : namen[i]!);
        beschrifte(t.marke, namen[i]!);
      }
      t.leben.innerHTML = HERZ.repeat(online?.leben ?? 3);
      t.prozent = t.stand = -1;
      const kopf = t.el.querySelector<HTMLElement>('.bildnis')!;
      // In der Zwei-Spieler-Runde trägt nur der erste seinen Skin. Ein Bild, das noch fehlt, entsteht erst nach dem Kampf
      const code = online ? online.skins?.[i] : i ? '' : skinCode(f), traegt = i === ich && code && !kleider[i] ? einstellungen.skin[f]?.id : undefined;
      hinterlege(kopf, f, kleider[i], code);
      const normal = kopf.style.backgroundImage;
      if (traegt) void skinbild(f, traegt).then((b) => { if (b && kopf.style.backgroundImage === normal) hinterlege(kopf, f, 0, code, 'kopf', '', b); });
    });
    this.rufe('');
  }

  zeigeTitel(): void {
    this.beendePause();
    this.wind(0, 1);
    this.wurzel.classList.remove('spielt', 'geschafft', 'mitKampf', 'uebt', 'schaut', 'viele');
    this.rufe('');
    this.netzHinweis(null);
    this.zeige('modus');
  }

  private baueLeiste(): void {
    const knopf = (s: TextSchluessel, taste: string, wert: (() => TextSchluessel | string) | null, weiter: (u: Uebung) => void) => {
      const k = el('button'), v = el('b');
      k.type = 'button';
      k.tabIndex = -1;
      k.append(el('kbd', '', taste), et('span', '', s));
      if (wert) k.append(v);
      // Ohne Fokus, sonst würde die Leertaste den Knopf drücken statt zu springen
      k.addEventListener('pointerdown', (e) => e.preventDefault());
      k.addEventListener('mousedown', (e) => e.preventDefault());
      const male = () => {
        if (!wert || !this.uebung) return;
        const w = wert();
        if (w.endsWith('%')) { v.textContent = w; delete v.dataset.text; } else beschrifte(v, w as TextSchluessel);
      };
      k.addEventListener('click', () => { if (this.uebung) weiter(this.uebung); male(); });
      this.malen.push(male);
      this.leiste.append(k);
      return k;
    };
    const naechster = <T>(liste: readonly T[], jetzt: T): T => liste[(liste.indexOf(jetzt) + 1) % liste.length]!;
    const k = [
      knopf('uebtVerhalten', '1', () => this.uebung!.verhalten, (u) => { u.verhalten = naechster(VERHALTEN, u.verhalten); }),
      knopf('uebtSchaden', '2', () => (this.uebung!.schaden < 0 ? 'steigt' : `${this.uebung!.schaden} %`), (u) => { u.schaden = naechster<number>(SCHAEDEN, u.schaden); }),
      knopf('uebtTempo', '3', () => `${this.uebung!.tempo} %`, (u) => { u.tempo = naechster<number>(TEMPI, u.tempo); }),
      knopf('uebtNeu', 'R', null, () => this.vonVorn()),
    ];
    addEventListener('keydown', (e) => {
      const i = ['Digit1', 'Digit2', 'Digit3', 'KeyR'].indexOf(e.code);
      if (i >= 0 && !e.repeat && !this.offen && !e.ctrlKey && !e.metaKey && !e.altKey && this.wurzel.classList.contains('uebt')) k[i]!.click();
    });
  }
  private readonly malen: (() => void)[] = [];

  uebungsleiste(u: Uebung, vonVorn?: () => void): void {
    this.uebung = u;
    if (vonVorn) this.vonVorn = vonVorn;
    this.malen.forEach((m) => m());
  }

  /** Zeigt ab zwei Treffern am Stück die Kombo an. */
  kombo(u: Uebung): void {
    const t = u.treffer > 1 && u.ruhe < 110 ? `${u.treffer} ${text('treffer')} · ${u.summe} %` : '';
    if (t === this.zaehlt) return;
    this.zaehlt = t;
    this.zaehler.classList.toggle('an', t !== '');
    if (!t) return;
    this.zaehler.textContent = t;
    this.zaehler.animate([{ transform: 'scale(1.35) rotate(-3deg)' }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }

  /** Schaden und Leben. Ändert die Seite nur, wenn sich wirklich etwas getan hat. */
  stand(liste: readonly Stand[]): void {
    liste.forEach((s, i) => {
      const t = this.tafeln[i];
      if (!t) return;
      if (s.prozent !== t.prozent) {
        t.zahl.textContent = `${s.prozent}%`;
        // Weiß über Gold und Rot bis Dunkelrot
        const p = Math.min(1, s.prozent / 150);
        t.zahl.style.color = `hsl(${Math.round(42 - 46 * Math.min(1, p * 1.25))} 100% ${Math.round(94 - 34 * Math.min(1, p * 2) - 8 * Math.max(0, p - 0.5) * 2)}%)`;
        if (s.prozent > t.prozent && t.prozent >= 0) {
          t.zahl.animate([{ transform: 'scale(1.28) rotate(-5deg)' }, { transform: 'scale(0.94) rotate(3deg)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
        }
        t.prozent = s.prozent;
      }
      if (s.leben !== t.stand) {
        [...t.leben.children].forEach((h, n) => h.classList.toggle('weg', n >= s.leben));
        t.el.classList.toggle('aus', s.leben <= 0);
        t.stand = s.leben;
      }
      if ((s.flugWeg ?? 0) !== t.flugWeg) {
        t.flugWeg = s.flugWeg ?? 0;
        const rest = 1 - t.flugWeg / FIGUREN.kai.flug!.voll;
        t.flug.style.setProperty('--rest', rest.toFixed(3));
        t.flug.classList.toggle('an', rest < 1);
        t.flug.classList.toggle('knapp', rest < 0.25);
      }
      if (s.super !== t.super) {
        const voll = s.super >= SUPER.voll, teil = `${((s.super * 100) / SUPER.voll).toFixed(1)}%`;
        for (const e of [t.kraft, t.balken]) { e.style.setProperty('--super', teil); e.classList.toggle('superbereit', voll); }
        t.kraft.textContent = voll ? 'SUPER' : '';
        t.super = s.super;
      }
    });
  }

  private readonly befreiung = el('div', 'befreiung');
  /** Balken über dem, der in den Drachenkrallen hängt: So nah ist er am Freikommen. `ich`: Es ist die eigene Figur, dann mahnt er zum Drücken. */
  befreie(ort: { x: number; y: number } | null, teil: number, ich: boolean): void {
    const b = this.befreiung;
    if (!b.isConnected) { b.append(el('i', '')); this.wurzel.append(b); }
    b.classList.toggle('an', !!ort);
    if (!ort) return;
    b.classList.toggle('ich', ich);
    b.style.left = `${(ort.x * 100).toFixed(2)}%`;
    b.style.top = `${(Math.max(0.21, ort.y) * 100).toFixed(2)}%`;
    b.style.setProperty('--teil', Math.min(1, teil).toFixed(3));
  }

  /** Namensschild über dem Kopf. Ort in Anteilen des Bildschirms. */
  /** Schadensbalken über dem Kopf, so breit wie die Figur. `voll` ist die Prozentzahl, ab der sie hinausfliegt. */
  schadensbalken(i: number, ort: { x: number; y: number; breite: number } | null, prozent: number, voll: number): void {
    const t = this.tafeln[i];
    if (!t) return;
    const sicht = einstellungen.balken;
    t.balken.style.opacity = ort && sicht > 0 ? '1' : '0';
    if (!ort) return;
    // Nur schreiben, was sich ändert: Jede Änderung lässt den Browser neu malen
    if (t.balken.dataset.s !== String(sicht)) {
      t.balken.dataset.s = String(sicht);
      t.balken.style.setProperty('--s', String(sicht));
      t.balken.style.setProperty('--rand', String(Math.min(1, sicht * 1.7)));
    }
    const breite = `${Math.round(Math.max(30, ort.breite * innerWidth) / 2) * 2}px`;
    if (t.balken.style.width !== breite) t.balken.style.width = breite;
    t.balken.style.transform = `translate(${(ort.x * innerWidth).toFixed(1)}px, ${(ort.y * innerHeight).toFixed(1)}px) translate(-50%, -100%)`;
    const a = Math.min(1, prozent / voll);
    if (t.balken.dataset.a === String(a)) return;
    t.balken.dataset.a = String(a);
    t.balken.classList.toggle('voll', a >= 1);
    t.balken.style.setProperty('--voll', `${(a * 100).toFixed(1)}%`);
    // Saftig grün, genau in der Mitte gelb, am Ende knallrot
    const h = a < 0.5 ? 120 - 132 * a : 54 - 108 * (a - 0.5);
    t.balken.style.setProperty('--farbe', `hsl(${Math.round(h)} 100% 50%)`);
  }

  /** Porträts am Rand, kleine Karte und Warnung vor Geschossen. Liefert, wer ein Porträt hat. */
  fernsicht(z: Zustand, b: Omit<Blick, 'farben' | 'bilder'> | null, dt: number): boolean[] {
    if (!b) { this.fern?.leere(); return []; }
    this.fern ??= new Fernsicht(this.kampf);
    const t = this.tafeln.slice(0, b.orte.length);
    return this.fern.zeige(z, { ...b, farben: t.map((q) => q.marke.style.getPropertyValue('--f')), bilder: t.map((q) => q.kopf.style.backgroundImage) }, dt);
  }
  private fern: Fernsicht | null = null;

  marke(i: number, ort: { x: number; y: number } | null): void {
    const m = this.tafeln[i]?.marke;
    if (!m) return;
    m.style.opacity = ort ? '1' : '0';
    if (!ort) return;
    let x = ort.x * innerWidth, y = ort.y * innerHeight - 21, fern = '';
    // Steht jemand außerhalb des Bildes, bleibt das Schild am Rand und zeigt in seine Richtung
    if (ort.x < 0 || ort.x > 1 || ort.y < -0.02 || ort.y > 1.06) {
      const b = m.offsetWidth / 2 + 20, h = m.offsetHeight;
      fern = ort.x < 0 ? 'links' : ort.x > 1 ? 'rechts' : ort.y < 0 ? 'oben' : 'unten';
      x = Math.min(Math.max(x, b), innerWidth - b);
      y = Math.min(Math.max(y, h + 70), innerHeight - 100);
    }
    // Ganz oben im Bild rutscht das Schild ein Stück herunter, statt abgeschnitten zu werden
    y = Math.max(y, m.offsetHeight + 4);
    if (m.dataset.fern !== fern) m.dataset.fern = fern;
    m.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
  }

  /** Große Schrift in der Bildmitte: 3, 2, 1, Los! */
  rufe(t: string, bleibt = false): void {
    if (t === this.rufText) return;
    this.rufText = t;
    this.ruf.textContent = t;
    this.ruf.getAnimations().forEach((a) => a.cancel());
    if (t) this.ruf.animate([{ transform: 'rotate(-4deg) scale(2.2)', opacity: 0 }, { transform: 'rotate(-4deg) scale(1)', opacity: 1, offset: 0.2 }, { transform: 'rotate(-4deg) scale(0.96)', opacity: 1, offset: 0.75 }, { transform: 'rotate(-4deg) scale(0.8)', opacity: bleibt ? 1 : 0 }], { duration: bleibt ? 1200 : 750, fill: 'forwards', easing: 'ease-out' });
  }

  /** Siegerbild mit Knöpfen. */
  geschafft(ueberschrift: TextSchluessel, farbe: string, zeilen: readonly (readonly [readonly TextSchluessel[] | string, string])[], modus: Modus, name = ''): void {
    this.beendePause();
    const lang = [...name].length;
    this.netzHinweis(null);
    this.rufe('');
    const nochmal = et('button', 'haupt', modus === 'online' ? 'zurLobby' : 'nochmal'), titel = et('button', '', 'zumTitel');
    nochmal.type = titel.type = 'button';
    nochmal.addEventListener('click', () => (modus === 'online' ? this.online.zurueck() : this.beiStart(modus)));
    titel.addEventListener('click', () => this.beiTitel());
    const liste = el('dl');
    for (const [a, b] of zeilen) liste.append(typeof a === 'string' ? el('dt', '', a) : et('dt', '', ...a), el('dd', '', b));
    const knoepfe = el('div', 'auswahl');
    knoepfe.append(nochmal, titel);
    if (this.online.rueckblick) {
      const film = et('button', '', 'rueckblick');
      film.type = 'button';
      film.addEventListener('click', this.online.rueckblick);
      knoepfe.append(film);
    }
    this.ende.style.setProperty('--f', farbe);
    this.ende.replaceChildren(name ? el('h2', lang > 16 ? 'sehrlang' : lang > 9 ? 'lang' : '', einsetzen(text(ueberschrift), name)) : et('h2', '', ueberschrift), liste, knoepfe);
    this.wurzel.classList.add('geschafft');
    this.waehleErsten();
  }

  /** Neue Punktzahl für die Rangliste, kommt kurz nach dem Siegerbild vom Server. */
  zeigePunkte([alt, neu]: readonly [number, number]): void {
    const liste = this.ende.querySelector('dl');
    if (!liste || liste.querySelector('.punkte')) return;
    const d = el('dd', `punkte ${neu >= alt ? 'plus' : 'minus'}`, `${neu} (${neu >= alt ? '+' : '−'}${Math.abs(neu - alt)})`);
    liste.append(et('dt', '', 'punkte'), d);
  }

  fehler(): void {
    beschrifte(this.start, 'fehler');
    this.titel.classList.add('fehler');
  }

  /** Im Kampf das Pausemenü, sonst gleich die Einstellungen. */
  oeffne(): void {
    if (this.offen) return;
    this.offen = true;
    if (this.kaempftGerade) this.zeigePause();
    else this.zeigeEinstellungen();
  }

  private zeigePause(): void {
    const online = this.modus === 'online';
    this.pause.classList.toggle('imNetz', online);
    beschrifte(this.pause.querySelector('h2')!, online ? 'pauseOnline' : 'pause');
    this.pause.showModal();
  }

  /** Kampf vorbei oder Titelbild: Nichts von der Pause darf darüber liegen bleiben. */
  private beendePause(): void {
    if (this.pause.open) this.pause.close();
    if (this.zurPause) { this.zurPause = false; this.menue.close(); }
  }

  /** Ohne `seite` mit beiden Reitern, aus der Pause heraus nur die eine gewünschte Seite. */
  private zeigeEinstellungen(seite?: 0 | 1): void {
    this.zurPause = seite !== undefined;
    this.zeigeSeite(seite ?? 0, seite !== undefined);
    this.pause.close();
    this.tastenWahl.value = this.geraet === 'tastatur' && this.modus === 'zwei' && this.wurzel.classList.contains('spielt') ? 'links' : this.geraet;
    this.zeigeZuege();
    this.menue.showModal();
  }

  schliesse(): void { this.menue.close(); }
  schliessePause(): void { this.pause.close(); }

  private probeEnde = 0;
  /** Beim Einstellen der Tasten wird das Menü kurz durchsichtig, damit man sie gleich sieht. */
  private probe(regler: HTMLElement): void {
    const zeile = regler.closest('.zeile');
    this.menue.querySelectorAll('.zeile.jetzt').forEach((z) => { if (z !== zeile) z.classList.remove('jetzt'); });
    zeile?.classList.add('jetzt');
    this.wurzel.classList.add('probe');
    clearTimeout(this.probeEnde);
    this.probeEnde = window.setTimeout(() => {
      this.wurzel.classList.remove('probe');
      zeile?.classList.remove('jetzt');
    }, 1100);
  }

  /** Wo Stick oder Digipad sitzen und wie man sie versetzt, kommt aus `eingabe/touch.ts`. */
  stickplatz: { ort(): { x: number; y: number }; versetze(x: number, y: number): void } | null = null;
  /** Stick oder Digipad wählen und mit dem Finger an die richtige Stelle ziehen. Das Menü ist so lange unsichtbar. */
  private verschiebe(): void {
    const d = el('dialog', 'verschieben'), kasten = el('div', 'kasten'), wahl = el('div', 'wahl'), fuss = el('div', 'fuss');
    const arten = ([['stick', false], ['digipad', true]] as const).map(([s, digipad]) => {
      const k = et('button', '', s);
      k.type = 'button';
      k.addEventListener('click', () => { aendere({ digipad }); male(); });
      wahl.append(k);
      return [k, digipad] as const;
    });
    const male = () => arten.forEach(([k, digipad]) => k.setAttribute('aria-pressed', String(einstellungen.digipad === digipad)));
    male();
    const zurueck = et('button', '', 'platzZurueck'), fertig = et('button', 'haupt', 'fertig');
    zurueck.type = fertig.type = 'button';
    zurueck.addEventListener('click', () => aendere(STICK_VORGABE));
    fertig.addEventListener('click', () => d.close());
    fuss.append(zurueck, fertig);
    kasten.append(et('p', '', 'zieheHin'), wahl, fuss);
    d.append(kasten, zurueckKnopf(() => d.close()));
    let griff: { id: number; dx: number; dy: number } | null = null;
    d.addEventListener('pointerdown', (e) => {
      // Mitten auf dem Steuerkreuz anfassen oder daneben tippen: Dann springt es unter den Finger
      if (griff || !this.stickplatz || (e.target as HTMLElement).closest('.kasten, .zurueckknopf')) return;
      const { x, y } = this.stickplatz.ort(), nah = Math.hypot(e.clientX - x, e.clientY - y) < 80;
      if (!nah && (e.clientX > innerWidth / 2) !== einstellungen.gespiegelt) return;
      griff = { id: e.pointerId, dx: nah ? x - e.clientX : 0, dy: nah ? y - e.clientY : 0 };
      d.setPointerCapture(e.pointerId);
      this.stickplatz.versetze(e.clientX + griff.dx, e.clientY + griff.dy);
    });
    d.addEventListener('pointermove', (e) => { if (griff?.id === e.pointerId) this.stickplatz?.versetze(e.clientX + griff.dx, e.clientY + griff.dy); });
    for (const n of ['pointerup', 'pointercancel'] as const) d.addEventListener(n, (e) => { if (griff?.id === e.pointerId) griff = null; });
    d.addEventListener('close', (e) => { e.stopPropagation(); d.remove(); this.wurzel.classList.remove('versetzt'); });
    this.wurzel.append(d);
    this.wurzel.classList.add('versetzt');
    d.showModal();
  }

  private readonly rate = el('div', 'rate');
  private rateZeit = 0;
  private rateZahl = 0;
  private rateLang = 0;
  /** Bildrate der letzten Sekunde, dazu das langsamste Bild und die Auflösung. */
  bildrate(dt: number, info: () => string): void {
    if (!einstellungen.bildrate) { if (this.rate.isConnected) this.rate.remove(); return; }
    if (!this.rate.isConnected) this.wurzel.append(this.rate);
    this.rateZeit += dt;
    this.rateZahl++;
    this.rateLang = Math.max(this.rateLang, dt);
    if (this.rateZeit < 1) return;
    this.rate.textContent = `${Math.round(this.rateZahl / this.rateZeit)} ${text('bilder')} · ${text('langsamste')} ${Math.round(this.rateLang * 1000)} ms · ${info()}`;
    this.rateZeit = this.rateZahl = this.rateLang = 0;
  }

  /** Übersetzt der Browser trotz Sperre mit, hilft die Sprachwahl nicht. Dann sagt das Spiel, woran es liegt. */
  private achteAufUebersetzer(wurzel: HTMLElement): void {
    let davor = false;
    const uhr = setInterval(() => {
      const jetzt = fremdUebersetzt();
      if (jetzt && davor) {
        clearInterval(uhr);
        const h = el('div', 'uebersetzer');
        const zu = el('button', '', 'OK');
        zu.type = 'button';
        zu.addEventListener('click', () => h.remove());
        // Absichtlich ohne Texttabelle und in beiden Sprachen: Hier greift der Übersetzer ja gerade ein
        h.append(
          el('p', '', 'Your browser is translating this game. Open its translate menu and choose “Show original”, then “Never translate this site”.'),
          el('p', '', 'Dein Browser übersetzt das Spiel selbst. Wähle in seinem Übersetzen-Menü „Original anzeigen“ und „Diese Website nie übersetzen“.'),
          zu,
        );
        (this.menue.open ? this.menue : wurzel).append(h);
      }
      davor = jetzt;
    }, 1500);
  }

  /** Deine Figur (0) oder die des Gegners (1). */
  private kaempft(i: 0 | 1): Wahl {
    if (this.modus === 'zuschauen' && this.wurzel.classList.contains('spielt')) return this.paar[i]!;
    const online = this.modus === 'online' && this.wurzel.classList.contains('spielt');
    return online ? (i ? this.paar.find((_, n) => n !== this.ich)! : this.paar[this.ich]!) : einstellungen.figuren[i]!;
  }

  private zeigeZuege(): void {
    const g = this.tastenWahl.value as Geraet;
    beschrifte(this.werSpielt, baueAnleitung(this.zuege, this.kaempft(g === 'rechts' ? 1 : 0), this.kaempft(g === 'rechts' ? 0 : 1), g, einstellungen.kombosImmer, () => {
      aendere({ kombosImmer: !einstellungen.kombosImmer });
      this.zeigeZuege();
      this.zuege.querySelector<HTMLElement>('.schalter')?.focus();
    }));
  }

  private bauePause(): void {
    const p = this.pause, knopf = (klasse: string, s: TextSchluessel, tu: () => void) => {
      const k = et('button', klasse, s);
      k.type = 'button';
      k.addEventListener('click', tu);
      return k;
    };
    const weiter = () => p.close(), wahl = el('div', 'pausewahl');
    wahl.append(
      knopf('haupt weiter', 'schliessen', weiter),
      knopf('angriffe', 'reiterZuege', () => this.zeigeEinstellungen(1)),
      knopf('optionen', 'einstellungen', () => this.zeigeEinstellungen(0)),
      knopf('neustart', 'neuStarten', () => { p.close(); this.neuStarten(); }),
      knopf('hauptmenue', 'hauptmenue', () => { p.close(); this.beiTitel(); }),
    );
    p.append(et('h2', '', 'pause'), et('p', 'hilfe', 'pauseLaeuft'), wahl, zurueckKnopf(weiter));
    p.addEventListener('close', () => this.zugemacht());
  }

  /** Der Browser meldet das Schließen erst später, dann kann schon das nächste Fenster offen sein. */
  private zugemacht(): void {
    if (this.pause.open || this.menue.open) return;
    this.offen = false;
    // Sonst drückt die Leertaste im Kampf den Menüknopf, der den Fokus zurückbekommt
    if (this.kaempftGerade) (document.activeElement as HTMLElement | null)?.blur();
  }

  private baueMenue(beiQualitaet: () => void): void {
    const m = this.menue;
    const allgemein = el('div', 'reiter'), anleitung = el('div', 'reiter'), reiter = el('div', 'reiterwahl');
    reiter.setAttribute('role', 'tablist');
    const seiten = [['reiterAllgemein', allgemein], ['reiterZuege', anleitung]] as const;
    const knoepfe = seiten.map(([s], i) => {
      const k = et('button', '', s);
      k.type = 'button';
      k.setAttribute('role', 'tab');
      k.addEventListener('click', () => zeige(i));
      return k;
    });
    const zeige = (n: number) => {
      seiten.forEach(([, e], i) => { e.hidden = i !== n; knoepfe[i]!.setAttribute('aria-selected', String(i === n)); });
      m.scrollTop = 0;
    };
    reiter.append(...knoepfe);
    zeige(0);
    const kopf = et('h2', '', 'einstellungen');
    let gezeigt = 0;
    knoepfe.forEach((k, i) => k.addEventListener('click', () => { gezeigt = i; }));
    this.zeigeSeite = (n, einzeln) => {
      reiter.hidden = einzeln;
      m.classList.toggle('nurZuege', einzeln && n === 1);
      beschrifte(kopf, einzeln && n ? 'reiterZuege' : 'einstellungen');
      zeige(einzeln ? n : gezeigt);
    };
    m.append(kopf, reiter, allgemein, anleitung);
    const zeile = (s: TextSchluessel, ...kinder: HTMLElement[]) => {
      const l = el('label', 'zeile');
      l.append(et('span', '', s), ...kinder);
      allgemein.append(l);
    };
    const sprache = el('select', 'sprache');
    for (const [wert, name] of [['de', 'Deutsch'], ['en', 'English']] as const) {
      const o = el('option', '', name);
      o.value = wert;
      o.selected = einstellungen.sprache === wert;
      sprache.append(o);
    }
    sprache.addEventListener('change', () => {
      aendere({ sprache: sprache.value === 'en' ? 'en' : 'de' });
      uebersetze();
    });
    zeile('sprache', sprache);
    const wahl = el('select');
    for (const q of ['auto', 'niedrig', 'mittel', 'hoch', 'sehrhoch'] as const) {
      const o = et('option', '', q);
      o.value = q;
      o.selected = einstellungen.qualitaet === q;
      wahl.append(o);
    }
    wahl.addEventListener('change', () => {
      aendere({ qualitaet: wahl.value as typeof einstellungen.qualitaet });
      beiQualitaet();
    });
    zeile('qualitaet', wahl);
    const haken = (s: TextSchluessel, k: 'ruhig' | 'gespiegelt' | 'bildrate' | 'wind' | 'fernkarte') => {
      const h = el('input');
      h.type = 'checkbox';
      h.checked = einstellungen[k];
      h.addEventListener('change', () => { aendere({ [k]: h.checked }); if (k === 'gespiegelt') this.probe(h); });
      zeile(s, h);
    };
    const regler = (s: TextSchluessel, k: 'knopfGroesse' | 'knopfDeckkraft' | 'balken' | 'musikLaut' | 'geraeuschLaut', min: number, max: number) => {
      const r = el('input');
      Object.assign(r, { type: 'range', min: String(min), max: String(max), step: '0.05' });
      r.value = String(einstellungen[k]);
      r.addEventListener('input', () => { aendere({ [k]: Number(r.value) }); if (k.startsWith('knopf')) this.probe(r); });
      if (k === 'geraeuschLaut') r.addEventListener('change', () => ton.spiele('mittel0'));
      zeile(s, r);
    };
    regler('musikLaut', 'musikLaut', 0, 1);
    regler('geraeuschLaut', 'geraeuschLaut', 0, 1);
    haken('wind', 'wind');
    haken('ruhig', 'ruhig');
    regler('balken', 'balken', 0, 1);
    regler('knopfGroesse', 'knopfGroesse', 0.9, 1.5);
    regler('knopfDeckkraft', 'knopfDeckkraft', 0.2, 1);
    const platz = et('button', '', 'verschieben');
    platz.type = 'button';
    platz.addEventListener('click', () => this.verschiebe());
    zeile('stickOderPad', platz);
    haken('gespiegelt', 'gespiegelt');
    haken('fernkarte', 'fernkarte');
    haken('bildrate', 'bildrate');
    for (const g of GERAETE) {
      const o = et('option', '', g);
      o.value = g;
      this.tastenWahl.append(o);
    }
    this.tastenWahl.addEventListener('change', () => this.zeigeZuege());
    const fuer = el('label', 'zeile');
    this.tastenWahl.dataset.label = 'tastenFuer';
    fuer.append(this.werSpielt, this.tastenWahl);
    anleitung.append(fuer, this.zuege);
    const fuss = el('div', 'fuss');
    // Bild und Name sucht man in den Optionen, sie stehen beim Konto neben der Rangliste
    const profil = et('button', 'nurTitel', 'meinProfil');
    profil.type = 'button';
    // Erst wenn das Fenster wirklich zu ist, sonst gilt das nächste gleich wieder als geschlossen
    const danach = (tu: () => void) => () => { m.addEventListener('close', tu, { once: true }); this.schliesse(); };
    profil.addEventListener('click', danach(() => this.oeffneRangliste()));
    const raus = et('button', 'nurTitel verlassen', 'verlassen');
    raus.type = 'button';
    raus.addEventListener('click', danach(() => verlasse(this.wurzel, { offen: (an) => { this.offen = an; }, raus: () => this.online.ruhe(true), zurueck: () => this.online.ruhe(false) })));
    fuss.append(raus, profil);
    const recht = et('button', 'nurTitel', 'lizenzen');
    recht.type = 'button';
    recht.addEventListener('click', () => void window.open('./lizenzen.txt', '_blank', 'noopener'));
    fuss.append(recht);
    if ('requestFullscreen' in document.documentElement) {
      const v = et('button', '', 'vollbild');
      v.type = 'button';
      v.addEventListener('click', () => void vollbild(true));
      fuss.append(v);
    }
    m.append(fuss, zurueckKnopf(() => this.schliesse()));
    m.addEventListener('close', () => {
      if (this.zurPause && this.kaempftGerade) { this.zurPause = false; this.zeigePause(); } else this.zugemacht();
    });
  }
}

export async function vollbild(wechseln = false): Promise<void> {
  try {
    if (document.fullscreenElement) {
      if (wechseln) await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    await (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.('landscape');
  } catch {
    // Auf dem iPhone und manchen PCs nicht möglich. Das Spiel läuft trotzdem.
  }
}
