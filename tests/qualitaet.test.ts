import { describe, expect, it } from 'vitest';
import { Waechter } from '../src/bild/qualitaet';

/** Spielt ein Gerät nach, dessen Bildzeit von der Auflösung und vom Bildschirm abhängt. */
function geraet(volleZeit: number, bildschirm: number, sekunden: number) {
  let stufe = 2;
  const w = new Waechter(() => stufe > 0 && (stufe--, true), () => {});
  for (let t = 0; t < sekunden;) {
    const dt = Math.max(bildschirm, volleZeit * (0.25 + 0.75 * w.faktor ** 2) * [0.4, 0.7, 1][stufe]!);
    w.bild(dt);
    t += dt;
  }
  return { faktor: w.faktor, stufe };
}

describe('Automatische Bildqualität', () => {
  it('lässt ein flüssiges Gerät in Ruhe', () => {
    expect(geraet(0.01, 1 / 60, 60)).toEqual({ faktor: 1, stufe: 2 });
  });
  it('senkt auf einem schwachen Gerät zuerst die Auflösung', () => {
    const e = geraet(0.024, 1 / 60, 20);
    expect(e.stufe).toBe(2);
    expect(e.faktor).toBeLessThan(0.9);
  });
  it('senkt auf einem sehr schwachen Gerät auch die Stufe', () => {
    expect(geraet(0.05, 1 / 60, 40).stufe).toBeLessThan(2);
  });
  it('bleibt schön, wenn nur der Bildschirm mit 30 Hertz bremst', () => {
    expect(geraet(0.01, 1 / 30, 60)).toEqual({ faktor: 1, stufe: 2 });
  });
});
