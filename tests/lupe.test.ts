import { beforeEach, describe, expect, it } from 'vitest';
import { Lupenfinger } from '../src/eingabe/lupe';
import { Heldenlupe, NAH_MAX } from '../src/bild/kamerafahrt';

let was: [string, number][], f: Lupenfinger;
const summe = (n: string) => was.filter(([w]) => w === n).reduce((s, [, v]) => s + v, 0), zahl = (n: string) => was.filter(([w]) => w === n).length;
beforeEach(() => {
  was = [];
  f = new Lupenfinger({ drehe: (w) => { if (w) was.push(['drehe', w]); }, hebe: (w) => was.push(['hebe', w]), zoome: (m) => was.push(['zoome', m]), springe: (w) => was.push(['springe', w]) }, () => ({ b: 800, h: 400 }));
});

describe('Finger auf der großen Figur', () => {
  it('dreht quer und hebt dabei nie, auch wenn der Finger schräg läuft', () => {
    f.runter(1, 600, 200, 0);
    for (let i = 1; i <= 20; i++) f.zieh(1, 600 + i * 8, 200 + i * 5, i * 16);
    expect(summe('drehe')).toBeGreaterThan(0.15);
    expect(zahl('hebe')).toBe(0);
  });
  it('verschiebt senkrecht die Höhe und dreht dabei nie', () => {
    f.runter(1, 600, 100, 0);
    for (let i = 1; i <= 20; i++) f.zieh(1, 600 + i * 3, 100 + i * 8, i * 16);
    expect(summe('hebe')).toBeGreaterThan(0.3);
    expect(zahl('drehe')).toBe(0);
  });
  it('zoomt mit zwei Fingern und tut dabei nichts anderes', () => {
    f.runter(1, 600, 200, 0); f.runter(2, 640, 200, 5);
    for (let i = 1; i <= 10; i++) { f.zieh(1, 600 - i * 4, 200 + i * 6, i * 16); f.zieh(2, 640 + i * 4, 200 + i * 6, i * 16); }
    expect(was.filter(([w]) => w === 'zoome').reduce((s, [, v]) => s * v, 1)).toBeCloseTo(3, 1);
    expect(zahl('drehe') + zahl('hebe')).toBe(0);
  });
  it('ruckt nicht, wenn nach dem Zoomen ein Finger liegen bleibt', () => {
    f.runter(1, 500, 200, 0); f.runter(2, 700, 200, 5); f.zieh(2, 740, 200, 20); f.hoch(1, 30); was = [];
    f.zieh(2, 743, 202, 40);
    expect(was).toEqual([]);
    for (let i = 1; i < 10; i++) f.zieh(2, 743 + i * 6, 202, 40 + i * 16);
    expect(Math.abs(summe('drehe'))).toBeLessThan(0.08);
  });
  it('erkennt zweimal Tippen, aber nicht nach Ziehen oder Zoomen', () => {
    const tipp = (t: number) => { f.runter(1, 600, 100, t); f.hoch(1, t + 60); };
    tipp(0); expect(zahl('springe')).toBe(0); tipp(200); expect(zahl('springe')).toBe(1); expect(summe('springe')).toBeCloseTo(0.5);
    tipp(400); expect(zahl('springe')).toBe(1);
    f.runter(1, 600, 100, 2000); f.runter(2, 640, 100, 2010); f.hoch(1, 2050); f.hoch(2, 2060); tipp(2100);
    expect(zahl('springe')).toBe(1);
  });
});

describe('Lupe auf die Figur', () => {
  it('bleibt in den Grenzen und zeigt immer ein Stück Figur', () => {
    const l = new Heldenlupe();
    for (let i = 0; i < 30; i++) { l.zoome(1.3, 1); l.hebe(1); }
    expect(l.nah).toBe(NAH_MAX); expect(l.mitte).toBeLessThan(1.1);
    for (let i = 0; i < 30; i++) l.hebe(-1);
    expect(l.mitte).toBeGreaterThan(0);
    for (let i = 0; i < 40; i++) l.zoome(0.7, 0);
    expect(l.nah).toBe(1);
  });
  it('hält die Stelle unter den Fingern fest', () => {
    const l = new Heldenlupe(), wo = 0.3, vorher = l.mitte + wo * l.halb;
    l.zoome(1.8, wo);
    expect(l.mitte + wo * l.halb).toBeCloseTo(vorher, 5);
  });
  it('springt hin und wieder zurück', () => {
    const l = new Heldenlupe(), m = l.mitte;
    l.springe(0.4); expect(l.nah).toBeGreaterThan(2);
    l.springe(0); expect(l.nah).toBe(1); expect(l.mitte).toBe(m);
  });
});
