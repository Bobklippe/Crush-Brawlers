import type { AbschnittId, Skin } from './abschnitte';
import { ABSCHNITTE } from './abschnitte';
import { JETZT, type Sammlung, type Teil } from './sammlung';
import { VORSCHLAEGE } from './vorschlaege';

/**
 * Welche Vorschläge es schon als Modell gibt: je Abschnitt fünf Plätze in der Reihenfolge aus `vorschlaege.ts`, `Netz_Buchstabe` oder leer.
 * Ein neu gebautes Teil hier eintragen, dann erscheint es beim Antippen sofort an der Figur. Farben stehen in `farbideen.ts`.
 */
const GEBAUT: Readonly<Record<Sammlung['figur'], Partial<Record<AbschnittId, readonly string[]>>>> = {
  tilda: {
    gesicht: ['Gesicht_I', 'Gesicht_J', 'Gesicht_K', 'Gesicht_L', 'Gesicht_M'],
    haare: ['Haare_I', 'Haare_J', 'Haare_K', 'Haare_D', 'Haare_L'], kopf: ['Kopfschmuck_B', 'Kopfschmuck_C', 'Kopfschmuck_D', 'Kopfschmuck_I', 'Kopfschmuck_J'],
    ober: ['Oberteil_I', 'Oberteil_J', 'Oberteil_B', 'Oberteil_C', 'Oberteil_K'], unter: ['Unterteil_I', 'Unterteil_B', 'Unterteil_J', 'Unterteil_C', 'Unterteil_D'],
    schuhe: ['Schuhe_I', 'Schuhe_B', 'Schuhe_C', 'Schuhe_D', 'Schuhe_J'], waffe: ['Waffe_I', 'Waffe_J', 'Waffe_D', 'Waffe_K', 'Waffe_B'],
    ruecken: ['Ruecken_I', 'Ruecken_J', 'Ruecken_K', 'Ruecken_L', 'Ruecken_M'], extra: ['Extra_I', 'Extra_J', 'Extra_K', 'Extra_L', 'Extra_M'],
  },
  onno: {
    gesicht: ['Gesicht_I', 'Gesicht_J', 'Gesicht_K', 'Gesicht_L', 'Gesicht_M'],
    haare: ['Bart_I', 'Bart_J', 'Bart_C', 'Bart_K', 'Bart_L'], kopf: ['Kopfschmuck_B', 'Kopfschmuck_C', 'Kopfschmuck_D', 'Kopfschmuck_I', 'Kopfschmuck_J'],
    ober: ['Oberteil_I', 'Oberteil_B', 'Oberteil_C', 'Oberteil_D', 'Oberteil_J'], unter: ['Unterteil_B', 'Unterteil_C', 'Unterteil_D', 'Unterteil_I', 'Unterteil_J'],
    schuhe: ['Schuhe_I', 'Schuhe_B', 'Schuhe_J', 'Schuhe_C', 'Schuhe_D'], waffe: ['Waffe_B', 'Waffe_C', 'Waffe_D', 'Waffe_I', 'Waffe_J'],
    ruecken: ['Ruecken_I', 'Ruecken_J', 'Ruecken_K', 'Ruecken_L', 'Ruecken_M'], extra: ['Extra_I', 'Extra_J', 'Extra_K', 'Extra_L', 'Extra_M'],
  },
  adnaya: {
    gesicht: ['Gesicht_I', 'Gesicht_J', 'Gesicht_K', 'Gesicht_L', 'Gesicht_M'],
    haare: ['Haare_C', 'Haare_I', 'Haare_J', 'Haare_K', 'Haare_L'], kopf: ['Kopfschmuck_B', 'Kopfschmuck_C', 'Kopfschmuck_D', 'Kopfschmuck_I', 'Kopfschmuck_J'],
    ober: ['Oberteil_I', 'Oberteil_B', 'Oberteil_C', 'Oberteil_D', 'Oberteil_J'], unter: ['Unterteil_B', 'Unterteil_C', 'Unterteil_D', 'Unterteil_I', 'Unterteil_J'],
    schuhe: ['Schuhe_B', 'Schuhe_I', 'Schuhe_J', 'Schuhe_C', 'Schuhe_D'], waffe: ['Waffe_B', 'Waffe_C', 'Waffe_D', 'Waffe_I', 'Waffe_J'],
    ruecken: ['Ruecken_I', 'Ruecken_J', 'Ruecken_K', 'Ruecken_L', 'Ruecken_M'], extra: ['Extra_I', 'Extra_J', 'Extra_K', 'Extra_L', 'Extra_M'],
  },
  kai: {
    gesicht: ['Gesicht_I', 'Gesicht_J', 'Gesicht_K', 'Gesicht_L', 'Gesicht_M'],
    haare: ['Haare_I', 'Haare_J', 'Haare_K', 'Haare_L', 'Haare_M'], kopf: ['Helm_L', 'Helm_H', 'Helm_M', 'Helm_N', 'Helm_O'],
    ober: ['Oberteil_L', 'Oberteil_M', 'Oberteil_N', 'Oberteil_F', 'Oberteil_O'], unter: ['Unterteil_L', 'Unterteil_M', 'Unterteil_N', 'Unterteil_O', 'Unterteil_P'],
    schuhe: ['Schuhe_L', 'Schuhe_M', 'Schuhe_N', 'Schuhe_O', 'Schuhe_P'], waffe: ['Kanone_C', 'Schwert_B', 'Kanone_L', 'Schwert_I', 'Kanone_M'],
    ruecken: ['Fluegel_F', 'Fluegel_C', 'Fluegel_L', 'Ruecken_I', 'Ruecken_J'], extra: ['Extra_I', 'Extra_J', 'Extra_K', 'Extra_L', 'Extra_M'],
  },
  sojina: {
    gesicht: ['Gesicht_I', 'Gesicht_J', 'Gesicht_K', 'Gesicht_L', 'Gesicht_M'],
    haare: ['Haare_E', 'Haare_G', 'Haare_I', 'Haare_J', 'Haare_K'], kopf: ['Krone_G', 'Krone_I', 'Krone_J', 'Krone_K', 'Krone_L'],
    ober: ['Oberteil_I', 'Oberteil_J', 'Oberteil_K', 'Oberteil_L', 'Oberteil_M'], unter: ['Unterteil_I', 'Unterteil_B', 'Unterteil_J', 'Unterteil_K', 'Unterteil_L'],
    schuhe: ['Stiefel_C', 'Stiefel_E', 'Stiefel_B', 'Stiefel_F', 'Stiefel_G'], waffe: ['Schwert_G', 'Schwert_I', 'Schwert_J', 'Schwert_K', 'Schwert_L'],
    ruecken: ['Ruecken_I', 'Ruecken_J', 'Ruecken_K', 'Ruecken_L', 'Ruecken_M'], extra: ['Extra_I', 'Extra_J', 'Extra_K', 'Extra_L', 'Extra_M'],
  },
};

