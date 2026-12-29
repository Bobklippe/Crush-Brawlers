import { deckt } from './daumen';
import { beiAenderung, einstellungen } from '../einstellungen';
import { Taste, type Eingabe } from '../regeln/spiel';
import { text } from '../texte';

type Knopfname = 'springen' | 'angriff' | 'spezial' | 'schild';
interface Knopf { name: Knopfname; bit: number; el: HTMLElement; x: number; y: number; dx: number; dy: number }

const ZEICHEN: Record<Knopfname, string> = {
  springen: '<path d="M12 4l7 8h-4v7H9v-7H5z"/>',
  angriff: '<path d="M7 10V7.5a1.6 1.6 0 013.2 0V6.4a1.6 1.6 0 013.2 0v.8a1.6 1.6 0 013.1.5v1a1.5 1.5 0 012.5 1.2V14a6 6 0 01-6 6h-2a6 6 0 01-5-3l-2.4-4.200a1.600 1.600 0 012.400-2z"/>',
  spezial: '<path d="M13.500 2L5 13.500h5.500L9 22l9.500-12.500H13z"/>',
  schild: '<path d="M12 3l7.500 2.600v5.600c0 4.700-3.200 8.100-7.500 9.800-4.300-1.700-7.500-5.100-7.500-9.800V5.600z"/>',
};

/** Mitte des Menüknopfs oben rechts. Auf halbem Weg von dort zur äußeren Taste liegt die Supertaste. */
const MENUE_Y = 34;

/** Gamepad auf dem Bildschirm: Stick an festem Platz links, vier Tasten als Raute rechts. */
export class TouchGamepad {
  readonly el = document.createElement('div');
  private readonly stick = document.createElement('div');
  private readonly knauf = document.createElement('div');
  private readonly feld = document.createElement('div');
  private readonly knoepfe: Knopf[];
  /** Rand des Tastenfelds zur Bildmitte hin, als Anteil der Breite. */
  private feldRand = 0.76;
  /** Oberkante der mittleren Tasten als Anteil der Höhe. */
  private feldOben = 0.6;
  private daumen: number | null = null;
  /** Feste Mitte des Sticks. Wandert nie mit, sonst fehlt am Bildrand der Weg nach außen. */
  private mx = 0;
  private my = 0;
  private readonly finger = new Map<number, number>();
  private x = 0;
  private y = 0;
  private frisch = 0;
  private r = 34;
  sichtbar = false;
  /** Leuchtet am Bildrand über den Tasten, sobald die Superleiste voll ist, und drückt beide zugleich. */
  private readonly stern = document.createElement('div');
  private bereit = false;
  private sternX = 0;
  private sternY = 0;

