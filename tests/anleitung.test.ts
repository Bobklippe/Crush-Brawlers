import { describe, expect, it } from 'vitest';
import { ANLEITUNGEN } from '../src/anleitung';
import { spieleKombo } from './kombos';

const FIGUR = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'] as const;

describe('Anleitung', () => {
  it('jede Kombo klappt im angegebenen Bereich, auch wenn der Gegner gegenlenkt', () => {
    for (const f of FIGUR) for (const gegner of FIGUR) for (const k of ANLEITUNGEN[f].kombos) {
      const [start, ...folgen] = k.probe, passt = k.gegen[gegner];
      if (!passt) continue;
      expect(k.schlaege.length, k.name).toBe(k.probe.length);
      for (let p = passt[0]; p <= passt[1]; p += 15) {
        let klappt = 0;
        for (const lenkt of [-1, 0, 1]) for (const reaktion of [0, 3, 6]) if (spieleKombo(start, folgen, p, lenkt, reaktion, false, f, gegner) === folgen.length) klappt++;
        expect(klappt, `${f} gegen ${gegner}: ${k.name} bei ${p} %`).toBeGreaterThanOrEqual(6);
      }
    }
  });
  it('auch mit „Kombos klappen immer“ gibt es keine Endlosschleife', () => {
    const viele = Array.from({ length: 12 }, () => 'Hoch');
    for (const f of FIGUR) for (const gegner of FIGUR) for (const p of [0, 40, 80]) for (const lenkt of [-1, 1]) expect(spieleKombo('Hoch', viele, p, lenkt, 0, true, f, gegner)).toBeLessThan(7);
  });
  it('mit „Kombos klappen immer“ klappt jede Kombo bei jedem Schaden', () => {
    for (const f of FIGUR) for (const gegner of FIGUR) for (const k of ANLEITUNGEN[f].kombos) {
      const [start, ...folgen] = k.probe;
      if (k.zuKlein && gegner === 'adnaya') continue;
      for (let p = 0; p <= 100; p += 20) for (const lenkt of [-1, 0, 1]) for (const reaktion of [0, 3, 6]) {
        expect(spieleKombo(start, folgen, p, lenkt, reaktion, true, f, gegner), `${f} gegen ${gegner}: ${k.name} bei ${p} %, lenkt ${lenkt}, wartet ${reaktion}`).toBe(folgen.length);
      }
    }
  });
});
