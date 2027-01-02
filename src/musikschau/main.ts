/**
 * Musik-Editor: ein Arenalied wie in einer kleinen Musikwerkstatt bauen. Jede Zeile ist ein Element, jede Spalte ein Abschnitt des Kampfes.
 * Umschalten, Mischen und Ausprobieren rechnet alles auf dem Gerät, ohne Claude und ohne Server. Ins Netz gehen nur das Laden der Töne
 * und was jemand ausdrücklich speichert oder abschickt.
 */
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '../arenaschau/arenaschau.css';
import './musikschau.css';
import { haltAktuell } from '../aktuell';
import { diktiert, mitMikrofon } from '../diktat';
import { absage, Eingang, STAND } from '../eingang';
import { alsWav, entschluessle } from '../klangschau/klang';
import { Ablehnung, konto, type Werk } from '../netz/konto';
import { amMenue, GRIFF, MENUE, ziehgriff } from '../werkbank';
import { effekt, EFFEKTE, type Regler } from './effekte';
import { ARTEN, genre, GENRES, INSTRUMENTE, type Fx, type ZeilenId } from './genres';
import { MELODIEN } from './melodien';
import { baueTakt, BEREICHE_MAX, faden, leiter, liedlaenge, loese, mische, neuesLied, RASTER, rollengenre, setzeGenres, sperre, takt, tonartname, uhrzeit, versetze, ZEILEN, zeitVon, zieheMit, type Bereich, type Lied, type Stelle, type Teil } from './satz';
import { KLAENGE, ladeKlang, rechne, Spieler } from './spieler';
import { inNoten, nimmAuf } from './summen';
import { beschreibe, verstehe, ZEILENNAME } from './wunsch';
import { MALZEICHEN, schlagwort, Zeitleiste, type Nadel } from './zeitleiste';

const ARENEN: [string, string][] = [['burgruine', 'Burgruine']], ORTE: Record<string, string> = { burgruine: 'Burgruine', dachgarten: 'Dachgarten', leuchtturm: 'Leuchtturm', traummond: 'Traummond', traeger: 'Trägerschiff' };
const TEILE = ['Belauern', 'Schlagabtausch', 'Finale'] as const, KRAFT = ['nichts', 'ruhig', 'mittel', 'wild'] as const, STEMPEL = { melodie: 'Was man mitsummt', antwort: 'Antwortet der Melodie', begleitung: 'Akkorde unter der Melodie', bass: 'Der tiefe Grund', schlagzeug: 'Treibt an', chor: 'Lange Klänge dahinter', hoehepunkt: 'Kommt dazu, wenn es ernst wird', geraeusche: 'Klänge der Arena', uebergaenge: 'Führt in den nächsten Teil', belohnung: 'Spielt nach einem Rauswurf' } satisfies Record<ZeilenId, string>;
const SPEICHER = 'musikschau', schau = document.querySelector<HTMLElement>('#schau')!;
const SCHLOSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>', OFFEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/></svg>';
const bildchen = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, PLAY = bildchen('<path d="M7 4.5v15l12-7.5z"/>'), PAUSE = bildchen('<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'), STOPP = bildchen('<path d="M6 6h12v12H6z"/>');
/** Zwei Pfeile im Kreis, wie in jedem Musikprogramm. */
const LOOP = '<svg viewBox="0 0 24 24" class="strich" aria-hidden="true"><path d="M4 12a7 7 0 0 1 7-7h7M15 2l3.5 3L15 8M20 12a7 7 0 0 1-7 7H6M9 16l-3.5 3L9 22"/></svg>';
const frei = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

schau.innerHTML = `
  <div class="buehne">
    <div class="kopf"><header><h1>Musik-Editor</h1></header>
      <div class="werkzeug"><button data-tu="rueck" title="Letzte Änderung zurücknehmen">Zurück</button><button data-tu="vergleich" title="Merkt diesen Stand. Danach wechselt der Knopf zwischen beiden hin und her">A merken</button><button data-tu="wuerfeln" title="Mischt zufällige Musikrichtungen">Würfeln</button><button data-tu="lieder">Lieder<span class="zahl"></span></button></div></div>
    <div class="genres" role="group" aria-label="Musikrichtung, bis zu drei zugleich"></div>
    <div class="werte">
      <div><label class="wort" for="w-mel">Melodie</label><select id="w-mel">${MELODIEN.map((m) => `<option value="${m.id}" title="${m.was}">${m.name}</option>`).join('')}</select></div>
      <div><span class="wort">Tempo</span><button class="rund" data-tempo="-1" aria-label="Langsamer">−</button><input type="number" min="40" max="240" inputmode="numeric" aria-label="Tempo in Schlägen je Minute" /><button class="rund" data-tempo="1" aria-label="Schneller">+</button></div>
      <div><span class="wort">Tonart</span><button class="rund" data-ton="-1" aria-label="Einen Halbton tiefer">−</button><span class="ton" role="status"></span><button class="rund" data-ton="1" aria-label="Einen Halbton höher">+</button></div>
    </div>
    <div class="pult"></div><p class="laden">Der Editor wird geladen …</p></div>
  <section class="zeit" aria-label="Zeit">
    <div class="spur" role="slider" tabindex="0" aria-label="Zeitleiste. Antippen springt hin, zwei Finger zoomen, Pfeiltasten gehen taktweise" aria-valuemin="0"></div>
    <div class="bereichsleiste" role="group" aria-label="Markierter Bereich" hidden>
      <select data-bereich="spur" aria-label="Für welche Spur der Bereich gilt"><option value="eine"></option><option value="alle">Alle Spuren</option></select>
      <button data-tu="halb" title="Halftime: In diesem Bereich läuft die Spur halb so schnell" aria-label="Halb so schnell">½</button><button data-tu="normal" title="Normales Tempo in diesem Bereich, auch wenn die ganze Spur anders läuft">1×</button><button data-tu="doppelt" title="Doubletime: In diesem Bereich läuft die Spur doppelt so schnell" aria-label="Doppelt so schnell">2×</button><button data-tu="bereichfx" title="Effekte nur in diesem Bereich">Effekte</button>
      <span class="ruck"><button data-ruck="von-" aria-label="Anfang früher">‹</button><b class="von"></b><button data-ruck="von+" aria-label="Anfang später">›</button></span><span class="ruck"><button data-ruck="bis-" aria-label="Ende früher">‹</button><b class="bis"></b><button data-ruck="bis+" aria-label="Ende später">›</button></span>
      <button data-tu="bandweg" title="Nimmt Tempo und Effekte dieses Bereichs weg, die Markierung bleibt">Löschen</button>
    </div>
    <div class="reihe"><button data-tu="spielen" class="haupt knopf"></button><button data-tu="stopp" class="knopf" title="Stopp: zurück an den Anfang" aria-label="Stopp, zurück an den Anfang">${STOPP}</button><button data-tu="loop" class="knopf" title="Loop: wiederholt den markierten Bereich endlos" aria-label="Loop: markierten Bereich wiederholen">${LOOP}</button><button data-tu="markieren" title="Markiert einen Bereich an der Abspielstelle. Noch einmal hebt die Markierung auf">Markieren</button><button data-tu="weiter" class="lupe" title="Ganzes Lied zeigen: zwei Finger zusammen oder Mausrad" aria-label="Zeitleiste kleiner">−</button><button data-tu="naeher" class="lupe" title="Näher heran: zwei Finger auseinander oder Mausrad" aria-label="Zeitleiste größer">+</button><button data-tu="kampf" title="Belauern, Schlagabtausch, Finale und Rauswurf wie in einem echten Kampf">Ganzer Kampf</button><button data-tu="jubel" title="Am nächsten Takt spielt die Belohnung">Rauswurf</button>${MENUE('Arena', ARENEN)}<span class="uhr"></span></div>
  </section>
  <aside>${GRIFF}<div class="innen">
    <p class="leise kopfhinweis"></p>
    <div class="zeilenfenster"></div>
    <div class="unten"><p class="leise melde" role="status"></p><input type="text" maxlength="40" placeholder="Name für dein Lied" aria-label="Name des Liedes" /><div class="reihe2"><button data-tu="sichern">Speichern</button><button data-tu="schicken" class="haupt">An den Chef</button></div></div>
  </div></aside>`;
const $ = <T extends HTMLElement>(s: string) => schau.querySelector<T>(s)!, alle = (s: string) => [...schau.querySelectorAll<HTMLElement>(s)], tuknopf = (t: string) => $<HTMLButtonElement>(`[data-tu=${t}]`);
const pult = $('.pult'), spur = $('.spur'), fenster = $('.zeilenfenster'), melde = $('.melde'), tempofeld = $<HTMLInputElement>('.werte input'), melodiewahl = $<HTMLSelectElement>('#w-mel'), namefeld = $<HTMLInputElement>('.unten input');

