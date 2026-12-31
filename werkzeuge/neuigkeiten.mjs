// Newsletter fürs Team: macht aus „Nächste Ausgabe“ in handbuch/neuigkeiten.md eine PDF im Handyformat. Regeln stehen dort.
// Bauen: node werkzeuge/neuigkeiten.mjs ["31. Dezember 2026"]   Neue Ausgabe anfangen: node werkzeuge/neuigkeiten.mjs leeren
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { starteBrowser } from './browser.mjs';
const QUELLE = 'handbuch/neuigkeiten.md', ZIEL = '.werkzeuge/neuigkeiten', MARKE = '# Nächste Ausgabe\n';
const KATEGORIEN = ['Das Wichtigste in Kürze', 'Neue Crushes', 'Angriffe und Fähigkeiten', 'Arenen', 'Musik und Klang', 'Skins und Aussehen', 'Menüs, Lobby und Online', 'Werkzeuge fürs Team', 'Behobene Fehler', 'Neue Ideen', 'Bitte testen'];
const alles = readFileSync(QUELLE, 'utf8').replace(/\r/g, ''), ab = alles.indexOf(`\n${MARKE}`) + 1;
if (!ab) throw new Error('„# Nächste Ausgabe“ fehlt');
if (process.argv[2] === 'leeren') { writeFileSync(QUELLE, alles.slice(0, ab) + MARKE); console.log('Neue Ausgabe angefangen'); process.exit(0); }
const teile = new Map(alles.slice(ab + MARKE.length).split(/^## /m).slice(1).map((t) => { const [name, ...z] = t.split('\n'); return [name.trim(), z]; }));
for (const n of teile.keys()) if (!KATEGORIEN.includes(n)) throw new Error(`Kategorie nicht vorgesehen: ${n}`);
if (!teile.size) throw new Error('Nichts Neues gesammelt');
const rein = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
function male(zeilen) {
  let aus = '', liste = '', offen = false;
  const zu = () => { if (liste) aus += liste === 'ol' ? '</ol></div>' : '</ul>'; liste = ''; };
  for (const z of zeilen.map((x) => x.trim()).filter(Boolean)) {
    const punkt = z.match(/^(?:(-)|\d+\.) (.+)$/);
    if (z.startsWith('### ')) {
      zu(); if (offen) aus += '</article>'; offen = true;
      const [titel, bild] = z.slice(4).split('|').map((t) => t.trim());
      if (bild && !existsSync(`${ZIEL}/${bild}`)) throw new Error(`Bild fehlt: ${ZIEL}/${bild}`);
      aus += `<article><div class="kopf"><h3>${rein(titel)}</h3>${bild ? `<img src="${bild}">` : ''}</div>`;
    } else if (punkt) {
      const art = punkt[1] ? 'ul' : 'ol';
      if (liste !== art) { zu(); liste = art; aus += art === 'ol' ? '<div class="geht"><b>So geht’s</b><ol>' : '<ul>'; }
      aus += `<li>${rein(punkt[2])}</li>`;
    } else { zu(); aus += `<p>${rein(z)}</p>`; }
  }
  zu(); return aus + (offen ? '</article>' : '');
}
const heute = new Date(), datum = process.argv[2] ?? heute.toLocaleDateString('de', { day: 'numeric', month: 'long', year: 'numeric' });
const tag = `${heute.getFullYear()}-${String(heute.getMonth() + 1).padStart(2, '0')}-${String(heute.getDate()).padStart(2, '0')}`, name = `Newsletter-${tag}`;
const schrift = (f, g) => `@font-face{font-family:'${f}';font-weight:${g};src:url('../../node_modules/@fontsource/${f}/files/${f}-latin-${g}-normal.woff2')}`;
mkdirSync(ZIEL, { recursive: true });
writeFileSync(`${ZIEL}/${name}.html`, `<!doctype html><html lang="de"><meta charset="utf-8"><title>Crush Brawlers: Newsletter vom ${datum}</title><style>
${schrift('barlow-condensed', 400)}${schrift('barlow-condensed', 600)}${schrift('bowlby-one', 400)}
@page{size:120mm 213mm;margin:9mm 9mm 10mm;background:#fff8ec}
*{box-sizing:border-box}body{margin:0;font:400 14.5pt/1.32 'barlow-condensed',sans-serif;color:#2a1740;-webkit-print-color-adjust:exact}
header{margin-bottom:5mm;padding:6mm;border-radius:4mm;background:#2a1740;color:#fff8ec}h1{margin:0;font:400 23pt/1.1 'bowlby-one';color:#ffc95c}header p{margin:1.5mm 0 0;font-size:15pt}
h2{margin:7mm 0 3mm;padding:1.5mm 4mm;border-radius:2.5mm;background:#c9342c;color:#fff;font:400 14pt/1.3 'bowlby-one';break-after:avoid}
h3{margin:0 0 1.5mm;font-size:17.5pt;font-weight:600;line-height:1.15;color:#5a2d91}article{margin-bottom:5.5mm}.kopf{break-inside:avoid;break-after:avoid}
img{display:block;max-width:100%;max-height:62mm;margin:0 auto 2mm;border-radius:2.5mm}p{margin:0 0 2mm;orphans:3;widows:3}ul,ol{margin:0 0 2mm;padding-left:5.5mm}li{margin-bottom:1mm;break-inside:avoid}li::marker{color:#c9342c;font-weight:600}
.geht{margin-top:2mm;padding:3mm 4mm 1.5mm;border-left:1.2mm solid #ffb52e;border-radius:2mm;background:#ffe9bd;-webkit-box-decoration-break:clone}.geht>b{display:block;break-after:avoid;font-weight:600;color:#8a4a00}
</style><header><h1>Crush Brawlers</h1><p>Newsletter vom ${datum}<br>Alles Neue und wie es geht</p></header>${KATEGORIEN.filter((k) => teile.has(k)).map((k) => `<section><h2>${k}</h2>${male(teile.get(k))}</section>`).join('')}</html>`);
const br = await starteBrowser(), s = await br.newPage();
await s.goto(pathToFileURL(`${ZIEL}/${name}.html`).href); await s.evaluate(() => document.fonts.ready);
await s.pdf({ path: `${ZIEL}/${name}.pdf`, preferCSSPageSize: true, printBackground: true }); await br.close();
const kb = Math.round(statSync(`${ZIEL}/${name}.pdf`).size / 1024);
console.log(`${ZIEL}/${name}.pdf`, kb, 'KB'); if (kb > 1800) throw new Error('Zu groß für den Team-Server (höchstens 1800 KB): Bilder verkleinern');
