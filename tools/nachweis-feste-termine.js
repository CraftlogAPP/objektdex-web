/* Auftraggeber-Seite (nachweis/index.html): Wort „Feste Termine“ je Sprache setzen. Quelle = Sprachdateien der ObjektDex-App,
 * damit App, PDF und Seite gleich heißen.   node tools/nachweis-feste-termine.js <mobile/src/i18n> <schlüssel> */
'use strict';
const fs = require('fs');
const path = require('path');
const SEITE = path.join(__dirname, '..', 'nachweis', 'index.html');
const { appTexteLesen } = require('./app-texte');
const [, , ordner, schluessel] = process.argv;
let h = fs.readFileSync(SEITE, 'utf8'), n = 0;
h = h.replace(/^    (\w\w): (\{.*?)("cad_on_demand":"[^"]*",)(?:"cad_dates":"[^"]*",)?/gm, (_, c, vor, bedarf) => {
  const wort = appTexteLesen(ordner, [c], [schluessel])[c][schluessel];
  n++;
  return `    ${c}: ${vor}${bedarf}"cad_dates":${JSON.stringify(wort)},`;
});
if (n !== 14) throw new Error(`${n} statt 14 Sprachen`);
fs.writeFileSync(SEITE, h);
console.log('14 Sprachen gesetzt');
