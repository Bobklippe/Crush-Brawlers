// Stellt `steckt` für 2 gegen 2 und 3 gegen 3 ein: alle Computer gleich angriffslustig, damit es auch für Menschen stimmt.
//   node werkzeuge/balance/teams.mjs [Kämpfe je Runde] [Runden]     Vorher einmal `balance.mjs plan` aufrufen, das bündelt den Rechenkern.
import { cpus } from 'node:os';
import { Worker } from 'node:worker_threads';
import { modell } from './modell.mjs';
const kern = new URL('../../.werkzeuge/balance/kern.mjs', import.meta.url).href, { daten, MODI } = await import(kern);
const [zahl = '6000', runden = '6'] = process.argv.slice(2), D = daten(), F = Object.keys(D.figuren), A = Object.keys(D.arenen), M = ['2g2', '3g3'];
const K = Array.from({ length: Math.max(1, cpus().length - 1) }, () => new Worker(new URL('arbeiter.mjs', import.meta.url), { workerData: { kern } }));
const zieh = () => { const l = [...F, F[Math.random() * F.length | 0]]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const S = Object.fromEntries(F.map((f) => [f, [...D.figuren[f].steckt]]));
for (let r = 0; r <= Number(runden); r++) {
  const Q = Array.from({ length: Number(zahl) }, (_, i) => ({ a: A[i % A.length], m: M[(i / A.length | 0) % 2], w: zieh().slice(0, (i / A.length | 0) % 2 ? 6 : 4), st: 'schwer', s: 1 + Math.random() * 9e8 | 0, gleich: true })), E = new Array(Q.length);
  let i = 0;
  await Promise.all(K.map((w) => new Promise((fertig) => {
    w.postMessage({ setze: Object.fromEntries(F.map((f) => [f, { steckt: S[f] }])) }); let ab = 0;
    const los = () => { if (i >= Q.length) { w.off('message', da); return fertig(); } ab = i; i += 6; w.postMessage({ auftraege: Q.slice(ab, ab + 6) }); };
    const da = (m) => { m.aus.forEach((e, j) => { E[ab + j] = { ...Q[ab + j], ...e }; }); los(); };
    w.on('message', da); los();
  })));
  console.log(`Runde ${r}: ` + F.map((f) => `${f} ${M.map((m, j) => { const q = modell(E.filter((e) => e.m === m), MODI)(f), alt = S[f][5 + j]; if (r < Number(runden) && Math.abs(q.p - 50) > 1.5) S[f][5 + j] = Math.round(Math.min(128, Math.max(80, alt * (1 + Math.max(-0.06, Math.min(0.06, q.x * 0.18)))))); return `${alt}: ${q.p.toFixed(0)} %`; }).join(' / ')}`).join(' | '));
}
await Promise.all(K.map((w) => w.terminate()));
