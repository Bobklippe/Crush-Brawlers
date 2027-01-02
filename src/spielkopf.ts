/**
 * Welcher Kopf im Spiel gilt. Der Clan-Chef wählt ihn im Gesichtseditor, der Server hält je Crush einen, jedes Gerät holt sie beim Start und merkt sie sich.
 * Nur Aussehen: Regeln und Trefferflächen kennen das nicht.
 */
import { NULLKOPF, pruefeKopf, type Kopf } from './bild/gesichtsform';
import type { Wahl } from './einstellungen';
import { konto } from './netz/konto';

const MERK = 'crush-brawlers-koepfe';
let koepfe = new Map<string, Kopf>();
/** Ein Kopf ohne jede Änderung zählt nicht. */
function lies(roh: unknown): Map<string, Kopf> {
  const aus = new Map<string, Kopf>();
  if (roh && typeof roh === 'object') for (const [f, k] of Object.entries(roh)) { const g = pruefeKopf(k); if (JSON.stringify(g) !== JSON.stringify(NULLKOPF)) aus.set(f, g); }
  return aus;
}
/** Wartet höchstens kurz auf den Server. Antwortet er später, gilt das Neue ab dem nächsten Start, damit sich im Spiel kein Gesicht mittendrin ändert. */
export async function holeKoepfe(): Promise<void> {
  try { koepfe = lies(JSON.parse(localStorage.getItem(MERK) ?? 'null')); } catch { /* keine gemerkt */ }
  let spaet = false;
  const frage = konto.spielkoepfe().then((r) => { try { localStorage.setItem(MERK, JSON.stringify(r)); } catch { /* egal */ } if (!spaet) koepfe = lies(r); }, () => undefined);
  await Promise.race([frage, new Promise((r) => setTimeout(r, 2500))]);
  spaet = true;
}
export const spielkopf = (f: Wahl | string): Kopf | null => koepfe.get(f) ?? null;
