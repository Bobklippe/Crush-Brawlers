import { describe, expect, it } from 'vitest';
import { ARTEN, GENRES, INSTRUMENTE, type ZeilenId } from '../src/musikschau/genres';
import { MELODIEN } from '../src/musikschau/melodien';
import { akkord, baueJubel, baueTakt, beuge, faden, loese, neuesLied, notenzahl, RASTER, setzeGenres, sperre, takt, tonartname, ZEILEN, type Teil } from '../src/musikschau/satz';
import TOENE from '../src/musikschau/toene.json';

const mitGenre = (m: string, ...g: string[]) => { const l = neuesLied('burgruine', m); setzeGenres(l, g); return l; };

describe('Musik-Editor, Notenbau', () => {
  it('Muster haben ganze Takte und nur bekannte Zeichen', () => {
    for (const g of GENRES) {
      const pruefe = (t: string, zeichen: RegExp) => { const z = t.replaceAll(' ', ''); expect(z.length % (g.r * g.ms), `${g.id}: ${t}`).toBe(0); expect(z, g.id).toMatch(zeichen); };
      for (const s of g.trommeln) for (const t of Object.values(s)) pruefe(t, /^[Xxo.]+$/);
      for (const t of g.bassmuster) pruefe(t, /^[135678a.-]+$/);
      for (const t of g.griffe) pruefe(t, /^[Xxm1234.-]+$/);
    }
  });
  it('Jedes genannte Instrument und jede Trommel gibt es als Ton', () => {
    const t = TOENE as unknown as Record<string, { satz?: Record<string, unknown>; toene?: unknown }>;
    for (const g of GENRES) {
      for (const i of [g.bass, g.begleitung, g.antwort[0], g.chor[0], g.melodie[0], g.hoehepunkt[0], g.belohnung]) expect(t[i]?.toene, `${g.id} ${i}`).toBeTruthy();
      for (const s of g.trommeln) for (const k of Object.keys(s)) expect(t[g.satz]?.satz?.[k], `${g.id} ${k}`).toBeTruthy();
      for (const [z, a] of [['melodie', g.melodie[1]], ['antwort', g.antwort[1]], ['chor', g.chor[1]], ['hoehepunkt', g.hoehepunkt[1]], ['uebergaenge', g.uebergang], ['geraeusche', g.geraeusch]] as [ZeilenId, string][]) expect(ARTEN[z]!.some(([x]) => x === a), `${g.id} ${z} ${a}`).toBe(true);
    }
    for (const gruppe of Object.values(INSTRUMENTE)) for (const [, l] of gruppe) for (const i of l) expect(t[i], i).toBeTruthy();
  });
  it('Jede Melodie in jedem Genre: alle Töne liegen im Takt, nichts fehlt, Melodie überlappt sich nicht', () => {
    const fehler: string[] = [];
    for (const m of MELODIEN) for (const g of GENRES) {
      const l = mitGenre(m.id, g.id), f = faden(l), name = `${m.id} ${g.id}`;
      expect(Number.isInteger(f.takte), name).toBe(true);
      for (const art of ['ruhig', 'wild'] as const) f[art].forEach((x, i) => { const v = f[art][i - 1]; if (x.d <= 0 || (v && x.t < v.t + v.d - 1e-6)) fehler.push(`${name} ${art} ${i}`); });
      const melodienoten = [...m.ablauf].reduce((s, a) => s + m.teile[a]!.ruhig.split(/[\s|]+/).filter((x) => /^[A-G]/.test(x)).length, 0);
      expect(f.ruhig.length, name).toBe(melodienoten);
      for (const teil of [0, 1, 2] as Teil[]) for (let n = 0; n < f.takte; n++) for (const x of baueTakt(l, n, teil)) if (!(x.t >= 0 && x.t < f.schlaege * RASTER && x.d > 0 && Number.isFinite(x.n) && x.v > 0 && x.v <= 1.1)) fehler.push(`${name} ${n} ${x.zeile} ${JSON.stringify(x)}`);
    }
    expect(fehler.slice(0, 5)).toEqual([]);
  });
  it('Die Melodie bleibt dieselbe, egal welches Genre', () => {
    for (const m of MELODIEN) { const toene = (g: string) => faden(mitGenre(m.id, g)).ruhig.map((x) => x.n).join(); for (const g of GENRES) expect(toene(g.id)).toBe(toene('original')); }
  });
  it('Auf der Eins passt die Melodie meist zum Akkord, auch in umgerechneten Takten', () => {
    for (const m of MELODIEN) for (const g of ['original', 'rock', 'walzer', 'jig', 'dnb']) {
      const f = faden(mitGenre(m.id, g));
      let passt = 0, alle = 0;
      for (const x of f.ruhig) if (x.t % (f.schlaege * RASTER) === 0) { const a = akkord(f.akkorde[x.t / RASTER]!), d = (x.n - a.grund + 120) % 12; alle++; if ([0, a.moll ? 3 : 4, 7].includes(d)) passt++; }
      expect(passt / alle, `${m.id} ${g}`).toBeGreaterThan(0.6);
    }
  });
  it('rechnet gerade und triolisch hin und zurück', () => {
    for (const p of [0, 8, 16, 24, 40]) expect(beuge(beuge(p, true, false), false, true)).toBeCloseTo(p);
    expect([0, 16, 24].map((p) => beuge(p, true, false))).toEqual([0, 12, 24]);
  });
  it('Antrieb bestimmt den Takt, höchstens drei Genres, Rollen getrennt', () => {
    const l = mitGenre('heimkehr', 'walzer', 'metal', 'house', 'pop');
    expect(l.genres).toHaveLength(3);
    expect(takt(l).schlaege).toBe(3);
    expect([loese(l, 'schlagzeug').genre.id, loese(l, 'begleitung').genre.id, loese(l, 'melodie').genre.id]).toEqual(['walzer', 'metal', 'house']);
    setzeGenres(l, l.genres, 1);
    expect(loese(l, 'schlagzeug').genre.id).toBe('metal');
  });
  it('Ein Schloss hält Muster, Instrument und Effekte beim Genrewechsel, die Lautstärke bleibt immer', () => {
    const l = mitGenre('heimkehr', 'rock');
    sperre(l, 'schlagzeug', true); l.zeilen.bass.laut = 33;
    const vorher = loese(l, 'schlagzeug');
    setzeGenres(l, ['techno']);
    const nachher = loese(l, 'schlagzeug');
    expect([nachher.instr, nachher.muster, nachher.fx]).toEqual([vorher.instr, vorher.muster, vorher.fx]);
    expect(loese(l, 'bass').instr).toBe('synthbass');
    expect(l.zeilen.bass.laut).toBe(33);
  });
  it('Eigener Takt je Zeile: ein Dreier über einem Vierer trifft sich nach zwölf Schlägen wieder', () => {
    const l = mitGenre('klingentanz', 'rock'), von = (x: typeof l, z: ZeilenId, n: number) => baueTakt(x, n, 1).filter((y) => y.zeile === z);
    l.zeilen.bass.takt = 3;
    const muster = (n: number) => von(l, 'bass', n).map((x) => x.t).join();
    expect(muster(0)).toBe(muster(3));
    expect(von(l, 'schlagzeug', 0)).toEqual(von(mitGenre('klingentanz', 'rock'), 'schlagzeug', 0));
  });
  it('nennt die Tonart wie Musiker', () => {
    const l = neuesLied(); expect(tonartname(l)).toBe('Em');
    for (const [t, n] of [[2, 'F♯m'], [-6, 'B♭m'], [12, 'Em']] as const) { l.tonart = t; expect(tonartname(l)).toBe(n); }
  });
  it('Belohnung und Ruhe', () => {
    for (const m of MELODIEN) expect(baueJubel(neuesLied('burgruine', m.id)).length).toBeGreaterThan(8);
    const l = neuesLied(); for (const z of ZEILEN) l.zeilen[z].staerke = [0, 0, 0];
    expect(baueTakt(l, 0, 2)).toEqual([]);
  });
  it('Neue Melodien liegen tiefer als das alte Lied', () => {
    const wert = (id: string) => { const n = faden(neuesLied('burgruine', id)).ruhig.map((x) => x.n); return { hoch: n.filter((x) => x >= notenzahl('G5')).length / n.length, sprung: n.slice(1).filter((x, i) => Math.abs(x - n[i]!) > 4).length / (n.length - 1) }; };
    const alt = wert('reigen');
    for (const m of MELODIEN) { const w = wert(m.id); if (process.env.ALLES) console.log(m.id, `hoch ${Math.round(w.hoch * 100)} %, Sprünge ${Math.round(w.sprung * 100)} %`); if (m.id !== 'reigen') expect(w.hoch).toBeLessThan(alt.hoch); }
  });
});
