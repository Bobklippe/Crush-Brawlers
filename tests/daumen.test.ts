import { describe, expect, it } from 'vitest';
import { RICHTUNGEN, deckt, richtung, stickOrt, stickWerte } from '../src/eingabe/daumen';
import { DACHGARTEN } from '../src/regeln/arena';
import { Phase, Taste, neuesSpiel, rechneSchritt, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

const R = 34, W = 62;      // halbe Taste und Abstand von der Mitte der Raute
const T = [{ x: 0, y: W, bit: Taste.Springen }, { x: W, y: 0, bit: Taste.Angriff }, { x: -W, y: 0, bit: Taste.Spezial }, { x: 0, y: -W, bit: Taste.Schild }];
const VOR = Taste.Schild | Taste.Spezial;

describe('Ein Daumen auf mehreren Tasten', () => {
  it('drückt mitten auf einer Taste nur diese', () => {
    for (const t of T) for (const [dx, dy] of [[0, 0], [9, 0], [-9, 0], [0, 9], [0, -9]] as const) expect(deckt(t.x + dx, t.y + dy, T, R, 60, VOR)).toBe(t.bit);
  });
  it('drückt zwischen zwei Nachbarn beide', () => {
    for (const a of T) for (const b of T) if (a !== b && a.x + b.x && a.y + b.y) expect(deckt((a.x + b.x) / 2, (a.y + b.y) / 2, T, R, 0, VOR)).toBe(a.bit | b.bit);
  });
  it('drückt in der Mitte und weit daneben kein Paar', () => {
    expect([0, 1, 2, 4, 8]).toContain(deckt(0, 0, T, R)); expect(deckt(200, 200, T, R)).toBe(0);
  });
  it('trifft Schild und Spezial schwerer aus Versehen', () => {
    const x = -W / 2 - 5, y = -W / 2 + 5;
    expect(deckt(x, y, T, R)).toBe(VOR); expect(deckt(x, y, T, R, 0, VOR)).toBe(Taste.Spezial);
  });
  for (const [name, bit] of [['Angriff', Taste.Angriff], ['Spezial', Taste.Spezial]] as const) for (const figur of Object.keys(FIGUREN) as (keyof typeof FIGUREN)[]) it(`${figur}: Springen und ${name} zugleich führt beides aus`, () => {
    const z = neuesSpiel(DACHGARTEN, 1, 2), W = [FIGUREN[figur], FIGUREN.tilda];
    z.phase = Phase.Kampf;
    const e: Ereignis[] = [];
    for (let i = 0; i < 40; i++) e.push(...rechneSchritt(z, [{ x: 0, y: 0, tasten: i < 4 ? Taste.Springen | bit : 0 }, { x: 0, y: 0, tasten: 0 }], DACHGARTEN, W));
    const arten = e.filter((q) => q.wer === 0).map((q) => q.art);
    expect(arten).toContain('sprung'); expect(arten.indexOf('schlag')).toBeGreaterThan(arten.indexOf('sprung'));
  });
});

describe('Digipad', () => {
  const bei = (grad: number, vorher = -1, weit = 40) => richtung(Math.cos((grad * Math.PI) / 180) * weit, -Math.sin((grad * Math.PI) / 180) * weit, vorher);
  it('kennt acht Richtungen, je 45 Grad breit', () => {
    for (let i = 0; i < 8; i++) for (const d of [-22, 0, 22]) expect(bei(i * 45 + d)).toBe(i);
  });
  it('gibt schräg vollen Ausschlag in beide Achsen', () => {
    expect(RICHTUNGEN[bei(45)]).toEqual([100, 100]); expect(RICHTUNGEN[bei(135)]).toEqual([-100, 100]);
    expect(RICHTUNGEN[bei(225)]).toEqual([-100, -100]); expect(RICHTUNGEN[bei(315)]).toEqual([100, -100]);
  });
  it('flattert an der Grenze nicht und wechselt danach sicher', () => {
    for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { expect(bei(i * 45 + s * 25, i)).toBe(i); expect(bei(i * 45 + s * 30, i)).toBe((i + s + 8) % 8); }
  });
  it('steht in der Mitte still und gilt auch weit neben dem Kreuz', () => {
    expect(bei(0, -1, 5)).toBe(-1); expect(bei(0, 0, 5)).toBe(-1); expect(bei(90, -1, 400)).toBe(2);
  });
});

describe('Platz von Stick und Digipad', () => {
  it('kommt nach dem Ziehen genau dort wieder heraus', () => {
    for (const [b, h, rand] of [[851, 393, 0], [667, 375, 0], [932, 430, 59], [1180, 820, 0]] as const) for (const [x, y] of [[150, 120], [230, 200], [180, 280]] as const) {
      const w = stickWerte(x, y, b, h, rand), o = stickOrt(w.stickWeit, w.stickHoch, b, h, rand);
      expect(o.seite).toBeCloseTo(Math.max(84 + rand, x)); expect(o.unten).toBeCloseTo(y);
    }
  });
  it('bleibt immer ganz im Bild und auf seiner Hälfte, auch auf einem anderen Gerät', () => {
    for (const [b, h] of [[568, 320], [851, 393], [2000, 900]] as const) for (const weit of [0, 1, 5]) for (const hoch of [0, 1, 5]) {
      const o = stickOrt(weit, hoch, b, h);
      expect(o.seite).toBeGreaterThanOrEqual(70); expect(o.seite).toBeLessThanOrEqual(b / 2 - 70); expect(o.unten).toBeGreaterThanOrEqual(70); expect(o.unten).toBeLessThanOrEqual(h - 70);
    }
  });
});
