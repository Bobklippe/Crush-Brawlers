import { describe, expect, it } from 'vitest';
import { ANLEITUNGEN } from '../src/anleitung';
import { spieleKombo } from './kombos';

describe('Anleitung', () => {
  it('jede Kombo klappt im angegebenen Bereich, auch wenn der Gegner gegenlenkt', () => {
    for (const a of Object.values(ANLEITUNGEN)) for (const k of a.kombos) {
      const [start, ...folgen] = k.probe;
      expect(k.schlaege.length, k.name).toBe(k.probe.length);
      for (let p = k.ab; p <= k.bis; p += 15) {
        let klappt = 0;
        for (const lenkt of [-1, 0, 1]) for (const reaktion of [0, 3, 6]) if (spieleKombo(start, folgen, p, lenkt, reaktion) === folgen.length) klappt++;
        expect(klappt, `${k.name} bei ${p} %`).toBeGreaterThanOrEqual(6);
      }
    }
  });
});
