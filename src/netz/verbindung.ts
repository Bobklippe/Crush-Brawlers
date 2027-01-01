import type { Wahl } from '../einstellungen';
import type { Kuerzel } from '../namen';
import { SERVER } from './adresse';

export type Spielart = 'alle' | 'teams';
/** Wofür jemand stimmt, siehe `server/abstimmung.js`. */
export interface Stimme { karte?: string; modus?: Spielart }
/** Jemand in der Lobby. `sitz` ist sein Platz am Server, `nr` zählt alle, die je hereinkamen. */
export interface Mitglied { sitz: number; nr: number; name: string | null; clan: Kuerzel | null; punkte: number; figur: Wahl; kleid: number; skin?: string; bereit: boolean; team: 0 | 1 | 2; da: boolean; kaempft: boolean; fassung: string; stimme?: Stimme; /** Freigeschaltete Crushes, kommt mit der Kampagne. Fehlt es, hat er alle. */ frei?: Wahl[] }
/** Stand der Lobby. Den führt allein der Server, damit alle dasselbe sehen. */
export interface LobbyStand {
  art: 'lobby'; ich: number; chef: number; krone: number; schritt: 'lobby' | 'kampf'; modus: Spielart; leben: number; karte: string; wind: number;
  wertet: boolean; geladen: string[]; laeuft: boolean; leute: Mitglied[];
  /** Sitz mit dem letzten Wort, und was er schon entschieden hat. */ wort?: number; fest?: { karte?: boolean; modus?: boolean };
}
export interface Start {
  art: 'start'; startwert: number; runde: number; figuren: Wahl[]; kleider?: number[]; skins?: string[]; ringe?: number[]; sitze: number[]; namen: (string | null)[]; clans: (Kuerzel | null)[]; teams: number[];
  modus: Spielart; leben: number; karte: string; wind: number; kombosImmer: number; wertet: boolean;
}
/** Fester Satz im Schnellchat, siehe `schnellchat.ts` und `server/schnell.js`. */
export interface SchnellAn { was: string; an?: number; figur?: Wahl; minuten?: number; um?: number }
export interface Schnell extends SchnellAn { anName?: string | null }
export interface ChatZeile { nr: number; name: string | null; sitz: number; clan: Kuerzel | null; text: string; zeit: number; schnell?: Schnell }
export type VomServer =
  | LobbyStand | Start
  | { art: 'ausstieg'; kampf: number; wer: number; ab: number; letzte: [number, number, number][] }
  | { art: 'gewertet'; kampf: number; punkte: ([number, number] | null)[]; abbruch: boolean }
  | { art: 'hinweis'; was: 'kroneNein' | 'absage' | 'neuerChef'; name: string | null; sitz: number }
  | { art: 'hinweis'; was: 'stimme' | 'entschieden'; wert: string; name: string | null; sitz: number }
  | { art: 'chat'; zeilen: ChatZeile[] } | { art: 'chatZuSchnell' };
export type AnServer =
  | { art: '#hallo'; zeichen: string; fassung: string; figur: Wahl; kleid: number; skin: string; ring: number; kampf: number; schnell: boolean }
  | { art: '#setze'; figur?: Wahl; kleid?: number; skin?: string; team?: 0 | 1 | 2; bereit?: boolean }
  | { art: '#regeln'; schritt?: 'lobby' | 'kampf'; modus?: Spielart; leben?: number; karte?: string; wind?: number }
  | ({ art: '#stimme' } & Stimme)
  | { art: '#krone' | '#raus'; sitz: number }
  | { art: '#kroneAntwort'; ja: boolean }
  | { art: '#lade' | '#ladeNicht'; name: string }
  | { art: '#chat'; text: string }
  | ({ art: '#schnell' } & SchnellAn)
  | { art: '#start'; kombosImmer: number }
  | { art: '#ausstieg'; kampf: number; wer: number; ab: number; letzte: [number, number, number][] }
  | { art: '#ende'; kampf: number; plaetze: number[] | null }
  | { art: '#zurueck' } | { art: '#tschuess' };
type Leitung = ({ art: 'sdp'; sdp: RTCSessionDescriptionInit } | { art: 'eis'; eis: RTCIceCandidateInit }) & { von?: number; an: number };

export interface Horcher {
  /** Die Leitung zum Server steht: jetzt melden, wer da ist. */
  offen(): void;
  nachricht(n: VomServer): void;
  paket(sitz: number, p: Uint8Array): void;
  /** Der Server will uns nicht (mehr). */
  zu(grund: 'voll' | 'raus' | 'ersetzt'): void;
}

const ZEICHEN = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const zufall = (n: number) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => ZEICHEN[b % ZEICHEN.length]).join('');
export const neuerRaum = () => zufall(8);
export const istRaum = (s: string | null): s is string => /^[A-Z0-9]{6,12}$/.test(s ?? '');

