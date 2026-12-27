import type { Wahl } from '../einstellungen';
import { SERVER } from './adresse';

/** Nachrichten zwischen den beiden Spielern, die sicher ankommen müssen. */
export type Nachricht =
  | { art: 'hallo'; fassung: string; figur: Wahl; bereit: boolean }
  | { art: 'start'; startwert: number; figuren: [Wahl, Wahl]; kombosImmer: number; runde: number }
  | { art: 'tschuess' };
type VomServer = { art: 'platz'; platz: 0 | 1; da: boolean } | { art: 'da' } | { art: 'weg' } | { art: 'voll' };
type Leitung = { art: 'sdp'; sdp: RTCSessionDescriptionInit } | { art: 'eis'; eis: RTCIceCandidateInit };

export interface Horcher {
  platz(platz: 0 | 1): void;
  /** Der andere ist im Raum oder hat ihn verlassen. */
  da(da: boolean): void;
  voll(): void;
  nachricht(n: Nachricht): void;
  paket(p: Uint8Array): void;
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

/**
 * Leitung zum anderen Spieler. Der Server bringt beide zusammen, danach reden die Geräte direkt miteinander (WebRTC).
 * Lässt das Netz das nicht zu, laufen auch die Spielpakete über den Server.
 */
export class Verbindung {
  private ws: WebSocket | null = null;
  private pc: RTCPeerConnection | null = null;
  private kanal: RTCDataChannel | null = null;
  private platz: 0 | 1 = 0;
  private versuch = 0;
  private uhr = 0;
  private readonly puls: number;
  private antwort = 0;
  private zu = false;
  private eis: RTCIceCandidateInit[] = [];
  private readonly ich = kennung();

  constructor(private readonly raum: string, private readonly h: Horcher) {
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

  get direkt(): boolean { return this.kanal?.readyState === 'open'; }

  private waehle(): void {
    if (this.zu) return;
    const ws = new WebSocket(`${SERVER}/raum/${this.raum}?ich=${this.ich}`);
    ws.binaryType = 'arraybuffer';
    this.ws = ws;
    this.antwort = performance.now();
    ws.onopen = () => { this.versuch = 0; this.antwort = performance.now(); };
    ws.onmessage = (e: MessageEvent<string | ArrayBuffer>) => {
      this.antwort = performance.now();
      if (typeof e.data !== 'string') this.h.paket(new Uint8Array(e.data));
      else if (e.data !== '!') { try { this.lies(JSON.parse(e.data) as VomServer | Leitung | Nachricht); } catch { /* Unlesbares überspringen */ } }
    };
    ws.onclose = (e) => {
      if (this.ws !== ws || this.zu) return;
      if (e.code === 4000 || e.code === 4001) return this.schliesse();    // voll oder in einem anderen Fenster offen
      this.neuWaehlen(ws);
    };
  }

  private neuWaehlen(alt: WebSocket): void {
    this.ws = null;
    alt.onmessage = alt.onclose = null;
    alt.close();
    clearTimeout(this.uhr);
    this.uhr = window.setTimeout(() => this.waehle(), Math.min(4000, 300 * 2 ** this.versuch++));
  }

  private lies(n: VomServer | Leitung | Nachricht): void {
    switch (n.art) {
      case 'platz':
        this.platz = n.platz;
        this.h.platz(n.platz);
        this.h.da(n.da);
        if (n.da && !this.direkt) this.verbinde();
        return;
      case 'da':
        this.h.da(true);
        if (!this.direkt) this.verbinde();
        return;
      case 'weg': this.h.da(false); return;
      case 'voll': this.h.voll(); return;
      case 'sdp': void this.sdp(n.sdp).catch(() => undefined); return;
      case 'eis':
        if (this.pc?.remoteDescription) void this.pc.addIceCandidate(n.eis).catch(() => undefined);
        else this.eis.push(n.eis);
        return;
      default: this.h.nachricht(n);
    }
  }

  private neueLeitung(): RTCPeerConnection {
    this.pc?.close();
    this.kanal = null;
    this.eis = [];
    const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }] });
    this.pc = pc;
    pc.onicecandidate = (e) => { if (e.candidate && this.pc === pc) this.roh({ art: 'eis', eis: e.candidate.toJSON() }); };
    const nimm = (k: RTCDataChannel) => {
      k.binaryType = 'arraybuffer';
      k.onmessage = (e: MessageEvent<ArrayBuffer>) => { if (e.data instanceof ArrayBuffer) this.h.paket(new Uint8Array(e.data)); };
      this.kanal = k;
    };
    // Verlorene Pakete nicht noch einmal schicken: Das nächste enthält alles Fehlende
    if (this.platz === 0) nimm(pc.createDataChannel('spiel', { ordered: false, maxRetransmits: 0 }));
    else pc.ondatachannel = (e) => nimm(e.channel);
    return pc;
  }

  /** Platz 0 ruft an, Platz 1 wartet auf den Anruf. */
  private verbinde(): void {
    if (this.platz !== 0 || typeof RTCPeerConnection === 'undefined') return;
    const pc = this.neueLeitung();
    void pc.setLocalDescription().then(() => { if (pc.localDescription) this.roh({ art: 'sdp', sdp: pc.localDescription }); }).catch(() => undefined);
  }

  private async sdp(s: RTCSessionDescriptionInit): Promise<void> {
    if (typeof RTCPeerConnection === 'undefined') return;
    const frueh = s.type === 'offer' ? [] : this.eis;
    const pc = s.type === 'offer' ? this.neueLeitung() : this.pc;
    if (!pc) return;
    await pc.setRemoteDescription(s);
    if (s.type === 'offer') {
      await pc.setLocalDescription();
      if (pc.localDescription) this.roh({ art: 'sdp', sdp: pc.localDescription });
    }
    for (const e of [...frueh, ...this.eis.splice(0)]) await pc.addIceCandidate(e).catch(() => undefined);
  }

  private roh(n: Leitung | Nachricht): void {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(n));
  }
  sage(n: Nachricht): void { this.roh(n); }

  /** Spielpaket auf dem schnellsten Weg. Geht es verloren, gleicht das nächste es aus. */
  sende(p: Uint8Array): void {
    const daten = p as Uint8Array<ArrayBuffer>;
    if (this.kanal?.readyState === 'open') { if (this.kanal.bufferedAmount < 20_000) this.kanal.send(daten); }
    else if (this.ws?.readyState === WebSocket.OPEN && this.ws.bufferedAmount < 20_000) this.ws.send(daten);
  }

  schliesse(): void {
    this.zu = true;
    clearInterval(this.puls);
    clearTimeout(this.uhr);
    this.kanal?.close();
    this.pc?.close();
    this.ws?.close();
  }
}