// --- Zustand ---

/** Was im Editor offen ist: eine eigene oder fremde Fassung vom Server, oder nichts. */
interface Offen { id: number; fassung: number; mein: boolean; von: string; stand: Werk['stand'] }
let lied: Lied = neuesLied(), offen: Offen | null = null, zeile: ZeilenId = 'melodie', texte: Partial<Record<ZeilenId, string>> = {}, stelle: { von: Stelle; bis?: Stelle } | null = null;
/** Der markierte Bereich in Rasterteilen. `band` heißt: Er gehört zu diesem Bereich des Liedes, dann gelten dessen Grenzen. */
interface Marke { von: number; bis: number; alle: boolean; band: number | null }
let marke: Marke | null = null, loop = false;
try {
  const a = JSON.parse(localStorage.getItem(SPEICHER) ?? 'null') as { lied?: Lied; offen?: Offen | null; texte?: typeof texte; marke?: Marke | null; loop?: boolean } | null;
  if (a?.lied?.v === 1) { lied = pruefe(a.lied); offen = a.offen ?? null; texte = a.texte ?? {}; const m = a.marke, g = faden(lied).akkorde.length * RASTER; if (m && m.von >= 0 && m.bis > m.von && m.bis <= g) { marke = { von: m.von, bis: m.bis, alle: !!m.alle, band: null }; loop = !!a.loop; } }
} catch { /* kein Speicher oder kaputt */ }
/** Ein Lied von woanders: Was fehlt oder unbekannt ist, kommt aus dem leeren Lied. */
function pruefe(roh: Lied): Lied {
  const l = neuesLied(ORTE[roh.arena] ? roh.arena : 'burgruine', roh.melodie), zahl = (x: unknown, a: number, b: number, sonst: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(b, Math.max(a, x)) : sonst);
  l.name = String(roh.name ?? '').slice(0, 40);
  if (MELODIEN.some((m) => m.id === roh.melodie)) l.melodie = roh.melodie;
  l.tempo = zahl(roh.tempo, 40, 240, l.tempo); l.tonart = Math.round(zahl(roh.tonart, -12, 12, 0)); l.misch = Math.round(zahl(roh.misch, 0, 2, 0));
  if (Array.isArray(roh.genres)) { const g = roh.genres.filter((x) => GENRES.some((y) => y.id === x)).slice(0, 3); if (g.length) l.genres = g; }
  for (const z of ZEILEN) {
    const r = roh.zeilen?.[z], e = l.zeilen[z];
    if (!r) continue;
    const gibt = (m: unknown) => typeof m === 'string' && (m === 'gesummt' || (ARTEN[z] ? ARTEN[z]!.some(([x]) => x === m) : GENRES.some((g) => g.id === m))) ? m : '';
    Object.assign(e, { folgt: GENRES.some((g) => g.id === r.folgt) ? r.folgt : '', muster: gibt(r.muster), instr: KLAENGE[r.instr] ? r.instr : '', laut: zahl(r.laut, 0, 150, e.laut), seite: zahl(r.seite, -100, 100, 0), stumm: !!r.stumm, solo: !!r.solo, schloss: !!r.schloss, takt: [0, 2, 3, 4, 5, 6, 7].includes(r.takt) ? r.takt : 0, gefuehl: ['gerade', 'drei'].includes(r.gefuehl) ? r.gefuehl : '', tempo: [0.5, 2].includes(r.tempo) ? r.tempo : 1 });
    for (const i of [0, 1, 2] as const) { e.staerke[i] = Math.round(zahl(r.staerke?.[i], 0, 3, e.staerke[i])); e.teilmuster[i] = gibt(r.teilmuster?.[i]); }
    if (r.fx && typeof r.fx === 'object') e.fx = Object.fromEntries(EFFEKTE.filter((d) => Array.isArray(r.fx![d.id])).map((d) => [d.id, d.regler.map((g, i) => zahl(r.fx![d.id]![i], g.min, g.max, d.start[i]!))]));
  }
  const ganz = faden(l).akkorde.length * RASTER;
  for (const b of Array.isArray(roh.bereiche) ? roh.bereiche.slice(0, BEREICHE_MAX) : []) {
    if (!b || typeof b !== 'object') continue;
    const von = Math.round(zahl(b.von, 0, ganz, 0)), bis = Math.round(zahl(b.bis, 0, ganz, 0)), tempo = [0.5, 1, 2].includes(b.tempo) ? b.tempo : 0;
    const fx = Object.fromEntries(EFFEKTE.filter((d) => Array.isArray(b.fx?.[d.id])).map((d) => [d.id, b.fx[d.id]!.length ? d.regler.map((g, i) => zahl(b.fx[d.id]![i], g.min, g.max, d.start[i]!)) : []]));
    if (bis > von && (tempo || Object.keys(fx).length)) l.bereiche.push({ id: l.bereiche.length + 1, zeile: ZEILEN.includes(b.zeile as ZeilenId) ? b.zeile : '', von, bis, tempo, fx });
  }
  const g = roh.gesummt;
  if (g && Array.isArray(g.toene) && g.toene.length && g.toene.length <= 200) { const t = g.toene.filter((x) => Array.isArray(x) && x.length === 3 && x.every(Number.isFinite)); if (t.length) l.gesummt = { schlaege: Math.max(1, Math.round(zahl(g.schlaege, 1, 64, 8))), toene: t }; }
  for (const z of ZEILEN) if (!l.gesummt && l.zeilen[z].muster === 'gesummt') l.zeilen[z].muster = '';
  return l;
}
const merke = () => { try { localStorage.setItem(SPEICHER, JSON.stringify({ lied, offen, texte, marke: marke && { ...marke, von: grenzen()![0], bis: grenzen()![1] }, loop })); } catch { /* voll */ } };
const spieler = new Spieler(lied), davor: string[] = [];
const band = (): Bereich | undefined => (marke?.band ? lied.bereiche.find((b) => b.id === marke!.band) : undefined);
function grenzen(): [number, number] | null { const b = band(); return b ? [b.von, b.bis] : marke ? [marke.von, marke.bis] : null; }
const schleifenbereich = () => (loop ? grenzen() : null);
/** Löst die Markierung von ihrem Bereich, sie selbst bleibt stehen. */
function loeseMarke(): void { const g = grenzen(); if (marke && g) { [marke.von, marke.bis] = g; marke.band = null; } fxOrt = 'ganz'; }
let letzteArt = '', letzteZeit = 0;
/** Jede Änderung geht hier durch. `art` fasst das Ziehen an einem Regler zu einem Schritt zusammen. */
function aendere(tu: (l: Lied) => void, art = ''): void {
  const vorher = JSON.stringify(lied), jetzt = performance.now(), alt = JSON.parse(vorher) as Lied;
  tu(lied);
  nachWechsel(alt, true);
  const nachher = JSON.stringify(lied);
  if (vorher === nachher) return;
  if (!art || art !== letzteArt || jetzt - letzteZeit > 1500) { davor.push(vorher); if (davor.length > 80) davor.shift(); }
  letzteArt = art; letzteZeit = jetzt;
  spieler.setze(lied, schleifenbereich()); merke();
  if (art) maleKlein(); else male();
}
/** Andere Melodie oder Taktart: Bereiche und Markierung wandern an dieselbe Stelle des neuen Liedes. */
function nachWechsel(alt: Lied, bereiche: boolean): void {
  if (faden(alt) !== faden(lied)) {
    if (bereiche) zieheMit(alt, lied);
    if (marke) { marke.von = versetze(alt, lied, marke.von); marke.bis = versetze(alt, lied, marke.bis); if (marke.bis <= marke.von) marke = null; }
    stelle = null;
  }
  if (marke?.band && !band()) { marke.band = null; fxOrt = 'ganz'; }
  // Nach „Zurück“ gehört eine Markierung wieder zu dem Bereich, der genau dort liegt
  if (marke && !marke.band) { const m = marke, b = lied.bereiche.find((x) => x.von === m.von && x.bis === m.bis && x.zeile === (m.alle ? '' : zeile)); if (b) m.band = b.id; }
  if (!marke) loop = false;
}
function ersetze(l: Lied, mitWeg = true): void { const alt = lied; if (mitWeg) davor.push(JSON.stringify(lied)); if (marke) [marke.von, marke.bis] = grenzen()!; lied = l; nachWechsel(alt, false); spieler.setze(lied, schleifenbereich()); merke(); male(); }

// --- Zeichnen ---

