export interface Wert { punkte: number; siege: number; niederlagen: number }
export const START: number;
export const TIEFSTE: number;
export function werte(leute: (Wert & { platz: number; gruppe: number })[], heute?: (i: number, j: number) => number): number[];
export function gleichform(name: string): string;
export function istFirma(name: string): boolean;
export function istGesperrt(roh: unknown, clan?: boolean): boolean;
export function pruefeName(roh: unknown, clan?: boolean): string | null;
export const NAME_LAENGE: number;
export function schlicht(name: string): string;
export function pruefeKuerzel(roh: unknown): string | null;
