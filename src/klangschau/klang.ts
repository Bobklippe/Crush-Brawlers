/** Alles, was der Klang-Editor mit Tönen macht: laden, zeichnen, abspielen, als Vorlage beschreiben, auf dem Gerät aufheben. */
let ctx: AudioContext | null = null;
/** Browser erlauben Ton erst nach einem Tipp, deshalb entsteht er beim ersten Gebrauch. */
export function ton(): AudioContext { ctx ??= new AudioContext({ latencyHint: 'interactive' }); if (ctx.state === 'suspended') void ctx.resume(); return ctx; }
export const entschluessle = (b: ArrayBuffer): Promise<AudioBuffer> => new OfflineAudioContext(1, 1, 48_000).decodeAudioData(b);
/** Unsere Dateien beginnen mit einem Knacks bei 0,02 s, weil MP3 den Anfang je nach Browser verschiebt. Gibt zurück, um wie viel. */
export function versatz(b: AudioBuffer): number { const i = b.getChannelData(0).subarray(0, Math.round(0.15 * b.sampleRate)).findIndex((x) => Math.abs(x) > 0.4); return i < 0 ? 0 : i / b.sampleRate - 0.02; }

/** Ein Ausschnitt aus einem Ton. Zeiten in Sekunden, Lautstärke und Tonhöhe als Faktor. */
export interface Schnitt { von: number; bis: number; laut: number; hoehe: number }
let laufend: AudioBufferSourceNode[] = [];
export function still(): void { for (const q of laufend) try { q.stop(); } catch { /* schon zu Ende */ } laufend = []; }
export const klingt = (): boolean => laufend.length > 0;
export function spiele(b: AudioBuffer, s: Schnitt): void {
  const c = ton(), q = c.createBufferSource(), g = c.createGain(), t = c.currentTime, d = Math.max(0.02, (s.bis - s.von) / s.hoehe), weich = Math.min(0.012, d / 4);
  q.buffer = b;
  q.playbackRate.value = s.hoehe;
  // Harte Schnitte knacken, deshalb an beiden Enden ganz kurz ein- und ausblenden
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(s.laut, t + 0.002); g.gain.setValueAtTime(s.laut, t + d - weich); g.gain.linearRampToValueAtTime(0, t + d);
  q.connect(g).connect(c.destination);
  q.start(t, s.von, s.bis - s.von);
  laufend.push(q);
  q.onended = () => { laufend = laufend.filter((x) => x !== q); };
}

export function spitze(d: Float32Array): number { let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); return m; }
/** Lauteste Stelle je Spalte, die lauteste von allen ist 1. */
export function huelle(d: Float32Array, spalten: number): number[] {
  const n = d.length / spalten, h = Array.from({ length: spalten }, (_, i) => spitze(d.subarray(Math.floor(i * n), Math.max(Math.floor(i * n) + 1, Math.floor((i + 1) * n))))), hoch = Math.max(0.001, ...h);
  return h.map((x) => x / hoch);
}
/** Findet Anfang und Ende des Geräuschs, damit der Klang sofort da ist. */
export function anschlag(d: Float32Array, rate: number): { von: number; bis: number } {
  const dauer = d.length / rate, n = Math.max(20, Math.ceil(dauer * 200)), h = huelle(d, n), a = h.findIndex((x) => x > 0.08), z = n - 1 - [...h].reverse().findIndex((x) => x > 0.04);
  return a < 0 ? { von: 0, bis: dauer } : { von: Math.max(0, (a - 1) / n) * dauer, bis: Math.min(1, (z + 4) / n) * dauer };
}

/** Der Ausschnitt als WAV, zum Aufheben und zum Sichern. */
export function alsWav(b: AudioBuffer, von = 0, bis = b.duration): Blob {
  const r = b.sampleRate, d = b.getChannelData(0).subarray(Math.floor(von * r), Math.ceil(bis * r)), v = new DataView(new ArrayBuffer(44 + d.length * 2)), t = (i: number, s: string) => [...s].forEach((c, j) => v.setUint8(i + j, c.charCodeAt(0)));
  t(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, r, true); v.setUint32(28, r * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); t(36, 'data'); v.setUint32(40, d.length * 2, true);
  d.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true));
  return new Blob([v], { type: 'audio/wav' });
}

/** Eigene Aufnahmen liegen nur auf diesem Gerät, in der Datenbank des Browsers. */
const lager = (): Promise<IDBDatabase> => new Promise((ja, nein) => { const a = indexedDB.open('klangschau', 1); a.onupgradeneeded = () => a.result.createObjectStore('ton'); a.onsuccess = () => ja(a.result); a.onerror = () => nein(a.error); });
async function frage<T>(art: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await lager();
  try { return await new Promise((ja, nein) => { const q = f(db.transaction('ton', art).objectStore('ton')); q.onsuccess = () => ja(q.result); q.onerror = () => nein(q.error); }); } finally { db.close(); }
}
export const hebeAuf = (name: string, b: Blob): Promise<unknown> => frage('readwrite', (s) => s.put(b, name));
export const holeAuf = (name: string): Promise<Blob | undefined> => frage('readonly', (s) => s.get(name) as IDBRequest<Blob | undefined>);
export const wirfWeg = (name: string): Promise<unknown> => frage('readwrite', (s) => s.delete(name));
