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

/** Chrome und Edge erlauben einen eigenen Knopf zum Installieren. Anderswo geht es über das Menü des Browsers. */
export function installierKnopf(ort: HTMLElement, beschriftung: string): void {
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    ort.querySelector('.app')?.remove();
    const k = document.createElement('button');
    k.className = 'app';
    k.textContent = beschriftung;
    k.addEventListener('click', () => { void (e as Einladung).prompt(); k.remove(); });
    ort.append(k);
  });
  addEventListener('appinstalled', () => ort.querySelector('.app')?.remove());
}
