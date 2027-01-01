import type { TextSchluessel } from './texte';

/** Was vom Ring am Boden aufsteigt. Jeder wählt seines im Spielerprofil, Computer haben immer das erste. Reine Anzeige, die Regeln wissen nichts davon. */
export const RINGE = ['ringWand', 'ringNebel', 'ringFlammen', 'ringBlasen', 'ringPolar', 'ringFarbe', 'ringKristall', 'ringBlatt', 'ringSterne', 'ringNoten'] as const satisfies readonly TextSchluessel[];
/** Gewählter Ring von 1 bis 10. Alles Unbekannte, auch aus älteren Fassungen, wird zur Lichtwand. */
export function gueltigerRing(n: unknown): number { return Number.isInteger(n) && (n as number) >= 1 && (n as number) <= RINGE.length ? n as number : 1; }
/** Beispielbild aus dem laufenden Spiel, gemacht mit `werkzeuge/ringbilder.mjs`. */
export const ringbild = (n: number): string => `url(${import.meta.env.BASE_URL}ringe/${n}.webp)`;
