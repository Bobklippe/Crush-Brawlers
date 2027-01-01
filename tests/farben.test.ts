import { describe, expect, it } from 'vitest';
import { KLEIDER, verteileKleider } from '../src/farben';

describe('Farben verteilen', () => {
  it('gleiche Figur mit gleichem Skin bekommt eine andere Farbe', () => {
    expect(verteileKleider(['tilda', 'tilda', 'onno'], [0, 0, 0], ['Haare_I', 'Haare_I', ''])).toEqual([0, 1, 0]);
    expect(verteileKleider(['tilda', 'tilda'], [7, 7])).toEqual([7, 0]);
  });
  it('verschiedene Skins behalten ihre Wunschfarbe', () => {
    expect(verteileKleider(['tilda', 'tilda', 'tilda'], [2, 2, 2], ['Haare_I', '', 'Haare_J'])).toEqual([2, 2, 2]);
  });
  it('sechs Gleiche sehen alle verschieden aus', () => {
    expect(new Set(verteileKleider(Array(6).fill('kai'), Array(6).fill(KLEIDER - 1), Array(6).fill('x'))).size).toBe(6);
  });
});
