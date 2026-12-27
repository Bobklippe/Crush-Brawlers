/** Alles, was fliegt oder liegt: Dachziegel, Lichtstoß und Laternenfalle. */
import { GESCHOSSE, Schlag, Wurfding } from './angriffe';
import type { Arena } from './arena';
import { blocke, hoeheVon, schleudere, spezialVon, unverwundbar, Lage, type Ereignis, type Geschoss, type Hieb, type Zustand, verbuendet } from './spiel';
import { MOND, type FigurWerte } from './werte';

/** Neues Geschoss vor der Figur. Sind schon zu viele unterwegs, verschwindet das älteste. */
export function wirf(z: Zustand, wer: number, art: number, ereignisse: Ereignis[]): void {
  const k = z.kaempfer[wer], a = GESCHOSSE[art];
  if (!k || !a) return;
  const eigene = z.geschosse.filter((g) => g.wer === wer && g.art === art);
  if (eigene.length >= a.hoechstens) z.geschosse.splice(z.geschosse.indexOf(eigene[0]!), 1);
  z.geschosse.push({ art, wer, x: k.x + k.blick * a.start[0], y: k.y + a.start[1], vx: k.blick * a.vx, vy: a.vy, zeit: 0, staerke: 100 + k.ladung * 2, liegt: -1, gross: 100 + k.ladung * 2, getroffen: 0 });
  ereignisse.push({ art: 'geworfen', wer, was: art });
}

/** Tildas Superangriff: Ziegel prasseln rund um den nächsten Gegner vor ihr herab, zuletzt fällt dort ein Schornstein. Alles zielt auf die Stelle, an der er beim Wurf stand. */
export function lawine(z: Zustand, wer: number, anzahl: number, ereignisse: Ereignis[]): void {
  const k = z.kaempfer[wer], a = GESCHOSSE[Wurfding.Hagel]!, s = GESCHOSSE[Wurfding.Schornstein]!;
  if (!k) return;
  const neu = (art: number, weit: number, hoch: number, g: typeof a) => z.geschosse.push({ art, wer, x: k.x + k.blick * weit, y: Math.max(0, k.y) + hoch, vx: k.blick * g.vx, vy: g.vy, zeit: 0, staerke: 100, liegt: -1, gross: 100, getroffen: 0 });
  let weit = 4200;
  z.kaempfer.forEach((o, i) => {
    const d = (o.x - k.x) * k.blick;
    if (o.leben > 0 && !verbuendet(z, i, wer) && d > 600 && d < 9000 && (weit === 4200 || d < weit)) weit = d;
  });
  for (let i = 0; i < anzahl; i++) neu(Wurfding.Hagel, weit - 700 + (((i * 5) % anzahl) * 2 - anzahl) * 160, a.start[1] + i * 1000, a);
  neu(Wurfding.Schornstein, weit, s.start[1] + (anzahl + 1) * 1000, s);
  ereignisse.push({ art: 'geworfen', wer, was: Wurfding.Hagel });
}

/** Adnayas Superangriff: Der Mond stürzt auf das Zielkreuz. Ein kleiner trifft härter als ein großer. */
export function mond(z: Zustand, wer: number, ereignisse: Ereignis[]): void {
  const k = z.kaempfer[wer], a = GESCHOSSE[Wurfding.Mond]!;
  if (!k) return;
  const gross = k.zielGross, staerke = 100 - (((100 - MOND.schwaechster) * (gross - MOND.kleinster)) / (MOND.groesster - MOND.kleinster) | 0);
  z.geschosse.push({ art: Wurfding.Mond, wer, x: k.zielX, y: Math.max(0, k.y) + a.start[1], vx: 0, vy: a.vy, zeit: 0, staerke, liegt: -1, gross, getroffen: 0 });
  ereignisse.push({ art: 'geworfen', wer, was: Wurfding.Mond });
}

const beruehrt = (g: Geschoss, halb: number, x0: number, x1: number, y0: number, y1: number) =>
  g.x + halb >= x0 && g.x - halb <= x1 && g.y + halb >= y0 && g.y - halb <= y1;