/** Netz und Buchstabe zu einem Vorschlag, null, solange er nur eine Idee in Worten ist. */
export function gebaut(figur: Sammlung['figur'], id: AbschnittId, nr: number): readonly [netz: string, buchstabe: string] | null {
  const ohne = id === 'farbe' ? 'Farbe' : id === 'spur' ? 'Spur' : id === 'wurf' ? 'Wurf' : id === 'strahl' ? 'Strahl' : '';
  if (ohne) return [ohne, `idee${nr}`];
  const [netz, b] = (GEBAUT[figur][id]?.[nr] || '').split('_');
  return netz && b ? [netz, b] : null;
}

/** Wie `Weiches` damit umgeht: Haar unter einer Mütze liegt an, Gepäck und breite Waffen drücken Stoff weg. */
export interface Trageweise { haube: boolean; gepaeck: string; /** Leuchtspur der Waffe und alles, was fliegt, siehe `bild/spurstil.ts`. */ spur?: string; wurf?: string; strahl?: string }
/** Kein Netz im Modell, aber genauso wählbar. A heißt wie im Spiel. */
export const OHNE_NETZ = ['Spur', 'Wurf', 'Strahl'] as const;
/** Davon trägt man beliebig viele zugleich. Im Code stehen ihre Buchstaben hintereinander: `Extra_IK`. Frisur, Hose und Ähnliches gibt es nur einmal. */
const MEHRFACH: readonly string[] = ['Kopfschmuck', 'Krone', 'Ruecken', 'Extra'];
/** Darf man in diesem Abschnitt mehrere Teile zugleich wählen? */
export const mehrere = (s: Sammlung, id: AbschnittId): boolean => { const da = ABSCHNITTE.find((a) => a.id === id)!.netze.filter((n) => s.teile.some((t) => t.netz === n)); return da.some((n) => MEHRFACH.includes(n)); };
/** Zwei Paar Flügel gehen nicht zugleich, Flügel mit Tank und Drohne schon. */
export const verdraengt = (a: string, b: string): boolean => a === b && !MEHRFACH.includes(a);
/** Trägt die Figur dieses Stück? */
export const traegt = (w: Record<string, string>, netz: string, b: string): boolean => w[netz] === b || (MEHRFACH.includes(netz) && b.length === 1 && !!w[netz]?.includes(b));
/** Ist dieses Netz des Modells zu sehen? Beepbobs Gesichter stecken in jedem Helm: Mit einem neuen Gesicht kommt der vorn offene Helm, Bart und Haare zeigen immer den Mann darin, mit Haaren liegt der Helm im Nacken. */
export function zeigt(figur: Sammlung['figur'], w: Record<string, string>, netze: readonly string[], name: string): boolean {
  const i = name.indexOf('_'), netz = name.slice(0, i), b = name.slice(i + 1);
  if (figur === 'kai') {
    const gesicht = w.Haare === 'I' || w.Haare === 'L' ? 'I' : w.Gesicht ?? 'A', frei = w.Haare === 'L';
    if (netz === 'Helm') return gesicht === 'A' && w.Helm === b;
    if (netz === 'Helmoffen') return gesicht !== 'A' && !frei && w.Helm === b;
    if (netz === 'Klappe') return gesicht === b && !frei;
    if (netz === 'Gesicht') return gesicht === b;
  }
  return !netze.includes(netz) || traegt(w, netz, b);
}
/** Legt ein Stück an. Was mehrfach geht, kommt dazu, alles andere wird getauscht. */
function legeAn(w: Record<string, string>, alt: Record<string, string>, netz: string, b: string): void {
  w[netz] = MEHRFACH.includes(netz) && w[netz] !== alt[netz] && w[netz] ? [...new Set(w[netz] + b)].sort().join('') : b;
}
const netzeVon = (s: Sammlung): string[] => [...s.teile.map((t) => t.netz), ...OHNE_NETZ];
export function trageweise(figur: Sammlung['figur'], w: Record<string, string>): Trageweise {
  return { spur: w.Spur, wurf: w.Wurf, strahl: w.Strahl, haube: !!w.Kopfschmuck && w.Kopfschmuck !== 'A' && figur !== 'sojina', gepaeck: (w.Ruecken && w.Ruecken !== 'A' ? w.Ruecken : '') + (figur === 'tilda' && (w.Waffe === 'J' || w.Waffe === 'K') ? 'w' : '') };
}
export const stand = (s: Sammlung): Record<string, string> => ({ ...(s.gewaehlt ?? Object.fromEntries(s.teile.map((t) => [t.netz, 'A']))), Spur: 'A', Wurf: 'A', Strahl: 'A' });
/** Kurzform für `skins.ts`: nur was anders ist als im Spiel. */
export function alsCode(s: Sammlung, w: Record<string, string>): string {
  const alt = stand(s);
  return netzeVon(s).filter((n) => w[n] && w[n] !== (alt[n] ?? 'A')).map((n) => `${n}_${w[n]}`).join('.');
}
/** Der Code kann von fremden Geräten kommen: Was es nicht gibt, bleibt wie im Spiel. */
export function ausCode(s: Sammlung, code: string): Record<string, string> {
  const w = stand(s), alt = stand(s);
  for (const x of code.split('.')) {
    const [netz = '', b = ''] = x.split('_'), t = s.teile.find((q) => q.netz === netz);
    if (t && MEHRFACH.includes(netz) && /^[A-Z]{2,12}$/.test(b)) { for (const q of b) if (Object.hasOwn(t.varianten, q) && q !== alt[netz]) legeAn(w, alt, netz, q); continue; }
    if (t ? Object.hasOwn(t.varianten, b) || (netz === 'Farbe' && /^idee[0-4]$/.test(b)) : (OHNE_NETZ as readonly string[]).includes(netz) && /^idee[0-4]$/.test(b)) w[netz] = b;
  }
  return w;
}
/** Eine Mischung als Text je Abschnitt, damit man sie im Editor weiterbauen kann. */
export function alsTeile(s: Sammlung, w: Record<string, string>): Record<string, string> {
  const alt = stand(s), aus: Record<string, string> = {};
  for (const { id, netze } of ABSCHNITTE) {
    const da = netze.filter((n) => w[n] && w[n] !== (alt[n] ?? 'A') && netzeVon(s).includes(n)), liste: readonly string[] = id in VORSCHLAEGE[s.figur] ? VORSCHLAEGE[s.figur][id as 'kopf'] : [];
    const ideen = liste.filter((_, i) => { const g = gebaut(s.figur, id, i); return !!g && da.includes(g[0]) && traegt(w, g[0], g[1]); });
    const text = [...(mehrere(s, id) ? ideen : ideen.slice(0, 1)), ...fertige(s, id).filter((f) => da.includes(f.teil.netz) && traegt(w, f.teil.netz, f.buchstabe)).map((f) => f.text)].join(', ');
    if (text) aus[id] = text;
  }
  return aus;
}

