import { describe, expect, it } from 'vitest';
import { DACHGARTEN } from '../src/regeln/arena';
import {
  kopiere, Lage, neuesSpiel, pruefsumme, rechneSchritt, Taste,
  type Eingabe, type Ereignis, type Zustand,
} from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

const WERTE = [FIGUREN.tilda];

/** Erzeugt wilde, aber wiederholbare Eingaben, wie von einem hektischen Spieler. */
function wildeEingaben(startwert: number, anzahl: number): Eingabe[] {
  let s = startwert;
  const zufall = (n: number) => {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    return (s >> 8) % n;
  };
  const liste: Eingabe[] = [];
  let e: Eingabe = { x: 0, y: 0, tasten: 0 };
  while (liste.length < anzahl) {
    const dauer = 1 + zufall(25);
    e = { x: zufall(201) - 100, y: zufall(201) - 100, tasten: zufall(32) };
    for (let i = 0; i < dauer && liste.length < anzahl; i++) liste.push(e);
  }
  return liste;
}

function spiele(z: Zustand, eingaben: Eingabe[]): number[] {
  return eingaben.map((e) => {
    rechneSchritt(z, [e], DACHGARTEN, WERTE);
    return pruefsumme(z);
  });
}

function halte(z: Zustand, e: Partial<Eingabe>, schritte: number): Ereignis[] {
  const alle: Ereignis[] = [];
  for (let i = 0; i < schritte; i++) {
    alle.push(...rechneSchritt(z, [{ x: 0, y: 0, tasten: 0, ...e }], DACHGARTEN, WERTE));
  }
  return alle;
}

describe('Gleiche Eingaben, gleiches Ergebnis', () => {
  it('liefert über fünf Minuten in jedem Schritt dieselbe Prüfsumme', () => {
    const eingaben = wildeEingaben(4711, 60 * 60 * 5);
    const a = spiele(neuesSpiel(DACHGARTEN, 99), eingaben);
    const b = spiele(neuesSpiel(DACHGARTEN, 99), eingaben);
    expect(a).toEqual(b);
    expect(new Set(a).size).toBeGreaterThan(17_000);
  });

  it('kommt nach Zurückspulen und Neurechnen zum selben Zustand', () => {
    const eingaben = wildeEingaben(7, 3000);
    const gerade = neuesSpiel(DACHGARTEN, 5);
    spiele(gerade, eingaben);
    let z = neuesSpiel(DACHGARTEN, 5);
    for (let i = 0; i < eingaben.length; i += 10) {
      const merke = kopiere(z);
      spiele(z, wildeEingaben(i, 8)); // falsch geraten
      z = merke;
      spiele(z, eingaben.slice(i, i + 10));
    }
    expect(z).toEqual(gerade);
  });

  it('übersteht Speichern und Laden als JSON', () => {
    const eingaben = wildeEingaben(21, 2000);
    const a = neuesSpiel(DACHGARTEN, 3);
    spiele(a, eingaben.slice(0, 1000));
    const b = JSON.parse(JSON.stringify(a)) as Zustand;
    expect(spiele(a, eingaben.slice(1000))).toEqual(spiele(b, eingaben.slice(1000)));
  });

  it('rechnet nur mit ganzen Zahlen', () => {
    const z = neuesSpiel(DACHGARTEN, 1);
    for (const e of wildeEingaben(1234, 20_000)) {
      rechneSchritt(z, [e], DACHGARTEN, WERTE);
      const zahlen = Object.values(z.kaempfer[0]!);
      if (!zahlen.every(Number.isInteger)) throw new Error(JSON.stringify(z));
    }
  });

  it('merkt sich ein festes Ergebnis, das auf jedem Gerät gleich sein muss', () => {
    const z = neuesSpiel(DACHGARTEN, 2026);
    spiele(z, wildeEingaben(2026, 6000));
    expect(pruefsumme(z)).toMatchInlineSnapshot(`282500246`);
  });
});

