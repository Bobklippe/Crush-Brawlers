import { Taste, type Eingabe } from '../regeln/spiel';

interface Belegung { links: string[]; rechts: string[]; hoch: string[]; runter: string[]; springen: string[]; angriff: string[]; spezial: string[]; schild: string[]; super: string[]; langsam: string[] }

/** Links auf der Tastatur: W, A, S, D und Leertaste, Schläge mit F, G, H oder J, K, L. */
const LINKS: Belegung = {
  links: ['KeyA'], rechts: ['KeyD'], hoch: ['KeyW'], runter: ['KeyS'], springen: ['Space'],
  angriff: ['KeyF', 'KeyJ'], spezial: ['KeyG', 'KeyK'], schild: ['KeyH', 'KeyL'], super: ['KeyE'], langsam: ['ShiftLeft'],
};
/** Rechts: Pfeiltasten, dazu M, Komma, Punkt und Minus oder der Ziffernblock. */
const RECHTS: Belegung = {
  links: ['ArrowLeft'], rechts: ['ArrowRight'], hoch: ['ArrowUp'], runter: ['ArrowDown'], springen: ['KeyM', 'Numpad0'],
  angriff: ['Comma', 'Numpad1'], spezial: ['Period', 'Numpad2'], schild: ['Slash', 'Numpad3'], super: ['Numpad5'], langsam: ['ShiftRight'],
};
const BELEGT = new Set([LINKS, RECHTS].flatMap((b) => Object.values(b).flat() as string[]));

/** Eine Tastatur für einen oder zwei Spieler. Allein gelten beide Hälften. */
export class Tastatur {
  private readonly unten = new Set<string>();
  /** Kurze Drücke zwischen zwei Schritten dürfen nicht verloren gehen. */
  private readonly frisch = new Set<string>();

  /** Ist die Superleiste voll? Nur dann tut die Supertaste etwas. Linke und rechte Hälfte. */
  superBereit: [boolean, boolean] = [false, false];

  constructor(benutzt: () => void) {
    addEventListener('keydown', (e) => {
      if (!BELEGT.has(e.code) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLElement && e.target.closest('.menue, .auswahl')) return;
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

  private haelfte(b: Belegung, bereit: boolean): Eingabe {
    const an = (liste: string[]) => (liste.some((c) => this.unten.has(c) || this.frisch.has(c)) ? 1 : 0);
    return {
      x: (an(b.rechts) - an(b.links)) * (an(b.langsam) ? 55 : 100),
      y: (an(b.hoch) - an(b.runter)) * 100,
      tasten: an(b.springen) * Taste.Springen | an(b.angriff) * Taste.Angriff | an(b.spezial) * Taste.Spezial | an(b.schild) * Taste.Schild | (bereit && an(b.super) ? Taste.Schild | Taste.Spezial : 0),
    };
  }

  /** Linke und rechte Hälfte der Tastatur. */
  lies(): [Eingabe, Eingabe] {
    const e: [Eingabe, Eingabe] = [this.haelfte(LINKS, this.superBereit[0]), this.haelfte(RECHTS, this.superBereit[1])];
    this.frisch.clear();
    return e;
  }
}
