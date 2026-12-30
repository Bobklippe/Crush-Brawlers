/**
 * Selbst zusammengestellte Skins. Sie liegen in der Datenbank des Browsers, jeder Spieler hat zehn Plätze je Figur.
 * Der Code sagt, was anders ist als im Spiel: `Netz_Buchstabe`, mit Punkten getrennt. Nur er geht online an die anderen.
 */
import { grundbild, grundskinsVon } from './grundskins';
import { aendere, einstellungen, type Wahl } from './einstellungen';

export interface EigenerSkin {
  id: string; figur: Wahl; name: string; thema: string; nach: string;
  /** Auswahl und eigene Worte je Abschnitt, wie im Editor. */
  teile: Record<string, string>;
  code: string;
  /** Kleines Bild als Data-URL. */
  bild: string; zeit: number;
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
/** Alle Skins einer Figur, der neueste zuerst. */
export async function skinsVon(figur: Wahl): Promise<EigenerSkin[]> {
  try { return (await mit('readonly', (l) => l.getAll() as IDBRequest<EigenerSkin[]>)).filter((s) => s.figur === figur).sort((a, b) => b.zeit - a.zeit); } catch { return []; }
}
export async function speichereSkin(s: EigenerSkin): Promise<void> {
  await mit('readwrite', (l) => l.put(s));
  // Wer ihn gerade trägt, trägt ab jetzt die neue Fassung
  if (einstellungen.skin[s.figur]?.id === s.id) trage(s.figur, s);
}
export async function loescheSkin(s: EigenerSkin): Promise<void> {
  await mit('readwrite', (l) => l.delete(s.id));
  if (einstellungen.skin[s.figur]?.id === s.id) trage(s.figur, null);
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
