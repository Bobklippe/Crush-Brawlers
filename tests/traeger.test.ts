import { describe, expect, it } from 'vitest';
import { TRAEGER } from '../src/regeln/arena';
import { Schlag } from '../src/regeln/angriffe';
import { denke } from '../src/regeln/computer';
import { stelle } from '../src/regeln/leuchtturm';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { KEINE_EINGABE as still, kopiere, Lage, neuesSpiel, Phase, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis, type Zustand } from '../src/regeln/spiel';
import { ABLAUF, imSchatten, jaeger, neigung, sonnenstand, Teil } from '../src/regeln/traeger';
import { FIGUREN } from '../src/regeln/werte';

const W = [FIGUREN.tilda, FIGUREN.onno];
const neu = (start = 5) => { const z = neuesSpiel(TRAEGER, start, 2, { wind: true }); while (z.phase !== Phase.Kampf) rechneSchritt(z, [], TRAEGER, W); return z; };
const lauf = (z: Zustand, n: number, e: Eingabe = still, f: Eingabe = still) => { const a: Ereignis[] = []; for (let i = 0; i < n; i++) a.push(...rechneSchritt(z, [e, f], TRAEGER, W)); return a; };
/** Springt an den Anfang eines Abschnitts. */
const bei = (z: Zustand, t: number, seite = 1, richtung = 1) => { z.ablauf = ABLAUF.findIndex((q) => q[0] === t); z.ablaufRest = ABLAUF[z.ablauf]![1]; z.jaegerSeite = seite; z.ablaufRichtung = richtung; z.jaegerTraf = 0; };
const setze = (z: Zustand, i: number, x: number, y = 0, boden = 0) => Object.assign(z.kaempfer[i]!, { x, y, vx: 0, vy: 0, boden, lage: boden < 0 ? Lage.Luft : Lage.Stehen, zeit: 0 });

