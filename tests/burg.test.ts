import { describe, expect, it } from 'vitest';
import { BURGRUINE } from '../src/regeln/arena';
import { Schlag } from '../src/regeln/angriffe';
import { dunkel, giftstand, GLOCKE, HAENDE, istNacht, nachtzeit, Spuk, SPUKZEIT, TAG, Teil } from '../src/regeln/burg';
import { denke } from '../src/regeln/computer';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { stelle } from '../src/regeln/leuchtturm';
import { KEINE_EINGABE as still, kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, spiegelgeist, Taste, type Eingabe, type Ereignis, type Zustand } from '../src/regeln/spiel';
import { neueUebung, uebe } from '../src/regeln/uebung';
import { FIGUREN } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.onno], NACHT = TAG.hell + TAG.daemmert, ZYKLUS = NACHT + TAG.nacht;
const neu = (start = 5) => { const z = neuesSpiel(BURGRUINE, start, 2, { wind: true }); while (z.phase !== Phase.Kampf) rechneSchritt(z, [], BURGRUINE, W); return z; };
const lauf = (z: Zustand, n: number, e: Eingabe = still, f: Eingabe = still) => { const a: Ereignis[] = []; for (let i = 0; i < n; i++) a.push(...rechneSchritt(z, [e, f], BURGRUINE, W)); return a; };
/** So viele Schritte nach Einbruch der Nacht, mit diesem Spuk als erster Gefahr. */
const nachts = (z: Zustand, spuk = 0, n = 1) => { z.uhr = NACHT + n - 1; z.spuk = spuk; z.naechte = 1; };
const setze = (z: Zustand, i: number, x: number, y = 0, boden = 0) => Object.assign(z.kaempfer[i]!, { x, y, vx: 0, vy: 0, boden, lage: boden < 0 ? Lage.Luft : Lage.Stehen, zeit: 0 });
const tipp = (t: number, x = 0): Eingabe => ({ x, y: 0, tasten: t });

