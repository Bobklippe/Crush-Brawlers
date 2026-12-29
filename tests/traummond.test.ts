import { describe, expect, it } from 'vitest';
import { hoeheBei, TRAUMMOND as MOND } from '../src/regeln/arena';
import { Schlag } from '../src/regeln/angriffe';
import { denke } from '../src/regeln/computer';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { KEINE_EINGABE as still, kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, reitet, schleudere, Taste, type Eingabe, type Ereignis, type Zustand } from '../src/regeln/spiel';
import { BROCKEN, SCHWEBEN } from '../src/regeln/traummond';
import { neueUebung, uebe } from '../src/regeln/uebung';
import { FIGUREN } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.onno];
/** Ohne obere Etagen, sonst fängt zufällig das Mobile jemanden auf. */
const TRAUMMOND = { ...MOND, flach: true };
const neu = (start = 5) => { const z = neuesSpiel(TRAUMMOND, start, 2, { wind: true }); while (z.phase !== Phase.Kampf) rechneSchritt(z, [], TRAUMMOND, W); return z; };
const lauf = (z: Zustand, n: number, e: Eingabe = still, f: Eingabe = still) => { const a: Ereignis[] = []; for (let i = 0; i < n; i++) { if (z.schwebeRest % SCHWEBEN.takt === 1) z.schwebeRest--; a.push(...rechneSchritt(z, [e, f], TRAUMMOND, W)); } return a; };
/** Mitten in der Schwerelosigkeit, `rest` Schritte vor dem Ende. */
const schwebt = (rest = 900) => { const z = neu(); z.schwebeLage = 2; z.schwebeRest = SCHWEBEN.dauer + 1; lauf(z, 2); z.schwebeRest = rest; z.brocken = []; return z; };
const setze = (z: Zustand, i: number, x: number, y: number) => Object.assign(z.kaempfer[i]!, { x, y, vx: 0, vy: 0, boden: -1, lage: Lage.Luft });

