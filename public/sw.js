// Macht das Spiel als App installierbar. Mit Netz kommt immer die neueste Fassung,
// ohne Netz startet die zuletzt geladene.
const LAGER = 'crush-brawlers';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const a = e.request, url = new URL(a.url);
  if (a.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith(url.pathname.includes('/assets/') ? fest(a) : frisch(a));
});

// Einladung von einem Freund, auch wenn das Spiel zu ist. Antippen öffnet das Spiel direkt in der Lobby.
self.addEventListener('push', (e) => {
  let n = {};
  try { n = e.data.json(); } catch { /* dann ohne Einzelheiten */ }
  const de = n.sprache === 'de', von = String(n.von ?? '').slice(0, 60);
  e.waitUntil(self.registration.showNotification(de ? `${von || 'Ein Freund'} lädt dich ein` : `${von || 'A friend'} invites you`, {
    body: de ? 'Antippen und direkt in die Lobby.' : 'Tap to jump right into the lobby.',
    icon: 'symbol-192.png', badge: 'symbol-192.png', tag: 'einladung', renotify: true, data: { raum: /^[A-Z0-9]{4,16}$/.test(n.raum) ? n.raum : '' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const raum = e.notification.data?.raum ?? '';
  e.waitUntil((async () => {
    const offen = (await self.clients.matchAll({ type: 'window' })).find((c) => !/diashow|arena\.html/.test(c.url));
    if (offen) { offen.postMessage({ raum }); return offen.focus(); }
    return self.clients.openWindow(raum ? `./?raum=${raum}` : './');
  })());
});

/** Dateien mit Prüfsumme im Namen ändern sich nie. */
async function fest(a) {
  const lager = await caches.open(LAGER);
  const da = await lager.match(a.url), stueck = a.headers.get('range');
  if (da) return stueck ? ausschnitt(da, stueck) : da;
  const neu = await fetch(a);
  // Filme holt der Browser in Stücken. Für den Start ohne Netz wird danach das Ganze abgelegt
  if (stueck) { void lager.add(a.url).catch(() => undefined); return neu; }
  if (neu.ok) await lager.put(a, neu.clone());
  return neu;
}

/** Safari spielt Filme nur, wenn es genau das verlangte Stück bekommt. */
async function ausschnitt(ganz, wunsch) {
  const alles = await ganz.arrayBuffer(), n = alles.byteLength, [, von = '0', bis] = /bytes=(\d+)-(\d*)/.exec(wunsch) ?? [];
  const ab = +von, ende = bis ? Math.min(+bis, n - 1) : n - 1;
  if (ab > ende) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(alles.slice(ab, ende + 1), { status: 206, headers: { 'Content-Type': ganz.headers.get('Content-Type') ?? 'video/mp4', 'Content-Range': `bytes ${ab}-${ende}/${n}`, 'Content-Length': String(ende + 1 - ab), 'Accept-Ranges': 'bytes' } });
}

/** Alles andere: beim Server nachfragen. Unverändertes wird dabei nicht noch einmal geladen. */
async function frisch(a) {
  const lager = await caches.open(LAGER);
  const seite = a.mode === 'navigate';
  const ort = a.url.split(/[?#]/)[0];
  try {
    const neu = await fetch(seite ? ort : a, { cache: 'no-cache' });
    if (neu.ok) {
      await lager.put(ort, neu.clone());
      if (seite) await raeumeAuf(lager, await neu.clone().text());
    }
    return neu;
  } catch (f) {
    const da = await lager.match(ort);
    if (da) return da;
    throw f;
  }
}

/** Alte Programmteile dieser Seite löschen, sobald eine neue Fassung da ist. */
async function raeumeAuf(lager, html) {
  const gebraucht = new Set([html, ...(await Promise.all((await lager.keys()).filter((k) => /(\/|\.html)$/.test(k.url)).map(async (k) => (await lager.match(k)).text())))]);
  const alles = [...gebraucht].join('');
  for (const k of await lager.keys()) {
    const name = k.url.split('/').pop();
    if (/\/assets\/.*\.(js|css|mp4)$/.test(k.url) && !alles.includes(name)) await lager.delete(k);
  }
}