describe('Trägerschiff', () => {
  it('alle drei Gefahren kommen der Reihe nach und kündigen sich an', () => {
    const z = neu(), was: number[] = [];
    for (let i = 0; i < 5000; i++) { for (const k of z.kaempfer) k.leben = 99; for (const e of rechneSchritt(z, [], TRAEGER, W)) if (e.art === 'traeger') was.push(e.was); }
    expect(was.slice(0, ABLAUF.length)).toEqual([...ABLAUF.slice(1).map((q) => q[0]), Teil.Ruhe]);
  });
  it('nichts davon kommt, wenn Gefahren aus sind', () => {
    const z = neu(); z.windAn = 0;
    expect(lauf(z, 3000).some((e) => e.art === 'traeger' || e.art === 'versengt')).toBe(false);
  });
  it('der startende Jäger trifft, wer auf dem Deck steht, einmal. Auf dem Dach und mit Schild passiert nichts', () => {
    const z = neu(); setze(z, 0, 0); setze(z, 1, 2400, 2700, 4); bei(z, Teil.Startet);
    const t = lauf(z, 125).filter((e) => e.art === 'treffer');
    expect(t.map((e) => [e.wer, e.art === 'treffer' && e.angriff])).toEqual([[0, Schlag.Jaeger]]);
    const y = neu(); setze(y, 0, 0); lauf(y, 12, { x: 0, y: 0, tasten: Taste.Schild }); bei(y, Teil.Startet);
    expect(lauf(y, 125, { x: 0, y: 0, tasten: Taste.Schild }).some((e) => e.art === 'treffer' && e.wer === 0)).toBe(false);
  });
  it('der Jäger landet, trägt einen auf dem Rücken und lässt ihn beim Start fallen', () => {
    const z = neu(); setze(z, 0, 0); bei(z, Teil.Landet); lauf(z, 111); expect(z.kaempfer[0]!.x).toBeGreaterThan(1000);
    expect(jaeger(z)).toEqual({ x: 9000, y: 0 });
    setze(z, 0, 9000, 2050, -1); lauf(z, 20); expect([z.kaempfer[0]!.boden, z.kaempfer[0]!.y]).toEqual([8, 1850]);
    bei(z, Teil.Startet); lauf(z, 3); expect(z.kaempfer[0]!.boden).not.toBe(8);
  });
  it('die Sonne brennt im Freien, im Schatten nicht, und wirft niemanden hinaus', () => {
    const z = neu(); bei(z, Teil.Sonne); lauf(z, 530); expect(sonnenstand(z)).toBe(0);
    const a = stelle(TRAEGER, z); expect(imSchatten(a, z, 0, 700, 0)).toBe(true); expect(imSchatten(a, z, 6500, 700, 0)).toBe(false); expect(imSchatten(a, z, 9000, 700, 0)).toBe(true);
    setze(z, 0, 0); setze(z, 1, -9000, 0, 1); for (const k of z.kaempfer) k.prozent = 0;
    lauf(z, 90); expect(z.kaempfer[0]!.prozent).toBe(0); expect(z.kaempfer[1]!.prozent).toBeGreaterThan(1);
    z.kaempfer[1]!.prozent = 300; bei(z, Teil.Sonne); lauf(z, 220); expect(z.kaempfer[1]!.leben).toBe(3); expect(z.kaempfer[1]!.amEnde).toBe(1);
  });
  it('zu jeder Zeit gibt es bei Sonne auf dem mittleren Deck Schatten', () => {
    const z = neu(); bei(z, Teil.Sonne);
    for (let i = 0; i < 1059; i++) { z.ablaufRest = 1060 - i; const a = stelle(TRAEGER, z), s = sonnenstand(z)!; let da = 0; for (let x = -3500; x <= 3500; x += 100) if (imSchatten(a, z, x, 700, s)) da++; expect(da).toBeGreaterThan(12); }
  });
  it('bei Schräglage rutscht man übers Deck und hinunter, der Schild hält, Gegenlaufen auch', () => {
    const z = neu(); setze(z, 0, 0); setze(z, 1, -9000, 0, 1); bei(z, Teil.Rollt); lauf(z, 200); expect(neigung(z)).toBe(1000);
    expect(z.kaempfer[0]!.x).toBeGreaterThan(3600);
    const y = neu(); setze(y, 0, 0); setze(y, 1, -9000, 0, 1); bei(y, Teil.Rollt); lauf(y, 200, { x: 0, y: 0, tasten: Taste.Schild }); expect(y.kaempfer[0]!.x).toBeLessThan(2600);
    const x = neu(); setze(x, 0, 0); setze(x, 1, -9000, 0, 1); bei(x, Teil.Rollt); lauf(x, 40, { x: -100, y: 0, tasten: 0 }); expect(x.kaempfer[0]!.x).toBeLessThan(0);
  });
  it('über den Aufzug auf Deckhöhe läuft man einfach hinweg', () => {
    const z = neu(); z.windAn = 0; setze(z, 1, -9000, 0, 1);
    while (!(stelle(TRAEGER, z).plattformen[7]!.oben === 0 && stelle(TRAEGER, { ...z, schritt: z.schritt + 60 }).plattformen[7]!.oben === 0)) lauf(z, 1);
    setze(z, 0, 3200); let luft = 0;
    for (let i = 0; i < 50 && z.kaempfer[0]!.x < 6500; i++) { lauf(z, 1, { x: 100, y: 0, tasten: 0 }); if (z.kaempfer[0]!.boden < 0) luft++; }
    expect(z.kaempfer[0]!.x).toBeGreaterThan(6400); expect(luft).toBe(0);
  });
  it('gleiche Eingaben, gleiches Ergebnis, auch aus einer Kopie heraus', () => {
    const z = neu(77), g = [neuesGedaechtnis('schwer'), neuesGedaechtnis('mittel')], alle: Eingabe[][] = []; for (const k of z.kaempfer) k.leben = 50;
    const a = kopiere(z);
    for (let i = 0; i < 6000; i++) { const e = g.map((q, k) => denke(z, k, TRAEGER, 3, q, W[k])); alle.push(e); rechneSchritt(z, e, TRAEGER, W); }
    let b = a; alle.forEach((e, i) => { if (i % 500 === 0) b = kopiere(b); rechneSchritt(b, e, TRAEGER, W); });
    expect(pruefsumme(b)).toBe(pruefsumme(z));
  });
});
