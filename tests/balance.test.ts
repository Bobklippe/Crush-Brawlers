import { describe, expect, it } from 'vitest';
// @ts-expect-error Werkzeug ohne Typen
import { modell, paare } from '../werkzeuge/balance/modell.mjs';
// @ts-expect-error Werkzeug ohne Typen
import { plane, vertreter } from '../werkzeuge/balance/plan.mjs';

const MODI: Record<string, number[]> = { duell: [0, 1], alle4: [0, 1, 2, 3], '2g2': [0, 0, 1, 1] };
let saat = 7;
const zufall = () => { saat = (Math.imul(saat, 1664525) + 1013904223) >>> 0; return saat / 4294967296; };
/** Künstliche Kämpfe: Die wahre Stärke ist bekannt, die Auswertung muss sie wiederfinden. */
function kaempfe(n: number, wahr: Record<string, number>, extra: Record<string, number> = {}, immer = '') {
  const F = Object.keys(wahr), E = [];
  for (let i = 0; i < n; i++) {
    const m = Object.keys(MODI)[i % 3]!, teams = MODI[m]!, a = i % 2 ? 'x' : 'y', w = teams.map(() => F[Math.floor(zufall() * F.length)]!);
    if (immer) w[i % w.length] = immer;
    const s = [0, 1, 2, 3].slice(0, Math.max(...teams) + 1).map((t) => { const l = w.filter((_, k) => teams[k] === t); return Math.exp(l.reduce((q, f) => q + wahr[f]! + (extra[f + a] ?? 0), 0) / l.length); });
    let r = zufall() * s.reduce((x, y) => x + y, 0), p = 0; while ((r -= s[p]!) > 0) p++;
    E.push({ a, m, w, p });
  }
  return E;
}

describe('Auswertung der Balance-Kämpfe', () => {
  it('findet bekannte Stärken wieder, auch eine viel zu starke Figur', () => {
    const s = modell(kaempfe(6000, { a: 1.6, b: 0, c: 0, d: -0.4 }, {}, 'a'), MODI), soll = (x: number) => 100 / (1 + Math.exp(-(x - 0.3)));
    expect(Math.abs(s('a').p - soll(1.6))).toBeLessThan(5);
    expect(Math.abs(s('d').p - soll(-0.4))).toBeLessThan(5);
  });
  it('findet heraus, dass eine Figur nur in einer Arena zu stark ist', () => {
    const s = modell(kaempfe(8000, { a: 0, b: 0, c: 0, d: 0 }, { ax: 1 }), MODI);
    expect(s('a', 'x').p).toBeGreaterThan(62);
    expect(Math.abs(s('a', 'y').p - 50)).toBeLessThan(6);
  });
  it('meldet bei gleich starken Figuren selten falschen Alarm', () => {
    let falsch = 0;
    for (let i = 0; i < 12; i++) { const s = modell(kaempfe(600, { a: 0, b: 0, c: 0, d: 0 }), MODI); for (const f of 'abcd') if (Math.abs(s(f).p - 50) > s(f).b) falsch++; }
    expect(falsch).toBeLessThan(8);
  });
  it('zählt Duelle richtig herum', () => {
    const [x] = paare(Array.from({ length: 90 }, () => ({ m: 'duell', a: 'x', w: ['b', 'a'], p: 0 })));
    expect(x.f).toBe('a');
    expect(x.p).toBeLessThan(10);
  });
});

describe('Voranalyse', () => {
  const T = { figuren: Object.fromEntries([['a', 0], ['b', 5], ['c', 50], ['d', 100]].map(([k, fern]) => [k, { name: k, heimat: 'dachgarten', fern }])), arenen: { dachgarten: { name: 'D', x: 0 }, turm: { name: 'T', x: 9 } } };
  const stand = () => ({ figuren: Object.fromEntries('abcd'.split('').map((f) => [f, { koerper: '1', 'spezial 0': '1', eiferDach: '1', steckt: '1' }])) as Record<string, Record<string, string>>, arenen: { dachgarten: '1', turm: '1' } as Record<string, string>, regeln: { spiel: '1', gefahr: '1' }, computer: { computer: '1' } });
  const fall = (aendere: (s: ReturnType<typeof stand>) => void) => { const neu = stand(), alt = stand(); aendere(alt); return plane(alt, neu, T, { dachgarten: 'eiferDach', turm: 'eiferTurm' }, MODI).laeufe; };
  it('prüft ohne Änderung nichts', () => expect(fall(() => {})).toEqual([]));
  it('prüft bei einer neuen Figur nur diese gegen die anderen', () => {
    const [l] = fall((s) => { delete s.figuren.a; });
    expect(l.fall).toBe('neue Figur');
    expect(l.wer).toEqual(['a']);
    expect(l.gegen).not.toContain('a');
  });
  it('prüft bei einer Arena alle Figuren, aber nur dort', () => {
    const [l] = fall((s) => { s.arenen.turm = '2'; });
    expect(l.wo).toEqual(['turm']);
    expect(l.wer).toHaveLength(4);
  });
  it('unterscheidet einen geänderten Angriff von einer Änderung am Computer', () => {
    expect(fall((s) => { s.figuren.b!['spezial 0'] = '2'; })[0].fall).toBe('Figur leicht geändert');
    expect(fall((s) => { s.figuren.b!.eiferDach = '2'; })[0].wo).toEqual(['dachgarten']);
  });
  it('lässt Einzelproben weg, wenn ohnehin alles geprüft wird', () => {
    expect(fall((s) => { s.figuren.b!['spezial 0'] = '2'; s.regeln.spiel = '2'; }).map((l: { fall: string }) => l.fall)).toEqual(['Kampfregeln']);
  });
  it('wählt möglichst verschiedene Vertreter', () => expect(vertreter(T.figuren, ['a', 'b', 'c', 'd'], 3, ['a'])).toEqual(['a', 'd', 'c']));
});
