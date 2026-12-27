import { describe, expect, it } from 'vitest';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis } from '../src/regeln/lernen';
import { boe, KEINE_EINGABE, kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, type Zustand } from '../src/regeln/spiel';
import { FIGUREN, WIND } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.onno];
const still = [KEINE_EINGABE, KEINE_EINGABE];
/** Kampf, in dem gleich eine Böe nach rechts losgeht. */
function kurzDavor(wind = true): Zustand {
  const z = neuesSpiel(DACHGARTEN, 5, 2, { wind });
  Object.assign(z, { phase: Phase.Kampf, windLage: wind ? 1 : 0, windRest: 1, windRichtung: 1 });
  return z;
}
const laufe = (z: Zustand, n: number) => { for (let i = 0; i < n; i++) rechneSchritt(z, still, DACHGARTEN, W); };

describe('Sturmböen', () => {
  it('kündigen sich drei Sekunden an, wehen zehn und kommen etwa alle 45 Sekunden', () => {
    const z = neuesSpiel(DACHGARTEN, 9, 2, { wind: true }), zeiten: number[][] = [];
    for (let i = 0; i < 9000; i++) for (const e of rechneSchritt(z, still, DACHGARTEN, W)) if (e.art === 'wind') zeiten.push([e.was, i, e.richtung]);
    const los = zeiten.filter((t) => t[0] === 2).map((t) => t[1]!);
    expect(los.length).toBeGreaterThanOrEqual(4);
    zeiten.forEach((t, i) => {
      if (t[0] === 2) { expect(t[1]! - zeiten[i - 1]![1]!).toBe(WIND.warnung); expect(t[2]).toBe(zeiten[i - 1]![2]); }
      if (t[0] === 0) expect(t[1]! - zeiten[i - 1]![1]!).toBe(WIND.dauer);
    });
    los.slice(1).forEach((t, i) => { const s = (t - los[i]!) / 48; expect(s).toBeGreaterThan(38); expect(s).toBeLessThan(55); });
  });

  it('schieben ohne Schaden, Leichte weiter als Schwere, aber niemanden von der Kante', () => {
    const z = kurzDavor(), vorher = z.kaempfer.map((k) => k.x);
    laufe(z, WIND.dauer + 2);
    const weg = z.kaempfer.map((k, i) => k.x - vorher[i]!);
    expect(weg[0]).toBeGreaterThan(2000);
    expect(weg[0]).toBeGreaterThan(weg[1]!);
    expect(z.kaempfer.map((k) => k.prozent)).toEqual([0, 0]);
    const r = kurzDavor();
    r.kaempfer[1]!.x = 8800;
    laufe(r, WIND.dauer + 2);
    expect(r.kaempfer[1]!.x).toBe(9000);
    expect(r.kaempfer[1]!.boden).toBe(0);
  });

  it('tragen einen Sprung viel weiter als sonst', () => {
    const weite = (wind: boolean) => {
      const z = kurzDavor(wind);
      laufe(z, WIND.rampe);
      const x = -1500;
      Object.assign(z.kaempfer[0]!, { x, y: 3000, vy: 100, boden: -1, lage: Lage.Luft });
      laufe(z, 40);
      return z.kaempfer[0]!.x - x;
    };
    expect(weite(true) - weite(false)).toBeGreaterThan(1500);
  });

  it('bleiben aus, wenn sie abgeschaltet sind, auch mitten in einer Böe', () => {
    const z = kurzDavor();
    laufe(z, 40);
    expect(boe(z)).not.toBe(0);
    z.windAn = 0;
    laufe(z, 1);
    expect(boe(z)).toBe(0);
    const aus = neuesSpiel(DACHGARTEN, 5, 2);
    for (let i = 0; i < 6000; i++) expect(rechneSchritt(aus, still, DACHGARTEN, W).some((e) => e.art === 'wind')).toBe(false);
  });

  it('stehen in der Prüfsumme und in der Kopie', () => {
    const z = kurzDavor(), k = kopiere(z);
    expect(pruefsumme(k)).toBe(pruefsumme(z));
    for (const n of ['windAn', 'windLage', 'windRest', 'windRichtung'] as const) {
      const a = kopiere(z);
      a[n] += 5;
      expect(pruefsumme(a)).not.toBe(pruefsumme(z));
    }
  });

  it('bringen den Computer nicht dazu, sich selbst hinauszuwerfen', () => {
    const selbst = (wind: boolean) => {
      let n = 0;
      for (let r = 0; r < 24; r++) {
        const z = neuesSpiel(DACHGARTEN, 400 + r * 37, 2, { wind }), g = [neuesGedaechtnis('mittel'), neuesGedaechtnis('mittel')], seit = [999, 999];
        for (let i = 0; i < 12000 && z.phase !== Phase.Vorbei; i++) {
          const e = rechneSchritt(z, g.map((q, k) => denke(z, k, DACHGARTEN, r * 71, q, W[k])), DACHGARTEN, W);
          g.forEach((q, k) => beobachte(q, z, e, k));
          seit[0]!++; seit[1]!++;
          for (const x of e) { if (x.art === 'treffer') seit[x.wer] = 0; if (x.art === 'hinaus' && seit[x.wer]! > 200) n++; }
        }
      }
      return n;
    };
    const mit = selbst(true), ohne = selbst(false);
    console.log('ohne Zutun hinaus: mit Wind', mit, 'ohne', ohne);
    expect(mit).toBeLessThanOrEqual(ohne + 6);
  }, 60000);
});
