import { DoubleSide, FrontSide, ShaderMaterial, type IUniform } from 'three';
import { gemeinsam, RUHIG } from './licht';

export type Art = 'fest' | 'figur' | 'laub' | 'stoff' | 'stadt' | 'vogel';

const VERTEX = /* glsl */ `
attribute vec4 aDaten;
varying vec3 vFarbe; varying vec3 vN; varying vec3 vWelt; varying vec2 vWerte; varying vec3 vRuhe; varying vec4 vDaten; varying float vFenster;
uniform float uZeit; uniform float uWind; uniform float uBoe;
#ifdef FARBPLAETZE
uniform vec3 uPlaetze[FARBPLAETZE];
#endif
#include <common>
#include <skinning_pars_vertex>
#ifdef WAFFE
  uniform mat4 uWaffeM; uniform vec2 uWaffenkn; varying vec4 vWaffe;
#endif
void main() {
  vFarbe = color.rgb;
  #ifdef FARBPLAETZE
    // Entwürfe in der Dia-Show: Die Punkte tragen nur die Nummer ihres Farbplatzes und eine Helligkeit
    // (Blau genau 0). Haut und Haare tragen echte Farben.
    if (color.b < 0.004) vFarbe = uPlaetze[int(color.r * 16.0)] * color.g * 2.0;
  #endif
  vWerte = vec2(uv.x, 1.0 - uv.y);
  vRuhe = position;
  #ifdef WAFFE
    // Ort im Raum des Waffenknochens und wie fest der Punkt an der Waffe hängt
    #ifdef USE_SKINNING
      vWaffe = vec4((uWaffeM * vec4(position, 1.0)).xyz, dot(skinWeight, step(uWaffenkn.x - 0.5, skinIndex) * step(skinIndex, vec4(uWaffenkn.y + 0.5))));
    #else
      vWaffe = vec4(0.0);
    #endif
  #endif
  vFenster = fract(dot(color.rgb, vec3(391.7, 723.1, 1187.9)));
  vDaten = vec4(0.0);
  vec3 objectNormal = normal;
  #include <skinbase_vertex>
  #ifdef USE_SKINNING
    #include <skinnormal_vertex>
  #endif
  vec3 transformed = position;
  #include <skinning_vertex>
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix;
    #if defined(ART_STADT) || defined(ART_VOGEL)
      vDaten = aDaten;
    #endif
  #endif
  #ifdef ART_VOGEL
    float schlag = sin(uZeit * aDaten.x + aDaten.y) * aDaten.z;
    transformed.y += abs(transformed.z) * schlag * 1.1;
    transformed.z *= mix(0.22, 1.0, min(1.0, aDaten.z * 1.6));
  #endif
  vec4 w = M * vec4(transformed, 1.0);
  #ifdef ART_LAUB
    float ph = dot(w.xyz, vec3(1.7, 2.3, 1.1));
    float boe = 0.6 + 0.4 * sin(uZeit * 0.7 - w.x * 0.35);
    w.xyz += vec3(sin(uZeit * 2.1 + ph) + 0.5 * sin(uZeit * 5.3 + ph * 2.0), 0.45 * sin(uZeit * 2.7 + ph * 1.3), 0.6 * cos(uZeit * 1.9 + ph)) * 0.045 * abs(uWind) * boe * (2.0 - abs(uBoe) * 0.8);
    w.x += 0.05 * uWind * boe + uBoe * (0.19 + 0.07 * sin(uZeit * 6.0 + ph * 0.6));
    w.y -= abs(uBoe) * 0.05;
  #endif
  #ifdef ART_STOFF
    float tief = -position.y;
    float phs = uZeit * 2.4 + modelMatrix[3].x * 1.9;
    float well = sin(phs - tief * 3.2 + position.x * 2.2) + 0.45 * sin(phs * 2.1 - tief * 5.0 - position.x * 3.0);
    w.z += well * tief * 0.16 * (0.4 + abs(uWind) * (1.0 - 0.4 * abs(uBoe))) + tief * tief * 0.12 * abs(uWind);
    w.x += tief * tief * 0.30 * uWind * (1.0 + 0.4 * sin(uZeit * 0.9 + modelMatrix[3].x));
    // Im Sturm steht die Wäsche fast waagerecht und knattert
    w.x += uBoe * tief * (0.42 + 0.10 * sin(uZeit * 13.0 + position.x * 4.0 - tief * 5.0));
    w.y += abs(uBoe) * tief * (0.36 + 0.10 * sin(uZeit * 11.0 - tief * 6.0 + modelMatrix[3].x));
    objectNormal = normalize(vec3(-0.35 * cos(phs - tief * 3.2 + position.x * 2.2), 0.25 * cos(phs - tief * 3.2), 1.0));
  #endif
  vWelt = w.xyz;
  vN = normalize(mat3(M) * objectNormal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAGMENT = /* glsl */ `
precision highp sampler2DShadow;
varying vec3 vFarbe; varying vec3 vN; varying vec3 vWelt; varying vec2 vWerte; varying vec3 vRuhe; varying vec4 vDaten; varying float vFenster;
#ifdef METALL
  uniform float uGlut; uniform vec3 uLaufOrt, uLaufRichtung;
#endif
#ifdef WAFFE
  uniform vec3 uWaffe; varying vec4 vWaffe;
