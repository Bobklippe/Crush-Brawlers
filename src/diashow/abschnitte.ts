/**
 * Die Abschnitte, aus denen jede Figur besteht. Diese eine Liste gilt für alle Figuren, auch für künftige:
 * Beim Mischen zeigt der Charaktereditor jeden Hauptabschnitt, und wo es noch keine Varianten gibt, führt er zum Wünschen.
 * Der Skin-Editor hat für jeden ein eigenes Textfeld. Ein neuer Abschnitt hier erscheint damit sofort überall.
 */
export type AbschnittId = 'gesicht' | 'haare' | 'kopf' | 'ober' | 'unter' | 'schuhe' | 'waffe' | 'ruecken' | 'extra' | 'farbe' | 'leuchten' | 'teilchen' | 'treffer' | 'super';
export interface Abschnitt {
  id: AbschnittId; name: string; beispiel: string;
  /** So heißen die Netze dazu in `sammlung.ts`. Leer heißt: gibt es nur als Wunsch. */
  netze: readonly string[];
  /** Wo am Körper er sitzt, 0 oben bis 1 unten, damit die Lupe hinfährt. */
  hoehe?: number;
}
export const ABSCHNITTE: readonly Abschnitt[] = [
  { id: 'gesicht', name: 'Gesicht', beispiel: 'Bemalung, Maske oder andere Augenfarbe', netze: ['Gesicht'], hoehe: 0.16 },
  { id: 'haare', name: 'Haare und Bart', beispiel: 'eisblau, offen und länger', netze: ['Haare', 'Bart'], hoehe: 0.15 },
  { id: 'kopf', name: 'Helm und Kopfschmuck', beispiel: 'Helm mit zwei Hörnern', netze: ['Krone', 'Helm', 'Kopfschmuck'], hoehe: 0.08 },
  { id: 'ober', name: 'Oberteil', beispiel: 'Mantel mit Fellkragen', netze: ['Oberteil'], hoehe: 0.38 },
  { id: 'unter', name: 'Unterteil', beispiel: 'weite Hose mit Flicken', netze: ['Unterteil'], hoehe: 0.62 },
  { id: 'schuhe', name: 'Schuhe', beispiel: 'schwere Stiefel mit Schnallen', netze: ['Stiefel', 'Schuhe'], hoehe: 0.88 },
  { id: 'waffe', name: 'Waffe', beispiel: 'andere Form, zum Beispiel aus Kristall', netze: ['Schwert', 'Kanone', 'Waffe'], hoehe: 0.5 },
  { id: 'ruecken', name: 'Rücken', beispiel: 'Umhang, Flügel oder Rucksack', netze: ['Fluegel', 'Ruecken'] },
  { id: 'extra', name: 'Accessoires', beispiel: 'Gürteltasche, Ohrringe, Schal', netze: ['Extra'] },
  { id: 'farbe', name: 'Farben und Muster', beispiel: 'Nachtblau und Silber mit Sternen', netze: ['Farbe'] },
  // Licht und Effekte: Auswahl und Vorschau stehen in `wirkung.ts`
  { id: 'leuchten', name: 'Licht und Leuchten', beispiel: 'die Klinge glüht im Dunkeln blau', netze: [] },
  { id: 'teilchen', name: 'Teilchen um die Figur', beispiel: 'kleine Schneeflocken wirbeln beim Laufen auf', netze: [] },
  { id: 'treffer', name: 'Schlageffekte', beispiel: 'Schläge hinterlassen Eiskristalle', netze: [] },
  { id: 'super', name: 'Super-Effekt', beispiel: 'ein Schneesturm statt der Lichtsäule', netze: [] },
];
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
