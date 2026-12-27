import { aendere, einstellungen, STAERKEN } from './einstellungen';
import { baueAnleitung, GERAETE, type FigurName, type Geraet } from './anleitung';
import { beschrifte, text, uebersetze, type TextSchluessel } from './texte';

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

export type Modus = 'computer' | 'zwei' | 'ueben';

/** Werte für die Anzeige unten im Bild. */
export interface Stand { prozent: number; leben: number }

interface Tafel { el: HTMLElement; zahl: HTMLElement; leben: HTMLElement; name: HTMLElement; marke: HTMLElement; balken: HTMLElement; prozent: number; stand: number }

const HERZ = '<svg viewBox="0 0 32 32"><path d="M4 18L16 6l12 12h-4v8H8v-8z"/></svg>';

export class Oberflaeche {
  private readonly wahl = el('div', 'auswahl');
  /** Leicht, Mittel, Schwer: kommt nach „Gegen den Computer“. */
  private readonly staerke = el('div', 'auswahl staerke');
  private readonly kampf = el('div', 'kampf');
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
  private modus: Modus = 'ueben';
  /** Womit zuletzt gespielt wurde. Danach richtet sich die Anleitung. */
  geraet: 'tastatur' | 'controller' | 'finger' = matchMedia('(pointer: coarse)').matches ? 'finger' : 'tastatur';
  /** Wer welche Figur spielt. */
  private readonly figuren: readonly [FigurName, FigurName] = ['tilda', 'tilda'];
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
      k.addEventListener('click', () => (m === 'computer' ? this.zeigeStaerke(true) : this.beiStart(m)));
      this.wahl.append(k);
    }
    for (const s of STAERKEN) {
      const k = et('button', s, s);
      k.type = 'button';
      k.addEventListener('click', () => { aendere({ gegner: s }); this.beiStart('computer'); });
      this.staerke.append(k);
    }
    const zurueck = et('button', 'zurueck', 'zurueck');
    zurueck.type = 'button';
    zurueck.addEventListener('click', () => this.zeigeStaerke(false));
    this.staerke.append(zurueck);
    this.staerke.setAttribute('role', 'group');
    this.staerke.dataset.label = 'gegner';
    this.titel.append(logo, et('p', 'unter', 'untertitel'), et('p', 'unter frage', 'gegner'), this.start, lade, this.wahl, this.staerke);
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
    wurzel.append(this.titel, this.kampf, this.ruf, this.ende, rad, this.menue, drehen);
    uebersetze();
    // Pfeiltasten wandern durch die Knöpfe, Leertaste drückt
    addEventListener('keydown', (e) => {
      if (this.offen || !this.knoepfe().length || e.ctrlKey || e.altKey || e.metaKey) return;
      const r = ['ArrowRight', 'ArrowDown', 'KeyD', 'KeyS'].includes(e.code) ? 1 : ['ArrowLeft', 'ArrowUp', 'KeyA', 'KeyW'].includes(e.code) ? -1 : 0;
      if (e.code === 'Escape' && this.titel.classList.contains('waehlt')) this.zeigeStaerke(false);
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
    const wo = !w.contains('spielt') ? (this.titel.classList.contains('waehlt') ? this.staerke : this.wahl) : w.contains('geschafft') ? this.ende : null;
    return wo ? [...wo.querySelectorAll('button')].filter((b) => b.offsetParent !== null) : [];
  }
  get waehlt(): boolean { return this.knoepfe().length > 0; }
  private waehleErsten(): void { this.knoepfe()[0]?.focus({ preventScroll: true }); }

  /** Vor dem Kampf gegen den Computer: Wie stark soll er sein? */
  private zeigeStaerke(an: boolean): void {
    this.titel.classList.toggle('waehlt', an);
    if (an) this.staerke.querySelector<HTMLElement>(`.${einstellungen.gegner}`)?.focus({ preventScroll: true });
    else this.waehleErsten();
  }

  wandere(r: number): void {
    const k = this.knoepfe();
    const i = k.indexOf(document.activeElement as HTMLButtonElement);
    k[i < 0 ? 0 : (i + r + k.length) % k.length]?.focus({ preventScroll: true });
  }

  druecke(): void {
    const k = this.knoepfe();
    (k.find((b) => b === document.activeElement) ?? k[0])?.click();
  }

  spielt(modus: Modus): void {
    this.modus = modus;
    (document.activeElement as HTMLElement | null)?.blur();
    const w = this.wurzel.classList;
    w.add('spielt');
    w.remove('geschafft');
    w.toggle('mitKampf', modus !== 'ueben');
    const namen = modus === 'zwei' ? (['spieler1', 'spieler2'] as const) : (['du', 'computer'] as const);
    this.tafeln.forEach((t, i) => {
      beschrifte(t.name, namen[i] === 'computer' ? einstellungen.gegner : namen[i]!);
      beschrifte(t.marke, namen[i]!);
      t.prozent = t.stand = -1;
    });
    this.rufe('');
  }

  zeigeTitel(): void {
    this.wurzel.classList.remove('spielt', 'geschafft', 'mitKampf');
    this.titel.classList.remove('waehlt');
    this.rufe('');
    this.waehleErsten();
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
    t.balken.style.setProperty('--s', String(sicht));
    t.balken.style.setProperty('--rand', String(Math.min(1, sicht * 1.7)));
    t.balken.style.width = `${Math.max(30, ort.breite * innerWidth).toFixed(1)}px`;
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
  geschafft(ueberschrift: TextSchluessel, sieger: number, zeilen: readonly (readonly [readonly TextSchluessel[], string])[], modus: Modus): void {
    this.rufe('');
    const nochmal = et('button', 'haupt', 'nochmal'), titel = et('button', '', 'zumTitel');
    nochmal.type = titel.type = 'button';
    nochmal.addEventListener('click', () => this.beiStart(modus));
    titel.addEventListener('click', () => this.beiTitel());
    const liste = el('dl');
    for (const [a, b] of zeilen) liste.append(et('dt', '', ...a), el('dd', '', b));
    const knoepfe = el('div', 'auswahl');
    knoepfe.append(nochmal, titel);
    this.ende.className = `ende t${sieger + 1}`;
    this.ende.replaceChildren(et('h2', '', ueberschrift), liste, knoepfe);
    this.wurzel.classList.add('geschafft');
    this.waehleErsten();
  }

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

  private zeigeZuege(): void {
    const g = this.tastenWahl.value as Geraet;
    baueAnleitung(this.zuege, this.figuren[g === 'rechts' ? 1 : 0], g);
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
    const haken = (s: TextSchluessel, k: 'ruhig' | 'gespiegelt') => {
      const h = el('input');
      h.type = 'checkbox';
      h.checked = einstellungen[k];
      h.addEventListener('change', () => aendere({ [k]: h.checked }));
      zeile(s, h);
    };
    haken('ruhig', 'ruhig');
    const regler = (s: TextSchluessel, k: 'knopfGroesse' | 'knopfDeckkraft' | 'balken', min: number, max: number) => {
      const r = el('input');
      Object.assign(r, { type: 'range', min: String(min), max: String(max), step: '0.05' });
      r.value = String(einstellungen[k]);
      r.addEventListener('input', () => aendere({ [k]: Number(r.value) }));
      zeile(s, r);
    };
    regler('balken', 'balken', 0, 1);
    regler('knopfGroesse', 'knopfGroesse', 0.9, 1.5);
    regler('knopfDeckkraft', 'knopfDeckkraft', 0.2, 1);
    haken('gespiegelt', 'gespiegelt');
    for (const g of GERAETE) {
      const o = et('option', '', g);
      o.value = g;
      this.tastenWahl.append(o);
    }
    this.tastenWahl.addEventListener('change', () => this.zeigeZuege());
    const fuer = el('label', 'zeile');
    fuer.append(et('span', '', 'tastenFuer'), this.tastenWahl);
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
