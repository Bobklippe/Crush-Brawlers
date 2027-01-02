/**
 * Wer und was gerade nicht im Bild ist: rundes Porträt am Rand mit Pfeil und Prozent, kleine Karte oben
 * und ein Blinken, bevor ein Geschoss von draußen hereinfliegt.
 */
import { einstellungen } from './einstellungen';
import type { Plattform } from './regeln/arena';
import type { Zustand } from './regeln/spiel';

interface Punkt { x: number; y: number }
export interface Blick {
  /** Mitte über dem Kopf je Kämpfer in Anteilen des Bildes, null = gerade nicht da. */
  orte: readonly (Punkt | null)[];
  farben: readonly string[];
  bilder: readonly string[];
  plattformen: readonly Plattform[];
  grenze: { links: number; rechts: number };
  /** Was das Bild in der Kampfebene zeigt, in Einheiten der Regeln. */
  sicht: { links: number; rechts: number; unten: number; oben: number };
  /** Ab hier abwärts liegen die Daumen, Anteil der Bildhöhe. */
  daumen: number;
}
/** Mehr Porträts würden den Rand zustellen. Die Nächsten zuerst. */
const HOECHSTENS = 3;
/** So viele Schritte vorher blinkt der Rand, wenn ein Geschoss kommt. */
const VORHER = 50;

const aussen = (o: Punkt): boolean => o.x < 0 || o.x > 1 || o.y < -0.02 || o.y > 1.06;
const weit = (o: Punkt): number => Math.max(-o.x, o.x - 1, -o.y, o.y - 1, 0);

/** Kommt das Geschoss bald ins Bild? Dann Seite und Höhe als Anteil des Bildes, sonst null. */
export function kommtHerein(g: { x: number; y: number; vx: number; vy: number }, s: Blick['sicht']): { rechts: boolean; hoch: number } | null {
  const rechts = g.x > s.rechts;
  if (!rechts && g.x >= s.links) return null;
  const weg = rechts ? g.x - s.rechts : s.links - g.x, tempo = rechts ? -g.vx : g.vx;
  if (tempo <= 0 || weg > tempo * VORHER) return null;
  const y = g.y + g.vy * (weg / tempo), hoch = (s.oben - y) / (s.oben - s.unten);
  return hoch < -0.05 || hoch > 1.05 ? null : { rechts, hoch: Math.min(0.94, Math.max(0.06, hoch)) };
}

export class Fernsicht {
  private readonly lupen: { el: HTMLElement; kopf: HTMLElement; zahl: HTMLElement; text: string; bild: string }[] = [];
  private readonly blinker: HTMLElement[] = [];
  private readonly karte = document.createElement('canvas');
  private da = 0;

  constructor(private readonly in_: HTMLElement) {
    this.karte.className = 'fernkarte';
    this.karte.setAttribute('aria-hidden', 'true');
    in_.prepend(this.karte);     // hinter den Namensschildern
  }

  private lupe(i: number) {
    return (this.lupen[i] ??= (() => {
      const e = document.createElement('div'), kopf = document.createElement('i'), zahl = document.createElement('b');
      e.className = 'lupe';
      e.append(kopf, zahl);
      this.in_.append(e);
      return { el: e, kopf, zahl, text: '', bild: '' };
    })());
  }

