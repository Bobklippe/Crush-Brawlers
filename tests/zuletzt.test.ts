import { expect, it } from 'vitest';
import { zuletztSatz } from '../src/zuletzt';

const M = 60_000, T = 1440 * M, jetzt = 400 * T;
it('sagt, wann jemand zuletzt online war, je länger her, desto gröber', () => {
  expect([0, 5 * M, 3 * 60 * M, T, 13 * T, 15 * T, 70 * T].map((t) => zuletztSatz(jetzt - t, 'de', jetzt))).toEqual(['zuletzt gerade eben', 'zuletzt vor 5 Minuten', 'zuletzt vor 3 Stunden', 'zuletzt vor 1 Tag', 'zuletzt vor 13 Tagen', 'zuletzt vor 2 Wochen', 'zuletzt vor 2 Monaten']);
  expect(zuletztSatz(jetzt - 5 * M, 'en', jetzt)).toBe('last seen 5 minutes ago');
});
it('eine falsch gehende Uhr und ein fehlender Zeitpunkt stören nicht', () => {
  expect(zuletztSatz(jetzt + 5 * M, 'de', jetzt)).toBe('zuletzt gerade eben');
  expect(zuletztSatz(0, 'de', jetzt)).toBe('offline');
});
