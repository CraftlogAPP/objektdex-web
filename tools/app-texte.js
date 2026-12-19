/* Texte aus der ObjektDex-App wortgleich übernehmen (Quelle: mobile/src/i18n/<code>/<bereich>.ts der App; auf iPhone/iPad gilt
 * vorrangig mobile/src/i18n/ios/<code>.ts). Die Hilfeseiten zeigen damit genau die Beschriftungen, die auch in der App stehen.
 * Vorbild: WinterDex tools/app-texte.js.
 *
 * Gelesen wird nur `'schlüssel': 'text'` bzw. `"text"` (eine Zeichenkette, auch in der nächsten Zeile). Fehlt ein Schlüssel,
 * steht er doppelt oder ist er anders geschrieben (Vorlage `…`, Verkettung, Platzhalter {{…}}), bricht das Lesen ab, statt etwas
 * zu raten.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ZEICHENKETTE = /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/.source;
const ESCAPE = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' };

/** '…' / "…" wie im Quelltext → Text (Escape-Folgen wie in JavaScript) */
function zeichenkette(roh) {
  return roh.slice(1, -1).replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (m, e) => {
    if (e[0] === 'u' && e.length > 1) return String.fromCodePoint(parseInt(e[1] === '{' ? e.slice(2, -1) : e.slice(1), 16));
    if (e[0] === 'x' && e.length === 3) return String.fromCharCode(parseInt(e.slice(1), 16));
    return ESCAPE[e] ?? e;
  });
}

/** Schlüssel k in einer Datei: { anzahl, text } */
function suchen(ts, k) {
  const roh = [...ts.matchAll(new RegExp(`'${k.replace(/\./g, '\\.')}'\\s*:`, 'g'))];
  const treffer = [...ts.matchAll(new RegExp(`'${k.replace(/\./g, '\\.')}'\\s*:\\s*(${ZEICHENKETTE})\\s*[,}]`, 'g'))];
  return { roh: roh.length, treffer: treffer.length, text: treffer.length === 1 ? zeichenkette(treffer[0][1]) : null };
}

/** i18nOrdner = mobile/src/i18n der App; Ergebnis: { <code>: { <schlüssel>: text } }. Die Datei ergibt sich aus dem Schlüssel
 *  ('einstellungen.…' → einstellungen.ts); steht der Schlüssel in ios/<code>.ts, gilt dieser Text (Fassung für iPhone/iPad). */
function appTexteLesen(i18nOrdner, codes, schluessel) {
  const aus = {};
  for (const c of codes) {
    aus[c] = {};
    const iosDatei = path.join(i18nOrdner, 'ios', `${c}.ts`);
    const ios = fs.existsSync(iosDatei) ? fs.readFileSync(iosDatei, 'utf8') : '';
    for (const k of schluessel) {
      const name = `${k.split('.')[0]}.ts`;
      const datei = path.join(i18nOrdner, c, name);
      if (!fs.existsSync(datei)) throw new Error(`App-Texte: ${c}/${name} fehlt in ${i18nOrdner}`);
      let s = suchen(fs.readFileSync(datei, 'utf8'), k);
      let wo = `${c}/${name}`;
      const i = suchen(ios, k);
      if (i.roh) { s = i; wo = `ios/${c}.ts`; }
      if (s.roh !== 1 || s.treffer !== 1) {
        throw new Error(`App-Texte ${wo}: „${k}“ ${s.roh}× gefunden, davon ${s.treffer}× als einfache Zeichenkette (erwartet je 1)`);
      }
      if (!s.text.trim() || /\{\{|\}\}/.test(s.text)) throw new Error(`App-Texte ${wo}: „${k}“ ist leer oder hat Platzhalter: „${s.text}“`);
      aus[c][k] = s.text;
    }
  }
  return aus;
}

module.exports = { appTexteLesen };
