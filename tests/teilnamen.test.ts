import { expect, it } from 'vitest';
import { ABSCHNITTE } from '../src/diashow/abschnitte';
import { fertige, gebaut } from '../src/diashow/anprobe';
import * as S from '../src/diashow/sammlung';
import { TEILNAMEN } from '../src/diashow/teilnamen';
import { ideen } from '../src/diashow/vorschlaege';

it('hat für jedes sichtbare Teil im Skin-Editor einen englischen Namen', () => {
  const fehlt = new Set<string>();
  let zahl = 0;
  for (const s of Object.values(S) as unknown[]) {
    const q = s as S.Sammlung;
    if (!q?.figur || !q.teile) continue;
    for (const a of ABSCHNITTE) {
      if (['leuchten', 'teilchen', 'treffer', 'super'].includes(a.id)) continue;
      for (const n of [...ideen(q.figur, a.id).filter((_, i) => gebaut(q.figur, a.id, i)), ...fertige(q, a.id).map((f) => f.name)]) { zahl++; if (!TEILNAMEN[n]) fehlt.add(n); }
    }
  }
  expect([...fehlt]).toEqual([]);
  expect(zahl).toBeGreaterThan(400);
});
