import { describe, expect, it } from 'vitest';
import { deckt } from '../src/eingabe/daumen';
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
