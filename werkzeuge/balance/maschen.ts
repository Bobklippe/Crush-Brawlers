// Sucht unfaire Maschen: ein Spieler, der stur immer dasselbe macht, und die längste Kombo, aus der man nicht herauskommt.
import { DACHGARTEN, type Arena } from '../../src/regeln/arena';
import { Schlag } from '../../src/regeln/angriffe';
import { Lage, neuesSpiel, Phase, rechneSchritt, kopiere, Taste, type Eingabe, type Zustand } from '../../src/regeln/spiel';
import { FIGUREN, type FigurWerte } from '../../src/regeln/werte';

interface Zug { x: number; y: number; t: number; luft?: boolean; halten?: boolean; fern?: boolean; s: number }
const A = Taste.Angriff, S = Taste.Spezial;
export const ZUEGE: Record<string, Zug> = {
  Leicht: { x: 0, y: 0, t: A, s: Schlag.Leicht }, Seite: { x: 100, y: 0, t: A, s: Schlag.Seite }, Hoch: { x: 0, y: 100, t: A, s: Schlag.Hoch }, Tief: { x: 0, y: -100, t: A, s: Schlag.Tief },
  WuchtSeite: { x: 100, y: 0, t: A, halten: true, s: Schlag.WuchtSeite }, WuchtHoch: { x: 0, y: 100, t: A, halten: true, s: Schlag.WuchtHoch }, WuchtTief: { x: 0, y: -100, t: A, halten: true, s: Schlag.WuchtTief },
  LuftNeutral: { x: 0, y: 0, t: A, luft: true, s: Schlag.LuftNeutral }, LuftVorn: { x: 100, y: 0, t: A, luft: true, s: Schlag.LuftVorn }, LuftHinten: { x: -100, y: 0, t: A, luft: true, s: Schlag.LuftHinten }, LuftHoch: { x: 0, y: 100, t: A, luft: true, s: Schlag.LuftHoch }, Stampfer: { x: 0, y: -100, t: A, luft: true, s: Schlag.LuftTief },
  SpezialStand: { x: 0, y: 0, t: S, fern: true, s: Schlag.SpezialStand }, SpezialSeite: { x: 100, y: 0, t: S, fern: true, s: Schlag.SpezialSeite }, SpezialHoch: { x: 0, y: 100, t: S, s: Schlag.SpezialHoch }, SpezialTief: { x: 0, y: -100, t: S, s: Schlag.SpezialTief }, SpezialSturz: { x: 0, y: -100, t: S, luft: true, s: Schlag.SpezialSturz },
  Griff: { x: 0, y: 0, t: Taste.Schild | A, s: -1 },
};
/** Zug, Abstand, Art. „vor“ rennt an, „schild“ wartet hinter dem Schild, „weg“ hält Abstand. */
export const VARIANTEN: string[] = Object.entries(ZUEGE).flatMap(([n, q]) => (q.fern ? [2200, 4500, 9000] : [1100, 1700, 2600]).flatMap((weit) => (q.fern ? ['vor', 'schild', 'weg'] : ['vor', 'schild']).map((art) => `${n} ${weit} ${art}`)));