export interface Fertig { teil: Teil; buchstabe: string; name: string; text: string }
const zeile = (t: Teil, b: string) => `Dia-Show ${t.name} ${b} (${t.varianten[b]!})`;
/** Alle Teile aus der Dia-Show zu einem Abschnitt, ohne den Stand im Spiel und ohne das, was schon als Vorschlag dasteht. */
export function fertige(s: Sammlung, id: AbschnittId): Fertig[] {
  const netze = ABSCHNITTE.find((a) => a.id === id)!.netze, schon = new Set((GEBAUT[s.figur][id] ?? []).filter(Boolean));
  return s.teile.filter((t) => netze.includes(t.netz)).flatMap((teil) => Object.entries(teil.varianten)
    .filter(([b]) => b !== JETZT && b !== (s.gewaehlt?.[teil.netz] ?? 'A') && !schon.has(`${teil.netz}_${b}`))
    .map(([b, name]) => ({ teil, buchstabe: b, name, text: zeile(teil, b) })));
}

/** Was von einem Wunschtext Auswahl ist (Vorschläge am Anfang, Teile aus der Dia-Show) und was die Person selbst geschrieben hat. */
export function zerlege(s: Sammlung, id: AbschnittId, text: string): { idee: number; ideen: number[]; teile: Fertig[]; rest: string } {
  let rest = text;
  const liste: readonly string[] = id in VORSCHLAEGE[s.figur] ? VORSCHLAEGE[s.figur][id as 'kopf'] : [];
  const putze = () => { rest = rest.replace(/^[,\s]+/, ''); };
  const ideen: number[] = [], viele = mehrere(s, id);
  for (;;) {
    const i = liste.findIndex((n, k) => !ideen.includes(k) && rest.startsWith(n) && !/^[\p{L}\d]/u.test(rest.slice(n.length)));
    if (i < 0) break;
    ideen.push(i); rest = rest.slice(liste[i]!.length); putze();
    if (!viele) break;
  }
  const teile: Fertig[] = [];
  for (const f of fertige(s, id)) if (rest.includes(f.text)) { teile.push(f); rest = rest.replace(f.text, '').replace(/,\s*,/, ','); putze(); }
  return { idee: ideen[0] ?? -1, ideen, teile, rest: rest.replace(/,\s*$/, '') };
}

/** So sieht die Figur mit diesem Skin aus: alles wie im Spiel, nur das Gewählte ist getauscht. */
export function anprobe(s: Sammlung, skin: Skin): Record<string, string> {
  const wahl = stand(s), alt = stand(s);
  for (const { id } of ABSCHNITTE) {
    const text = skin.teile[id];
    if (!text) continue;
    const { ideen, teile } = zerlege(s, id, text);
    for (const i of ideen) { const g = gebaut(s.figur, id, i); if (g) legeAn(wahl, alt, g[0], g[1]); }
    for (const f of teile) legeAn(wahl, alt, f.teil.netz, f.buchstabe);
  }
  return wahl;
}
