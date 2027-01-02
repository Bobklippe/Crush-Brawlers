/**
 * Finger auf der großen Figur im Menü: Ein Finger dreht sie oder verschiebt die Kamerahöhe, zwei Finger holen sie heran, und nur das.
 * Die Richtung eines Fingers steht nach den ersten Bildpunkten fest, damit sie beim Drehen nicht auch noch hoch und runter wackelt.
 */
export interface Lupenziel {
  /** Anteil der Bildbreite und Dauer in Sekunden. */
  drehe(weg: number, dt: number): void;
  /** Anteil der Bildhöhe, nach unten positiv. */
  hebe(weg: number): void;
  /** `mal`: so viel näher. `wo`: Stelle, die dabei stehen bleibt, von -1 (unten) bis 1 (oben). */
  zoome(mal: number, wo: number): void;
  /** Zweimal getippt. */
  springe(wo: number): void;
}
interface Ort { x: number; y: number }
/** Ab so vielen Bildpunkten gilt es als Ziehen, darunter als Tippen. */
const SCHWELLE = 6;
const TIPPZEIT = 300, TIPPWEITE = 40;

export class Lupenfinger {
  private readonly finger = new Map<number, Ort>();
  private achse: '' | 'quer' | 'hoch' = '';
  private start: Ort = { x: 0, y: 0 };
  private wann = 0;
  private spreiz = 0;
  /** Bisher nur ein einzelner Finger, der sich nicht bewegt hat. */
  private tippt = false;
  private unten = 0;
  private letzter: (Ort & { wann: number }) | null = null;

  constructor(private readonly ziel: Lupenziel, private readonly bild: () => { b: number; h: number }) {}

  private wo(y: number): number { return 1 - (2 * y) / this.bild().h; }
  private abstand(): number { const [a, b] = [...this.finger.values()]; return Math.hypot(a!.x - b!.x, a!.y - b!.y); }

  runter(id: number, x: number, y: number, wann: number): void {
    // Ein dritter Finger tut nichts
    if (this.finger.size >= 2) return;
    this.finger.set(id, { x, y });
    this.ziel.drehe(0, 0);
    this.achse = '';
    this.start = { x, y };
    this.wann = wann;
    this.tippt = this.finger.size === 1;
    if (this.tippt) this.unten = wann; else { this.spreiz = this.abstand(); this.letzter = null; }
  }

  zieh(id: number, x: number, y: number, wann: number): void {
    const p = this.finger.get(id);
    if (!p) return;
    const dx = x - p.x, dy = y - p.y, { b, h } = this.bild();
    p.x = x; p.y = y;
    if (this.finger.size === 2) {
      const d = this.abstand(), [a, c] = [...this.finger.values()];
      // Liegen die Finger fast aufeinander, springt das Verhältnis
      if (d > 20 && this.spreiz > 20) this.ziel.zoome(d / this.spreiz, this.wo((a!.y + c!.y) / 2));
      this.spreiz = d;
      return;
    }
    if (!this.achse) {
      const wx = Math.abs(x - this.start.x), wy = Math.abs(y - this.start.y);
      if (Math.max(wx, wy) < SCHWELLE) return;
      this.achse = wx >= wy ? 'quer' : 'hoch';
      this.tippt = false;
      this.letzter = null;
      this.wann = wann;
      return;
    }
    if (this.achse === 'quer') this.ziel.drehe(dx / b, Math.max(wann - this.wann, 4) / 1000);
    else this.ziel.hebe(dy / h);
    this.wann = wann;
  }

  hoch(id: number, wann: number, abgebrochen = false): void {
    const p = this.finger.get(id);
    if (!p) return;
    this.finger.delete(id);
    // Bleibt nach dem Zoomen ein Finger liegen, fängt er neu an, sonst ruckt das Bild
    const rest = [...this.finger.values()][0];
    if (rest) { this.start = { ...rest }; this.achse = ''; this.wann = wann; return; }
    // Wer vor dem Loslassen kurz stillhält, will keinen Schwung
    if (this.achse === 'quer' && wann - this.wann > 90) this.ziel.drehe(0, 0);
    if (!this.tippt || abgebrochen || wann - this.unten > TIPPZEIT) { this.letzter = null; return; }
    const l = this.letzter;
    if (l && wann - l.wann < TIPPZEIT * 1.3 && Math.hypot(l.x - p.x, l.y - p.y) < TIPPWEITE) { this.letzter = null; this.ziel.springe(this.wo(p.y)); }
    else this.letzter = { x: p.x, y: p.y, wann };
  }
}
