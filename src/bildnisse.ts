import type { Wahl } from './einstellungen';
import { KLEIDER } from './farben';

const DATEIEN = import.meta.glob<string>('./bild/bildnis-*.webp', { eager: true, import: 'default', query: '?url' });

/** Porträt einer Figur in einem ihrer Designs, erzeugt von `werkzeuge/bildnis.mjs`. */
export function bildnis(f: Wahl, kleid = 0): string {
  const n = kleid > 0 && kleid < KLEIDER ? kleid + 1 : '';
  return `url(${DATEIEN[`./bild/bildnis-${f}${n}.webp`] ?? DATEIEN[`./bild/bildnis-${f}.webp`]})`;
}