  /** Liefert, wer ein Porträt am Rand hat. Der braucht dann kein Namensschild mehr. */
  zeige(z: Zustand, b: Blick, dt: number): boolean[] {
    const draussen = b.orte.map((o, i) => ({ o, i })).filter((q): q is { o: Punkt; i: number } => !!q.o && aussen(q.o)).sort((p, q) => weit(p.o) - weit(q.o));
    const mit = b.orte.map(() => false);
    for (const { i } of draussen.slice(0, HOECHSTENS)) mit[i] = true;
    const belegt: Punkt[] = [];
    b.orte.forEach((o, i) => {
      if (!mit[i] || !o) { if (this.lupen[i]) this.lupen[i]!.el.style.opacity = '0'; return; }
      const l = this.lupe(i), gross = 62 * Math.min(1.15, Math.max(0.88, 1.15 - weit(o) * 0.4)), r = gross / 2 + 16;
      const x = Math.min(Math.max(o.x * innerWidth, r), innerWidth - r);
      let y = Math.min(Math.max(o.y * innerHeight, r + 62), Math.min(innerHeight - r - 92, b.daumen * innerHeight - r));
      for (const v of belegt) if (Math.abs(v.x - x) < 70 && Math.abs(v.y - y) < 74) y = v.y + 74;
      belegt.push({ x, y });
      const w = Math.atan2(o.y * innerHeight - y, o.x * innerWidth - x), text = `${Math.floor(z.kaempfer[i]!.prozent)}%`;
      if (l.text !== text) l.zahl.textContent = l.text = text;
      if (l.bild !== b.bilder[i]) l.kopf.style.backgroundImage = l.bild = b.bilder[i] ?? '';
      l.el.style.setProperty('--f', b.farben[i] ?? '#fff');
      l.el.style.setProperty('--w', `${w.toFixed(2)}rad`);
      l.el.style.opacity = '1';
      l.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${(gross / 62).toFixed(3)})`;
    });
    this.blinke(z, b);
    const seitlich = draussen.some(({ o }) => o.x < 0 || o.x > 1);
    this.da = Math.min(1, Math.max(0, this.da + (seitlich && einstellungen.fernkarte ? dt * 5 : -dt * 1.6)));
    this.karte.style.opacity = String(Math.min(1, this.da * 1.2));
    if (this.da > 0) this.male(z, b);
    return mit;
  }

  leere(): void {
    this.da = 0;
    this.karte.style.opacity = '0';
    for (const l of this.lupen) if (l) l.el.style.opacity = '0';
    for (const e of this.blinker) e.style.opacity = '0';
  }

  private blinke(z: Zustand, b: Blick): void {
    let n = 0;
    for (const g of z.geschosse) {
      const k = n < 4 && g.liegt < 0 ? kommtHerein(g, b.sicht) : null;
      if (!k) continue;
      const e = (this.blinker[n++] ??= (() => { const q = document.createElement('div'); q.className = 'schusswarnung'; this.in_.append(q); return q; })());
      e.style.setProperty('--f', b.farben[g.wer] ?? '#ffb02e');
      e.classList.toggle('rechts', k.rechts);
      e.style.top = `${(k.hoch * 100).toFixed(1)}%`;
      e.style.opacity = '1';
    }
    for (; n < this.blinker.length; n++) this.blinker[n]!.style.opacity = '0';
  }

  /** Umriss der Arena, farbige Punkte und mein Ausschnitt als Rahmen. */
  private male(z: Zustand, b: Blick): void {
    const c = this.karte, W = c.clientWidth, H = c.clientHeight, d = Math.min(2, devicePixelRatio || 1), s = c.getContext('2d');
    if (!s || !W) return;
    if (c.width !== Math.round(W * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
    s.setTransform(d, 0, 0, d, 0, 0);
    s.clearRect(0, 0, W, H);
    const fest = b.plattformen.filter((p) => !p.weg), links = Math.min(...fest.map((p) => p.links)) - 1500, rechts = Math.max(...fest.map((p) => p.rechts)) + 1500;
    const X = (x: number) => ((Math.min(rechts, Math.max(links, x)) - links) / (rechts - links)) * (W - 12) + 6, Y = (y: number) => H - 8 - ((Math.min(11000, Math.max(-2500, y)) + 2500) / 13500) * (H - 14);
    s.fillStyle = 'rgb(255 244 222 / 0.20)';
    const a = X(b.sicht.links), e = X(b.sicht.rechts);
    s.beginPath(); s.roundRect(a, 2, e - a, H - 4, 5); s.fill();
    s.strokeStyle = 'rgb(255 244 222 / 0.85)'; s.lineWidth = 1.5; s.stroke();
    for (const p of fest) {
      s.fillStyle = p.durchlaessig ? 'rgb(255 244 222 / 0.55)' : '#fff4de';
      s.fillRect(X(p.links), Y(p.oben), Math.max(2, X(p.rechts) - X(p.links)), p.durchlaessig ? 2 : 4);
    }
    z.kaempfer.forEach((k, i) => {
      if (!b.orte[i]) return;
      s.beginPath(); s.arc(X(k.x), Y(k.y + 900), 4.5, 0, 7); s.fillStyle = b.farben[i] ?? '#fff'; s.fill();
      s.strokeStyle = '#1d1233'; s.lineWidth = 1.5; s.stroke();
    });
  }
}
