// Spielt Kombos wie ein Mensch nach: erster Schlag, dann dem Gegner folgen und im richtigen Moment nachsetzen.
import { DACHGARTEN as DACH } from '../src/regeln/arena';
import { Schlag } from '../src/regeln/angriffe';
import { Lage, neuesSpiel, Phase, rechneSchritt, Taste, type Eingabe } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

/** Ohne obere Etagen, sonst landet der Hochgeschleuderte zufällig auf einer Gondel. */
const DACHGARTEN = { ...DACH, flach: true };
export const STARTER: Record<string, Eingabe[]> = {
  Leicht: [{ x: 0, y: 0, tasten: Taste.Angriff }], Seite: [{ x: 100, y: 0, tasten: Taste.Angriff }],
  Hoch: [{ x: 0, y: 100, tasten: Taste.Angriff }], Tief: [{ x: 0, y: -100, tasten: Taste.Angriff }],
  WurfVorn: [{ x: 100, y: 0, tasten: 0 }], WurfHoch: [{ x: 0, y: 100, tasten: 0 }], WurfTief: [{ x: 0, y: -100, tasten: 0 }],
};
/** Folgeschlag: Nummer und ob man dafür springt. */
export const FOLGEN: Record<string, { s: number; luft: boolean }> = {
  Nachschlag: { s: Schlag.Nachschlag, luft: false }, Seite: { s: Schlag.Seite, luft: false }, Lauf: { s: Schlag.Lauf, luft: false },
  Hoch: { s: Schlag.Hoch, luft: false }, Tief: { s: Schlag.Tief, luft: false },
  LuftNeutral: { s: Schlag.LuftNeutral, luft: true }, LuftVorn: { s: Schlag.LuftVorn, luft: true }, LuftHoch: { s: Schlag.LuftHoch, luft: true },
};

/** Gibt zurück, wie viele Folgeschläge den noch wehrlosen Gegner trafen. `lenkt` -1 bis 1, `reaktion` in Einzelbildern. */
export function spieleKombo(start: string, folgen: readonly string[], prozent: number, lenkt: number, reaktion: number, immer = false, figur: keyof typeof FIGUREN = 'tilda', gegen: keyof typeof FIGUREN = 'tilda'): number {
  const T = FIGUREN[figur], W = [T, FIGUREN[gegen]];
  const z = neuesSpiel(DACHGARTEN, 7, 2), nichts: Eingabe = { x: 0, y: 0, tasten: 0 };
  while (z.phase !== Phase.Kampf) rechneSchritt(z, [nichts, nichts], DACHGARTEN, W);
  z.kombosImmer = immer ? 1 : 0;
  const [k, o] = z.kaempfer as [typeof z.kaempfer[0] & object, typeof z.kaempfer[0] & object];
  for (const f of [k, o]) Object.assign(f, { y: 0, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0 });
  Object.assign(k, { x: -3000, blick: 1 });
  Object.assign(o, { x: -2200, blick: -1, prozent });
  const wurf = start.startsWith('Wurf');
  let n = -1, warte = 0, schritt = 0;
  for (; schritt < 260; schritt++) {
    let e: Eingabe = nichts;
    const frisch = (t: number) => (k.letzteTasten & t ? 0 : t);
    if (n < 0) {
      if (wurf) e = k.lage === Lage.Halten ? STARTER[start]![0]! : schritt === 0 ? { x: 0, y: 0, tasten: Taste.Schild | Taste.Angriff } : nichts;
      else if (schritt === 0) e = STARTER[start]![0]!;
    } else {
      const f = FOLGEN[folgen[n]!]!, a = T.angriffe[f.s]!, dx = o.x - k.x, zu = dx >= 0 ? 1 : -1;
      const t = a.anlauf + 2, wx = o.x + o.vx * t - (k.x + k.vx * t), wy = o.y + o.vy * t - 7 * t * t - (k.y + (f.luft ? k.vy * t - 7 * t * t : 0));
      const trifft = wx * k.blick > a.kasten[0] - 250 && wx * k.blick < a.kasten[1] + 150 && wy + W[1]!.hoehe > a.kasten[2] && wy < a.kasten[3];
      if (warte > 0) warte--;
      else if (f.s === Schlag.Nachschlag) e = { x: 0, y: 0, tasten: frisch(Taste.Angriff) };
      else if (k.lage === Lage.Angriff || k.lage === Lage.Werfen) e = nichts;
      else if (f.luft && k.boden >= 0) e = { x: zu * 100, y: 0, tasten: Taste.Springen };
      else {
        const hoch = f.s === Schlag.Hoch || f.s === Schlag.LuftHoch ? 100 : f.s === Schlag.Tief ? -100 : 0;
        const x = Math.abs(dx) < 250 ? 0 : zu * 100;
        e = trifft ? { x: hoch ? 0 : f.s === Schlag.LuftNeutral ? 0 : k.blick * 100, y: hoch, tasten: frisch(Taste.Angriff) } : { x, y: 0, tasten: f.luft && k.vy > 0 ? Taste.Springen : 0 };
      }
    }
    const wehrlos = o.lage === Lage.Getroffen && o.betaeubt > 0;
    for (const q of rechneSchritt(z, [e, { x: n < 0 ? 0 : lenkt * 100, y: 0, tasten: 0 }], DACHGARTEN, W)) {
      if (q.art !== 'treffer' || q.von !== 0) continue;
      if (n >= 0 && (!wehrlos || q.angriff !== FOLGEN[folgen[n]!]!.s)) return n;
      n++;
      warte = reaktion;
      if (n === folgen.length) return n;
    }
    if (n >= 0 && o.lage !== Lage.Getroffen && k.starre === 0) return n;
  }
  return Math.max(0, n);
}
