import { describe, expect, it } from 'vitest';
import { GUETE, STUFEN, Waechter } from '../src/bild/qualitaet';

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
  it('wird wieder scharf, sobald das Gerät es schafft, und springt dabei nicht ständig', () => {
    let last = 0.026, wechsel = 0;
    const w = new Waechter(() => false, () => { wechsel++; });
    const spiele = (sekunden: number) => { for (let t = 0; t < sekunden;) { const dt = Math.max(1 / 60, last * (0.25 + 0.75 * w.faktor ** 2)); w.bild(dt); t += dt; } };
    spiele(20);
    expect(w.faktor).toBeLessThan(0.85);
    wechsel = 0;
    spiele(600);   // zehn Minuten an der Grenze: höchstens ein paar vorsichtige Versuche
    expect(wechsel).toBeLessThan(20);
    expect(w.reif).toBe(false);
    last = 0.01;
    spiele(300);
    expect(w.faktor).toBe(1);
    expect(w.reif).toBe(true);
  });
  it('steigt nicht auf, wenn der Bildschirm nur 30 Hertz zeigt', () => {
    const w = new Waechter(() => false, () => {});
    for (let i = 0; i < 6000; i++) w.bild(1 / 30);
    expect(w.reif).toBe(false);
  });
  it('kostet mit jeder Stufe mehr', () => {
    for (const k of ['aufloesung', 'schatten', 'glanzStufen', 'teilchen', 'regen'] as const) {
      const werte = STUFEN.map((q) => GUETE[q][k]);
      expect(werte).toEqual([...new Set(werte)].sort((a, b) => a - b));
    }
  });
  it('bleibt schön, wenn nur der Bildschirm mit 30 Hertz bremst', () => {
    expect(geraet(0.01, 1 / 30, 60)).toEqual({ faktor: 1, stufe: 2 });
  });
});
