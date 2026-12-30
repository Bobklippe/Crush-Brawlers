import { describe, expect, it } from 'vitest';
import { WAHL } from '../src/einstellungen';
import { ALLGEMEIN, bewegungen, fuehreVor } from '../src/klangschau/zuege';

describe('Klang-Editor', () => {
  for (const f of WAHL) it(`führt jede Bewegung von ${f} vor`, () => {
    const alle = bewegungen(f), fehlt: string[] = [];
    expect(new Set(alle.map((b) => b.id)).size).toBe(alle.length);
    for (const b of alle) {
      const v = fuehreVor(f, b.id), nr = Number(b.id.split('-')[1]), art = ALLGEMEIN[b.id as keyof typeof ALLGEMEIN]?.[1];
      const da = v.ereignisse.flat().some((e) => e.wer === 0 && (art === '' || (art ? e.art === art : b.id.startsWith('griff') ? e.art === 'wurf' : e.art === 'schlag' && e.angriff === nr)));
      if (!da) fehlt.push(`${b.id}: ${[...new Set(v.ereignisse.flat().map((e) => `${e.wer}${e.art}${'angriff' in e ? e.angriff : ''}`))].join(' ')}`);
      expect(v.staende.length).toBeLessThan(440);
    }
    expect(fehlt).toEqual([]);
  });
});
