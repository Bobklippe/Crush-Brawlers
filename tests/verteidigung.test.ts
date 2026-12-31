import { describe, expect, it } from 'vitest';
import { Schlag } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis } from '../src/regeln/lernen';
import { greifer, mauerer, roller, seitschlag, sprungtritt, traege, uppercut } from './maschen';
import { Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis, type Kaempfer, type Zustand } from '../src/regeln/spiel';
import { AUSWEICHEN, FIGUREN, GRIFF, SCHILD } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.tilda];
const ruhe: Eingabe = { x: 0, y: 0, tasten: 0 };
const schild: Eingabe = { x: 0, y: 0, tasten: Taste.Schild };
const e = (x: number, y: number, tasten = 0): Eingabe => ({ x, y, tasten });

function kampf(abstand = 1000): { z: Zustand; a: Kaempfer; b: Kaempfer; lauf: (n: number, ea?: Eingabe, eb?: Eingabe) => Ereignis[] } {
  const z = neuesSpiel(DACHGARTEN, 1, 2), [a, b] = z.kaempfer as [Kaempfer, Kaempfer];
  z.phase = Phase.Kampf;
  a.x = -abstand / 2;
  b.x = abstand / 2;
  return { z, a, b, lauf: (n, ea = ruhe, eb = ruhe) => Array.from({ length: n }, () => rechneSchritt(z, [ea, eb], DACHGARTEN, W)).flat() };
}
const hat = (l: Ereignis[], art: Ereignis['art']) => l.some((q) => q.art === art);
function packe(k: ReturnType<typeof kampf>, eb = ruhe): void {
  k.lauf(1, e(0, 0, Taste.Schild | Taste.Angriff), eb);
  k.lauf(8, ruhe, eb);
}

describe('Schild', () => {
  it('fängt einen Schlag ab und verliert dabei Kraft', () => {
    const k = kampf();
    k.lauf(5, ruhe, schild);
    k.lauf(1, e(0, 0, Taste.Angriff), schild);
    const l = k.lauf(20, ruhe, schild);
    expect(hat(l, 'block')).toBe(true);
    expect(hat(l, 'treffer')).toBe(false);
    expect(k.b.prozent).toBe(0);
    expect(k.b.schild).toBeLessThan(SCHILD.voll - 4 * SCHILD.jeSchaden);
  });
  it('rettet auch bei vollem Balken', () => {
    const k = kampf();
    k.b.prozent = 130;
    k.b.amEnde = 1;
    k.lauf(5, ruhe, schild);
    k.lauf(1, e(0, 0, Taste.Angriff), schild);
    k.lauf(60, ruhe, schild);
    expect(k.b.leben).toBe(3);
  });
  it('bricht von allein nach gut fünf Sekunden, danach ist man benommen und kommt wieder frei', () => {
    const k = kampf(4000);
    let n = 0;
    while (k.b.lage !== Lage.Benommen && n < 1000) { k.lauf(1, ruhe, schild); n++; }
    expect(n).toBeGreaterThan(300);
    expect(n).toBeLessThan(360);
    expect(k.b.schild).toBe(SCHILD.nachBruch);
    k.lauf(SCHILD.benommen + 2);
    expect(k.b.lage).toBe(Lage.Stehen);
  });
  it('blockt perfekt, wenn man genau im richtigen Moment loslässt', () => {
    const k = kampf();
    k.lauf(6, ruhe, schild);
    k.lauf(4, e(0, 0, Taste.Angriff), schild);
    const voll = k.b.schild;
    const l = k.lauf(6);
    expect(l.some((q) => q.art === 'block' && q.perfekt)).toBe(true);
    expect(k.b.schild).toBeGreaterThanOrEqual(voll - SCHILD.schwund);
    expect(k.a.starre).toBeGreaterThan(k.b.starre + 5);
  });
  it('erholt sich langsamer, als er schrumpft', () => expect(SCHILD.erholung).toBeLessThan(SCHILD.schwund));
});

describe('Ausweichen', () => {
  it('rollt am Gegner vorbei und schaut danach zu ihm', () => {
    const k = kampf();
    k.lauf(3, schild);
    k.lauf(1, e(100, 0, Taste.Schild));
    expect(k.a.lage).toBe(Lage.Rolle);
    k.lauf(AUSWEICHEN.rolle.dauer + 1);
    expect(k.a.x).toBeGreaterThan(k.b.x);
    expect(k.a.blick).toBe(-1);
  });
  it('schützt auf der Stelle vor einem Schlag', () => {
    const k = kampf();
    k.lauf(3, ruhe, schild);
    k.lauf(1, e(0, 0, Taste.Angriff), e(0, -100, Taste.Schild));
    const l = k.lauf(14);
    expect(hat(l, 'ausweichen') || k.b.lage === Lage.Ausweichen).toBe(true);
    expect(k.b.prozent).toBe(0);
  });
  it('macht bei ständiger Wiederholung müde', () => {
    const k = kampf(6000);
    const dauer = () => {
      k.lauf(4, schild);
      k.lauf(1, e(0, -100, Taste.Schild));
      let n = 0;
      while (k.a.lage === Lage.Ausweichen) { k.lauf(1); n++; }
      return n;
    };
    const erstes = dauer();
    dauer(); dauer();
    expect(dauer()).toBeGreaterThan(erstes + 6);
    k.lauf(100);
    expect(dauer()).toBe(erstes);
  });
  it('geht in der Luft nur einmal bis zur Landung', () => {
    const k = kampf(6000);
    Object.assign(k.a, { y: 4000, boden: -1, lage: Lage.Luft });
    k.lauf(1, e(100, 0, Taste.Schild));
    expect(k.a.lage).toBe(Lage.LuftAusweichen);
    k.a.lage = Lage.Luft;
    k.lauf(2);
    k.lauf(1, schild);
    expect(k.a.lage).toBe(Lage.Luft);
  });
  it('rollt nie in den Abgrund', () => {
    const k = kampf();
    k.a.x = -8800;
    k.lauf(3, schild);
    k.lauf(40, e(-100, 0, Taste.Schild));
    expect(k.a.boden).toBe(0);
  });
});

