/** Bilder von Figuren mit Skin und Farbe für Menüs, Lobby und Anzeige. Ohne Skin gibt es fertige Dateien, sonst macht `atelier.ts` eines. */
import type { Fotoart } from './bild/atelier';
import { bildnis, ganzbild } from './bildnisse';
import type { Wahl } from './einstellungen';
import { spielkopf } from './spielkopf';

type Maler = (f: Wahl, kleid: number, code: string, art: Fotoart) => Promise<string>;
const fertig = new Map<string, string>(), wartet = new Map<string, Promise<string>>();
let maler: Maler | null = null, da: () => void;
const bereit = new Promise<void>((r) => { da = r; });
let reihe: Promise<unknown> = Promise.resolve();
/** Sobald das Spiel zeichnen kann, macht es auch Bilder. */
export function fotografiere(m: Maler): void { maler = m; da(); }

const schluessel = (f: Wahl, kleid: number, code: string, art: Fotoart) => `${f} ${kleid} ${art} ${code}`;
/** Immer nur eines nach dem anderen, und danach eine ebenso lange Pause, damit das Menü auch auf schwachen Handys flüssig bleibt. */
function foto(f: Wahl, kleid: number, code: string, art: Fotoart): Promise<string> {
  const s = schluessel(f, kleid, code, art);
  let p = wartet.get(s);
  if (!p) {
    p = reihe.then(async () => {
      await bereit;
      const a = performance.now(), b = await maler!(f, kleid, code, art);
      if (b) { if (fertig.size > 150) fertig.delete(fertig.keys().next().value!); fertig.set(s, b); }
      await new Promise((r) => setTimeout(r, Math.min(400, Math.max(40, performance.now() - a))));
      return b;
    }).catch((e) => { console.warn('Skinbild', s, e); return ''; }).finally(() => wartet.delete(s));
    wartet.set(s, p);
    reihe = p;
  }
  return p;
}
/** Hat der Clan-Chef neue Köpfe gewählt, entstehen die Porträts schon im Menü, im Kampf ist dafür keine Zeit. */
export function macheKoepfe(kleid: Readonly<Record<Wahl, number>>): void { for (const f of Object.keys(kleid) as Wahl[]) if (f !== 'kai' && spielkopf(f)) void foto(f, kleid[f], '', 'kopf'); }
const wollen = new WeakMap<HTMLElement, string>();
/** Legt das Bild hinter ein Element. Muss es erst entstehen, steht bis dahin `solange` da, sonst die Figur ohne Skin. */
export function hinterlege(e: HTMLElement, f: Wahl, kleid: number | undefined, code: string | undefined, art: Fotoart = 'kopf', dahinter = '', solange = ''): void {
  const k = kleid ?? 0, c = code ?? '', s = schluessel(f, k, c, art), machen = !!c || (f !== 'kai' && !!spielkopf(f)), da = machen ? fertig.get(s) : undefined;
  const setze = (url: string) => { e.style.backgroundImage = url + dahinter; };
  wollen.set(e, s);
  setze(da ? `url(${da})` : solange ? `url(${solange})` : art === 'ganz' ? ganzbild(f, k) : bildnis(f, k));
  // Auch ohne Skin: Hat der Clan-Chef einen neuen Kopf gewählt, stimmen die fertigen Dateien nicht mehr. Beepbob trägt den Helm zu
  if (machen && !da) void foto(f, k, c, art).then((b) => { if (b && wollen.get(e) === s) setze(`url(${b})`); });
}
