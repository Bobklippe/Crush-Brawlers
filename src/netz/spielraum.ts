import { einstellungen, type Wahl } from '../einstellungen';
import { Verbindung, type Nachricht } from './verbindung';

export type Start = Extract<Nachricht, { art: 'start' }>;
/** Name der laufenden Programmdatei. Nur gleiche Fassungen rechnen sicher dasselbe. */
const FASSUNG = new URL(import.meta.url).pathname.split('/').pop() ?? '';

/** Warteraum für zwei: Wer ist da, wer nimmt welche Figur, wer ist bereit? */
export class Spielraum {
  platz: 0 | 1 = 0;
  da = false;
  /** Der Server hat uns einen Platz gegeben. */
  verbunden = false;
  voll = false;
  bereit = false;
  andereBereit = false;
  andereFigur: Wahl | null = null;
  andereFassung = false;
  /** Der andere hat sich verabschiedet und kommt nicht wieder. */
  gegangen = false;
  private letzter: Start | null = null;
  private readonly leitung: Verbindung;

  constructor(readonly code: string, private readonly h: { aendert(): void; start(s: Start, platz: 0 | 1): void; paket(p: Uint8Array): void }) {
    this.leitung = new Verbindung(code, {
      platz: (p) => { this.platz = p; this.verbunden = true; },
      da: (da) => {
        this.da = da;
        if (da) { this.gegangen = false; this.hallo(); }
        else { this.andereBereit = false; }
        h.aendert();
      },
      voll: () => { this.voll = true; h.aendert(); },
      paket: h.paket,
      nachricht: (n) => this.lies(n),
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

  private lies(n: Nachricht): void {
    if (n.art === 'hallo') {
      this.andereFigur = n.figur;
      this.andereBereit = n.bereit;
      this.andereFassung = n.fassung !== FASSUNG;
      // Er wartet noch, obwohl wir schon spielen: Der Startschuss ging im Funkloch verloren
      if (this.letzter && this.platz === 0 && !this.bereit && n.bereit && this.laeuft()) this.leitung.sage(this.letzter);
      else this.beginne();
    } else if (n.art === 'start') {
      if (n.runde === this.letzter?.runde) return;
      this.los(n);
    } else if (n.art === 'tschuess') {
      this.gegangen = true;
      this.andereBereit = false;
    }
    this.h.aendert();
  }
  /** Läuft gerade eine Runde? Setzt das Spiel. */
  laeuft: () => boolean = () => false;

  private hallo(): void { this.leitung.sage({ art: 'hallo', fassung: FASSUNG, figur: einstellungen.figuren[0], bereit: this.bereit }); }

  setze(bereit: boolean): void {
    this.bereit = bereit;
    this.hallo();
    this.beginne();
    this.h.aendert();
  }

  /** Sind beide bereit, gibt Platz 0 den Startschuss. */
  private beginne(): void {
    if (this.platz !== 0 || !this.da || !this.bereit || !this.andereBereit || !this.andereFigur || this.andereFassung) return;
    const s: Start = {
      art: 'start', startwert: (crypto.getRandomValues(new Uint32Array(1))[0]! & 0xfffff) + 1, runde: ((this.letzter?.runde ?? 0) % 250) + 1,
      figuren: [einstellungen.figuren[0], this.andereFigur], kombosImmer: einstellungen.kombosImmer ? 1 : 0,
    };
    this.leitung.sage(s);
    this.los(s);
  }

  private los(s: Start): void {
    this.letzter = s;
    this.bereit = this.andereBereit = false;
    this.h.start(s, this.platz);
  }

  sende(p: Uint8Array): void { this.leitung.sende(p); }

  /** Wer die Seite schließt oder neu lädt, verlässt den Kampf. Der andere soll nicht vergeblich warten. */
  private readonly abschied = (): void => this.leitung.sage({ art: 'tschuess' });

  verlasse(): void {
    removeEventListener('pagehide', this.abschied);
    this.abschied();
    this.leitung.schliesse();
  }
}
