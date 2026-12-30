import { describe, expect, it } from 'vitest';
import { Schlag } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { Lage, neuesSpiel, Phase, rechneSchritt, Taste, type Eingabe } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

const RUHE: Eingabe = { x: 0, y: 0, tasten: 0 };
const A = Taste.Angriff, namen = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'] as const;
/** Spielt eine Eingabefolge und merkt sich jeden begonnenen Schlag mit seiner Blickrichtung. */
function spiele(name: (typeof namen)[number], folge: (i: number) => Eingabe, schritte = 70) {
  const W = [FIGUREN[name], FIGUREN.tilda], z = neuesSpiel(DACHGARTEN, 5, 2, { wind: false });
  z.phase = Phase.Kampf;
  const k = z.kaempfer[0]!;
  const plattform = DACHGARTEN.plattformen[0]!;
  for (let i = 0; i < 90; i++) rechneSchritt(z, [RUHE, RUHE], DACHGARTEN, W);
  k.x = ((plattform.links + plattform.rechts) / 2) | 0; k.blick = 1; z.kaempfer[1]!.x = plattform.rechts - 300;
  const schlaege: { nummer: number; blick: number; schritt: number }[] = [];
  for (let i = 0; i < schritte; i++) {
    for (const e of rechneSchritt(z, [folge(i), RUHE], DACHGARTEN, W)) if (e.art === 'schlag' && e.wer === 0) schlaege.push({ nummer: e.angriff, blick: k.blick, schritt: i });
  }
  return { k, schlaege };
}

describe('Umdrehen im Schlag', () => {
  for (const name of namen) {
    const a = FIGUREN[name].angriffe[Schlag.Leicht]!;
    it(`${name}: dreht den Schlag beim Ausholen noch mit`, () => {
      const { k, schlaege } = spiele(name, (i) => (i === 0 ? { x: 0, y: 0, tasten: A } : i <= 2 ? { x: -100, y: 0, tasten: 0 } : RUHE), 4);
      expect(schlaege).toHaveLength(1);
      expect(k.lage).toBe(Lage.Angriff);
      expect(k.blick).toBe(-1);
    });
    it(`${name}: „zurück und Schlag“ schlägt nie noch einmal in die alte Richtung, egal wann gedrückt`, () => {
      for (let t = a.anlauf + 1; t < a.anlauf + a.aktiv + a.ende + 3; t++) for (const lang of [1, 12]) {
        const { schlaege } = spiele(name, (i) => (i === 0 ? { x: 0, y: 0, tasten: A } : i >= t && i < t + lang ? { x: -100, y: 0, tasten: i < t + 2 ? A : 0 } : RUHE));
        expect(schlaege.length, `Druck in Schritt ${t}`).toBe(2);
        expect(schlaege[1]!.blick, `Druck in Schritt ${t}`).toBe(-1);
      }
    });
    it(`${name}: bricht das Ausklingen beim Umdrehen ab`, () => {
      const lang = a.anlauf + a.aktiv;
      const frei = (e: Eingabe) => { for (let n = lang; n < 60; n++) if (spiele(name, (i) => (i === 0 ? { x: 0, y: 0, tasten: A } : i > lang ? e : RUHE), n).k.lage !== Lage.Angriff) return n; return 99; };
      expect(frei({ x: -50, y: 0, tasten: 0 })).toBeLessThan(frei(RUHE) - 3);
    });
    it(`${name}: schlägt aus vollem Lauf nach hinten, wenn man zurück drückt`, () => {
      const { schlaege } = spiele(name, (i) => (i < 14 ? { x: 100, y: 0, tasten: 0 } : i === 14 ? { x: -100, y: 0, tasten: A } : RUHE), 20);
      expect(schlaege).toHaveLength(1);
      expect(schlaege[0]!.blick).toBe(-1);
      expect(schlaege[0]!.nummer).not.toBe(Schlag.Lauf);
    });
    it(`${name}: hat aus vollem Lauf einen eigenen Schlag nach vorn`, () => {
      const { schlaege } = spiele(name, (i) => (i < 40 ? { x: 100, y: 0, tasten: 0 } : i === 40 ? { x: 100, y: 0, tasten: A } : RUHE), 50);
      expect(schlaege.map((s) => s.nummer)).toEqual([Schlag.Lauf]);
    });
    it(`${name}: dreht den Wuchtschlag beim Aufladen`, () => {
      const { k } = spiele(name, (i) => ({ x: i < 25 ? 0 : -100, y: 0, tasten: A }), 28);
      expect(k.laedt).toBe(1);
      expect(k.blick).toBe(-1);
    });
  }
  it('lässt den zweiten Schlag nach vorn wie bisher folgen', () => {
    const { schlaege } = spiele('tilda', (i) => ({ x: 0, y: 0, tasten: i === 0 || i === 8 ? A : 0 }));
    expect(schlaege.map((s) => s.nummer)).toEqual([Schlag.Leicht, Schlag.Nachschlag]);
  });
});
