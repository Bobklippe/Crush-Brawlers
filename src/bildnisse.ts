import type { Wahl } from './einstellungen';
import { KLEIDER } from './farben';
import type { Spielerbild } from './netz/konto';

const DATEIEN = import.meta.glob<string>('./bild/bildnis-*.webp', { eager: true, import: 'default', query: '?url' });

/** Porträt einer Figur in einem ihrer Designs, erzeugt von `werkzeuge/bildnis.mjs`. */
export function bildnis(f: Wahl, kleid = 0): string {
  const n = kleid > 0 && kleid < KLEIDER ? kleid + 1 : '';
  return `url(${DATEIEN[`./bild/bildnis-${f}${n}.webp`] ?? DATEIEN[`./bild/bildnis-${f}.webp`]})`;
}

/** Rundes Spielerbild für Listen. */
export function kopfbild(b: Spielerbild | undefined): HTMLElement {
  const e = document.createElement('i');
  e.className = 'kopfbild';
  e.style.backgroundImage = bildnis(b?.figur ?? 'tilda', b?.kleid);
  return e;
}
