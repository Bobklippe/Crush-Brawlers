import { describe, expect, it } from 'vitest';
import { LEUCHTTURM } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { AUFZUG, FLUT, rettung, SCHEIBE, stelle, wasserstand } from '../src/regeln/leuchtturm';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis, type Zustand } from '../src/regeln/spiel';
import { neueUebung, uebe } from '../src/regeln/uebung';
import { FIGUREN } from '../src/regeln/werte';

const still: Eingabe = { x: 0, y: 0, tasten: 0 }, W = [FIGUREN.onno, FIGUREN.tilda];
const neu = (wind = true, start = 5): Zustand => { const z = neuesSpiel(LEUCHTTURM, start, 2, { wind }); while (z.phase !== Phase.Kampf) rechneSchritt(z, [still, still], LEUCHTTURM, W); return z; };
const lauf = (z: Zustand, n: number, a = still, b = still): Ereignis[] => Array.from({ length: n }, () => rechneSchritt(z, [a, b], LEUCHTTURM, W)).flat();
/** Setzt jemanden auf die Scheibe und wartet, bis sie dort trägt. */
const aufScheibe = (z: Zustand, x: number) => {
  for (let i = 0; i < 2200; i++) { const p = rettung(stelle(LEUCHTTURM, z)); if (p && p.links < x - 500 && p.rechts > x + 500) break; lauf(z, 1); }
  Object.assign(z.kaempfer[0]!, { x, y: SCHEIBE.oben + 50, vx: 0, vy: 0, boden: -1, lage: Lage.Luft });
  lauf(z, 12);
};

