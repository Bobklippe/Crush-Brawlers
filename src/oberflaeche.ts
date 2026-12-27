import { aendere, einstellungen, STAERKEN, WAHL, type Wahl } from './einstellungen';
import { SERVER } from './netz/adresse';
import bildTilda from './bild/bildnis-tilda.webp';
import bildTilda2 from './bild/bildnis-tilda2.webp';
import bildOnno from './bild/bildnis-onno.webp';
import bildOnno2 from './bild/bildnis-onno2.webp';
import { ANLEITUNGEN, baueAnleitung, GERAETE, type Geraet } from './anleitung';
import { SCHAEDEN, TEMPI, VERHALTEN, type Uebung } from './regeln/uebung';
import { beschrifte, fremdUebersetzt, text, uebersetze, type TextSchluessel } from './texte';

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

const BILDNIS = { tilda: [bildTilda, bildTilda2], onno: [bildOnno, bildOnno2] } as const;

export type Modus = 'computer' | 'zwei' | 'ueben' | 'online';

/** Was der Warteraum zeigt. */
export interface RaumStand { link: string; hinweis: TextSchluessel; da: boolean; bereit: boolean; kannBereit: boolean; andere: Wahl | null }
/** Was man im Warteraum tun kann. */
export interface RaumTaten { oeffne(): void; figur(): void; bereit(an: boolean): void; verlasse(): void }

/** Werte für die Anzeige unten im Bild. */
export interface Stand { prozent: number; leben: number }

interface Tafel { el: HTMLElement; zahl: HTMLElement; leben: HTMLElement; name: HTMLElement; marke: HTMLElement; balken: HTMLElement; prozent: number; stand: number }

const HERZ = '<svg viewBox="0 0 32 32"><path d="M4 18L16 6l12 12h-4v8H8v-8z"/></svg>';

export class Oberflaeche {
  private readonly wahl = el('div', 'auswahl');
  /** Leicht, Mittel, Schwer: kommt nach „Gegen den Computer“. */
  private readonly staerke = el('div', 'auswahl staerke');
  /** Wer kämpft mit wem? Letzter Schritt vor jeder Runde. */
  private readonly besetzung = el('div', 'auswahl besetzung');
  private readonly karten: HTMLButtonElement[][] = [];
  private readonly gegenName = el('span', 'seite');
  private readonly deinName = el('span', 'seite');
  /** Warteraum für das Spiel über einen Link. */
  private readonly raum = el('div', 'auswahl raum');
  private readonly raumText = el('p', 'hinweis');
  private readonly raumLink = el('div', 'einladung');
  private readonly raumBereit = et('button', 'kampflos', 'bereit');
  private readonly raumKarten: HTMLButtonElement[] = [];
  private readonly raumAndere = el('div', 'seite t2');
  private raumStand: RaumStand | null = null;
  private readonly netz = el('p', 'netz');
  taten: RaumTaten | null = null;
  /** Wer gerade kämpft. Online ist das nicht dasselbe wie die gespeicherte Wahl. */
  private paar: readonly [Wahl, Wahl] = einstellungen.figuren;
  private ich = 0;
  private schritt: 'modus' | 'staerke' | 'figuren' | 'raum' = 'modus';
  private naechster: Modus = 'ueben';
  private readonly kampf = el('div', 'kampf');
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
  private readonly menue = el('dialog', 'menue');
  private readonly zuege = el('div', 'reiter');
  private readonly tastenWahl = el('select', 'geraet');
  private readonly werSpielt = el('span', 'wer');
  private modus: Modus = 'ueben';
  /** Womit zuletzt gespielt wurde. Danach richtet sich die Anleitung. */
  geraet: 'tastatur' | 'controller' | 'finger' = matchMedia('(pointer: coarse)').matches ? 'finger' : 'tastatur';
  offen = false;

