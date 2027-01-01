import { Taste, type Eingabe } from '../regeln/spiel';

/** Angeschlossene Controller in Standardbelegung: A Angriff, B Spezial, X oder Y Springen, Schultern Schild. */
export class Controller {
  constructor(private readonly benutzt: () => void) {}

  /** Alle Controller in der Reihenfolge, in der sie angeschlossen sind. */
  lies(): Eingabe[] {
    return [...(navigator.getGamepads?.() ?? [])].filter((g): g is Gamepad => !!g?.connected).map((p) => this.einer(p));
  }

  private startWar = false;
  /** Start oder Menü wurde gerade gedrückt. Genau einmal je Bild fragen. */
  start(): boolean {
    const an = [...(navigator.getGamepads?.() ?? [])].some((g) => !!g?.connected && !!g.buttons[9]?.pressed), neu = an && !this.startWar;
    this.startWar = an;
    return neu;
  }

  private einer(p: Gamepad): Eingabe {
    const an = (i: number) => ((p.buttons[i]?.pressed || (p.buttons[i]?.value ?? 0) > 0.4) ? 1 : 0);
    let x = p.axes[0] ?? 0, y = -(p.axes[1] ?? 0);
    const l = Math.hypot(x, y);
    if (l < 0.18) x = y = 0;
    else if (l > 1) { x /= l; y /= l; }
    // Bis kurz vor Anschlag zählt als voll, weil viele Sticks nie ganz 100 erreichen
    x = Math.max(-1, Math.min(1, x * 1.08)) + an(15) - an(14);
    y = Math.max(-1, Math.min(1, y * 1.08)) + an(12) - an(13);
    const e = {
      x: Math.round(Math.max(-1, Math.min(1, x)) * 100),
      y: Math.round(Math.max(-1, Math.min(1, y)) * 100),
      tasten: (an(2) | an(3)) * Taste.Springen | an(0) * Taste.Angriff | an(1) * Taste.Spezial | (an(4) | an(5) | an(6) | an(7)) * Taste.Schild,
    };
    if (e.x || e.y || e.tasten) this.benutzt();
    return e;
  }
}
