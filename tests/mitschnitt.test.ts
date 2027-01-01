import { describe, expect, it } from 'vitest';
import { Band } from '../src/arenaschau/band';
import type { Wahl } from '../src/einstellungen';
import { entpacke, type Kampf, packe, Schreiber } from '../src/mitschnitt';
import { ARENEN, type ArenaName } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { beobachte, neuesGedaechtnis } from '../src/regeln/lernen';
import { kopiere, neuesSpiel, pruefsumme, rechneSchritt, type Zustand } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

/** Ein Kampf zwischen Computern, mitgeschrieben wie im Spiel. Mittendrin stellt jemand „Kombos immer“ um. */
function kaempfe(ort: ArenaName, figuren: Wahl[], teams?: number[], schritte = 4000): { film: Kampf; staende: Zustand[] } {
  const arena = ARENEN[ort], werte = figuren.map((f) => FIGUREN[f]), regeln = { leben: 3, wind: true, haerte: 2, ...(teams ? { teams } : {}) }, z = neuesSpiel(arena, 4711, figuren.length, regeln), koepfe = figuren.map(() => neuesGedaechtnis('schwer'));
  const s = new Schreiber({ id: 1, ort, figuren, namen: [], farben: figuren.map((_, i) => i), kleider: figuren.map(() => 0), skins: figuren.map((_, i) => (i ? '' : 'a1.b2')), start: 4711, regeln }), staende: Zustand[] = [];
  while (!s.fertig && z.schritt < schritte) {
    z.kombosImmer = z.schritt > 900 ? 1 : 0;
    staende.push(kopiere(z));
    const e = figuren.map((_, i) => denke(z, i, arena, 3 + i, koepfe[i], werte[i], werte));
    s.schritt(z.schritt, e, z);
    const was = rechneSchritt(z, e, arena, werte);
    koepfe.forEach((g, i) => beobachte(g, z, was, i));
    if (was.some((x) => x.art === 'vorbei')) s.entschieden();
  }
  return { film: s.kampf()!, staende };
}

describe('Mitschnitt für den Rückblick', () => {
  for (const [ort, figuren, teams] of [['burgruine', ['sojina', 'kai']], ['leuchtturm', ['adnaya', 'onno', 'tilda', 'kai'], [0, 0, 1, 1]], ['traeger', ['tilda', 'adnaya', 'sojina']]] as [ArenaName, Wahl[], number[]?][])
    it(`zeigt den Kampf genau wie gespielt: ${ort}, ${figuren.length} Kämpfer`, async () => {
      const { film, staende } = kaempfe(ort, figuren, teams), datei = await packe(film), band = new Band(ort, figuren, [], await entpacke(datei));
      expect(band.film!.skins[0]).toBe('a1.b2');
      expect(band.stimmt).toBe(true);
      expect(band.laenge).toBe(staende.length);
      // Kreuz und quer springen wie mit dem Zeitbalken
      for (const s of [staende.length - 1, 7, 1800, 901, 950, 300]) if (staende[s]) expect({ ...band.bei(s), kombosImmer: 0 }).toEqual({ ...staende[s]!, kombosImmer: 0 });
      expect(datei.size).toBeLessThan(60_000);
    });
  it('merkt, wenn sich die Regeln seitdem geändert haben', () => {
    const { film } = kaempfe('dachgarten', ['tilda', 'onno'], undefined, 1200);
    expect(new Band('dachgarten', film.figuren, [], { ...film, pruef: [film.pruef[0], film.pruef[1] ^ 1] }).stimmt).toBe(false);
  });
  it('merkt sich Rauswürfe für den Zeitbalken und nimmt keine kaputte Datei', async () => {
    const { film } = kaempfe('dachgarten', ['tilda', 'onno'], undefined, 9000);
    expect(new Band('dachgarten', film.figuren, [], film).marken.some((m) => m.art === 'hinaus')).toBe(true);
    await expect(packe({ ...film, figuren: ['tilda', 'niemand' as Wahl] }).then(entpacke)).rejects.toThrow();
    await expect(packe({ ...film, skins: ['<b>', ''] }).then(entpacke)).rejects.toThrow();
    await expect(packe({ ...film, ringe: [1] }).then(entpacke)).rejects.toThrow();
    expect((await entpacke(await packe({ ...film, ringe: [7, 1] }))).ringe).toEqual([7, 1]);
    await expect(packe({ ...film, laenge: film.laenge + 1 }).then(entpacke)).rejects.toThrow();
  });
  it('hebt nichts auf, was kein Kampf war', () => {
    const s = new Schreiber({ id: 1, ort: 'dachgarten', figuren: ['tilda', 'onno'], namen: [], farben: [0, 1], kleider: [0, 0], skins: ['', ''], start: 1, regeln: {} });
    const z = neuesSpiel(ARENEN.dachgarten, 1, 2);
    for (let i = 0; i < 60; i++) s.schritt(i, [], z);
    expect(s.kampf()).toBeNull();
    expect(pruefsumme(z)).toBeTypeOf('number');
  });
});
