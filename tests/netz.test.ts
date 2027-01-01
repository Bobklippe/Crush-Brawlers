import { describe, expect, it } from 'vitest';
import { Gleichlauf, NUR_SICHER } from '../src/netz/gleichlauf';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
import { Band } from '../src/arenaschau/band';
import { Schreiber } from '../src/mitschnitt';
import { neuesGedaechtnis } from '../src/regeln/lernen';
import { neuesSpiel, Phase, pruefsumme, rechneSchritt, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN } from '../src/regeln/werte';

const WERTE = [FIGUREN.tilda, FIGUREN.onno];
const zaehle = (l: Ereignis[], art: string) => l.filter((e) => e.art === art).length;

/** Zwei Geräte an einem nachgestellten Netz: Laufzeit und Schwankung in Schritten, Verlust als Anteil. */
function spiele(o: { laufzeit: number; schwankt: number; verlust: number; schritte: number; saat: number; langsam?: number; aussetzer?: [number, number] }) {
  let s = o.saat;
  const zufall = () => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  const start = neuesSpiel(DACHGARTEN, 77, 2);
  const g = [0, 1].map((p) => new Gleichlauf(p, 3, start, DACHGARTEN, WERTE));
  const sicher: Ereignis[][] = [[], []], sofort: Ereignis[][] = [[], []], gegeben: Eingabe[][] = [[], []];
  const unterwegs: { an: number; wann: number; p: Uint8Array }[] = [];
  const hirne = [neuesGedaechtnis('mittel'), neuesGedaechtnis('schwer')];
  let gewartet = 0, zeit = 0, weiteste = 0;
  for (; zeit < o.schritte * 3 && Math.min(g[0]!.schritt, g[1]!.schritt) < o.schritte; zeit++) {
    for (let i = unterwegs.length - 1; i >= 0; i--) if (unterwegs[i]!.wann <= zeit) { const u = unterwegs.splice(i, 1)[0]!; g[u.an]!.empfange(1 - u.an, u.p); }
    g.forEach((x, i) => {
      if (i === 1 && o.langsam && zeit % o.langsam === 0) return;          // dieses Gerät ruckelt
      if (i === 1 && o.aussetzer && zeit >= o.aussetzer[0] && zeit < o.aussetzer[1]) return;
      const m = x.berichtige();
      sofort[i]!.push(...m.sofort); sicher[i]!.push(...m.sicher);
      if (x.kannVor) {
        const e = denke(x.jetzt, i, DACHGARTEN, 5 + i, hirne[i]!, WERTE[i]!);
        gegeben[i]!.push(e);
        sofort[i]!.push(...x.vor(e));
      } else gewartet++;
      if (zufall() >= o.verlust) unterwegs.push({ an: 1 - i, wann: zeit + 1 + o.laufzeit + Math.floor(zufall() * (o.schwankt + 1)), p: x.paket(1 - i) });
    });
    weiteste = Math.max(weiteste, Math.abs(g[0]!.schritt - g[1]!.schritt));
  }
  return { g, sicher, sofort, gegeben, gewartet, zeit, weiteste };
}

/** Dasselbe Spiel ohne Netz, mit den wirklich gegebenen Eingaben. */
function vergleich(gegeben: Eingabe[][], schritte: number) {
  const z = neuesSpiel(DACHGARTEN, 77, 2), alle: Ereignis[] = [], leer = { x: 0, y: 0, tasten: 0 };
  for (let i = 0; i < schritte; i++) alle.push(...rechneSchritt(z, gegeben.map((l) => (i < 2 ? leer : l[i - 2]!)), DACHGARTEN, WERTE));
  return { z, alle };
}

