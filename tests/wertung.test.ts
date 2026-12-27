import { describe, expect, it } from 'vitest';
import { gleichform, pruefeName, TIEFSTE, werte } from '../server/wertung';

const w = (punkte: number, siege = 10, niederlagen = 10) => ({ punkte, siege, niederlagen });

describe('Punktzahl der Rangliste', () => {
  it('Gleich starke gewinnen und verlieren gleich viel', () => expect(werte(w(1000), w(1000))).toEqual([1016, 984]));
  it('Ein Sieg gegen Stärkere bringt mehr als gegen Schwächere', () => {
    expect(werte(w(1000), w(1400))[0] - 1000).toBeGreaterThan(25);
    expect(werte(w(1400), w(1000))[0] - 1400).toBeLessThan(5);
  });
  it('Die ersten zehn Kämpfe zählen mehr', () => expect(werte(w(1000, 0, 0), w(1000))).toEqual([1024, 984]));
  it('Immer derselbe Gegner bringt erst weniger, dann nichts', () => {
    expect(werte(w(1000), w(1000), 5)).toEqual([1008, 992]);
    expect(werte(w(1000), w(1000), 10)).toEqual([1000, 1000]);
  });
  it('Niemand fällt unter die tiefste Punktzahl', () => expect(werte(w(100), w(100))[1]).toBe(TIEFSTE));
});

describe('Spielernamen', () => {
  it('nimmt normale Namen und räumt Leerzeichen auf', () => {
    expect(['Max', '  Rote   Zora ', 'Jörg_84', 'A.B-C'].map(pruefeName)).toEqual(['Max', 'Rote Zora', 'Jörg_84', 'A.B-C']);
  });
  it('lehnt Zeichentricks, Adressen, Vorbehaltenes und Beleidigungen ab', () => {
    for (const n of ['ab', 'x'.repeat(15), 'a@b.de', '<b>hi</b>', 'Mаx', 'Admin', 'Crush Brawlers', 'H1tler', '', null, 7]) expect(pruefeName(n), String(n)).toBeNull();
  });
  it('erkennt fast gleiche Namen', () => expect(gleichform('Max_1')).toBe(gleichform('MAX 1')));
});
