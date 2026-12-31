import { describe, expect, it } from 'vitest';
import { restzeit, spanne, zeitsatz } from '../src/restzeit';

const M = 60_000, seit = new Date(2026, 11, 31, 12, 0).getTime();
describe('Restzeit unter „In Bearbeitung“', () => {
  it('nennt die Spanne in passenden Einheiten', () => {
    expect(spanne({ von: 1, bis: 3, seit: 0 }, 'de')).toBe('1 bis 3 Minuten');
    expect(spanne({ von: 45, bis: 120, seit: 0 }, 'de')).toBe('45 Minuten bis 2 Stunden');
    expect(spanne({ von: 90, bis: 90, seit: 0 }, 'de')).toBe('1,5 Stunden');
    expect(spanne({ von: 60, bis: 60, seit: 0 }, 'en')).toBe('1 hour');
  });
  it('zählt bis zum oberen Ende herunter und gibt danach ehrlich zu, dass es länger dauert', () => {
    const d = { von: 10, bis: 20, seit };
    expect(restzeit(d, 'de', seit)).toBe('noch etwa 20:00');
    expect(restzeit(d, 'de', seit + 10.5 * M)).toBe('noch etwa 9:30');
    expect(restzeit({ ...d, bis: 125, unklar: true }, 'en', seit)).toBe('left: about 2:05:00 (?)');
    expect(restzeit(d, 'de', seit + 21 * M)).toBe('dauert länger als gedacht');
  });
  it('was noch wartet, hat keinen Countdown', () => {
    const d = { von: 120, bis: 240, seit: 0, unklar: true };
    expect(restzeit(d, 'de', seit)).toBe('etwa 2 bis 4 Stunden (?)');
    expect(zeitsatz(d, 'de', seit)).toBe('Geschätzte Dauer: 2 bis 4 Stunden. Hat noch nicht angefangen. Sehr schwer einzuschätzen, kann deutlich abweichen.');
  });
  it('die lange Fassung nennt Beginn und Ende', () => expect(zeitsatz({ von: 10, bis: 20, seit }, 'de', seit + M)).toBe('Geschätzte Dauer: 10 bis 20 Minuten. Begonnen: 12:00. Spätestens fertig gegen 12:20.'));
});
