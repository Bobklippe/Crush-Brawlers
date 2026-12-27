export interface Wert { punkte: number; siege: number; niederlagen: number }
export const START: number;
export const TIEFSTE: number;
export function werte(sieger: Wert, verlierer: Wert, heute?: number): [number, number];
export function gleichform(name: string): string;
export function istFirma(name: string): boolean;
export function istGesperrt(roh: unknown, clan?: boolean): boolean;
export function pruefeName(roh: unknown, clan?: boolean): string | null;
export const NAME_LAENGE: number;
export function schlicht(name: string): string;
export function pruefeKuerzel(roh: unknown): string | null;
