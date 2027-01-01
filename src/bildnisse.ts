import type { Wahl } from './einstellungen';
import { KLEIDER } from './farben';
import type { Spielerbild } from './netz/konto';

const DATEIEN = import.meta.glob<string>('./bild/bildnis-*.webp', { eager: true, import: 'default', query: '?url' });

/** Porträt einer Figur in einem ihrer Designs, erzeugt von `werkzeuge/bildnis.mjs`. */
export function bildnis(f: Wahl, kleid = 0): string {
  const n = kleid > 0 && kleid < KLEIDER ? kleid + 1 : '';
  return `url(${DATEIEN[`./bild/bildnis-${f}${n}.webp`] ?? DATEIEN[`./bild/bildnis-${f}.webp`]})`;
}

const GANZE = import.meta.glob<string>('./bild/ganz-*.webp', { eager: true, import: 'default', query: '?url' });
/** Ganze Figur auf dunklem Grund, erzeugt von `werkzeuge/ganzbild.mjs`. */
export const ganzbild = (f: Wahl, kleid = 0): string => `url(${GANZE[`./bild/ganz-${f}${kleid > 0 && kleid < KLEIDER ? kleid + 1 : ''}.webp`]})`;

const ARENEN = import.meta.glob<string>('./bild/arena-*.webp', { eager: true, import: 'default', query: '?url' });
/** Kleines Bild einer Arena, erzeugt von `werkzeuge/arenabild.mjs`. */
export const arenabild = (a: string): string => `url(${ARENEN[`./bild/arena-${a}.webp`]})`;

/** Rundes Spielerbild für Listen. */
export function kopfbild(b: Spielerbild | undefined): HTMLElement {
  const e = document.createElement('i');
  e.className = 'kopfbild';
  e.style.backgroundImage = bildnis(b?.figur ?? 'tilda', b?.kleid);
  return e;
}
