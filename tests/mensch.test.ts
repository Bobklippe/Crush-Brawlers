// Der menschenähnliche Spieler fürs Messen: sieht spät, drückt spät, macht Fehler, und alles ist wiederholbar.
import { expect, test } from 'vitest';
import { DACHGARTEN } from '../src/regeln/arena';
import { gegnerVon } from '../src/regeln/lernen';
import { erlebe, haende, merkeBild, neuerKopf, neuerRueckblick, sieht, spielart, waehle } from '../src/regeln/mensch';
import { neuesSpiel, Taste, type Zustand } from '../src/regeln/spiel';

const spiel = (): Zustand => ({ ...neuesSpiel(DACHGARTEN, 5, 2), phase: 1 });

test('Die Reaktionszeit streut, läuft nie rückwärts und liegt auf „schwer“ mit dem Tastendruck bei 200 bis 280 ms', () => {
  const r = neuerRueckblick(), h = neuerKopf(3), z = spiel(); let summe = 0, davor = 0;
  for (let i = 0; i < 6000; i++) {
    z.schritt = i; merkeBild(r, z); sieht(r, z, 0, 'schwer', h);
    expect(h.um).toBeLessThanOrEqual(davor + 1); davor = h.um; if (i >= 100) summe += h.um;
  }
  const ms = (summe / 5900 + 2.25) * 1000 / 48;
  expect(ms).toBeGreaterThan(200); expect(ms).toBeLessThan(280);
});

test('Ein Druck kommt verspätet, bleibt drei Schritte unten und manchmal geht er daneben', () => {
  let spaet = 0, weg = 0; const n = 400;
  for (let s = 0; s < n; s++) {
    const h = neuerKopf(s * 13), z = spiel(), k = z.kaempfer[0]!; let erst = -1, unten = 0;
    for (let i = 0; i < 14; i++) {
      z.schritt = i; const e = haende(h, { x: 0, y: 0, tasten: i < 1 ? Taste.Spezial : 0 }, z, 0, 'leicht');
      if (e.tasten & Taste.Spezial) { if (erst < 0) erst = i; unten++; } k.letzteTasten = e.tasten;
    }
    if (erst < 0) weg++; else { spaet += erst; expect(unten).toBe(3); }
  }
  expect(spaet / (n - weg)).toBeGreaterThan(1.5); expect(spaet / (n - weg)).toBeLessThan(3.5);
  expect(weg).toBeGreaterThan(0); expect(weg).toBeLessThan(n / 10);
});

test('Gleicher Startwert, gleicher Mensch', () => {
  expect(spielart(77)).toBe(spielart(77));
  const lauf = () => { const h = neuerKopf(9), z = spiel(), aus: number[] = []; for (let i = 0; i < 300; i++) { z.schritt = i; const e = haende(h, { x: 100, y: 0, tasten: i % 9 < 2 ? Taste.Angriff : 0 }, z, 0, 'mittel'); z.kaempfer[0]!.letzteTasten = e.tasten; aus.push(e.tasten, e.x); } return aus; };
  expect(lauf()).toEqual(lauf());
});

test('In Gruppen zahlt er heim, greift nie Mitspieler oder Ausgeschiedene an, im Duell bleibt alles wie es war', () => {
  const z = { ...neuesSpiel(DACHGARTEN, 5, 4, { teams: [0, 0, 1, 2] }), phase: 1 }, h = neuerKopf(4);
  z.schritt = 500; z.kaempfer.forEach((k, i) => { k.x = i * 1500; k.schutz = 0; k.lage = 0; });
  erlebe(h, [{ art: 'treffer', wer: 0, von: 3, angriff: 0 } as never], 0, 499);
  expect(waehle(h, z, 0, 'sehrleicht')).toBe(3);
  z.kaempfer[3]!.leben = 0; expect(waehle(h, z, 0, 'sehrleicht')).toBe(2);
  expect(waehle(neuerKopf(4), spiel(), 0, 'schwer')).toBe(-1);
  expect(gegnerVon(z, 0)).toBe(z.kaempfer[2]);
});