#endif
uniform float uZeit, uBlitz, uBoe, uNass, uOrt, uGrau; uniform vec3 uStrahl, uSonne, uSonneHimmel, uSonnenfarbe, uHimmelslicht, uBodenlicht, uRand, uDunstWarm, uDunstKalt;
uniform sampler2D uPinsel;
uniform float uTreffer;
${RUHIG}
#ifndef ART_STADT
uniform vec4 uKnall[3]; uniform vec3 uKnallfarbe[3];
#endif
#ifdef ART_FIGUR
uniform vec3 uKante, uSpieler;
#endif
#ifndef ART_STADT
uniform sampler2DShadow uSchattenFest, uSchattenNah; uniform mat4 uSchattenFestM, uSchattenNahM; uniform vec2 uSchattenPixel;
float schattenprobe(sampler2DShadow s, mat4 m, vec3 p, float px, float bias) {
  vec3 q = (m * vec4(p, 1.0)).xyz;
  if (q.x < 0.002 || q.x > 0.998 || q.y < 0.002 || q.y > 0.998 || q.z > 1.0) return 1.0;
  q.z -= bias;
  #if SCHATTEN > 2
    // 4 x 4 Proben: breite, samtige Ränder
    float s16 = 0.0;
    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) s16 += texture(s, q + vec3((float(i) - 1.5) * px * 1.5, (float(j) - 1.5) * px * 1.5, 0.0));
    return s16 * 0.0625;
  #elif SCHATTEN > 1
    // 3 x 3 Proben mit Gewicht zur Mitte: weiche, ruhige Schattenränder
    vec3 x = vec3(px * 1.35, 0., 0.), y = vec3(0., px * 1.35, 0.);
    return 0.25 * texture(s, q) + 0.125 * (texture(s, q + x) + texture(s, q - x) + texture(s, q + y) + texture(s, q - y))
      + 0.0625 * (texture(s, q + x + y) + texture(s, q + x - y) + texture(s, q - x + y) + texture(s, q - x - y));
  #elif SCHATTEN < 1
    vec3 x = vec3(px * .6, px * .6, 0.);
    return 0.5 * (texture(s, q + x) + texture(s, q - x));
  #else
    vec3 x = vec3(px * .85, px * .85, 0.), y = vec3(px * .85, -px * .85, 0.);
    return 0.25 * (texture(s, q + x) + texture(s, q - x) + texture(s, q + y) + texture(s, q - y));
  #endif
}
#endif
// Wie hell das Leuchtfeuer hier gerade ist. Drei Strahlen: Kosinus des dreifachen Winkels
float leuchtfeuer(vec3 p) {
  vec2 d = p.xz - vec2(0.0, -5.0); float weg = length(d); float k = dot(d / (weg + 0.01), uStrahl.xy);
  k = max(0.0, 4.0 * k * k * k - 3.0 * k); k *= k; k *= k; k *= k;
  float h = (p.y - 7.4) * 0.13;
  return k * uStrahl.z * exp(-h * h) * smoothstep(1.5, 4.0, weg);
}
float h1(vec3 p) { return fract(sin(dot(p, vec3(12.989, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 N = normalize(vN);
  #ifdef BEIDSEITIG
    if (!gl_FrontFacing) N = -N;
  #endif
  vec3 V = normalize(cameraPosition - vWelt);
  // Pinselstrich auf der jeweils größten Seite
  vec3 a = abs(N);
  #ifdef ART_FIGUR
    vec2 puv = vRuhe.xy * vec2(1.5, 1.1) + vRuhe.z * 0.7;
  #else
    vec2 puv = (a.y > a.x && a.y > a.z) ? vWelt.xz * vec2(0.5, 0.22) : (a.x > a.z ? vWelt.zy : vWelt.xy) * 0.36;
  #endif
  #ifdef ART_STADT
    puv *= 0.45;
  #endif
  float strich = texture2D(uPinsel, puv).r - 0.5;
  float ao = vWerte.x;
  float mat = vWerte.y;
  #ifdef ART_FIGUR
    vec3 basis = vFarbe * (1.0 + strich * 0.30);
  #else
    vec3 basis = vFarbe * (1.0 + strich * 0.62);
  #endif
  #ifdef ART_LAUB
    basis *= vec3(0.66, 0.74, 0.70);
  #endif
  #ifdef ART_STOFF
    basis *= vec3(0.50, 0.50, 0.56);
  #endif

  #ifdef ART_FEST
    // Mondboden: unzählige kleine Krater und Körnung statt Pinselstrichen
    float bunt = max(vFarbe.r, max(vFarbe.g, vFarbe.b)) - min(vFarbe.r, min(vFarbe.g, vFarbe.b));
    if (uGrau > 0.5 && bunt < 0.05) {
      bool flach = N.y > 0.55, quer = !flach && abs(N.x) > abs(N.z); vec2 q = flach ? vWelt.xz : quer ? vWelt.zy : vWelt.xy; vec2 kipp = vec2(0.0); float hell = 1.0, weg = length(cameraPosition - vWelt);
      // Jede Lage ist anders gedreht, die meisten Zellen bleiben leer, und wenige große stehen neben vielen winzigen. Sonst sähe es aus wie Tapete
      float dicht = smoothstep(0.38, 0.62, texture2D(uPinsel, q * 0.043 + 0.17).r);
      for (int i = 0; i < 3; i++) {
        float g = i == 0 ? 0.36 : i == 1 ? 0.95 : 2.7, nah = i == 0 ? 1.0 : smoothstep(i == 1 ? 95.0 : 40.0, i == 1 ? 45.0 : 18.0, weg), dreh = 0.5 + float(i) * 1.1;
        mat2 M = mat2(cos(dreh), sin(dreh), -sin(dreh), cos(dreh)); vec2 o = M * q * g + float(i) * 13.7, z = floor(o), f = o - z;
        float w = h1(vec3(z, float(i))), r = 0.06 + 0.32 * pow(h1(vec3(z, 5.0)), 1.9), alt = 0.30 + 0.70 * h1(vec3(z, 7.0));
        vec2 m = vec2(h1(vec3(z, 2.0)), h1(vec3(z, 3.0))) * (1.0 - 2.5 * r) + 1.25 * r, d = f - m; float ri = atan(d.y, d.x);
        // Kein Krater ist ganz rund, und alte sind flach und verwaschen
        float l = length(d) / (r * (1.0 + 0.09 * sin(ri * 2.0 + w * 40.0) + 0.05 * sin(ri * 5.0 + w * 90.0)));
        if (w < mix(0.34, 0.74, dicht) && l < 1.2) {
          float innen = smoothstep(0.12, 0.55, l) * smoothstep(1.02, 0.78, l), rand = smoothstep(0.84, 1.0, l) * smoothstep(1.2, 1.04, l);
          kipp += (d * M) / (r * max(l, 0.05)) * (rand * 0.55 - innen * 0.95) * nah * alt; hell *= 1.0 + nah * alt * (rand * 0.22 - smoothstep(0.95, 0.30, l) * 0.26);
        }
      }
      float korn = texture2D(uPinsel, q * 1.9).g - 0.5, korn2 = h1(vec3(floor(q * 34.0), 1.0)) - 0.5;
      basis = vFarbe * hell * (1.0 + korn * 0.34 + korn2 * 0.16 * smoothstep(26.0, 10.0, weg)); strich *= 0.22;
      // Eine Kraterwand neigt sich zur Mitte: Die zur Sonne gewandte Seite leuchtet, die andere liegt im Schatten
      N = normalize(N + (flach ? vec3(kipp.x, 0.0, kipp.y) : quer ? vec3(0.0, kipp.y, kipp.x) : vec3(kipp, 0.0)) * 0.95);
    } else if (uGrau > 0.5) {
      // Spielzeug: lackiert und satt, die weiße Sonne bleicht es sonst aus
      basis = vFarbe * (1.0 + strich * 0.22); basis = max(vec3(0.0), mix(vec3(dot(basis, vec3(0.30, 0.59, 0.11))), basis, 1.22)) * 0.86; strich *= 0.35;
    }
  #endif

  #if defined(FARBPLAETZE) || defined(METALL)
    // Panzerfugen: schmale Linien in unregelmäßigen Abständen, dazu kleine Wartungsklappen
    if (mat > 0.25 && mat < 0.75) {
      vec3 g = abs(vRuhe); vec2 q = a.x > a.y ? vRuhe.zy : vec2(vRuhe.y, g.x); if (a.x > 0.55) q = vRuhe.zy;
      vec2 z = q * vec2(9.0, 7.0); z.x += floor(z.y) * 0.37; vec2 zelle = floor(z), f = fract(z), fw = fwidth(z) + 0.012;
      float w = h1(vec3(zelle, 3.0)), fuge = 1.0;
      if (w > 0.62) fuge *= smoothstep(0.0, fw.y * 1.6, abs(f.y - 0.5 * w));
      if (w < 0.07) { vec2 k = abs(f - 0.5) - vec2(0.24, 0.16); float r = max(k.x, k.y); fuge *= smoothstep(0.0, max(fw.x, fw.y) * 1.6, abs(r)); basis *= r < 0.0 ? 0.86 : 1.0; }
      basis *= mix(1.0, 0.55, (1.0 - fuge) * smoothstep(0.35, 0.10, max(fw.x, fw.y))) * (0.94 + 0.12 * w);
    }
  #endif

  float ndl = dot(N, uSonne);
  #if defined(ART_LAUB) || defined(ART_STOFF)
    float durch = max(0.0, dot(-V, normalize(uSonneHimmel + vec3(0., .3, 0.))));
    ndl = mix(abs(ndl), 0.55, 0.35);
  #endif
  // Auf Figuren bleibt die Grenze zwischen Licht und Schatten glatt, sonst wirkt sie gestrichelt
  #ifdef ART_FIGUR
    float licht = smoothstep(-0.16, 0.66, ndl + strich * 0.10);
  #else
    float licht = smoothstep(-0.12, 0.62, ndl + strich * 0.55);
  #endif
  #ifndef ART_STADT
    vec3 sp = vWelt + N * 0.035;
    float sch = schattenprobe(uSchattenFest, uSchattenFestM, sp, uSchattenPixel.x, 0.0012);
    #ifndef ART_FIGUR
      sch = min(sch, schattenprobe(uSchattenNah, uSchattenNahM, sp, uSchattenPixel.y, 0.0012));
    #else
      sch = mix(1.0, sch, 0.62);
    #endif
    licht *= sch;
  #endif
  #ifdef ART_STADT
    // Die Stadt versinkt schon im Schatten, nur Giebel und Firste fangen noch Licht
    licht *= mix(0.10, 0.62, smoothstep(-6.0, 9.0, vWelt.y)) * mix(1.0, 0.55, smoothstep(-30.0, 40.0, vWelt.x));
  #endif
  vec3 schattenton = mix(mix(vec3(0.30, 0.17, 0.42), vec3(0.24), uGrau), vec3(1.0), smoothstep(0.0, 0.95, ao));
  #ifdef ART_FEST
    // Mond: Die Sonne steht tief, Hügel und Kraterränder werfen lange harte Schatten über das Gelände. Nur auf Gestein, hinter der Kampffläche
    if (uGrau > 0.9 && vWelt.z < -5.5) {
      float grauton = smoothstep(0.10, 0.04, max(basis.r, max(basis.g, basis.b)) - min(basis.r, min(basis.g, basis.b)));
      vec2 lang = vec2(vWelt.x * 0.80 + vWelt.z * 0.60, vWelt.z * 0.80 - vWelt.x * 0.60);
      float wurf = texture2D(uPinsel, lang * vec2(0.0075, 0.0125) + 0.21).r * 0.88 + texture2D(uPinsel, lang * vec2(0.045, 0.06)).r * 0.12;
      licht *= 1.0 - 0.88 * grauton * smoothstep(0.485, 0.525, wurf) * smoothstep(-5.5, -8.0, vWelt.z);
    }
  #endif
  float hoch = N.y * 0.5 + 0.5;
  vec3 umgebung = mix(uBodenlicht, uHimmelslicht, hoch) * schattenton;
  umgebung += vec3(0.8, 0.9, 1.6) * uBlitz * (0.25 + 0.5 * hoch) * ao;
  vec3 c = basis * (uSonnenfarbe * licht * mix(0.55, 1.0, ao) + umgebung);
  #if defined(ART_LAUB)
    c += basis * uSonnenfarbe * vec3(0.9, 1.0, 0.35) * pow(durch, 2.0) * 0.40 * ao;
  #endif
  #if defined(ART_STOFF)
    c += basis * uSonnenfarbe * pow(durch, 2.0) * 0.22;
  #endif

  #ifndef ART_STADT
    // Warmer Schein aus dem Gewächshaus und von den Lichterketten
    float ls = 0.0;
    if (uOrt < 0.5) {
      vec3 gh = vWelt - vec3(-4.2, 1.0, -2.3);
      c += basis * vec3(1.9, 0.78, 0.20) * exp(-dot(gh, gh) * 0.22) * (0.4 + 0.6 * ao);
      c += basis * vec3(0.55, 0.24, 0.07) * smoothstep(2.5, 6.0, vWelt.y) * smoothstep(4.0, 0.0, abs(vWelt.z + 1.4)) * ao;
    } else if (uGrau < 0.25) {
      // Laternen auf den Klippen, Onnos Tür und Fenster. Links und rechts stehen sie gleich
      vec3 s = vec3(abs(vWelt.x), vWelt.yz), l1 = s - vec3(3.91, 1.43, -1.55), l2 = s - vec3(7.45, 2.28, -1.5), l3 = vWelt - vec3(-0.6, 1.6, -2.3);
      float fl = 0.92 + 0.08 * sin(uZeit * 6.0 + vWelt.x) * sin(uZeit * 2.7);
      c += basis * vec3(2.9, 1.18, 0.30) * (exp(-dot(l1, l1) * 0.36) + exp(-dot(l2, l2) * 0.36) + 0.85 * exp(-dot(l3, l3) * 0.17)) * fl * (0.4 + 0.6 * ao);
      ls = leuchtfeuer(vWelt);
      c += basis * vec3(3.1, 1.85, 0.72) * ls * (0.55 + 0.45 * max(0.0, dot(N, normalize(vec3(0.0, 7.4, -5.0) - vWelt)))) * ao;
    } else if (uGrau > 0.5) {
      // Traummond: Pilzlampen am hinteren Rand der Flächen, links und rechts gleich, und der Schimmer der Lichterkette
      vec3 s = vec3(abs(vWelt.x), vWelt.yz), l1 = s - vec3(4.55, 0.95, -3.7), l2 = s - vec3(11.35, 1.65, -3.7);
      float fl = 0.96 + 0.04 * sin(uZeit * 2.1 + vWelt.x * 0.3);
      c += basis * vec3(3.4, 1.55, 0.50) * (exp(-dot(l1, l1) * 0.30) + exp(-dot(l2, l2) * 0.30)) * fl * (0.35 + 0.65 * ao);
      // Erdlicht: Die blaue Erde hellt auf, was die Sonne nicht trifft. Sonst wären die Schatten nur schwarz
      c += basis * vec3(0.13, 0.30, 0.74) * (1.0 - clamp(licht, 0.0, 1.0)) * (0.25 + 0.75 * max(0.0, dot(N, normalize(vec3(0.25, 0.55, 0.80))))) * (0.30 + 0.70 * ao);
      c += basis * vec3(0.55, 0.34, 0.26) * exp(-(vWelt.z + 4.75) * (vWelt.z + 4.75) * 0.22) * smoothstep(-2.0, 0.6, vWelt.y) * smoothstep(13.5, 11.0, s.x) * ao;
    }
  #endif

  #ifndef ART_STADT
    // Treffer und Explosionen beleuchten für einen Augenblick alles ringsum
    for (int i = 0; i < 3; i++) if (uKnall[i].w > 0.0) {
      vec3 hin = uKnall[i].xyz - vWelt; float weg2 = dot(hin, hin);
      #if defined(ART_LAUB) || defined(ART_STOFF)
        float trifft = 0.65;
      #else
        float trifft = 0.25 + 0.75 * max(0.0, dot(N, hin / sqrt(weg2 + 0.01)));
      #endif
      c += (basis + 0.03) * uKnallfarbe[i] * (uKnall[i].w * trifft / (1.0 + weg2 * 0.55)) * mix(0.4, 1.0, ao);
    }
  #endif

  // Heller Rand gegen den Hintergrund
  float rand = clamp(1.0 - dot(N, V), 0.0, 1.0);   // nie unter null, sonst rechnen manche Handys schwarze Punkte
  float zurSonne = smoothstep(-0.5, 0.7, dot(N, normalize(vec3(-0.75, 0.55, -0.35))));
  #ifdef ART_FIGUR
    c = c * 1.12 + basis * mix(vec3(0.46, 0.38, 0.42), vec3(0.62, 0.50, 0.40), uOrt);
    float r = smoothstep(0.52, 0.86, rand + strich * 0.12);
    c += (uRand * zurSonne * 0.95 + uKante * (1.0 - zurSonne)) * r * mix(0.35, 1.0, ao) * (0.30 + basis * 0.55);
  #elif !defined(ART_STADT)
    c += uRand * basis * zurSonne * pow(rand, 3.0) * 0.55 * ao;
  #endif

  #if !defined(ART_FIGUR) && !defined(ART_STADT)
    // Alles hinter der Kampffläche tritt zurück, damit die Figuren vorn klar bleiben
    float hinten = smoothstep(-1.0, -2.4, vWelt.z);
    c = mix(c, c * mix(vec3(0.58, 0.55, 0.80), vec3(0.80), uGrau), hinten * (mat > 0.75 ? 0.0 : 1.0));
    // Auf dem Mond gibt es keinen Dunst, der die Ferne staffelt. Das Licht übernimmt das: Mulden versinken im Blau, Kuppen fangen die Sonne
    if (uGrau > 0.9 && mat < 0.75) {
      float weit = smoothstep(-7.0, -34.0, vWelt.z), kuppe = smoothstep(-1.5, 5.5, vWelt.y + strich * 1.2);
      c *= mix(vec3(1.0), mix(vec3(0.34, 0.40, 0.62), vec3(1.12, 1.06, 0.98), kuppe), weit);
    }
  #endif

  #if defined(ART_LAUB)
    // Wachsglanz auf den Blättern, nach dem Regen funkeln sie
    c += uSonnenfarbe * pow(max(dot(N, normalize(uSonne + V)), 0.0), mix(18.0, 46.0, uNass)) * (0.10 + 0.55 * uNass) * licht * ao;
  #endif
  #ifdef ART_FEST
    // Geöltes Holz schimmert im Gegenlicht. Im Regen wird es dunkel und spiegelt den Himmel, zuerst in den Pfützen.
    if (uGrau < 0.5 && N.y > 0.6 && vWelt.z > -4.0 && mat < 0.25) {
      float nass = 0.0;
      vec2 kraus = vec2(0.0);
      if (uNass > 0.01) {
      float senke = texture2D(uPinsel, vWelt.xz * vec2(0.085, 0.16) + 0.37).r + 0.35 * strich;
      nass = uNass * smoothstep(0.66 - 0.23 * uNass, 0.74 - 0.21 * uNass, senke);
      kraus = vec2(texture2D(uPinsel, vWelt.xz * 0.55 + uZeit * vec2(0.05, 0.03)).r, texture2D(uPinsel, vWelt.zx * 0.62 - uZeit * vec2(0.04, 0.06)).r) - 0.5;
      }
      vec3 Nn = normalize(N + vec3(kraus.x, 0.0, kraus.y) * mix(strich * 0.5, 0.16 + 0.30 * abs(uBoe), nass));
      vec3 R = reflect(-V, Nn);
      float so = max(dot(R, uSonneHimmel), 0.0), fr = 0.08 + 0.62 * pow(1.0 - max(dot(Nn, V), 0.0), 4.0);
      vec3 himmel = (uOrt < 0.5 ? mix(vec3(0.30, 0.16, 0.42), vec3(0.95, 0.42, 0.26), pow(so, 5.0)) : mix(vec3(0.06, 0.12, 0.26), vec3(0.30, 0.48, 0.80), pow(so, 5.0)) + vec3(1.5, 0.8, 0.28) * ls) + uSonnenfarbe * (pow(so, 40.0) * 0.6 + pow(so, 200.0) * 2.5);
      if (uOrt < 0.5) himmel *= mix(1.0, 0.35, smoothstep(0.55, 0.0, R.y) * smoothstep(2.0, 0.0, abs(vWelt.x + R.x * 3.0 + 4.2)));
      if (uOrt < 0.5 && uNass > 0.01) {
        // Die Lichterketten ziehen auf den nassen Dielen lange warme Streifen, die Wellen zerreißen sie
        float px = vWelt.x + R.x / max(-R.z, 0.2) * max(vWelt.z + 1.42, 0.0) + kraus.x * 0.9;
        float birne = pow(0.5 + 0.5 * cos(px * 6.2832 / 0.86), 5.0) * smoothstep(6.9, 6.0, abs(px));
        himmel += vec3(5.2, 2.2, 0.55) * birne * exp(-abs(vWelt.z + 0.6) * 0.42) * (0.35 + 1.3 * abs(kraus.y)) * uNass;
      }
      c *= 1.0 - uNass * (0.36 + 0.26 * smoothstep(0.0, 0.5, nass));
      c += himmel * fr * mix(0.10 * (0.5 + strich) + 0.12 * uNass, 0.95, nass) * mix(0.45, 1.0, sch) * ao;
    }
  #endif
  #ifdef ART_FIGUR
    // Feiner Flaum auf Stoff und Haar: ein samtiger Schein, wo die Fläche wegkippt
    if (mat < 0.25) c += (basis * 0.75 + 0.02) * mix(uHimmelslicht * 1.6, uSonnenfarbe * 0.75, zurSonne) * pow(rand, 2.2) * 0.55 * ao;
  #endif
  if (mat > 0.25 && mat < 0.75) {
    vec3 H = normalize(uSonne + V);
    float g = pow(max(dot(N, H), 0.0), 42.0);
    #if defined(FARBPLAETZE) || defined(METALL)
      // Blankes Metall: fast kein eigenes Licht, dafür spiegelt es Lampe, Himmel, Horizont und dunklen Boden, längs gebürstet
      vec3 S = reflect(-V, normalize(N + vec3(0.0, strich * 0.10, 0.0)));
      vec3 e = mix(vec3(0.10, 0.09, 0.12), vec3(0.62, 0.70, 0.86), smoothstep(-0.05, 0.85, S.y)) * mix(0.30, 1.0, smoothstep(-0.30, 0.04, S.y));
      e += vec3(2.3, 1.85, 1.4) * smoothstep(0.62, 0.90, dot(S, normalize(vec3(-0.62, 0.42, 0.66))));
      e += vec3(0.55, 0.85, 1.15) * smoothstep(0.70, 0.93, dot(S, normalize(vec3(0.86, 0.18, 0.42))));
      e += uDunstWarm * 0.7 * smoothstep(0.22, 0.0, abs(S.y - 0.04));
      float fr = pow(rand, 4.0);
      #ifdef METALL
        // Im Kampf heller gebürstet, sonst verschwindet er vor dunklem Hintergrund
        basis = basis * 1.28 + vec3(0.012, 0.015, 0.020);
        e += vec3(0.07, 0.09, 0.12);
      #endif
      c = c * 0.24 + mix(basis * 1.25 + 0.012, vec3(0.75), fr * 0.6) * e * mix(0.16, 1.0, ao) * (1.0 + strich * 0.5) + uSonnenfarbe * g * 0.30 * basis;
      #ifdef METALL
        c += vec3(0.30, 0.50, 0.62) * pow(rand, 3.0) * smoothstep(-0.5, 0.5, N.y + 0.2) * 0.55;
      #endif
    #elif defined(ART_FIGUR)
      c = c * 0.72 + uSonnenfarbe * g * 0.35;
      // Metall und Leder spiegeln Himmel, Horizont und Boden als drei weiche Bänder
      vec3 S = reflect(-V, N);
      vec3 band = mix(uBodenlicht * 1.6, uDunstWarm * 1.35, smoothstep(-0.35, 0.02, S.y));
      band = mix(band, uHimmelslicht * 1.5, smoothstep(0.10, 0.55, S.y));
      c += (basis * 0.8 + 0.12) * band * (0.35 + 0.9 * pow(rand, 1.5)) * ao;
    #else
      c += uSonnenfarbe * g * 0.55;
      c += mix(uDunstWarm, uHimmelslicht, hoch) * pow(rand, 2.5) * 0.35;
    #endif
  }
  if (mat > 0.75) {
    #ifdef ART_STADT
      // Fenster gehen nach und nach an, im Sturm machen mehr Leute Licht
      float z = fract(vFenster + vDaten.x * 7.0 + vDaten.y * 3.0);
      float an = smoothstep(0.0, 0.6, uZeit + 58.0 + uNass * 34.0 - z * 120.0);
      c = mix(vec3(0.03, 0.05, 0.13) + uDunstWarm * 0.10, vFarbe * vec3(4.2, 2.3, 1.1) * (1.0 + 0.6 * z), an);
    #else
      float fl = 0.93 + 0.07 * sin(uZeit * 7.0 + vWelt.x * 9.0) * sin(uZeit * 3.1 + vWelt.x * 5.0);
      #ifdef ART_FIGUR
        #if defined(FARBPLAETZE) || defined(METALL)
          c = vFarbe * 2.0;
        #else
          c = vFarbe * 1.25;
        #endif
      #else
        if (uGrau > 0.25) c = vFarbe * vec3(2.5, 2.2, 1.75) * (0.80 + 0.28 * max(dot(N, V), 0.0)) * (0.96 + 0.04 * fl);
        else c = vFarbe * vec3(2.0, 1.05, 0.55) * fl * (0.8 + strich * 1.3) * mix(0.35, 1.0, ao) * (uOrt > 0.5 ? 1.15 : 0.45 + 0.75 * exp(-pow((vWelt.x + 4.2) * 0.62, 2.0) - pow(vWelt.y - 1.2, 2.0) * 0.5 + (vWelt.y < 0.0 ? 1.4 : 0.0)) + (vWelt.y < -0.6 ? 0.25 + 1.8 * uNass : 0.0));
      #endif
    #endif
  }

  // Dunst: warm zur Sonne hin, violett auf der anderen Seite, unten dichter
  #ifndef ART_FIGUR
    vec3 blick = -V;
    float sonnenseite = pow(max(dot(blick, uSonneHimmel), 0.0), 13.0);
    vec3 dunst = mix(uDunstKalt, uDunstWarm, clamp(sonnenseite * 0.95 + 0.06, 0.0, 1.0));
    float weit = length(cameraPosition - vWelt);
    float tiefe = 1.0 - exp(-max(-vWelt.z - 3.0, 0.0) * 0.0105);
    float unten = smoothstep(-1.5, -15.0, vWelt.y);
    unten *= 1.0 - 0.75 * uOrt;
    float d = clamp(tiefe + unten * mix(0.80, 0.55, step(-6.0, vWelt.z)) * (1.0 - tiefe), 0.0, 0.97);
    c = mix(c, dunst + vec3(0.3, 0.35, 0.8) * uBlitz * 0.5, d);
  #endif
  #ifndef ART_FIGUR
    #ifdef ART_LAUB
      c = ruhig(c, mix(0.62, 1.0, smoothstep(-0.6, -2.2, vWelt.z)));
    #else
      c = ruhig(c, smoothstep(-0.9, -2.6, vWelt.z) * (uGrau > 0.5 ? 0.55 : 1.0));
    #endif
  #endif
  #ifdef ART_FIGUR
    // Scheinwerfer in der Spielerfarbe, schräg von hinten oben: weich auf Haar, Schultern und Rücken
    float schein = smoothstep(0.12, 0.80, rand + strich * 0.14) * smoothstep(-0.35, 0.60, N.y * 0.80 + abs(N.x) * 0.45);
    #ifdef METALL
      // Dunkles Metall würde sonst ganz rot oder blau: nur eine schmale helle Kante
      schein = smoothstep(0.52, 0.95, rand) * smoothstep(-0.35, 0.60, N.y * 0.80 + abs(N.x) * 0.45) * 0.9;
    #endif
    // Es verdrängt dort das übrige Licht, sonst würde Blau auf Gelb nur weiß
    c = mix(c, uSpieler * (0.34 + 0.40 * dot(basis, vec3(0.33))) + basis * 0.06, uKampf * schein * mix(0.55, 0.92, ao));
  #endif
  #ifdef METALL
    // Heißgeschossen: Der Lauf glüht von der Mündung her, je heißer, desto weiter nach hinten
    vec3 lo = vRuhe - uLaufOrt;
    float ld = dot(lo, uLaufRichtung), heiss = uGlut * smoothstep(-0.16 - 0.72 * uGlut, -0.10 * uGlut, ld) * smoothstep(0.27, 0.19, length(lo - uLaufRichtung * ld));
    c = mix(c, c * 0.30 + mix(vec3(0.85, 0.03, 0.01), vec3(3.0, 0.15, 0.03), heiss * heiss) * (0.9 + strich * 0.35), min(1.0, heiss * 1.35) * 0.95);
  #endif
  #ifdef WAFFE
    // Waffen reagieren auf das Gespielte, siehe waffenglut.ts. uWaffe: Wert, Ausklingen, Schein nach dem Super
    if (vWaffe.w > 0.5 && uWaffe.x + uWaffe.z > 0.0) {
      vec3 wo = vWaffe.xyz; float h = uWaffe.x;
      #if WAFFE == 1
        // Laterne: Das Licht wird von Gelb tief glutrot, das Glas rußt, das Eisen glüht mit und die Hitze kriecht die Kette hinauf
        if (mat > 0.75) {
          float russ = smoothstep(0.075, 0.0, wo.y - 0.15 + strich * 0.06) + smoothstep(0.255, 0.33, wo.y + strich * 0.06);
          c = mix(c, mix(vec3(2.7, 0.85, 0.08), vec3(1.9, 0.045, 0.01), h) * (0.92 + 0.08 * sin(uZeit * 17.0)), min(1.0, h * 1.5)) * (1.0 - 0.80 * h * clamp(russ, 0.0, 1.0));
        } else {
          float nah = smoothstep(-0.10 - 0.34 * h, 0.06, wo.y) * h, glueht = nah * smoothstep(0.25, 0.95, h + strich * 0.5) * (wo.y < 0.05 ? 1.0 : 0.78);
          c = mix(c, c * 0.12 + mix(vec3(0.70, 0.04, 0.01), vec3(1.7, 0.10, 0.02), glueht) * (0.9 + strich * 0.4), glueht);
        }
      #elif WAFFE == 2
        // Klinge: zwei geflochtene Bänder wachsen von der Parierstange zur Spitze
        if (wo.y > 0.10) {
          float s = wo.y * 46.0, schmal = 0.021 * smoothstep(1.08, 0.80, wo.y), z1 = sin(s) * schmal, z2 = -z1, d = min(abs(wo.z - z1), abs(wo.z - z2));
          float d3 = abs(length(vec2((fract(wo.y * 7.32) - 0.5) * 0.1366, wo.z)) - 0.013), fein = fwidth(wo.z) + 0.0022;
          float band = max(smoothstep(fein * 1.5, fein * 0.4, d), 0.7 * smoothstep(fein * 1.3, fein * 0.3, d3));
          float voll = smoothstep(0.0, 0.05, 0.10 + h * 1.02 - wo.y), kopf = exp(-pow((wo.y - 0.08 - h * 0.98) * 16.0, 2.0)) * step(h, 0.97);
          float loest = smoothstep(uWaffe.y * 1.3 - 0.15, uWaffe.y * 1.3 + 0.15, h1(floor(vec3(wo.y * 90.0, wo.z * 260.0, 1.0))) + 0.15);
          float summt = 1.0 + 0.22 * step(0.92, h) * sin(uZeit * 38.0 - wo.y * 24.0);
          c += (vec3(3.2, 1.45, 0.16) * band * 1.1 - c * (0.42 - 0.42 * band)) * voll * loest * summt * smoothstep(0.0, 0.12, h) + vec3(3.0, 2.0, 0.8) * kopf * h * 0.8;
          c = mix(c, vec3(0.50, 0.85, 1.15) * (0.75 + strich) + c * 0.35, 0.55 * uWaffe.z);
        } else if (mat > 0.75) c *= 1.0 + h * (1.4 + 0.8 * sin(uZeit * 9.0));
      #elif WAFFE == 3
        // Hammer: blanke Kratzer, Ziegelstaub legt sich darauf, zuletzt glühen die Kanten der Schlagflächen matt orange
        if (mat > 0.25 && wo.y > 0.42) {
          float kratz = smoothstep(0.93, 0.99, sin(wo.z * 210.0 + wo.y * 95.0 + strich * 9.0)) * step(0.45, h1(floor(vec3(wo * 24.0))));
          c += vec3(0.95, 0.85, 0.75) * kratz * min(1.0, h * 1.6) * 1.1;
          float staub = smoothstep(0.36, 0.72, h) * (1.0 - 0.9 * uWaffe.y) * smoothstep(-0.30, 0.05, strich + N.y * 0.12);
          c = mix(c, vec3(0.62, 0.13, 0.06) * (0.45 + 0.75 * licht + strich * 0.6), staub * 0.92);
          float kante = smoothstep(0.030, 0.085, abs(wo.x + 0.025)), heiss = smoothstep(0.62, 1.0, h) * kante;
          c = mix(c, c * 0.3 + vec3(2.0, 0.30, 0.03) * (0.85 + strich * 0.6), heiss * 0.85);
        }
      #elif WAFFE == 4
        // Backen und Ohren: nur auf Haut, Haare und Stoff sind dunkler oder bunter
        if (mat < 0.25 && vFarbe.r > 0.55 && vFarbe.g > 0.22 && vFarbe.b > 0.10) {
          vec3 seite = vec3(abs(wo.x), wo.yz), b = (seite - vec3(0.098, 0.088, 0.125)) / vec3(0.052, 0.040, 0.075), o = (seite - vec3(0.175, 0.115, -0.015)) / vec3(0.045, 0.065, 0.06);
          float rot = clamp(exp(-dot(b, b)) * 1.15 + exp(-dot(o, o)) * 1.2, 0.0, 1.0) + 0.16 * smoothstep(0.24, 0.05, wo.y);
          c = mix(c, c * vec3(1.18, 0.30, 0.28), min(0.95, rot * h * 1.15));
        }
      #elif WAFFE == 5
        // Laserklinge: flackert mit jedem Hieb heller bis fast weiß, beim Abkühlen knistert sie stückweise zurück
        float flacker = 0.86 + 0.14 * sin(uZeit * 63.0 + wo.y * 9.0) * sin(uZeit * 41.0);
        float knistert = uWaffe.y > 0.0 ? mix(1.0, step(0.38, h1(floor(vec3(wo.y * 13.0, uZeit * 16.0, 2.0)))), min(1.0, uWaffe.y * 2.0)) : 1.0;
        if (mat > 0.75) c = mix(c, vec3(3.3, 3.9, 4.0) * flacker, 0.94 * h * h * knistert) * (1.0 + 0.5 * h * flacker);
        else c += c * vec3(0.7, 1.5, 1.5) * h * h * flacker * knistert * smoothstep(0.10, -0.02, wo.z);
      #endif
    }
  #endif
  c = mix(c, vec3(4.0), uTreffer);
  #ifdef ART_FIGUR
    // Im Sturm kippt das Bild ins Blaue. Die Kämpfer behalten ihre Farben und heben sich ab.
    c *= mix(vec3(1.0), vec3(2.0, 1.42, 1.02), abs(uBoe));
  #endif
  gl_FragColor = vec4(c, 1.0);
}`;

export function gemaelde(art: Art, schattenGuete: number, extra: Record<string, IUniform> = {}): ShaderMaterial {
  const beidseitig = art === 'laub' || art === 'stoff' || art === 'vogel';
  const m = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms: { ...gemeinsam, uTreffer: { value: 0 }, ...extra },
    defines: {
      [`ART_${art.toUpperCase()}`]: 1,
      SCHATTEN: schattenGuete,
      ...(beidseitig ? { BEIDSEITIG: 1 } : {}),
    },
    vertexColors: true,
    side: beidseitig ? DoubleSide : FrontSide,
  });
  return m;
}
