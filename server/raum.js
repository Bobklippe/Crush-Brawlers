// Vermittlung für das Online-Spiel, läuft als Cloudflare Worker. Zwei Spieler mit demselben Link landen im selben Raum.
// Der Server kennt keine Spielregeln und speichert nichts: Er reicht Nachrichten nur an den anderen weiter.
import { DurableObject } from 'cloudflare:workers';

const HERKUNFT = [/^https:\/\/bobklippe\.github\.io$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
const GROESSTE = 16_384;

export default {
  async fetch(anfrage, umgebung) {
    const url = new URL(anfrage.url), raum = /^\/raum\/([A-Z0-9]{6,12})$/.exec(url.pathname)?.[1];
    if (!raum) return new Response('Crush Brawlers', { status: url.pathname === '/' ? 200 : 404 });
    if (anfrage.headers.get('Upgrade') !== 'websocket') return new Response('Nur WebSocket', { status: 426 });
    if (!HERKUNFT.some((h) => h.test(anfrage.headers.get('Origin') ?? ''))) return new Response('Nicht erlaubt', { status: 403 });
    return umgebung.RAEUME.get(umgebung.RAEUME.idFromName(raum)).fetch(anfrage);
  },
};

export class Raum extends DurableObject {
  constructor(ctx, umgebung) {
    super(ctx, umgebung);
    // Lebenszeichen beantwortet Cloudflare selbst, der Raum schläft dabei weiter
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('?', '!'));
  }

  /** Offene Leitungen mit Platz, jede Person höchstens einmal. */
  belegt(ausser) {
    return this.ctx.getWebSockets().filter((w) => w !== ausser && w.readyState === 1 && w.deserializeAttachment());
  }

  async fetch(anfrage) {
    const ich = (new URL(anfrage.url).searchParams.get('ich') ?? '').slice(0, 40);
    const [aussen, innen] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(innen);
    let platz = -1;
    for (const w of this.belegt(innen)) {
      const a = w.deserializeAttachment();
      if (ich && a.ich === ich) {           // Dieselbe Person nach einem Funkloch: alte Leitung ersetzen
        platz = a.platz;
        w.serializeAttachment(null);
        w.close(4001, 'ersetzt');
      }
    }
    const andere = this.belegt(innen);
    if (platz < 0) platz = [0, 1].find((p) => !andere.some((w) => w.deserializeAttachment().platz === p)) ?? -1;
    if (platz < 0) {
      innen.send(JSON.stringify({ art: 'voll' }));
      innen.close(4000, 'voll');
      return new Response(null, { status: 101, webSocket: aussen });
    }
    innen.serializeAttachment({ ich, platz });
    innen.send(JSON.stringify({ art: 'platz', platz, da: andere.length > 0 }));
    for (const w of andere) w.send(JSON.stringify({ art: 'da' }));
    return new Response(null, { status: 101, webSocket: aussen });
  }

  webSocketMessage(w, nachricht) {
    if (!w.deserializeAttachment()) return;
    if ((typeof nachricht === 'string' ? nachricht.length : nachricht.byteLength) > GROESSTE) return w.close(1009, 'zu gross');
    for (const a of this.belegt(w)) { try { a.send(nachricht); } catch { /* gerade weg */ } }
  }

  webSocketClose(w) {
    this.weg(w);
    try { w.close(1000); } catch { /* schon zu */ }
  }
  webSocketError(w) { this.weg(w); }

  weg(w) {
    if (!w.deserializeAttachment()) return;
    w.serializeAttachment(null);
    for (const a of this.belegt(w)) { try { a.send(JSON.stringify({ art: 'weg' })); } catch { /* auch weg */ } }
  }
}
