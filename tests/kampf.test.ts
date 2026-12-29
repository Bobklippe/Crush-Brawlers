import { describe, expect, it } from 'vitest';
import { Schlag } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis, type Zustand } from '../src/regeln/spiel';
import { FIGUREN, KAMPF } from '../src/regeln/werte';

const T = FIGUREN.tilda;
const WERTE = [T, T];
const RUHE: Eingabe = { x: 0, y: 0, tasten: 0 };

function schritte(z: Zustand, n: number, a: Partial<Eingabe> = {}, b: Partial<Eingabe> = {}, werte = WERTE): Ereignis[] {
  const alle: Ereignis[] = [];
  for (let i = 0; i < n; i++) alle.push(...rechneSchritt(z, [{ ...RUHE, ...a }, { ...RUHE, ...b }], DACHGARTEN, werte));
  return alle;
}

/** Zwei Kämpfer stehen sich im laufenden Kampf gegenüber. */
function duell(abstand = 900): Zustand {
  const z = neuesSpiel(DACHGARTEN, 1, 2);
  z.phase = Phase.Kampf;
  Object.assign(z.kaempfer[0]!, { x: 0, blick: 1 });
  Object.assign(z.kaempfer[1]!, { x: abstand, blick: -1 });
  return z;
}
const treffer = (e: Ereignis[]) => e.filter((x) => x.art === 'treffer');

describe('Kampf', () => {
  it('trifft mit dem leichten Angriff nach vier Einzelbildern und macht vier Prozent', () => {
    const z = duell();
    expect(treffer(schritte(z, 4, { tasten: Taste.Angriff }))).toHaveLength(0);
    expect(treffer(schritte(z, 2))).toHaveLength(1);
    expect(z.kaempfer[1]!.prozent).toBe(4);
    expect(z.kaempfer[1]!.lage).toBe(Lage.Getroffen);
  });

  it('trifft mit einem Schlag dieselbe Figur nur einmal', () => {
    const z = duell();
    expect(treffer(schritte(z, 40, {}, {}).concat(schritte(z, 1, { tasten: Taste.Angriff }), schritte(z, 40)))).toHaveLength(1);
  });

  it('lädt beim Halten einen Wuchtschlag auf, der länger geladen stärker trifft', () => {
    const lade = (n: number) => {
      const z = duell(1500);
      schritte(z, KAMPF.haltenAb + n, { x: 100, tasten: Taste.Angriff });
      expect(z.kaempfer[0]!.angriff).toBe(Schlag.WuchtSeite);
      Object.assign(z.kaempfer[1]!, { x: z.kaempfer[0]!.x + 1200, y: 0, vx: 0, prozent: 0, starre: 0 });
      schritte(z, 30);
      return z.kaempfer[1]!.prozent;
    };
    expect(lade(3)).toBeGreaterThanOrEqual(13);
    expect(lade(48)).toBeGreaterThan(lade(3) + 3);
  });

  it('wirft mit mehr Prozent weiter', () => {
    const flug = (prozent: number) => {
      const z = duell();
      z.kaempfer[1]!.prozent = prozent;
      return treffer(schritte(z, 1, { x: 100, tasten: Taste.Angriff }).concat(schritte(z, 12))).map((e) => (e.art === 'treffer' ? e.wucht : 0))[0]!;
    };
    expect(flug(100)).toBeGreaterThan(flug(20) + 80);
  });

  it('wirft mit dem Wuchtschlag normal Schwere ab etwa 100 Prozent hinaus', () => {
    const normal = { ...T, gewicht: 100 };
    const hinaus = (angriff: number, prozent: number, x: number) => {
      const z = duell();
      Object.assign(z.kaempfer[0]!, { x, lage: Lage.Angriff, angriff, zeit: 0 });
      Object.assign(z.kaempfer[1]!, { x: x + 900, prozent });
      // Zählt nur, wer noch im Flug hinausgeschleudert wird, und das Opfer lenkt dagegen.
      const o = z.kaempfer[1]!;
      for (let i = 0; i < 200; i++) {
        const fliegt = o.lage === Lage.Getroffen;
        if (schritte(z, 1, {}, { x: fliegt ? -100 : 0 }, [T, normal]).some((e) => e.art === 'hinaus')) return fliegt;
      }
      return false;
    };
    const ab = (angriff: number, x: number) => { for (let p = 0; p < 300; p += 5) if (hinaus(angriff, p, x)) return p; return 999; };
    const werte = { mitte: ab(Schlag.WuchtSeite, 0), rand: ab(Schlag.WuchtSeite, 7500), hoch: ab(Schlag.WuchtHoch, 0) };
    console.log('Rauswurf ab Prozent:', werte);
    expect(werte.mitte).toBeGreaterThanOrEqual(95);
    expect(werte.mitte).toBeLessThanOrEqual(150);
    expect(werte.rand).toBeGreaterThanOrEqual(60);
    expect(werte.rand).toBeLessThanOrEqual(110);
    expect(werte.hoch).toBeGreaterThanOrEqual(90);
    expect(werte.hoch).toBeLessThanOrEqual(140);
  });

  it('zieht beim Rauswurf ein Leben ab, setzt den Schaden zurück und schützt beim Wiederkommen', () => {
    const z = duell();
    Object.assign(z.kaempfer[1]!, { x: 18400, y: 3000, vx: 400, boden: -1, lage: Lage.Getroffen, betaeubt: 60, prozent: 120 });
    schritte(z, 5);
    expect([z.kaempfer[1]!.leben, z.kaempfer[1]!.prozent]).toEqual([2, 0]);
    schritte(z, 60);
    expect(z.kaempfer[1]!.schutz).toBeGreaterThan(50);
  });

  it('endet nach drei verlorenen Leben mit einem Sieger, der jubelt', () => {
    const z = duell();
    z.kaempfer[1]!.leben = 1;
    Object.assign(z.kaempfer[1]!, { x: 18400, y: 3000, vx: 400, boden: -1, lage: Lage.Getroffen, betaeubt: 60 });
    expect(schritte(z, 5).some((e) => e.art === 'vorbei')).toBe(true);
    expect([z.phase, z.sieger]).toEqual([Phase.Vorbei, 0]);
    schritte(z, 60, { x: 100, tasten: Taste.Angriff });
    expect(z.kaempfer[0]!.lage).toBe(Lage.Sieg);
  });

  it('holt den Sieger zurück, wenn er im selben Moment selbst abstürzt', () => {
    const z = duell();
    z.kaempfer[1]!.leben = 1;
    Object.assign(z.kaempfer[1]!, { x: 18400, y: 3000, vx: 400, boden: -1, lage: Lage.Getroffen, betaeubt: 60 });
    Object.assign(z.kaempfer[0]!, { x: 14000, y: -3000, vy: -200, boden: -1, lage: Lage.Luft, doppelsprungFrei: 0 });
    schritte(z, 200);
    expect([z.kaempfer[0]!.lage, z.kaempfer[0]!.leben]).toEqual([Lage.Sieg, 3]);
    expect(z.kaempfer[0]!.boden).toBeGreaterThanOrEqual(0);
  });

  it('behandelt beide Seiten gleich, wenn sie gleichzeitig zuschlagen', () => {
    const z = duell(900);
    expect(treffer(schritte(z, 1, { tasten: Taste.Angriff }, { tasten: Taste.Angriff }).concat(schritte(z, 8)))).toHaveLength(2);
    expect(z.kaempfer[0]!.prozent).toBe(z.kaempfer[1]!.prozent);
  });

  it('beachtet den Vorlauf vor dem Kampf', () => {
    const z = neuesSpiel(DACHGARTEN, 1, 2);
    const x = z.kaempfer[0]!.x;
    schritte(z, KAMPF.bereitDauer - 1, { x: 100 });
    expect(z.kaempfer[0]!.x).toBe(x);
    schritte(z, 20, { x: 100 });
    expect(z.kaempfer[0]!.x).toBeGreaterThan(x);
  });
});

