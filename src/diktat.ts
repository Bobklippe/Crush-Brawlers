/**
 * Diktieren in ein Textfeld. Aufgenommen wird im Browser, geschrieben hat es danach ein großes Sprachmodell auf dem Server
 * (`diktat` in `server/raum.js`), weil die eingebaute Erkennung der Browser je nach Gerät versagt. Gespeichert wird die Aufnahme nirgends.
 * Die Texte stehen hier und nicht in `texte.ts`, weil die Editoren nur Deutsch können und sonst die Spielsprache bekämen.
 */
import { mitBildern } from './bilder';
import './diktat.css';
import { Ablehnung, konto } from './netz/konto';

const TEXTE = {
  de: { mikro: 'Diktieren', hoere: 'Ich höre zu …', schreibe: 'Wird aufgeschrieben …', moment: 'Einen Moment …', fertig: 'Fertig', abbruch: 'Abbrechen', nochmal: 'Noch einmal versuchen', neu: 'Noch einmal sprechen', zu: 'Schließen',
    gesperrt: 'Das Mikrofon ist gesperrt. Tippe oben neben der Adresse auf das Symbol und erlaube das Mikrofon.', keins: 'Ich finde kein Mikrofon.', stumm: 'Ich habe nichts gehört. Sprich etwas näher am Mikrofon.',
    abgemeldet: 'Zum Diktieren musst du im Spiel angemeldet sein.', nurTeam: 'Diktieren geht nur im Clan HenSoKai.', zuoft: 'Das war gerade sehr viel. Bitte in ein paar Minuten noch einmal.', netz: 'Das hat nicht geklappt. Deine Aufnahme ist noch da.', offline: 'Keine Verbindung. Versuch es gleich noch einmal.',
    leer: 'Die freien Minuten sind gerade aufgebraucht. Sprich es bitte noch einmal, jetzt schreibt dein Browser mit.', keineErkennung: 'Für heute sind die freien Minuten aufgebraucht. Nimm bis morgen das Mikrofon auf deiner Tastatur.' },
  en: { mikro: 'Dictate', hoere: 'Listening …', schreibe: 'Writing it down …', moment: 'One moment …', fertig: 'Done', abbruch: 'Cancel', nochmal: 'Try again', neu: 'Speak again', zu: 'Close',
    gesperrt: 'The microphone is blocked. Tap the icon next to the address and allow the microphone.', keins: 'No microphone found.', stumm: 'I did not hear anything. Speak a little closer to the microphone.',
    abgemeldet: 'You need to be signed in to dictate.', nurTeam: 'Only the HenSoKai clan can dictate.', zuoft: 'That was a lot. Please try again in a few minutes.', netz: 'That did not work. Your recording is still here.', offline: 'No connection. Please try again in a moment.',
    leer: 'The free minutes have just run out. Please say it again, your browser is writing now.', keineErkennung: 'The free minutes for today are used up. Use the microphone on your keyboard until tomorrow.' },
};
type Wort = keyof typeof TEXTE.de;
const sag = (w: Wort) => TEXTE[document.documentElement.lang === 'en' ? 'en' : 'de'][w];
/** So lange darf eine Aufnahme höchstens sein, in Sekunden. Danach wird sie von selbst aufgeschrieben. */
const LAENGSTENS = 120, RATE = 16_000;

/** Gerade wird diktiert: Dann darf die Seite nichts neu zeichnen und sich nicht neu laden. */
export const diktiert = (): boolean => !!document.querySelector('dialog.diktat');

/** Runder Knopf mit Mikrofon. `feld` wird erst am Ende gesucht, weil Listen dazwischen neu gezeichnet werden. */
export function mikrofon(feld: () => HTMLTextAreaElement | null): HTMLButtonElement {
  const k = document.createElement('button');
  k.type = 'button';
  k.className = 'mikro';
  k.title = sag('mikro');
  k.setAttribute('aria-label', k.title);
  k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>';
  k.addEventListener('click', (e) => { e.stopPropagation(); if (!diktiert()) void diktiere(feld); });
  return k;
}
/** Setzt den Knopf in die Ecke eines Textfeldes. */
export function mitMikrofon(feld: HTMLTextAreaElement, suche: () => HTMLTextAreaElement | null = () => feld): HTMLElement {
  const h = document.createElement('div');
  h.className = 'mitMikro';
  feld.replaceWith(h);
  h.append(feld, mikrofon(suche));
  mitBildern(h, feld, suche);
  return h;
}

/** Spracherkennung des Browsers, die zweite Wahl. TypeScript kennt sie nicht, Chrome und Safari haben sie unter altem Namen. */
interface Erkenner {
  lang: string; continuous: boolean; interimResults: boolean; start(): void; stop(): void; abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null;
}
const Erkennung = (): (new () => Erkenner) | undefined => { const w = window as unknown as Record<string, (new () => Erkenner) | undefined>; return w.SpeechRecognition ?? w.webkitSpeechRecognition; };
const sprache = (): 'de' | 'en' => (document.documentElement.lang === 'en' && !navigator.language.startsWith('de') ? 'en' : 'de');

