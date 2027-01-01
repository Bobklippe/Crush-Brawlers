import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { gueltigerRing, RINGE } from '../src/ringe';
import { deutsch } from '../src/texte';

describe('Ringlichter', () => {
  it('macht aus allem Unbekannten die Lichtwand', () => {
    for (const n of [0, 11, -1, 2.5, '3', null, undefined, NaN]) expect(gueltigerRing(n)).toBe(1);
    for (let n = 1; n <= RINGE.length; n++) expect(gueltigerRing(n)).toBe(n);
  });
  it('hat zu jeder Art einen Namen und ein Beispielbild', () => {
    RINGE.forEach((r, i) => { expect(deutsch[r]).toBeTruthy(); expect(existsSync(`public/ringe/${i + 1}.webp`)).toBe(true); });
  });
});
