import type { Feld } from './buehne';
import type { Auftrag, Handlung, Vorfuehrer } from './vorfuehrung';

const HANDLUNGEN: readonly string[] = ['spur', 'wurf', 'strahl', 'treffer'];
/** Entsteht das, was dieser Abschnitt ändert, erst durch einen Angriff? */
export const istHandlung = (id: string | undefined): id is Handlung => HANDLUNGEN.includes(id ?? '');

/** Hält den Rahmen mit der Vorführung. Er lädt erst, wenn ihn zum ersten Mal jemand braucht, bis dahin bleibt die ruhende Figur stehen. */
export class Vorschau {
  private rahmen: HTMLIFrameElement | null = null;
  private auftrag: Auftrag | null = null;
  private spiele = false;
  private bereit = false;
  private an = false;
  private dauernd = true;

  constructor(private readonly schau: HTMLElement, private readonly figur: string, private readonly fehlt: () => void) {
    addEventListener('message', (e) => {
      if (e.origin !== location.origin || !this.rahmen || e.source !== this.rahmen.contentWindow) return;
      if (e.data === 'vorfuehrung-bereit') { this.bereit = true; this.male(); }
      if (e.data === 'vorfuehrung-fehlt') { this.rahmen.remove(); this.rahmen = null; this.fehlt(); }
    });
  }
  private get f(): Vorfuehrer | undefined { return (this.rahmen?.contentWindow as (Window & { vorfuehrer?: Vorfuehrer }) | null | undefined)?.vorfuehrer; }
  /** Ist sie zu sehen? Dann ruht das Studio dahinter. */
  get deckt(): boolean { return this.an && this.bereit; }
  get offen(): boolean { return this.an; }
  get laeuftDauernd(): boolean { return this.dauernd; }

  zeige(a: Auftrag): void {
    const alt = this.auftrag;
    // Nur eine neue Auswahl spielt von vorn, nicht jeder getippte Buchstabe
    this.spiele ||= !this.an || !alt || alt.handlung !== a.handlung || alt.treffer !== a.treffer || JSON.stringify(alt.stile) !== JSON.stringify(a.stile);
    this.auftrag = a;
    this.an = true;
    if (!this.rahmen) {
      const r = this.rahmen = document.createElement('iframe');
      r.className = 'vorschau'; r.tabIndex = -1; r.title = 'Vorführung'; r.setAttribute('aria-hidden', 'true');
      r.src = `${import.meta.env.BASE_URL}vorschau.html?figur=${this.figur}`;
      r.addEventListener('load', () => this.schicke());
      this.schau.querySelector('#bild')!.after(r);
    }
    this.schicke(); this.male();
  }
  zu(): void { this.an = false; this.f?.ruhe(true); this.male(); }
  setzeDauernd(an: boolean): void { this.dauernd = an; this.f?.dauernd(an); this.male(); }
  platz(f: Feld): void { this.f?.platz(f); }
  ziehe(dx: number, dy: number): void { this.f?.ziehe(dx, dy); }
  zoome(mal: number): void { this.f?.zoome(mal); }
  schiebe(dx: number, dy: number): void { this.f?.schiebe(dx, dy); }

  private schicke(): void {
    const f = this.f;
    if (!f || !this.auftrag || !this.an) return;
    f.ruhe(false); f.dauernd(this.dauernd);
    f.zeige(this.auftrag, this.spiele);
    this.spiele = false;
  }
  private male(): void {
    this.schau.classList.toggle('handelt', this.an);
    this.schau.classList.toggle('vorfuehrt', this.deckt);
  }
}
