/**
 * Die Zeitleiste: zeigt das Lied mit den Noten der gewählten Spur, den markierten Bereich und alles, was nur an einer Stelle gilt.
 * Zwei Finger zoomen immer und nur das. Ein Finger zieht die Balken oder den Bereich, auf freier Fläche schiebt er die Ansicht, Antippen springt hin.
 */
import { effekt } from './effekte';
import type { ZeilenId } from './genres';
import { baueTakt, faden, liedlaenge, RASTER, uhrzeit, type Bereich, type Lied, type Note, type Stelle, type Teil } from './satz';

export interface Nadel { id: number; name: string; stelle: Stelle; zeile: ZeilenId }
interface Halter {
  lied(): Lied; teil(): Teil; zeile(): ZeilenId; nadeln(): Nadel[]; neueNadel(): Stelle | null; loop(): boolean;
  /** Markierter Bereich in Rasterteilen und der Bereich des Liedes, zu dem er gehört. */
  grenzen(): [number, number] | null; gewaehlt(): number | null;
  springe(pos: number): void; setzeGrenzen(von: number, bis: number): void; nimm(b: Bereich): void;
}
/** Platz links und rechts, damit man die Griffe auch ganz am Rand noch fassen kann. */
const RAND = 24, GRIFF = 34;
const frei = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Ein Schlag mit Bruchteil, wie man ihn liest: 4½ oder 2⅓. */
export const schlagwort = (s: number): string => { const g = Math.floor(s + 0.01), b = Math.round((s - g) * 6); return `${g}${['', '⅙', '⅓', '½', '⅔', '⅚'][b] ?? ''}`; };
export const MALZEICHEN: Record<number, string> = { 0.5: '½', 1: '1×', 2: '2×' };
export const bandname = (b: Bereich): string => [b.tempo ? MALZEICHEN[b.tempo] : '', ...Object.entries(b.fx).map(([id, w]) => `${w.length ? '' : 'ohne '}${effekt(id).name}`)].filter(Boolean).join(', ');

