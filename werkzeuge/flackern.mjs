// Findet flackernde Lichter und Linien: Bildpunkte, die von Bild zu Bild hin und her springen. Echte Bewegung und weiches Pulsieren zählen nicht.
// Aufruf: node werkzeuge/flackern.mjs [arena,arena|alle] [menue,kampf] [stufe] [breite hoehe dichte]   Bilder: pruefbilder/flackern_<arena>_<ort>.jpg, links das Bild, rechts die Stellen
import { starteBrowser } from './browser.mjs';
const [wo = 'alle', was = 'menue,kampf', stufe = 'hoch', b = '851', h = '393', d = '1.5'] = process.argv.slice(2), H = process.env.SEITE ?? 'http://localhost:5173/';
const HELD = { dachgarten: 'tilda', leuchtturm: 'onno', traummond: 'adnaya', traeger: 'kai', burgruine: 'sojina' };
const br = await starteBrowser(true);
for (const arena of wo === 'alle' ? Object.keys(HELD) : wo.split(',')) for (const ort of was.split(',')) {
  const ctx = await br.newContext({ viewport: { width: +b, height: +h }, deviceScaleFactor: +d }), s = await ctx.newPage();
  s.on('pageerror', (e) => console.log('FEHLER', e.message));
  await s.addInitScript(([arena, f, q]) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'onno'], arena, fassung: 2, qualitaet: q, sprache: 'de' })), [arena, HELD[arena], stufe]);
  await s.goto(`${H}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  await s.waitForFunction((o) => window.pruefung.welt.schauplatz === o, arena, { timeout: 60000 });
  await s.waitForTimeout(2500);
  const r = await s.evaluate((ort) => {
    const p = window.pruefung, w = p.welt, V = w.kamera.position.constructor, c = document.querySelector('#bild');
    if (ort === 'kampf') p.starte();
    w.ohneFiguren = true; p.lauf(150);
    const B = c.width, Hh = c.height, k = new OffscreenCanvas(B, Hh), x = k.getContext('2d', { willReadFrequently: true }), n = B * Hh;
    const summe = new Float32Array(n); let alt = null, da = null;
    // Drei Abschnitte, damit auch seltene Stellen und andere Blickwinkel drankommen
    for (let teil = 0; teil < 3; teil++) {
      alt = da = null;
      for (let i = 0; i < 40; i++) {
        // Im Kampf gleitet eine feste Kamera ganz langsam, sonst zählt jedes schnell vorbeiziehende Muster mit
        if (ort === 'kampf') w.fest = { auge: new V([0, -7, 7][teil] + i * .004, 3.5 + i * .002, 21), ziel: new V([0, -7, 7][teil] + i * .004, 2.6, 0) };
        p.lauf(1);
        x.drawImage(c, 0, 0); const q = x.getImageData(0, 0, B, Hh).data, l = new Float32Array(n), dn = new Float32Array(n);
        for (let j = 0, m = 0; j < n; j++, m += 4) { l[j] = q[m] * .3 + q[m + 1] * .59 + q[m + 2] * .11; if (alt) { dn[j] = l[j] - alt[j]; if (da) { const e = dn[j] * da[j]; if (e < -36) summe[j] += Math.sqrt(-e); } } }
        if (alt) da = dn; alt = l;
      }
      p.lauf(200);
    }
    // Kacheln mit dem meisten Springen
    const K = 24, breit = Math.ceil(B / K), feld = new Float32Array(breit * Math.ceil(Hh / K)); let ges = 0;
    for (let j = 0; j < n; j++) { ges += summe[j]; feld[Math.floor(Math.floor(j / B) / K) * breit + Math.floor((j % B) / K)] += summe[j]; }
    const schlimm = [...feld].map((v, i) => [Math.round(v), (i % breit) * K + K / 2, Math.floor(i / breit) * K + K / 2]).sort((a, b) => b[0] - a[0]).slice(0, 8);
    const karte = x.createImageData(B, Hh); for (let j = 0; j < n; j++) { const v = Math.min(255, summe[j] * 1.5); karte.data.set([v, v * .5, 40, 255], j * 4); }
    const z = document.createElement('canvas'); z.width = B * 2; z.height = Hh; const y = z.getContext('2d'); y.drawImage(k, 0, 0); x.putImageData(karte, 0, 0); y.drawImage(k, B, 0);
    y.strokeStyle = '#0f0'; for (const [, a, b] of schlimm) y.strokeRect(a - 20, b - 20, 40, 40);
    return { wert: +(ges / n * 100).toFixed(1), schlimm, bild: z.toDataURL('image/jpeg', .85) };
  }, ort);
  (await import('node:fs')).writeFileSync(`pruefbilder/flackern_${arena}_${ort}.jpg`, Buffer.from(r.bild.split(',')[1], 'base64'));
  console.log(arena.padEnd(11), ort.padEnd(6), String(r.wert).padStart(6), r.schlimm.map((q) => `${q[0]}@${q[1]},${q[2]}`).join(' '));
  await ctx.close();
}
await br.close();
