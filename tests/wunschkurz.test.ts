import { expect, test } from 'vitest';
import { kuerze, kurzfassung } from '../src/wunschkurz';

test('Ein langer Wunsch wird eine kurze Zeile mit passendem Stichwort', () => {
  const k = kuerze('Und ich wünsche mir, dass der Stick und die Tasten am Handy viel weiter auseinander liegen und man sie größer machen kann. Danke!', 'de');
  expect(k.wort).toBe('Steuerung');
  expect(k.satz.startsWith('Der Stick und die Tasten')).toBe(true);
  expect(k.satz.length).toBeLessThanOrEqual(66);
});
test('Kurzes bleibt ganz, Leeres stürzt nicht ab', () => {
  expect(kuerze('Mehr Blumen', 'de')).toEqual({ wort: 'Wunsch', satz: 'Mehr Blumen' });
  expect(kuerze('[Bild 3]', 'en').satz).toBe('…');
});
test('Claudes eigene Zusammenfassung geht vor, eine kaputte nicht', () => {
  expect(kurzfassung({ text: 'x', kurz: { de: 'Menü|Zurück-Knopf überall', en: 'Menu|Back button everywhere' } }, 'en')).toEqual({ wort: 'Menu', satz: 'Back button everywhere' });
  expect(kurzfassung({ text: 'Mehr Blumen', kurz: { de: 'nur Wort', en: '' } }, 'de').satz).toBe('Mehr Blumen');
});
