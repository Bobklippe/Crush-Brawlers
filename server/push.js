// Meldungen auf Handy und PC, auch wenn das Spiel zu ist (Web Push, RFC 8291 und 8292). Der Inhalt ist verschlüsselt, der
// Push-Dienst des Browsers kann ihn nicht lesen. Der geheime Schlüssel liegt nur bei Cloudflare (`wrangler secret`).
export const OEFFENTLICH = 'BBZQUtS68rUBWWFock83IEcc4Wtmpaov52GiVvbjW_O9-AB6QoSpmMubX1j4dauy48ugqLvap7DY4EHHjXbOZaw';
const ABSENDER = 'https://bobklippe.github.io/Crush-Brawlers/';
/** Nur die Push-Dienste der Browser. Sonst könnte jemand den Server fremde Adressen aufrufen lassen. */
const DIENSTE = [/^fcm\.googleapis\.com$/, /^(.+\.)?push\.services\.mozilla\.com$/, /^(.+\.)?push\.apple\.com$/, /^.+\.notify\.windows\.com$/];

const text = (t) => new TextEncoder().encode(t);
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ausB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const zusammen = (...t) => { const a = new Uint8Array(t.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of t) { a.set(x, i); i += x.length; } return a; };

/** Prüft ein Abo vom Browser. Gibt nur das Nötige zurück oder null. */
export function pruefeAbo(abo) {
  try {
    const u = new URL(abo.endpoint), p = ausB64(abo.keys.p256dh), a = ausB64(abo.keys.auth);
    if (u.protocol !== 'https:' || u.port || !DIENSTE.some((d) => d.test(u.hostname)) || u.href.length > 1000 || p.length !== 65 || a.length !== 16) return null;
    return { url: u.href, p256dh: abo.keys.p256dh, auth: abo.keys.auth };
  } catch { return null; }
}

async function ableiten(salz, geheim, info, bytes) {
  const k = await crypto.subtle.importKey('raw', geheim, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: salz, info }, k, bytes * 8));
}

export async function verschluessle(abo, inhalt) {
  const er = ausB64(abo.p256dh), kurve = { name: 'ECDH', namedCurve: 'P-256' };
  const paar = await crypto.subtle.generateKey(kurve, true, ['deriveBits']), ich = new Uint8Array(await crypto.subtle.exportKey('raw', paar.publicKey));
  const gemeinsam = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', er, kurve, false, []) }, paar.privateKey, 256));
  const grund = await ableiten(ausB64(abo.auth), gemeinsam, zusammen(text('WebPush: info\0'), er, ich), 32), salz = crypto.getRandomValues(new Uint8Array(16));
  const k = await crypto.subtle.importKey('raw', await ableiten(salz, grund, text('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const kern = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: await ableiten(salz, grund, text('Content-Encoding: nonce\0'), 12) }, k, zusammen(text(inhalt), new Uint8Array([2])));
  return zusammen(salz, new Uint8Array([0, 0, 16, 0, 65]), ich, new Uint8Array(kern));
}

async function ausweis(url, geheim) {
  const p = ausB64(OEFFENTLICH), k = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: b64(p.slice(1, 33)), y: b64(p.slice(33)), d: geheim }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const t = `${b64(text('{"typ":"JWT","alg":"ES256"}'))}.${b64(text(JSON.stringify({ aud: new URL(url).origin, exp: Math.floor(Date.now() / 1000) + 43_200, sub: ABSENDER })))}`;
  return `vapid t=${t}.${b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, text(t)))}, k=${OEFFENTLICH}`;
}

/** Schickt eine Meldung. Antwort `false` heißt: Dieses Gerät gibt es nicht mehr. */
export async function melde(abo, inhalt, thema, geheim) {
  if (!geheim) return true;
  const r = await fetch(abo.url, { method: 'POST', redirect: 'manual', body: await verschluessle(abo, JSON.stringify(inhalt)), headers: { Authorization: await ausweis(abo.url, geheim), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '600', Urgency: 'high', Topic: thema } });
  return r.status !== 404 && r.status !== 410;
}
