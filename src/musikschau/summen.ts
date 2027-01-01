/** Vorsummen: aus einer Aufnahme werden Noten. Alles auf dem Gerät, ohne Netz. Tonhöhe nach McLeod (normierte Differenz), danach auf Takt und Tonart gerückt. */
import { RASTER } from './satz';

export interface Summton { t: number; d: number; n: number }

/** Tonhöhe eines kurzen Stücks in Hertz, mit Sicherheit von 0 bis 1. Null: kein klarer Ton. */
export function tonhoehe(x: Float32Array, rate: number): { hz: number; sicher: number } | null {
  const n = x.length, von = Math.floor(rate / 1000), bis = Math.min(n >> 1, Math.ceil(rate / 75)), w = new Float32Array(bis + 1);
  let laut = 0;
  for (const v of x) laut += v * v;
  if (laut / n < 0.00004) return null;
  for (let k = 0; k <= bis; k++) { let r = 0, m = 0; for (let i = 0; i < n - k; i++) { const a = x[i]!, b = x[i + k]!; r += a * b; m += a * a + b * b; } w[k] = m ? (2 * r) / m : 0; }
  // Gipfel zwischen zwei Nulldurchgängen, der erste hohe gewinnt, sonst rutscht es eine Oktave zu tief
  const gipfel: number[] = [];
  let i = 1;
  while (i < bis && w[i]! > 0) i++;
  for (let best = 0; i < bis; i++) { if (w[i]! > 0) { if (!best || w[i]! > w[best]!) best = i; } else if (best) { gipfel.push(best); best = 0; } if (i === bis - 1 && best) gipfel.push(best); }
  const hoechster = Math.max(0, ...gipfel.map((g) => w[g]!)), g = gipfel.find((k) => k >= von && w[k]! >= 0.88 * hoechster);
  if (!g || w[g]! < 0.75) return null;
  const a = w[g - 1]!, b = w[g]!, c = w[g + 1] ?? b, um = a - 2 * b + c ? (0.5 * (a - c)) / (a - 2 * b + c) : 0;
  return { hz: rate / (g + um), sicher: b };
}

/** Macht aus der Aufnahme Noten auf dem Raster. `leiter`: erlaubte Tonklassen, leer lässt alles zu. */
export function inNoten(x: Float32Array, rate: number, tempo: number, drei: boolean, leiter: number[]): Summton[] {
  // Grob abtasten reicht für die Stimme und hält das Handy flott
  const teil = Math.max(1, Math.round(rate / 11_025)), klein = new Float32Array(Math.floor(x.length / teil));
  for (let i = 0; i < klein.length; i++) { let s = 0; for (let j = 0; j < teil; j++) s += x[i * teil + j]!; klein[i] = s / teil; }
  const r = rate / teil, fenster = Math.round(r * 0.06), schritt = Math.round(r * 0.02), spur: (number | null)[] = [], kraft: number[] = [];
  for (let i = 0; i + fenster <= klein.length; i += schritt) { const s = klein.subarray(i, i + fenster), p = tonhoehe(s, r); let e = 0; for (const v of s) e += v * v; kraft.push(Math.sqrt(e / fenster)); spur.push(p && p.hz > 70 && p.hz < 1100 ? 69 + 12 * Math.log2(p.hz / 440) : null); }
  const glatt = spur.map((v, i) => { if (v === null) return null; const u = spur.slice(Math.max(0, i - 2), i + 3).filter((y): y is number => y !== null).sort((a, b) => a - b); return u[u.length >> 1]!; });
  const noten: { a: number; b: number; h: number[] }[] = [];
  let jetzt: { a: number; b: number; h: number[] } | null = null;
  glatt.forEach((v, i) => {
    const mitte = jetzt ? jetzt.h.slice(-8).reduce((a, b) => a + b, 0) / Math.min(8, jetzt.h.length) : 0;
    // Neuer Ton bei Stille, bei einem Sprung oder wenn nach einem Absacken neu angesetzt wird
    const neuAngesetzt = i > 2 && kraft[i]! > 1.7 * kraft[i - 2]! && jetzt && i - jetzt.a > 5;
    if (jetzt && (v === null || Math.abs(v - mitte) > 0.75 || neuAngesetzt)) { noten.push(jetzt); jetzt = null; }
    if (v !== null) { if (!jetzt) jetzt = { a: i, b: i, h: [] }; jetzt.b = i + 1; jetzt.h.push(v); }
  });
  if (jetzt) noten.push(jetzt);
  const gut = noten.filter((n) => n.b - n.a >= 4);
  if (!gut.length) return [];
  const sek = schritt / r, null_ = gut[0]!.a * sek, feld = drei ? 8 : 12, rund = (s: number) => Math.round(((s / 60) * tempo * RASTER) / feld) * feld;
  // Die Stimmung des Sängers ausgleichen: alle liegen meist um denselben Bruchteil daneben
  const mitteln = (h: number[]) => [...h].sort((a, b) => a - b)[h.length >> 1]!, schief = mitteln(gut.map((n) => { const m = mitteln(n.h); return m - Math.round(m); }));
  const aus: Summton[] = [];
  for (const n of gut) {
    let hoch = Math.round(mitteln(n.h) - schief);
    if (leiter.length && !leiter.includes(((hoch % 12) + 12) % 12)) hoch += leiter.includes((((hoch + (mitteln(n.h) - schief > hoch ? 1 : -1)) % 12) + 12) % 12) ? (mitteln(n.h) - schief > hoch ? 1 : -1) : mitteln(n.h) - schief > hoch ? -1 : 1;
    const t = rund(n.a * sek - null_), ende = Math.max(t + feld, rund(n.b * sek - null_)), davor = aus[aus.length - 1];
    if (davor && t <= davor.t) { davor.d = Math.max(davor.d, ende - davor.t); continue; }
    if (davor && davor.t + davor.d > t) davor.d = t - davor.t;
    aus.push({ t, d: ende - t, n: hoch });
  }
  // In die Lage der Melodie holen, tiefe Stimmen singen eine oder zwei Oktaven darunter
  const lage = mitteln(aus.map((a) => a.n)), um = Math.round((69 - lage) / 12) * 12;
  return aus.map((a) => ({ ...a, n: a.n + um }));
}

/** Nimmt bis zum Aufruf von `stopp` auf. Echo- und Rauschunterdrückung aus, sie verbiegen Musik. Manche iPhones halten sich nicht daran. */
export async function nimmAuf(laut: (w: number) => void): Promise<{ stopp(): Promise<Blob> }> {
  const strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
  const auf = new MediaRecorder(strom), teile: Blob[] = [], c = new AudioContext(), m = c.createAnalyser(), w = new Float32Array(1024);
  auf.ondataavailable = (e) => { if (e.data.size) teile.push(e.data); };
  m.fftSize = 1024;
  c.createMediaStreamSource(strom).connect(m);
  const uhr = window.setInterval(() => { m.getFloatTimeDomainData(w); laut(Math.min(1, Math.sqrt(w.reduce((a, x) => a + x * x, 0) / w.length) * 7)); }, 60);
  auf.start(500);
  return { stopp: () => new Promise((ja) => { auf.onstop = () => { clearInterval(uhr); strom.getTracks().forEach((t) => t.stop()); void c.close().catch(() => undefined); ja(new Blob(teile, { type: auf.mimeType })); }; if (auf.state === 'inactive') auf.onstop(new Event('stop')); else auf.stop(); }) };
}
