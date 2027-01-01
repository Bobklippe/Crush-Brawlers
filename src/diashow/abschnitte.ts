/**
 * Die Abschnitte, aus denen jede Figur besteht. Diese eine Liste gilt für alle Figuren, auch für künftige:
 * Beim Mischen zeigt der Charaktereditor jeden Hauptabschnitt, und wo es noch keine Varianten gibt, führt er zum Wünschen.
 * Der Skin-Editor hat für jeden ein eigenes Textfeld. Ein neuer Abschnitt hier erscheint damit sofort überall.
 */
export type AbschnittId = 'gesicht' | 'haare' | 'kopf' | 'ober' | 'unter' | 'schuhe' | 'waffe' | 'ruecken' | 'extra' | 'farbe' | 'spur' | 'wurf' | 'strahl' | 'leuchten' | 'teilchen' | 'treffer' | 'super';
export interface Abschnitt {
  en: string;
  id: AbschnittId; name: string; beispiel: string;
  /** So heißen die Netze dazu in `sammlung.ts`. Leer heißt: gibt es nur als Wunsch. */
  netze: readonly string[];
  /** Wo am Körper er sitzt, 0 oben bis 1 unten, damit die Lupe hinfährt. */
  hoehe?: number;
}
export const ABSCHNITTE: readonly Abschnitt[] = [
  { id: 'gesicht', en: 'Face', name: 'Gesicht', beispiel: 'Bemalung, Maske oder andere Augenfarbe', netze: ['Gesicht'], hoehe: 0.16 },
  { id: 'haare', en: 'Hair and beard', name: 'Haare und Bart', beispiel: 'eisblau, offen und länger', netze: ['Haare', 'Bart'], hoehe: 0.15 },
  { id: 'kopf', en: 'Helmet and headwear', name: 'Helm und Kopfschmuck', beispiel: 'Helm mit zwei Hörnern', netze: ['Krone', 'Helm', 'Kopfschmuck'], hoehe: 0.08 },
  { id: 'ober', en: 'Top', name: 'Oberteil', beispiel: 'Mantel mit Fellkragen', netze: ['Oberteil'], hoehe: 0.38 },
  { id: 'unter', en: 'Bottoms', name: 'Unterteil', beispiel: 'weite Hose mit Flicken', netze: ['Unterteil'], hoehe: 0.62 },
  { id: 'schuhe', en: 'Shoes', name: 'Schuhe', beispiel: 'schwere Stiefel mit Schnallen', netze: ['Stiefel', 'Schuhe'], hoehe: 0.88 },
  { id: 'waffe', en: 'Weapon', name: 'Waffe', beispiel: 'andere Form, zum Beispiel aus Kristall', netze: ['Schwert', 'Kanone', 'Waffe'], hoehe: 0.5 },
  { id: 'ruecken', en: 'Back', name: 'Rücken', beispiel: 'Umhang, Flügel oder Rucksack', netze: ['Fluegel', 'Ruecken'], hoehe: 0.36 },
  { id: 'extra', en: 'Accessories', name: 'Accessoires', beispiel: 'Gürteltasche, Ohrringe, Schal', netze: ['Extra'], hoehe: 0.4 },
  { id: 'farbe', en: 'Colors', name: 'Farben und Muster', beispiel: 'Nachtblau und Silber mit Sternen', netze: ['Farbe'] },
  { id: 'spur', en: 'Weapon trail', name: 'Leuchtspur der Waffe', beispiel: 'die Spur zieht kleine Blitze hinter sich her', netze: ['Spur'], hoehe: 0.45 },
  { id: 'wurf', en: 'Projectiles', name: 'Geschosse und Wurfsachen', beispiel: 'der Schweif ist aus Regenbogenfarben', netze: ['Wurf'], hoehe: 0.45 },
  { id: 'strahl', en: 'Super attack', name: 'Super-Angriff', beispiel: 'der Strahl wird zum Ende hin breiter', netze: ['Strahl'] },
  // Licht und Effekte: Auswahl und Vorschau stehen in `wirkung.ts`
  { id: 'leuchten', en: 'Glow', name: 'Licht und Leuchten', beispiel: 'die Klinge glüht im Dunkeln blau', netze: [] },
  { id: 'teilchen', en: 'Particles', name: 'Teilchen um die Figur', beispiel: 'kleine Schneeflocken wirbeln beim Laufen auf', netze: [] },
  { id: 'treffer', en: 'Hit effects', name: 'Schlageffekte', beispiel: 'Schläge hinterlassen Eiskristalle', netze: [] },
  { id: 'super', en: 'Super effect', name: 'Super-Effekt', beispiel: 'ein Schneesturm statt der Lichtsäule', netze: [] },
];
/** Wie der Super-Angriff jeder Figur heißt. */
const SUPERNAME: Record<string, readonly [string, string]> = { tilda: ['Dachlawine', 'Roof avalanche'], onno: ['Leuchtfeuer', 'Lighthouse beam'], adnaya: ['Mondritt', 'Moon ride'], kai: ['Dauerstrahl', 'Plasma beam'], sojina: ['Geisterritter', 'Ghost knights'] };
/** Überschrift im Editor. In der Wunschliste steht immer `name`, daran erkennt `ausText` den Abschnitt. */
export const ueberschrift = (a: Abschnitt, figur: string, en: boolean): string => (en ? a.en : a.name) + (a.id === 'strahl' ? `: ${SUPERNAME[figur]![en ? 1 : 0]}` : '');
/** Diese Abschnitte bekommt jede Figur als Varianten zum Mischen. */
export const HAUPT = ['gesicht', 'haare', 'kopf', 'ober', 'unter', 'schuhe', 'waffe', 'farbe'] as const;
/** Was einer Figur davon noch fehlt. */
export const fehlend = (netze: readonly string[]): Abschnitt[] => ABSCHNITTE.filter((a) => (HAUPT as readonly string[]).includes(a.id) && !a.netze.some((n) => netze.includes(n)));

