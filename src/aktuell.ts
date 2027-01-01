import { beschrifte, text } from './texte';
import { zurueckKnopf } from './zurueck';

/** Als App installierbar machen und immer die neueste Fassung zeigen. */
const teile = (html: string) => (html.match(/assets\/[\w.-]+\.(?:js|css)/g) ?? []).sort().join();

/** Lädt neu, wenn online eine neuere Fassung liegt. `darf` verhindert das mitten im Kampf. */
export async function pruefeFassung(darf: () => boolean): Promise<void> {
  if (!import.meta.env.PROD || !darf()) return;
  try {
    const a = await fetch(location.pathname, { cache: 'no-cache' });
    if (!a.ok) return;
    const neu = teile(await a.text());
    const meine = teile([...document.querySelectorAll('script[src], link[rel=stylesheet], link[rel=modulepreload]')].map((e) => e.getAttribute('src') ?? e.getAttribute('href')).join(' '));
    if (!neu || neu === meine || !darf()) return;
    // Nur einmal je Fassung, damit nie eine Endlosschleife entsteht
    if (sessionStorage.getItem('fassung') === neu) return;
    sessionStorage.setItem('fassung', neu);
    location.reload();
  } catch { /* kein Netz: die vorhandene Fassung läuft weiter */ }
}

export function haltAktuell(darf: () => boolean): void {
  if (!import.meta.env.PROD) return;
  void navigator.serviceWorker?.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => undefined);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void pruefeFassung(darf); });
  setInterval(() => { if (!document.hidden) void pruefeFassung(darf); }, 120_000);
}

interface Einladung extends Event { prompt(): Promise<unknown> }

const TEILEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 6.5L12 3l4 3.5M8 10H6v11h12V10h-2"/></svg>';
const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';

/** iPad und iPhone. Das iPad gibt sich als Mac aus, hat aber einen Touchscreen. */
export function istApfelgeraet(): boolean {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}
export function laeuftAlsApp(): boolean {
  return matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || (navigator as { standalone?: boolean }).standalone === true;
}

/** Apple lässt keine Seite selbst installieren. Deshalb zeigt der Knopf dort, was man antippen muss. */
function anleitung(): HTMLDialogElement {
  const d = document.createElement('dialog');
  d.className = 'menue anleitung';
  d.innerHTML = `<h2>${text('installieren')}</h2><ol>
    <li>${TEILEN}<span>${text('appSchritt1')}</span></li>
    <li>${PLUS}<span>${text('appSchritt2')}</span></li></ol>
    <p class="hilfe">${text('appSafari')}</p>
    <div class="fuss"><button type="button" class="kopieren">${text('linkKopieren')}</button><button type="button" class="haupt">${text('verstanden')}</button></div>`;
  const kopieren = d.querySelector<HTMLButtonElement>('.kopieren')!;
  kopieren.addEventListener('click', () => {
    navigator.clipboard.writeText(location.origin + location.pathname).then(() => { kopieren.textContent = text('kopiert'); }, () => undefined);
  });
  d.querySelector('.haupt')!.addEventListener('click', () => d.close());
  d.append(zurueckKnopf(() => d.close()));
  // Tasten sollen nicht die Knöpfe dahinter bedienen
  d.addEventListener('keydown', (e) => e.stopPropagation());
  d.addEventListener('close', () => d.remove());
  return d;
}

/** Chrome und Edge erlauben einen eigenen Knopf zum Installieren. iPad und iPhone bekommen eine Anleitung. */
export function installierKnopf(ort: HTMLElement): void {
  const zeige = (beiKlick: (k: HTMLButtonElement) => void) => {
    ort.querySelector('.app')?.remove();
    const k = document.createElement('button');
    k.type = 'button';
    k.className = 'app';
    beschrifte(k, 'installieren');
    k.addEventListener('click', () => beiKlick(k));
    ort.append(k);
  };
  if (istApfelgeraet() && !laeuftAlsApp()) {
    zeige(() => {
      const d = anleitung();
      ort.parentElement!.append(d);
      d.showModal();
    });
  }
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    zeige((k) => { void (e as Einladung).prompt(); k.remove(); });
  });
  addEventListener('appinstalled', () => ort.querySelector('.app')?.remove());
}
