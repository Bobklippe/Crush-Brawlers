import { einstellungen } from './einstellungen';
import { beschrifte } from './texte';

/**
 * Vorspann: erst der Film mit dem Firmenlogo, dann der Spielname über der Arena, dann das Hauptmenü. Darunter lädt schon das
 * Spiel. Antippen oder eine Taste überspringt. Der Film steht direkt in `index.html`, damit er sofort
 * lädt. Er läuft immer mit Ton: Erlaubt der Browser das nicht von selbst, bittet vorher ein schwarzer Schirm ums Antippen.
 */
/** Kommt der Film so lange nicht voran, geht es ohne ihn weiter. */
const GEDULD = 5000;
const TITEL = 3000;
const BLENDE = 700;

export class Vorspann {
  private readonly el = document.querySelector<HTMLElement>('#vorspann');
  private readonly logo: Promise<void>;
  private weiter: (() => void) | null = null;
  private readonly uebersprungen: boolean;
  /** Solange der Film läuft, schweigt die Musik. */
  zeigtFilm = false;

  constructor(private readonly spielfeld: HTMLElement) {
    const frage = new URLSearchParams(location.search);
    let gesehen = false;
    try { gesehen = sessionStorage.getItem('vorspann') === 'ja'; sessionStorage.setItem('vorspann', 'ja'); } catch { /* dann eben jedes Mal */ }
    // Nur beim Start: nicht nach einer Aktualisierung und nicht, wenn jemand über eine Einladung kommt
    this.uebersprungen = !frage.has('vorspann') && (gesehen || frage.has('raum') || frage.has('beobachten') || frage.has('pruefen'));
    if (this.uebersprungen) this.el?.remove();
    const tu = (e: Event) => { if (this.weiter && !(e as KeyboardEvent).repeat && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); e.stopPropagation(); this.weiter(); } };
    for (const n of ['pointerdown', 'keydown'] as const) addEventListener(n, tu, { capture: true });
    this.logo = this.zeigeLogo();
  }

  private pause(ms: number): Promise<void> {
    return new Promise((fertig) => {
      const uhr = window.setTimeout(() => this.weiter?.(), ms);
      const pads = setInterval(() => { if ([...(navigator.getGamepads?.() ?? [])].some((g) => g?.buttons.some((b) => b.pressed))) this.weiter?.(); }, 60);
      this.weiter = () => { clearTimeout(uhr); clearInterval(pads); this.weiter = null; fertig(); };
    });
  }
  /**
   * Startet den Film mit Ton. Verbietet der Browser das, kommt erst der schwarze Schirm. Den Start muss die Berührung selbst
   * auslösen, sonst gilt sie nicht als Erlaubnis. Falsch, wenn der Film gar nicht läuft.
   */
  private starte(e: HTMLElement, film: HTMLVideoElement): Promise<boolean> {
    film.addEventListener('playing', () => e.classList.add('an'), { once: true });
    return new Promise((fertig) => {
      const uhr = setTimeout(() => fertig(false), GEDULD);
      film.play().then(() => { clearTimeout(uhr); fertig(true); }, (grund: DOMException) => {
        clearTimeout(uhr);
        if (grund.name !== 'NotAllowedError') { fertig(false); return; }
        // Im Stil des Firmenlogos: japanische Zeile („Start“), Schrift mit Verlauf, Neonlinien darum
        const bitte = document.createElement('p');
        bitte.innerHTML = '<svg viewBox="0 0 600 170" aria-hidden="true"><g class="a"><path d="M52 62 66 26H222M548 108 534 144H392M250 144H96L84 128"/><path class="v" d="m150 40 5-9h6l-5 9zm13 0 5-9h6l-5 9zm13 0 5-9h6l-5 9z"/></g>'
          + '<g class="b"><path d="M378 26H504L516 42M30 74 14 114H44M570 96 586 56H556M262 144h118"/><path class="v" d="m424 139 5-9h6l-5 9zm13 0 5-9h6l-5 9zm13 0 5-9h6l-5 9z"/></g></svg><span lang="ja" aria-hidden="true">スタート</span>';
        bitte.append(beschrifte(document.createElement('b'), matchMedia('(pointer: coarse)').matches ? 'tippenStart' : 'tasteStart'));
        e.append(bitte);
        const los = (stummErlaubt: boolean): void => {
          film.play().catch((g: DOMException) => {
            // Esc zählt beim Browser nicht als Erlaubnis: dann bleibt der Schirm einfach stehen
            if (g.name === 'NotAllowedError' && !stummErlaubt) throw g;
            film.muted = true;
            return film.play();
          }).then(ab, (g: DOMException) => { if (g.name !== 'NotAllowedError') ab(); });
        };
        const druck = (): void => los(false);
        // Ein Controller gilt nicht überall als Erlaubnis, notfalls läuft der Film dann stumm
        const pads = setInterval(() => { if ([...(navigator.getGamepads?.() ?? [])].some((g) => g?.buttons.some((b) => b.pressed))) los(true); }, 100);
        const ab = (): void => {
          removeEventListener('click', druck, true); removeEventListener('keydown', druck, true); clearInterval(pads);
          bitte.remove(); fertig(true);
        };
        addEventListener('click', druck, true); addEventListener('keydown', druck, true);
      });
    });
  }
  private async zeigeLogo(): Promise<void> {
    const e = this.el, film = e?.querySelector('video');
    if (this.uebersprungen || !e || !film) return;
    this.zeigtFilm = true;
    const laut = film.volume = Math.min(1, einstellungen.geraeuschLaut);
    film.muted = laut <= 0;
    const laeuft = await this.starte(e, film);
    const weiter = () => this.weiter?.();
    let zuletzt = -1;
    // Steckt er fest, weil das Netz hängt, wartet niemand ewig
    const wacht = setInterval(() => { if (film.currentTime === zuletzt) weiter(); zuletzt = film.currentTime; }, GEDULD);
    film.addEventListener('ended', weiter);
    film.addEventListener('error', weiter);
    await this.pause(laeuft && !film.ended ? 60000 : 0);
    clearInterval(wacht);
    e.classList.add('blendet');
    // Der Ton blendet mit aus
    for (let i = 9; i >= 0; i--) { film.volume = (laut * i) / 10; await new Promise((r) => setTimeout(r, BLENDE / 10)); }
    film.pause();
    this.zeigtFilm = false;
    e.classList.add('weg');
    setTimeout(() => e.remove(), 1200);
  }

  /** Aufrufen, sobald das Spiel geladen ist. Kommt zurück, wenn das Hauptmenü dran ist. */
  async bisMenue(): Promise<void> {
    if (this.uebersprungen) return;
    await this.logo;
    const k = this.spielfeld.classList;
    k.add('spielname');
    await this.pause(TITEL);
    k.add('blendet');
    await new Promise((r) => setTimeout(r, BLENDE));
    k.remove('spielname', 'blendet');
    k.add('menueKommt');
    setTimeout(() => k.remove('menueKommt'), 900);
  }
}