describe('Online im Gleichlauf', () => {
  for (const [name, o] of Object.entries({
    'gute Leitung': { laufzeit: 1, schwankt: 0, verlust: 0 },
    'Handynetz mit Schwankungen und Verlust': { laufzeit: 3, schwankt: 4, verlust: 0.15 },
    'ein Gerät ruckelt': { laufzeit: 2, schwankt: 2, verlust: 0.05, langsam: 9 },
    'kurzer Aussetzer von vier Sekunden': { laufzeit: 2, schwankt: 1, verlust: 0.02, aussetzer: [600, 800] as [number, number] },
  })) {
    it(`bleibt genau gleich: ${name}`, () => {
      const r = spiele({ ...o, schritte: 4000, saat: 11 });
      const [a, b] = r.g as [Gleichlauf, Gleichlauf];
      expect(Math.min(a.schritt, b.schritt)).toBeGreaterThanOrEqual(4000);
      expect([a.auseinander, b.auseinander]).toEqual([false, false]);
      // Alles nachliefern, dann muss der Stand dem Spiel ohne Netz entsprechen
      for (const [x, y, i] of [[a, b, 0], [b, a, 1]] as const) { y.empfange(i, x.paket(1 - i)); y.berichtige(); }
      for (const x of [a, b]) {
        if (x.schritt > Math.min(r.gegeben[0]!.length, r.gegeben[1]!.length)) continue;
        expect(pruefsumme(x.jetzt)).toBe(pruefsumme(vergleich(r.gegeben, x.schritt).z));
      }
      // Die Geräte stehen am Ende nicht im selben Schritt: Erlaubt ist, was in dieser Zeit wirklich passiert ist
      const { alle } = vergleich(r.gegeben, 3900), frueh = vergleich(r.gegeben, 3800).alle, spaet = vergleich(r.gegeben, Math.max(a.schritt, b.schritt)).alle;
      for (const s of r.sicher) for (const art of ['treffer', 'hinaus', 'vorbei']) expect(Math.abs(zaehle(s, art) - zaehle(alle, art)), art).toBeLessThanOrEqual(3 + zaehle(spaet, art) - zaehle(frueh, art));
      expect(r.sofort.flat().some((e) => NUR_SICHER.has(e.art))).toBe(false);
      expect(r.weiteste).toBeLessThanOrEqual(26);
    });
  }

  it('wer schon beim Herunterzählen geht, scheidet mit dem Startschuss aus', () => {
    const g = new Gleichlauf(0, 3, neuesSpiel(DACHGARTEN, 77, 2), DACHGARTEN, WERTE);
    for (let i = 0; i < 5; i++) g.vor({ x: 0, y: 0, tasten: 0 });
    expect(g.scheide(g.schliesseAus(1)!)).toBe(true);
    for (let i = 0; i < 400; i++) { g.berichtige(); g.vor({ x: 0, y: 0, tasten: 0 }); }
    expect(g.jetzt.kaempfer.map((k) => k.leben)).toEqual([3, 0]);
    expect(g.jetzt.phase).toBe(Phase.Vorbei);
  });

  it('schreibt trotz Berichtigungen den wirklichen Kampf mit', () => {
    let s = 9;
    const zufall = () => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return s / 0x7fffffff; }, start = neuesSpiel(DACHGARTEN, 77, 2);
    const g = [0, 1].map((p) => new Gleichlauf(p, 3, start, DACHGARTEN, WERTE)), hirne = [neuesGedaechtnis('mittel'), neuesGedaechtnis('schwer')], post: { an: number; wann: number; p: Uint8Array }[] = [];
    const schreiber = g.map(() => new Schreiber({ id: 1, ort: 'dachgarten', figuren: ['tilda', 'onno'], namen: [], farben: [0, 1], kleider: [0, 0], skins: ['', ''], start: 77, regeln: {} }));
    g.forEach((x, i) => { x.fest = (n, e, z) => schreiber[i]!.schritt(n, e, z); });
    for (let zeit = 0; zeit < 2600; zeit++) {
      for (let i = post.length - 1; i >= 0; i--) if (post[i]!.wann <= zeit) { const u = post.splice(i, 1)[0]!; g[u.an]!.empfange(1 - u.an, u.p); }
      // Nach einer Weile geht einer, das ändert schon gerechnete Schritte
      if (zeit === 2000) g[0]!.scheide(g[0]!.schliesseAus(1)!);
      g.forEach((x, i) => {
        if (i && zeit >= 2000) return;
        x.berichtige();
        if (x.kannVor) x.vor(denke(x.jetzt, i, DACHGARTEN, 5 + i, hirne[i]!, WERTE[i]!));
        if (zufall() > 0.1) post.push({ an: 1 - i, wann: zeit + 2 + Math.floor(zufall() * 5), p: x.paket(1 - i) });
      });
    }
    for (const x of schreiber) { const k = x.kampf()!; expect(new Band('dachgarten', k.figuren, [], k).stimmt).toBe(true); expect(k.laenge).toBeGreaterThan(1500); }
  });

  it('zeigt Treffer trotz Berichtigungen nicht ständig doppelt', () => {
    const r = spiele({ laufzeit: 3, schwankt: 3, verlust: 0.1, schritte: 4000, saat: 4 });
    const echt = zaehle(r.sicher[0]!, 'treffer');
    expect(echt).toBeGreaterThan(5);
    expect(zaehle(r.sofort[0]!, 'treffer')).toBeLessThanOrEqual(Math.ceil(echt * 1.5));
    expect(zaehle(r.sofort[0]!, 'treffer')).toBeGreaterThanOrEqual(echt - 2);
  });

  it('merkt, wenn die Spielstände auseinanderlaufen', () => {
    const start = neuesSpiel(DACHGARTEN, 77, 2), anders = neuesSpiel(DACHGARTEN, 78, 2);
    const a = new Gleichlauf(0, 1, start, DACHGARTEN, WERTE), b = new Gleichlauf(1, 1, anders, DACHGARTEN, WERTE);
    for (let i = 0; i < 120; i++) { for (const [x, y, n] of [[a, b, 0], [b, a, 1]] as const) { x.berichtige(); if (x.kannVor) x.vor({ x: 0, y: 0, tasten: 0 }); y.empfange(n, x.paket(1 - n)); } }
    expect(a.auseinander || b.auseinander).toBe(true);
  });

  it('übersteht kaputte und fremde Pakete', () => {
    const g = new Gleichlauf(0, 1, neuesSpiel(DACHGARTEN, 1, 2), DACHGARTEN, WERTE);
    const andere = new Gleichlauf(1, 2, neuesSpiel(DACHGARTEN, 1, 2), DACHGARTEN, WERTE).paket(0);
    expect([new Uint8Array(0), new Uint8Array(40), new Uint8Array(27).fill(255), andere].map((p) => g.empfange(1, p))).toEqual([false, false, false, false]);
    expect(g.jetzt.phase).toBe(Phase.Bereit);
  });

  /** Viele Geräte. `geht`: Diese verschwinden beim angegebenen Zeitpunkt, der erste Verbliebene legt das Ausscheiden fest. */
  function viele(o: { n: number; schritte: number; saat: number; geht?: Record<number, number>; teams?: number[] }) {
    let s = o.saat;
    const zufall = () => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    const werte = Array.from({ length: o.n }, (_, i) => WERTE[i % 2]!), start = neuesSpiel(DACHGARTEN, 5, o.n, { teams: o.teams, leben: 5 });
    const g = werte.map((_, p) => new Gleichlauf(p, 9, start, DACHGARTEN, werte)), sicher = werte.map((): Ereignis[] => []);
    const unterwegs: { an: number; wann: number; tu: () => void }[] = [], hirne = werte.map(() => neuesGedaechtnis('mittel'));
    const da = (i: number, zeit: number) => zeit < (o.geht?.[i] ?? Infinity);
    for (let zeit = 0; zeit < o.schritte * 3; zeit++) {
      const lebt = g.map((_, i) => i).filter((i) => da(i, zeit));
      if (Math.min(...lebt.map((i) => g[i]!.schritt)) >= o.schritte) break;
      for (let i = unterwegs.length - 1; i >= 0; i--) if (unterwegs[i]!.wann <= zeit) { const u = unterwegs.splice(i, 1)[0]!; if (da(u.an, zeit)) u.tu(); }
      for (const [w, t] of Object.entries(o.geht ?? {})) if (zeit === t + 60) {
        const x = g[lebt[0]!]!.schliesseAus(Number(w))!;
        for (const i of lebt) unterwegs.push({ an: i, wann: zeit + 1 + Math.floor(zufall() * 25), tu: () => { expect(g[i]!.scheide(x)).toBe(true); } });
      }
      for (const i of lebt) {
        const x = g[i]!, m = x.berichtige();
        sicher[i]!.push(...m.sicher);
        if (x.kannVor) x.vor(denke(x.jetzt, i, DACHGARTEN, 5 + i, hirne[i]!, werte[i]!));
        for (const an of g.keys()) if (an !== i && zufall() > 0.08) { const p = x.paket(an); unterwegs.push({ an, wann: zeit + 1 + Math.floor(zufall() * 5), tu: () => { g[an]!.empfange(i, p); } }); }
      }
    }
    return { g, sicher };
  }

  it('hält sechs Geräte gleich', () => {
    const { g, sicher } = viele({ n: 6, schritte: 1500, saat: 3 });
    expect(g.map((x) => x.auseinander)).toEqual(g.map(() => false));
    expect(Math.min(...g.map((x) => x.schritt))).toBeGreaterThanOrEqual(1500);
    expect(zaehle(sicher[0]!, 'treffer')).toBeGreaterThan(20);
  });

  for (const [n, geht] of [[2, { 1: 500 }], [3, { 0: 400 }], [5, { 2: 300, 4: 420 }]] as [number, Record<number, number>][]) {
    it(`von ${n} gehen ${Object.keys(geht).length}: Die anderen bleiben gleich`, () => {
      const { g, sicher } = viele({ n, schritte: 1600, saat: 21 + n, geht }), rest = g.map((_, i) => i).filter((i) => !(i in geht));
      for (const i of rest) {
        expect(g[i]!.auseinander).toBe(false);
        expect(g[i]!.schritt).toBeGreaterThanOrEqual(1600);
        for (const w of Object.keys(geht)) expect(g[i]!.jetzt.kaempfer[Number(w)]!.leben).toBe(0);
      }
      const zahl = (i: number) => ['treffer', 'hinaus', 'vorbei'].map((a) => zaehle(sicher[i]!, a));
      for (const i of rest) zahl(i).forEach((z, j) => expect(Math.abs(z - zahl(rest[0]!)[j]!)).toBeLessThanOrEqual(3));
      if (rest.length === 1) expect(g[rest[0]!]!.jetzt.sieger).toBe(rest[0]);
    });
  }
});

describe('Teams', () => {
  it('Verbündete treffen sich nicht, und das letzte Team gewinnt', () => {
    const werte = [0, 1, 2, 3].map((i) => WERTE[i % 2]!), z = neuesSpiel(DACHGARTEN, 9, 4, { teams: [0, 0, 1, 1], leben: 1 }), hirne = werte.map(() => neuesGedaechtnis('mittel'));
    const alle: Ereignis[] = [];
    for (let i = 0; i < 20000 && z.phase !== Phase.Vorbei; i++) alle.push(...rechneSchritt(z, werte.map((w, n) => denke(z, n, DACHGARTEN, 3 + n, hirne[n]!, w)), DACHGARTEN, werte));
    expect(z.phase).toBe(Phase.Vorbei);
    const t = alle.filter((e) => e.art === 'treffer');
    expect(t.length).toBeGreaterThan(5);
    expect(t.some((e) => e.art === 'treffer' && z.teams[e.von] === z.teams[e.wer])).toBe(false);
    expect(z.kaempfer.every((k, i) => k.leben <= 0 || z.teams[i] === z.teams[z.sieger])).toBe(true);
  });
});
