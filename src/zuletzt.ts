import { vorWieLange } from './arbeitsliste';
import { einstellungen } from './einstellungen';

const TAG = 86_400_000;
/** „zuletzt vor 5 Minuten“. Ab zwei Wochen gröber: Auf den Tag genau hilft dann niemandem mehr. 0 heißt: nie gemerkt. */
export function zuletztSatz(zeit: number, sprache: 'de' | 'en', jetzt: number): string {
  if (!zeit) return 'offline';
  const tage = Math.floor((jetzt - zeit) / TAG), f = new Intl.RelativeTimeFormat(sprache);
  const wann = tage >= 60 ? f.format(-Math.floor(tage / 30), 'month') : tage >= 14 ? f.format(-Math.floor(tage / 7), 'week') : vorWieLange(zeit, sprache, jetzt);
  return `${sprache === 'de' ? 'zuletzt' : 'last seen'} ${wann}`;
}

const offen = new Map<HTMLElement, () => string>();
/** Schreibt die Zeit in ein Feld und hält sie aktuell, solange es zu sehen ist. `zusatz` steht dahinter. */
export function zeigeZuletzt(ziel: HTMLElement, zeit: number, zusatz = ''): HTMLElement {
  const satz = () => zuletztSatz(zeit, einstellungen.sprache, Date.now()) + zusatz;
  ziel.textContent = satz();
  if (!offen.size) setTimeout(ticke, 20_000);
  offen.set(ziel, satz);
  return ziel;
}
function ticke(): void {
  for (const [ziel, satz] of offen) {
    if (!ziel.isConnected) { offen.delete(ziel); continue; }
    const t = satz();
    if (ziel.textContent !== t) ziel.textContent = t;
  }
  if (offen.size) setTimeout(ticke, 20_000);
}