describe('Bewegung', () => {
  it('rennt schneller als sie geht', () => {
    const gehen = neuesSpiel(DACHGARTEN, 1);
    const rennen = neuesSpiel(DACHGARTEN, 1);
    halte(gehen, { x: 50 }, 40);
    halte(rennen, { x: 100 }, 40);
    expect(gehen.kaempfer[0]!.lage).toBe(Lage.Gehen);
    expect(rennen.kaempfer[0]!.lage).toBe(Lage.Rennen);
    expect(rennen.kaempfer[0]!.x).toBeGreaterThan(gehen.kaempfer[0]!.x + 2000);
  });

  const gipfel = (z: Zustand, e: Partial<Eingabe>, n: number) => {
    let max = 0;
    for (let i = 0; i < n; i++) {
      halte(z, e, 1);
      max = Math.max(max, z.kaempfer[0]!.y);
    }
    return max;
  };

  it('springt klein bei kurzem und hoch bei langem Druck', () => {
    const klein = neuesSpiel(DACHGARTEN, 1);
    halte(klein, { tasten: Taste.Springen }, 1);
    const hoch = neuesSpiel(DACHGARTEN, 1);
    const h1 = gipfel(klein, {}, 60);
    const h2 = gipfel(hoch, { tasten: Taste.Springen }, 60);
    expect(h1).toBeGreaterThan(1000);
    expect(h2).toBeGreaterThan(3100); // reicht auf die kleine Plattform
    expect(h2).toBeGreaterThan(h1 * 2);
  });

  it('springt genau einmal doppelt', () => {
    const z = neuesSpiel(DACHGARTEN, 1);
    const alle: Ereignis[] = [];
    for (let i = 0; i < 4; i++) {
      alle.push(...halte(z, { tasten: Taste.Springen }, 6), ...halte(z, {}, 4));
    }
    expect(alle.filter((e) => e.art === 'sprung')).toHaveLength(1);
    expect(alle.filter((e) => e.art === 'doppelsprung')).toHaveLength(1);
  });

  it('landet auf der Plattform und fällt beim Antippen nach unten hindurch', () => {
    const z = neuesSpiel(DACHGARTEN, 1);
    const k = z.kaempfer[0]!;
    k.x = -4800;
    halte(z, { tasten: Taste.Springen }, 25);
    halte(z, {}, 40);
    expect([k.boden, k.y]).toEqual([1, 3100]);
    expect(halte(z, { y: -100 }, 1).map((e) => e.art)).toContain('durchfall');
    halte(z, {}, 60);
    expect([k.boden, k.y]).toEqual([0, 0]);
  });

  it('fällt nicht durch die Hauptfläche', () => {
    const z = neuesSpiel(DACHGARTEN, 1);
    halte(z, { y: -100 }, 60);
    expect(z.kaempfer[0]!.y).toBe(0);
  });

  it('merkt einen zu frühen Sprung vor, am Touchscreen länger', () => {
    const versuch = (vorher: number, touch: number) => {
      const z = neuesSpiel(DACHGARTEN, 1);
      const k = z.kaempfer[0]!;
      Object.assign(k, { y: 20 * vorher, boden: -1, lage: Lage.Luft, doppelsprungFrei: 0, vy: -20 });
      Object.assign(k, { letzteTasten: touch });
      let gesprungen = false;
      // Fest eingestelltes Falltempo, damit die Landung genau nach `vorher` Schritten kommt.
      for (let i = 0; i < 30; i++) {
        if (k.boden < 0 && k.vy <= 0) k.vy = -20 + FIGUREN.tilda.schwerkraft;
        const e = halte(z, { tasten: touch | (i === 0 ? Taste.Springen : 0) }, 1);
        gesprungen ||= e.some((x) => x.art === 'sprung');
      }
      return gesprungen;
    };
    expect(versuch(3, 0)).toBe(true);
    expect(versuch(6, 0)).toBe(false);
    expect(versuch(6, Taste.Touch)).toBe(true);
  });

  it('holt die Figur zurück, wenn sie in die Tiefe fällt', () => {
    const z = neuesSpiel(DACHGARTEN, 1);
    const alle = halte(z, { x: 100 }, 400).map((e) => e.art);
    expect(alle).toContain('hinaus');
    halte(z, {}, 200);
    expect(z.kaempfer[0]!.boden).toBe(0);
  });
});
