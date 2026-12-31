import { describe, expect, it } from 'vitest';
import { Schlag } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { griffart, HEBEN, halteort, sichtbar } from '../src/regeln/heben';
import { Lage, neuesSpiel, Phase, rechneSchritt, Taste, type Eingabe, type Kaempfer } from '../src/regeln/spiel';
import { FIGUREN, GRIFF, type FigurWerte } from '../src/regeln/werte';

const ruhe: Eingabe = { x: 0, y: 0, tasten: 0 }, alle = Object.entries(FIGUREN) as [string, FigurWerte][];
function gepackt(a: FigurWerte, b: FigurWerte) {
  const z = neuesSpiel(DACHGARTEN, 1, 2), [k, o] = z.kaempfer as [Kaempfer, Kaempfer], W = [a, b];
  z.phase = Phase.Kampf; k.x = -450; o.x = 450;
  const lauf = (n: number, e = ruhe) => { for (let i = 0; i < n; i++) rechneSchritt(z, [e, ruhe], DACHGARTEN, W); };
  lauf(1, { x: 0, y: 0, tasten: Taste.Schild | Taste.Angriff }); lauf(8);
  expect(o.lage).toBe(Lage.Gehalten);
  return { z, k, o, lauf };
}

describe('Hochheben', () => {
  it('richtet sich nach der sichtbaren Größe', () => {
    expect(griffart(FIGUREN.kai, FIGUREN.adnaya)).toBe('klein');
    expect(griffart(FIGUREN.adnaya, FIGUREN.kai)).toBe('gross');
    expect(griffart(FIGUREN.tilda, FIGUREN.onno)).toBe('gleich');
  });

  it('hebt jeden jeden hoch und stellt Losgerissene auf den Boden', () => {
    for (const [na, a] of alle) for (const [nb, b] of alle) {
      const { k, o, lauf } = gepackt(a, b), boden = k.y;
      lauf(20);
      expect(o.y - boden, `${na} hebt ${nb}`).toBe(halteort(a, b, HEBEN.schritte, GRIFF.abstand).hoch);
      expect(o.y - boden).toBeGreaterThan(sichtbar(a) / 5);
      for (let i = 0; i < GRIFF.haltenHoechstens && o.lage === Lage.Gehalten; i++) lauf(1);
      expect([o.y, o.boden, o.lage], `${na} ${nb}`).toEqual([boden, k.boden, Lage.Landen]);
      expect((o.x - k.x) * k.blick).toBeGreaterThan(0);
    }
  });

  it('wer hochgehoben ist, fällt herunter, wenn der andere weg ist', () => {
    const { z, k, o, lauf } = gepackt(FIGUREN.tilda, FIGUREN.onno);
    lauf(20);
    rechneSchritt(z, [{ x: 0, y: 0, tasten: Taste.Aufgabe }, ruhe], DACHGARTEN, [FIGUREN.tilda, FIGUREN.onno]);
    expect(k.leben).toBe(0); expect(o.boden).toBe(-1); expect(o.partner).toBe(-1); expect(k.gehoben).toBe(0);
  });

  it('der Wurf endet immer am selben Ort, egal wie hoch er begann', () => {
    const { k, o, lauf } = gepackt(FIGUREN.kai, FIGUREN.adnaya), w = FIGUREN.kai.wuerfe[0]!;
    lauf(20);
    const boden = k.y;
    lauf(1, { x: 100, y: 0, tasten: 0 });
    expect(k.angriff).toBe(Schlag.WurfVorn);
    let ort = [0, 0];
    while (k.partner >= 0) { lauf(1); ort = [Math.abs(o.x - k.x), o.y - boden]; }
    expect(ort).toEqual([w.bahn[2], w.bahn[3]]);
  });
});
