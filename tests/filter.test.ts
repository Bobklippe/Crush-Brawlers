import { describe, expect, it } from 'vitest';
// @ts-expect-error reines JavaScript des Servers
import { pruefeText } from '../server/filter.js';
import { pruefeName } from '../server/wertung';

describe('Wortfilter', () => {
  it('ersetzt Beleidigungen und rechtsextreme Parolen, auch getarnt', () => {
    for (const [t, soll] of [
      ['du Hurensohn!', 'du ***'], ['H1tl3r war hier', '*** war hier'], ['h i t l e r', '***'], ['Sieg Heil Leute', '*** *** Leute'], ['s.i.e.g heil', '*** ***'],
      ['so ein Arschloooooch', 'so ein ***'], ['1488', '***'], ['fuck you', '*** ***'], ['Hіtler', '***'], ['du Idiot, los', 'du *** los'], ['卐', '***'],
    ]) expect(pruefeText(t), t).toBe(soll);
  });
  it('lässt normale Sätze in Ruhe', () => {
    for (const t of ['Marsch, Marsch!', 'Ana zieht nach Scunthorpe', 'Nazim ist weniger schnell', 'Heile Welt, bin wieder heil', 'Scheiße, verloren :D', 'ich hab 88 %', 'Was machst du?', '<b>$& 100%</b>', 'a b c d', 'nice 👍🏽', 'Wie fährt der Barsch?', 'gg wp', 'Niger liegt in Afrika', 'Sieg! Heilung kommt', 'I assess the class']) expect(pruefeText(t), t).toBe(t);
  });
  it('kürzt und räumt auf', () => {
    expect(pruefeText('  a \n\n b\u202e ')).toBe('a b');
    expect(pruefeText('   ')).toBeNull();
    expect(pruefeText('x y '.repeat(100))!.length).toBe(200);
  });
  it('gilt auch für Namen', () => {
    for (const n of ['H i t l e r', 'xX_Nazi_Xx', 'Marsch 1488', '=Fotze=', 'der Idiot']) expect(pruefeName(n), n).toBeNull();
    for (const n of ['Nazim', 'Marschall', 'Weniger']) expect(pruefeName(n), n).toBe(n);
  });
});
