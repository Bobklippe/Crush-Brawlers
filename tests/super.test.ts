import { describe, expect, it } from 'vitest';
import { Schlag } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { blocke, kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN, SUPER } from '../src/regeln/werte';

type Name = keyof typeof FIGUREN;
const nichts: Eingabe = { x: 0, y: 0, tasten: 0 }, S = Taste.Schild, K = Taste.Spezial;
const taste = (tasten: number): Eingabe => ({ x: 0, y: 0, tasten });
/** `a` steht mit voller Leiste vor `b`. */
function stelle(a: Name, b: Name, abstand: number, voll: number = SUPER.voll) {
  const W = [FIGUREN[a], FIGUREN[b]], z = neuesSpiel(DACHGARTEN, 7, 2), ereignisse: Ereignis[] = [];
  z.phase = Phase.Kampf;
  Object.assign(z.kaempfer[0]!, { x: -4000, blick: 1, super: voll });
  Object.assign(z.kaempfer[1]!, { x: -4000 + abstand, blick: -1 });
  const spiele = (n: number, e0 = nichts, e1 = nichts) => { for (let i = 0; i < n; i++) ereignisse.push(...rechneSchritt(z, [e0, e1], DACHGARTEN, W)); };
  return { z, W, spiele, ereignisse, k: z.kaempfer[0]!, o: z.kaempfer[1]!, los: () => ereignisse.some((e) => e.art === 'schlag' && e.angriff === Schlag.Super) };
}

describe('Superangriff', () => {
  it('lädt durch Austeilen und halb so schnell durch Einstecken', () => {
    const s = stelle('tilda', 'tilda', 1000, 0);
    s.spiele(1, taste(Taste.Angriff)); s.spiele(12);
    expect(s.o.prozent).toBe(4);
    expect([s.k.super, s.o.super]).toEqual([4 * SUPER.teiltAus, 4 * SUPER.stecktEin]);
  });
  it('kommt mit Schild und Spezial, egal was zuerst gedrückt wird, am Boden und in der Luft', () => {
    for (const luft of [false, true]) for (const folge of [[S | K], [S, S | K], [K, S | K], [S, S, S, S | K]]) {
      const s = stelle('tilda', 'onno', 3000);
      if (luft) Object.assign(s.k, { y: 2500, boden: -1, lage: Lage.Luft });
      for (const t of folge) s.spiele(1, taste(t));
      s.spiele(8);
      expect(s.los(), `${luft} ${folge}`).toBe(true);
      expect(s.k.super).toBeLessThan(SUPER.voll);
    }
  });
  it('geht nicht ohne volle Leiste', () => {
    const s = stelle('tilda', 'onno', 3000, SUPER.voll - 1);
    s.spiele(1, taste(S)); s.spiele(20, taste(S | K));
    expect(s.los()).toBe(false);
    expect(s.k.lage).toBe(Lage.Schild);
  });
  it('macht viel Schaden, bei beiden Figuren ähnlich viel', () => {
    for (const [a, b] of [['tilda', 'onno'], ['tilda', 'tilda'], ['onno', 'tilda'], ['onno', 'onno']] as [Name, Name][]) {
      const s = stelle(a, b, 3500);
      s.spiele(1, taste(S | K)); s.spiele(170);
      console.log(a, 'gegen', b, s.o.prozent, '%');
      expect(s.o.prozent).toBeGreaterThanOrEqual(20);
      expect(s.o.prozent).toBeLessThanOrEqual(45);
      expect(s.k.super).toBe(0);
    }
  });
  it('lässt sich blocken und von oben umgehen', () => {
    const b = stelle('onno', 'tilda', 3500);
    b.spiele(1, taste(S | K)); b.spiele(20); b.spiele(80, nichts, taste(S));
    expect(b.o.prozent).toBe(0);
    const h = stelle('onno', 'tilda', 9000);
    Object.assign(h.o, { x: 4000, y: 3100, boden: 2 });
    h.spiele(1, taste(S | K)); h.spiele(110);
    expect(h.o.prozent).toBe(0);
  });
  it('bleibt nach einem Rauswurf geladen und steht in Kopie und Prüfsumme', () => {
    const s = stelle('tilda', 'onno', 3000);
    s.k.x = 19000;
    s.spiele(1);
    expect(s.k.leben).toBe(2);
    expect(s.k.super).toBe(SUPER.voll);
    const a = kopiere(s.z);
    a.kaempfer[0]!.super--;
    expect(pruefsumme(a)).not.toBe(pruefsumme(s.z));
  });
  it('ein perfekter Block lädt die Leiste, ein gewöhnlicher nicht', () => {
    for (const perfekt of [true, false]) {
      const o = neuesSpiel(DACHGARTEN, 1, 2, {}).kaempfer[1]!, k = neuesSpiel(DACHGARTEN, 1, 2, {}).kaempfer[0]!;
      Object.assign(o, { lage: perfekt ? Lage.Senken : Lage.Schild, zeit: 0, super: 0, schild: 5000 });
      blocke(o, k, { von: 0, auf: 1, a: { schaden: 4, stoss: [1, 0], basis: 1, wachs: 1 }, schaden: 4, richtung: 1, angriff: 0, x: 0, y: 0 } as never, []);
      expect(o.super).toBe(perfekt ? SUPER.perfekt : 0);
    }
  });
});
