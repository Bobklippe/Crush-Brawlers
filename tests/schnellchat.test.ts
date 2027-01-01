import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error reines JavaScript des Servers
import { AN_ALLE, AN_EINEN, pruefeSchnell } from '../server/schnell.js';

const leute = [{ sitz: 0, name: 'Ana' }, { sitz: 2, name: null }, { sitz: 3, name: 'Ben', frei: ['tilda'] }], F = ['tilda', 'kai'], T = 1_800_000_000_000;
const p = (n: unknown, von = 0) => pruefeSchnell(n, von, leute, F, T);

describe('Schnellchat', () => {
  it('lässt nur feste Sätze durch und nie mitgeschickten Text', () => {
    expect(p({ was: 'hallo', text: 'böse', an: 2 })).toEqual({ was: 'hallo' });
    for (const n of [null, {}, { was: 'x' }, { was: 'toString' }, { was: ['hallo'] }]) expect(p(n)).toBeNull();
  });
  it('prüft Minuten und Uhrzeit', () => {
    expect(p({ was: 'minuten', minuten: 10 })).toEqual({ was: 'minuten', minuten: 10 });
    for (const minuten of [0, 181, 1.5, '10']) expect(p({ was: 'minuten', minuten })).toBeNull();
    expect(p({ was: 'uhrzeit', um: T + 5000 })).toEqual({ was: 'uhrzeit', um: T + 5000 });
    for (const um of [T - 3_600_000, T + 48 * 3_600_000, 'morgen']) expect(p({ was: 'uhrzeit', um })).toBeNull();
  });
  it('schlägt nur anderen in der Lobby einen Crush vor, und nur einen, den sie haben', () => {
    expect(p({ was: 'crush', an: 2, figur: 'kai' })).toEqual({ was: 'crush', an: 2, anName: null, figur: 'kai' });
    expect(p({ was: 'crush', an: 0, figur: 'kai' })).toBeNull(); expect(p({ was: 'crush', an: 5, figur: 'kai' })).toBeNull(); expect(p({ was: 'crush', an: 2, figur: 'x' })).toBeNull();
    expect(p({ was: 'crush', an: 3, figur: 'kai' })).toBeNull(); expect(p({ was: 'crush', an: 3, figur: 'tilda' })).not.toBeNull();
  });
  it('Server und Spiel kennen dieselben Sätze, jeder auf Deutsch und Englisch', () => {
    const texte = readFileSync('src/texte.ts', 'utf8'), spiel = readFileSync('src/schnellchat.ts', 'utf8');
    for (const was of [...AN_ALLE, ...AN_EINEN, 'minuten', 'uhrzeit', 'crush']) { expect(texte.split(`  schnell_${was}: '`).length, was).toBe(3); expect(spiel, was).toContain(`'${was}'`); }
  });
});