/** Bleibt beim Neuladen gleich, damit man nach einem Funkloch denselben Platz bekommt. */
function kennung(): string {
  try {
    const da = sessionStorage.getItem('ich') ?? zufall(16);
    sessionStorage.setItem('ich', da);
    return da;
  } catch { return zufall(16); }
}

/** Leitung zum Server, die sich nach einem Funkloch selbst neu aufbaut. */
export class Serverleitung {
  private ws: WebSocket | null = null;
  private versuch = 0;
  private uhr = 0;
  private antwort = 0;
  private aus = false;
  private readonly puls: number;

  constructor(private readonly weg: () => string, private readonly h: { offen(): void; text(n: unknown): void; bytes?(p: Uint8Array): void; zu?(code: number): boolean }) {
    this.waehle();
    // Tote Leitungen merkt der Browser oft erst nach Minuten
    this.puls = window.setInterval(() => {
      const ws = this.ws;
      if (!ws) return;
      // Nicht auf die Abmeldung warten: Ist das Netz weg, kommt sie nie
      if (ws.readyState >= WebSocket.CLOSING || performance.now() - this.antwort > 7000) this.neuWaehlen(ws);
      else if (ws.readyState === WebSocket.OPEN) ws.send('?');
    }, 2500);
  }

  get steht(): boolean { return this.ws?.readyState === WebSocket.OPEN; }

  private waehle(): void {
    if (this.aus) return;
    const ws = new WebSocket(`${SERVER}${this.weg()}`);
    ws.binaryType = 'arraybuffer';
    this.ws = ws;
    this.antwort = performance.now();
    ws.onopen = () => { this.versuch = 0; this.antwort = performance.now(); this.h.offen(); };
    ws.onmessage = (e: MessageEvent<string | ArrayBuffer>) => {
      this.antwort = performance.now();
      if (typeof e.data !== 'string') return this.h.bytes?.(new Uint8Array(e.data));
      if (e.data === '!') return;
      let n: unknown;
      try { n = JSON.parse(e.data); } catch { return; }
      this.h.text(n);
    };
    ws.onclose = (e) => {
      if (this.ws !== ws || this.aus) return;
      if (e.code >= 4000 && this.h.zu?.(e.code)) return this.schliesse();
      this.neuWaehlen(ws);
    };
  }
  private neuWaehlen(alt: WebSocket): void {
    this.ws = null;
    alt.onmessage = alt.onclose = null;
    alt.close();
    clearTimeout(this.uhr);
    this.uhr = window.setTimeout(() => this.waehle(), Math.min(8000, 300 * 2 ** this.versuch++));
  }

  sage(n: object): void { if (this.steht) this.ws!.send(JSON.stringify(n)); }
  bytes(p: Uint8Array): void { if (this.steht && this.ws!.bufferedAmount < 20_000) this.ws!.send(p as Uint8Array<ArrayBuffer>); }
  schliesse(): void {
    this.aus = true;
    clearInterval(this.puls);
    clearTimeout(this.uhr);
    this.ws?.close();
  }
}

interface Gegenstelle { nr: number; pc: RTCPeerConnection; kanal: RTCDataChannel | null; eis: RTCIceCandidateInit[]; seit: number; versuche: number }

/**
 * Verbindet alle in einer Lobby. Der Server bringt sie zusammen, danach redet jedes Gerät mit jedem direkt (WebRTC).
 * Wo das Netz das nicht zulässt, laufen die Spielpakete gebündelt über den Server.
 */
export class Verbindung {
  private readonly andere = new Map<number, Gegenstelle>();
  private leute: readonly Mitglied[] = [];
  private ich = -1;
  private readonly server: Serverleitung;
  private readonly umwege = new Map<number, Uint8Array>();
  private takt = 0;
  private readonly wache: number;

  constructor(raum: string, private readonly h: Horcher) {
    const ich = kennung();
    this.server = new Serverleitung(() => `/raum/${raum}?ich=${ich}`, {
      offen: () => h.offen(),
      text: (n) => this.lies(n as VomServer | Leitung),
      bytes: (p) => h.paket(p[0]!, p.subarray(1)),
      zu: (code) => {
        const grund = ({ 4000: 'voll', 4001: 'ersetzt', 4003: 'raus' } as const)[code];
        if (grund) h.zu(grund);
        return !!grund;
      },
    });
    // Klappt eine direkte Leitung nicht, noch ein paarmal anrufen
    this.wache = window.setInterval(() => this.rufeAlle(), 4000);
  }

  private offen(sitz: number): RTCDataChannel | null { const k = this.andere.get(sitz)?.kanal; return k?.readyState === 'open' ? k : null; }
  /** Reden alle ohne Umweg miteinander? */
  get direkt(): boolean { return this.leute.length > 1 && this.leute.every((m) => m.sitz === this.ich || this.offen(m.sitz)); }

