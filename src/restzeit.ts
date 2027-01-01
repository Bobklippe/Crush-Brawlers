/** Geschätzte Dauer eines Punkts unter „In Bearbeitung“, in Minuten. `seit`: Beginn als Zeitstempel, 0 heißt, er wartet noch. */
export interface Dauer { von: number; bis: number; seit: number; /** Schwer einzuschätzen. */ unklar?: boolean }
type Sprache = 'de' | 'en';

const MINUTE = 60_000;
const einheit = (n: number, de: boolean, stunden: boolean): string => (stunden ? (de ? (n === 1 ? 'Stunde' : 'Stunden') : n === 1 ? 'hour' : 'hours') : de ? (n === 1 ? 'Minute' : 'Minuten') : n === 1 ? 'minute' : 'minutes');

/** „10 bis 20 Minuten“, „45 Minuten bis 2 Stunden“ */
export function spanne(d: Dauer, sprache: Sprache): string {
  const de = sprache === 'de', wert = (m: number) => ({ stunden: m >= 60, n: m >= 60 ? Math.round(m / 30) / 2 : m });
  const zahl = (n: number) => (de ? String(n).replace('.', ',') : String(n)), a = wert(d.von), b = wert(d.bis), ende = `${zahl(b.n)} ${einheit(b.n, de, b.stunden)}`;
  if (a.n === b.n && a.stunden === b.stunden) return ende;
  return `${zahl(a.n)}${a.stunden === b.stunden ? '' : ` ${einheit(a.n, de, a.stunden)}`} ${de ? 'bis' : 'to'} ${ende}`;
}

/** Kurz für die eingeklappte Zeile. Zählt bis zum oberen Ende der Schätzung herunter. */
export function restzeit(d: Dauer, sprache: Sprache, jetzt: number): string {
  const de = sprache === 'de', etwa = de ? 'etwa' : 'about';
  if (!d.seit) return `${etwa} ${spanne(d, sprache)}${d.unklar ? ' (?)' : ''}`;
  const s = Math.ceil((d.seit + d.bis * MINUTE - jetzt) / 1000);
  if (s <= 0) return de ? 'dauert länger als gedacht' : 'taking longer than expected';
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, zwei = (n: number) => String(n).padStart(2, '0');
  return `${de ? 'noch' : 'left:'} ${etwa} ${h ? `${h}:${zwei(m)}:${zwei(s % 60)}` : `${m}:${zwei(s % 60)}`}${d.unklar ? ' (?)' : ''}`;
}

/** Ausführlich für die ausgeklappte Fassung. */
export function zeitsatz(d: Dauer, sprache: Sprache, jetzt: number): string {
  const de = sprache === 'de', ende = d.seit + d.bis * MINUTE, uhr = (z: number) => new Date(z).toLocaleString(sprache, { ...(new Date(z).toDateString() === new Date(jetzt).toDateString() ? {} : { day: 'numeric', month: 'numeric' }), hour: '2-digit', minute: '2-digit' });
  const teile = [de ? `Geschätzte Dauer: ${spanne(d, sprache)}.` : `Estimated time: ${spanne(d, sprache)}.`];
  if (!d.seit) teile.push(de ? 'Hat noch nicht angefangen.' : 'Has not started yet.');
  else {
    teile.push(de ? `Begonnen: ${uhr(d.seit)}.` : `Started: ${uhr(d.seit)}.`);
    teile.push(jetzt < ende ? (de ? `Spätestens fertig gegen ${uhr(ende)}.` : `Done by about ${uhr(ende)} at the latest.`) : de ? 'Die Schätzung ist überschritten, es dauert länger als gedacht.' : 'The estimate has passed, it is taking longer than expected.');
  }
  if (d.unklar) teile.push(de ? 'Sehr schwer einzuschätzen, kann deutlich abweichen.' : 'Very hard to estimate, could be quite different.');
  return teile.join(' ');
}