const instrument = (i: string) => KLAENGE[i]?.name ?? i;
/** Der Aufbau des Pults steht fest, nur die Zustände wechseln. So geht beim Antippen kein Fokus verloren. */
function bauePult(): void {
  pult.innerHTML = `<div class="oben"><span>Zeile</span><span></span><span class="nurbreit">Lautstärke</span>${TEILE.map((t, i) => `<button data-teil="${i}" title="${['Anfang: Alle schleichen umeinander', 'Mitte: Es wird gekämpft', 'Ende: Der nächste Treffer entscheidet'][i]}">${t.replace('Schlagab', 'Schlag\u00adab')}</button>`).join('')}</div>`
    + ZEILEN.map((z) => `<div class="zeile" data-zeile="${z}"><button class="name"><i></i><span>${ZEILENNAME[z]}</span><small></small></button><div class="kurz"><button data-tat="stumm" title="Stumm" aria-label="${ZEILENNAME[z]} stumm">M</button><button data-tat="solo" title="Nur diese hören" aria-label="Nur ${ZEILENNAME[z]} hören">S</button><button data-tat="schloss"></button></div><input type="range" min="0" max="150" aria-label="Lautstärke ${ZEILENNAME[z]}" />${z === 'belohnung' ? '<button class="probe" data-tat="jubel" style="grid-column: span 3">Anhören</button>' : TEILE.map((_, i) => `<button class="zelle" data-zelle="${i}"><b></b><b></b><b></b></button>`).join('')}</div>`).join('');
}
function malePult(): void {
  const solo = ZEILEN.some((z) => lied.zeilen[z].solo), jetzt = spieler.teil, bald = spieler.naechsterTeil;
  for (const k of alle('[data-teil]')) { const i = Number(k.dataset.teil); k.setAttribute('aria-pressed', String(i === jetzt)); k.classList.toggle('bald', i === bald && bald !== jetzt); }
  for (const r of alle('.zeile')) {
    const z = r.dataset.zeile as ZeilenId, e = lied.zeilen[z], l = loese(lied, z), knopf = (t: string) => r.querySelector<HTMLButtonElement>(`[data-tat=${t}]`)!;
    r.classList.toggle('aus', solo ? !e.solo : e.stumm);
    r.querySelector('.name')!.setAttribute('aria-current', String(z === zeile));
    r.querySelector('small')!.textContent = instrument(l.instr) + (lied.genres.length > 1 || e.folgt ? ` · ${l.genre.name}` : '') + (e.tempo !== 1 ? ` · ${MALZEICHEN[e.tempo]}` : '') + (lied.bereiche.some((b) => b.zeile === z) ? ' · Bereich' : '');
    knopf('stumm').setAttribute('aria-pressed', String(e.stumm)); knopf('solo').setAttribute('aria-pressed', String(e.solo));
    const s = knopf('schloss'); s.setAttribute('aria-pressed', String(e.schloss)); s.title = e.schloss ? 'Gesperrt: bleibt beim Wechsel der Musikrichtung' : 'Sperren, damit diese Zeile beim Wechsel der Musikrichtung bleibt'; s.setAttribute('aria-label', `${ZEILENNAME[z]}: ${s.title}`); s.innerHTML = e.schloss ? SCHLOSS : OFFEN;
    const v = r.querySelector<HTMLInputElement>('input')!; if (v !== document.activeElement) v.value = String(e.laut);
    for (const c of r.querySelectorAll<HTMLElement>('[data-zelle]')) { const i = Number(c.dataset.zelle) as Teil; c.dataset.st = String(e.staerke[i]); c.classList.toggle('spielt', spieler.laeuft && i === jetzt); c.setAttribute('aria-label', `${ZEILENNAME[z]}, ${TEILE[i]}: ${KRAFT[e.staerke[i]]}`); c.title = KRAFT[e.staerke[i]]!; }
  }
}
function maleGenres(): void {
  const dabei = (id: string) => lied.genres.indexOf(id);
  $('.genres').innerHTML = GENRES.map((g) => { const i = dabei(g.id); return `<button data-genre="${g.id}" title="${g.was}" aria-pressed="${i >= 0}"${i >= 0 && lied.genres.length > 1 ? ` data-nr="${i + 1}"` : ''}>${g.name}</button>`; }).join('');
  const m = lied.genres.length > 1;
  if (m) $('.genres').insertAdjacentHTML('afterbegin', `<button class="mische" data-tu="mischen" title="Verteilt die Rollen neu. Jetzt: Antrieb ${genre(rollengenre(lied, 'antrieb')).name}, Begleitung ${genre(rollengenre(lied, 'begleitung')).name}, Klang ${genre(rollengenre(lied, 'klang')).name}">Neu mischen</button>`);
}
/** Was sich beim Ziehen an einem Regler ändert, ohne das Fenster unter dem Finger auszutauschen. */
function maleKlein(): void {
  malePult();
  if (tempofeld !== document.activeElement) tempofeld.value = String(lied.tempo);
  $('.ton').textContent = tonartname(lied);
  tuknopf('rueck').disabled = !davor.length;
  maleSpur(); maleUnten();
}
function male(): void { maleGenres(); melodiewahl.value = lied.melodie; maleKlein(); maleFenster(); }

let nadeln: Nadel[] = [];
const alsStelle = (p: number): Stelle => { const w = faden(lied).schlaege * RASTER, t = Math.floor(p / w); return { takt: t, schlag: (p - t * w) / RASTER }; };
const zeit = new Zeitleiste(spur, {
  lied: () => lied, teil: () => spieler.teil, zeile: () => zeile, nadeln: () => nadeln, neueNadel: () => (stelle && !stelle.bis ? stelle.von : null), loop: () => loop, grenzen, gewaehlt: () => band()?.id ?? null,
  springe: (p) => { stelle = { von: alsStelle(p) }; if (loop && !drin(p)) setzeLoop(false); spieler.geheZu(p); maleSpur(); maleFenster(); },
  setzeGrenzen: (von, bis) => setzeGrenzen(von, bis),
  nimm: (b) => { marke = { von: b.von, bis: b.bis, alle: !b.zeile, band: b.id }; fxOrt = Object.keys(b.fx).length ? 'bereich' : 'ganz'; nachMarke(); },
});
const drin = (p: number) => { const g = grenzen(); return !!g && p >= g[0] - 0.01 && p < g[1]; };
function maleSpur(): void {
  zeit.male();
  const g = grenzen(), b = band(), feld = $('.bereichsleiste'), druck = (t: string, an: boolean) => tuknopf(t).setAttribute('aria-pressed', String(an));
  feld.hidden = !g; druck('markieren', !!g); druck('loop', loop); tuknopf('weiter').disabled = !zeit.gezoomt;
  if (!g || !marke) return;
  const wahl = $<HTMLSelectElement>('[data-bereich=spur]'); wahl.options[0]!.textContent = `Nur ${ZEILENNAME[zeile]}`; wahl.value = marke.alle ? 'alle' : 'eine';
  const nie = zeile === 'belohnung' && !marke.alle, kurz = (p: number) => { const s = alsStelle(p); return `${s.takt + 1}.${schlagwort(s.schlag + 1)}`; };
  for (const [k, w] of [['halb', 0.5], ['normal', 1], ['doppelt', 2]] as const) { druck(k, b?.tempo === w); tuknopf(k).disabled = nie; }
  tuknopf('normal').hidden = b?.tempo !== 1 && (marke.alle ? ZEILEN.every((z) => lied.zeilen[z].tempo === 1) : lied.zeilen[zeile].tempo === 1);
  tuknopf('bereichfx').disabled = nie; druck('bereichfx', !!b && Object.keys(b.fx).length > 0); tuknopf('bandweg').hidden = !b;
  for (const [k, p] of [['von', g[0]], ['bis', g[1]]] as const) { const e = feld.querySelector<HTMLElement>(`b.${k}`)!; e.textContent = `${k} ${kurz(p)}`; e.title = `${zeit.ort(p)}, ${uhrzeit(zeitVon(lied, alsStelle(p)))}`; }
}

// --- Markieren: eine Technik für Loop, Tempo und Effekte ---

