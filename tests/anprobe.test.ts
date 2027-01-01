import { existsSync } from 'node:fs';
import { GRUNDSKINS } from '../src/grundskins';
import { CODE } from '../src/skins';
import { STILE, stilVon } from '../src/bild/spurstil';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ABSCHNITTE, alsText, ausText, leererSkin } from '../src/diashow/abschnitte';
import { alsCode, alsTeile, anprobe, ausCode, fertige, gebaut, mehrere, traegt, zeigt, zerlege } from '../src/diashow/anprobe';
import { PALETTEN, ZWEIFARBIG } from '../src/diashow/farbideen';
import { SAMMLUNGEN } from '../src/diashow/sammlung';
import { VORSCHLAEGE, ideen } from '../src/diashow/vorschlaege';
import { WIRKUNG } from '../src/diashow/wirkung';

/** Namen aller Netze im Modell, aus dem Kopf der GLB-Datei. */
const netze = (p: string): Set<string> => { const b = readFileSync(`public/${p}`), j = JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12))) as { nodes: { name?: string }[] }; return new Set(j.nodes.map((n) => n.name ?? '')); };

for (const s of SAMMLUNGEN) describe(`Anprobe ${s.name}`, () => {
  const da = netze(s.modell);
  it('zeigt jeden gebauten Vorschlag mit einem Teil, das es im Modell gibt', () => {
    for (const a of ABSCHNITTE) {
      if (a.id in WIRKUNG || !(a.id in VORSCHLAEGE[s.figur])) continue;
      ideen(s.figur, a.id).forEach((text, i) => {
        const g = gebaut(s.figur, a.id, i), wahl = anprobe(s, { ...leererSkin(), teile: { [a.id]: `${text}, etwas größer` } });
        if (!g) { expect(wahl).toEqual(anprobe(s, leererSkin())); return; }
        expect(wahl[g[0]]).toBe(g[1]);
        if (!['Farbe', 'Spur', 'Wurf', 'Strahl'].includes(g[0])) expect(da.has(`${g[0]}_${g[1]}`), `${g[0]}_${g[1]}`).toBe(true);
      });
    }
  });
  it('nimmt jedes Teil aus der Dia-Show, auch nach dem Weg durch die Wunschliste', () => {
    for (const a of ABSCHNITTE) for (const f of fertige(s, a.id)) {
      const skin = ausText(alsText(s.name, { ...leererSkin(), name: 'Test', teile: { [a.id]: `${f.text}, mit Schnee darauf` } })).skin;
      expect(anprobe(s, skin)[f.teil.netz]).toBe(f.buchstabe);
      expect(zerlege(s, a.id, skin.teile[a.id]!).rest).toBe('mit Schnee darauf');
    }
  });
  it('hat fünf Leuchtspuren, fünf Geschosse und fünf Super', () => { for (const was of ['Spur', 'Wurf', 'Strahl'] as const) { expect(STILE[s.figur][was].length).toBe(5); expect(stilVon(s.figur, was, 'idee4')).toBe(STILE[s.figur][was][4]); expect(stilVon(s.figur, was, 'idee5')).toBeNull(); expect(stilVon(s.figur, was, 'A')).toBeNull(); } });
  it('hat fünf Farbvorschläge', () => { expect((PALETTEN[s.figur] ?? ZWEIFARBIG[s.figur])?.length).toBe(5); for (const p of PALETTEN[s.figur] ?? []) expect(p.length).toBe(12); });
});

describe('eigene Skins', () => {
  it('Code und Text ergeben wieder genau dieselbe Mischung', () => {
    for (const s of SAMMLUNGEN) for (let n = 0; n < 40; n++) {
      const w = anprobe(s, leererSkin());
      s.teile.forEach((t, i) => { const b = Object.keys(t.varianten).filter((x) => x !== '0'); w[t.netz] = b[(n * (i + 3)) % b.length]!; });
      w.Spur = n % 6 ? `idee${n % 6 - 1}` : 'A'; w.Wurf = n % 5 ? `idee${n % 5}` : 'A'; w.Strahl = n % 4 ? `idee${n % 4}` : 'A';
      const code = alsCode(s, w);
      expect(code).toMatch(CODE);
      expect(ausCode(s, code)).toEqual(w);
      expect(anprobe(s, { ...leererSkin(), teile: alsTeile(s, w) })).toEqual(w);
    }
  });
  it('trägt mehrere Accessoires zugleich, aber nur eine Hose', () => {
    for (const s of SAMMLUNGEN) {
      if (!mehrere(s, 'extra')) continue;
      const r = s.figur === 'kai' ? 'IJ' : 'JL';      // Beepbob hat nur zwei Rückenteile, dazu Flügel
      const w = { ...anprobe(s, leererSkin()), Extra: 'IKM', Ruecken: r }, code = alsCode(s, w), t = alsTeile(s, w);
      expect(code).toBe(`Ruecken_${r}.Extra_IKM`);
      expect(ausCode(s, code)).toEqual(w);
      expect(ausCode(s, `Extra_MZKIIA.Ruecken_${[...r].reverse().join('')}`)).toEqual(w);
      expect(anprobe(s, { ...leererSkin(), teile: t })).toEqual(w);
      const z = zerlege(s, 'extra', `${t.extra!}, mit Glitzer`);
      expect(z.ideen).toEqual([0, 2, 4]); expect(z.rest).toBe('mit Glitzer');
      expect(traegt(w, 'Extra', 'K')).toBe(true); expect(traegt(w, 'Extra', 'J')).toBe(false);
      expect(mehrere(s, 'unter')).toBe(false); expect(ausCode(s, 'Unterteil_IJ')).toEqual(anprobe(s, leererSkin()));
    }
    expect(SAMMLUNGEN.filter((s) => mehrere(s, 'extra')).length).toBeGreaterThan(2);
  });
  it('zeigt bei jedem Helm und Gesicht von Beepbob genau einen Kopf', () => {
    const s = SAMMLUNGEN.find((x) => x.figur === 'kai')!, n = [...netze(s.modell)], teile = s.teile.map((t) => t.netz), v = (t: string) => Object.keys(s.teile.find((x) => x.netz === t)!.varianten);
    for (const Helm of v('Helm')) for (const Gesicht of v('Gesicht')) for (const Haare of v('Haare')) {
      const da = n.filter((x) => /^(Helm|Helmoffen|Gesicht|Klappe)_/.test(x) && zeigt('kai', { Helm, Gesicht, Haare }, teile, x)).sort().join();
      expect(da).toBe(Haare === 'L' ? 'Gesicht_I' : Haare === 'I' || Gesicht === 'I' ? `Gesicht_I,Helmoffen_${Helm},Klappe_I` : Gesicht === 'A' ? `Helm_${Helm}` : `Gesicht_${Gesicht},Helmoffen_${Helm}`);
    }
  });
  it('fremder Unsinn im Code lässt die Figur, wie sie ist', () => {
    for (const s of SAMMLUNGEN) for (const x of ['', 'Bart', 'Gibtsnicht_A', 'Gesicht_ZZ', 'Farbe_idee9', 'Gesicht_constructor', 'Spur_idee7', 'Wurf_B', '...__proto___A']) expect(ausCode(s, x)).toEqual(anprobe(s, leererSkin()));
  });
});

it('jeder Grundskin besteht aus Teilen, die es gibt', () => {
  for (const g of GRUNDSKINS) { const s = SAMMLUNGEN.find((x) => x.figur === g.figur)!; expect(alsCode(s, ausCode(s, g.code)), g.id).toBe(g.code); expect(existsSync(`public/skins/${g.id}.webp`)).toBe(true); }
});