describe('Burgruine', () => {
  it('Tag und Nacht wechseln, jede Nacht spukt es anders, in der ersten seltener', () => {
    const z = neu(), was: number[] = [], spuk: number[] = [];
    for (let i = 0; i < ZYKLUS * 4; i++) { for (const k of z.kaempfer) { k.leben = 99; k.prozent = 0; } for (const e of rechneSchritt(z, [], BURGRUINE, W)) if (e.art === 'tageszeit') { was.push(e.was); if (e.was === 1) spuk.push(z.spuk); } }
    expect(was.slice(0, 8)).toEqual([1, 2, 3, 0, 1, 2, 3, 0]);
    const teile = (s: number) => [s & 15, (s >> 4) & 15, s >> 8].filter(Boolean);
    expect(teile(spuk[0]!)).toHaveLength(2);
    // Keine Gefahr doppelt, und was letzte Nacht gefehlt hat, kommt zuerst
    for (let i = 1; i < 4; i++) { const a = teile(spuk[i]!), alt = teile(spuk[i - 1]!); expect(new Set(a).size).toBe(3); for (const s of [1, 2, 4, 8].filter((q) => !alt.includes(q))) expect(a.slice(0, 4 - alt.length)).toContain(s); }
  });
  it('ohne Gefahren wird es nie Nacht', () => { const z = neu(); z.windAn = 0; lauf(z, 5000); expect(istNacht(z)).toBe(false); });
  it('nachts trägt die Brücke, man läuft einfach hinüber, und am Morgen stürzt man ab', () => {
    const z = neu(); nachts(z); setze(z, 0, -2200); setze(z, 1, 6000, 0, 1); let luft = 0;
    for (let i = 0; i < 60 && z.kaempfer[0]!.x < 2600; i++) { lauf(z, 1, { x: 100, y: 0, tasten: 0 }); if (z.kaempfer[0]!.boden < 0) luft++; }
    expect(z.kaempfer[0]!.x).toBeGreaterThan(2500); expect(luft).toBe(0);
    setze(z, 0, 0, 0, Teil.Bruecke); z.uhr = ZYKLUS - 3; lauf(z, 1); expect(z.kaempfer[0]!.boden).toBe(Teil.Bruecke); lauf(z, 40); expect(z.kaempfer[0]!.y).toBeLessThan(-300);
  });
  it('am Tag stechen die Rosen und werfen hoch, auch bei vollem Balken kosten sie kein Leben. Nachts nicht', () => {
    const z = neu(); setze(z, 0, 10000, -1300, Teil.Rosen); z.kaempfer[0]!.prozent = 400; z.kaempfer[0]!.schutz = 0;
    const e = lauf(z, 1); expect(e.some((q) => q.art === 'dornen')).toBe(true); expect(z.kaempfer[0]!.vy).toBeGreaterThan(200); lauf(z, 25); expect(z.kaempfer[0]!.leben).toBe(3); expect(z.kaempfer[0]!.y).toBeGreaterThan(500);
    const y = neu(); nachts(y); setze(y, 0, 10000, -1300, Teil.Rosen); lauf(y, 30); expect([y.kaempfer[0]!.boden, y.kaempfer[0]!.prozent]).toEqual([Teil.Rosen, 0]);
  });
  it('Geisterhände: erst werden die Blumen dunkel, dann halten sie fest. Rütteln befreit schneller', () => {
    const dauer = (zappeln: boolean) => {
      const z = neu(); nachts(z, Spuk.Haende, SPUKZEIT.erster - 1); setze(z, 0, -3600); setze(z, 1, -3500); lauf(z, 4);
      expect(z.handAuf).toBe(0); expect(dunkel(z, 1)).toBe(true); expect(dunkel(z, 3)).toBe(false);
      lauf(z, HAENDE.warnung); expect(z.kaempfer[0]!.fessel).toBeGreaterThan(0);
      let n = 0; while (z.kaempfer[0]!.fessel > 0 && n < 300) { lauf(z, 1, zappeln && n & 2 ? tipp(Taste.Angriff) : still); n++; } return n;
    };
    expect(dauer(true)).toBeLessThan(dauer(false) / 2);
  });
  it('eine geplatzte Leuchtblume befreit aus den Händen und vertreibt den Geist', () => {
    const z = neu(); nachts(z, Spuk.Besessen, SPUKZEIT.erster + 100); setze(z, 0, -3900); setze(z, 1, 5000, 0, 1); z.besetzt = 0; z.kaempfer[0]!.blick = 1;
    lauf(z, 1, tipp(Taste.Angriff)); const e = lauf(z, 14);
    expect(e.some((q) => q.art === 'bluete' && q.welche === 1)).toBe(true); expect(z.besetzt).toBe(-1); expect(z.blumen[1]).toBeGreaterThan(500);
  });
  it('der Geist springt mit einem Treffer weiter', () => {
    const z = neu(); nachts(z, Spuk.Besessen, SPUKZEIT.erster + 100); setze(z, 0, -5600); setze(z, 1, -4700); z.besetzt = 0; Object.assign(z.kaempfer[0]!, { blick: 1, schutz: 0 }); z.kaempfer[1]!.schutz = 0;
    lauf(z, 1, tipp(Taste.Angriff)); lauf(z, 14); expect(z.besetzt).toBe(1);
  });
  it('Giftnebel schadet unten, oben nicht, und wirft niemanden hinaus', () => {
    const z = neu(); nachts(z, Spuk.Gift, SPUKZEIT.erster); setze(z, 0, -3600); setze(z, 1, 5600, 2900, Teil.Torbogen); for (const k of z.kaempfer) k.schutz = 0; z.kaempfer[0]!.prozent = 300;
    lauf(z, 330); expect(giftstand(z)).toBe(1500); expect(z.kaempfer[0]!.prozent).toBeGreaterThan(303); expect(z.kaempfer[0]!.leben).toBe(3); expect(z.kaempfer[1]!.prozent).toBe(0);
  });
  it('beim zwölften Glockenschlag tauschen alle die Plätze', () => {
    const z = neu(); nachts(z, Spuk.Glocke, SPUKZEIT.erster); setze(z, 0, -5000); setze(z, 1, 6000, 0, 1);
    const e = lauf(z, GLOCKE.takt * 11 + 2); expect(e.filter((q) => q.art === 'spuk' && q.was === 'glocke').map((q) => q.art === 'spuk' && q.zahl)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect([z.kaempfer[0]!.x, z.kaempfer[1]!.x]).toEqual([6000, -5000]);
  });
  it('der Spiegelgeist macht Schläge drei Sekunden später nach und trifft nur Gegner', () => {
    const z = neu(); nachts(z); setze(z, 0, -6000); setze(z, 1, 6000, 0, 1); z.kaempfer[0]!.blick = 1; for (const k of z.kaempfer) k.schutz = 0;
    lauf(z, 1, tipp(Taste.Angriff)); lauf(z, 60); expect(spiegelgeist(z, 0)).toBeNull(); setze(z, 1, -5100);
    const e = lauf(z, 110).filter((q) => q.art === 'treffer'); expect(e.map((q) => [q.wer, q.art === 'treffer' && q.angriff])).toEqual([[1, Schlag.Spiegel]]);
  });
  it('im Mondschein schlägt man härter zu', () => {
    const schaden = (n: number) => { const z = neu(); nachts(z, 0, n); z.naechte = 2; setze(z, 0, -3200); setze(z, 1, -2300); z.kaempfer[0]!.blick = 1; for (const k of z.kaempfer) k.schutz = 0; const e = [...lauf(z, 1, { x: 100, y: 0, tasten: Taste.Angriff }), ...lauf(z, 20)].find((q) => q.art === 'treffer' && q.von === 0); return e?.art === 'treffer' ? e.schaden : 0; };
    expect(schaden(500)).toBeGreaterThan(schaden(1));
  });
  it('die Mauerstücke im Mondschein tragen und fahren ohne Sprung mit', () => {
    const z = neu(); nachts(z); let vor: number | null = null;
    for (let i = 0; i < TAG.nacht - 2; i++) { lauf(z, 1); const p = stelle(BURGRUINE, z).plattformen[Teil.MondLinks]!; if (p.weg) { vor = null; continue; } if (vor !== null) expect(p.links - vor).toBe(p.fahrt!.x); vor = p.links; }
    expect(nachtzeit(z)).toBeGreaterThan(1200);
  });
  it('gleiche Eingaben, gleiches Ergebnis, auch aus einer Kopie heraus, mit drei Nächten', () => {
    const z = neu(77), g = [neuesGedaechtnis('schwer'), neuesGedaechtnis('mittel')], alle: Eingabe[][] = []; for (const k of z.kaempfer) k.leben = 99;
    const a = kopiere(z);
    for (let i = 0; i < 11000; i++) { const e = g.map((q, k) => denke(z, k, BURGRUINE, 3, q, W[k])); alle.push(e); rechneSchritt(z, e, BURGRUINE, W); }
    let b = a; alle.forEach((e, i) => { if (i % 500 === 0) b = kopiere(b); rechneSchritt(b, e, BURGRUINE, W); });
    expect(pruefsumme(b)).toBe(pruefsumme(z));
  });
  it('die Übungsfigur findet am Tag und in der Nacht von überall auf den rechten Hof zurück', () => {
    for (const nacht of [false, true]) for (const [x, y, boden] of [[-5000, 0, 0], [10000, -1300, 2], [-5600, 2900, 3], [5600, 2900, 4], [0, 0, 5], [-9700, 2200, 6], [9900, 2300, 7]] as const) {
      if (!nacht && boden > 4) continue;
      const z = neu(), u = neueUebung(), g = neuesGedaechtnis('mittel'); z.uhr = nacht ? NACHT + 1 : 500; z.spuk = 0; z.naechte = 1; setze(z, 0, 6800, 0, 1); setze(z, 1, x, y, boden);
      let da = false; for (let i = 0; i < 1000 && !da; i++) { rechneSchritt(z, [still, uebe(u, z, BURGRUINE, 3, g)], BURGRUINE, W); da = z.kaempfer[1]!.boden === 1; }
      expect([nacht, boden, da, z.kaempfer[1]!.leben]).toEqual([nacht, boden, true, 3]);
    }
  });
});