describe('Leuchtturm', () => {
  it('dreht die Scheibe von rechts nach links durchs Bild, immer in ganzen Zahlen', () => {
    const z = neu(false); let mitte = 0;
    for (let i = 0; i < SCHEIBE.umlauf; i++) {
      lauf(z, 1);
      for (const [n, p] of stelle(LEUCHTTURM, z).plattformen.entries()) {
        expect([p.links, p.rechts, p.oben].every(Number.isInteger)).toBe(true);
        if (n > 4 && !p.weg) { expect(p.links >= -SCHEIBE.halb && p.rechts <= SCHEIBE.halb && p.rechts > p.links).toBe(true); if (p.links < -4500 && p.rechts > 4500) mitte++; }
      }
    }
    expect(mitte).toBeGreaterThan(20);
  });

  it('nimmt mit, wer auf der Scheibe steht, und schiebt ihn links hinunter', () => {
    const z = neu(false), k = z.kaempfer[0]!;
    aufScheibe(z, 3000);
    expect(k.boden).toBeGreaterThan(4);
    const x = k.x; lauf(z, 100);
    expect(x - k.x).toBeGreaterThan(1300); expect(x - k.x).toBeLessThan(1600);
    let tiefste = 9999;
    for (let i = 0; i < 1200 && k.boden > 4; i++) { lauf(z, 1); tiefste = Math.min(tiefste, k.x); }
    expect(k.boden).toBeLessThan(0);
    expect(tiefste).toBeGreaterThanOrEqual(-SCHEIBE.halb + SCHEIBE.tor - 20);
  });

  it('trägt auf dem Aufzug hinauf und lässt niemanden durchrutschen', () => {
    const z = neu(false), k = z.kaempfer[0]!; let hoch = 0;
    lauf(z, 480 - (z.schritt % 480));
    const p = stelle(LEUCHTTURM, z).plattformen[4]!;
    Object.assign(k, { x: AUFZUG.x, y: p.oben + 20, vx: 0, vy: 0, boden: -1, lage: Lage.Luft });
    for (let i = 0; i < 470; i++) { lauf(z, 1); hoch = Math.max(hoch, k.y); if (i > 20) expect(k.boden).toBe(4); }
    expect(hoch).toBe(AUFZUG.oben);
  });

  it('hält sich an der wandernden Kante fest', () => {
    const z = neu(false), k = z.kaempfer[0]!;
    let ecke = 0;
    for (let i = 0; i < 2200; i++) { const p = rettung(stelle(LEUCHTTURM, z)); if (p?.griff?.[0] && p.links > 0 && p.links < 2000) { ecke = p.links; break; } lauf(z, 1); }
    Object.assign(k, { x: ecke - 500, y: SCHEIBE.oben - 1900, vx: 0, vy: 0, boden: -1, lage: Lage.Luft, blick: 1 });
    lauf(z, 3, { x: 60, y: 0, tasten: 0 });
    expect(k.lage).toBe(Lage.Haengen);
    lauf(z, 60);
    const q = stelle(LEUCHTTURM, z).plattformen[k.kante >> 1]!;
    expect(q.links - k.x).toBe(FIGUREN.onno.kante.abstand);
    lauf(z, 60, { x: 0, y: 100, tasten: 0 });
    expect(k.boden).toBeGreaterThan(4);
  });

  it('bringt die Flut nur, wenn die Scheibe erreichbar ist, und 20 Sekunden lang', () => {
    for (const start of [3, 4, 9, 77]) {
      const z = neu(true, start); let an = 0, fluten = 0;
      for (let i = 0; i < 9000; i++) {
        z.kaempfer.forEach((k) => { k.leben = 3; });
        for (const e of rechneSchritt(z, [still, still], LEUCHTTURM, W)) if (e.art === 'flut') { if (e.was === 2) an = i; if (e.was === 0) { fluten++; expect(i - an).toBe(FLUT.dauer); } }
        if (wasserstand(z, 0) > 0 || wasserstand(z, 7000) > 0) { const p = rettung(stelle(LEUCHTTURM, z)); expect(p && p.rechts - p.links).toBeGreaterThan(3500); }
      }
      expect(fluten).toBeGreaterThanOrEqual(2);
    }
  });

  it('kostet unten ein Leben, auf der Scheibe nicht, und setzt einen oben wieder ab', () => {
    const z = neu(), [a, b] = z.kaempfer as [Zustand['kaempfer'][0], Zustand['kaempfer'][0]];
    while (z.flutLage !== 2) lauf(z, 1);
    const e = lauf(z, 1);
    Object.assign(a, { x: 6000, y: SCHEIBE.oben + 50, vx: 0, vy: 0, boden: -1, lage: Lage.Luft });
    e.push(...lauf(z, 300));
    expect(a.leben).toBe(3);
    expect(b.leben).toBe(2);
    expect(e.some((x) => x.art === 'platsch' && x.wer === 1)).toBe(true);
    expect(b.boden).toBeGreaterThan(4);
  });

  it('bleibt auf allen Geräten gleich, auch beim Zurückspulen', () => {
    const z = neu(true, 21), g = [neuesGedaechtnis('mittel'), neuesGedaechtnis('mittel')];
    for (let i = 0; i < 4000 && z.phase === Phase.Kampf; i++) {
      const ein = g.map((q, n) => denke(z, n, LEUCHTTURM, 5, q, W[n])), c = kopiere(z);
      rechneSchritt(c, ein, LEUCHTTURM, W); rechneSchritt(z, ein, LEUCHTTURM, W);
      expect(pruefsumme(c)).toBe(pruefsumme(z));
      for (const k of z.kaempfer) expect([k.x, k.y, k.vx, k.vy].every(Number.isInteger)).toBe(true);
    }
  });

  it('kommt jede Figur aus eigener Kraft vom Boden auf die Scheibe', () => {
    for (const w of Object.values(FIGUREN)) {
      const z = neuesSpiel(LEUCHTTURM, 5, 2, { wind: false }), F = [w, w], k = z.kaempfer[0]!;
      while (z.phase !== Phase.Kampf || !(rettung(stelle(LEUCHTTURM, z))?.links! < -1000 && rettung(stelle(LEUCHTTURM, z))?.rechts! > 4000)) rechneSchritt(z, [still, still], LEUCHTTURM, F);
      k.x = 1000;
      for (let i = 0; i < 90 && k.boden < 5; i++) rechneSchritt(z, [{ x: 0, y: 0, tasten: i < 22 || (i > 24 && i < 48) ? Taste.Springen : 0 }, still], LEUCHTTURM, F);   // wer weiterdrückt, bleibt mit Düsen in der Luft
      expect(k.boden, w.gewicht + '').toBeGreaterThan(4);
    }
  });

  it('Übungsfigur und Computer tippen sich bei Flut nie selbst von der Scheibe', () => {
    for (const verhalten of ['steht', 'springt', 'schildet', 'lenkt', 'kaempft'] as const) for (const start of [3, 9, 77]) {
      const z = neu(true, start), u = { ...neueUebung(), verhalten }, g = neuesGedaechtnis('mittel'); let durch = 0, ertrunken = 0, fluten = 0;
      for (let i = 0; i < 6500; i++) {
        z.kaempfer.forEach((k) => { k.leben = 3; });
        Object.assign(z.kaempfer[0]!, { schutz: 99 });
        const ein = uebe(u, z, LEUCHTTURM, start, g, W[1]);
        for (const e of rechneSchritt(z, [still, ein], LEUCHTTURM, W)) {
          if (e.art === 'durchfall' && e.wer === 1 && z.flutLage) durch++;
          if (e.art === 'platsch' && e.wer === 1) ertrunken++;
          if (e.art === 'flut' && e.was === 2) fluten++;
        }
        u.ruhe++;
      }
      expect(durch, verhalten).toBe(0);
      expect(fluten).toBeGreaterThan(1);
      expect(ertrunken, `${verhalten} ${start}`).toBeLessThanOrEqual(1);
    }
  });

  it('schlägt beim Landen nach unten, statt durch die Plattform zu fallen', () => {
    for (const taste of [Taste.Angriff, Taste.Spezial]) for (const lage of [Lage.Landen, Lage.Stehen]) {
      const z = neu(false), k = z.kaempfer[0]!;
      aufScheibe(z, 2000);
      Object.assign(k, { lage, zeit: 0, landeDauer: 6, letzteTasten: 0, seitUnten: 0 });
      const ev = [...lauf(z, 1, { x: 0, y: -100, tasten: taste }), ...lauf(z, 10, { x: 0, y: -100, tasten: 0 })];
      expect(ev.some((e) => e.art === 'durchfall')).toBe(false);
      expect(ev.some((e) => e.art === 'schlag' && e.wer === 0)).toBe(true);
    }
    // Ohne Schlag geht es weiter wie gewohnt hinunter
    const z = neu(false); aufScheibe(z, 2000); lauf(z, 20);
    expect(lauf(z, 2, { x: 0, y: -100, tasten: 0 }).some((e) => e.art === 'durchfall')).toBe(true);
  });
});
