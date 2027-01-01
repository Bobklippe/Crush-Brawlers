import { describe, expect, it } from 'vitest';
import { loese, neuesLied, RASTER, baueTakt } from '../src/musikschau/satz';
import { inNoten } from '../src/musikschau/summen';
import { verstehe } from '../src/musikschau/wunsch';

describe('Musik-Editor, Wünsche sofort verstehen', () => {
  const probe = (t: string, z: Parameters<typeof verstehe>[2] = 'begleitung') => { const l = neuesLied(); return { l, aus: verstehe(t, l, z) }; };
  it('tauscht Instrumente, auch mit „statt“', () => {
    for (const [t, i] of [['statt Harfe lieber Ukulele', 'ukulele'], ['Ich hätte gern eine Ukulele statt der Harfe', 'ukulele'], ['mach da ein Klavier hin', 'klavier'], ['lieber eine verzerrte Gitarre', 'verzerrt'], ['nimm eine Gitarre', 'gitarre'], ['keine Harfe, lieber Streicher', 'streicher']] as const) expect(loese(probe(t).l, 'begleitung').instr, t).toBe(i);
    expect(loese(probe('mach einen 808 daraus', 'bass').l, 'bass').instr).toBe('acht');
    expect(loese(probe('elektronische Trommeln bitte', 'schlagzeug').l, 'schlagzeug').instr).toBe('elektro');
  });
  it('setzt Effekte, mehr, weniger und weg', () => {
    expect(loese(probe('da soll Hall drauf').l, 'begleitung').fx.hall![0]).toBeGreaterThan(18);
    expect(loese(probe('etwas Echo').l, 'begleitung').fx.echo).toBeTruthy();
    expect(loese(probe('weniger Hall').l, 'begleitung').fx.hall).toBeUndefined();
    expect(loese(probe('ohne Hall').l, 'begleitung').fx.hall).toBeUndefined();
  });
  it('mehrere Wünsche in einem Satz, andere Zeile, ganzes Lied', () => {
    const { l, aus } = probe('Ukulele, lauter und mehr Hall. Der Bass leiser. Zwei Halbtöne höher, Tempo 140');
    expect(aus.length).toBe(6);
    expect([loese(l, 'begleitung').instr, l.zeilen.begleitung.laut, l.zeilen.bass.laut, l.tonart, l.tempo]).toEqual(['ukulele', 82, 65, 2, 140]);
    expect(probe('das ganze Lied als Metal').l.genres).toEqual(['metal']);
    expect(probe('wie im Reggae').l.zeilen.begleitung.folgt).toBe('reggae');
  });
  it('Unklares bleibt unverändert und wird nicht geraten', () => {
    for (const t of ['bei Minute 1 gefällt mir der Wechsel nicht', 'das nervt', 'klingt irgendwie komisch', 'wie im Film']) { const { l, aus } = probe(t, 'antwort'); expect(aus, t).toEqual([]); expect(l).toEqual(neuesLied()); }
  });
});
describe('Musik-Editor, Summen', () => {
  it('macht aus gesummten Tönen die richtigen Noten, auch verstimmt und eine Oktave tiefer', () => {
    const rate = 44_100, tempo = 120, toene = [[52, 1], [55, 1], [57, 0.5], [59, 1.5], [55, 1], [52, 2]] as const, x = new Float32Array(Math.ceil(rate * 4.5));
    let t = 0.3;
    for (const [n, schlaege] of toene) {
      const d = schlaege * 0.5, f = 440 * 2 ** ((n + 0.3 - 69) / 12);
      for (let i = 0; i < (d - 0.05) * rate; i++) { const s = i / rate, huelle = Math.min(1, s / 0.03, (d - 0.05 - s) / 0.03), ph = 2 * Math.PI * f * s + 0.15 * Math.sin(2 * Math.PI * 5 * s); x[Math.round(t * rate) + i] = 0.25 * huelle * (Math.sin(ph) + 0.6 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph)); }
      t += d;
    }
    const aus = inNoten(x, rate, tempo, false, [4, 6, 7, 9, 11, 0, 2]);
    expect(aus.map((a) => a.n - aus[0]!.n)).toEqual([0, 3, 5, 7, 3, 0]);
    expect(aus.map((a) => a.t / RASTER)).toEqual([0, 1, 2, 2.5, 4, 5]);
    expect(aus[0]!.n % 12).toBe(4);
    const l = neuesLied('burgruine', 'klingentanz'); l.gesummt = { schlaege: 8, toene: aus.map((a) => [a.t, a.d, a.n]) }; l.zeilen.melodie.muster = 'gesummt';
    expect(baueTakt(l, 0, 0).filter((n) => n.zeile === 'melodie')).toHaveLength(4);
    expect(baueTakt(l, 3, 0).filter((n) => n.zeile === 'melodie')).toHaveLength(2);
  });
});
