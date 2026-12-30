/** Schnellchat: nur feste Kennungen, nie freier Text. Den Satz baut jedes Gerät in seiner Sprache (`src/schnellchat.ts`). */
export const AN_ALLE = ['hallo', 'los', 'gut', 'danke', 'knapp', 'bisbald', 'ja', 'nein', 'moment', 'bereit', 'nochmal', 'letzte', 'gleich'];
export const AN_EINEN = ['bereitAn', 'starkAn', 'dankeAn', 'teamAn'];

/** Prüft eine Schnellnachricht und gibt nur zurück, was darin stehen darf, sonst `null`. `leute` sind die Mitglieder der Lobby, `von` der Sitz des Absenders. */
export function pruefeSchnell(n, von, leute, figuren, jetzt) {
  const was = n?.was;
  if (AN_ALLE.includes(was)) return { was };
  if (was === 'minuten') return Number.isInteger(n.minuten) && n.minuten >= 1 && n.minuten <= 180 ? { was, minuten: n.minuten } : null;
  if (was === 'uhrzeit') return Number.isInteger(n.um) && n.um > jetzt - 60_000 && n.um <= jetzt + 25 * 3_600_000 ? { was, um: n.um } : null;
  const ziel = leute.find((m) => m.sitz === n?.an);
  if (!ziel || ziel.sitz === von) return null;
  const an = { an: ziel.sitz, anName: ziel.name ?? null };
  if (AN_EINEN.includes(was)) return { was, ...an };
  // Freischaltungen kommen später: Fehlt `frei`, hat der Spieler alle
  if (was === 'crush' && figuren.includes(n.figur) && (!ziel.frei || ziel.frei.includes(n.figur))) return { was, ...an, figur: n.figur };
  return null;
}
