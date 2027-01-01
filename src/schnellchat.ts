import { WAHL, einstellungen, type Wahl } from './einstellungen';
import { ANLEITUNGEN } from './anleitung';
import { ganzbild } from './bildnisse';
import { einsetzen } from './namen';
import type { Mitglied, Schnell, SchnellAn } from './netz/verbindung';
import { beschrifte, text, type TextSchluessel } from './texte';
import { zurueckKnopf } from './zurueck';

/** Feste Sätze an alle, nach Anlass geordnet. Welche es gibt, prüft der Server (`server/schnell.js`). */
export const SAETZE = {
  schnellGruss: ['hallo', 'los', 'gut', 'danke', 'knapp', 'bisbald'],
  schnellAbsprache: ['ja', 'nein', 'moment', 'bereit', 'nochmal', 'letzte'],
} as const satisfies Partial<Record<TextSchluessel, readonly string[]>>;
/** Feste Sätze an einen bestimmten Spieler. */
export const AN_EINEN = ['bereitAn', 'starkAn', 'dankeAn', 'teamAn'] as const;

/** Hat dieser Spieler den Crush schon freigeschaltet? Solange der Server nichts dazu meldet, haben alle alles. */
export const hat = (m: Mitglied | undefined, f: Wahl): boolean => !m?.frei || m.frei.includes(f);

/** Baut den Satz in der Sprache dieses Geräts. `name` ist der Angesprochene. */
export function satz(s: Schnell, name: string): string {
  const t = text(`schnell_${s.was}` as TextSchluessel);
  if (s.was === 'crush') return einsetzen(t, name, text(ANLEITUNGEN[s.figur!].kurz));
  if (s.was === 'minuten') return einsetzen(t, String(s.minuten));
  if (s.was === 'uhrzeit') return einsetzen(t, new Date(s.um!).toLocaleTimeString(einstellungen.sprache, { hour: '2-digit', minute: '2-digit' }));
  return einsetzen(t, name);
}

/** Der nächste Zeitpunkt, an dem es `hh:mm` ist. Verschickt wird der Zeitpunkt, damit er auch in anderen Zeitzonen stimmt. */
export function naechste(uhr: string, jetzt: number): number | null {
  const m = /^(\d\d):(\d\d)/.exec(uhr), d = new Date(jetzt);
  if (!m) return null;
  d.setHours(Number(m[1]), Number(m[2]), 0, 0);
  if (d.getTime() <= jetzt) d.setDate(d.getDate() + 1);
  return d.getTime();
}

type Blatt = () => { titel: string; inhalt: HTMLElement[] };

/** Kleines Fenster für den Schnellchat und die Crush-Auswahl. Unterpunkte öffnen sich als nächstes Blatt, Zurück führt ein Blatt zurück. */
export class Schnellfenster {
  private readonly el = document.createElement('dialog');
  private readonly kasten = document.createElement('div');
  private blaetter: Blatt[] = [];

  constructor(private readonly sende: (s: SchnellAn) => void) {
    this.el.className = 'schnellfenster';
    this.kasten.className = 'kasten';
    this.el.append(this.kasten, zurueckKnopf(() => this.zurueck()));
    this.el.addEventListener('cancel', (e) => { e.preventDefault(); this.zurueck(); });
    this.el.addEventListener('click', (e) => { if (e.target === this.el) this.schliesse(); });
  }

  schliesse(): void { this.blaetter = []; if (this.el.open) this.el.close(); this.el.remove(); }
  private zurueck(): void { this.blaetter.pop(); if (this.blaetter.length) this.male(); else this.schliesse(); }
  private auf(b: Blatt): void {
    this.blaetter.push(b);
    if (!this.el.isConnected) document.body.append(this.el);
    this.male();
    if (!this.el.open) this.el.showModal();
  }
  private male(): void {
    const { titel, inhalt } = this.blaetter.at(-1)!(), h = document.createElement('h3');
    h.textContent = titel;
    this.kasten.replaceChildren(h, ...inhalt);
    this.kasten.scrollTop = 0;
  }
  private knopf(t: string, tu: () => void, klasse = ''): HTMLButtonElement {
    const k = document.createElement('button');
    k.type = 'button';
    k.className = klasse;
    k.textContent = t;
    k.addEventListener('click', tu);
    return k;
  }
  private liste(...k: HTMLElement[]): HTMLElement { const d = document.createElement('div'); d.className = 'saetze'; d.append(...k); return d; }
  private schicke(s: SchnellAn): void { this.sende(s); this.schliesse(); }

