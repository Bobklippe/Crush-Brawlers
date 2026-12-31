import { bildnis } from './bildnisse';
import { ARENATEXT, nameVon, wertText } from './lobby';
import { einsetzen } from './namen';
import type { LobbyStand, Spielart, Stimme } from './netz/verbindung';
import { ARENA_WAHL } from './regeln/arena';
import { text } from './texte';
import { zurueckKnopf } from './zurueck';

/** Fenster zum Abstimmen über Arena und Spielart. Ob ein Tipp gilt oder nur zählt, entscheidet der Server (`server/abstimmung.js`). */
export class Abstimmfenster {
  private readonly el = document.createElement('dialog');
  private readonly kasten = document.createElement('div');

  constructor(private readonly sende: (n: Stimme) => void, private readonly stand: () => LobbyStand | null) {
    this.el.className = 'schnellfenster abstimmung';
    this.kasten.className = 'kasten';
    this.el.append(this.kasten, zurueckKnopf(() => this.schliesse()));
    this.el.addEventListener('cancel', (e) => { e.preventDefault(); this.schliesse(); });
    this.el.addEventListener('click', (e) => { if (e.target === this.el) this.schliesse(); });
  }

  schliesse(): void { if (this.el.open) this.el.close(); this.el.remove(); }
  auf(): void {
    if (!this.stand()) return;
    document.body.append(this.el);
    this.male();
    if (!this.el.open) this.el.showModal();
  }
  /** Es hat jemand abgestimmt oder entschieden. */
  frisch(): void { if (this.el.open) this.male(); }

  private male(): void {
    const s = this.stand();
    if (!s) return;
    const merk = this.el.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.merk : undefined;
    const h = document.createElement('h3'), p = document.createElement('p'), wort = s.wort ?? s.chef, wer = nameVon(s.leute.find((m) => m.sitz === wort)?.name ?? null, wort);
    h.textContent = text('abstimmen');
    p.textContent = wort === s.ich ? text('wortDu') : einsetzen(text(s.chef === s.ich && !s.fest?.karte && !s.fest?.modus ? 'wortBis' : 'wortAnderer'), wer);
    this.kasten.replaceChildren(h, p, this.reihe(s, 'modus', ['alle', 'teams'], ''), this.reihe(s, 'karte', ARENA_WAHL.filter((a) => a in ARENATEXT), ' drei'));
    if (merk) this.kasten.querySelector<HTMLElement>(`[data-merk="${merk}"]`)?.focus({ preventScroll: true });
  }

  private reihe(s: LobbyStand, feld: 'karte' | 'modus', werte: readonly string[], klasse: string): HTMLElement {
    const d = document.createElement('div');
    d.className = `saetze${klasse}`;
    for (const w of werte) {
      const k = document.createElement('button'), name = document.createElement('span'), fuer = s.leute.filter((m) => m.stimme?.[feld] === w);
      k.type = 'button';
      k.dataset.merk = `${feld} ${w}`;
      name.textContent = wertText(w);
      k.append(name);
      if (s[feld] === w) { const g = document.createElement('small'); g.textContent = text('gilt'); k.append(g); k.setAttribute('aria-current', 'true'); }
      k.setAttribute('aria-pressed', String(fuer.some((m) => m.sitz === s.ich)));
      if (fuer.length) {
        const koepfe = document.createElement('span');
        koepfe.className = 'koepfe';
        koepfe.title = fuer.map((m) => nameVon(m.name, m.sitz)).join(', ');
        for (const m of fuer) { const i = document.createElement('i'); i.style.backgroundImage = bildnis(m.figur, m.kleid); koepfe.append(i); }
        k.append(koepfe);
      }
      k.addEventListener('click', () => this.sende(feld === 'karte' ? { karte: w } : { modus: w as Spielart }));
      d.append(k);
    }
    return d;
  }
}