const frei = (l: number): boolean => l === Lage.Stehen || l === Lage.Gehen || l === Lage.Rennen || l === Lage.Wenden || l === Lage.Luft || l === Lage.Landen || l === Lage.Schild;
/** Was der Sture drückt. `sonst` ist, was der gewöhnliche Computer täte: Damit kommt er zurück zur Arena und weicht Gefahren aus. */
export function stur(name: string, z: Zustand, wer: number, a: Arena, sonst: Eingabe): Eingabe {
  const [n, w, art] = name.split(' '), q = ZUEGE[n!]!, weit = Number(w), k = z.kaempfer[wer]!, brav = { ...sonst, tasten: sonst.tasten & ~(sonst.tasten & Taste.Schild ? 0 : A | S) };
  const frisch = (t: number) => (k.letzteTasten & (A | S) ? 0 : t);
  let o = null; for (const x of z.kaempfer) if (x !== k && x.leben > 0 && (!o || Math.abs(x.x - k.x) < Math.abs(o.x - k.x))) o = x;
  if (!o) return brav;
  if (k.lage === Lage.Halten) return { x: k.x > 0 ? 100 : -100, y: 0, tasten: 0 };
  // Aufladen: halten, dann loslassen
  if (q.halten && (k.lage === Lage.Angriff ? k.laedt > 0 && k.ladung < 6 : k.gehalten > 0 && k.gehalten < 14)) return { x: q.x * k.blick, y: q.y, tasten: A };
  if (!frei(k.lage)) return k.lage === Lage.Angriff ? { x: 0, y: 0, tasten: 0 } : sonst;
  const unter = a.plattformen.some((p) => !p.weg && k.x > p.links - 100 && k.x < p.rechts + 100 && p.oben <= k.y + 150);
  if (!unter) return sonst;
  const dx = o.x - k.x, zu = dx >= 0 ? 1 : -1, ab = Math.abs(dx), hoch = o.y - k.y, spur = q.y > 0 ? hoch > -900 && hoch < 3200 : q.luft && q.y < 0 ? hoch < 0 : Math.abs(hoch) < 1500;
  if (k.boden < 0 && !q.luft) return brav;
  const rand = (x: number) => a.plattformen.some((p) => !p.weg && k.x + x * 900 > p.links && k.x + x * 900 < p.rechts && Math.abs(p.oben - k.y) < 400);
  if (ab < weit && spur && !(q.luft && k.boden >= 0) && o.schutz < 6) {
    if (!q.y && !q.luft && k.blick !== zu && !(q.x && q.t)) return { x: zu * 45, y: 0, tasten: 0 };
    return { x: q.x ? q.x * (q.luft ? k.blick : zu) : 0, y: q.y, tasten: frisch(q.t) };
  }
  if (q.luft && k.boden >= 0 && ab < weit + 1500) return { x: zu * 100, y: 0, tasten: k.letzteTasten & Taste.Springen ? 0 : Taste.Springen };
  if (art === 'schild' && ab < 2600 && o.lage === Lage.Angriff && k.boden >= 0 && k.schild > 1500) return { x: 0, y: 0, tasten: Taste.Schild };
  if (art === 'weg' && ab < 3000 && rand(-zu)) return { x: -zu * 100, y: 0, tasten: 0 };
  if (k.boden < 0) return { x: ab < 300 ? 0 : zu * 100, y: 0, tasten: 0 };
  return rand(zu) && Math.abs(hoch) < 1500 ? { x: art === 'weg' && ab < weit ? 0 : zu * 100, y: 0, tasten: 0 } : brav;
}