  /** Der Schnellchat an alle. */
  alle(): void {
    const gruppen = Object.keys(SAETZE) as (keyof typeof SAETZE)[];
    this.auf(() => ({
      titel: text('schnellchat'),
      inhalt: [this.liste(
        ...gruppen.map((g) => this.knopf(text(g), () => this.auf(() => ({ titel: text(g), inhalt: [this.liste(...SAETZE[g].map((was) => this.knopf(satz({ was }, ''), () => this.schicke({ was }))))] })), 'weiter')),
        this.knopf(text('schnellGehen'), () => this.auf(() => this.gehen()), 'weiter'),
      )],
    }));
  }

  private gehen(): { titel: string; inhalt: HTMLElement[] } {
    const zeile = (vor: TextSchluessel, ein: HTMLInputElement, tu: () => SchnellAn | null) => {
      const f = document.createElement('form'), l = document.createElement('label'), k = beschrifte(document.createElement('button'), 'chatSenden');
      l.append(beschrifte(document.createElement('span'), vor), ein);
      k.className = 'ja';
      f.append(l, k);
      f.addEventListener('submit', (e) => { e.preventDefault(); const s = tu(); if (s) this.schicke(s); });
      return f;
    };
    const minuten = Object.assign(document.createElement('input'), { type: 'number', min: '1', max: '180', value: '10', inputMode: 'numeric', required: true });
    const uhr = Object.assign(document.createElement('input'), { type: 'time', required: true });
    // Vorschlag: die übernächste Viertelstunde
    const d = new Date(Math.ceil((Date.now() + 1_200_000) / 900_000) * 900_000);
    uhr.value = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    return {
      titel: text('schnellGehen'),
      inhalt: [
        this.liste(this.knopf(satz({ was: 'gleich' }, ''), () => this.schicke({ was: 'gleich' }))),
        zeile('schnellInMinuten', minuten, () => { const n = Math.round(Number(minuten.value)); return n >= 1 && n <= 180 ? { was: 'minuten', minuten: n } : null; }),
        zeile('schnellUmUhr', uhr, () => { const um = naechste(uhr.value, Date.now()); return um ? { was: 'uhrzeit', um } : null; }),
      ],
    };
  }

  /** Einen anderen Spieler angetippt: Sätze an ihn. */
  an(m: Mitglied, name: string, teams: boolean): void {
    this.auf(() => ({
      titel: name,
      inhalt: [this.liste(
        this.knopf(text('schnellCrush'), () => this.crushes(einsetzen(text('schnellWelcher'), name), m, (figur) => this.schicke({ was: 'crush', an: m.sitz, figur })), 'weiter'),
        ...AN_EINEN.filter((was) => teams || was !== 'teamAn').map((was) => this.knopf(satz({ was }, name), () => this.schicke({ was, an: m.sitz }))),
      )],
    }));
  }

  /** Alle Crushes zur Wahl, erst antippen, dann OK. Was der Spieler noch nicht hat, ist grau mit Fragezeichen. */
  crushes(titel: string, m: Mitglied, tu: (f: Wahl) => void, kleider?: Record<Wahl, number>): void {
    let gewaehlt: Wahl | null = null;
    this.auf(() => {
      const d = document.createElement('div'), ok = this.knopf(text('ok'), () => { if (gewaehlt) { tu(gewaehlt); this.schliesse(); } }, 'ja');
      d.className = 'crushwahl';
      ok.disabled = !gewaehlt;
      const karten = WAHL.map((f) => {
        const k = this.knopf('', () => { gewaehlt = f; ok.disabled = false; karten.forEach((x, i) => x.setAttribute('aria-pressed', String(WAHL[i] === f))); }), i = document.createElement('i');
        i.style.backgroundImage = ganzbild(f, f === m.figur ? m.kleid : kleider?.[f]);
        k.append(i, beschrifte(document.createElement('span'), ANLEITUNGEN[f].kurz));
        k.disabled = f === m.figur || !hat(m, f);
        if (!hat(m, f)) k.classList.add('zu');
        k.setAttribute('aria-pressed', String(gewaehlt === f));
        return k;
      });
      d.append(...karten);
      return { titel, inhalt: [d, ok] };
    });
  }
}