export class Zeitleiste {
  private ab = 0; private weite = 0;
  private readonly tafel = document.createElement('canvas'); private readonly ebene = document.createElement('div'); private readonly kopf = document.createElement('span'); private readonly blase = document.createElement('span');
  private bild = ''; private breit = 0;
  private finger = new Map<number, number>();
  private zug: { art: 'von' | 'bis' | 'ganz' | 'schieben'; x0: number; x: number; y: number; weit: boolean; griff: number; start: [number, number]; ab: number; jetzt: [number, number] } | null = null;
  private kneif: { abstand: number; weite: number; pos: number } | null = null;
  private beruehrt = -1e9;
  private noten: { schluessel: string; n: (Note & { pos: number })[] } = { schluessel: '', n: [] };
  constructor(private readonly el: HTMLElement, private readonly h: Halter) {
    this.tafel.setAttribute('aria-hidden', 'true'); this.kopf.className = 'zeiger'; this.blase.className = 'blase'; this.blase.hidden = true; this.ebene.className = 'ebene';
    el.append(this.tafel, this.ebene, this.kopf, this.blase);
    el.addEventListener('pointerdown', (e) => this.runter(e)); el.addEventListener('pointermove', (e) => this.zieh(e));
    el.addEventListener('pointerup', (e) => this.hoch(e, true)); el.addEventListener('pointercancel', (e) => this.hoch(e, false));
    el.addEventListener('wheel', (e) => {
      e.preventDefault(); this.beruehrt = performance.now();
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) { this.schiebe(this.ab + ((e.deltaX || e.deltaY) / this.platz) * this.weite); return; }
      this.zoome(Math.exp(Math.max(-120, Math.min(120, e.deltaY)) * 0.003), this.posBei(this.x(e)));
    }, { passive: false });
    new ResizeObserver(() => { this.bild = ''; this.male(); }).observe(el);
  }
  private get ganz(): number { return faden(this.h.lied()).akkorde.length * RASTER; }
  private get takt(): number { return faden(this.h.lied()).schlaege * RASTER; }
  private get platz(): number { return Math.max(1, this.breit - 2 * RAND); }
  private x(e: PointerEvent | WheelEvent): number { return e.clientX - this.el.getBoundingClientRect().left; }
  private posBei(x: number): number { return this.ab + ((x - RAND) / this.platz) * this.weite; }
  private xBei(pos: number): number { return RAND + ((pos - this.ab) / this.weite) * this.platz; }
  get gezoomt(): boolean { return this.weite < this.ganz - 1; }
  /** Was man gerade sieht, in Rasterteilen. */
  get sicht(): [number, number] { return [this.ab, this.ab + this.weite]; }
  /** Wie genau gerastet wird: je näher man heran ist, desto feiner. */
  get schritt(): number { const schlag = (RASTER / this.weite) * this.platz; return schlag >= 56 ? (faden(this.h.lied()).drei ? 8 : 12) : schlag >= 15 ? RASTER : this.takt; }

  private halteFest(): void { const g = this.ganz; if (!this.weite || this.weite > g) this.weite = g; this.weite = Math.max(Math.min(g, this.takt), this.weite); this.ab = Math.min(g - this.weite, Math.max(0, this.ab)); }
  private schiebe(ab: number): void { this.ab = ab; this.male(); }
  /** `mal` kleiner als 1 geht näher heran. `mitte` bleibt dabei an ihrem Platz. */
  zoome(mal: number, mitte = this.ab + this.weite / 2): void {
    const teil = (mitte - this.ab) / this.weite;
    this.weite = Math.max(Math.min(this.ganz, this.takt), Math.min(this.ganz, this.weite * mal)); this.ab = mitte - teil * this.weite;
    this.beruehrt = performance.now(); this.male();
  }
  /** Holt einen Bereich ins Bild, groß genug zum Anfassen. */
  zeige(von: number, bis: number): void {
    const will = Math.min(this.weite, ((bis - von) * this.platz) / 84);
    if (will < this.weite - 1 || von < this.ab || bis > this.ab + this.weite) { this.weite = Math.max(will, (bis - von) * 1.3); this.ab = (von + bis) / 2 - this.weite / 2; }
    this.beruehrt = performance.now(); this.male();
  }

  // --- Finger ---

  private runter(e: PointerEvent): void {
    if ((e.target as HTMLElement).closest('button') || e.button > 0) return;
    this.el.setPointerCapture(e.pointerId); this.finger.set(e.pointerId, this.x(e)); this.beruehrt = performance.now();
    if (this.finger.size === 2) {
      // Der zweite Finger bricht das Ziehen ab, der alte Stand bleibt
      this.zug = null; this.blase.hidden = true;
      const [a, b] = [...this.finger.values()] as [number, number];
      this.kneif = { abstand: Math.max(20, Math.abs(a - b)), weite: this.weite, pos: this.posBei((a + b) / 2) };
      this.male(); return;
    }
    if (this.finger.size > 2 || this.kneif) return;
    const x = this.x(e), g = this.h.grenzen(), start: [number, number] = g ?? [0, 0];
    let art: 'von' | 'bis' | 'ganz' | 'schieben' = 'schieben';
    if (g) { const l = x - this.xBei(g[0]), r = x - this.xBei(g[1]), innen = Math.min(8, (r - l) / -6); if (l >= -GRIFF && l <= innen) art = 'von'; else if (r <= GRIFF && r >= -innen) art = 'bis'; else if (l > 0 && r < 0) art = 'ganz'; }
    this.zug = { art, x0: x, x, y: e.clientY - this.el.getBoundingClientRect().top, weit: false, griff: this.posBei(x) - (art === 'bis' ? start[1] : start[0]), start, ab: this.ab, jetzt: [...start] };
  }
  private zieh(e: PointerEvent): void {
    if (!this.finger.has(e.pointerId)) return;
    this.finger.set(e.pointerId, this.x(e)); this.beruehrt = performance.now();
    if (this.kneif) {
      if (this.finger.size < 2) return;
      const [a, b] = [...this.finger.values()] as [number, number], k = this.kneif;
      this.weite = Math.max(Math.min(this.ganz, this.takt), Math.min(this.ganz, (k.weite * k.abstand) / Math.max(20, Math.abs(a - b))));
      this.ab = k.pos - (((a + b) / 2 - RAND) / this.platz) * this.weite;
      this.male(); return;
    }
    const z = this.zug;
    if (!z) return;
    z.x = this.x(e);
    if (Math.abs(z.x - z.x0) > 6) z.weit = true;
    if (!z.weit) return;
    if (z.art === 'schieben') this.schiebe(z.ab - ((z.x - z.x0) / this.platz) * this.weite); else this.rechneZug();
  }
  private rechneZug(): void {
    const z = this.zug!, s = this.schritt, raste = (p: number) => Math.round(p / s) * s, roh = this.posBei(z.x) - z.griff, [von, bis] = z.start;
    if (z.art === 'von') z.jetzt = [Math.max(0, Math.min(raste(roh), bis - s > 0 ? bis - s : 0)), bis];
    else if (z.art === 'bis') z.jetzt = [von, Math.min(this.ganz, Math.max(raste(roh), von + s))];
    else { const a = Math.max(0, Math.min(raste(roh), this.ganz - (bis - von))); z.jetzt = [a, a + bis - von]; }
    const fest = z.art === 'bis' ? z.jetzt[1] : z.jetzt[0];
    this.blase.hidden = false; this.blase.textContent = this.ort(fest, z.art === 'bis');
    this.blase.style.left = `${Math.min(this.breit - 70, Math.max(70, this.xBei(fest)))}px`;
    this.male();
  }
  private hoch(e: PointerEvent, gilt: boolean): void {
    if (!this.finger.delete(e.pointerId)) return;
    if (this.kneif) { if (!this.finger.size) this.kneif = null; return; }
    const z = this.zug;
    this.zug = null; this.blase.hidden = true;
    if (!z || !gilt) { this.male(); return; }
    if (z.weit) { if (z.art !== 'schieben') this.h.setzeGrenzen(...z.jetzt); this.male(); return; }
    const pos = this.posBei(z.x), b = this.baender().filter((x) => x.id !== this.h.gewaehlt() && pos >= x.von && pos < x.bis);
    // Unten liegen die Bänder: antippen wählt eines aus
    if (b.length && z.y > this.el.clientHeight * 0.45) this.h.nimm(b[b.length - 1]!);
    else this.h.springe(Math.max(0, Math.min(this.ganz - RASTER, Math.floor(pos / RASTER) * RASTER)));
  }
  /** Takt und Schlag in Worten, das Ende zählt als letzter Schlag davor nicht mit. */
  ort(pos: number, ende = false): string { const t = Math.floor(pos / this.takt), s = (pos - t * this.takt) / RASTER + 1; return `${ende ? 'bis ' : ''}Takt ${t + 1}${s > 1 ? `, Schlag ${schlagwort(s)}` : ''}`; }

  // --- Malen ---

  private baender(): Bereich[] { const z = this.h.zeile(); return this.h.lied().bereiche.filter((b) => !b.zeile || b.zeile === z); }
  male(): void {
    this.breit = this.el.clientWidth;
    if (!this.breit) return;
    this.halteFest();
    const l = this.h.lied(), f = faden(l), takt = this.takt, lang = liedlaenge(l), proz = (p: number) => `${this.xBei(p).toFixed(1)}px`, weit = (a: number, b: number) => `${(((b - a) / this.weite) * this.platz).toFixed(1)}px`, da = (a: number, b: number) => b > this.ab - this.weite * 0.2 && a < this.ab + this.weite * 1.2;
    const proSek = (this.platz / this.weite) * (this.ganz / lang), abstand = [1, 2, 5, 10, 15, 30, 60].find((s) => s * proSek >= 46) ?? 120, g = this.zug && this.zug.art !== 'schieben' && this.zug.weit ? this.zug.jetzt : this.h.grenzen(), gew = this.h.gewaehlt(), nadel = this.h.neueNadel();
    const nadelort = (s: Stelle) => Math.min(this.ganz, s.takt * takt + s.schlag * RASTER);
    const teile: string[] = [];
    f.stellen.forEach((s, i) => { if (!s.i && da(i * takt, (i + s.von) * takt)) { const a = Math.max(i * takt, this.ab - this.weite * 0.1); teile.push(`<span class="teil ${s.teil.toLowerCase()}" style="left:${proz(a)};width:${weit(a, (i + s.von) * takt)}">${i * takt < this.ab ? `<i style="padding-left:${(this.xBei(this.ab) - this.xBei(a)).toFixed(0)}px"></i>` : ''}${s.teil}</span>`); } });
    const skala: string[] = [];
    for (let i = Math.max(0, Math.floor((this.ab / this.ganz) * lang / abstand)); i * abstand < lang; i++) { const p = ((i * abstand) / lang) * this.ganz; if (p > this.ab + this.weite) break; if (p >= this.ab - 1) skala.push(`<span class="skala" style="left:${proz(p)}">${uhrzeit(i * abstand)}</span>`); }
    const neu = teile.join('') + skala.join('')
      + this.baender().map((b) => { const [a, e] = b.id === gew && g ? g : [b.von, b.bis]; return da(a, e) ? `<span class="band${b.zeile ? '' : ' alle'}${b.id === gew ? ' gewaehlt' : ''}${b.tempo === 0.5 ? ' halb' : b.tempo === 2 ? ' doppelt' : ''}" style="left:${proz(a)};width:${weit(a, e)}">${frei(bandname(b))}</span>` : ''; }).join('')
      + (g ? `<span class="bereich${this.h.loop() ? ' loop' : ''}" style="left:${proz(g[0])};width:${weit(g[0], g[1])}"><i class="von"></i><i class="bis"></i></span>` : '')
      + this.h.nadeln().filter((n) => da(nadelort(n.stelle), nadelort(n.stelle))).map((n) => `<button class="nadel" data-nadel="${n.id}" style="left:${proz(nadelort(n.stelle))}" aria-label="Wunsch: ${frei(n.name)}" title="${frei(n.name)}"></button>`).join('')
      + (nadel ? `<span class="nadel neu" style="left:${proz(nadelort(nadel))}"></span>` : '') + this.hinweis();
    const sieht = `${neu}|${this.ab}|${this.weite}|${this.hole()}`;
    if (sieht === this.bild) return;
    this.bild = sieht; this.ebene.innerHTML = neu; this.maleNoten();
    this.el.setAttribute('aria-valuemax', String(Math.round(lang)));
  }
  private hinweis(): string {
    const z = this.h.zeile();
    return z === 'belohnung' ? '<span class="hinweis">Die Belohnung spielt nur nach einem Rauswurf</span>' : !this.h.lied().zeilen[z].staerke[this.h.teil()] ? '<span class="hinweis">Diese Spur schweigt in diesem Abschnitt</span>' : '';
  }
  /** Rechnet die Noten der gewählten Spur nur neu, wenn sich etwas geändert hat. */
  private hole(): string {
    const l = this.h.lied(), z = this.h.zeile(), teil = this.h.teil(), e = l.zeilen[z];
    const schluessel = JSON.stringify([l.melodie, l.genres, l.misch, l.gesummt, l.bereiche, { ...e, laut: 0, seite: 0, fx: 0 }, z === 'antwort' ? l.zeilen.melodie.staerke : 0, z, teil]);
    if (schluessel !== this.noten.schluessel) this.noten = { schluessel, n: z === 'belohnung' ? [] : faden(l).stellen.flatMap((_, i) => baueTakt(l, i, teil, z).map((n) => ({ ...n, pos: i * this.takt + n.t }))) };
    return schluessel;
  }
  private maleNoten(): void {
    const h = this.el.clientHeight, dicht = Math.min(2, devicePixelRatio || 1), c = this.tafel.getContext('2d')!, oben = 20, unten = h - 38;
    if (this.tafel.width !== Math.round(this.breit * dicht) || this.tafel.height !== Math.round(h * dicht)) { this.tafel.width = Math.round(this.breit * dicht); this.tafel.height = Math.round(h * dicht); }
    c.setTransform(dicht, 0, 0, dicht, 0, 0); c.clearRect(0, 0, this.breit, h);
    const schlag = (RASTER / this.weite) * this.platz, jeTakt = this.takt / RASTER, schritt = schlag >= 10 ? 1 : schlag * jeTakt >= 9 ? jeTakt : jeTakt * 4;
    for (let i = Math.ceil(this.ab / RASTER / schritt) * schritt; i * RASTER <= this.ab + this.weite + 0.5; i += schritt) { c.fillStyle = i % jeTakt ? 'rgb(255 255 255 / 0.07)' : 'rgb(255 255 255 / 0.2)'; c.fillRect(Math.round(this.xBei(i * RASTER)), oben, 1, h - oben - 16); }
    const n = this.noten.n;
    if (!n.length) return;
    const hoehen = [...new Set(n.map((x) => x.n))].sort((a, b) => a - b), trommel = !!n[0]!.trommel, tief = hoehen[0]!, spanne = Math.max(trommel ? 1 : 12, trommel ? hoehen.length - 1 : hoehen[hoehen.length - 1]! - tief), dick = Math.max(2, Math.min(5, (unten - oben) / spanne));
    c.fillStyle = '#d7c6ff';
    for (const x of n) { if (x.pos + x.d < this.ab || x.pos > this.ab + this.weite) continue; const a = Math.max(0, this.xBei(x.pos)), y = unten - dick - ((trommel ? hoehen.indexOf(x.n) : x.n - tief) / spanne) * (unten - oben - dick); c.globalAlpha = 0.45 + 0.55 * Math.min(1, x.v); c.fillRect(a, y, Math.max(1.6, trommel ? 2.5 : Math.min(this.breit, this.xBei(x.pos + x.d)) - a - 0.8), dick); }
    c.globalAlpha = 1;
  }
  /** Jedes Bild: Zeiger nachführen, beim Spielen mitblättern, beim Ziehen am Rand weiterschieben. */
  tick(pos: number, laeuft: boolean): void {
    if (!this.breit) return;
    const z = this.zug;
    if (z?.weit && z.art !== 'schieben' && this.gezoomt) { const d = z.x < 30 ? -1 : z.x > this.breit - 30 ? 1 : 0; if (d) { const ab = this.ab; this.ab += d * this.weite * 0.012; this.halteFest(); if (ab !== this.ab) this.rechneZug(); } }
    if (laeuft && this.gezoomt && !this.finger.size && performance.now() - this.beruehrt > 2500 && (pos < this.ab || pos > this.ab + this.weite * 0.98)) this.schiebe(pos - this.weite * 0.06);
    const x = this.xBei(pos);
    this.kopf.style.transform = `translateX(${x.toFixed(1)}px)`; this.kopf.style.opacity = x < 0 || x > this.breit ? '0' : '1';
  }
}
