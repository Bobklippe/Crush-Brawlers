import { describe, expect, it } from 'vitest';
import { gleichform, istGesperrt, pruefeKuerzel, pruefeName, schlicht, TIEFSTE, werte } from '../server/wertung';

const w = (punkte: number, siege = 10, niederlagen = 10) => ({ punkte, siege, niederlagen });
type Wert = ReturnType<typeof w>;
/** Ein Duell, der erste gewinnt. */
const duell = (a: Wert, b: Wert, heute = 0) => werte([{ ...a, platz: 1, gruppe: 0 }, { ...b, platz: 2, gruppe: 1 }], () => heute) as [number, number];
const runde = (plaetze: number[], gruppen = plaetze.map((_, i) => i)): number[] => werte(plaetze.map((platz, i) => ({ ...w(1000), platz, gruppe: gruppen[i]! })));

describe('Punktzahl der Rangliste', () => {
  it('Gleich starke gewinnen und verlieren gleich viel', () => expect(duell(w(1000), w(1000))).toEqual([1016, 984]));
  it('Ein Sieg gegen Stärkere bringt mehr als gegen Schwächere', () => {
    expect(duell(w(1000), w(1400))[0] - 1000).toBeGreaterThan(25);
    expect(duell(w(1400), w(1000))[0] - 1400).toBeLessThan(5);
  });
  it('Die ersten zehn Kämpfe zählen mehr', () => expect(duell(w(1000, 0, 0), w(1000))).toEqual([1024, 984]));
  it('Immer derselbe Gegner bringt erst weniger, dann nichts', () => {
    expect(duell(w(1000), w(1000), 5)).toEqual([1008, 992]);
    expect(duell(w(1000), w(1000), 10)).toEqual([1000, 1000]);
  });
  it('In großen Runden zählt der Platz, und sie sind so viel wert wie ein Duell', () => {
    expect(runde([1, 2, 3])).toEqual([1016, 1000, 984]);
    expect(runde([2, 4, 1, 3])).toEqual([1005, 984, 1016, 995]);
    const acht = runde([1, 2, 3, 4, 5, 6, 7, 8]);
    expect([acht[0], acht[7]]).toEqual([1016, 984]);
    expect(acht.reduce((x, y) => x + y)).toBe(8000);
  });
  it('Im Team gewinnt und verliert man zusammen, auch zwei gegen einen', () => {
    expect(runde([1, 1, 2, 2], [0, 0, 1, 1])).toEqual([1016, 1016, 984, 984]);
    expect(runde([1, 1, 2], [0, 0, 1])).toEqual([1016, 1016, 984]);
    // Platz 9: hat sein Team im Stich gelassen
    expect(runde([9, 1, 2, 2], [0, 0, 1, 1])).toEqual([984, 1016, 1000, 1000]);
  });
  it('Gleicher Platz heißt unentschieden', () => expect(runde([1, 1, 3])).toEqual([1008, 1008, 984]));
  it('Niemand fällt unter die tiefste Punktzahl', () => expect(duell(w(100), w(100))[1]).toBe(TIEFSTE));
});

describe('Spielernamen', () => {
  it('nimmt fast alles, was man sehen kann, und räumt Leerzeichen auf', () => {
    expect(pruefeName('  Rote   Zora ')).toBe('Rote Zora');
    // Clans dürfen wie die Firma heißen, Spieler nicht. Anstößig ist das aber nicht, deshalb ein eigener Grund
    expect(pruefeName('HenSoKai', true)).toBe('HenSoKai');
    expect([pruefeName('HenSoKai'), istGesperrt('HenSoKai'), istGesperrt('HenSoKai', true), pruefeName('Admin', true)]).toEqual([null, true, false, null]);
    for (const n of ['X', 'Max', 'Jörg_84', '[=Max=]→', '<b>hi</b>', '$& $1', '★彡 Ninja 彡★', 'Женя', '🔥Onno🔥', 'x'.repeat(24)]) expect(pruefeName(n), n).toBe(n);
  });
  it('lehnt Unsichtbares, Überlanges, Reserviertes und Beleidigendes ab', () => {
    for (const n of ['', '   ', 'x'.repeat(25), 'a\u200bb', 'a\u202eb', 'a\nb', '\u3164', 'a\u0301\u0302\u0303\u0304', 'Admin', '[Admin]', '→Crush Brawlers←', 'Аdmin', 'H1tler', 'H-i-t-l-e-r', null, 7]) expect(pruefeName(n), String(n)).toBeNull();
  });
  it('erkennt fast gleiche Namen, auch mit Buchstaben, die nur so aussehen', () => {
    expect(gleichform('Max 1')).toBe(gleichform('MAX1'));
    expect(gleichform('Mаx')).toBe(gleichform('Max'));
    expect(gleichform('=Max=')).not.toBe(gleichform('Max'));
    expect(schlicht('→Max←')).toBe('max');
  });
  it('Clankürzel haben genau drei sichtbare Zeichen', () => {
    for (const k of ['ABC', '7x★', '=→]', '🔥1a']) expect(pruefeKuerzel(k), k).toBe(k);
    for (const k of ['AB', 'ABCD', 'A B', 'A\u200bB', 'KKK', '', null]) expect(pruefeKuerzel(k), String(k)).toBeNull();
  });
});
