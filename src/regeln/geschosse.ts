/** Alles, was fliegt oder liegt: Dachziegel, Lichtstoß und Laternenfalle. */
import { kosinus, sinus } from './winkel';
import { schwerelos } from './traummond';
import { GESCHOSSE, Schlag, Wurfding } from './angriffe';
import { hoeheBei, type Arena } from './arena';
import { blocke, fussVon, hoeheVon, schleudere, spezialVon, unverwundbar, Lage, type Ereignis, type Geschoss, type Hieb, type Kaempfer, type Zustand, verbuendet } from './spiel';
import { RITTER, STRAHL, type FigurWerte } from './werte';

/** Neues Geschoss vor der Figur. Sind schon zu viele unterwegs, verschwindet das älteste. */
export function wirf(z: Zustand, wer: number, art: number, ereignisse: Ereignis[], blick = z.kaempfer[wer]?.blick ?? 1): void {
  const k = z.kaempfer[wer], a = GESCHOSSE[art];
  if (!k || !a) return;
  const eigene = z.geschosse.filter((g) => g.wer === wer && g.art === art);
  if (eigene.length >= a.hoechstens) z.geschosse.splice(z.geschosse.indexOf(eigene[0]!), 1);
  z.geschosse.push({ art, wer, x: k.x + blick * a.start[0], y: k.y + a.start[1], vx: blick * a.vx, vy: a.vy, zeit: 0, staerke: 100 + k.ladung * 2, liegt: -1, gross: 100 + k.ladung * 2, getroffen: 0 });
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
  for (let i = 0; i < anzahl; i++) neu(Wurfding.Hagel, weit - 700 + ((((i * 5) % anzahl) * 2 - anzahl) * 3000 / anzahl | 0), a.start[1] + i * 1000, a);
  neu(Wurfding.Schornstein, weit, s.start[1] + (anzahl + 1) * 1000, s);
  ereignisse.push({ art: 'geworfen', wer, was: Wurfding.Hagel });
}

/** Sojinas Geisterritter: Sie reiten von hinten an ihr vorbei durchs ganze Bild, abwechselnd am Boden und durch die Luft. Der letzte ist der König. */
export function ritte(z: Zustand, wer: number, anzahl: number, ereignisse: Ereignis[]): void {
  const k = z.kaempfer[wer];
  if (!k) return;
  for (let i = 0; i < anzahl; i++) {
    const art = i === anzahl - 1 ? Wurfding.Koenig : Wurfding.Ritter, a = GESCHOSSE[art]!;
    z.geschosse.push({ art, wer, x: k.x + k.blick * a.start[0], y: k.y + a.start[1] + (i === anzahl - 1 ? 0 : RITTER.hoehe[i % RITTER.hoehe.length]!), vx: k.blick * a.vx, vy: 0, zeit: -i * RITTER.abstand, staerke: 100, liegt: -1, gross: 100, getroffen: 0 });
  }
  ereignisse.push({ art: 'geworfen', wer, was: Wurfding.Ritter });
}

const beruehrt = (g: Geschoss, halb: number, x0: number, x1: number, y0: number, y1: number) =>
  g.x + halb >= x0 && g.x - halb <= x1 && g.y + halb >= y0 && g.y - halb <= y1;

export function bewegeGeschosse(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[], kampf: boolean): void {
  const bleiben: Geschoss[] = [];
  for (const g of z.geschosse) {
    const a = GESCHOSSE[g.art];
    if (!a) continue;
    g.zeit++;
    if (g.zeit <= 0) { bleiben.push(g); continue; }      // kommt erst noch
    if (a.waechst) g.gross += a.waechst;
    const halb = (a.halb * g.gross / 100) | 0;
    const altY = g.y;
    if (g.liegt < 0) {
      g.x += g.vx;
      g.y += g.vy;
      // Was vom Himmel kommt, kommt auch ohne Schwerkraft herunter. Alles andere fliegt dann geradeaus weiter
      if (!schwerelos(z) || g.art === Wurfding.Hagel || g.art === Wurfding.Schornstein) g.vy -= a.schwerkraft;
    }
    let weg = g.zeit >= a.dauer ? 1 : 0;      // 1: verlischt, 2: prallt auf, 3: hat getroffen
    if (g.liegt < 0 && a.schwerkraft) arena.plattformen.forEach((p, i) => {
      const unten = a.liegt ? 0 : halb;
      const oben = hoeheBei(p, g.x);
      if (weg || g.x < p.links || g.x > p.rechts || altY - unten < p.oben || g.y - unten > oben || g.vy > 0) return;
      g.y = oben + unten;
      if (a.liegt) { g.liegt = i; g.vx = 0; } else weg = 2;
    });
    // Was geradeaus fliegt, streicht über Hügel hinweg
    if (!weg && !a.schwerkraft) for (const p of arena.plattformen) if (p.profil && g.x > p.links && g.x < p.rechts && g.y >= p.oben) g.y = Math.max(g.y, hoeheBei(p, g.x) + 420);
    if (!weg && a.amBoden && !arena.plattformen.some((p) => !p.weg && g.x >= p.links && g.x <= p.rechts && Math.abs(hoeheBei(p, g.x) + a.start[1] - g.y) < 500)) weg = 1;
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

    if (!weg && kampf && g.zeit > (a.scharfAb ?? 0)) z.kaempfer.forEach((o, auf) => {
      const w = werte[auf] ?? werte[0];
      if (weg || (a.durch && g.getroffen & (1 << auf)) || verbuendet(z, auf, g.wer) || !w || unverwundbar(o)) return;
      if (!beruehrt(g, halb, o.x - w.halbeBreite, o.x + w.halbeBreite, fussVon(o), fussVon(o) + hoeheVon(o, w))) return;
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
      if (a.durch) g.getroffen |= 1 << auf; else weg = 3;
      const hieb: Hieb = { von: g.wer, auf, a: g.staerke < 100 ? { ...a, wachs: (a.wachs * g.staerke / 100) | 0 } : a, schaden, richtung: a.liegt ? (o.x >= g.x ? 1 : -1) : g.vx < 0 ? -1 : 1, angriff: a.schlag, x: a.liegt ? (g.x + o.x) >> 1 : g.x, y: a.liegt ? g.y + 500 : g.y, fern: true };
      const k = z.kaempfer[g.wer];
      if (k && !blocke(o, k, hieb, ereignisse)) schleudere(z, hieb, w, arena, ereignisse);
    });
    const e = arena.grenze;
    if (((g.x < e.links || g.x > e.rechts) && (!a.durch || g.x * g.vx > 0)) || g.y < e.unten) weg = 1;
    if (weg) ereignisse.push({ art: 'geschossEnde', wer: g.wer, was: g.art, x: g.x, y: g.y, wie: weg });
    else bleiben.push(g);
  }
  z.geschosse = bleiben;
}

