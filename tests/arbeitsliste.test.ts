import { describe, expect, it } from 'vitest';
import { gruppiere, ordne, stichwort, vorWieLange, type Arbeitspunkt } from '../src/arbeitsliste';

const P: Arbeitspunkt[] = [
  { de: 'Heiler', en: 'Healer', mehrDe: 'Hilft dem Team', mehrEn: 'Helps the team', art: 'idee', kam: 1 },
  { de: 'Rückblick', en: 'Replay', art: 'umbau', kam: 3, dauer: { von: 60, bis: 180, seit: 0 } },
  { de: 'Regen', en: 'Rain', art: 'umbau', kam: 2, dauer: { von: 10, bis: 20, seit: 0 } },
  { de: 'Hund', en: 'Dog', art: 'idee', kam: 0 },
];
const namen = (suche: string, o: Parameters<typeof ordne>[2], s: 'de' | 'en' = 'de') => ordne(P, suche, o, s).map((p) => p.en);
describe('Liste unter „In Bearbeitung“', () => {
  it('sortiert nach Zeitpunkt, Art und Dauer', () => {
    expect(namen('', 'zeit')).toEqual(['Dog', 'Healer', 'Rain', 'Replay']);
    expect(namen('', 'art')).toEqual(['Rain', 'Replay', 'Dog', 'Healer']);
    expect(namen('', 'dauer')).toEqual(['Rain', 'Replay', 'Dog', 'Healer']);
  });
  it('sortiert auch andersherum, ohne Schätzung bleibt am Ende', () => {
    expect(namen('', 'zeitab')).toEqual(['Replay', 'Rain', 'Healer', 'Dog']);
    expect(namen('', 'artab')).toEqual(['Dog', 'Healer', 'Rain', 'Replay']);
    expect(namen('', 'dauerab')).toEqual(['Replay', 'Rain', 'Dog', 'Healer']);
  });
  it('Angeheftetes steht bei jeder Ordnung oben, darunter gilt die Ordnung', () => {
    const p = P.map((x) => ({ ...x, fest: x.en === 'Healer' || x.en === 'Replay' }));
    expect(ordne(p, '', 'zeit', 'de').map((x) => x.en)).toEqual(['Healer', 'Replay', 'Dog', 'Rain']);
    expect(ordne(p, '', 'zeitab', 'de').map((x) => x.en)).toEqual(['Replay', 'Healer', 'Rain', 'Dog']);
  });
  it('sucht in Zeile und Langform der gezeigten Sprache, Groß und Klein egal', () => {
    expect(namen('RÜCK', 'zeit')).toEqual(['Replay']);
    expect(namen('team  heiler', 'zeit')).toEqual(['Healer']);
    expect(namen('team heiler', 'zeit', 'en')).toEqual([]);
  });
});

describe('Feld „Jetzt gerade“', () => {
  it('sagt, wie lange eine Meldung her ist', () => {
    const m = 60_000;
    expect([0, 59_000, 5 * m, 125 * m, 50 * 60 * m].map((t) => vorWieLange(0, 'de', t))).toEqual(['gerade eben', 'gerade eben', 'vor 5 Minuten', 'vor 2 Stunden', 'vor 2 Tagen']);
    expect(vorWieLange(10, 'en', 0)).toBe('just now');
  });
});

describe('Überzeilen', () => {
  const alle: Arbeitspunkt[] = [...P, { de: 'Wichtig', en: 'Important', art: 'umbau', fest: true }];
  it('trennt Fortschritt und Ideen, Angeheftetes steht frei', () => {
    const g = gruppiere(ordne(alle, '', 'zeit', 'de'), 'zeit');
    expect(g.frei.map((p) => p.de)).toEqual(['Wichtig']);
    expect(g.gruppen.map((x) => [x.art, x.punkte.map((p) => p.de)])).toEqual([['umbau', ['Regen', 'Rückblick']], ['idee', ['Hund', 'Heiler']]]);
    expect(gruppiere(alle, 'artab').gruppen[0]!.art).toBe('idee');
    expect(gruppiere([P[0]!], 'zeit').gruppen).toHaveLength(1);
  });
  it('kürzt auf ein Stichwort', () => {
    expect(['Neu: 20 eigene Würfe', 'Henji: Junge, der schießt', 'Heiler'].map(stichwort)).toEqual(['20 eigene Würfe', 'Henji', 'Heiler']);
  });
});
