import { describe, expect, it } from 'vitest';
import { ARENEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis } from '../src/regeln/lernen';
import { neuesSpiel, Phase, rechneSchritt } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';
import { gueltigeSchau, neueSchau, schaufarben, schaunamen, stelleZahl, wechsleTeam } from '../src/schau';

const F = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'] as const;
const seiten = (s: ReturnType<typeof neueSchau>) => new Set(s.plaetze.slice(0, s.zahl).map((p) => p.team)).size;

describe('Nur Computer', () => {
  it('bleibt zwischen zwei und sechs', () => {
    const s = neueSchau(F);
    expect(stelleZahl(s, 1).zahl).toBe(2);
    expect(stelleZahl(s, 9).zahl).toBe(6);
  });
  it('lässt nie alle in einem Team', () => {
    let s = stelleZahl(neueSchau(F), 2);
    for (let i = 0; i < 12; i++) { s = wechsleTeam(s, i % 2); expect(seiten(s)).toBe(2); }
    s = { ...s, zahl: 6, plaetze: s.plaetze.map((p, i) => ({ ...p, team: i < 3 ? 1 : 0 })) };
    expect(seiten(stelleZahl(s, 3))).toBe(2);
  });
  it('zählt gleiche Crushes durch und färbt Teams', () => {
    expect(schaunamen(['Tilda', 'Onno', 'Tilda'])).toEqual(['Tilda 1', 'Onno', 'Tilda 2']);
    expect(schaufarben({ ...neueSchau(F), zahl: 3, teams: true })).toEqual([0, 1, 0]);
    expect(schaufarben({ ...neueSchau(F), zahl: 3 })).toEqual([0, 1, 2]);
  });
  it('verträgt kaputte Einstellungen', () => {
    for (const x of [null, 3, {}, { plaetze: [null, { figur: 'x', staerke: 'y', team: 9 }], zahl: 'a' }]) {
      const s = gueltigeSchau(x, F);
      expect(s.plaetze).toHaveLength(6);
      expect(s.plaetze[1]!.figur).toBe('onno');
      expect(s.zahl).toBe(4);
    }
  });
  it('endet von selbst mit einem Sieger, einzeln und in Teams', () => {
    for (const teams of [undefined, [0, 1, 0, 1]]) {
      const werte = F.slice(0, 4).map((f) => FIGUREN[f]), koepfe = werte.map(() => neuesGedaechtnis('mittel')), arena = ARENEN.dachgarten;
      const z = neuesSpiel(arena, 4711, 4, teams ? { teams } : {});
      for (let i = 0; i < 40_000 && z.phase !== Phase.Vorbei; i++) {
        const was = rechneSchritt(z, z.kaempfer.map((_, k) => denke(z, k, arena, 4711 + k, koepfe[k]!, werte[k], werte)), arena, werte);
        koepfe.forEach((g, k) => beobachte(g, z, was, k));
      }
      expect(z.phase).toBe(Phase.Vorbei);
      expect(z.sieger).toBeGreaterThanOrEqual(0);
    }
  }, 60_000);
});