/** Fügt den Text an der Schreibmarke ein, mit Leerzeichen wo nötig. */
export function fuegeEin(f: HTMLTextAreaElement, neu: string, a = f.selectionStart, b = f.selectionEnd): void {
  const davor = f.value.slice(0, a), danach = f.value.slice(b);
  let t = (davor && !/\s$/.test(davor) ? ' ' : '') + neu + (danach && !/^\s/.test(danach) ? ' ' : '');
  if (f.maxLength > 0) t = t.slice(0, Math.max(0, f.maxLength - davor.length - danach.length));
  f.value = davor + t + danach;
  f.setSelectionRange(davor.length + t.length, davor.length + t.length);
  f.dispatchEvent(new Event('input', { bubbles: true }));
}

/** Macht aus der Aufnahme des Browsers einfaches WAV, einkanalig mit 16 kHz. Das versteht das Sprachmodell von jedem Gerät. Null heißt: Es war still. */
async function alsWav(roh: Blob): Promise<Blob | null> {
  const k = new OfflineAudioContext(1, 1, RATE), b = await k.decodeAudioData(await roh.arrayBuffer());
  if (b.duration < 0.3) return null;
  const o = new OfflineAudioContext(1, Math.ceil(b.duration * RATE), RATE), q = o.createBufferSource();
  q.buffer = b;
  q.connect(o.destination);
  q.start();
  const t = (await o.startRendering()).getChannelData(0);
  let laut = 0;
  for (const x of t) laut = Math.max(laut, Math.abs(x));
  if (laut < 0.012) return null;
  const v = new DataView(new ArrayBuffer(44 + t.length * 2)), schreib = (i: number, s: string) => [...s].forEach((c, j) => v.setUint8(i + j, c.charCodeAt(0)));
  schreib(0, 'RIFF'); v.setUint32(4, 36 + t.length * 2, true); schreib(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); schreib(36, 'data'); v.setUint32(40, t.length * 2, true);
  // Leise Aufnahmen anheben, das hilft beim Erkennen
  const mal = Math.min(8, 0.9 / laut) * 32767;
  t.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-32768, Math.min(32767, x * mal)), true));
  return new Blob([v], { type: 'audio/wav' });
}