  constructor(eltern: HTMLElement) {
    this.el.className = 'gamepad';
    this.el.setAttribute('aria-hidden', 'true');
    this.stick.className = 'stick';
    this.knauf.className = 'knauf';
    this.stick.append(this.knauf);
    this.feld.className = 'raute';
    const lege = (name: Knopfname, bit: number, dx: number, dy: number): Knopf => {
      const el = document.createElement('div');
      el.className = `knopf ${name}`;
      el.innerHTML = `<svg viewBox="0 0 24 24">${ZEICHEN[name]}</svg><span data-text="${name}">${text(name)}</span>`;
      this.feld.append(el);
      return { name, bit, el, x: 0, y: 0, dx, dy };
    };
    this.knoepfe = [
      lege('springen', Taste.Springen, 0, 1), lege('angriff', Taste.Angriff, 1, 0),
      lege('spezial', Taste.Spezial, -1, 0), lege('schild', Taste.Schild, 0, -1),
    ];
    this.stern.className = 'superknopf';
    this.stern.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 1.500l2.800 6.900 7.400.6-5.600 4.800 1.700 7.200L12 17.100 5.700 21l1.700-7.200L1.800 9l7.400-.6z"/></svg>';
    this.feld.append(this.stern);
    this.el.append(this.stick, this.feld);
    eltern.append(this.el);
    eltern.addEventListener('pointerdown', (e) => this.start(e));
    eltern.addEventListener('pointermove', (e) => this.zieh(e));
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) eltern.addEventListener(n, (e) => this.ende(e));
    addEventListener('resize', () => this.ordne());
    addEventListener('blur', () => this.loslassen());
    document.addEventListener('visibilitychange', () => this.loslassen());
    beiAenderung(() => this.ordne());
    this.ordne();
  }

  zeige(an: boolean): void {
    if (an === this.sichtbar) return;
    this.sichtbar = an;
    this.el.classList.toggle('an', an);
    if (an) this.ordne();
    else this.loslassen();
  }

  setzeSuper(bereit: boolean): void {
    if (bereit === this.bereit) return;
    this.bereit = bereit;
    this.stern.classList.toggle('an', bereit);
  }

  /** Beepbobs Dauerstrahl ist bereit: Die Spezialtaste pulsiert türkis, solange sich Halten lohnt. */
  setzeStrahl(bereit: boolean): void { this.el.classList.toggle('strahlbereit', bereit); }

  /** In den Drachenkrallen: Die Angriffstaste blinkt schnell, damit man weiß, was zu tun ist. */
  setzeKralle(an: boolean): void { this.el.classList.toggle('kralle', an); }

  private ordne(): void {
    const e = einstellungen;
    this.r = 34 * e.knopfGroesse;   // sichtbarer Durchmesser 68, nie unter 61 Pixel
    const weite = this.r * 1.86;
    this.el.style.setProperty('--r', `${this.r}px`);
    this.el.style.setProperty('--weite', `${weite}px`);
    this.el.style.setProperty('--deck', String(e.knopfDeckkraft));
    this.el.classList.toggle('gespiegelt', e.gespiegelt);
    for (const k of this.knoepfe) {
      k.el.style.transform = `translate(${k.dx * weite}px, ${k.dy * weite}px)`;
    }
    const f = this.feld.getBoundingClientRect();
    const mx = f.left + f.width / 2, my = f.top + f.height / 2;
    for (const k of this.knoepfe) {
      k.x = mx + k.dx * weite;
      k.y = my + k.dy * weite;
    }
    // Genau über der äußeren Taste. Auf hohen Bildschirmen bleibt der Stern in Reichweite des Daumens
    const hoch = Math.max(weite * 1.6, Math.min(weite * 2.6, (my - MENUE_Y) / 2)), seite = e.gespiegelt ? -weite : weite;
    this.stern.style.transform = `translate(${seite}px, ${-hoch}px)`;
    this.sternX = mx + seite;
    this.sternY = my - hoch;
    // Der Schild ragt am höchsten ins Bild, neben ihm soll niemand verschwinden
    this.feldRand = (e.gespiegelt ? mx + this.r + 6 : mx - this.r - 6) / innerWidth;
    this.feldOben = (my - this.r - 6) / innerHeight;
    this.setzeStick();
  }

  /** Bereich zwischen Tasten und Bildrand, in dem Figuren gut zu sehen sind (Anteile der Breite), und ab welcher Höhe
   *  außen Tasten beginnen. Null ohne Gamepad. */
  freierBereich(): { von: number; bis: number; oben: number } | null {
    if (!this.sichtbar || innerHeight > 600) return null;   // Auf Tablets liegen die Tasten weit unter dem Geschehen
    return einstellungen.gespiegelt ? { von: this.feldRand, bis: 0.94, oben: this.feldOben } : { von: 0.06, bis: this.feldRand, oben: this.feldOben };
  }

  private setzeStick(): void {
    const e = einstellungen, c = getComputedStyle(this.stick), rand = parseFloat(e.gespiegelt ? c.paddingRight : c.paddingLeft) || 0;
    const seite = 84 + rand + e.stickWeit * Math.max(0, innerWidth * 0.32 - 84 - rand);
    this.mx = e.gespiegelt ? innerWidth - seite : seite;
    this.my = innerHeight - (78 + e.stickHoch * Math.max(0, innerHeight * 0.52 - 78));
    this.stick.style.transform = `translate(${this.mx}px, ${this.my}px)`;
  }

  private ruhestick(): void {
    this.knauf.style.transform = '';
    this.stick.classList.remove('aktiv');
  }

  /** Welche Tasten deckt dieser Finger ab? Zwischen zwei Nachbarn zählen beide (siehe `daumen.ts`). */
  private treffer(e: PointerEvent): number {
    const x = e.clientX, y = e.clientY;
    if (this.bereit && Math.hypot(x - this.sternX, y - this.sternY) < this.r * 1.1) return Taste.Schild | Taste.Spezial;
    return deckt(x, y, this.knoepfe, this.r, Math.max(e.width, e.height), Taste.Schild | Taste.Spezial);
  }

  private start(e: PointerEvent): void {
    if (e.pointerType === 'mouse' || !this.sichtbar) return;
    if (e.target instanceof HTMLElement && e.target.closest('button, .menue')) return;
    e.preventDefault();
    const stickSeite = einstellungen.gespiegelt ? e.clientX > innerWidth * 0.5 : e.clientX < innerWidth * 0.5;
    if (stickSeite) {
      if (this.daumen !== null) return;
      this.daumen = e.pointerId;
      this.stick.classList.add('aktiv');
      this.neige(e.clientX, e.clientY);
    } else {
      this.finger.set(e.pointerId, 0);
      this.druecke(e.pointerId, this.treffer(e));
    }
  }

  private zieh(e: PointerEvent): void {
    if (this.daumen === e.pointerId) this.neige(e.clientX, e.clientY);
    else if (this.finger.has(e.pointerId)) this.druecke(e.pointerId, this.treffer(e));
  }

  private ende(e: PointerEvent): void {
    if (this.daumen === e.pointerId) {
      this.daumen = null;
      this.x = this.y = 0;
      this.ruhestick();
    } else if (this.finger.delete(e.pointerId)) this.male();
  }

  private neige(x: number, y: number): void {
    // Überall auf der linken Hälfte zählt die Richtung von der festen Mitte aus, auch weit neben dem Ring
    const R = 52, RUHE = 7;
    let dx = x - this.mx, dy = y - this.my;
    const l = Math.hypot(dx, dy), zu = l > R ? R / l : 1;
    dx *= zu; dy *= zu;
    this.knauf.style.transform = `translate(${dx}px, ${dy}px)`;
    // Genau in der Mitte aufsetzen heißt stehen bleiben, danach steigt es ohne Sprung an
    const k = l < RUHE ? 0 : (Math.min(l, R) - RUHE) / Math.min(l, R);
    const f = (n: number) => Math.round(Math.max(-1, Math.min(1, (n * k) / (R * 0.88 - RUHE))) * 100);
    this.x = f(dx);
    this.y = f(-dy);
  }

  private druecke(id: number, bits: number): void {
    const davor = this.bits();
    this.finger.set(id, bits);
    const neu = this.bits() & ~davor;
    if (neu) {
      this.frisch |= neu;
      try { navigator.vibrate?.(9); } catch { /* nicht jedes Gerät kann das */ }
    }
    this.male();
  }

  private bits(): number {
    let b = 0;
    this.finger.forEach((n) => { b |= n; });
    return b;
  }

  private male(): void {
    const b = this.bits();
    for (const k of this.knoepfe) k.el.classList.toggle('gedrueckt', (b & k.bit) !== 0);
  }

  private loslassen(): void {
    this.daumen = null;
    this.finger.clear();
    this.x = this.y = this.frisch = 0;
    this.ruhestick();
    this.male();
  }

  lies(): Eingabe {
    const e = { x: this.x, y: this.y, tasten: this.bits() | this.frisch | (this.sichtbar ? Taste.Touch : 0) };
    this.frisch = 0;
    return e;
  }
}