describe('Computer gegen Computer', () => {
  const runde = (startwert: number) => {
    const z = neuesSpiel(DACHGARTEN, startwert, 2);
    z.schritt = startwert * 977;
    let n = 0, t = 0;
    const summen: number[] = [];
    while (z.phase !== Phase.Vorbei && n < 60 * 60 * 12) {
      const e = [denke(z, 0, DACHGARTEN), denke(z, 1, DACHGARTEN)];
      t += treffer(rechneSchritt(z, e, DACHGARTEN, WERTE)).length;
      if (n++ % 600 === 0) summen.push(pruefsumme(z));
    }
    return { z, n, t, summen };
  };

  it('spielt ganze Runden bis zum Ende, wiederholbar und mit ganzen Zahlen', () => {
    const alle = Array.from({ length: 12 }, (_, i) => runde(i + 1));
    console.log('Sekunden:', alle.map((r) => (r.n / 60) | 0).join(' '), '| Treffer:', alle.map((r) => r.t).join(' '), '| Sieger:', alle.map((r) => r.z.sieger).join(' '));
    for (const r of alle) {
      expect(r.z.phase).toBe(Phase.Vorbei);
      for (const k of r.z.kaempfer) expect(Object.values(k).every(Number.isInteger)).toBe(true);
    }
    expect(runde(3).summen).toEqual(alle[2]!.summen);
  });

  it('lässt sich zurückspulen', () => {
    const a = runde(5).z;
    const b = kopiere(a);
    schritte(a, 100, { x: 50 });
    schritte(b, 100, { x: 50 });
    expect(a).toEqual(b);
  });
});
