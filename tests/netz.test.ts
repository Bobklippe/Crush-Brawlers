import { describe, expect, it } from 'vitest';
import { Gleichlauf, NUR_SICHER } from '../src/netz/gleichlauf';
import { DACHGARTEN } from '../src/regeln/arena';
import { denke } from '../src/regeln/computer';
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
  const g = [0, 1].map((p) => new Gleichlauf(p as 0 | 1, 3, start, DACHGARTEN, WERTE));
  const sicher: Ereignis[][] = [[], []], sofort: Ereignis[][] = [[], []], gegeben: Eingabe[][] = [[], []];
  const unterwegs: { an: number; wann: number; p: Uint8Array }[] = [];
  const hirne = [neuesGedaechtnis('mittel'), neuesGedaechtnis('schwer')];
  let gewartet = 0, zeit = 0, weiteste = 0;
  for (; zeit < o.schritte * 3 && Math.min(g[0]!.schritt, g[1]!.schritt) < o.schritte; zeit++) {
    for (let i = unterwegs.length - 1; i >= 0; i--) if (unterwegs[i]!.wann <= zeit) { const u = unterwegs.splice(i, 1)[0]!; g[u.an]!.empfange(u.p); }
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
      if (zufall() >= o.verlust) unterwegs.push({ an: 1 - i, wann: zeit + 1 + o.laufzeit + Math.floor(zufall() * (o.schwankt + 1)), p: x.paket() });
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
      for (const [x, y] of [[a, b], [b, a]] as const) { y.empfange(x.paket()); y.berichtige(); }
      for (const x of [a, b]) {
        if (x.schritt > Math.min(r.gegeben[0]!.length, r.gegeben[1]!.length)) continue;
        expect(pruefsumme(x.jetzt)).toBe(pruefsumme(vergleich(r.gegeben, x.schritt).z));
      }
      const { alle } = vergleich(r.gegeben, 3900);
      for (const s of r.sicher) for (const art of ['treffer', 'hinaus', 'vorbei']) expect(Math.abs(zaehle(s, art) - zaehle(alle, art))).toBeLessThanOrEqual(3);
      expect(r.sofort.flat().some((e) => NUR_SICHER.has(e.art))).toBe(false);
      expect(r.weiteste).toBeLessThanOrEqual(26);
    });
  }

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
    for (let i = 0; i < 120; i++) { for (const [x, y] of [[a, b], [b, a]] as const) { x.berichtige(); if (x.kannVor) x.vor({ x: 0, y: 0, tasten: 0 }); y.empfange(x.paket()); } }
    expect(a.auseinander || b.auseinander).toBe(true);
  });

  it('übersteht kaputte und fremde Pakete', () => {
    const g = new Gleichlauf(0, 1, neuesSpiel(DACHGARTEN, 1, 2), DACHGARTEN, WERTE);
    const andere = new Gleichlauf(1, 2, neuesSpiel(DACHGARTEN, 1, 2), DACHGARTEN, WERTE).paket();
    expect([new Uint8Array(0), new Uint8Array(40), new Uint8Array(27).fill(255), andere].map((p) => g.empfange(p))).toEqual([false, false, false, false]);
    expect(g.jetzt.phase).toBe(Phase.Bereit);
  });
});
