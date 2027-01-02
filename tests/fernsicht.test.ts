import { describe, expect, it } from 'vitest';
import { kommtHerein } from '../src/fernsicht';

const sicht = { links: -10000, rechts: 10000, unten: -2000, oben: 8000 };
describe('Warnung vor Geschossen von draußen', () => {
  it('warnt auf der richtigen Seite und Höhe', () => {
    expect(kommtHerein({ x: 12000, y: 3000, vx: -100, vy: 0 }, sicht)).toEqual({ rechts: true, hoch: 0.5 });
    expect(kommtHerein({ x: -12000, y: 3000, vx: 100, vy: 0 }, sicht)?.rechts).toBe(false);
  });
  it('schweigt, wenn es schon da ist, wegfliegt, zu weit weg ist oder vorbeifliegt', () => {
    expect(kommtHerein({ x: 9000, y: 3000, vx: -100, vy: 0 }, sicht)).toBeNull();
    expect(kommtHerein({ x: 12000, y: 3000, vx: 100, vy: 0 }, sicht)).toBeNull();
    expect(kommtHerein({ x: 20000, y: 3000, vx: -100, vy: 0 }, sicht)).toBeNull();
    expect(kommtHerein({ x: 12000, y: 3000, vx: -100, vy: -400 }, sicht)).toBeNull();
  });
});
