import { expect, it } from 'vitest';
// @ts-expect-error reines JavaScript des Servers
import { pruefeAbo, verschluessle } from '../server/push.js';

const b64 = (b: ArrayBuffer | Uint8Array) => Buffer.from(b as Uint8Array).toString('base64url');
const hkdf = async (salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, n: number) =>
  new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: salt as BufferSource, info: info as BufferSource }, await crypto.subtle.importKey('raw', ikm as BufferSource, 'HKDF', false, ['deriveBits']), n * 8));

it('Meldungen kann nur das Gerät des Eingeladenen lesen (RFC 8291)', async () => {
  const paar = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']) as CryptoKeyPair;
  const er = new Uint8Array(await crypto.subtle.exportKey('raw', paar.publicKey)), auth = crypto.getRandomValues(new Uint8Array(16));
  const d: Uint8Array = await verschluessle({ p256dh: b64(er), auth: b64(auth) }, 'Hallo Lobby');
  const salz = d.slice(0, 16), server = d.slice(21, 86);
  expect([...d.slice(16, 21)]).toEqual([0, 0, 16, 0, 65]);
  const gemeinsam = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', server, { name: 'ECDH', namedCurve: 'P-256' }, false, []) }, paar.privateKey, 256));
  const grund = await hkdf(auth, gemeinsam, Buffer.concat([Buffer.from('WebPush: info\0'), er, server]), 32);
  const k = await crypto.subtle.importKey('raw', await hkdf(salz, grund, Buffer.from('Content-Encoding: aes128gcm\0'), 16) as BufferSource, 'AES-GCM', false, ['decrypt']);
  const klar = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: await hkdf(salz, grund, Buffer.from('Content-Encoding: nonce\0'), 12) as BufferSource }, k, d.slice(86));
  expect(Buffer.from(klar).toString()).toBe('Hallo Lobby\x02');
});

it('Meldungen gehen nur an die Push-Dienste der Browser', () => {
  const keys = { p256dh: b64(new Uint8Array(65)), auth: b64(new Uint8Array(16)) };
  const darf = (endpoint: string) => !!pruefeAbo({ endpoint, keys });
  expect(['https://fcm.googleapis.com/fcm/send/x', 'https://web.push.apple.com/x', 'https://updates.push.services.mozilla.com/x', 'https://wns2-by3p.notify.windows.com/w/x'].every(darf)).toBe(true);
  expect(['http://fcm.googleapis.com/x', 'https://example.com/x', 'https://fcm.googleapis.com.example.com/x', 'https://127.0.0.1/x', 'https://fcm.googleapis.com:8080/x'].some(darf)).toBe(false);
  expect(pruefeAbo({ endpoint: 'https://fcm.googleapis.com/x' })).toBeNull();
});
