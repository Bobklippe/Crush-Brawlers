/** Je Gesichtsteil ein Platz für die Kamera und fünf fertige Vorschläge. Ein Vorschlag ist nur eine Stellung der Regler dieses Teils und passt auf jeden Crush. */
import type { Teil, Werte } from '../bild/gesichtsform';

export interface Vorlage { name: string; werte: Werte }
/** `ort` und `hoch` in Augenabständen, mit `m` ab Mundhöhe gezählt. `winkel` dreht den Kopf: 0 von vorn, 1,57 von der Seite. */
export interface Stelle { name: string; ort: readonly [x: number, y: number, z: number]; m?: true; hoch: number; winkel: number; /** Ohne Haare und Bart zeigen. `bart`: nur bei Figuren mit Bart. */ kahl?: true | 'bart'; vorlagen: readonly Vorlage[] }
const V = (name: string, werte: Werte): Vorlage => ({ name, werte });
export const SCHRAEG = 0.55, SEITE = 1.5;
export const STELLEN: Record<Teil, Stelle> = {
  kopf: { name: 'Ganzer Kopf', ort: [0, -0.1, -0.4], hoch: 4.6, winkel: SCHRAEG, vorlagen: [
    V('Schmal und lang', { kopfBreit: -60, kopfHoch: 25, gesichtLang: 50 }), V('Rund', { kopfBreit: 45, gesichtLang: -50, kopfKantig: -50 }), V('Kantig', { kopfKantig: 90, kopfBreit: 20 }), V('Zierlich', { kopfGross: -55, kopfBreit: -25, gesichtLang: -15 }), V('Mächtig', { kopfGross: 60, kopfBreit: 35, kopfTief: 30, kopfKantig: 35 })] },
  schaedel: { name: 'Schädel', ort: [0, 0.2, -0.7], hoch: 4.4, winkel: SEITE, kahl: true, vorlagen: [
    V('Hoher Scheitel', { scheitelHoch: 75, scheitelSpitz: 20 }), V('Flacher Scheitel', { scheitelHoch: -65, obenBreit: 30 }), V('Voller Hinterkopf', { hinterkopf: 75, hinterkopfHoch: 25, hintenBreit: 20 }), V('Steiler Hinterkopf', { hinterkopf: -65, hinterkopfHoch: 40 }), V('Breit gebaut', { obenBreit: 55, hintenBreit: 50, schlaefen: 50 })] },
  stirn: { name: 'Stirn', ort: [0, 0.6, 0], hoch: 2.9, winkel: SCHRAEG, vorlagen: [
    V('Hohe Stirn', { stirnHoch: 75, stirnVor: 15 }), V('Niedrige Stirn', { stirnHoch: -65 }), V('Fliehend', { stirnVor: -75, brauenwulst: 40 }), V('Gewölbt', { stirnVor: 75, brauenwulst: -50 }), V('Breit und streng', { stirnBreit: 65, brauenwulst: 75 })] },
  brauen: { name: 'Brauen', ort: [0, 0.2, 0.1], hoch: 2.5, winkel: 0, vorlagen: [
    V('Entschlossen', { braueNeigung: 65, braueHoch: -40, braueDick: 25 }), V('Sanft', { braueNeigung: -45, braueHoch: 30, braueDick: -25 }), V('Geschwungen', { braueBogen: 85, braueHoch: 35, braueLang: 25 }), V('Buschig', { braueDick: 95, braueLang: 30, braueHoch: -20 }), V('Fein', { braueDick: -75, braueLang: -15, braueHoch: 20 })] },
  augen: { name: 'Augen', ort: [0, 0.05, 0.1], hoch: 2.4, winkel: 0, vorlagen: [
    V('Groß und wach', { augeGross: 65, augeHoch: 45 }), V('Schmal', { augeHoch: -70, augeBreit: 30 }), V('Mandelform', { augeNeigung: 70, augeHoch: -30, augeBreit: 40 }), V('Gutmütig', { augeNeigung: -60, augeGross: 20 }), V('Tief liegend', { augeVor: -85, augeGross: -25, augeWeit: -25 })] },
  iris: { name: 'Iris und Pupille', ort: [0, 0, 0.15], hoch: 1.9, winkel: 0, vorlagen: [
    V('Warm und groß', { irisGross: 55, pupille: 25, irisFarbe: 24 }), V('Eisblau', { irisFarbe: 68, irisHell: 45, pupille: -35 }), V('Waldgrün', { irisFarbe: 45, irisGross: 20 }), V('Dunkel und tief', { irisFarbe: 2, irisHell: -45, pupille: 50 }), V('Scharfer Blick', { irisGross: -45, pupille: -55, irisFarbe: 100 })] },
  lider: { name: 'Lider', ort: [0, 0.05, 0.1], hoch: 2, winkel: SCHRAEG, vorlagen: [
    V('Schweres Lid', { lidFalte: 90 }), V('Dichte Wimpern', { wimperDick: 80, wimperLang: 90 }), V('Müde', { lidFalte: 60, lidUnten: 90 }), V('Glatt', { lidFalte: -60, lidUnten: -70, wimperDick: -50, wimperLang: -60 }), V('Lachfältchen', { lidUnten: 60, lidFalte: -20 })] },
  nase: { name: 'Nase', ort: [0, -0.35, 0.3], hoch: 2, winkel: SCHRAEG, vorlagen: [
    V('Stupsnase', { naseSpitze: 60, naseLang: -35, naseHoecker: -60, naseGross: -15 }), V('Adlernase', { naseHoecker: 95, naseSpitze: -45, naseVor: 50, naseLang: 30 }), V('Knubbelnase', { naseGross: 65, naseBreit: 60, naseFluegel: 40, naseLang: -20 }), V('Schmal und gerade', { naseBreit: -75, naseFluegel: -50, naseWurzel: 50, naseLang: 25 }), V('Breit und flach', { naseBreit: 80, naseVor: -60, naseFluegel: 70 })] },
  wangen: { name: 'Wangen', ort: [0, -0.35, 0], hoch: 2.7, winkel: SCHRAEG, vorlagen: [
    V('Volle Wangen', { wangeVoll: 90 }), V('Hohe Wangenknochen', { wangeHoch: 80, wangeBreit: 50, wangeVoll: -30 }), V('Schmal', { wangeBreit: -75, wangeVoll: -25 }), V('Hager', { wangeVoll: -85, wangeBreit: 20 }), V('Apfelwangen', { wangeVoll: 60, wangeHoch: 60, wangeBreit: 30 })] },
  mund: { name: 'Mund', ort: [0, 0, 0.2], m: true, hoch: 1.9, winkel: 0, kahl: 'bart', vorlagen: [
    V('Volle Lippen', { lippeOben: 75, lippeUnten: 85 }), V('Schmale Lippen', { lippeOben: -65, lippeUnten: -65 }), V('Breites Lächeln', { mundBreit: 70, mundWinkel: 85 }), V('Kleiner Mund', { mundBreit: -75, lippeOben: 25, lippeUnten: 25 }), V('Streng', { mundWinkel: -75, mundBreit: 25, lippeOben: -40 })] },
  kiefer: { name: 'Kiefer', ort: [0, -0.1, -0.2], m: true, hoch: 3, winkel: SCHRAEG, kahl: 'bart', vorlagen: [
    V('Kräftig', { kieferBreit: 55, kieferEckig: 50, kanteKiefer: 50 }), V('Schmal', { kieferBreit: -80 }), V('Weich', { kieferEckig: -80, kieferBreit: -15, kanteKiefer: -60 }), V('Tiefe Ecke', { kieferHoch: -80, kieferEckig: 30 }), V('Hohe Ecke', { kieferHoch: 80, kieferBreit: -30 })] },
  kinn: { name: 'Kinn', ort: [0, -0.25, 0], m: true, hoch: 2.3, winkel: SCHRAEG, kahl: 'bart', vorlagen: [
    V('Spitz', { kinnBreit: -80, kinnLang: 30 }), V('Breit', { kinnBreit: 80 }), V('Lang und kräftig', { kinnLang: 80, kinnVor: 50, kinnBreit: 30 }), V('Klein und rund', { kinnLang: -70, kinnVor: -20, kinnBreit: 15 }), V('Vorstehend', { kinnVor: 95 })] },
  ohren: { name: 'Ohren', ort: [-1.05, -0.2, -0.85], hoch: 2.4, winkel: 1.15, kahl: true, vorlagen: [
    V('Groß', { ohrGross: 90 }), V('Klein', { ohrGross: -80 }), V('Segelohren', { ohrAb: 95, ohrGross: 30 }), V('Eng anliegend', { ohrAb: -80 }), V('Hoch sitzend', { ohrHoch: 80 })] },
  hals: { name: 'Hals und Übergänge', ort: [0, -0.1, -0.7], m: true, hoch: 3.4, winkel: SEITE, kahl: true, vorlagen: [
    V('Schlank', { halsDick: -80, nackenTief: 30, halsLang: 60 }), V('Stark', { halsDick: 85, nackenTief: -40, halsLang: -40 }), V('Geschwungener Nacken', { nackenTief: 85, nackenHoch: 30 }), V('Klare Kieferkante', { kieferkante: 85, unterkinn: -75 }), V('Weicher Übergang', { kieferkante: -70, unterkinn: 60 })] },
  malerei: { name: 'Haut und Malerei', ort: [0, -0.2, 0], hoch: 3.2, winkel: 0.3, vorlagen: [
    V('Zarte Tiefe', { nasenschatten: 45, hoehle: 30, lippenschatten: 30, wangenrot: 25, licht: 20 }), V('Gemalt', { nasenschatten: 80, hoehle: 60, lippenschatten: 60, flaechen: 70, wangenrot: 50, licht: 60 }), V('Rosig', { wangenrot: 95, licht: 30, kalt: -30 }), V('Markant', { nasenschatten: 90, flaechen: 100, hoehle: 70, licht: 40 }), V('Kühl', { kalt: 80, hoehle: 50, nasenschatten: 50 })] },
  gruppen: { name: 'Gruppen verschieben', ort: [0, -0.3, 0], hoch: 3.4, winkel: 0.3, vorlagen: [
    V('Hohe Augenpartie', { augenpartieHoch: 75 }), V('Tiefe Augenpartie', { augenpartieHoch: -75 }), V('Großer Mund', { mundpartieGross: 80 }), V('Kleiner Mund', { mundpartieGross: -75 }), V('Kräftiges Profil', { untergesichtVor: 75, nasenpartieHoch: 20 })] },
};