describe('Traummond', () => {
  it('kündigt die Schwerelosigkeit an, dann dauert sie mindestens 20 Sekunden', () => {
    const z = neu(), e: [number, number][] = [];
    for (let i = 0; i < 3000; i++) for (const x of rechneSchritt(z, [], TRAUMMOND, W)) if (x.art === 'schwebe') e.push([x.was, i]);
    expect(e.slice(0, 4).map((x) => x[0])).toEqual([1, 2, 3, 0]);
    expect(e[1]![1] - e[0]![1]).toBe(SCHWEBEN.warnung);
    expect(e[3]![1] - e[1]![1]).toBeGreaterThanOrEqual(20 * 48);
  });
  it('kommt nie, wenn Gefahren aus sind', () => {
    const z = neu(); z.windAn = 0;
    expect(lauf(z, 4000).some((e) => e.art === 'schwebe')).toBe(false);
  });
  it('man schwebt mit Trägheit in jede Richtung und treibt ohne Stick weiter', () => {
    const z = schwebt(), k = z.kaempfer[0]!;
    setze(z, 0, -2000, 5000); lauf(z, 30, { x: 100, y: 100, tasten: 0 });
    expect(k.vx).toBeGreaterThan(100); expect(k.vy).toBeGreaterThan(100);
    const x = k.x; lauf(z, 10); expect(k.x - x).toBeGreaterThan(1000);
    const v = k.vy; lauf(z, 20, { x: 0, y: -100, tasten: 0 }); expect(k.vy).toBeLessThan(v - 80);
  });
  it('man landet, bleibt ohne Gegensteuern stehen und hebt jederzeit wieder ab', () => {
    const z = schwebt(), k = z.kaempfer[0]!;
    setze(z, 0, -3500, 1200); lauf(z, 60, { x: 0, y: -100, tasten: 0 });
    expect([k.boden, k.y]).toEqual([0, hoeheBei(TRAUMMOND.plattformen[0]!, k.x)]);
    lauf(z, 100); expect(k.boden).toBe(0);
    lauf(z, 30, { x: 0, y: 100, tasten: 0 }); expect(k.y).toBeGreaterThan(1500);
    lauf(z, 200, { x: 0, y: 100, tasten: Taste.Springen }); expect(k.leben).toBe(3); expect(k.y).toBeLessThan(TRAUMMOND.grenze.oben);
  });
  it('Hügel tragen: Füße bleiben am Boden, Sprünge und Würfe landen auf dem Hang, niemand fällt hindurch', () => {
    const z = neuesSpiel(TRAUMMOND, 9, 2, { wind: false }); lauf(z, 150);
    let hoch = 0, zufall = 7;
    for (const k of z.kaempfer) k.leben = 99;
    for (let i = 0; i < 4000; i++) {
      zufall = (zufall * 1103515245 + 12345) & 0x7fffffff;
      const x = Math.floor(i / 70) % 2 ? 100 : -100, tasten = [0, 0, 0, Taste.Springen, Taste.Angriff, Taste.Spezial][(zufall >> 8) % 6]!;
      lauf(z, 1, { x: z.kaempfer[0]!.x < -4600 ? 100 : z.kaempfer[0]!.x > -2200 ? -100 : x, y: 0, tasten });
      for (const k of z.kaempfer) {
        const p = TRAUMMOND.plattformen.find((q) => k.x > q.links && k.x < q.rechts);
        if (!p || k.y < p.oben - 1) continue;
        expect(k.y).toBeGreaterThanOrEqual(hoeheBei(p, k.x) - 160);
        if (k.boden === 0) hoch = Math.max(hoch, k.y);
      }
    }
    expect(hoch).toBeGreaterThan(300);
    for (const p of TRAUMMOND.plattformen) for (const x of [p.links, p.rechts]) expect(hoeheBei(p, x)).toBe(p.oben);
  });
  it('drei Krater ohne Boden: Wer hineinfällt, verliert ein Leben und erscheint über festem Boden', () => {
    const fest = (x: number) => TRAUMMOND.plattformen.some((p) => x > p.links + 300 && x < p.rechts - 300);
    for (const x of [-6700, 0, 6700]) { const z = neu(); setze(z, 0, x, 300); const e = lauf(z, 200); expect(e.some((q) => q.art === 'hinaus' && q.wer === 0), String(x)).toBe(true); expect(z.kaempfer[0]!.leben).toBe(2); expect(fest(z.kaempfer[0]!.x)).toBe(true); }
    for (let n = 1; n <= 8; n++) { const z = neuesSpiel(TRAUMMOND, 3, n); for (const k of z.kaempfer) expect(fest(k.x), `${n} ${k.x}`).toBe(true); }
  });
  it('reißt nur herunter, wer zu hoch ist. Wer steht oder tief schwebt, landet ohne Schaden', () => {
    for (const [y, tief] of [[8500, false], [2900, true]] as const) {
      const z = schwebt(20), k = z.kaempfer[0]!; setze(z, 0, -3500, y);
      z.kaempfer[1]!.boden = 0; Object.assign(z.kaempfer[1]!, { x: 3500, y: 0, lage: Lage.Stehen });
      const e = lauf(z, 160), t = e.filter((x) => x.art === 'treffer' && x.angriff === Schlag.Absturz);
      expect(t.length, String(y)).toBe(tief ? 0 : 1);
      expect(k.prozent > 0).toBe(!tief); expect(k.prozent).toBeLessThanOrEqual(SCHWEBEN.schadenHoechstens);
      expect(z.kaempfer[1]!.prozent).toBe(0); expect(k.leben).toBe(3);
    }
  });
  it('knallt auf den Bauklotz, wenn einer darunter ist', () => {
    const z = schwebt(4); setze(z, 0, 0, 10400); const e: Ereignis[] = [];
    for (let i = 0; i < 60 && !e.some((x) => x.art === 'treffer'); i++) e.push(...lauf(z, 1));
    const t = e.find((x) => x.art === 'treffer'); expect(t && 'y' in t ? t.y : 0).toBeGreaterThan(2500);
  });
  it('über einem Krater reißt es niemanden in die Tiefe, er kann sich noch retten', () => {
    const z = schwebt(4), k = z.kaempfer[0]!; setze(z, 0, -6700, 6000); lauf(z, 6); expect(k.leben).toBe(3);
  });
  it('fliegendes Spielzeug trifft jeden nur einmal, macht Schaden und schubst weg. Ausweichen hilft', () => {
    for (const weg of [false, true]) {
      const z = schwebt(), k = z.kaempfer[0]!; setze(z, 0, -2000, 5000); setze(z, 1, 3000, 9000);
      z.brocken = [{ art: 1, x: -9000, y: 5800, vx: 110, vy: 0, warte: 0, zeit: 0, getroffen: 0 }];
      const e: Ereignis[] = []; for (let i = 0; i < 130; i++) { z.brocken = z.brocken.slice(0, 1); e.push(...lauf(z, 1, weg ? { x: 0, y: -100, tasten: 0 } : still)); }
      const t = e.filter((x) => x.art === 'treffer' && x.wer === 0 && x.angriff === Schlag.Brocken);
      expect(t.length).toBe(weg ? 0 : 1); if (!weg) { expect(k.prozent).toBe(BROCKEN[1].schaden); expect(k.x).toBeGreaterThan(-1000); }
    }
  });
  it('schwerelos hält Adnayas Mond Spielzeug und leichte Treffer aus, ein kräftiger wirft sie herunter', () => {
    const w = [FIGUREN.adnaya, FIGUREN.tilda], ritt = () => { const z = schwebt(); setze(z, 0, -2000, 5000); setze(z, 1, 9000, 9000); z.kaempfer[0]!.super = 1000; for (let i = 0; i < 60; i++) { z.brocken = []; rechneSchritt(z, [{ x: 0, y: 0, tasten: i < 2 ? Taste.Schild | Taste.Spezial : 0 }], TRAUMMOND, w); } expect(reitet(z.kaempfer[0]!)).toBe(true); return z; };
    const z = ritt(), k = z.kaempfer[0]!;
    z.brocken = [{ art: 4, x: k.x - 1200, y: k.y + 900, vx: 140, vy: 0, warte: 0, zeit: 0, getroffen: 0 }];
    for (let i = 0; i < 20; i++) rechneSchritt(z, [], TRAUMMOND, w);
    expect(reitet(k)).toBe(true); expect(k.prozent).toBe(0); expect(z.brocken[0]!.vx).toBe(-140);
    for (const [schaden, haelt] of [[7, true], [16, false]] as const) {
      const y = ritt(), o = y.kaempfer[0]!, rest = o.zielRest;
      schleudere(y, { fern: true, von: 1, auf: 0, a: { stoss: [70, 70], basis: 200, wachs: 100 }, schaden, richtung: 1, angriff: Schlag.Seite, x: o.x, y: o.y }, w[0]!, TRAUMMOND, []);
      expect(reitet(o)).toBe(haelt); expect(o.prozent).toBe(schaden); if (haelt) expect(o.zielRest).toBeLessThan(rest);
    }
  });
  it('bleibt auf allen Geräten gleich und rechnet nur mit ganzen Zahlen', () => {
    const z = neu(21), g = [neuesGedaechtnis('mittel'), neuesGedaechtnis('mittel')];
    for (let i = 0; i < 5000 && z.phase === Phase.Kampf; i++) {
      const ein = g.map((q, n) => denke(z, n, TRAUMMOND, 5, q, W[n])), c = kopiere(z);
      rechneSchritt(c, ein, TRAUMMOND, W); rechneSchritt(z, ein, TRAUMMOND, W);
      expect(pruefsumme(c)).toBe(pruefsumme(z));
      for (const k of [...z.kaempfer, ...z.brocken]) expect([k.x, k.y, k.vx, k.vy].every(Number.isInteger)).toBe(true);
    }
  });
  it('der Computer reitet auf Adnayas Mond nicht in die Krater', () => {
    let unten = 0;
    for (let r = 0; r < 6; r++) {
      const w = [FIGUREN.onno, FIGUREN.adnaya], z = neuesSpiel(TRAUMMOND, 100 + r, 2, { wind: false }), g = [neuesGedaechtnis('mittel'), neuesGedaechtnis('mittel')];
      for (let i = 0; i < 9000 && z.phase !== Phase.Vorbei; i++) for (const e of rechneSchritt(z, g.map((q, n) => denke(z, n, TRAUMMOND, r, q, w[n])), TRAUMMOND, w)) if (e.art === 'hinaus' && e.wer === 1 && e.y < -9000) unten++;
    }
    expect(unten).toBeLessThan(3);
  });
  it('jede Figur kommt mit eigener Kraft über den Krater', () => {
    for (const w of Object.values(FIGUREN)) for (const r of [1, -1]) {
      const z = neuesSpiel(TRAUMMOND, 5, 2), k = z.kaempfer[0]!; while (z.phase !== Phase.Kampf) rechneSchritt(z, [], TRAUMMOND, [w, w]);
      // Erst über den mittleren Krater, dann über den äußeren
      for (const [von, ab, bis] of [[-3000, -1900, 1400], [3300, 4900, 8000]] as const) {
        Object.assign(k, { x: von * r, y: 400, vx: 0, vy: 0, boden: -1, lage: Lage.Luft, blick: r });
        // Hinüber springen, drüben zur Mitte der Fläche lenken und landen
        let da = false; const fest = () => (k.boden >= 0 || k.lage === Lage.Haengen) && k.x * r >= bis;
        for (let i = 0; i < 200 && !fest(); i++) {
          da ||= k.x * r > bis + 200;
          const springt = !da && k.x * r > ab && (k.boden >= 0 || k.vy > 0 || (k.doppelsprungFrei > 0 && !(k.letzteTasten & Taste.Springen)));
          rechneSchritt(z, [{ x: da && k.x * r + k.vx * r * 12 > bis + 2000 ? -100 * r : 100 * r, y: 0, tasten: springt ? Taste.Springen : 0 }, still], TRAUMMOND, [w, w]);
        }
        expect([k.leben, fest()]).toEqual([3, true]);
      }
    }
  });
  it('die Übungsfigur stürzt nie ab', () => {
    for (const verhalten of ['steht', 'springt', 'schildet'] as const) {
      const z = neu(9), u = { ...neueUebung(), verhalten }, g = neuesGedaechtnis('mittel'); let ab = 0, raus = 0;
      for (let i = 0; i < 6000; i++) { z.brocken = []; u.ruhe++; Object.assign(z.kaempfer[0]!, { schutz: 99, leben: 3 }); for (const e of rechneSchritt(z, [still, uebe(u, z, TRAUMMOND, 9, g, W[1])], TRAUMMOND, W)) { if (e.wer !== 1) continue; if (e.art === 'treffer') ab++; if (e.art === 'hinaus') raus++; } }
      expect([ab, raus], verhalten).toEqual([0, 0]);
    }
  });
});