describe('Griff', () => {
  it('schlägt den Schild und wirft in alle vier Richtungen', () => {
    for (const [x, y, nr] of [[100, 0, Schlag.WurfVorn], [-100, 0, Schlag.WurfZurueck], [0, 100, Schlag.WurfHoch], [0, -100, Schlag.WurfTief]] as const) {
      const k = kampf();
      k.lauf(5, ruhe, schild);
      packe(k, schild);
      expect(k.b.lage).toBe(Lage.Gehalten);
      const l = k.lauf(45, e(x, y));
      const t = l.find((q) => q.art === 'treffer');
      expect(t && t.art === 'treffer' && t.angriff).toBe(nr);
      expect(k.b.prozent).toBeGreaterThan(5);
      if (x < 0) expect(k.b.x).toBeLessThan(k.a.x);
      expect(k.a.partner).toBe(-1);
      expect(k.b.partner).toBe(-1);
    }
  });
  it('verliert gegen einen gleichzeitigen Schlag', () => {
    const k = kampf();
    k.lauf(1, e(0, 0, Taste.Schild | Taste.Angriff), e(0, 0, Taste.Angriff));
    const l = k.lauf(12);
    expect(hat(l, 'gepackt')).toBe(false);
    expect(k.a.prozent).toBeGreaterThan(0);
  });
  it('prallt ab, wenn beide zugleich greifen', () => {
    const k = kampf(), g = e(0, 0, Taste.Schild | Taste.Angriff);
    k.lauf(1, g, g);
    k.lauf(12);
    expect(k.a.partner).toBe(-1);
    expect(k.a.lage === Lage.Landen || k.a.lage === Lage.Stehen).toBe(true);
  });
  it('lässt sich durch Strampeln schneller lösen und danach nicht sofort wiederholen', () => {
    const dauer = (strampelt: boolean) => {
      const k = kampf();
      packe(k);
      let n = 0;
      while (k.b.lage === Lage.Gehalten && n < 300) { k.lauf(1, ruhe, strampelt && n % 4 < 2 ? e(0, 0, Taste.Angriff) : ruhe); n++; }
      expect(k.b.griffSperre).toBeGreaterThan(0);
      return n;
    };
    expect(dauer(true)).toBeLessThan(dauer(false) - 15);
    expect(dauer(false)).toBeLessThan(GRIFF.haltenHoechstens);
  });
  it('wirft bei vollem Balken sicher hinaus', () => {
    for (const [x, y] of [[100, 0], [-100, 0], [0, 100], [0, -100]] as const) for (const ort of [0, -8000, 8000]) {
      const k = kampf();
      k.a.x += ort; k.b.x += ort;
      Object.assign(k.b, { prozent: 120, amEnde: 1 });
      packe(k);
      k.lauf(110, e(x, y), e(ort > 0 ? -100 : 100, 0));
      expect(k.b.leben, `Wurf ${x}/${y} bei ${ort}`).toBe(2);
    }
  });
});

describe('Zufällige Eingaben', () => {
  it('lassen niemanden stecken und ergeben immer dasselbe', () => {
    const runde = (start: number) => {
      const z = neuesSpiel(DACHGARTEN, start, 2);
      let h = start * 7919 + 1;
      const w = (n: number) => { h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) + 12345 | 0; return ((h >>> 8) % n); };
      const ein: Eingabe[] = [ruhe, ruhe], lange = [0, 0], letzte = [-1, -1];
      for (let i = 0; i < 6000 && z.phase !== Phase.Vorbei; i++) {
        for (let s = 0; s < 2; s++) if (w(6) === 0) ein[s] = e((w(3) - 1) * 100, (w(3) - 1) * 100, w(16));
        rechneSchritt(z, ein, DACHGARTEN, W);
        z.kaempfer.forEach((k, s) => {
          for (const v of Object.values(k)) if (!Number.isInteger(v)) throw new Error('Kommazahl');
          const p = z.kaempfer[k.partner];
          if (p) expect(z.kaempfer[p.partner]).toBe(k);
          else expect(k.lage === Lage.Gehalten || k.lage === Lage.Halten).toBe(false);
          lange[s] = k.lage === letzte[s] ? lange[s]! + 1 : 0;
          letzte[s] = k.lage;
          if (k.leben > 0) expect(lange[s]).toBeLessThan(700);
        });
      }
      return pruefsumme(z);
    };
    for (let s = 1; s <= 12; s++) expect(runde(s)).toBe(runde(s));
  });
});

describe('Kein Angriff gewinnt immer', () => {
  it('jede sture Masche verliert öfter gegen den Computer, als sie gewinnt', () => {
    for (const [name, m] of Object.entries({ uppercut, seitschlag, sprungtritt, greifer, mauerer, roller })) {
      let siege = 0;
      for (let r = 0; r < 24; r++) {
        const s = r * 41 + 11, z = neuesSpiel(DACHGARTEN, s, 2), g = neuesGedaechtnis('mittel'), mensch = traege(m);
        for (let i = 0; i < 14000 && z.phase !== Phase.Vorbei; i++) beobachte(g, z, rechneSchritt(z, [mensch(z, DACHGARTEN), denke(z, 1, DACHGARTEN, s, g)], DACHGARTEN, W), 1);
        if (z.sieger === 0) siege++;
      }
      expect(siege, name).toBeLessThan(12);
    }
  }, 90000);
});
