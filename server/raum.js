// Vermittlung für das Online-Spiel, läuft als Cloudflare Worker. Bis zu sechs Spieler mit demselben Link landen in derselben
// Lobby. Der Raum führt nur die Lobby, das Spiel rechnen die Geräte. Zählt ein Kampf, meldet er das Ergebnis an `liste.js`.
import { pruefeText } from './filter.js';
import { pruefeSchnell } from './schnell.js';
import { neueAbstimmung, stimme, stimmtZu, wort } from './abstimmung.js';
import { DurableObject } from 'cloudflare:workers';
export { Liste } from './liste.js';

const HERKUNFT = [/^https:\/\/bobklippe\.github\.io$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
const GROESSTE = 16_384;
const PLAETZE = 6;
/** So lange darf jemandem die Leitung fehlen, bevor er draußen ist. Mitten im Kampf hat er dann verloren. */
const FRIST = 15_000;
const FIGUREN = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'];

export default {
  async fetch(anfrage, umgebung) {
    const url = new URL(anfrage.url), herkunft = anfrage.headers.get('Origin') ?? '';
    const erlaubt = HERKUNFT.some((h) => h.test(herkunft));
    const raum = /^\/raum\/([A-Z0-9]{6,12})$/.exec(url.pathname)?.[1], weg = /^\/konto\/([a-z]{2,6})$/.exec(url.pathname)?.[1];
    if (url.pathname === '/post' || url.pathname === '/kaempfe' || url.pathname === '/bild' || url.pathname === '/ton' || url.pathname === '/kampf' || url.pathname === '/fassung' || url.pathname === '/arbeit' || url.pathname === '/ideen' || url.pathname === '/blatt' || url.pathname === '/antwort') return lies(anfrage, umgebung, url);
    // Öffnet sich in einem eigenen Fenster ohne Anmeldung, deshalb schützt die lange zufällige Kennung im Link
    const blatt = /^\/blatt\/([\w-]{12,64})\/([\w-]{3,60}\.pdf)$/.exec(url.pathname);
    if (blatt && anfrage.method === 'GET') {
      const b = await umgebung.LISTE.get(umgebung.LISTE.idFromName('alle')).blatt(blatt[1], blatt[2]);
      return b ? new Response(b, { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `inline; filename="${blatt[2]}"`, 'Cache-Control': 'private, max-age=300', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff' } }) : new Response('Fehlt', { status: 404 });
    }
    if (raum) {
      if (anfrage.headers.get('Upgrade') !== 'websocket') return new Response('Nur WebSocket', { status: 426 });
      if (!erlaubt) return new Response('Nicht erlaubt', { status: 403 });
      return umgebung.RAEUME.get(umgebung.RAEUME.idFromName(raum)).fetch(anfrage);
    }
    if (url.pathname === '/freunde') {
      if (anfrage.headers.get('Upgrade') !== 'websocket') return new Response('Nur WebSocket', { status: 426 });
      if (!erlaubt) return new Response('Nicht erlaubt', { status: 403 });
      return umgebung.LISTE.get(umgebung.LISTE.idFromName('alle')).fetch(anfrage);
    }
    if (!weg) return new Response('Crush Brawlers', { status: url.pathname === '/' ? 200 : 404 });
    if (!erlaubt) return new Response('Nicht erlaubt', { status: 403 });
    const kopf = { 'Access-Control-Allow-Origin': herkunft, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin', 'Cache-Control': 'no-store' };
    if (anfrage.method === 'OPTIONS') return new Response(null, { status: 204, headers: kopf });
    if (anfrage.method !== 'POST') return new Response('Nur POST', { status: 405, headers: kopf });
    if (weg === 'diktat') { const { status, daten } = await diktat(anfrage, umgebung, url); return Response.json(daten, { status, headers: kopf }); }
    const anhang = { 'wbild image/jpeg': ['bild', 400_000], 'wton audio/wav': ['ton', 1_300_000], 'wkampf application/gzip': ['kampf', 300_000] }[`${weg} ${anfrage.headers.get('Content-Type')}`];
    if (anhang) {
      // Bild oder Ton zu einem Wunsch. Der Browser hat es schon verkleinert, größer nimmt der Server es nicht
      const lang = Number(anfrage.headers.get('Content-Length') ?? NaN);
      if (!(lang > 100 && lang <= anhang[1])) return Response.json({ fehler: 'eingabe' }, { status: 413, headers: kopf });
      const { status, daten } = await umgebung.LISTE.get(umgebung.LISTE.idFromName('alle')).nimmAnhang(anhang[0], (anfrage.headers.get('Authorization') ?? '').replace('Bearer ', ''), await anfrage.arrayBuffer());
      return Response.json(daten, { status, headers: kopf });
    }
    let k = {};
    try { const t = await anfrage.text(); if (t.length < (weg.startsWith('skin') ? 300_000 : weg === 'werk' ? 24_000 : 6000)) k = JSON.parse(t || '{}') ?? {}; } catch { /* bleibt leer */ }
    // Die Netzadresse nur als Prüfwert, sie dient allein der Bremse gegen Durchprobieren
    const ort = anfrage.headers.get('CF-Connecting-IP') ?? '';       // setzt online immer Cloudflare selbst
    const netz = ['127.0.0.1', '::1'].includes(ort) ? 'lokal' : [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`netz ${ort}`)))].slice(0, 8).join('.');
    const { status, daten } = await umgebung.LISTE.get(umgebung.LISTE.idFromName('alle')).anfrage(weg, typeof k === 'object' ? k : {}, (anfrage.headers.get('Authorization') ?? '').replace('Bearer ', ''), netz);
    return Response.json(daten, { status, headers: kopf });
  },
};

/** Schreibt eine Aufnahme auf, nur für das Team. Die Aufnahme wird weder gespeichert noch protokolliert. */
async function diktat(anfrage, umgebung, url) {
  const nein = (fehler, status) => ({ status, daten: { fehler } });
  // Zwei Minuten WAV sind knapp vier MB. Ohne Aufnahme fragt das Gerät nur, ob noch etwas übrig ist
  const lang = Number(anfrage.headers.get('Content-Length') ?? NaN), liste = umgebung.LISTE.get(umgebung.LISTE.idFromName('alle')), frage = lang < 100;
  if (!(lang <= 4_200_000)) return nein('eingabe', 413);
  const darf = await liste.darfDiktieren((anfrage.headers.get('Authorization') ?? '').replace('Bearer ', ''), frage ? 0 : Math.ceil(lang / 32_000));
  if (darf !== 'ja') return nein(darf, { abgemeldet: 401, nurTeam: 403 }[darf] ?? 429);
  if (frage) return { status: 200, daten: { text: '' } };
  const b = new Uint8Array(await anfrage.arrayBuffer());
  if (b.length < 1000 || b.length > 4_200_000 || String.fromCharCode(...b.slice(0, 4)) !== 'RIFF') return nein('eingabe', 400);
  let audio = '';
  for (let i = 0; i < b.length; i += 24_576) audio += btoa(String.fromCharCode(...b.subarray(i, i + 24_576)));
  const en = url.searchParams.get('s') === 'en';
  try {
    const r = await umgebung.AI.run('@cf/openai/whisper-large-v3-turbo', { audio, task: 'transcribe', language: en ? 'en' : 'de', vad_filter: true, condition_on_previous_text: false, initial_prompt: en ? NAMEN_EN : NAMEN_DE });
    const text = String(r?.text ?? '').replace(/\s+/g, ' ').trim();
    // Bei Stille erfindet das Modell gern einen Abspann
    return { status: 200, daten: { text: /^(untertitel|subtitles|copyright|vielen dank( fürs zuschauen)?|thanks for watching)[^,]{0,60}$/i.test(text) ? '' : text } };
  } catch (f) {
    if (/daily free allocation|neurons|4006/i.test(String(f?.message ?? f))) { await liste.diktatLeer(); return nein('leer', 429); }
    console.log('Diktat', String(f?.message ?? f).slice(0, 200)); return nein('netz', 502);
  }
}
/** Damit das Modell unsere Eigennamen richtig schreibt. */
const NAMEN_DE = 'Wünsche für das Spiel Crush Brawlers mit Tilda, Onno, Adnaya, Beepbob und Sojina. Arenen: Dachgarten, Leuchtturm, Traummond, Trägerschiff und Burgruine.';
const NAMEN_EN = 'Wishes for the game Crush Brawlers with Tilda, Onno, Adnaya, Beepbob and Sojina.';

/** Der Briefkasten aus dem Charaktereditor und die Ergebnisse fürs Balancing. Lesen geht nur mit dem geheimen Schlüssel POST_GEHEIM, ebenso das Ablegen fertiger Klänge (`/fassung`). */
async function lies(anfrage, umgebung, url) {
  const summe = async (t) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
  const soll = umgebung.POST_GEHEIM ?? '', a = await summe(soll), b = await summe((anfrage.headers.get('Authorization') ?? '').replace('Bearer ', ''));
  if (soll.length < 32 || !crypto.subtle.timingSafeEqual(a, b)) return new Response('Nicht erlaubt', { status: 403 });
  const liste = umgebung.LISTE.get(umgebung.LISTE.idFromName('alle'));
  if (url.pathname === '/fassung') {
    const q = url.searchParams, lang = Number(anfrage.headers.get('Content-Length') ?? NaN);
    if (anfrage.method !== 'POST' || !(lang > 100 && lang <= 1_300_000)) return Response.json({ fehler: 'eingabe' }, { status: 413 });
    const { status, daten } = await liste.legeFassung(Number(q.get('post')) || 0, q.get('f') ?? '', q.get('b') ?? '', q.get('n') ?? '', await anfrage.arrayBuffer());
    return Response.json(daten, { status });
  }
  if (url.pathname === '/antwort') {
    if (anfrage.method !== 'POST' || !(Number(anfrage.headers.get('Content-Length') ?? NaN) <= 8000)) return Response.json({ fehler: 'eingabe' }, { status: 413 });
    const { status, daten } = await liste.beantworte(await anfrage.json().catch(() => null));
    return Response.json(daten, { status });
  }
  if (url.pathname === '/blatt') {
    const lang = Number(anfrage.headers.get('Content-Length') ?? NaN);
    if (anfrage.method !== 'POST' || !(lang > 100 && lang <= 1_900_000)) return Response.json({ fehler: 'eingabe' }, { status: 413 });
    const { status, daten } = await liste.legeBlatt(url.searchParams.get('name') ?? '', await anfrage.arrayBuffer());
    return Response.json(daten, { status });
  }
  if (url.pathname === '/ideen') {
    if (anfrage.method !== 'POST') return Response.json(await liste.ideen(), { headers: { 'Cache-Control': 'no-store' } });
    if (!(Number(anfrage.headers.get('Content-Length') ?? NaN) <= 1_000_000)) return Response.json({ fehler: 'eingabe' }, { status: 413 });
    const { status, daten } = await liste.setzeIdeen(await anfrage.json().catch(() => null));
    return Response.json(daten, { status });
  }
  if (url.pathname === '/arbeit') {
    if (anfrage.method !== 'POST') return Response.json(await liste.arbeit(), { headers: { 'Cache-Control': 'no-store' } });
    if (!(Number(anfrage.headers.get('Content-Length') ?? NaN) <= 1_000_000)) return Response.json({ fehler: 'eingabe' }, { status: 413 });
    const k = await anfrage.json().catch(() => null), { status, daten } = await (k && 'jetzt' in k ? liste.setzeJetzt(k.jetzt) : k && 'anleitungen' in k ? liste.setzeAnleitungen(k.anleitungen) : liste.setzeArbeit(k));
    return Response.json(daten, { status });
  }
  if (['/bild', '/ton', '/kampf'].includes(url.pathname)) { const b = await liste.freierAnhang(url.pathname.slice(1), Number(url.searchParams.get('nr')) || 0); return b ? new Response(b, { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' } }) : new Response('Fehlt', { status: 404 }); }
  return Response.json(await (url.pathname === '/kaempfe' ? liste.kaempfe() : liste.briefe(Number(url.searchParams.get('nach')) || 0)), { headers: { 'Cache-Control': 'no-store' } });
}

const leer = () => ({ leute: [], geladen: [], chef: -1, krone: -1, schritt: 'lobby', chat: [], modus: 'alle', leben: 3, karte: 'dachgarten', wind: 1, kampf: null, nr: 0, runde: 0, fest: {} });

/**
 * Eine Lobby. Was mit # beginnt, ist für den Server, alles andere geht mit `an` an einen einzelnen Mitspieler.
 * Der Anführer („Chef“) ist, wer zuerst da war. Geht er, übernimmt von selbst, wer am längsten dabei ist.
 */
export class Raum extends DurableObject {
  constructor(ctx, umgebung) {
    super(ctx, umgebung);
    // Lebenszeichen beantwortet Cloudflare selbst, der Raum schläft dabei weiter
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('?', '!'));
    this.code = '';
    ctx.blockConcurrencyWhile(async () => {
      this.l = (await ctx.storage.get('lobby')) ?? leer();
      this.code = (await ctx.storage.get('code')) ?? '';
    });
  }

  get liste() { return this.env.LISTE.get(this.env.LISTE.idFromName('alle')); }
  sage(w, n) { try { w?.send(typeof n === 'string' ? n : JSON.stringify(n)); } catch { /* gerade weg */ } }
  leitung(sitz) { return this.ctx.getWebSockets().find((w) => w.readyState === 1 && w.deserializeAttachment()?.sitz === sitz); }
  mitglied(sitz) { return this.l.leute.find((m) => m.sitz === sitz); }
  anAlle(n) { const t = JSON.stringify(n); for (const m of this.l.leute) this.sage(this.leitung(m.sitz), t); }

  /** Zählt ein Kampf mit diesen Leuten? Immer, sobald mindestens zwei verschiedene Konten gegeneinander antreten. Gäste spielen einfach mit. */
  wertet() {
    const teams = this.l.modus === 'teams', mit = this.l.leute.filter((m, i, alle) => m.wer && alle.findIndex((x) => x.wer === m.wer) === i);
    return mit.length > 1 && (!teams || new Set(mit.map((m) => m.team)).size > 1);
  }

  /** Speichert und zeigt allen den neuen Stand. */
  async neuerStand() {
    const l = this.l;
    // Geht der mit dem letzten Wort, darf der Anführer wieder alles
    if (wort(l) === l.chef) l.fest = {};
    await this.ctx.storage.put({ lobby: l, code: this.code });
    const n = {
      art: 'lobby', chef: l.chef, krone: l.krone, schritt: l.schritt, modus: l.modus, leben: l.leben, karte: l.karte, wind: l.wind ?? 1, wertet: this.wertet(), wort: wort(l), fest: l.fest ?? {},
      geladen: l.geladen.map((g) => g.name), laeuft: l.leute.some((m) => m.kaempft),
      leute: l.leute.map((m) => ({ sitz: m.sitz, nr: m.nr, name: m.name, clan: m.clan ?? null, punkte: m.werte?.[m.figur]?.punkte ?? 0, figur: m.figur, kleid: m.kleid ?? 0, skin: m.skin ?? '', bereit: m.bereit, team: m.team, da: m.da, kaempft: m.kaempft, fassung: m.fassung, stimme: m.stimme ?? {} })),
    };
    for (const m of l.leute) this.sage(this.leitung(m.sitz), { ...n, ich: m.sitz });
    await this.wecke();
  }
  /** Der nächste Zeitpunkt, an dem jemand zu lange weg ist. */
  async wecke() {
    const weg = this.l.leute.filter((m) => !m.da).map((m) => m.seit + FRIST);
    if (weg.length) await this.ctx.storage.setAlarm(Math.min(...weg)); else await this.ctx.storage.deleteAlarm();
  }

  async fetch(anfrage) {
    const url = new URL(anfrage.url), ich = (url.searchParams.get('ich') ?? '').slice(0, 40);
    this.code = url.pathname.split('/').pop();
    const [aussen, innen] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(innen);
    innen.serializeAttachment({ ich, sitz: -1 });
    return new Response(null, { status: 101, webSocket: aussen });
  }

  async webSocketMessage(w, nachricht) {
    const a = w.deserializeAttachment();
    if (!a) return;
    if ((typeof nachricht === 'string' ? nachricht.length : nachricht.byteLength) > GROESSTE) return w.close(1009, 'zu gross');
    if (typeof nachricht !== 'string') return this.verteile(a.sitz, new Uint8Array(nachricht));
    let n;
    try { n = JSON.parse(nachricht); } catch { return; }
    if (!n || typeof n.art !== 'string') return;
    if (n.art === '#hallo') return this.hallo(w, a, n);
    const m = this.mitglied(a.sitz);
    if (!m) return;
    if (!n.art.startsWith('#')) return Number.isInteger(n.an) && this.sage(this.leitung(n.an), { ...n, von: a.sitz });
    const tat = { '#setze': this.setze, '#regeln': this.regeln, '#stimme': this.stimme, '#krone': this.gibKrone, '#kroneAntwort': this.kroneAntwort, '#raus': this.wirfRaus, '#chat': this.chatte, '#schnell': this.schnell, '#lade': this.lade, '#ladeNicht': this.ladeNicht, '#start': this.start, '#ausstieg': this.ausstieg, '#ende': this.ende, '#zurueck': this.zurueck, '#tschuess': (x) => this.entferne(x) }[n.art];
    await tat?.call(this, m, n);
  }

  /** Spielpakete für alle, die nicht direkt erreichbar sind: Sitz, Länge (2 Bytes), Inhalt, und so weiter. */
  verteile(von, p) {
    if (von < 0) return;
    for (let i = 0; i + 3 <= p.length;) {
      const zahl = p[i + 1] * 256 + p[i + 2], teil = new Uint8Array(zahl + 1);
      if (i + 3 + zahl > p.length) return;
      teil[0] = von;
      teil.set(p.subarray(i + 3, i + 3 + zahl), 1);
      this.sage2(this.leitung(p[i]), teil);
      i += 3 + zahl;
    }
  }
  sage2(w, b) { try { w?.send(b); } catch { /* gerade weg */ } }

  /** Jemand kommt herein oder ist nach einem Funkloch wieder da. */
  async hallo(w, a, n) {
    const s = n.zeichen ? await this.liste.ausweis(n.zeichen) : null, l = this.l;
    let m = this.mitglied(a.sitz) ?? l.leute.find((x) => a.ich && x.ich === a.ich);
    if (m) {
      const alt = this.leitung(m.sitz);
      if (alt && alt !== w) { alt.serializeAttachment(null); alt.close(4001, 'ersetzt'); }
    } else {
      const sitz = Array.from({ length: PLAETZE }, (_, i) => i).filter((i) => !this.mitglied(i)).sort((x, y) => Number(!!l.kampf?.sitze.includes(x)) - Number(!!l.kampf?.sitze.includes(y)))[0];
      if (sitz === undefined) return w.close(4000, 'voll');
      if (!l.leute.length) { Object.assign(l, leer(), { nr: l.nr, runde: l.runde, geladen: l.geladen }); if (n.schnell) l.schritt = 'kampf'; }
      // Ins kleinste Team. Das dritte zählt nur mit, wenn schon jemand darin ist
      const wie = (t) => l.leute.filter((x) => x.team === t).length, team = [0, 1, 2].filter((t) => t < 2 || wie(t)).sort((x, y) => wie(x) - wie(y))[0];
      m = { sitz, nr: ++l.nr, ich: a.ich, bereit: false, kaempft: false, team, figur: 'tilda' };
      l.leute.push(m);
      if (l.chef < 0) l.chef = sitz;
    }
    w.serializeAttachment({ ich: a.ich, sitz: m.sitz });
    Object.assign(m, { da: true, seit: 0, wer: s?.id ?? null, name: s?.name ?? null, clan: s?.clan ?? null, werte: s?.werte ?? null, oberster: !!s?.teamchef, fassung: String(n.fassung ?? '').slice(0, 60) });
    if (FIGUREN.includes(n.figur)) m.figur = n.figur;
    if (Number.isInteger(n.kleid) && n.kleid >= 0 && n.kleid < 8) m.kleid = n.kleid;
    // Welche Teile ein selbst gebauter Skin hat. Was es nicht gibt, übergehen die Geräte
    if (typeof n.skin === 'string' && /^[A-Za-z0-9_.]{0,240}$/.test(n.skin)) m.skin = n.skin;
    // Ringlicht am Boden, 1 bis 10. Ältere Fassungen schicken keines
    if (Number.isInteger(n.ring) && n.ring >= 1 && n.ring <= 10) m.ring = n.ring;
    if (s && l.geladen.some((g) => g.wer === s.id)) {
      l.geladen = l.geladen.filter((g) => g.wer !== s.id);
      // Kam er über die Meldung oder den Link, ist die Einladung damit auch erledigt
      await this.liste.ladeNicht(s.id, this.code);
    }
    if (l.chat?.length) this.sage(w, { art: 'chat', zeilen: l.chat });
    // Der Startschuss oder ein Ausscheiden ging im Funkloch verloren
    const k = l.kampf;
    if (k && m.kaempft) {
      if (n.kampf !== k.id) this.sage(w, k.start);
      for (const x of k.ausstiege) this.sage(w, x);
    }
    await this.neuerStand();
  }

  async setze(m, n) {
    if (FIGUREN.includes(n.figur)) m.figur = n.figur;
    if (Number.isInteger(n.kleid) && n.kleid >= 0 && n.kleid < 8) m.kleid = n.kleid;
    // Welche Teile ein selbst gebauter Skin hat. Was es nicht gibt, übergehen die Geräte
    if (typeof n.skin === 'string' && /^[A-Za-z0-9_.]{0,240}$/.test(n.skin)) m.skin = n.skin;
    if ([0, 1, 2].includes(n.team)) m.team = n.team;
    if (typeof n.bereit === 'boolean') { m.bereit = n.bereit; if (n.bereit) stimmtZu(this.l, m); }
    await this.neuerStand();
  }
  async zurueck(m) {
    m.kaempft = false;
    if (this.steigtAus(m)) await this.zaehle();
    await this.neuerStand();
  }

  /** Arena oder Spielart angetippt. Ob das gilt oder nur eine Stimme ist, steht in `abstimmung.js`. */
  async stimme(m, n) {
    const meldungen = stimme(this.l, m, n);
    await this.neuerStand();
    for (const x of meldungen) for (const o of this.l.leute) if (o !== m) this.sage(this.leitung(o.sitz), { art: 'hinweis', ...x, name: m.name, sitz: m.sitz });
  }

  /** Ab hier: nur der Anführer. */
  async regeln(m, n) {
    const l = this.l;
    if (m.sitz !== l.chef) return;
    if (['lobby', 'kampf'].includes(n.schritt)) l.schritt = n.schritt;
    if (Number.isInteger(n.leben) && n.leben >= 1 && n.leben <= 5) l.leben = n.leben;
    if (n.wind === 0 || n.wind === 1) l.wind = n.wind;
    await this.stimme(m, n);
  }
  async gibKrone(m, n) {
    if (m.sitz !== this.l.chef) return;
    this.l.krone = n.sitz !== m.sitz && this.mitglied(n.sitz) ? n.sitz : -1;
    await this.neuerStand();
  }
  async kroneAntwort(m, n) {
    const l = this.l;
    if (l.krone !== m.sitz) return;
    if (n.ja) l.chef = m.sitz;
    else this.sage(this.leitung(l.chef), { art: 'hinweis', was: 'kroneNein', name: m.name, sitz: m.sitz });
    l.krone = -1;
    await this.neuerStand();
  }
  async wirfRaus(m, n) {
    const o = this.mitglied(n.sitz);
    if (m.sitz !== this.l.chef || !o || o === m) return;
    // Mitten in einem gewerteten Kampf darf niemand seinen Gegner hinauswerfen
    if (this.l.kampf?.wertung && o.kaempft && this.l.leute.some((x) => x !== o && x.kaempft)) return;
    const w = this.leitung(o.sitz);
    if (w) { w.serializeAttachment(null); w.close(4003, 'raus'); }
    await this.entferne(o);
  }

  /** Chat in der Lobby. Bleibt nur, solange jemand da ist. */
  async chatte(m, n) {
    const text = pruefeText(n.text);
    if (text) await this.schreibe(m, { text });
  }
  /** Schnellchat: feste Sätze, siehe `schnell.js`. */
  async schnell(m, n) {
    const schnell = pruefeSchnell(n, m.sitz, this.l.leute, FIGUREN, Date.now());
    if (schnell) await this.schreibe(m, { text: '', schnell });
  }
  async schreibe(m, was) {
    const jetzt = Date.now();
    m.sagte = (m.sagte ?? []).filter((z) => z > jetzt - 12_000);
    if (m.sagte.length >= 8) return this.sage(this.leitung(m.sitz), { art: 'chatZuSchnell' });
    m.sagte.push(jetzt);
    const x = { nr: (this.l.chat?.at(-1)?.nr ?? 0) + 1, name: m.name, sitz: m.sitz, clan: m.clan ?? null, ...was, zeit: jetzt };
    this.l.chat = [...(this.l.chat ?? []), x].slice(-60);
    this.anAlle({ art: 'chat', zeilen: [x] });
    await this.ctx.storage.put('lobby', this.l);
  }

  /** Einladen darf jeder, aber nur eigene Freunde und den eigenen Clan. */
  async lade(m, n) {
    if (!m.wer || this.l.leute.length + this.l.geladen.length >= PLAETZE) return;
    const r = await this.liste.lade(m.wer, n.name, this.code);
    if (!r) return;
    if (!this.l.geladen.some((g) => g.wer === r.wer) && !this.l.leute.some((x) => x.wer === r.wer)) this.l.geladen.push(r);
    await this.neuerStand();
  }
  async ladeNicht(m, n) {
    const g = this.l.geladen.find((x) => x.name === n.name);
    if (!g || !m.wer) return;
    this.l.geladen = this.l.geladen.filter((x) => x !== g);
    await this.liste.ladeNicht(g.wer, this.code);
    await this.neuerStand();
  }
  /** Von `liste.js`: Der Eingeladene möchte nicht. */
  async abgesagt(wer) {
    const g = this.l.geladen.find((x) => x.wer === wer);
    if (!g) return;
    this.l.geladen = this.l.geladen.filter((x) => x !== g);
    this.anAlle({ art: 'hinweis', was: 'absage', name: g.name, sitz: -1 });
    await this.neuerStand();
  }

  /** Alle bereit? Dann legt der Server die Aufstellung fest, damit wirklich alle dieselbe bekommen. */
  async start(m, n) {
    const l = this.l, chef = this.mitglied(l.chef);
    if (m !== chef || l.leute.length < 2 || l.leute.some((x) => !x.da || x.kaempft || x.fassung !== chef.fassung || (x !== chef && !x.bereit))) return;
    const teams = l.modus === 'teams', auf = [...l.leute].sort((a, b) => (teams ? a.team - b.team : 0) || a.nr - b.nr);
    if (teams && new Set(auf.map((x) => x.team)).size < 2) return;
    const wertet = this.wertet(), duell = wertet && auf.length === 2 && !teams && l.leben === 3, id = (crypto.getRandomValues(new Uint32Array(1))[0] & 0xfffff) + 1;
    l.runde = (l.runde % 250) + 1;
    const start = {
      art: 'start', startwert: id, runde: l.runde, figuren: auf.map((x) => x.figur), kleider: auf.map((x) => x.kleid ?? 0), skins: auf.map((x) => x.skin ?? ''), ringe: auf.map((x) => x.ring ?? 1), sitze: auf.map((x) => x.sitz), namen: auf.map((x) => x.name), clans: auf.map((x) => x.clan ?? null),
      teams: auf.map((x, i) => (teams ? x.team : i)), modus: l.modus, leben: l.leben, karte: l.karte, wind: l.wind ?? 1, kombosImmer: n.kombosImmer && !duell ? 1 : 0, wertet,
    };
    l.kampf = { id, seit: Date.now(), sitze: start.sitze, nrn: auf.map((x) => x.nr), start, ausstiege: [], wertung: wertet ? { wer: auf.map((x, i) => (auf.findIndex((y) => y.wer === x.wer) === i ? x.wer : null)), figur: start.figuren, gruppe: start.teams, sagt: auf.map(() => null) } : null };
    for (const x of l.leute) { x.bereit = false; x.kaempft = true; }
    neueAbstimmung(l);
    this.anAlle(start);
    await this.neuerStand();
  }

  /** Jemand fehlt im Kampf. Die erste Meldung gilt für alle, damit alle ihn beim selben Schritt ausscheiden lassen. */
  async ausstieg(m, n) {
    const k = this.l.kampf;
    if (!k || k.id !== n.kampf || k.nrn[k.sitze.indexOf(m.sitz)] !== m.nr || !Number.isInteger(n.wer) || k.sitze[n.wer] === undefined) return;
    if (k.ausstiege.some((x) => x.wer === n.wer) || !Number.isInteger(n.ab) || !Array.isArray(n.letzte) || n.letzte.length > 60) return;
    const x = { art: 'ausstieg', kampf: k.id, wer: n.wer, ab: n.ab, letzte: n.letzte };
    k.ausstiege.push(x);
    this.anAlle(x);
    await this.ctx.storage.put('lobby', this.l);
  }

  /**
   * Jedes Gerät meldet die Plätze aller Kämpfer, `null` heißt: bei mir ist er abgebrochen. Es gilt, was die Mehrheit der
   * angemeldeten Kämpfer sagt. Zu zweit reicht es, wenn einer seine Niederlage zugibt. Sind sie sich uneins, zählt der Kampf nicht.
   */
  async ende(m, n) {
    const k = this.l.kampf, w = k?.wertung, ich = w && m.wer ? w.wer.indexOf(m.wer) : -1;
    if (ich < 0 || k.id !== n.kampf || k.nrn[ich] !== m.nr || w.sagt[ich] !== null) return;
    const zahl = w.wer.length, gut = Array.isArray(n.plaetze) && n.plaetze.length === zahl && n.plaetze.every((p) => Number.isInteger(p) && p >= 1 && p <= zahl);
    if (!gut && n.plaetze !== null) return;
    w.sagt[ich] = gut ? n.plaetze.join() : 'abbruch';
    if (!(await this.zaehle())) await this.ctx.storage.put('lobby', this.l);
  }
  /** Geht, bevor der Kampf entschieden ist. */
  steigtAus(m) {
    const k = this.l.kampf, w = k?.wertung, p = w && m.wer ? w.wer.indexOf(m.wer) : -1;
    if (p < 0 || k.nrn[p] !== m.nr || w.sagt[p] !== null) return false;
    w.sagt[p] = 'weg';
    return true;
  }
  /** Steht das Ergebnis fest? */
  async zaehle() {
    const w = this.l.kampf?.wertung;
    if (!w) return false;
    const konten = w.wer.map((x, i) => i).filter((i) => w.wer[i]), stimmen = konten.map((i) => w.sagt[i]).filter((x) => x !== 'weg' && x !== 'abbruch'), da = stimmen.filter((x) => x !== null);
    let gilt = da.find((x) => da.filter((y) => y === x).length * 2 > stimmen.length);
    if (!gilt && konten.length === 2) {
      const gibtZu = (i, er) => { const p = w.sagt[i]?.split(',').map(Number); return p?.length > 1 && p[i] > p[er]; };
      const [a, b] = konten;
      if (gibtZu(a, b) !== gibtZu(b, a)) gilt = w.sagt[gibtZu(a, b) ? a : b];
    }
    if (gilt) { await this.werte(gilt.split(',').map(Number)); return true; }
    if (da.length === stimmen.length) this.l.kampf.wertung = null;
    return false;
  }

  async werte(plaetze, abbruch = false) {
    const k = this.l.kampf, w = k.wertung;
    k.wertung = null;                       // zuerst, damit es nie doppelt zählt
    // Wer sein Team im Stich lässt, gewinnt nicht mit
    const teams = new Set(w.gruppe).size < w.gruppe.length, platz = (i) => (teams && w.sagt[i] === 'weg' ? 9 : plaetze[i]);
    const wer = w.wer.map((x, i) => i).filter((i) => w.wer[i]);
    const r = await this.liste.gewertet(wer.map((i) => ({ id: w.wer[i], figur: w.figur[i], platz: platz(i), gruppe: w.gruppe[i] })));
    if (!r) return;
    // Fürs Balancing zählen nur Kämpfe, in denen alle ein Konto haben: Nur dann weiß man, wie gut sie sind
    if (r.every(Boolean) && wer.length === w.wer.length) await this.liste.merkeKampf({ karte: k.start.karte, dauer: Math.round((Date.now() - (k.seit ?? Date.now())) / 1000), abbruch, leben: k.start.leben, figur: w.figur, gruppe: w.gruppe, platz: w.wer.map((_, i) => platz(i)), punkte: r.map((x) => x[0]) }).catch(() => undefined);   // die Wertung geht vor
    const punkte = w.wer.map(() => null);
    wer.forEach((i, n) => { punkte[i] = r[n]; });
    for (const m of this.l.leute) { const p = m.wer ? w.wer.indexOf(m.wer) : -1; if (punkte[p] && m.werte?.[w.figur[p]]) m.werte[w.figur[p]].punkte = punkte[p][1]; }
    this.anAlle({ art: 'gewertet', kampf: k.id, punkte, abbruch });
    await this.neuerStand();
  }

  async alarm() {
    const jetzt = Date.now();
    for (const m of this.l.leute.filter((x) => !x.da && x.seit + FRIST <= jetzt + 200)) await this.entferne(m);
    await this.wecke();
  }

  async webSocketClose(w) {
    await this.weg(w);
    try { w.close(1000); } catch { /* schon zu */ }
  }
  webSocketError(w) { return this.weg(w); }
  /** Leitung weg: erst einmal nur grau. Vielleicht ist es ein Funkloch. */
  async weg(w) {
    const m = this.mitglied(w.deserializeAttachment()?.sitz ?? -1);
    w.serializeAttachment(null);
    if (!m || !m.da) return;
    m.da = false;
    m.bereit = false;
    m.seit = Date.now();
    await this.neuerStand();
  }

  /** Endgültig draußen. */
  async entferne(m) {
    const l = this.l, k = l.kampf;
    if (!l.leute.includes(m)) return;
    const w = this.leitung(m.sitz);
    w?.serializeAttachment(null);
    l.leute = l.leute.filter((x) => x !== m);
    if (l.krone === m.sitz) l.krone = -1;
    if (l.chef === m.sitz) {
      const erben = [...l.leute].sort((a, b) => Number(b.da) - Number(a.da) || a.nr - b.nr);
      l.chef = erben[0]?.sitz ?? -1;
      if (l.krone === l.chef) l.krone = -1;
      if (erben[0]) this.anAlle({ art: 'hinweis', was: 'neuerChef', name: erben[0].name, sitz: erben[0].sitz });
    }
    if (!l.leute.length) {
      if (l.geladen.length) await this.liste.raumZu(this.code);
    }
    // Auch wenn gerade der Letzte geht, darf das Ergebnis noch zählen
    if (this.steigtAus(m)) {
      // Zu zweit ist es damit entschieden, sonst kämpfen die anderen weiter und melden das Ergebnis
      const w = k.wertung, er = w.wer.findIndex((x) => x && x !== m.wer);
      if (!(await this.zaehle()) && k.wertung && w.wer.length === 2 && w.sagt[er] === null) await this.werte(w.wer.map((x) => (x === m.wer ? 2 : 1)), true);
    }
    if (l.leute.length) return this.neuerStand();
    this.l = leer();
    await this.ctx.storage.deleteAll();
    await this.ctx.storage.deleteAlarm();
  }
}
