/**
 * Versteht einfache Wünsche sofort, zum Beispiel „statt Harfe lieber Ukulele, und mehr Hall“. Reine Worterkennung im Browser,
 * ohne Claude, ohne Netz. Was sie nicht versteht, geht als Wunsch in die Liste.
 */
import { effekt, EFFEKTE } from './effekte';
import { GENRES, INSTRUMENTE, type ZeilenId } from './genres';
import { loese, setzeGenres, tonartname, zeilengenre, type Lied, type Teil } from './satz';
import TOENE from './toene.json';

const NAMEN = TOENE as unknown as Record<string, { name: string }>;
export const ZEILENNAME: Record<ZeilenId, string> = { melodie: 'Melodie', antwort: 'Antwort', begleitung: 'Begleitung', bass: 'Bass', schlagzeug: 'Schlagzeug', chor: 'Flächen und Chor', hoehepunkt: 'Höhepunkt', geraeusche: 'Geräusche', uebergaenge: 'Übergänge', belohnung: 'Belohnung' };
/** Wörter je Instrument. Die genaueren stehen vorn, denn das erste passende gewinnt. */
const WORTE: [RegExp, string][] = [
  [/808/, 'acht'], [/knurr\w*|reese/, 'knurr'], [/synth\w*[- ]?bass/, 'synthbass'], [/kontrabass|zupfbass/, 'zupfbass'], [/e-?bass|bassgitarre/, 'bass'],
  [/power ?chords?|powerakkord\w*/, 'kraft'], [/verzerrte[rn]? (e-?)?gitarren?|metal ?gitarren?|rock ?gitarren?/, 'verzerrt'], [/abged\w+ gitarren?|palm ?mute\w*/, 'daempfer'], [/(e-?|elektro|saubere )?gitarren?/, 'gitarre'],
  [/ukulelen?/, 'ukulele'], [/lauten?\b(?! und)|banjo|mandoline/, 'laute'], [/harfen?/, 'harfe'], [/glockenspiel|glöckchen|xylo\w+/, 'glockenspiel'], [/e-?piano|rhodes/, 'epiano'], [/klavier|piano|flügel/, 'klavier'], [/orgel/, 'orgel'],
  [/kurze (streicher|geigen?)|staccato/, 'geigenkurz'], [/geigen?|violinen?|fiedel/, 'geige'], [/cell(o|i)s?/, 'cello'], [/streicher/, 'streicher'],
  [/tiefe flöte|altflöte/, 'tieffloete'], [/block\w*flöten?|flöten?|pfeife/, 'floete'], [/klarinetten?/, 'klarinette'], [/mund\w*harmonikas?/, 'mundharmonika'], [/h(o|ö)rn(er)?\b/, 'hoerner'], [/trompeten?/, 'trompete'], [/posaunen?/, 'posaune'],
  [/(frauen)?chor|gesang|stimmen/, 'chor'], [/spielkonsole|8-?bit|chiptune|gameboy/, 'pieps'], [/fläche|pad\b/, 'flaeche'], [/gezupfter synth\w*|pluck/, 'zupfe'], [/synth\w*/, 'saege'],
];
const TROMMELN: [RegExp, string][] = [[/808|trap/, 'trap'], [/elektro\w*|techno|drumcomputer/, 'elektro'], [/rahmen\w*|keltisch\w*|mittelalter\w*/, 'fell'], [/kriegs\w*|orchester|pauken?|große trommeln/, 'gross'], [/echte[sn]? schlagzeug|akustisch\w*|normales schlagzeug|rock ?schlagzeug/, 'rock']];
const FXWORTE: [RegExp, string][] = [[/hall\b|hallt|hallig\w*|raum(klang)?|kathedrale/, 'hall'], [/echos?|delay|verzögerung/, 'echo'], [/flanger/, 'flanger'], [/chorus|breiter/, 'chorus'], [/phaser|wabern/, 'phaser'], [/tremolo|zittern?|zittrig/, 'tremolo'], [/verzerr\w*|kratzig\w*|dreckig\w*|rauer|distortion/, 'verzerrer'], [/kompressor|druckvoll\w*|mehr druck/, 'kompressor']];
const ZEILENWORTE: [RegExp, ZeilenId][] = [[/\b(beim|der|den|dem|im|vom) bass\b|^bass\b/, 'bass'], [/schlagzeug|drums\b|die trommeln/, 'schlagzeug'], [/melodie/, 'melodie'], [/begleitung/, 'begleitung'], [/antwort\b|gegenstimme/, 'antwort'], [/geräusche/, 'geraeusche'], [/übergänge?/, 'uebergaenge'], [/belohnung|jubel/, 'belohnung'], [/höhepunkt/, 'hoehepunkt']];
const WEG = /\b(ohne|kein(e|en)?|weg|raus|entfern\w*|nicht mehr|aus damit)\b/, WENIGER = /\b(weniger|nicht so (viel|sehr|stark)|zu viel|schwächer|reduzier\w*)\b/, SANFT = /\b(etwas|ein bisschen|bisschen|ein wenig|leicht|minimal)\b/, STARK = /\b(viel|deutlich|richtig|ganz|sehr)\b/;
const grenze = (x: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(x)));
const ZAHLWORT: Record<string, number> = { ein: 1, eine: 1, einen: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, zwölf: 12 };
const zahl = (s: string | undefined, sonst: number) => (s ? ZAHLWORT[s] ?? (Number(s) || sonst) : sonst);