/** So weit reicht der Dauerstrahl ab der Mündung. Hauswand und Boden halten ihn auf. */
export function strahlWeite(k: Kaempfer, arena: Arena): number {
  const c = kosinus(k.strahlWinkel), s = sinus(k.strahlWinkel);
  for (let d = 0; d < STRAHL.weite; d += 200) {
    const x = k.x + ((c * (STRAHL.start[0] + d) / 1000) | 0), y = k.y + STRAHL.start[1] + ((s * (STRAHL.start[0] + d) / 1000) | 0);
    for (const p of arena.plattformen) if (!p.weg && !p.durchlaessig && x > p.links && x < p.rechts && y < hoeheBei(p, x)) return d;
  }
  return STRAHL.weite;
}

/** Beepbobs Dauerstrahl trifft alle, die darin stehen, immer wieder. */
export function strahle(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  z.kaempfer.forEach((k, wer) => {
    if (!k.strahlt || k.starre > 0 || k.strahlEnergie % STRAHL.takt) return;
    const weite = strahlWeite(k, arena), c = kosinus(k.strahlWinkel), s = sinus(k.strahlWinkel);
    // Halbe Dicke, je nach Neigung auf Breite und Höhe verteilt
    const dickX = (STRAHL.halb * Math.abs(s) / 1000) | 0, dickY = (STRAHL.halb * Math.abs(c) / 1000) | 0;
    // Er schiebt dahin, wohin er zeigt. Nach unten drückt er niemanden, sonst wäre er am Abgrund zu hart
    const a = { ...STRAHL, stoss: [(STRAHL.stoss[0] * Math.abs(c) / 1000) | 0, Math.max(10, STRAHL.stoss[1] + ((60 * s / 1000) | 0))] as const };
    z.kaempfer.forEach((o, auf) => {
      const w = werte[auf] ?? werte[0];
      if (!w || verbuendet(z, auf, wer) || unverwundbar(o)) return;
      // Auch wer schon vor der Mündung am Lauf klebt, wird erfasst
      const unten = fussVon(o), oben = unten + hoeheVon(o, w);
      let y = 0, drin = false;
      for (let d = 200; d <= STRAHL.start[0] + weite && !drin; d += 200) {
        y = k.y + STRAHL.start[1] + ((s * d / 1000) | 0);
        drin = Math.abs(k.x + ((c * d / 1000) | 0) - o.x) <= w.halbeBreite + dickX && y + dickY >= unten && y - dickY <= oben;
      }
      if (!drin) return;
      const abwehr = o.lage === Lage.Angriff ? spezialVon(o, w) : undefined;
      // Tildas Blech lenkt den Strahl ab, solange sie es hochhält
      if (abwehr?.spiegelt && o.zeit >= abwehr.spiegelt[0] && o.zeit <= abwehr.spiegelt[1]) { ereignisse.push({ art: 'gespiegelt', wer: auf, x: o.x - k.blick * 300, y }); return; }
      const t: Hieb = { fern: true, von: wer, auf, a, schaden: STRAHL.schaden, richtung: k.blick, angriff: Schlag.Super, x: o.x, y };
      if (!blocke(o, k, t, ereignisse)) schleudere(z, t, w, arena, ereignisse);
    });
  });
}
