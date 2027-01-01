import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error reines JavaScript des Servers
import { neueAbstimmung, stimme, stimmtZu, WERTE, wort } from '../server/abstimmung.js';
import { ARENA_WAHL } from '../src/regeln/arena';

const lobby = (oberster = -1) => ({ chef: 0, karte: 'dachgarten', modus: 'alle', fest: {} as Record<string, boolean>, leute: [0, 1, 2].map((sitz) => ({ sitz, bereit: true, oberster: sitz === oberster, stimme: undefined as Record<string, string> | undefined })) });

describe('Abstimmen in der Lobby', () => {
  it('kennt dieselben Arenen wie das Spiel', () => expect([...WERTE.karte].sort()).toEqual([...ARENA_WAHL].sort()));
  it('zählt Stimmen, entscheidet aber nicht, und nimmt sie beim zweiten Tippen zurück', () => {
    const l = lobby(), m = l.leute[1]!;
    expect(stimme(l, m, { karte: 'traeger' })).toEqual([{ was: 'stimme', wert: 'traeger' }]);
    expect([l.karte, m.stimme, m.bereit]).toEqual(['dachgarten', { karte: 'traeger' }, false]);
    expect(stimme(l, m, { karte: 'traeger' })).toEqual([]); expect(m.stimme).toEqual({});
  });
  it('beim Anführer gilt es sofort, und alle müssen neu zustimmen', () => {
    const l = lobby(); stimme(l, l.leute[1], { karte: 'traeger' });
    expect(stimme(l, l.leute[0], { karte: 'traeger' })).toEqual([{ was: 'entschieden', wert: 'traeger' }]);
    expect(l.karte).toBe('traeger'); expect(l.leute.map((m) => m.bereit)).toEqual([true, false, false]); expect(l.leute[1]!.stimme).toEqual({});
  });
  it('der Chef des Teams hat das letzte Wort, bis die nächste Runde beginnt', () => {
    const l = lobby(2); expect(wort(l)).toBe(2); expect(wort(lobby())).toBe(0);
    stimme(l, l.leute[0], { karte: 'leuchtturm' }); expect(l.karte).toBe('leuchtturm');
    stimme(l, l.leute[2], { karte: 'burgruine' }); expect(l.karte).toBe('burgruine');
    stimme(l, l.leute[0], { karte: 'leuchtturm', modus: 'teams' }); expect([l.karte, l.modus, l.leute[0]!.stimme]).toEqual(['burgruine', 'teams', { karte: 'leuchtturm' }]);
    neueAbstimmung(l); stimme(l, l.leute[0], { karte: 'leuchtturm' }); expect(l.karte).toBe('leuchtturm');
  });
  it('nimmt nichts Unbekanntes an, und Bereit heißt zugestimmt', () => {
    const l = lobby(), m = l.leute[1]!;
    for (const n of [null, {}, { karte: 'x' }, { karte: ['traeger'] }, { modus: 'karte' }, { karte: 'constructor' }]) expect(stimme(l, l.leute[0], n)).toEqual([]);
    stimme(l, m, { karte: 'traeger', modus: 'alle' }); stimmtZu(l, m); expect(m.stimme).toEqual({ modus: 'alle' });
  });
  it('das Vorrecht hängt am Konto, nicht am Namen', () => {
    const raum = readFileSync('server/raum.js', 'utf8'); expect(raum.match(/oberster/g)).toHaveLength(1); expect(raum).toContain('oberster: !!s?.teamchef');
  });
});
