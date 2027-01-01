type Sprache = 'de' | 'en';

/** Eingeklappt zeigt die Wunschliste nur ein Stichwort und eine ganz kurze Zusammenfassung. */
export interface Kurz { wort: string; satz: string }

/** Woran man erkennt, worum es geht. Es gewinnt, was am häufigsten vorkommt, bei Gleichstand das Obere. */
const THEMEN: readonly (readonly [string, string, RegExp])[] = [
  ['Skins', 'Skins', /skins?\b|kostüm|kleidung|outfit|frisur|costume/gi],
  ['Steuerung', 'Controls', /steuerung|stick|digipad|taste|controller|tippen|controls?\b|joystick/gi],
  ['Menü', 'Menu', /men[üu]|knopf|knöpfe|einstellung|fenster|hauptscreen|button|screen/gi],
  ['Online', 'Online', /online|lobby|chat\b|freund|clan|rangliste|wunschliste|friend|leaderboard/gi],
  ['Klang', 'Sound', /musik|klang|klänge|geräusch|sound|stimme|music|voice/gi],
  ['Balance', 'Balance', /balance|zu stark|zu schwach|schaden|damage|too strong|too weak/gi],
  ['Arena', 'Arena', /arena|dachgarten|leuchtturm|traummond|trägerschiff|burg|plattform|hintergrund|stage|platform/gi],
  ['Tilda', 'Tilda', /tilda/gi], ['Onno', 'Onno', /onno/gi], ['Adnaya', 'Adnaya', /adnaya/gi], ['Beepbob', 'Beepbob', /beepbo[bp]/gi], ['Sojina', 'Sojina', /sojina/gi],
  ['Figuren', 'Fighters', /figur|charakter|kämpfer|angriff|schlag|super|fighter|character|attack/gi],
];
const FUELLT = /^(?:(?:und|also|ja|hallo|hey|hi|ok(?:ay)?|bitte|ähm?|so|dann|außerdem|zum beispiel|generell|please|and|well)\b[\s,.:!–-]*|(?:ich (?:wünsche mir|möchte|will|hätte gern(?:e)?|fände es (?:gut|cool|schön)|finde)|wir (?:wünschen uns|möchten|wollen|brauchen)|es wäre (?:gut|cool|schön|toll)|kannst du(?: bitte)?|könntest du(?: bitte)?|was noch fehlt,? ist|i (?:want|wish|would like)|we (?:want|need)|can you|could you)\b[\s,]*(?:(?:dass|wenn|ob|that|if|to)\b\s*)?)/i;

/** Ohne eigene Zusammenfassung: der Anfang des ersten Satzes, ohne Anlauf und höchstens `laenge` Zeichen. */
export function kuerze(text: string, sprache: Sprache, laenge = 64, idee = false): Kurz {
  const glatt = text.replace(/\[Bild \d+\]/g, ' ').replace(/\s+/g, ' ').trim();
  let wort = sprache === 'de' ? (idee ? 'Idee' : 'Wunsch') : idee ? 'Idea' : 'Wish', meist = 0;
  for (const [de, en, r] of THEMEN) { const n = glatt.match(r)?.length ?? 0; if (n > meist) { meist = n; wort = sprache === 'de' ? de : en; } }
  let s = glatt;
  for (let i = 0; i < 6; i++) { const k = s.replace(FUELLT, ''); if (k === s || k.length < 8) break; s = k; }
  s = s.match(/^.{12,}?(?=[.!?;](?:\s|$))/)?.[0] ?? s;
  if (s.length > laenge) s = `${s.slice(0, laenge).replace(/[\s,:–-]+\S*$/, '')} …`;
  s = s.replace(/[.\s]+$/, '');
  return { wort, satz: s ? s[0]!.toUpperCase() + s.slice(1) : '…' };
}

/** `kurz` schreibt Claude beim Antworten, je Sprache `Stichwort|Zusammenfassung`. */
export function kurzfassung(w: { text: string; art?: string; kurz?: { de: string; en: string } | null }, sprache: Sprache): Kurz {
  const [wort, satz] = w.kurz?.[sprache]?.split('|') ?? [];
  return wort && satz ? { wort: wort.trim(), satz: satz.trim() } : kuerze(w.text, sprache, undefined, w.art === 'idee');
}