/** Ändert `l` nach dem Text und sagt in kurzen Sätzen, was geschehen ist. Leer heißt: nichts verstanden. */
export function verstehe(text: string, l: Lied, zeile: ZeilenId, teil?: Teil): string[] {
  const aus: string[] = [], sag = (s: string) => { if (!aus.includes(s)) aus.push(s); };
  let z = zeile;
  for (const roh of text.toLowerCase().split(/[,.;!?\n]| und | aber | dafür | sondern /)) {
    const t = ` ${roh.trim()} `.replace(/\s+/g, ' ');
    if (t.trim().length < 3) continue;
    const andere = ZEILENWORTE.find(([r]) => r.test(t.trim()));
    if (andere) z = andere[1];
    const e = l.zeilen[z], wer = ZEILENNAME[z], stufe = SANFT.test(t) ? 0.5 : STARK.test(t) ? 1.8 : 1;

    // Nur diese Spur halb oder doppelt so schnell, das Lied bleibt gleich
    const mal = /half ?-?time|halb so schnell|halbe[sm]? tempo/.test(t) ? 0.5 : /double ?-?time|doppelt so schnell|doppelte[sm]? tempo/.test(t) ? 2 : /normale[sm]? tempo|normal schnell/.test(t) ? 1 : 0;
    if (mal && z !== 'belohnung') { e.tempo = WEG.test(t) ? 1 : mal; sag(`${wer}: ${e.tempo === 1 ? 'normales Tempo' : mal === 2 ? 'doppelt so schnell' : 'halb so schnell'}`); continue; }

    // Für das ganze Lied: Tempo, Tonart, Musikrichtung
    const bpm = /(\d{2,3}) ?(bpm|schläge)|tempo (?:auf )?(\d{2,3})/.exec(t);
    if (bpm) { l.tempo = grenze(Number(bpm[1] ?? bpm[3]), 40, 240); sag(`Tempo ${l.tempo}`); continue; }
    if (/schneller|flotter/.test(t)) { l.tempo = grenze(l.tempo + 8 * stufe, 40, 240); sag(`schneller, Tempo ${l.tempo}`); continue; }
    if (/langsamer|gemütlicher/.test(t)) { l.tempo = grenze(l.tempo - 8 * stufe, 40, 240); sag(`langsamer, Tempo ${l.tempo}`); continue; }
    const halb = /(\S+) halbt(?:on|öne|önen) (höher|tiefer|hoch|runter|rauf|nach oben|nach unten)/.exec(t);
    if (halb) { l.tonart = grenze(l.tonart + zahl(halb[1], 1) * (/hö|ho|rauf|oben/.test(halb[2]!) ? 1 : -1), -12, 12); sag(`Tonart jetzt ${tonartname(l)}`); continue; }
    const ganz = /\b(ganze[ns]?|gesamte[ns]?|alles|lied|song|stück)\b/.test(t), g = GENRES.find((x) => new RegExp(`\\b${x.name.toLowerCase().replace(/[- ]/g, '[- ]?')}\\b`).test(t) || (x.id === 'dnb' && /\b(dnb|drum ?(and|&|n) ?bass)\b/.test(t)) || (x.id === 'jig' && /\bjig|irisch/.test(t)) || (x.id === 'blues' && /\bblues|shuffle/.test(t)));
    const trommel = z === 'schlagzeug' || z === 'uebergaenge' ? TROMMELN.find(([r]) => r.test(t)) : undefined;

    // Instrument: das genannte, aber nicht das hinter „statt“ oder „keine“
    if (z !== 'geraeusche' && !trommel && z !== 'schlagzeug' && z !== 'uebergaenge') {
      const darf = new Set((z === 'bass' ? INSTRUMENTE.bass : INSTRUMENTE.melodisch).flatMap(([, x]) => x));
      let rest = t, wahl = '';
      for (const [r, id] of WORTE) {
        const m = new RegExp(`(\\b(?:statt|anstatt|anstelle|keine?n?|ohne|nicht)(?: (?:der|die|das|einer|eine|von|den|dem))? )?(?<![\\wäöüß])(?:${r.source})(?![\\wäöüß])`).exec(rest);
        if (!m) continue;
        // Gefundenes ausradieren, sonst fände „Gitarre“ noch einmal die „verzerrte Gitarre“
        rest = rest.slice(0, m.index) + ' '.repeat(m[0].length) + rest.slice(m.index + m[0].length);
        if (!m[1] && darf.has(id)) wahl ||= id;
      }
      if (wahl && wahl !== loese(l, z).instr) { e.instr = wahl; sag(`${wer}: ${NAMEN[wahl]!.name}`); continue; }
    }
    if (trommel) { e.instr = trommel[1]; sag(`${wer}: ${NAMEN[trommel[1]]!.name}`); continue; }
    if (g) {
      if (ganz) { setzeGenres(l, [g.id]); sag(`ganzes Lied als ${g.name}`); } else { Object.assign(e, { folgt: g.id, muster: '', instr: '', teilmuster: ['', '', ''] }); sag(`${wer} wie ${g.name}`); }
      continue;
    }

    // Effekte
    const fx = FXWORTE.find(([r]) => r.test(t)), klang = (a: number, b: number, wort: string) => { const w = { ...loese(l, z).fx }; const q = [...(w.equalizer ?? [0, 0, 0, 0, 0])]; for (let i = a; i <= b; i++) q[i] = grenze(q[i]! + (wort.startsWith('-') ? -4 : 4) * stufe, -12, 12); w.equalizer = q; e.fx = w; sag(`${wer}: ${wort.slice(1)}`); };
    if (fx) {
      const w = structuredClone(loese(l, z).fx), d = effekt(fx[1]);
      if (WEG.test(t)) { if (w[fx[1]]) { delete w[fx[1]]; e.fx = w; } sag(`${wer}: ${d.name} weg`); } else {
        const alt = w[fx[1]], neu = [...(alt ?? d.start)], um = 18 * stufe * (WENIGER.test(t) ? -1 : 1);
        if (alt || WENIGER.test(t)) neu[0] = grenze(neu[0]! + um, 0, 100); else if (STARK.test(t)) neu[0] = grenze(neu[0]! * 1.7, 0, 100); else if (SANFT.test(t)) neu[0] = grenze(neu[0]! * 0.6, 0, 100);
        w[fx[1]] = neu; if (!neu[0]) delete w[fx[1]];
        e.fx = w; sag(`${wer}: ${d.name} ${neu[0]} %`);
      }
      continue;
    }
    if (/\beffekte? (weg|raus|aus)|ohne effekte?/.test(t)) { e.fx = {}; sag(`${wer}: keine Effekte`); continue; }
    if (/dumpfer|weicher|wärmer|nicht so (schrill|hell|spitz)|weniger höhen/.test(t)) { klang(3, 4, '-weniger Höhen'); continue; }
    if (/heller|klarer|brillanter|mehr höhen/.test(t)) { klang(3, 4, '+mehr Höhen'); continue; }
    if (/mehr (bass|tiefen|wumms)|fetter/.test(t)) { klang(0, 1, '+mehr Tiefen'); continue; }
    if (/weniger (bass|tiefen)|dünner/.test(t)) { klang(0, 1, '-weniger Tiefen'); continue; }

    // Lautstärke, Lage, Kraft
    if (/lauter/.test(t)) { e.laut = grenze(e.laut + 20 * stufe, 0, 150); sag(`${wer}: lauter, ${e.laut} %`); continue; }
    if (/leiser/.test(t)) { e.laut = grenze(e.laut - 20 * stufe, 0, 150); sag(`${wer}: leiser, ${e.laut} %`); continue; }
    if (/oktave/.test(t) && z === 'melodie') { const auf = /höher|hoch|rauf|oben/.test(t); e.muster = auf ? 'hoch' : 'tief'; sag(`Melodie: eine Oktave ${auf ? 'höher' : 'tiefer'}`); continue; }
    if (/\b(stumm|ausschalten|weglassen)\b/.test(t)) { e.stumm = true; sag(`${wer}: stumm`); continue; }
    const um = /wilder|aufregender|mehr los|heftiger|spannender/.test(t) ? 1 : /ruhiger|einfacher|weniger los|sanfter|entspannter/.test(t) ? -1 : 0;
    if (um) { for (const i of teil === undefined ? [0, 1, 2] as const : [teil]) if (e.staerke[i] || um > 0) e.staerke[i] = grenze(e.staerke[i] + um, um > 0 ? 1 : 1, 3); sag(`${wer}: ${um > 0 ? 'wilder' : 'ruhiger'}`); }
  }
  return aus;
}
/** Kurze Beschreibung einer Zeile, für die Wunschliste. */
export function beschreibe(l: Lied, z: ZeilenId): string {
  const r = loese(l, z), fx = EFFEKTE.filter((e) => r.fx[e.id]).map((e) => e.name);
  return `${ZEILENNAME[z]}: ${NAMEN[r.instr]?.name ?? r.instr}, ${zeilengenre(l, z).name}${fx.length ? `, mit ${fx.join(', ')}` : ''}${l.zeilen[z].tempo === 1 ? '' : l.zeilen[z].tempo === 2 ? ', doppelt so schnell' : ', halb so schnell'}`;
}
