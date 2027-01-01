import { einstellungen } from '../einstellungen';
import { skinCode } from '../skins';
import { konto } from './konto';
import { Verbindung, type AnServer, type LobbyStand, type Mitglied, type Start, type VomServer } from './verbindung';

export type { Start };
/** Name der laufenden Programmdatei. Nur gleiche Fassungen rechnen sicher dasselbe. */
export const FASSUNG = new URL(import.meta.url).pathname.split('/').pop() ?? '';
import type { ChatZeile } from './verbindung';

/** Die eigene Sicht auf die Lobby. Entschieden wird alles am Server. */
export class Spielraum {
  stand: LobbyStand | null = null;
  /** Warum wir nicht (mehr) drin sind. */
  zu: 'voll' | 'raus' | 'ersetzt' | null = null;
  /** Die laufende oder letzte Runde. */
  kampf: Start | null = null;
  /** Nummern der Kämpfer beim Start: Ein Sitz kann später jemand anderem gehören. */
  private nrn: number[] = [];
  /** Alte und neue Punktzahl nach dem Kampf. */
  punkte: [number, number] | null = null;
  private ende: AnServer | null = null;
  private readonly leitung: Verbindung;

  constructor(readonly code: string, private readonly schnell: boolean, private readonly h: {
    aendert(): void;
    start(s: Start, platz: number): void;
    paket(platz: number, p: Uint8Array): void;
    ausstieg(n: Extract<VomServer, { art: 'ausstieg' }>): void;
    hinweis(n: Extract<VomServer, { art: 'hinweis' }>): void;
    /** `null` heißt: zu schnell geschrieben. */
    chat(zeilen: ChatZeile[] | null): void;
  }) {
    this.leitung = new Verbindung(code, {
      offen: () => { this.meldeDich(); if (this.ende) this.sage(this.ende); },
      nachricht: (n) => this.lies(n),
      paket: (sitz, p) => { const i = this.kampf?.sitze.indexOf(sitz) ?? -1; if (i >= 0) h.paket(i, p); },
      zu: (grund) => { this.zu = grund; h.aendert(); },
    });
    addEventListener('pagehide', this.abschied);
  }

  get direkt(): boolean { return this.leitung.direkt; }
  get link(): string {
    const u = new URL(location.href);
    u.search = `?raum=${this.code}`;
    u.hash = '';
    return u.href;
  }
  get ich(): Mitglied | undefined { return this.stand?.leute.find((m) => m.sitz === this.stand?.ich); }
  get platz(): number { return this.kampf && this.stand ? this.kampf.sitze.indexOf(this.stand.ich) : -1; }
  /** Ist dieser Kämpfer noch in der Lobby? */
  dabei(platz: number): Mitglied | undefined { return this.stand?.leute.find((m) => m.sitz === this.kampf?.sitze[platz] && m.nr === this.nrn[platz]); }

  private lies(n: VomServer): void {
    if (n.art === 'chat' || n.art === 'chatZuSchnell') return this.h.chat(n.art === 'chat' ? n.zeilen : null);
    if (n.art === 'lobby') this.stand = n;
    else if (n.art === 'start') {
      if (!this.stand || n.startwert === this.kampf?.startwert) return;
      this.kampf = n;
      this.nrn = n.sitze.map((s) => this.stand!.leute.find((m) => m.sitz === s)?.nr ?? -1);
      this.punkte = this.ende = null;
      this.h.start(n, this.platz);
    } else if (n.art === 'ausstieg') { if (n.kampf === this.kampf?.startwert) this.h.ausstieg(n); }
    else if (n.art === 'hinweis') this.h.hinweis(n);
    else if (n.art === 'gewertet' && n.kampf === this.kampf?.startwert) {
      this.ende = null;
      this.punkte = n.punkte[this.platz] ?? null;
      void konto.lade().catch(() => undefined);
    }
    this.h.aendert();
  }

  /** Wer bin ich? Auch nach dem Anmelden noch einmal. */
  meldeDich(): void { this.sage({ art: '#hallo', zeichen: konto.zeichen, fassung: FASSUNG, figur: einstellungen.figuren[0], kleid: einstellungen.kleid[einstellungen.figuren[0]], skin: skinCode(einstellungen.figuren[0]), ring: einstellungen.ring, kampf: this.kampf?.startwert ?? 0, schnell: this.schnell }); }
  sage(n: AnServer): void { this.leitung.sage(n); }
  /** Die Runde ist sicher entschieden. Nach einem Funkloch wird es wiederholt. `null`: Der Kampf ist bei uns abgebrochen. */
  meldeEnde(plaetze: number[] | null): void {
    if (!this.kampf?.wertet || this.ende || this.punkte) return;
    this.ende = { art: '#ende', kampf: this.kampf.startwert, plaetze };
    this.sage(this.ende);
  }

  sende(platz: number, p: Uint8Array): void { const s = this.kampf?.sitze[platz]; if (s !== undefined && this.dabei(platz)) this.leitung.sende(s, p); }
  schub(): void { this.leitung.schub(); }

  /** Wer die Seite schließt oder neu lädt, verlässt die Lobby. Die anderen sollen nicht vergeblich warten. */
  private readonly abschied = (): void => this.sage({ art: '#tschuess' });
  verlasse(): void {
    removeEventListener('pagehide', this.abschied);
    this.abschied();
    this.leitung.schliesse();
  }
}
