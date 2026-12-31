/**
 * Greifen und Hochheben, je nach sichtbarem Größenunterschied. Gilt von selbst für jede neue Figur.
 * Deutlich Kleinere werden an der Mitte gepackt und mit gestreckten Armen vor der Brust gehalten.
 * Alle anderen liegen waagerecht über dem Kopf, deutlich Größere packt man unten an den Beinen und hält sie oben trotzdem an der Körpermitte.
 */
import type { FigurWerte } from './werte';

export type Griffart = 'klein' | 'gleich' | 'gross';
export const HEBEN = {
  /** Sichtbare Größe des Gegriffenen in Prozent des Greifenden. */
  kleinBis: 70, grossAb: 140,
  /** Zupacken unten, danach so viele Schritte bis ganz oben. */
  packt: 3, schritte: 12,
  /** Wo er am Ende ist: Abstand nach vorn und Höhe der Füße in Prozent der Größe des Greifenden, bei Kleinen minus halbe eigene Größe. */
  vorBrust: { vorn: 40, hoch: 76 }, ueberKopf: { vorn: 5, hoch: 105 },
} as const;

/** So hoch ist jemand wirklich zu sehen. */
export const sichtbar = (w: FigurWerte): number => w.bildHoehe ?? w.hoehe;

export function griffart(wer: FigurWerte, wen: FigurWerte): Griffart {
  const v = (sichtbar(wen) * 100 / sichtbar(wer)) | 0;
  return v <= HEBEN.kleinBis ? 'klein' : v >= HEBEN.grossAb ? 'gross' : 'gleich';
}

/** Ort des Gehaltenen neben dem Greifenden: nach vorn und nach oben. `gehoben` läuft von 0 bis `HEBEN.schritte`. */
export function halteort(wer: FigurWerte, wen: FigurWerte, gehoben: number, abstand: number): { vorn: number; hoch: number } {
  const klein = griffart(wer, wen) === 'klein', ziel = klein ? HEBEN.vorBrust : HEBEN.ueberKopf, g = sichtbar(wer);
  const vorn = (g * ziel.vorn / 100) | 0, hoch = ((g * ziel.hoch / 100) | 0) - (klein ? sichtbar(wen) >> 1 : 0);
  return { vorn: abstand + (((vorn - abstand) * gehoben / HEBEN.schritte) | 0), hoch: (hoch * gehoben / HEBEN.schritte) | 0 };
}