export function bewegeGeschosse(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[], kampf: boolean): void {
  const bleiben: Geschoss[] = [];
  for (const g of z.geschosse) {
    const a = GESCHOSSE[g.art];
    if (!a) continue;
    g.zeit++;
    if (a.waechst) g.gross += a.waechst;
    const halb = (a.halb * g.gross / 100) | 0;
    const altY = g.y;
    if (g.liegt < 0) {
      g.x += g.vx;
      g.y += g.vy;
      g.vy -= a.schwerkraft;
    }
    let weg = g.zeit >= a.dauer ? 1 : 0;      // 1: verlischt, 2: prallt auf, 3: hat getroffen
    if (g.liegt < 0 && (a.schwerkraft || a.durch)) arena.plattformen.forEach((p, i) => {
      const unten = a.liegt ? 0 : halb;
      if (weg || (a.durch && p.durchlaessig) || g.x < p.links || g.x > p.rechts || altY - unten < p.oben || g.y - unten > p.oben || g.vy > 0) return;
      g.y = p.oben + unten;
      if (a.liegt) { g.liegt = i; g.vx = 0; } else weg = 2;
      if (a.durch) ereignisse.push({ art: 'mond', wer: g.wer, x: g.x, y: p.oben, gross: g.gross });
    });
    // Gegen die Hauswand
    if (!weg && g.liegt < 0) for (const p of arena.plattformen) if (!p.durchlaessig && g.y < p.oben - 100 && g.x > p.links && g.x < p.rechts) weg = 2;

    // Aus der Luft schlagen
    if (!weg && kampf && g.zeit > 2 && !a.fest) z.kaempfer.forEach((k, von) => {
      const w = werte[von] ?? werte[0];
      if (weg || verbuendet(z, von, g.wer) || !w || k.lage !== Lage.Angriff || k.laedt > 0 || k.starre > 0) return;
      const s = k.angriff >= Schlag.SpezialStand ? spezialVon(k, w) : w.angriffe[k.angriff];
      if (!s || s.schaden === 0 || k.zeit <= s.anlauf || k.zeit > s.anlauf + s.aktiv) return;
      if (!a.liegt && 'spiegelt' in s && s.spiegelt) return;     // das Blech zerschlägt nichts, es wirft zurück
      const x0 = k.x + (k.blick > 0 ? s.kasten[0] : -s.kasten[1]), x1 = k.x + (k.blick > 0 ? s.kasten[1] : -s.kasten[0]);
      if (beruehrt(g, halb, x0, x1, k.y + s.kasten[2], k.y + s.kasten[3])) weg = 2;
    });

    // Der Mond trifft auch noch im Moment des Aufpralls, mit seiner Druckwelle
    const breit = a.durch && weg === 2 ? (halb * MOND.welle / 100) | 0 : halb, prallt = a.durch && weg === 2;
    if (prallt) weg = 0;
    if (!weg && kampf && g.zeit > (a.scharfAb ?? 0)) z.kaempfer.forEach((o, auf) => {
      const w = werte[auf] ?? werte[0];
      if (weg || (g.getroffen & (1 << auf)) || verbuendet(z, auf, g.wer) || !w || unverwundbar(o)) return;
      if (!beruehrt(g, breit, o.x - w.halbeBreite, o.x + w.halbeBreite, o.y, o.y + hoeheVon(o, w))) return;
      const schaden = (a.schaden * g.staerke / 100) | 0;
      const s = o.lage === Lage.Angriff ? spezialVon(o, w) : undefined;
      if (s?.spiegelt && !a.liegt && !a.fest && o.zeit >= s.spiegelt[0] && o.zeit <= s.spiegelt[1]) {
        g.wer = auf;
        g.vx = (-g.vx * 13 / 10) | 0;
        if (g.vx * o.blick < 0) o.blick = -o.blick;
        g.vy = a.schwerkraft ? 70 : 0;
        g.staerke = Math.min((g.staerke * 13 / 10) | 0, 300);
        g.zeit = 0;
        ereignisse.push({ art: 'gespiegelt', wer: auf, x: g.x, y: g.y });
        return;
      }
      if (a.durch) g.getroffen |= 1 << auf;
      else weg = 3;
      const hieb: Hieb = { von: g.wer, auf, a: g.staerke < 100 ? { ...a, wachs: (a.wachs * g.staerke / 100) | 0 } : a, schaden, richtung: a.liegt || a.durch ? (o.x >= g.x ? 1 : -1) : g.vx < 0 ? -1 : 1, angriff: a.schlag, x: a.liegt ? (g.x + o.x) >> 1 : g.x, y: a.liegt ? g.y + 500 : g.y, fern: true };
      const k = z.kaempfer[g.wer];
      if (k && !blocke(o, k, hieb, ereignisse)) schleudere(z, hieb, w, arena, ereignisse);
    });
    if (prallt) weg = 2;
    const e = arena.grenze;
    if (g.x < e.links || g.x > e.rechts || g.y < e.unten) weg = 1;
    if (weg) ereignisse.push({ art: 'geschossEnde', wer: g.wer, was: g.art, x: g.x, y: g.y, wie: weg });
    else bleiben.push(g);
  }
  z.geschosse = bleiben;
}