/** Ob die Effekte im Fenster für die ganze Spur gelten oder nur im markierten Bereich. */
let fxOrt: 'ganz' | 'bereich' = 'ganz';
function nachMarke(): void { if (!marke) { loop = false; fxOrt = 'ganz'; } spieler.setzeSchleife(schleifenbereich()); merke(); maleSpur(); maleFenster(); }
/** Ein fertiger Bereich an der Abspielstelle: zwei Takte, aber nie größer als das, was man gerade sieht. */
function neueMarke(): void {
  const w = faden(lied).schlaege * RASTER, ganz = faden(lied).akkorde.length * RASTER, s = Math.min(w, zeit.schritt), [a, e] = zeit.sicht;
  let lang = 2 * w;
  while (lang > (e - a) * 0.7 && lang / 2 >= s) lang /= 2;
  const p = spieler.pos >= a && spieler.pos < e ? spieler.pos : a, von = Math.max(0, Math.min(ganz - lang, Math.floor(p / s + 0.01) * s));
  marke = { von, bis: von + lang, alle: false, band: null };
  nachMarke(); zeit.zeige(von, von + lang); maleSpur();
}
function setzeGrenzen(von: number, bis: number, art = ''): void {
  if (!marke || bis <= von) return;
  marke.von = von; marke.bis = bis;
  const id = band()?.id;
  if (id) aendere((l) => { Object.assign(l.bereiche.find((b) => b.id === id)!, { von, bis }); }, art); else { spieler.setzeSchleife(schleifenbereich()); merke(); maleSpur(); maleFenster(); }
}
function setzeLoop(an: boolean): void {
  if (an && !marke) neueMarke();
  loop = an; spieler.setzeSchleife(schleifenbereich());
  if (an && spieler.laeuft && !drin(spieler.pos)) spieler.geheZu(grenzen()![0]);
  if (an) kampf = -1;
  merke(); maleSpur(); maleSpielen();
}
/** Ändert den markierten Bereich im Lied, legt ihn bei Bedarf an und räumt ihn weg, wenn nichts mehr anders ist. */
function amBereich(tu: (b: Bereich, l: Lied) => void, art = ''): void {
  if (!marke) neueMarke();
  const g = grenzen()!;
  if (!band() && lied.bereiche.length >= BEREICHE_MAX) { melde.textContent = `Mehr als ${BEREICHE_MAX} Bereiche gehen in ein Lied nicht hinein. Lösche zuerst einen.`; return; }
  aendere((l) => {
    let b = band();
    if (!b) { b = { id: Math.max(0, ...l.bereiche.map((x) => x.id)) + 1, zeile: marke!.alle ? '' : zeile, von: g[0], bis: g[1], tempo: 0, fx: {} }; l.bereiche.push(b); }
    tu(b, l);
    if (b.tempo || Object.keys(b.fx).length) marke!.band = b.id; else { [marke!.von, marke!.bis] = [b.von, b.bis]; marke!.band = null; l.bereiche = l.bereiche.filter((x) => x !== b); }
  }, art);
}
const bereichstempo = (w: number) => { amBereich((b) => { b.tempo = b.tempo === w ? 0 : w; }); probe(); };
/** Effekte, die das Fenster gerade zeigt. */
function zeigFx(): Fx { const b = band(), alle = fxOrt === 'bereich' && marke?.alle, grund = alle ? {} : loese(lied, zeile).fx; return fxOrt === 'bereich' && b ? mische(grund, b.fx) : grund; }
function setzeFx(id: string, werte: number[] | null, art = ''): void {
  if (fxOrt === 'bereich') { amBereich((b, l) => { if (werte) b.fx[id] = werte; else if (b.zeile && loese(l, b.zeile).fx[id]) b.fx[id] = []; else delete b.fx[id]; }, art); return; }
  aendere((l) => { const fx = structuredClone(loese(l, zeile).fx); if (werte) fx[id] = werte; else delete fx[id]; l.zeilen[zeile].fx = fx; }, art);
}

