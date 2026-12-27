import { describe, expect, it } from 'vitest';
import { DACHGARTEN } from '../src/regeln/arena';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { KEINE_EINGABE, kopiere, Lage, neuesSpiel, Phase, rechneSchritt, Taste, type Eingabe } from '../src/regeln/spiel';
import { neueUebung, uebe, VERHALTEN, werteAus, type Uebung } from '../src/regeln/uebung';
import { FIGUREN } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.tilda];
function feld(u: Uebung) {
  const z = neuesSpiel(DACHGARTEN, 5, 2), g = neuesGedaechtnis();
  z.phase = Phase.Kampf;
  Object.assign(z.kaempfer[0]!, { x: 0, blick: 1 });
  Object.assign(z.kaempfer[1]!, { x: 800, blick: -1 });
  return { z, schritt(e: Eingabe = KEINE_EINGABE, n = 1) {
    for (let i = 0; i < n; i++) { const alt = kopiere(z); werteAus(u, alt, z, rechneSchritt(z, [e, uebe(u, z, DACHGARTEN, 3, g)], DACHGARTEN, W)); }
  } };
}
const A: Eingabe = { x: 0, y: 0, tasten: Taste.Angriff };

describe('Übungsfigur', () => {
  it('zählt den Doppelschlag als eine Kombo', () => {
    const u = neueUebung(), f = feld(u);
    for (let i = 0; i < 24; i++) f.schritt(i % 2 ? KEINE_EINGABE : A);
    expect(u.treffer).toBe(2);
    expect(u.summe).toBe(9);
  });
  it('kehrt nach einem Treffer zum gewählten Schaden zurück', () => {
    const u = { ...neueUebung(), schaden: 60 }, f = feld(u);
    f.schritt();
    expect(f.z.kaempfer[1]!.prozent).toBe(60);
    f.schritt(A); f.schritt(KEINE_EINGABE, 9);
    expect(f.z.kaempfer[1]!.prozent).toBe(64);
    f.schritt(KEINE_EINGABE, 150);
    expect(f.z.kaempfer[1]!.prozent).toBe(60);
  });
  it('verliert nie ein Leben und kommt immer zurück', () => {
    for (const verhalten of VERHALTEN) {
      const u = { ...neueUebung(), verhalten, schaden: 120 }, f = feld(u);
      f.schritt(A); f.schritt(KEINE_EINGABE, 10);
      f.schritt(A); f.schritt(KEINE_EINGABE, 700);
      expect(f.z.phase).toBe(Phase.Kampf);
      expect(f.z.kaempfer[1]!.leben).toBe(3);
      if (verhalten !== 'kaempft') expect(Math.abs(f.z.kaempfer[1]!.x)).toBeLessThan(9000);
    }
  });
  it('hält auf Wunsch den Schild', () => {
    const f = feld({ ...neueUebung(), verhalten: 'schildet' });
    f.schritt(KEINE_EINGABE, 20);
    expect(f.z.kaempfer[1]!.lage).toBe(Lage.Schild);
  });
});
