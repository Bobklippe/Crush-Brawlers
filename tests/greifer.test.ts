import { describe, expect, it } from 'vitest';
import { BURGRUINE } from '../src/regeln/arena';
import { istNacht } from '../src/regeln/burg';
import { denke } from '../src/regeln/computer';
import { GREIFER, traegtVon } from '../src/regeln/greifer';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { KEINE_EINGABE as still, kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis, type Zustand } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.onno, FIGUREN.adnaya, FIGUREN.kai, FIGUREN.sojina, FIGUREN.tilda];
const neu = (start = 5, anzahl = 2, haerte = 2) => { const z = neuesSpiel(BURGRUINE, start, anzahl, { wind: true, haerte }); while (z.phase !== Phase.Kampf) rechneSchritt(z, [], BURGRUINE, W); return z; };
type Laut = Extract<Ereignis, { art: 'drache' }>;
const lauf = (z: Zustand, n: number, e: (i: number) => Eingabe[] = () => []) => { const a: Ereignis[] = []; for (let i = 0; i < n; i++) a.push(...rechneSchritt(z, e(i), BURGRUINE, W)); return a; };
const laute = (a: Ereignis[]) => a.filter((q): q is Laut => q.art === 'drache');
/** Bis er jemanden in den Krallen hat. */
const gepackt = (haerte = 2) => { const z = neu(5, 2, haerte); for (let i = 0; i < 900 && z.beute < 0; i++) lauf(z, 1); expect(z.beute).toBeGreaterThanOrEqual(0); return z; };

describe('Feuerdrache am Tag', () => {
  it('kündigt sich gut zwei Sekunden an, packt zu und lässt über festem Boden wieder fallen', () => {
    const z = neu(), a = laute(lauf(z, 900)), wann = a.map((q) => q.was);
    expect(wann.slice(0, 4)).toEqual(['naht', 'stoesst', 'packt', 'laesstFallen']);
    expect(Math.abs(a[3]!.x)).toBeGreaterThan(2500); expect(Math.abs(a[3]!.x)).toBeLessThan(7000); expect(a[3]!.y).toBeGreaterThan(3500);
    lauf(z, 200); const k = z.kaempfer[a[2]!.wer]!; expect(k.leben).toBe(3); expect(k.prozent).toBeLessThan(10); expect(k.boden).toBeGreaterThanOrEqual(0);
  });
  it('wer nach dem Stehenbleiben wegläuft, entkommt', () => {
    const z = neu(); while (z.drache <= GREIFER.warnung - GREIFER.steht) lauf(z, 1);
    const wen = z.dracheWen, s = z.kaempfer[wen]!.x > 4600 || (z.kaempfer[wen]!.x < 0 && z.kaempfer[wen]!.x > -4600) ? -100 : 100;
    const a = laute(lauf(z, 60, () => { const e = [still, still]; e[wen] = { x: s, y: 0, tasten: 0 }; return e; }));
    expect(a.map((q) => q.was)).toEqual(['stoesst', 'daneben']);
  });
  it('schnelles Schlagen befreit, Halten auch, nur langsamer', () => {
    const dauer = (art: (i: number) => number) => { const z = gepackt(), wen = z.beute; let n = 0; while (z.beute >= 0 && n < 400) { lauf(z, 1, () => { const e = [still, still]; e[wen] = { x: 0, y: 0, tasten: art(n) }; return e; }); n++; } return n; };
    const voll = traegtVon(neu()), schnell = dauer((i) => (i % 6 < 3 ? Taste.Angriff : 0)), gemuetlich = dauer((i) => (i % 14 < 5 ? Taste.Angriff : 0)), nichts = dauer(() => 0);
    expect(schnell).toBeLessThan(voll * 0.6); expect(gemuetlich).toBeGreaterThan(schnell); expect(nichts).toBeGreaterThan(voll - 5);
  });
  it('der Gepackte lässt sich verprügeln, bleibt aber hängen und fliegt nicht hinaus', () => {
    const z = gepackt(), o = z.kaempfer[z.beute]!, ich = 1 - z.beute, k = z.kaempfer[ich]!, wen = z.beute; o.prozent = 400; o.amEnde = 1;
    let traf = 0;
    for (let i = 0; i < 60; i++) { Object.assign(k, { x: o.x - 700, y: o.y, vy: 0, vx: 0, blick: 1 }); const e = [still, still]; e[ich] = { x: 0, y: 0, tasten: i % 20 < 3 ? Taste.Angriff : 0 }; for (const q of rechneSchritt(z, e, BURGRUINE, W)) if (q.art === 'panzer' && q.wer === wen) traf++; }
    expect(traf).toBeGreaterThan(0); expect(z.beute).toBe(wen); expect(o.prozent).toBeGreaterThan(400); expect(o.leben).toBe(3); expect(o.lage).toBe(Lage.Gehalten);
  });
  it('trifft reihum verschiedene, kommt nie nachts und auf höheren Stufen öfter', () => {
    const zaehle = (haerte: number, anzahl: number) => {
      const z = neu(11, anzahl, haerte), wen: number[] = [];
      for (let i = 0; i < 48 * 300; i++) { z.kaempfer.forEach((k) => { k.leben = 3; k.prozent = 0; k.amEnde = 0; }); for (const q of laute(rechneSchritt(z, [], BURGRUINE, W))) if (q.was === 'naht') wen.push(q.wer); if (istNacht(z)) { expect(z.drache).toBe(0); expect(z.beute).toBe(-1); } }
      return wen;
    };
    const oft = [0, 1, 2, 3].map((h) => zaehle(h, 2).length); if (process.env.ZEIG) console.log('Angriffe in 5 Minuten', oft, 'zu sechst', zaehle(2, 6));
    expect(oft[0]).toBeGreaterThanOrEqual(3); expect(oft[1]).toBeGreaterThanOrEqual(oft[0]!); expect(oft[3]).toBeGreaterThan(oft[1]!);
    const viele = zaehle(2, 6); expect(new Set(viele).size).toBeGreaterThanOrEqual(4); viele.forEach((w, i) => i && expect(w).not.toBe(viele[i - 1]));
  }, 60000);
  it('Computer wehren sich, und zwei Geräte rechnen dasselbe', () => {
    const z = gepackt(), wen = z.beute, g = neuesGedaechtnis('mittel'); let n = 0;
    while (z.beute >= 0) { const e = [still, still]; e[wen] = denke(z, wen, BURGRUINE, 3, g, W[wen]); lauf(z, 1, () => e); n++; }
    expect(n).toBeLessThan(traegtVon(z) - 20);
    const q = gepackt(), w = kopiere(q); lauf(q, 300); lauf(w, 300); expect(pruefsumme(q)).toBe(pruefsumme(w)); w.befreit++; expect(pruefsumme(q)).not.toBe(pruefsumme(w));
  });
});
