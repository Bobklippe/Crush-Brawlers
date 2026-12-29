// Sehen wie ein Mensch: Den eigenen Kämpfer spürt man sofort, alle anderen erst nach der Reaktionszeit. Bewegungen denkt man voraus,
// einen neuen Schlag aber sieht man eben erst, wenn er schon läuft.
import type { Kaempfer, Zustand } from './spiel';
import { Lage } from './spiel';

/** Reaktionszeit in Schritten (48 je Sekunde), dazu schwankt sie. Übliche Werte für Menschen: rund 200 bis 250 Millisekunden, Ungeübte deutlich mehr. */
export const REAKTION = { sehrleicht: 22, leicht: 17, mittel: 13, schwer: 10 } as const;
const LAENGE = 32, SCHWANKT = 4;

/** Die letzten Bilder, die alle gesehen haben. Einmal je Kampf, nicht je Computer. */
export interface Rueckblick { bilder: { kaempfer: Kaempfer[]; geschosse: Zustand['geschosse'] }[]; schritt: number }
export const neuerRueckblick = (): Rueckblick => ({ bilder: [], schritt: -1 });

/** Einmal je Schritt vor dem Rechnen aufrufen. */
export function merkeBild(r: Rueckblick, z: Zustand): void {
  if (z.schritt === r.schritt) return;
  if (z.schritt < r.schritt) r.bilder.length = 0;
  r.schritt = z.schritt;
  r.bilder.push({ kaempfer: z.kaempfer.map((k) => ({ ...k })), geschosse: z.geschosse.map((g) => ({ ...g })) });
  if (r.bilder.length > LAENGE) r.bilder.shift();
}

/** Der Zustand, wie ihn dieser Kämpfer gerade wahrnimmt. */
export function sieht(r: Rueckblick, z: Zustand, wer: number, stufe: keyof typeof REAKTION): Zustand {
  // Mal ist man wacher, mal nicht: ändert sich etwa alle zwei Drittel Sekunden
  const wach = Math.imul((z.schritt >> 5) * 31 + wer * 7 + 11, 0x9e3779b1) >>> 28, um = Math.min(REAKTION[stufe] + (wach % (SCHWANKT * 2 + 1)) - SCHWANKT, r.bilder.length - 1);
  const alt = r.bilder[r.bilder.length - 1 - um];
  if (um <= 0 || !alt || alt.kaempfer.length !== z.kaempfer.length) return z;
  const kaempfer = z.kaempfer.map((k, i) => {
    const a = alt.kaempfer[i]!;
    // Neu erschienen oder ausgeschieden: Das bekommt jeder mit
    if (i === wer || a.leben !== k.leben || k.lage === Lage.Erscheinen || a.lage === Lage.Erscheinen) return k;
    const y = a.boden >= 0 ? a.y : a.y + a.vy * um - ((15 * um * um) >> 1);
    return { ...a, x: a.x + a.vx * um, y: a.boden >= 0 ? y : Math.max(y, Math.min(a.y, k.y)), zeit: a.lage === Lage.Angriff ? a.zeit + um : a.zeit, leben: k.leben, prozent: k.prozent, amEnde: k.amEnde };
  });
  // Geschosse fliegen gerade, nur neue übersieht man noch
  const geschosse = z.geschosse.filter((g) => g.wer === wer || alt.geschosse.some((a) => a.art === g.art && a.wer === g.wer));
  return { ...z, kaempfer, geschosse };
}