async function diktiere(feld: () => HTMLTextAreaElement | null): Promise<void> {
  const start = feld(), von = start?.selectionStart ?? 0, bis = start?.selectionEnd ?? 0, alt = start?.value ?? '';
  const d = document.createElement('dialog'), p = document.createElement('p'), zeit = document.createElement('p'), bild = document.createElement('canvas'), reihe = document.createElement('div'), ab = document.createElement('button'), ok = document.createElement('button');
  d.className = 'diktat'; zeit.className = 'zeit'; ok.className = 'haupt'; ab.type = ok.type = 'button';
  p.setAttribute('role', 'status');
  reihe.append(ab, ok);
  d.append(p, zeit, bild, reihe);
  let strom: MediaStream | undefined, ton: AudioContext | undefined, erkenner: Erkenner | undefined, uhr = 0, zu = false;
  const still = () => { cancelAnimationFrame(uhr); strom?.getTracks().forEach((t) => t.stop()); void ton?.close().catch(() => undefined); strom = ton = undefined; if (erkenner) { erkenner.onend = erkenner.onresult = erkenner.onerror = null; erkenner.abort(); erkenner = undefined; } };
  const ende = () => { zu = true; still(); d.close(); d.remove(); };
  const klage = (w: Wort) => { still(); p.textContent = sag(w); zeit.textContent = ''; bild.hidden = true; ok.hidden = true; ab.hidden = false; ab.textContent = sag('zu'); };
  d.addEventListener('cancel', (e) => { e.preventDefault(); ende(); });
  // Das Spiel und die Editoren hören auf Tasten, hier sollen sie nichts auslösen
  for (const a of ['keydown', 'keyup', 'pointerdown', 'click']) d.addEventListener(a, (e) => e.stopPropagation());
  ab.onclick = ende;
  ab.textContent = sag('abbruch');
  ok.textContent = sag('fertig');
  ok.disabled = true;
  p.textContent = sag('moment');
  document.body.append(d);
  d.showModal();
  /** Setzt das Diktat ein. Hat sich der Text inzwischen geändert, kommt es ans Ende. */
  const fertig = (t: string) => {
    const f = feld();
    ende();
    if (f) { if (f.value === alt) fuegeEin(f, t, von, bis); else fuegeEin(f, t, f.value.length, f.value.length); }
  };
  /** Der Browser schreibt selbst mit, man sieht den Text beim Sprechen. Er hört nach jeder Pause auf und wird dann neu gestartet. */
  const mitBrowser = (): void => {
    const E = Erkennung();
    if (!E) return klage('keineErkennung');
    let bisher = '', gerade = '', schluss = false, leer = 0;
    bild.hidden = true;
    ok.hidden = false; ok.disabled = false; ok.textContent = sag('fertig'); ab.textContent = sag('abbruch');
    p.textContent = sag('hoere');
    zeit.textContent = '';
    const zeige = () => { zeit.textContent = `${bisher} ${gerade}`.trim(); };
    const horche = () => {
      const r = erkenner = new E();
      r.lang = sprache() === 'de' ? 'de-DE' : 'en-US';
      r.continuous = false;
      r.interimResults = true;
      r.onresult = (e) => { gerade = Array.from(e.results, (x) => x[0]!.transcript).join(' ').replace(/\s+/g, ' ').trim(); leer = 0; zeige(); };
      r.onerror = (e) => { if (e.error === 'not-allowed') klage('gesperrt'); else if (e.error === 'audio-capture') klage('keins'); else if (e.error === 'service-not-allowed' || e.error === 'language-not-supported') klage('keineErkennung'); else if (e.error === 'network') klage('offline'); };
      r.onend = () => {
        bisher = `${bisher} ${gerade}`.trim();
        gerade = '';
        zeige();
        if (schluss || ++leer > 6) { if (bisher) fertig(bisher); else klage('stumm'); } else horche();
      };
      r.start();
    };
    ok.onclick = () => { ok.disabled = true; schluss = true; p.textContent = sag('schreibe'); erkenner?.stop(); setTimeout(() => { if (!zu && erkenner) { const t = `${bisher} ${gerade}`.trim(); if (t) fertig(t); else klage('stumm'); } }, 4000); };
    horche();
  };

  if (!konto.angemeldet) return klage('abgemeldet');
  try { await konto.diktatFrei(); } catch (e) {
    const g = e instanceof Ablehnung ? e.grund : 'netz';
    if (zu) return;
    if (g === 'leer') return mitBrowser();
    return klage(g === 'abgemeldet' || g === 'nurTeam' || g === 'zuoft' ? g : 'offline');
  }
  if (zu) return;
  try { strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); } catch (e) { return zu ? undefined : klage(e instanceof DOMException && e.name === 'NotAllowedError' ? 'gesperrt' : 'keins'); }
  if (zu) return still();

  const auf = new MediaRecorder(strom), teile: Blob[] = [], seit = performance.now();
  auf.ondataavailable = (e) => { if (e.data.size) teile.push(e.data); };
  // Balken zeigen, dass wirklich etwas ankommt
  ton = new AudioContext();
  const messer = ton.createAnalyser(), werte = new Float32Array(1024), verlauf: number[] = [], z = bild.getContext('2d')!;
  ton.createMediaStreamSource(strom).connect(messer);
  messer.fftSize = 1024;
  bild.width = 400 * devicePixelRatio; bild.height = 72 * devicePixelRatio;
  let zuletzt = 0;
  const male = (jetzt: number) => {
    uhr = requestAnimationFrame(male);
    const s = (jetzt - seit) / 1000;
    if (s >= LAENGSTENS) return ok.click();
    if (jetzt - zuletzt < 50) return;
    zuletzt = jetzt;
    messer.getFloatTimeDomainData(werte);
    verlauf.push(Math.min(1, Math.sqrt(werte.reduce((a, x) => a + x * x, 0) / werte.length) * 7));
    const n = 48, b = bild.width / n;
    if (verlauf.length > n) verlauf.shift();
    z.clearRect(0, 0, bild.width, bild.height);
    z.fillStyle = '#ffc861';
    verlauf.forEach((w, i) => { const h = Math.max(b * 0.5, w * bild.height); z.beginPath(); z.roundRect(bild.width - (verlauf.length - i) * b, (bild.height - h) / 2, b * 0.55, h, b * 0.27); z.fill(); });
    zeit.textContent = `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };
  uhr = requestAnimationFrame(male);
  auf.start(1000);
  p.textContent = sag('hoere');
  ok.disabled = false;

  let wav: Blob | null = null;
  const schreibe = async (): Promise<void> => {
    p.textContent = sag('schreibe');
    zeit.textContent = '';
    ok.hidden = true;
    bild.hidden = true;
    try {
      wav ??= await alsWav(new Blob(teile, { type: auf.mimeType }));
      const t = wav && await konto.diktat(wav, sprache());
      if (zu) return;
      if (!t) return klage('stumm');
      fertig(t);
    } catch (e) {
      if (zu) return;
      const g = e instanceof Ablehnung ? e.grund : 'netz';
      if (g === 'leer' && Erkennung()) { klage('leer'); ok.hidden = false; ok.disabled = false; ok.textContent = sag('neu'); ok.onclick = mitBrowser; return; }
      klage(g === 'leer' ? 'keineErkennung' : g === 'abgemeldet' || g === 'nurTeam' || g === 'zuoft' ? g : 'netz');
      if (wav && g !== 'abgemeldet' && g !== 'nurTeam' && g !== 'leer') { ok.hidden = false; ok.disabled = false; ok.textContent = sag('nochmal'); ok.onclick = () => void schreibe(); }
    }
  };
  ok.onclick = () => {
    ok.disabled = true;
    ok.onclick = null;
    auf.onstop = () => { still(); void schreibe(); };
    if (auf.state === 'inactive') { still(); void schreibe(); } else auf.stop();
  };
}
