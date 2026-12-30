/** Fertige Skins für alle: tragen, wie sie sind, oder im Editor als Vorlage umbauen. Neue trägt `werkzeuge/grundskin.mjs` ein. */
import type { Wahl } from './einstellungen';
import liste from './grundskins.json';

export interface Grundskin { id: string; figur: Wahl; de: string; en: string; code: string }
export const GRUNDSKINS = liste as Grundskin[];
export const grundskinsVon = (figur: Wahl): Grundskin[] => GRUNDSKINS.filter((g) => g.figur === figur);
export const grundbild = (g: Grundskin): string => `${import.meta.env.BASE_URL}skins/${g.id}.webp`;