export interface Skin { name: string; thema: string; nach: string; teile: Record<string, string> }
export const leererSkin = (): Skin => ({ name: '', thema: '', nach: '', teile: {} });
const zeile = (t: string) => t.replace(/\s+/g, ' ').trim();
/** Als Text für die Wunschliste. Dort lässt er sich von Hand ändern und hier wieder einlesen. */
export function alsText(figur: string, s: Skin): string {
  return [`Skin „${zeile(s.name) || 'ohne Namen'}“ für ${figur}`, s.nach && `Nach einer Idee von: ${zeile(s.nach)}`, s.thema.trim() && `Thema: ${zeile(s.thema)}`,
    ...ABSCHNITTE.map((a) => (s.teile[a.id]?.trim() ? `${a.name}: ${zeile(s.teile[a.id]!)}` : ''))].filter(Boolean).join('\n');
}
export function ausText(text: string): { figur: string; skin: Skin } {
  const [kopf = '', ...rest] = text.split('\n'), m = /^Skin „(.*)“ für (.+)$/.exec(kopf.trim()), skin = leererSkin();
  skin.name = m && m[1] !== 'ohne Namen' ? m[1]! : '';
  let ziel = 'thema';
  const dazu = (t: string) => { if (!t) return; if (ziel === 'thema' || ziel === 'nach') skin[ziel] = `${skin[ziel]} ${t}`.trim(); else skin.teile[ziel] = `${skin.teile[ziel] ?? ''} ${t}`.trim(); };
  for (const z of m ? rest : [kopf, ...rest]) {
    const i = z.indexOf(':'), vorn = z.slice(0, i).trim(), a = ABSCHNITTE.find((x) => x.name === vorn);
    const neu = i < 0 ? '' : a ? a.id : vorn === 'Thema' ? 'thema' : vorn === 'Nach einer Idee von' ? 'nach' : '';
    if (neu) ziel = neu;
    dazu(zeile(neu ? z.slice(i + 1) : z));
  }
  return { figur: m?.[2]?.trim() ?? '', skin };
}
