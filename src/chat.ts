import { schreibeName, type Kuerzel } from './namen';
import { einstellungen } from './einstellungen';
import { beschrifte, text } from './texte';

export interface Zeile { nr: number; name: string; clan?: Kuerzel | null; text: string; zeit: number; ich: boolean }

/** Chat mit Eingabezeile, für Lobby und Clan. Gefiltert wird auf dem Server. */
export class Chat {
  readonly el = document.createElement('div');
  readonly ein = document.createElement('input');
  private readonly liste = document.createElement('ol');
  private readonly meldung = document.createElement('p');
  private letzte = 0;
  private uhr = 0;

  constructor(sende: (t: string) => void) {
    this.el.className = 'chat';
    this.liste.setAttribute('role', 'log');
    this.liste.tabIndex = 0;
    this.meldung.className = 'hilfe';
    Object.assign(this.ein, { type: 'text', maxLength: 200, autocomplete: 'off', enterKeyHint: 'send' });
    const f = document.createElement('form'), k = beschrifte(document.createElement('button'), 'chatSenden');
    k.className = 'ja';
    f.append(this.ein, k);
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = this.ein.value.trim();
      if (!t) return;
      sende(t);
      this.ein.value = '';
    });
    this.el.append(this.liste, this.meldung, f);
    this.leere();
  }

  leere(): void {
    this.letzte = 0;
    this.liste.replaceChildren(beschrifte(Object.assign(document.createElement('li'), { className: 'leer' }), 'chatLeer'));
    this.richteAus();
  }

  /** Nimmt nur, was noch nicht da ist. Gibt zurück, wie viele neue von anderen kamen. */
  dazu(zeilen: readonly Zeile[]): number {
    const neu = zeilen.filter((z) => z.nr > this.letzte);
    if (!neu.length) return 0;
    this.liste.querySelector('.leer')?.remove();
    for (const z of neu) {
      const li = document.createElement('li'), wer = schreibeName(document.createElement('span'), z.name, z.clan, true), was = document.createElement('bdi'), wann = document.createElement('time');
      if (z.ich) li.className = 'ich';
      wer.className = 'name';
      was.textContent = z.text;
      const d = new Date(z.zeit), heute = d.toDateString() === new Date().toDateString();
      wann.textContent = d.toLocaleString(einstellungen.sprache, heute ? { hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'short' });
      li.append(wer, was, wann);
      this.liste.append(li);
      this.letzte = z.nr;
    }
    while (this.liste.children.length > 100) this.liste.firstElementChild!.remove();
    this.ansEnde();
    return neu.filter((z) => !z.ich).length;
  }

  ansEnde(): void { this.liste.scrollTop = this.liste.scrollHeight; }

  zuSchnell(): void {
    beschrifte(this.meldung, 'chatZuSchnell');
    clearTimeout(this.uhr);
    this.uhr = window.setTimeout(() => { this.meldung.textContent = ''; delete this.meldung.dataset.text; }, 4000);
  }

  /** Beschriftung in der gewählten Sprache. */
  richteAus(): void {
    this.ein.placeholder = text('chatFeld');
    this.ein.setAttribute('aria-label', text('chatFeld'));
  }
}
