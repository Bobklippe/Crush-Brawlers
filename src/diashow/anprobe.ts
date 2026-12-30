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
    haare: ['', '', 'Bart_C', '', ''], kopf: ['Kopfschmuck_B', 'Kopfschmuck_C', 'Kopfschmuck_D', '', ''], ober: ['', 'Oberteil_B', 'Oberteil_C', 'Oberteil_D', ''],
    unter: ['Unterteil_B', 'Unterteil_C', 'Unterteil_D', '', ''], schuhe: ['', 'Schuhe_B', '', 'Schuhe_C', 'Schuhe_D'], waffe: ['Waffe_B', 'Waffe_C', 'Waffe_D', '', ''],
  },
  adnaya: {
    haare: ['Haare_C', '', '', '', ''], kopf: ['Kopfschmuck_B', 'Kopfschmuck_C', 'Kopfschmuck_D', '', ''], ober: ['', 'Oberteil_B', 'Oberteil_C', 'Oberteil_D', ''],
    unter: ['Unterteil_B', 'Unterteil_C', 'Unterteil_D', '', ''], schuhe: ['Schuhe_B', '', '', 'Schuhe_C', 'Schuhe_D'], waffe: ['Waffe_B', 'Waffe_C', 'Waffe_D', '', ''],
  },
  kai: {
    kopf: ['', 'Helm_H', '', '', ''], ober: ['', '', '', 'Oberteil_F', ''], waffe: ['Kanone_C', 'Schwert_B', '', 'Schwert_I', ''], ruecken: ['Fluegel_F', 'Fluegel_C', '', '', ''],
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
  if (id === 'farbe') return ['Farbe', `idee${nr}`];
  const [netz, b] = (GEBAUT[figur][id]?.[nr] || '').split('_');
  return netz && b ? [netz, b] : null;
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

/** Was von einem Wunschtext Auswahl ist (Vorschlag am Anfang, Teile aus der Dia-Show) und was die Person selbst geschrieben hat. */
export function zerlege(s: Sammlung, id: AbschnittId, text: string): { idee: number; teile: Fertig[]; rest: string } {
  let rest = text;
  const ideen: readonly string[] = id in VORSCHLAEGE[s.figur] ? VORSCHLAEGE[s.figur][id as 'kopf'] : [];
  const putze = () => { rest = rest.replace(/^[,\s]+/, ''); };
  const idee = ideen.findIndex((n) => rest.startsWith(n) && !/^[\p{L}\d]/u.test(rest.slice(n.length)));
  if (idee >= 0) { rest = rest.slice(ideen[idee]!.length); putze(); }
  const teile: Fertig[] = [];
  for (const f of fertige(s, id)) if (rest.includes(f.text)) { teile.push(f); rest = rest.replace(f.text, '').replace(/,\s*,/, ','); putze(); }
  return { idee, teile, rest: rest.replace(/,\s*$/, '') };
}

/** So sieht die Figur mit diesem Skin aus: alles wie im Spiel, nur das Gewählte ist getauscht. */
export function anprobe(s: Sammlung, skin: Skin): Record<string, string> {
  const wahl: Record<string, string> = s.gewaehlt ? { ...s.gewaehlt } : Object.fromEntries(s.teile.map((t) => [t.netz, 'A']));
  for (const { id } of ABSCHNITTE) {
    const text = skin.teile[id];
    if (!text) continue;
    const { idee, teile } = zerlege(s, id, text), g = idee < 0 ? null : gebaut(s.figur, id, idee);
    if (g) wahl[g[0]] = g[1];
    for (const f of teile) wahl[f.teil.netz] = f.buchstabe;
  }
  return wahl;
}
