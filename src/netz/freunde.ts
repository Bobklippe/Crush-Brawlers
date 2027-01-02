import type { Kuerzel } from '../namen';
import { konto, type ClanLadung, type ClanZeile, type Spielerbild } from './konto';
import { meldungen } from './meldungen';
import { Serverleitung } from './verbindung';

export type Lage = 'weg' | 'da' | 'lobby' | 'kampf';
export interface Freund { name: string; bild: Spielerbild; clan: Kuerzel | null; lage: Lage; /** Wann er zuletzt online war, 0 oder nichts: unbekannt oder gerade da. */ zuletzt?: number; /** Bekommt eine Meldung, auch wenn das Spiel zu ist. */ meldung: boolean }
export interface Einladung { von: string; raum: string }
type Fehler = 'zuoft' | 'unbekannt' | 'selbst' | 'schon' | 'voll';
type VomServer =
  | { art: 'freunde'; freunde: Freund[]; clanLeute?: Freund[]; anfragen: string[]; gefragt: string[]; einladungen: Einladung[]; clan: { id: string; stand: number } | null; clanLadungen: ClanLadung[] }
  | ({ art: 'clanChat' } & ClanZeile) | { art: 'chatZuSchnell' }
  | { art: 'freundFehler'; grund: Fehler }
  | { art: 'freundOk'; name: string };

const REIHE: Record<Lage, number> = { da: 0, lobby: 1, kampf: 2, weg: 3 };

/** Freundesliste: Solange man angemeldet ist, bleibt eine Leitung offen. Freunde sehen daran, dass man da ist. */
class Freundesliste {
  freunde: Freund[] = [];
  /** Aus meinem Clan, aber nicht mit mir befreundet. */
  clanLeute: Freund[] = [];
  /** Wollen mit mir befreundet sein. */
  anfragen: string[] = [];
  /** Habe ich gefragt, Antwort steht aus. */
  gefragt: string[] = [];
  einladungen: Einladung[] = [];
  antwort: Fehler | 'ok' | null = null;
  /** Mein Clan. `stand` zählt jede Änderung daran. */
  clan: { id: string; stand: number } | null = null;
  clanLadungen: ClanLadung[] = [];
  clanUngelesen = 0;
  /** `null` heißt: zu schnell geschrieben. */
  beiClanChat: (z: ClanZeile | null) => void = () => {};
  private leitung: Serverleitung | null = null;
  private lage: Lage = 'da';
  private readonly horcher = new Set<() => void>();

  constructor() {
    document.addEventListener('visibilitychange', () => this.sageLage());
    addEventListener('pagehide', () => this.sageLage(false));
  }
  private sageLage(wach = !document.hidden): void { this.leitung?.sage({ art: '#lage', lage: this.lage, wach }); }

  horche(tu: () => void): void { this.horcher.add(tu); }
  private melde(): void { this.horcher.forEach((h) => h()); }

  /** Nach dem Anmelden, Abmelden und beim Start aufrufen. */
  richteEin(): void {
    this.leitung?.schliesse();
    this.leitung = null;
    this.freunde = [];
    this.clanLeute = [];
    this.anfragen = [];
    this.gefragt = [];
    this.einladungen = [];
    this.clan = null;
    this.clanLadungen = [];
    this.clanUngelesen = 0;
    this.antwort = null;
    if (konto.angemeldet) {
      const l: Serverleitung = this.leitung = new Serverleitung(() => '/freunde', {
        offen: () => {
          l.sage({ art: '#ich', zeichen: konto.zeichen, lage: this.lage, wach: !document.hidden });
          if (meldungen.nachricht) l.sage(meldungen.nachricht);
          else void this.meldungenVonSelbst();
        },
        text: (n) => this.lies(n as VomServer),
        zu: (code) => code === 4002,
      });
    }
    this.melde();
  }

  private lies(n: VomServer): void {
    if (n.art === 'clanChat' || n.art === 'chatZuSchnell') { this.beiClanChat(n.art === 'clanChat' ? n : null); return; }
    if (n.art === 'freunde') {
      const reihe = (a: Freund, b: Freund) => REIHE[a.lage] - REIHE[b.lage] || (b.zuletzt ?? 0) - (a.zuletzt ?? 0) || a.name.localeCompare(b.name);
      this.freunde = n.freunde.sort(reihe);
      this.clanLeute = (n.clanLeute ?? []).sort(reihe);
      this.anfragen = n.anfragen;
      this.gefragt = n.gefragt;
      this.einladungen = n.einladungen;
      this.clan = n.clan;
      this.clanLadungen = n.clanLadungen;
      if (this.antwort === 'ok' && !n.gefragt.length) this.antwort = null;
    } else this.antwort = n.art === 'freundOk' ? 'ok' : n.grund;
    this.melde();
  }

  zeigeLage(l: Lage): void {
    if (l === this.lage) return;
    this.lage = l;
    this.sageLage();
  }
  /** Meldungen sind von selbst an, sobald der Browser sie erlaubt. Muss er erst fragen, zeigt die Hinweisleiste das. */
  private async meldungenVonSelbst(): Promise<void> {
    if (meldungen.wartet || meldungen.fehler) return;
    await meldungen.pruefe().catch(() => undefined);
    if (meldungen.vonSelbst) await this.schalteMeldungen(true); else this.melde();
  }
  /** Meldungen auf diesem Gerät an- oder abschalten. Die Wahl bleibt gemerkt. */
  async schalteMeldungen(an: boolean): Promise<void> {
    meldungen.merke(an ? 'ja' : 'nein');
    meldungen.wartet = true;
    this.melde();
    await (an ? meldungen.schalteEin() : meldungen.schalteAus());
    meldungen.wartet = false;
    this.leitung?.sage(meldungen.nachricht ?? { art: '#aboWeg' });
    this.melde();
  }
  sageClan(text: string): void { this.leitung?.sage({ art: '#clanChat', text }); }
  ungelesen(n: number): void { this.clanUngelesen = n; this.melde(); }
  frage(name: string): void { this.antwort = null; this.leitung?.sage({ art: '#freund', name }); }
  entferne(name: string): void { this.leitung?.sage({ art: '#freundWeg', name }); }
  /** Einladung erledigt: angenommen oder abgelehnt. */
  erledigt(raum: string, nein: boolean): void {
    this.einladungen = this.einladungen.filter((e) => e.raum !== raum);
    this.leitung?.sage({ art: '#absage', raum, nein });
    this.melde();
  }
}
export const freunde = new Freundesliste();