const wertText = (r: Regler, w: number) => r.worte?.[w] ?? `${w}${r.einheit}`;
const gruppe = (z: ZeilenId) => (z === 'bass' ? 'bass' : z === 'schlagzeug' || z === 'uebergaenge' ? 'trommeln' : 'melodisch');
const wo = () => (stelle ? stelle.bis ? `${uhrzeit(zeitVon(lied, stelle.von))} bis ${uhrzeit(zeitVon(lied, stelle.bis))}` : uhrzeit(zeitVon(lied, stelle.von)) : '');
let mehrOffen = false, teilwahl: '' | Teil = '', vorlage: { b: AudioBuffer; name: string } | null = null, aufnahme: { art: 'summen' | 'ton'; stopp(): Promise<Blob> } | null = null, antwort: { ja: boolean; text: string } | null = null;
function maleFenster(): void {
  if (fxOrt === 'bereich' && !marke) fxOrt = 'ganz';
  const e = lied.zeilen[zeile], l = loese(lied, zeile), fx = zeigFx(), eigen = teilwahl !== '' && e.teilmuster[teilwahl], muster = teilwahl === '' ? l.muster : loese(lied, zeile, teilwahl).muster;
  const arten: readonly (readonly [string, string])[] = ARTEN[zeile] ? [...ARTEN[zeile]!, ...(zeile === 'melodie' && lied.gesummt ? [['gesummt', 'Selbst gesummt'] as const] : [])] : GENRES.map((g) => [g.id, g.name] as const);
  const rolle = fenster.scrollTop, tippt = document.activeElement instanceof HTMLTextAreaElement;
  if (tippt && fenster.contains(document.activeElement)) return;
  fenster.innerHTML = `
    <div><h2>${ZEILENNAME[zeile]}</h2><p class="leise">${STEMPEL[zeile]}. Folgt gerade: ${l.genre.name}${e.schloss ? ', gesperrt' : ''}</p>
      <div class="wahlfeld nurschmal"><button data-tat="solo" aria-pressed="${e.solo}">Nur diese hören</button><button data-tat="schloss" aria-pressed="${e.schloss}">${e.schloss ? 'Gesperrt' : 'Sperren'}</button></div></div>
    <div class="reden"><h3>Was soll hier anders werden?</h3>
      <textarea rows="2" maxlength="1200" placeholder="Zum Beispiel: statt Harfe lieber Ukulele, da soll Hall drauf, etwas leiser"></textarea>
      <div class="wo">${stelle ? `<span>Gilt bei ${wo()}</span><button data-tu="stelleweg">Für die ganze Zeile</button>` : `<button data-tu="stellehier">${marke ? 'Nur für den markierten Bereich' : 'Nur für diese Stelle im Lied'}</button>`}</div>
      <div class="wahlfeld"><button data-tu="summen"${aufnahme && aufnahme.art !== 'summen' ? ' disabled' : ''}>${aufnahme?.art === 'summen' ? 'Fertig gesummt' : 'Melodie vorsummen'}</button><button data-tu="ton"${aufnahme && aufnahme.art !== 'ton' ? ' disabled' : ''}>${aufnahme?.art === 'ton' ? 'Aufnahme beenden' : 'Klang aufnehmen'}</button><button data-tu="datei">Tondatei</button><input type="file" accept="audio/*,video/*" hidden /></div>
      ${aufnahme ? '<div class="pegel"><i></i></div>' : ''}${vorlage ? `<div class="wo"><span>Vorlage dabei: ${frei(vorlage.name)}</span><button data-tu="vorlagehoeren">Anhören</button><button data-tu="vorlageweg">Weglassen</button></div><p class="leise">„So in der Art“: Die Aufnahme ist nur ein Muster und kommt nie ins Spiel.</p>` : ''}
      <p class="antwort${antwort && !antwort.ja ? ' nein' : ''}" role="status">${antwort ? frei(antwort.text) : ''}</p>
      <div class="wahlfeld"><button data-tu="machen" class="haupt">Gleich machen</button><button data-tu="wuenschen">Als Wunsch an den Chef</button></div></div>
    ${zeile === 'geraeusche' ? '' : `<div><h3>Womit</h3><div class="wahlfeld" data-feld="instr">${INSTRUMENTE[gruppe(zeile)].map(([n, k]) => `<em>${n}</em>${k.map((i) => `<button data-wert="${i}" aria-pressed="${l.instr === i}">${instrument(i)}</button>`).join('')}`).join('')}</div></div>`}
    <div><h3>Was${zeile === 'belohnung' ? '' : ` <select data-wahl="teil" aria-label="Für welchen Abschnitt"><option value="">im ganzen Lied</option>${TEILE.map((t, i) => `<option value="${i}"${teilwahl === i ? ' selected' : ''}>nur ${t}</option>`).join('')}</select>`}</h3><div class="wahlfeld" data-feld="muster">${arten.map(([w, n]) => `<button data-wert="${w}" aria-pressed="${muster === w}">${n}</button>`).join('')}${eigen ? '<button data-wert="">Wie im ganzen Lied</button>' : ''}</div></div>
    <div class="regler"><label for="r-laut">Lautstärke</label><input id="r-laut" type="range" min="0" max="150" value="${e.laut}" data-regler="laut" /><output>${e.laut} %</output></div>
    ${zeile === 'belohnung' ? '' : `<div><h3>Tempo dieser Spur</h3><div class="wahlfeld" data-feld="tempo">${[[1, 'Normal'], [0.5, '½ Halftime'], [2, '2× Doubletime']].map(([w, n]) => `<button data-wert="${w}" aria-pressed="${e.tempo === w}">${n}</button>`).join('')}</div><p class="leise">Das Lied bleibt gleich lang. Nur an einer Stelle? Unten „Markieren“, dann ½ oder 2× antippen.</p></div>`}
    <div class="effekte"><h3>Effekte <select data-wahl="fxort" aria-label="Wo die Effekte gelten"><option value="ganz">im ganzen Lied</option><option value="bereich"${fxOrt === 'bereich' ? ' selected' : ''}>${marke?.alle && fxOrt === 'bereich' ? 'im Bereich, alle Spuren' : 'nur im markierten Bereich'}</option></select></h3><div class="wahlfeld" data-feld="fx">${EFFEKTE.map((d) => `<button data-wert="${d.id}" title="${d.was}" aria-pressed="${!!fx[d.id]}">${d.name}</button>`).join('')}${fxOrt === 'ganz' && e.fx && !e.schloss ? '<button data-wert="">Wie die Musikrichtung</button>' : ''}</div></div>
    ${EFFEKTE.filter((d) => fx[d.id]).map((d) => `<div class="fx"><p><b>${d.name}</b>: ${d.was}</p><div class="regler">${d.regler.map((r, i) => `<label for="f-${d.id}-${i}">${r.name}</label><input id="f-${d.id}-${i}" type="range" min="${r.min}" max="${r.max}" step="${r.schritt}" value="${fx[d.id]![i]}" data-fx="${d.id}" data-i="${i}" /><output>${wertText(r, fx[d.id]![i]!)}</output>`).join('')}</div></div>`).join('')}
    <details class="mehr"${mehrOffen ? ' open' : ''}><summary>Mehr für Fortgeschrittene</summary><div>
      <label>Diese Zeile folgt <select data-wahl="folgt"><option value="">der Mischung</option>${GENRES.map((g) => `<option value="${g.id}"${e.folgt === g.id ? ' selected' : ''}>${g.name}</option>`).join('')}</select></label>
      <div class="regler"><label for="r-seite">Links, rechts</label><input id="r-seite" type="range" min="-100" max="100" step="5" value="${e.seite}" data-regler="seite" /><output>${seiteText(e.seite)}</output></div>
      ${['bass', 'schlagzeug', 'begleitung'].includes(zeile) ? `<label>Eigener Takt <select data-wahl="takt">${[[0, 'wie das Lied'], [2, '2 Schläge'], [3, '3 Schläge'], [4, '4 Schläge'], [5, '5 Schläge'], [6, '6 Schläge'], [7, '7 Schläge']].map(([w, n]) => `<option value="${w}"${e.takt === w ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Gefühl <select data-wahl="gefuehl">${[['', 'wie das Lied'], ['gerade', 'gerade'], ['drei', 'triolisch, schaukelnd']].map(([w, n]) => `<option value="${w}"${e.gefuehl === w ? ' selected' : ''}>${n}</option>`).join('')}</select></label>${e.takt && e.takt !== takt(lied).schlaege ? '<p class="leise">Ein eigener Takt läuft gegen das Lied. Das kann spannend klingen oder holprig.</p>' : ''}` : ''}
    </div></details>`;
  const feld = fenster.querySelector('textarea')!;
  feld.value = texte[zeile] ?? '';
  const z = zeile;
  feld.addEventListener('input', () => { texte[z] = feld.value; merke(); });
  feld.addEventListener('blur', () => { /* Was während des Schreibens wartete, jetzt nachholen */ setTimeout(() => { if (!diktiert()) maleKlein(); }); });
  mitMikrofon(feld, () => fenster.querySelector('textarea'));
  fenster.scrollTop = rolle;
}
const seiteText = (n: number) => (n ? `${Math.abs(n)} % ${n < 0 ? 'links' : 'rechts'}` : 'Mitte');
function maleUnten(): void {
  if (namefeld !== document.activeElement) namefeld.value = lied.name;
  const fremd = offen && !offen.mein;
  $('.kopfhinweis').textContent = offen ? `${fremd ? `Lied von ${offen.von}` : 'Dein Lied'}, Fassung ${offen.fassung}, ${STAND[offen.stand]}` : '';
  tuknopf('sichern').textContent = fremd && eingang.stand?.chef ? 'Änderung speichern' : fremd ? 'Als Kopie speichern' : 'Speichern';
  tuknopf('schicken').hidden = !!(fremd && eingang.stand?.chef);
  const n = eingang.wartend(); $('[data-tu=lieder] .zahl').textContent = n ? String(n) : '';
}
function maleSpielen(): void { const k = tuknopf('spielen'), wort = laedt ? 'Lädt' : spieler.laeuft ? 'Pause' : 'Abspielen'; if (k.title !== wort) { k.title = wort; k.setAttribute('aria-label', wort); k.innerHTML = spieler.laeuft ? PAUSE : PLAY; } k.classList.toggle('laedt', laedt); tuknopf('kampf').setAttribute('aria-pressed', String(kampf >= 0)); malePult(); }

// --- Abspielen ---

let laedt = false;
/** Takte seit Beginn des vorgespielten Kampfes, -1 heißt: aus. */
let kampf = -1;
async function spiele(): Promise<void> {
  if (laedt || spieler.laeuft) return;
  // Mit Loop beginnt es immer im Bereich, ohne erst hinzuspringen
  if (loop && !drin(spieler.pos)) spieler.geheZu(grenzen()![0]);
  laedt = true; maleSpielen();
  await spieler.starte().catch(() => { melde.textContent = 'Dieser Browser gibt gerade keinen Ton her. Lade die Seite bitte neu.'; });
  laedt = false; maleSpielen();
}
function halte(): void { spieler.halte(); kampf = -1; maleSpielen(); }
spieler.beiTakt = () => {
  if (kampf >= 0) {
    kampf++;
    const je = Math.max(4, Math.round(16 / faden(lied).schlaege));
    if (kampf === je) spieler.setzeTeil(1); else if (kampf === 2 * je) spieler.setzeTeil(2); else if (kampf === 3 * je) spieler.jubel(); else if (kampf > 3 * je && !spieler.jubelt) { kampf = -1; maleSpielen(); }
  }
  malePult(); zeit.male();
};
function springe(s: Stelle): void { if (loop) setzeLoop(false); spieler.springe(s.takt, s.schlag); if (!spieler.laeuft) void spiele(); }
/** Einen Takt der Zeile allein vorspielen, wenn gerade nichts läuft. */
function probe(): void {
  if (spieler.laeuft) return;
  const l = structuredClone(lied), f = faden(l), g = marke && (band() || fxOrt === 'bereich') ? grenzen()! : null, w = f.schlaege * RASTER, nr = g ? Math.floor(g[0] / w) : Array.from({ length: f.takte }, (_, i) => i).find((i) => baueTakt(l, i, 1).some((n) => n.zeile === zeile)) ?? 0;
  if (!l.zeilen[zeile].staerke[1]) l.zeilen[zeile].staerke[1] = 2;
  const n = baueTakt(l, nr, 1).filter((x) => x.zeile === zeile).map((x) => ({ ...x, n: x.trommel ? x.n : x.n + lied.tonart }));
  void spieler.tippe(zeile, n, 60 / lied.tempo / RASTER, nr * w);
}

// --- Aufnehmen und Summen ---

async function nimm(art: 'summen' | 'ton'): Promise<void> {
  if (aufnahme) {
    const a = aufnahme; aufnahme = null;
    const roh = await a.stopp();
    try { await verarbeite(a.art, await entschluessle(await roh.arrayBuffer()), 'Aufnahme'); } catch { antwort = { ja: false, text: 'Die Aufnahme ist leer oder unlesbar. Versuch es bitte noch einmal.' }; }
    maleFenster();
    return;
  }
  halte();
  try {
    const a = await nimmAuf((w) => { const p = fenster.querySelector<HTMLElement>('.pegel i'); if (p) p.style.width = `${Math.round(w * 100)}%`; });
    aufnahme = { art, ...a };
    antwort = { ja: true, text: art === 'summen' ? `Summ auf „na“ oder „da“, jeden Ton neu angesetzt. Tempo ${lied.tempo}.` : 'Halte das Gerät an die Quelle. Höchstens 28 Sekunden.' };
    setTimeout(() => { if (aufnahme?.stopp === a.stopp) void nimm(art); }, art === 'summen' ? 20_000 : 28_000);
  } catch (f) { antwort = { ja: false, text: f instanceof DOMException && f.name === 'NotAllowedError' ? 'Das Mikrofon ist gesperrt. Tippe oben neben der Adresse auf das Symbol und erlaube es.' : 'Ich finde kein Mikrofon.' }; }
  maleFenster();
}
async function verarbeite(art: 'summen' | 'ton', b: AudioBuffer, name: string): Promise<void> {
  if (art === 'ton') { vorlage = { b, name }; antwort = { ja: true, text: 'Schreib dazu, was dir daran gefällt: „so in der Art, aber weniger dies, mehr das“.' }; return; }
  const { schlaege, drei } = takt(lied), noten = inNoten(b.getChannelData(0), b.sampleRate, lied.tempo, drei, leiter(lied));
  if (noten.length < 2) { antwort = { ja: false, text: 'Ich habe keine klaren Töne gehört. Summ näher am Mikrofon und setz jeden Ton neu an.' }; return; }
  const ende = noten[noten.length - 1]!, lang = Math.min(64, Math.ceil((ende.t + ende.d) / RASTER / schlaege) * schlaege);
  // Gesummtes gilt der Melodie, egal welche Zeile gerade offen ist
  aendere((l) => { l.gesummt = { schlaege: lang, toene: noten.filter((n) => n.t < lang * RASTER).map((n) => [n.t, n.d, n.n]) }; l.zeilen.melodie.muster = 'gesummt'; });
  zeile = 'melodie'; antwort = { ja: true, text: `${noten.length} Töne erkannt. Sie spielen jetzt als Melodie, mit jedem Instrument, das du wählst. „Zurück“ holt die alte wieder.` };
}
/** Klein genug für den Server: eine Spur, 22 kHz, höchstens 28 Sekunden. */
async function alsVorlage(b: AudioBuffer): Promise<Blob> {
  const rate = 22_050, lang = Math.min(28, b.duration), c = new OfflineAudioContext(1, Math.ceil(lang * rate), rate), q = c.createBufferSource();
  q.buffer = b; q.connect(c.destination); q.start();
  return alsWav(await c.startRendering());
}

// --- Speichern, schicken, öffnen ---

const eingang = new Eingang('Lieder und Wünsche', ORTE, (w, daten, fassung, alt) => {
  try {
    const d = JSON.parse(daten) as { lied?: Lied; zeile?: ZeilenId; stelle?: typeof stelle } & Lied, roh = w.art === 'lied' ? d as Lied : d.lied;
    if (roh) ersetze(pruefe(roh));
    offen = w.art === 'lied' ? { id: w.id, fassung: w.fassung, mein: w.mein, von: w.von, stand: w.stand } : null;
    if (w.art === 'stelle') { if (d.zeile && ZEILENNAME[d.zeile]) zeile = d.zeile; stelle = d.stelle ?? null; marke = null; loop = false; spieler.setzeSchleife(null); if (stelle) { const w = faden(lied).schlaege * RASTER, p = (s: Stelle) => s.takt * w + s.schlag * RASTER; spieler.springe(stelle.von.takt, stelle.von.schlag); if (stelle.bis) marke = { von: p(stelle.von), bis: p(stelle.bis), alle: false, band: null }; } texte[zeile] = w.text; }
    melde.textContent = alt ? `Das ist die ältere Fassung ${fassung}. Speichern macht daraus wieder die neueste.` : w.art === 'stelle' ? 'Der Wunsch ist offen. Du hörst das Lied, wie es dabei war.' : '';
    merke(); ladeNadeln(); male();
  } catch { melde.textContent = 'Dieser Eintrag ist kaputt und lässt sich nicht öffnen.'; }
}, () => { maleUnten(); ladeNadeln(); });
/** Die Wünsche zum offenen Lied als Nadeln auf dem Zeitbalken. */
const geholt = new Map<number, { stelle: Stelle; zeile: ZeilenId } | null>();
function ladeNadeln(): void {
  const hier = eingang.stand?.werke.filter((w) => w.art === 'stelle' && offen && w.eltern === offen.id && w.stand !== 'fertig') ?? [];
  nadeln = hier.flatMap((w) => { const g = geholt.get(w.id); return g ? [{ id: w.id, name: w.name, ...g }] : []; });
  for (const w of hier) if (!geholt.has(w.id)) { geholt.set(w.id, null); void konto.holeWerk(w.id).then((d) => { const x = JSON.parse(d.daten) as { stelle?: { von: Stelle }; zeile: ZeilenId }; if (x.stelle) { geholt.set(w.id, { stelle: x.stelle.von, zeile: x.zeile }); ladeNadeln(); } }).catch(() => geholt.delete(w.id)); }
  maleSpur();
}
async function lege(stand: 'entwurf' | 'chef'): Promise<boolean> {
  const name = lied.name.trim();
  if (!name) { melde.textContent = 'Gib deinem Lied zuerst einen Namen.'; namefeld.focus(); return false; }
  for (const k of ['sichern', 'schicken']) tuknopf(k).disabled = true;
  let gut = false;
  try {
    if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
    // Fremdes wird zur eigenen Kopie, nur der Chef ändert das Original. Was schon bei Claude liegt, bekommt ebenfalls eine Kopie
    const weiter = offen && (offen.mein || eingang.stand?.chef) && !['claude', 'fertig'].includes(offen.stand) ? offen : null;
    const r = await konto.werke({ tat: 'lege', ...(weiter ? { id: weiter.id, fassung: weiter.fassung } : {}), art: 'lied', ort: lied.arena, name, text: '', daten: JSON.stringify(lied), stand });
    const w = r.werke.find((x) => x.id === r.id)!;
    offen = { id: w.id, fassung: w.fassung, mein: w.mein, von: w.von, stand: w.stand }; eingang.stand = r;
    melde.textContent = stand === 'chef' ? 'Dein Lied liegt beim Chef. Er hört es an und entscheidet.' : `Gespeichert als Fassung ${w.fassung}. Du findest es unter „Lieder“.`;
    gut = true; merke();
  } catch (f) { melde.textContent = absage(f); if (f instanceof Ablehnung && f.grund === 'veraltet') void eingang.tu(undefined, true); }
  for (const k of ['sichern', 'schicken']) tuknopf(k).disabled = false;
  maleUnten();
  return gut;
}
async function wuensche(): Promise<void> {
  const t = (texte[zeile] ?? '').trim(), z = zeile;
  if (!t && !vorlage) { antwort = { ja: false, text: 'Schreib, sprich oder nimm zuerst etwas auf.' }; maleFenster(); return; }
  tuknopf('wuenschen').disabled = true;
  try {
    if (!konto.angemeldet) throw new Ablehnung('abgemeldet');
    const nr = vorlage ? await konto.schickeAnhang('ton', await alsVorlage(vorlage.b)) : 0;
    const r = await konto.werke({ tat: 'lege', art: 'stelle', ...(offen ? { eltern: offen.id } : {}), ort: lied.arena, name: `${ZEILENNAME[z]}${stelle ? ` bei ${wo()}` : ''}`, text: `${t}${nr ? '\n(mit Tonaufnahme als Vorlage)' : ''}`.trim(), daten: JSON.stringify({ zeile: z, spielt: beschreibe(lied, z), ...(stelle ? { stelle, zeit: wo() } : {}), ...(nr ? { t: nr } : {}), lied }), stand: 'chef' });
    eingang.stand = r; delete texte[z]; vorlage = null; stelle = null; antwort = { ja: true, text: 'Der Wunsch liegt beim Chef. Erst was er freigibt, geht an Claude.' };
    merke(); ladeNadeln();
  } catch (f) { antwort = { ja: false, text: absage(f) }; }
  male();
}

// --- Bedienung ---

let merkA: string | null = null, istB = true;
/** Gezoomt wird um den markierten Bereich, sonst um die Abspielstelle. */
const zoommitte = () => { const [a, b] = zeit.sicht, g = grenzen(), m = g && g[1] > a && g[0] < b ? (g[0] + g[1]) / 2 : spieler.pos; return m >= a && m <= b ? m : (a + b) / 2; };
const TUN: Record<string, () => void> = {
  spielen: () => { if (spieler.laeuft) halte(); else void spiele(); },
  kampf: () => { if (kampf >= 0) { halte(); return; } setzeLoop(false); spieler.setzeTeil(0); spieler.springe(0); kampf = 0; maleSpur(); void spiele(); maleSpielen(); },
  jubel: () => { spieler.jubel(); void spiele(); },
  stopp: () => { kampf = -1; spieler.stoppe(); stelle = stelle?.bis ? stelle : null; maleSpielen(); maleSpur(); maleFenster(); if (zeit.gezoomt && !marke) zeit.zoome(99); },
  loop: () => setzeLoop(!loop),
  markieren: () => { if (marke) { marke = null; nachMarke(); } else neueMarke(); },
  naeher: () => { zeit.zoome(0.6, zoommitte()); maleSpur(); }, weiter: () => { zeit.zoome(1 / 0.6, zoommitte()); maleSpur(); },
  halb: () => bereichstempo(0.5), normal: () => bereichstempo(1), doppelt: () => bereichstempo(2),
  bereichfx: () => { fxOrt = 'bereich'; if (!breite()) setzeLeiste(zuletzt || ueblich()); maleFenster(); fenster.querySelector('.effekte')?.scrollIntoView({ block: 'start' }); },
  bandweg: () => { const b = band(); if (!b) return; loeseMarke(); aendere((l) => { l.bereiche = l.bereiche.filter((x) => x.id !== b.id); }); },
  rueck: () => { const v = davor.pop(); antwort = null; if (v) ersetze(JSON.parse(v) as Lied, false); },
  vergleich: () => {
    const k = tuknopf('vergleich');
    if (merkA === null) { merkA = JSON.stringify(lied); istB = true; k.textContent = 'A anhören'; melde.textContent = 'A ist gemerkt. Ändere jetzt etwas, dann wechselt der Knopf zwischen A und B.'; return; }
    const jetzt = JSON.stringify(lied);
    if (jetzt === merkA) { merkA = null; k.textContent = 'A merken'; return; }
    ersetze(JSON.parse(merkA) as Lied); merkA = jetzt; istB = !istB; k.textContent = istB ? 'A anhören' : 'B anhören';
  },
  wuerfeln: () => { const g = [...GENRES].sort(() => Math.random() - 0.5).slice(0, 1 + Math.floor(Math.random() * 3)).map((x) => x.id); aendere((l) => setzeGenres(l, g)); },
  mischen: () => aendere((l) => setzeGenres(l, l.genres, (l.misch + 1) % l.genres.length)),
  lieder: () => eingang.zeige(), sichern: () => void lege('entwurf'), schicken: () => void lege('chef'),
  stellehier: () => { const g = grenzen(); stelle = g ? { von: alsStelle(g[0]), bis: alsStelle(g[1]) } : { von: { takt: spieler.stelle.takt, schlag: Math.floor(spieler.stelle.schlag) } }; maleSpur(); maleFenster(); },
  stelleweg: () => { stelle = null; maleSpur(); maleFenster(); },
  summen: () => void nimm('summen'), ton: () => void nimm('ton'), datei: () => fenster.querySelector<HTMLInputElement>('input[type=file]')!.click(),
  vorlageweg: () => { vorlage = null; maleFenster(); },
  vorlagehoeren: () => { if (!vorlage) return; halte(); const c = new AudioContext(), q = c.createBufferSource(); q.buffer = vorlage.b; q.connect(c.destination); q.onended = () => void c.close(); q.start(); },
  machen: () => {
    const t = texte[zeile] ?? '', z = zeile;
    let was: string[] = [];
    aendere((l) => { was = verstehe(t, l, z, teilwahl === '' ? undefined : teilwahl); });
    antwort = was.length ? { ja: true, text: `Gemacht: ${was.join('. ')}. Gefällt es nicht, tippe auf „Zurück“.` } : { ja: false, text: t.trim() ? 'Das kann ich nicht selbst einstellen. Schick es als Wunsch an den Chef, dann kümmert sich Claude darum.' : 'Schreib oder sprich zuerst, was anders werden soll.' };
    male(); fenster.querySelector('.antwort')?.scrollIntoView({ block: 'nearest' }); probe();
  },
  wuenschen: () => void wuensche(),
};
schau.addEventListener('click', (ev) => {
  const k = (ev.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!k) return;
  const { tu, tat, teil, zelle, genre: g, wert, tempo, ton, nadel, ruck } = k.dataset, reihe = k.closest<HTMLElement>('.zeile')?.dataset.zeile as ZeilenId | undefined ?? (tat ? zeile : undefined);
  // Läuft eine Aufnahme, beendet jeder andere Knopf nur sie
  if (aufnahme && tu !== aufnahme.art) { void nimm(aufnahme.art); return; }
  if (tu) TUN[tu]?.();
  else if (ruck) {
    const g = grenzen(), s = zeit.schritt, um = ruck.endsWith('+') ? 1 : -1, ganz = faden(lied).akkorde.length * RASTER, naechste = (p: number) => (um > 0 ? Math.floor(p / s + 1.001) : Math.ceil(p / s - 1.001)) * s;
    if (g) { const v = ruck.startsWith('von'), neu = naechste(v ? g[0] : g[1]); if (v ? neu >= 0 && neu < g[1] : neu <= ganz && neu > g[0]) setzeGrenzen(v ? neu : g[0], v ? g[1] : neu, `ruck${ruck}`); }
  }
  else if (g) {
    // Antippen wählt allein. Ist schon etwas gewählt, kommt es dazu, bis es drei sind. Noch einmal nimmt es heraus
    aendere((l) => { const da = l.genres.includes(g); setzeGenres(l, da ? l.genres.length > 1 ? l.genres.filter((x) => x !== g) : l.genres : l.genres.length === 1 && l.genres[0] === 'original' ? [g] : [...l.genres, g].slice(-3)); });
  } else if (teil) { spieler.setzeTeil(Number(teil) as Teil); kampf = -1; if (!spieler.laeuft) void spiele(); maleSpielen(); } else if (tempo) aendere((l) => { l.tempo = Math.min(240, Math.max(40, Math.round(l.tempo) + Number(tempo))); }, 'tempo');
  else if (ton) aendere((l) => { l.tonart = Math.min(12, Math.max(-12, l.tonart + Number(ton))); }, 'tonart');
  else if (nadel) { const n = nadeln.find((x) => x.id === Number(nadel)); if (n) { if (band()?.zeile) loeseMarke(); zeile = n.zeile; springe(n.stelle); male(); } } else if (reihe && zelle) aendere((l) => { const s = l.zeilen[reihe].staerke, i = Number(zelle) as Teil; s[i] = (s[i] + 1) % 4; }, `zelle${reihe}${zelle}`);
  else if (reihe && tat) { if (tat === 'jubel') TUN.jubel!(); else aendere((l) => { if (tat === 'schloss') sperre(l, reihe, !l.zeilen[reihe].schloss); else { const e = l.zeilen[reihe]; if (tat === 'solo') e.solo = !e.solo; else e.stumm = !e.stumm; } }); } else if (reihe) { const b = band(); if (reihe !== zeile) { if (b?.zeile) loeseMarke(); fxOrt = 'ganz'; } zeile = reihe; maleSpur(); teilwahl = ''; antwort = null; malePult(); maleFenster(); fenster.scrollTop = 0; } else if (wert !== undefined) waehle(k.closest<HTMLElement>('[data-feld]')!.dataset.feld!, wert);
});
function waehle(feld: string, wert: string): void {
  if (feld === 'fx' && wert) { setzeFx(wert, zeigFx()[wert] ? null : [...effekt(wert).start]); probe(); return; }
  aendere((l) => {
    const e = l.zeilen[zeile];
    if (feld === 'instr') e.instr = wert; else if (feld === 'tempo') e.tempo = Number(wert);
    else if (feld === 'muster') { if (teilwahl !== '') e.teilmuster[teilwahl] = wert; else e.muster = wert; } else e.fx = null;
  });
  probe();
}
fenster.addEventListener('input', (ev) => {
  const r = ev.target as HTMLInputElement, aus = r.nextElementSibling as HTMLOutputElement | null, w = Number(r.value);
  if (r.dataset.regler) { const was = r.dataset.regler as 'laut' | 'seite'; aendere((l) => { l.zeilen[zeile][was] = w; }, `${was}${zeile}`); if (aus) aus.textContent = was === 'laut' ? `${w} %` : seiteText(w); }
  if (r.dataset.fx) { const d = effekt(r.dataset.fx), i = Number(r.dataset.i); const werte = [...zeigFx()[d.id]!]; werte[i] = w; setzeFx(d.id, werte, `fx${zeile}${d.id}${i}`); if (aus) aus.textContent = wertText(d.regler[i]!, w); }
});
fenster.addEventListener('change', (ev) => {
  const r = ev.target as HTMLInputElement | HTMLSelectElement, wahl = r.dataset.wahl;
  if (wahl === 'fxort') { const b = r.value === 'bereich'; r.blur(); if (b && !marke) neueMarke(); fxOrt = b ? 'bereich' : 'ganz'; maleFenster(); } else if (wahl === 'teil') { teilwahl = r.value === '' ? '' : Number(r.value) as Teil; r.blur(); maleFenster(); } else if (wahl) { aendere((l) => { const e = l.zeilen[zeile]; if (wahl === 'takt') e.takt = Number(r.value); else if (wahl === 'gefuehl') e.gefuehl = r.value as typeof e.gefuehl; else Object.assign(e, { folgt: r.value, muster: '', instr: '' }); }); probe(); } else if (r instanceof HTMLInputElement && r.type === 'file') {
    const d = r.files?.[0];
    if (d) void d.arrayBuffer().then(entschluessle).then((b) => verarbeite('ton', b, d.name.slice(0, 30))).catch(() => { antwort = { ja: false, text: 'Aus dieser Datei kommt kein Ton heraus.' }; }).then(maleFenster);
  } else if (r instanceof HTMLInputElement && !spieler.laeuft && r.type === 'range') probe();
});
fenster.addEventListener('toggle', (ev) => { mehrOffen = (ev.target as HTMLDetailsElement).open; }, true);
pult.addEventListener('input', (ev) => { const r = ev.target as HTMLInputElement, z = r.closest<HTMLElement>('.zeile')!.dataset.zeile as ZeilenId; aendere((l) => { l.zeilen[z].laut = Number(r.value); }, `laut${z}`); if (z === zeile) { const g = fenster.querySelector<HTMLInputElement>('#r-laut'); if (g) { g.value = r.value; g.nextElementSibling!.textContent = `${r.value} %`; } } });
tempofeld.addEventListener('change', () => { const w = Number(tempofeld.value); aendere((l) => { if (w) l.tempo = Math.min(240, Math.max(40, Math.round(w))); }); tempofeld.value = String(lied.tempo); });
tempofeld.addEventListener('keydown', (e) => { if (e.key === 'Enter') tempofeld.blur(); });
melodiewahl.addEventListener('change', () => { aendere((l) => { l.melodie = melodiewahl.value; if (l.zeilen.melodie.muster === 'gesummt') l.zeilen.melodie.muster = ''; if (genre(rollengenre(l, 'antrieb')).tempo === 0) l.tempo = neuesLied(l.arena, l.melodie).tempo; }); stelle = null; maleSpur(); melodiewahl.blur(); });
namefeld.addEventListener('input', () => { lied.name = namefeld.value; merke(); });
amMenue($('.ortwahl'), () => lied.arena, () => undefined);

$<HTMLSelectElement>('[data-bereich=spur]').addEventListener('change', (ev) => {
  const w = ev.target as HTMLSelectElement, alle = w.value === 'alle', id = band()?.id;
  w.blur();
  if (!marke) return;
  marke.alle = alle;
  if (id) aendere((l) => { l.bereiche.find((b) => b.id === id)!.zeile = alle ? '' : zeile; }); else nachMarke();
});
spur.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); spieler.springe(Math.min(faden(lied).takte - 1, Math.max(0, spieler.stelle.takt + d))); } });
addEventListener('keydown', (e) => { if (e.code === 'Space' && !(e.target as HTMLElement).closest('textarea, input, button, select, dialog, summary')) { e.preventDefault(); TUN.spielen!(); } if (e.key.toLowerCase() === 'l' && !e.ctrlKey && !e.metaKey && !(e.target as HTMLElement).closest('textarea, input, select, dialog')) TUN.loop!(); });

// --- Seitenleiste: quer rechts, hochkant unten ---

const LEISTE = 'musikschau-leiste', leiste = $('aside'), neben = () => schau.clientWidth > schau.clientHeight, lage = () => (neben() ? 'neben' : 'unten');
let teile: Partial<Record<string, number>> = {}, zuletzt = 0;
try { teile = JSON.parse(localStorage.getItem(LEISTE) ?? '{}') as typeof teile; } catch { /* kein Speicher */ }
const ueblich = () => (neben() ? Math.min(0.42, 400 / schau.clientWidth) : 0.36), breite = () => teile[lage()] ?? ueblich();
function stelleLeiste(): void {
  const t = breite();
  schau.classList.toggle('neben', neben()); leiste.classList.toggle('zu', !t);
  schau.style.setProperty('--leiste', t ? `${Math.round(t * (neben() ? schau.clientWidth : schau.clientHeight))}px` : neben() ? 'calc(30px + env(safe-area-inset-right))' : 'calc(30px + env(safe-area-inset-bottom))');
}
function setzeLeiste(t: number): void { const klein = (neben() ? 150 : 90) / (neben() ? schau.clientWidth : schau.clientHeight); teile[lage()] = t < klein ? 0 : Math.min(0.66, t); if (breite()) zuletzt = breite(); stelleLeiste(); }
ziehgriff($('.griff'), schau, { neben, groesse: breite, setze: setzeLeiste, klappe: () => { const t = breite(); if (t) zuletzt = t; setzeLeiste(t ? 0 : zuletzt || ueblich()); }, merke: () => { try { localStorage.setItem(LEISTE, JSON.stringify(teile)); } catch { /* egal */ } } });
addEventListener('resize', stelleLeiste);

// --- Lichter und Zeiger ---

const lichter = new Map<ZeilenId, HTMLElement>();
let uhrtext = '';
function schleife(): void {
  requestAnimationFrame(schleife);
  const s = spieler.stelle, sek = zeitVon(lied, s), t = `${uhrzeit(sek)} / ${uhrzeit(liedlaenge(lied))}`;
  zeit.tick(spieler.pos, spieler.laeuft);
  if (t !== uhrtext) { $('.uhr').textContent = uhrtext = t; spur.setAttribute('aria-valuenow', String(Math.round(sek))); spur.setAttribute('aria-valuetext', uhrzeit(sek)); }
  for (const [z, i] of lichter) { const w = spieler.licht.get(z), d = w === undefined ? 9 : spieler.uhrzeit - w; i.classList.toggle('an', spieler.laeuft && d >= 0 && d < 0.13); }
}

bauePult(); spieler.setzeSchleife(schleifenbereich());
for (const r of alle('.zeile')) lichter.set(r.dataset.zeile as ZeilenId, r.querySelector('i')!);
stelleLeiste(); male();
haltAktuell(() => !spieler.laeuft && !aufnahme && !diktiert() && !document.activeElement?.matches('textarea, input'));
if (konto.angemeldet) void eingang.tu(undefined, true).then(() => { if (offen && !eingang.stand?.werke.some((w) => w.id === offen!.id)) offen = null; else if (offen) { const w = eingang.stand!.werke.find((x) => x.id === offen!.id)!; offen = { ...offen, stand: w.stand }; } maleUnten(); });
schau.classList.add('bereit');
maleSpielen();
requestAnimationFrame(schleife);
/** Gehörte Lautheit in dB: lautes Viertel, Tiefen unter 150 Hz zählen kaum, denn ein Handy gibt sie nicht wieder. */
function lautheit(b: AudioBuffer): number {
  const d = b.getChannelData(0), n = Math.round(b.sampleRate * 0.4), k = 1 / (1 + (2 * Math.PI * 150) / b.sampleRate), e: number[] = [];
  let y = 0, alt = 0, s = 0;
  for (let i = 0; i < d.length; i++) { y = k * (y + d[i]! - alt); alt = d[i]!; s += y * y; if (i % n === n - 1) { e.push(s / n); s = 0; } }
  e.sort((x, z) => z - x);
  const m = Math.ceil(e.length / 4);
  return Math.round(100 * Math.log10(e.slice(0, m).reduce((x, z) => x + z, 1e-12) / m)) / 10;
}
/** Für `werkzeuge/musikeditor.mjs klang`: Lautheit der drei Abschnitte, höchste Spitze und um wie viel dB die Melodie über dem Rest liegt. */
async function messe(melodien = MELODIEN.map((m) => m.id), genres = GENRES.map((g) => g.id)): Promise<[string, number[], number, number][]> {
  const aus: [string, number[], number, number][] = [];
  for (const m of melodien) for (const g of genres) {
    const l = neuesLied('burgruine', m), laut: number[] = [], stueck = (teil: Teil) => [0, 1, 2, 3].map((t) => ({ takt: t, teil }));
    let spitze = 0;
    setzeGenres(l, [g]);
    for (const teil of [0, 1, 2] as Teil[]) { const b = await rechne(l, stueck(teil), 22_050); for (const x of b.getChannelData(0)) spitze = Math.max(spitze, Math.abs(x)); laut.push(lautheit(b)); }
    const allein = structuredClone(l), rest = structuredClone(l); allein.zeilen.melodie.solo = true; rest.zeilen.melodie.stumm = true;
    aus.push([`${m} ${g}`, laut, Math.round(spitze * 100) / 100, Math.round(10 * (lautheit(await rechne(allein, stueck(1), 22_050)) - lautheit(await rechne(rest, stueck(1), 22_050)))) / 10]);
  }
  return aus;
}
// Für die Prüfwerkzeuge
Object.assign(window, { musik: { spieler, zeit, grenzen: () => grenzen(), baueTakt, faden, ladeAlle: () => Promise.all(Object.keys(KLAENGE).map(ladeKlang)), lied: () => lied, loese, messe, summe: async (d: Float32Array<ArrayBuffer>, rate: number) => { const b = new AudioBuffer({ length: d.length, sampleRate: rate, numberOfChannels: 1 }); b.copyToChannel(d, 0); await verarbeite('summen', b, ''); return lied.gesummt?.toene ?? []; }, rechne, neuesLied, setzeGenres, alsWav } });
