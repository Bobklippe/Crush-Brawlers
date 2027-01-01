/**
 * Selbst zusammengestellte Skins, jeder Spieler hat zehn Plätze je Figur. Sie liegen in der Datenbank des Browsers und, wenn man
 * angemeldet ist, auch im Konto (`gleicheAb`). So sind sie nach dem Neuinstallieren und auf anderen Geräten wieder da.
 * Der Code sagt, was anders ist als im Spiel: `Netz_Buchstabe`, mit Punkten getrennt. Nur er geht online an die anderen.
 */
import { grundbild, grundskinsVon } from './grundskins';
import { aendere, einstellungen, type Wahl } from './einstellungen';
import { konto } from './netz/konto';

export interface EigenerSkin {
  id: string; figur: Wahl; name: string; thema: string; nach: string;
  /** Auswahl und eigene Worte je Abschnitt, wie im Editor. */
  teile: Record<string, string>;
  code: string;
  /** Kleines Bild als Data-URL. */
  bild: string; zeit: number;
  /** Zu welchem Konto er gehört, siehe `konto.kennung`. Fehlt bei Skins, die ohne Anmeldung entstanden sind. */
  wer?: string;
  /** Gelöscht. Der leere Eintrag bleibt, damit ihn kein anderes Gerät zurückbringt. */
  weg?: boolean;
}
/** So viele eigene Skins speichert jeder Spieler je Figur. Der Clan der Entwickler darf mehr. */
export const PLAETZE = 10;
export const CODE = /^[A-Za-z0-9_.]{0,240}$/;

function mit<T>(art: IDBTransactionMode, f: (l: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((gut, schlecht) => {
    const auf = indexedDB.open('crush-skins', 1);
    auf.onupgradeneeded = () => { auf.result.createObjectStore('skins', { keyPath: 'id' }); };
    auf.onerror = () => schlecht(auf.error);
    auf.onsuccess = () => {
      const db = auf.result, t = db.transaction('skins', art), r = f(t.objectStore('skins'));
      t.oncomplete = () => { db.close(); gut(r.result); };
      t.onerror = t.onabort = () => { db.close(); schlecht(t.error); };
    };
  });
}
const alle = () => mit('readonly', (l) => l.getAll() as IDBRequest<EigenerSkin[]>);
const einer = (id: string) => mit('readonly', (l) => l.get(id) as IDBRequest<EigenerSkin | undefined>);
/** Angemeldet sieht man nur die eigenen und die noch keinem Konto gehören, sonst alle auf diesem Gerät. */
const meiner = (s: EigenerSkin) => !konto.angemeldet || !s.wer || s.wer === konto.kennung;
/** Alle Skins einer Figur, der neueste zuerst. */
export async function skinsVon(figur: Wahl): Promise<EigenerSkin[]> {
  try { return (await alle()).filter((s) => s.figur === figur && !s.weg && meiner(s)).sort((a, b) => b.zeit - a.zeit); } catch { return []; }
}
export async function speichereSkin(s: EigenerSkin): Promise<void> {
  const alt = await einer(s.id);
  await mit('readwrite', (l) => l.put({ ...s, zeit: Math.max(s.zeit, (alt?.zeit ?? 0) + 1), wer: konto.kennung || alt?.wer }));
  // Wer ihn gerade trägt, trägt ab jetzt die neue Fassung
  if (einstellungen.skin[s.figur]?.id === s.id) trage(s.figur, s);
}
export async function loescheSkin(s: EigenerSkin): Promise<void> {
  const wer = konto.kennung || s.wer;
  await mit('readwrite', (l) => (wer ? l.put({ id: s.id, figur: s.figur, name: '', thema: '', nach: '', teile: {}, code: '', bild: '', zeit: Math.max(Date.now(), s.zeit + 1), wer, weg: true }) : l.delete(s.id)) as IDBRequest<unknown>);
  if (einstellungen.skin[s.figur]?.id === s.id) trage(s.figur, null);
}
let lauf: Promise<boolean> | null = null, nochmal = false;
/** Gleicht die Skins mit dem Konto ab, in beide Richtungen, die neuere Fassung gilt. Gibt zurück, ob jetzt alles gesichert ist. */
export function gleicheAb(): Promise<boolean> {
  if (!konto.angemeldet) return Promise.resolve(false);
  if (lauf) { nochmal = true; return lauf; }
  lauf = (async () => {
    try { let gut: boolean; do { nochmal = false; gut = await abgleich(); } while (nochmal); return gut; } catch { return false; } finally { lauf = null; }
  })();
  return lauf;
}
async function abgleich(): Promise<boolean> {
  const wer = konto.kennung;
  let gut = true, neues = false;
  for (let runde = 0; runde < 30; runde++) {
    const hier = (await alle()).filter(meiner), a = await konto.skinstand(hier.map((s) => [s.id, s.zeit]));
    if (konto.kennung !== wer) return false;
    for (const s of a.neu) neues = await uebernimm({ ...s, wer }) || neues;
    for (const [id, zeit] of a.weg) { const s = hier.find((x) => x.id === id); if (s) neues = await uebernimm({ ...s, name: '', thema: '', teile: {}, code: '', bild: '', zeit, wer, weg: true }) || neues; }
    if (!runde) for (const id of a.fehlt) {
      const s = hier.find((x) => x.id === id)!;
      // Einer, den der Server nicht will, hält die anderen nicht auf
      try { await konto.legeSkin(s); } catch (f) { gut = false; if ((f as { grund?: string }).grund !== 'eingabe') throw f; continue; }
      if (!s.wer) { const jetzt = await einer(id); if (jetzt && !jetzt.wer) await mit('readwrite', (l) => l.put({ ...jetzt, wer })); }
    }
    if (!a.mehr) break;
  }
  if (neues) window.dispatchEvent(new Event('skins-neu'));
  return gut;
}
/** Nimmt eine Fassung aus dem Konto, außer hier wurde inzwischen eine neuere gespeichert. */
async function uebernimm(s: EigenerSkin): Promise<boolean> {
  if (((await einer(s.id))?.zeit ?? -1) >= s.zeit) return false;
  await mit('readwrite', (l) => l.put(s));
  if (einstellungen.skin[s.figur]?.id === s.id) trage(s.figur, s.weg ? null : s);
  return true;
}
/** Das Konto wurde gelöscht: Die Skins auf diesem Gerät bleiben und gehören keinem Konto mehr. */
export async function gibSkinsFrei(wer: string): Promise<void> {
  try { for (const s of await alle()) if (s.wer === wer) await mit('readwrite', (l) => (s.weg ? l.delete(s.id) : l.put({ ...s, wer: undefined })) as IDBRequest<unknown>); } catch { /* kein Speicher */ }
}
/** Bild eines Skins, den diese Figur trägt: Grundskin oder selbst gebaut. */
export async function skinbild(figur: Wahl, id: string): Promise<string> {
  const g = grundskinsVon(figur).find((x) => x.id === id);
  return g ? grundbild(g) : (await skinsVon(figur)).find((x) => x.id === id)?.bild ?? '';
}
/** Zieht einen Skin an, genau so wie gespeichert. Null heißt: wie im Spiel. */
export function trage(figur: Wahl, s: Pick<EigenerSkin, 'id' | 'code'> | null): void {
  aendere({ skin: { ...einstellungen.skin, [figur]: s ? { id: s.id, code: s.code } : undefined }, ...(s ? { kleid: { ...einstellungen.kleid, [figur]: 0 } } : {}) });
}
export const skinCode = (figur: Wahl): string => einstellungen.skin[figur]?.code ?? '';
