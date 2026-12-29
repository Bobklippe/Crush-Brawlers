import { describe, expect, it } from 'vitest';
import { Band, ZYKLUS } from '../src/arenaschau/band';
import { ARENA_WAHL } from '../src/regeln/arena';
import { pruefsumme } from '../src/regeln/spiel';

describe('Zeitband des Arena-Editors', () => {
  it.each(ARENA_WAHL)('%s: Zurückspulen ergibt denselben Zustand wie beim ersten Mal', (ort) => {
    const b = new Band(ort, []), stellen = [1300, 5, 2500, 24, 23, 1301];
    const erst = stellen.map((s) => pruefsumme(b.bei(s)));
    expect(stellen.map((s) => pruefsumme(new Band(ort, []).bei(s)))).toEqual(erst);
    expect(stellen.map((s) => pruefsumme(b.bei(s)))).toEqual(erst);
    expect(b.laenge).toBe(ZYKLUS[ort]);
    expect(b.abschnitte().length).toBeGreaterThan(1);
  });

  it('in der Burgruine kommen alle Gefahren vor', () => {
    const namen = new Set(new Band('burgruine', []).abschnitte().map((a) => a.name));
    for (const n of ['Drache greift an', 'Nacht: Geisterhände', 'Nacht: Geist', 'Nacht: Giftnebel', 'Nacht: Glocke']) expect(namen).toContain(n);
  });

  it('ein Kampf lässt sich zurückspulen und aus seinen Zeiten genau wiederholen', () => {
    const b = new Band('dachgarten', ['tilda', 'sojina', 'kai']);
    b.schneide(200); b.beginneKampf();
    for (let i = 0; i < 700; i++) b.haenge(true);
    b.schneide(600); b.beginneKampf();
    for (let i = 0; i < 300; i++) b.haenge(true);
    b.fuelle();
    const z = pruefsumme(b.bei(880));
    expect(b.bei(880).kaempfer.some((k) => k.prozent > 0)).toBe(true);
    b.bei(10);
    expect(pruefsumme(b.bei(880))).toBe(z);
    expect(pruefsumme(new Band('dachgarten', ['tilda', 'sojina', 'kai'], b.kaempfe).bei(880))).toBe(z);
  });
});