  private lies(n: VomServer | Leitung): void {
    if (n.art === 'sdp') { void this.sdp(n.von!, n.sdp).catch(() => undefined); return; }
    if (n.art === 'eis') {
      const g = this.andere.get(n.von!);
      if (g?.pc.remoteDescription) void g.pc.addIceCandidate(n.eis).catch(() => undefined);
      else g?.eis.push(n.eis);
      return;
    }
    if (n.art === 'lobby') {
      this.leute = n.leute;
      this.ich = n.ich;
      for (const [sitz, g] of this.andere) if (!n.leute.some((m) => m.sitz === sitz && (m.nr === g.nr || g.nr < 0))) this.lege(sitz);
      this.rufeAlle();
    }
    this.h.nachricht(n);
  }

  private lege(sitz: number): void {
    const g = this.andere.get(sitz);
    this.andere.delete(sitz);
    g?.kanal?.close();
    g?.pc.close();
  }

  /** Der kleinere Sitz ruft an, der größere wartet. */
  private rufeAlle(): void {
    if (typeof RTCPeerConnection === 'undefined') return;
    for (const m of this.leute) {
      if (m.sitz <= this.ich || !m.da || this.offen(m.sitz)) continue;
      const g = this.andere.get(m.sitz);
      if (g && (performance.now() - g.seit < 7000 || g.versuche > 3)) continue;
      const neu = this.neueLeitung(m.sitz, m.nr, (g?.versuche ?? 0) + 1), { pc } = neu;
      // Verlorene Pakete nicht noch einmal schicken: Das nächste enthält alles Fehlende
      this.nimm(neu, m.sitz, pc.createDataChannel('spiel', { ordered: false, maxRetransmits: 0 }));
      void pc.setLocalDescription().then(() => { if (pc.localDescription) this.roh({ art: 'sdp', an: m.sitz, sdp: pc.localDescription }); }).catch(() => undefined);
    }
  }
  private nimm(g: Gegenstelle, sitz: number, k: RTCDataChannel): void {
    k.binaryType = 'arraybuffer';
    k.onmessage = (e: MessageEvent<ArrayBuffer>) => { if (e.data instanceof ArrayBuffer) this.h.paket(sitz, new Uint8Array(e.data)); };
    g.kanal = k;
  }
  private neueLeitung(sitz: number, nr: number, versuche: number): Gegenstelle {
    this.lege(sitz);
    const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }] });
    const g: Gegenstelle = { nr, pc, kanal: null, eis: [], seit: performance.now(), versuche };
    this.andere.set(sitz, g);
    pc.onicecandidate = (e) => { if (e.candidate && this.andere.get(sitz) === g) this.roh({ art: 'eis', an: sitz, eis: e.candidate.toJSON() }); };
    pc.ondatachannel = (e) => this.nimm(g, sitz, e.channel);
    return g;
  }
  private async sdp(sitz: number, s: RTCSessionDescriptionInit): Promise<void> {
    if (typeof RTCPeerConnection === 'undefined') return;
    const g = s.type === 'offer' ? this.neueLeitung(sitz, this.leute.find((m) => m.sitz === sitz)?.nr ?? -1, 0) : this.andere.get(sitz);
    if (!g) return;
    await g.pc.setRemoteDescription(s);
    if (s.type === 'offer') {
      await g.pc.setLocalDescription();
      if (g.pc.localDescription) this.roh({ art: 'sdp', an: sitz, sdp: g.pc.localDescription });
    }
    for (const e of g.eis.splice(0)) await g.pc.addIceCandidate(e).catch(() => undefined);
  }

  private roh(n: Leitung): void { this.server.sage(n); }
  sage(n: AnServer): void { this.server.sage(n); }

  /** Spielpaket auf dem schnellsten Weg. Geht es verloren, gleicht das nächste es aus. */
  sende(sitz: number, p: Uint8Array): void {
    const k = this.offen(sitz);
    if (k) { if (k.bufferedAmount < 20_000) k.send(p as Uint8Array<ArrayBuffer>); } else this.umwege.set(sitz, p);
  }
  /** Schickt alles, was über den Server muss, in einem Stück. Nur jedes zweite Mal, das schont den kostenlosen Server. */
  schub(): void {
    if (!this.umwege.size || this.takt++ % 2) return;
    const teile = [...this.umwege], b = new Uint8Array(teile.reduce((s, [, p]) => s + 3 + p.length, 0));
    let i = 0;
    for (const [sitz, p] of teile) { b.set([sitz, p.length >> 8, p.length & 255], i); b.set(p, i + 3); i += 3 + p.length; }
    this.umwege.clear();
    this.server.bytes(b);
  }

  schliesse(): void {
    clearInterval(this.wache);
    for (const s of [...this.andere.keys()]) this.lege(s);
    this.server.schliesse();
  }
}
