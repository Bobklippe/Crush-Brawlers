import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { WURFBILDER } from '../src/bild/wuerfe';
import { FIGUREN } from '../src/regeln/werte';

describe('eigene Würfe', () => {
  const blender = readFileSync('blender/wuerfe.py', 'utf8');
  for (const [name, w] of Object.entries(FIGUREN)) it(`${name}: vier eigene Bahnen, und Blender läuft auf derselben Uhr`, () => {
    const b = WURFBILDER[name];
    expect(b).toHaveLength(4);
    for (const { bahn } of b!) bahn.forEach(([t], i) => { expect(t).toBeGreaterThan(i ? bahn[i - 1]![0] : 0); expect(t).toBeLessThanOrEqual(1); });
    const zeile = new RegExp(`^ {4}${name}=\\((.*)\\)\\)?,?\\r?$`, 'm').exec(blender)![1]!, zeiten = [...zeile.matchAll(/\((\d+), (\d+)\)?/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(zeiten).toEqual(w.wuerfe.map((x) => [x.anlauf, x.anlauf + x.ende]));
  });
});
