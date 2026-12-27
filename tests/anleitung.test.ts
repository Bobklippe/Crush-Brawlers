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
  it('auch mit „Kombos klappen immer“ gibt es keine Endlosschleife', () => {
    const viele = Array.from({ length: 12 }, () => 'Hoch');
    for (const p of [0, 40, 80]) for (const lenkt of [-1, 1]) expect(spieleKombo('Hoch', viele, p, lenkt, 0, true)).toBeLessThan(7);
  });
  it('mit „Kombos klappen immer“ klappt jede Kombo bei jedem Schaden', () => {
    for (const a of Object.values(ANLEITUNGEN)) for (const k of a.kombos) {
      const [start, ...folgen] = k.probe;
      for (let p = 0; p <= 100; p += 20) for (const lenkt of [-1, 0, 1]) for (const reaktion of [0, 3, 6]) {
        expect(spieleKombo(start, folgen, p, lenkt, reaktion, true), `${k.name} bei ${p} %, lenkt ${lenkt}, wartet ${reaktion}`).toBe(folgen.length);
      }
    }
  });
});
