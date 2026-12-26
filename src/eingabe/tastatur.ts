import { Taste, type Eingabe } from '../regeln/spiel';

const BELEGT = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyJ', 'KeyK', 'KeyL', 'ShiftLeft', 'ShiftRight']);

/** W, A, S, D bewegt, Leertaste springt, J, K, L für Angriff, Spezial und Schild. Umschalt geht langsam. */
export class Tastatur {
  private readonly unten = new Set<string>();
  /** Kurze Drücke zwischen zwei Schritten dürfen nicht verloren gehen. */
  private readonly frisch = new Set<string>();

  constructor(benutzt: () => void) {
    addEventListener('keydown', (e) => {
      if (!BELEGT.has(e.code) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLElement && e.target.closest('.menue')) return;
      e.preventDefault();
      if (!e.repeat) this.frisch.add(e.code);
      this.unten.add(e.code);
      benutzt();
    });
    addEventListener('keyup', (e) => this.unten.delete(e.code));
    const alles = () => { this.unten.clear(); this.frisch.clear(); };
    addEventListener('blur', alles);
    document.addEventListener('visibilitychange', alles);
  }

  lies(): Eingabe {
    const an = (c: string) => (this.unten.has(c) || this.frisch.has(c) ? 1 : 0);
    const kraft = an('ShiftLeft') || an('ShiftRight') ? 55 : 100;
    const e = {
      x: (an('KeyD') - an('KeyA')) * kraft,
      y: (an('KeyW') - an('KeyS')) * 100,
      tasten: an('Space') * Taste.Springen | an('KeyJ') * Taste.Angriff | an('KeyK') * Taste.Spezial | an('KeyL') * Taste.Schild,
    };
    this.frisch.clear();
    return e;
  }
}