const FLACH = { ...DACHGARTEN, flach: true };
const FOLGE = [...Object.keys(ZUEGE).filter((n) => !ZUEGE[n]!.halten && n !== 'Griff'), 'Nachschlag'];
const zug = (n: string): Zug => ZUEGE[n] ?? { x: 0, y: 0, t: A, s: Schlag.Nachschlag };
interface Stelle { z: Zustand; weg: string[]; schaden: number }
/** Setzt mit diesem Zug nach, bis er trifft oder der andere wieder handeln kann. */
function setzeNach(von: Stelle, n: string, lenkt: number, W: FigurWerte[]): Stelle | null {
  const q = zug(n), a = W[0]!.angriffe[q.s], z = kopiere(von.z), erster = !von.weg.length, k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  // `los` erst ab dem eigenen Druck: Der vorige Schlag klingt noch aus
  let druck = false, los = false;
  for (let i = 0; i < 110; i++) {
    const dx = o.x - k.x, zu = dx >= 0 ? 1 : -1, t = (a?.anlauf ?? 8) + 1, wx = (dx + (o.vx - k.vx) * t) * k.blick, wy = o.y - k.y + (o.vy - (k.boden < 0 ? k.vy : 0)) * t - (k.boden < 0 ? 0 : o.boden < 0 ? 7 * t * t : 0);
    const passt = a && q.s < Schlag.WurfVorn ? wx > a.kasten[0] - 250 && wx < a.kasten[1] + 150 && wy + W[1]!.hoehe > a.kasten[2] && wy < a.kasten[3] : Math.abs(dx) < 2600 && Math.abs(wy) < 2200;
    let e: Eingabe = { x: 0, y: 0, tasten: 0 };
    if (n === 'Nachschlag') { if (!druck && k.starre === 0) { if (k.lage !== Lage.Angriff || k.angriff !== Schlag.Leicht) return null; if (!(k.letzteTasten & A)) { e = { x: 0, y: 0, tasten: A }; druck = k.zeit > 5; } } }
    else if (!los && frei(k.lage) && k.starre === 0) {
      if (q.luft && k.boden >= 0) e = { x: Math.abs(dx) < 250 ? 0 : zu * 100, y: 0, tasten: k.letzteTasten & Taste.Springen ? 0 : Taste.Springen };
      else if (passt || erster) { if (!(k.letzteTasten & q.t)) e = { x: q.x * (q.luft ? k.blick : zu), y: q.y, tasten: q.t }; druck = druck || !!e.tasten; }
      else e = { x: Math.abs(dx) < 250 ? 0 : zu * 100, y: 0, tasten: q.luft && k.vy > 0 ? Taste.Springen : 0 };
    }
    if (druck && k.lage === Lage.Angriff && k.starre === 0) los = true;
    const wehrlos = o.lage === Lage.Getroffen && o.betaeubt > 0;
    for (const x of rechneSchritt(z, [e, { x: erster ? 0 : lenkt * 100, y: 0, tasten: 0 }], FLACH, W)) {
      if (x.art !== 'treffer' || x.von !== 0) continue;
      if (!erster && !wehrlos) return null;
      return { z, weg: [...von.weg, n], schaden: von.schaden + x.schaden };
    }
    if (!erster && o.lage !== Lage.Getroffen) return null;
    if (los && k.lage !== Lage.Angriff && k.starre === 0 && !z.geschosse.length) return null;
  }
  return null;
}
/** Längste Kombo ohne Ausweg: Der Getroffene darf in jede Richtung lenken, gezählt wird seine beste Wahl. */
export function kombo(figur: keyof typeof FIGUREN, gegen: keyof typeof FIGUREN, prozent: number, lenkungen: readonly number[] = [-1, 0, 1]): { weg: string[]; schaden: number; serie: number } {
  const W = [FIGUREN[figur], FIGUREN[gegen]] as FigurWerte[]; let bestes: { weg: string[]; schaden: number; serie: number } | null = null;
  for (const lenkt of lenkungen) {
    const z = neuesSpiel(FLACH, 7, 2), nichts: Eingabe = { x: 0, y: 0, tasten: 0 };
    while (z.phase !== Phase.Kampf) rechneSchritt(z, [nichts, nichts], FLACH, W);
    for (const f of z.kaempfer) Object.assign(f, { y: 0, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0 });
    Object.assign(z.kaempfer[0]!, { x: -2500, blick: 1 }); Object.assign(z.kaempfer[1]!, { x: -1700, blick: -1, prozent });
    let strahl: Stelle[] = [{ z, weg: [], schaden: 0 }], top: Stelle = strahl[0]!;
    for (let tief = 0; tief < 14 && strahl.length; tief++) {
      const neu = strahl.flatMap((s) => FOLGE.map((n) => setzeNach(s, n, lenkt, W)).filter((x): x is Stelle => !!x));
      // Nicht nur die teuersten behalten: Je letztem Zug kommen höchstens zwei weiter
      const je: Record<string, number> = {}; strahl = neu.sort((x, y) => y.schaden - x.schaden).filter((x) => (je[x.weg.at(-1)!] = (je[x.weg.at(-1)!] ?? 0) + 1) <= 2).slice(0, 14);
      if (strahl[0]) top = strahl[0];
    }
    if (!bestes || top.schaden < bestes.schaden) bestes = { weg: top.weg, schaden: top.schaden, serie: top.weg.length };
  }
  return bestes!;
}
