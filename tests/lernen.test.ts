import { describe, expect, it } from 'vitest';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, Masche, neuesGedaechtnis, type Gedaechtnis, type Lernstufe } from '../src/regeln/lernen';
import { Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';
import { seitschlag, traege, uppercut, type Masche as Spielweise } from './maschen';

const WERTE = [FIGUREN.tilda, FIGUREN.tilda];

/** Ein sturer Mensch gegen den Computer. */
function runde(spielweise: Spielweise, stufe: Lernstufe | null, startwert: number) {
  const z = neuesSpiel(DACHGARTEN, startwert, 2), mensch = traege(spielweise);
  const g = stufe ? neuesGedaechtnis(stufe) : undefined;
  let reihe = 0, laengste = 0;
  const schaden = [0, 0];
  for (let i = 0; i < 9000 && z.phase !== Phase.Vorbei; i++) {
    const ereignisse = rechneSchritt(z, [mensch(z, DACHGARTEN), denke(z, 1, DACHGARTEN, startwert, g)], DACHGARTEN, WERTE);
    for (const e of ereignisse) {
      if (e.art !== 'treffer') continue;
      schaden[e.von]! += e.schaden;
      reihe = e.von === 0 ? reihe + 1 : 0;
      laengste = Math.max(laengste, reihe);
    }
    if (g) beobachte(g, z, ereignisse, 1);
    const k = z.kaempfer[1]!;
    if (k.boden >= 0 && k.lage !== Lage.Getroffen) reihe = 0;
  }
  return { z, g, laengste, anteil: Math.round((schaden[1]! * 100) / Math.max(1, schaden[0]! + schaden[1]!)) };
}
const RUNDEN = [11, 52, 93, 134, 175, 216, 257, 298];
const schnitt = (n: number[]) => n.reduce((a, b) => a + b, 0) / n.length;

describe('Der Computer lernt', () => {
  it('lässt sich nicht mehr endlos mit Schlägen nach oben in der Luft halten', () => {
    const ohne = RUNDEN.map((s) => runde(uppercut, null, s).laengste), mit = RUNDEN.map((s) => runde(uppercut, 'mittel', s).laengste);
    expect(Math.max(...ohne)).toBeGreaterThan(12);
    expect(Math.max(...mit)).toBeLessThanOrEqual(8);
  });

  it('lernt je nach Stufe unterschiedlich gut', () => {
    const [leicht, mittel, schwer] = (['leicht', 'mittel', 'schwer'] as const).map((st) => schnitt(RUNDEN.flatMap((s) => [runde(uppercut, st, s).anteil, runde(seitschlag, st, s).anteil])));
    expect(mittel!).toBeGreaterThan(leicht! + 5);
    expect(schwer!).toBeGreaterThan(mittel!);
  });

  it('kommt bei gleichen Runden immer zum gleichen Ergebnis', () => {
    const a = runde(uppercut, 'mittel', 77), b = runde(uppercut, 'mittel', 77);
    expect(a.g).toEqual(b.g);
    expect(pruefsumme(a.z)).toBe(pruefsumme(b.z));
  });

  const triff = (g: Gedaechtnis, angriff: number) => {
    const z = neuesSpiel(DACHGARTEN, 1, 2);
    z.phase = Phase.Kampf;
    z.schritt = 1;
    Object.assign(z.kaempfer[1]!, { y: 3000, boden: -1 });
    g.stand = 0;
    beobachte(g, z, [{ art: 'treffer', wer: 1, von: 0, x: 0, y: 0, schaden: 5, wucht: 100, angriff, stossX: 0, stossY: 0, raus: false } satisfies Ereignis], 1);
  };
  it('schaltet nach zwei gleichen Treffern und vergisst mit der Zeit', () => {
    const g = neuesGedaechtnis('mittel');
    triff(g, 3);
    expect(g.vertraut[Masche.VonUnten]).toBeLessThan(20);
    triff(g, 3);
    expect(g.vertraut[Masche.VonUnten]).toBeGreaterThanOrEqual(50);
    const vorher = g.vertraut[Masche.VonUnten]!;
    const z = neuesSpiel(DACHGARTEN, 1, 2);
    z.phase = Phase.Kampf;
    for (z.schritt = 1; z.schritt <= 960; z.schritt++) beobachte(g, z, [], 1);
    expect(g.vertraut[Masche.VonUnten]).toBeLessThan(vorher - 20);
    expect(neuesGedaechtnis('mittel').vertraut).toEqual([0, 0, 0, 0, 0]);
  });
});

describe('Lenken im Flug', () => {
  it('verbiegt die Flugbahn nach einem Treffer', () => {
    const flug = (x: number) => {
      const z = neuesSpiel(DACHGARTEN, 1, 2);
      z.phase = Phase.Kampf;
      Object.assign(z.kaempfer[1]!, { x: 0, y: 2000, vx: 0, vy: 300, boden: -1, lage: Lage.Getroffen, betaeubt: 40 });
      z.kaempfer[0]!.x = -8000;
      for (let i = 0; i < 30; i++) rechneSchritt(z, [{ x: 0, y: 0, tasten: 0 }, { x, y: 0, tasten: 0 }], DACHGARTEN, WERTE);
      return z.kaempfer[1]!.x;
    };
    expect(flug(0)).toBe(0);
    expect(flug(100)).toBeGreaterThan(900);
    expect(flug(-100)).toBeLessThan(-900);
  });
});