  constructor(private readonly wurzel: HTMLElement, beiQualitaet: () => void, private readonly beiStart: (m: Modus) => void, private readonly beiTitel: () => void) {
    const [a = '', b = ''] = text('titel').split(' ');
    const logo = el('h1');
    logo.append(el('span', 'zeile', a), el('span', 'zeile zwei', b));
    const lade = el('div', 'balken');
    lade.append(this.balken);
    beschrifte(this.start, 'laedt');
    for (const [m, s] of [['computer', 'modusComputer'], ['zwei', 'modusZwei'], ['ueben', 'modusUeben']] as const) {
      const k = et('button', m, s);
      k.type = 'button';
      k.addEventListener('click', () => (m === 'computer' ? this.zeige('staerke') : this.waehleFiguren(m)));
      this.wahl.append(k);
    }
    if (SERVER) {
      const k = et('button', 'online', 'modusOnline');
      k.type = 'button';
      k.addEventListener('click', () => this.taten?.oeffne());
      this.wahl.firstElementChild!.after(k);
    }
    this.baueRaum();
    for (const s of STAERKEN) {
      const k = et('button', s, s);
      k.type = 'button';
      k.addEventListener('click', () => { aendere({ gegner: s }); this.waehleFiguren('computer'); });
      this.staerke.append(k);
    }
    const zurueck = et('button', 'zurueck', 'zurueck');
    zurueck.type = 'button';
    zurueck.addEventListener('click', () => this.zeige('modus'));
    this.staerke.append(zurueck);
    this.baueBesetzung();
    this.staerke.setAttribute('role', 'group');
    this.staerke.dataset.label = 'gegner';
    this.titel.append(logo, et('p', 'unter', 'untertitel'), et('p', 'unter frage', 'gegner'), this.start, lade, this.wahl, this.staerke, et('p', 'unter figurfrage', 'figurfrage'), this.besetzung, et('p', 'unter raumfrage', 'onlineTitel'), this.raum);
    this.tafeln = [0, 1].map((i) => {
      const t = el('div', `tafel t${i + 1}`);
      const bild = el('i', 'bildnis'), name = el('span', 'name'), zahl = el('b', 'zahl', '0%'), leben = el('span', 'leben');
      leben.innerHTML = HERZ.repeat(3);
      t.append(bild, name, zahl, leben);
      this.kampf.append(t);
      const marke = el('div', `marke t${i + 1}`);
      const balken = el('div', 'schadensbalken');
      this.kampf.append(balken, marke);
      return { el: t, zahl, leben, name, marke, balken, prozent: -1, stand: -1 };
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
    this.baueLeiste();
    wurzel.append(this.titel, this.kampf, this.leiste, this.zaehler, this.ruf, this.netz, this.ende, rad, this.menue, drehen);
    uebersetze();
    this.achteAufUebersetzer(wurzel);
    // Pfeiltasten wandern durch die Knöpfe, Leertaste drückt
    addEventListener('keydown', (e) => {
      if (this.offen || !this.knoepfe().length || e.ctrlKey || e.altKey || e.metaKey) return;
      const r = ['ArrowRight', 'ArrowDown', 'KeyD', 'KeyS'].includes(e.code) ? 1 : ['ArrowLeft', 'ArrowUp', 'KeyA', 'KeyW'].includes(e.code) ? -1 : 0;
      if (e.code === 'Escape' && this.schritt !== 'modus') this.zurueck();
      else if (r) this.wandere(r);
      else if (['Space', 'Enter', 'NumpadEnter'].includes(e.code) && !(document.activeElement instanceof HTMLButtonElement && document.activeElement.classList.contains('rad'))) { if (!e.repeat) this.druecke(); }
      else return;
      e.preventDefault();
    });
  }

  fortschritt(t: number): void { this.balken.style.transform = `scaleX(${t})`; }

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
    const wo = !w.contains('spielt') ? ({ modus: this.wahl, staerke: this.staerke, figuren: this.besetzung, raum: this.raum })[this.schritt] : w.contains('geschafft') ? this.ende : null;
    return wo ? [...wo.querySelectorAll('button')].filter((b) => b.offsetParent !== null) : [];
  }
  get waehlt(): boolean { return this.knoepfe().length > 0; }
  private waehleErsten(): void { this.knoepfe()[0]?.focus({ preventScroll: true }); }

  /** Vor dem Kampf gegen den Computer: Wie stark soll er sein? */
  private zeige(s: 'modus' | 'staerke' | 'figuren' | 'raum'): void {
    this.schritt = s;
    this.titel.classList.toggle('waehlt', s === 'staerke');
    this.titel.classList.toggle('besetzt', s === 'figuren');
    this.titel.classList.toggle('imRaum', s === 'raum');
    if (s === 'staerke') this.staerke.querySelector<HTMLElement>(`.${einstellungen.gegner}`)?.focus({ preventScroll: true });
    else if (s === 'figuren') this.besetzung.querySelector<HTMLElement>('.kampflos')?.focus({ preventScroll: true });
    else this.waehleErsten();
  }
  private baueRaum(): void {
    const teilen = et('button', 'teilen', 'linkTeilen'), adresse = el('span', 'adresse');
    teilen.type = this.raumBereit.type = 'button';
    teilen.addEventListener('click', () => {
      const url = this.raumStand?.link ?? '';
      const kopiere = () => navigator.clipboard.writeText(url).then(() => { beschrifte(teilen, 'kopiert'); setTimeout(() => beschrifte(teilen, 'linkTeilen'), 1600); }, () => getSelection()?.selectAllChildren(adresse));
      if (matchMedia('(pointer: coarse)').matches && 'share' in navigator) navigator.share({ title: text('titel'), url }).catch((e: Error) => { if (e.name !== 'AbortError') void kopiere(); });
      else void kopiere();
    });
    this.raumLink.append(adresse, teilen);
    const meine = el('div', 'seite t1');
    meine.append(et('span', 'seite', 'deineFigur'));
    for (const f of WAHL) {
      const k = el('button', `karte ${f}`);
      k.type = 'button';
      k.append(el('i'), et('span', '', ANLEITUNGEN[f].kurz));
      k.querySelector('i')!.style.backgroundImage = `url(${BILDNIS[f][0]})`;
      k.addEventListener('click', () => {
        if (this.raumStand?.bereit) return;
        aendere({ figuren: [f, einstellungen.figuren[1]] });
        this.maleRaum();
        this.taten?.figur();
      });
      this.raumKarten.push(k);
      meine.append(k);
    }
    this.raumBereit.addEventListener('click', () => this.taten?.bereit(!this.raumStand?.bereit));
    const zurueck = et('button', 'zurueck', 'zurueck');
    zurueck.type = 'button';
    zurueck.addEventListener('click', () => this.zurueck());
    const unten = el('div', 'unten');
    unten.append(this.raumBereit, zurueck);
    this.raum.append(this.raumText, this.raumLink, meine, this.raumAndere, unten);
  }

  /** Warteraum zeigen oder auffrischen. */
  zeigeRaum(s: RaumStand): void {
    this.raumStand = s;
    this.maleRaum();
    if (this.schritt === 'raum') return;
    this.zeige('raum');
    (s.da ? this.raumBereit : this.raumLink.querySelector('button'))?.focus({ preventScroll: true });
  }
  private maleRaum(): void {
    const s = this.raumStand;
    if (!s) return;
    beschrifte(this.raumText, s.hinweis);
    this.raumLink.hidden = s.da || !s.link;
    this.raumLink.querySelector('.adresse')!.textContent = s.link.replace(/^https?:\/\//, '');
    this.raumKarten.forEach((k, i) => k.setAttribute('aria-pressed', String(einstellungen.figuren[0] === WAHL[i])));
    this.raumAndere.hidden = !s.da || !s.andere;
    if (s.andere) {
      const k = el('div', 'karte');
      k.setAttribute('aria-pressed', 'true');
      const bild = el('i');
      bild.style.backgroundImage = `url(${BILDNIS[s.andere][s.andere === einstellungen.figuren[0] ? 1 : 0]})`;
      k.append(bild, et('span', '', ANLEITUNGEN[s.andere].kurz));
      this.raumAndere.replaceChildren(et('span', 'seite', 'gegenspieler'), k);
    }
    this.raumBereit.hidden = !s.da;
    this.raumBereit.disabled = !s.kannBereit;
    beschrifte(this.raumBereit, s.bereit ? 'dochNicht' : 'bereit');
  }

  /** Hinweis mitten im Online-Kampf, zum Beispiel wenn die Leitung hakt. */
  netzHinweis(s: TextSchluessel | null): void {
    if ((this.netz.dataset.text ?? '') === (s ?? '')) return;
    if (s) beschrifte(this.netz, s); else this.netz.dataset.text = '';
    this.netz.classList.toggle('an', s !== null);
  }

  private zurueck(): void { if (this.schritt === 'raum') this.taten?.verlasse(); this.zeige(this.schritt === 'figuren' && this.naechster === 'computer' ? 'staerke' : 'modus'); }

  private waehleFiguren(m: Modus): void {
    this.naechster = m;
    beschrifte(this.deinName, m === 'zwei' ? 'spieler1' : 'du');
    beschrifte(this.gegenName, m === 'zwei' ? 'spieler2' : m === 'ueben' ? 'uebungsfigur' : 'computer');
    this.maleKarten();
    this.zeige('figuren');
  }

  private baueBesetzung(): void {
    for (const seite of [0, 1]) {
      const g = el('div', `seite t${seite + 1}`);
      g.append(seite ? this.gegenName : this.deinName);
      this.karten.push(WAHL.map((f) => {
        const k = el('button', `karte ${f}`);
        k.type = 'button';
        k.append(el('i'), et('span', '', ANLEITUNGEN[f].kurz));
        k.addEventListener('click', () => {
          const neu: typeof einstellungen.figuren = [...einstellungen.figuren];
          neu[seite] = f;
          aendere({ figuren: neu });
          this.maleKarten();
        });
        g.append(k);
        return k;
      }));
      this.besetzung.append(g);
    }
    const los = et('button', 'kampflos', 'kampflos'), zurueck = et('button', 'zurueck', 'zurueck');
    los.type = zurueck.type = 'button';
    los.addEventListener('click', () => this.beiStart(this.naechster));
    zurueck.addEventListener('click', () => this.zurueck());
    const unten = el('div', 'unten');
    unten.append(los, zurueck);
    this.besetzung.append(unten);
  }
  private maleKarten(): void {
    this.karten.forEach((s, i) => s.forEach((k, n) => {
      const f = WAHL[n]!;
      k.setAttribute('aria-pressed', String(einstellungen.figuren[i] === f));
      k.querySelector('i')!.style.backgroundImage = `url(${this.bildnis(i, f)})`;
    }));
  }
  /** Spielen beide dieselbe Figur, hat die zweite andere Farben. */
  private bildnis(i: number, f = einstellungen.figuren[i]!, erste = einstellungen.figuren[0]): string { return BILDNIS[f][i === 1 && erste === f ? 1 : 0]; }

  wandere(r: number): void {
    const k = this.knoepfe();
    const i = k.indexOf(document.activeElement as HTMLButtonElement);
    k[i < 0 ? 0 : (i + r + k.length) % k.length]?.focus({ preventScroll: true });
  }

  druecke(): void {
    const k = this.knoepfe();
    (k.find((b) => b === document.activeElement) ?? k[0])?.click();
  }

  spielt(modus: Modus, paar: readonly [Wahl, Wahl] = einstellungen.figuren, ich = 0): void {
    this.modus = modus;
    this.paar = paar;
    this.ich = ich;
    this.netzHinweis(null);
    (document.activeElement as HTMLElement | null)?.blur();
    const w = this.wurzel.classList;
    w.add('spielt');
    w.remove('geschafft');
    w.add('mitKampf');
    w.toggle('uebt', modus === 'ueben');
    const namen = modus === 'online' ? (ich ? (['gegenspieler', 'du'] as const) : (['du', 'gegenspieler'] as const)) : modus === 'zwei' ? (['spieler1', 'spieler2'] as const) : modus === 'ueben' ? (['du', 'uebungsfigur'] as const) : (['du', 'computer'] as const);
    this.tafeln.forEach((t, i) => {
      beschrifte(t.name, namen[i] === 'computer' ? einstellungen.gegner : namen[i]!);
      beschrifte(t.marke, namen[i]!);
      t.prozent = t.stand = -1;
      t.el.querySelector<HTMLElement>('.bildnis')!.style.backgroundImage = `url(${this.bildnis(i, paar[i]!, paar[0])})`;
    });
    this.rufe('');
  }

  zeigeTitel(): void {
    this.wurzel.classList.remove('spielt', 'geschafft', 'mitKampf', 'uebt');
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
    });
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

  marke(i: number, ort: { x: number; y: number } | null): void {
    const m = this.tafeln[i]?.marke;
    if (!m) return;
    m.style.opacity = ort ? '1' : '0';
    if (ort) m.style.transform = `translate(${(ort.x * innerWidth).toFixed(1)}px, ${(ort.y * innerHeight).toFixed(1)}px) translate(-50%, -100%) translateY(-21px)`;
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
  geschafft(ueberschrift: TextSchluessel, sieger: number, zeilen: readonly (readonly [readonly TextSchluessel[], string])[], modus: Modus, revanche = true): void {
    this.netzHinweis(null);
    this.rufe('');
    const nochmal = et('button', 'haupt', 'nochmal'), titel = et('button', '', 'zumTitel');
    nochmal.type = titel.type = 'button';
    nochmal.addEventListener('click', () => {
      if (modus !== 'online') return this.beiStart(modus);
      nochmal.disabled = true;
      beschrifte(nochmal, 'revancheWartet');
      titel.focus({ preventScroll: true });
      this.taten?.bereit(true);
    });
    titel.addEventListener('click', () => this.beiTitel());
    const liste = el('dl');
    for (const [a, b] of zeilen) liste.append(et('dt', '', ...a), el('dd', '', b));
    const knoepfe = el('div', 'auswahl');
    if (revanche) knoepfe.append(nochmal);
    knoepfe.append(titel);
    this.ende.className = `ende t${sieger + 1}`;
    this.ende.replaceChildren(et('h2', '', ueberschrift), liste, knoepfe);
    this.wurzel.classList.add('geschafft');
    this.waehleErsten();
  }

  /** Nach dem Kampf ist der andere weg: keine Revanche mehr. */
  ohneRevanche(): void { this.ende.querySelector('.auswahl .haupt')?.remove(); }

  fehler(): void {
    beschrifte(this.start, 'fehler');
    this.titel.classList.add('fehler');
  }

  oeffne(): void {
    if (this.offen) return;
    this.offen = true;
    this.tastenWahl.value = this.geraet === 'tastatur' && this.modus === 'zwei' && this.wurzel.classList.contains('spielt') ? 'links' : this.geraet;
    this.zeigeZuege();
    this.menue.showModal();
  }

  schliesse(): void { this.menue.close(); }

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
    const online = this.modus === 'online' && this.wurzel.classList.contains('spielt');
    return online ? this.paar[i ^ this.ich]! : einstellungen.figuren[i]!;
  }

  private zeigeZuege(): void {
    const g = this.tastenWahl.value as Geraet;
    beschrifte(this.werSpielt, baueAnleitung(this.zuege, this.kaempft(g === 'rechts' ? 1 : 0), this.kaempft(g === 'rechts' ? 0 : 1), g, einstellungen.kombosImmer, () => {
      aendere({ kombosImmer: !einstellungen.kombosImmer });
      this.zeigeZuege();
      this.zuege.querySelector<HTMLElement>('.schalter')?.focus();
    }));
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
    m.append(et('h2', '', 'einstellungen'), reiter, allgemein, anleitung);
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
    for (const q of ['auto', 'niedrig', 'mittel', 'hoch'] as const) {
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
    const haken = (s: TextSchluessel, k: 'ruhig' | 'gespiegelt' | 'bildrate') => {
      const h = el('input');
      h.type = 'checkbox';
      h.checked = einstellungen[k];
      h.addEventListener('change', () => { aendere({ [k]: h.checked }); if (k === 'gespiegelt') this.probe(h); });
      zeile(s, h);
    };
    haken('ruhig', 'ruhig');
    const regler = (s: TextSchluessel, k: 'knopfGroesse' | 'knopfDeckkraft' | 'balken', min: number, max: number) => {
      const r = el('input');
      Object.assign(r, { type: 'range', min: String(min), max: String(max), step: '0.05' });
      r.value = String(einstellungen[k]);
      r.addEventListener('input', () => { aendere({ [k]: Number(r.value) }); if (k !== 'balken') this.probe(r); });
      zeile(s, r);
    };
    regler('balken', 'balken', 0, 1);
    regler('knopfGroesse', 'knopfGroesse', 0.9, 1.5);
    regler('knopfDeckkraft', 'knopfDeckkraft', 0.2, 1);
    haken('gespiegelt', 'gespiegelt');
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
    const raus = et('button', 'nurSpiel', 'zumTitel');
    raus.type = 'button';
    raus.addEventListener('click', () => { this.schliesse(); this.beiTitel(); });
    fuss.append(raus);
    if ('requestFullscreen' in document.documentElement) {
      const v = et('button', '', 'vollbild');
      v.type = 'button';
      v.addEventListener('click', () => void vollbild(true));
      fuss.append(v);
    }
    const zu = et('button', 'haupt', 'schliessen');
    zu.type = 'button';
    zu.addEventListener('click', () => this.schliesse());
    fuss.append(zu);
    m.append(fuss);
    m.addEventListener('close', () => { this.offen = false; });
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
