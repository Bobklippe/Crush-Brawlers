/**
 * Vorspann: erst das Firmenlogo, dann der Spielname über der Arena, dann das Hauptmenü. Unter dem Logo lädt schon das
 * Spiel. Antippen oder eine Taste überspringt. Das Logo steht direkt in `index.html`, damit es sofort da ist.
 */
const LOGO = 3400;
const TITEL = 3000;
const BLENDE = 700;

export class Vorspann {
  private readonly el = document.querySelector<HTMLElement>('#vorspann');
  private readonly logo: Promise<void>;
  private weiter: (() => void) | null = null;
  private readonly uebersprungen: boolean;

  constructor(private readonly spielfeld: HTMLElement) {
    const frage = new URLSearchParams(location.search);
    let gesehen = false;
    try { gesehen = sessionStorage.getItem('vorspann') === 'ja'; sessionStorage.setItem('vorspann', 'ja'); } catch { /* dann eben jedes Mal */ }
    // Nur beim Start: nicht nach einer Aktualisierung und nicht, wenn jemand über eine Einladung kommt
    this.uebersprungen = !frage.has('vorspann') && (gesehen || frage.has('raum') || frage.has('beobachten') || frage.has('pruefen'));
    if (this.uebersprungen) this.el?.remove();
    const tu = (e: Event) => { if (this.weiter && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); e.stopPropagation(); this.weiter(); } };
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
  private async zeigeLogo(): Promise<void> {
    const e = this.el, bild = e?.querySelector('img');
    if (this.uebersprungen || !e || !bild) return;
    await bild.decode().catch(() => undefined);
    e.classList.add('an');
    await this.pause(LOGO);
    e.classList.remove('an');
    await new Promise((r) => setTimeout(r, BLENDE));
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
