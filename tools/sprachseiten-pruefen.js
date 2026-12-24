/* Prüft die Sprach-Startseiten /<code>/index.html (tools/sprachseiten.js):
 *   - HTML (html-validate, wenn --hv <ordner mit node_modules/html-validate> angegeben)
 *   - hreflang-Gruppe (15 Zeilen) auf jeder Startseite und in index.html; alle Ziele vorhanden
 *   - interne Links und Anker vorhanden; 10 Fragen (seit 24.12.2026, Abfuhrkalender und Sprachen); Anschrift/Kontakt wie Impressum; Links auf alle Rechtsseiten
 *   - verbotene Wörter (alle Sprachen sinngemäß) und Auslands-Sperren (Wetter-Guide, Warnungen, Rechnungen, Pakete, Preise)
 *   - deutsche index.html: gegenüber Git-Stand (HEAD bzw. --basis <rev>) nur hreflang-Zeilen dazu
 *   - sitemap.xml: jede Startseite genau einmal, mit 15 Alternativen
 *   node tools/sprachseiten-pruefen.js [--hv <ordner>] [--basis <rev>] [--gegenprobe]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const CODES = ['de', 'en', 'fr', 'it', 'nl', 'pl', 'cs', 'hu', 'ro', 'bg', 'fi', 'sv', 'nb', 'da'];
const NEU = CODES.slice(1);
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const gegenprobe = process.argv.includes('--gegenprobe');
const BASIS = arg('--basis') || 'HEAD';

let lies = (f) => fs.readFileSync(f, 'utf8');
if (gegenprobe) {
  // eingeschmuggelte Fehler – jeder muss gemeldet werden
  const alt = lies;
  lies = (f) => {
    let h = alt(f);
    const ist = (x) => f === path.join(ROOT, x, 'index.html');
    if (ist('fr')) h = h.replace('</summary>', '</summary><p>Le guide météo vous prévient.</p>');
    if (ist('it')) h = h.replace('href="/it/terms.html"', 'href="/it/termini.html"');
    if (ist('pl')) h = h.replace('</p>', ' Cena 19,99 €.</p>');
    if (ist('sv')) h = h.replace(/<link rel="alternate" hreflang="da"[^\n]*\n/, '');
    if (ist('hu')) h = h.replace('</p>', ' Hamisíthatatlan.</p>');
    if (ist('cs')) h = h.replace('</h2>', '</h3>');
    if (ist('da')) h = h.replace('<p class="plan">', '<p class="plan">Fakturaer direkte fra appen. ');
    if (f === path.join(ROOT, 'index.html')) h = h.replace('</title>', ' </title>');
    return h;
  };
}
let fehler = 0;
const melde = (t) => { fehler++; console.log('  ✗ ' + t); };

// ------------------------------------------------------------------ verbotene Wörter und Auslands-Sperren (Kleinschreibung)
// Eintrag = Wortanfang; mit „$“ am Ende = ganzes Wort.
const VERBOTEN = [
  'rechtssicher', 'gerichtsfest', 'lückenlos', 'prüffest', 'prüfsicher', 'haftungsnachweis', 'abgesichert', 'garantiert', 'fälschungssicher', 'gesetzlich gefordert',
  'legally secure', 'court-proof', 'court proof', 'tamper-proof', 'tamperproof', 'guarantee', 'gapless', 'watertight', 'legally required', 'legally compliant',
  'garanti', 'infalsifiable', 'sans faille', 'juridiquement sûr', 'exigé par la loi',
  'garantit', 'a prova di', 'infalsificabil', 'senza lacune', 'richiesto dalla legge',
  'gegarandeerd', 'fraudebestendig', 'waterdicht', 'wettelijk verplicht', 'rechtsgeldig',
  'gwarant', 'nie do podrobienia', 'wymagane prawem', 'prawnie wymagan',
  'zaruč', 'nezfalšovateln', 'vyžadováno zákonem', 'právně bezpečn',
  'garantál', 'hamisíthatatlan', 'törvény előír', 'jogbiztos',
  'garantat', 'impus de lege', 'cerut de lege',
  'гарантира', 'гарантиран', 'неподправим', 'изисква се по закон',
  'taattu', 'takuu', 'väärentämätön', 'lain vaatima',
  'garanter', 'förfalskningssäker', 'lagkrav', 'forfalskningssikker', 'lovpålagt', 'lovpligtig', 'rettssikker', 'retssikker', 'rättssäker',
];
const AUSLAND = [
  // Wetter-Guide / Glätte / Warnungen / Wecken
  'wetter', 'weather', 'météo', 'meteo', 'weerbericht', 'pogod', 'počasí', 'időjárás', 'vremea', 'метео', 'sää$', 'sääopas', 'säätie', 'sääpalvel',
  'väder', 'vær$', 'værguide', 'værdata', 'værvarsel', 'vejr',
  'glätte', 'icy', 'verglas', 'ghiaccio', 'gladheid', 'gołoledź', 'náledí', 'síkosság', 'polei', 'заледяване', 'liukkau', 'halka', 'glatt', 'glat$', 'glatføre',
  'warning', 'alerte', 'avviso', 'waarschuwing', 'ostrzeż', 'varování', 'figyelmeztet', 'avertiz', 'предупрежд', 'varoitu', 'varning', 'varsel', 'varsl',
  'early', 'précoce', 'tempestiv', 'tijdig', 'na czas', 'včas', 'időben', 'la timp', 'навреме', 'ajoissa', 'i tid$',
  // Rechnungen, Pakete
  'rechnung', 'invoice', 'factur', 'fattur', 'faktur', 'számla', 'фактур', 'lasku',
  'paket', 'bundle', 'pacchetto', 'pakket', 'pakiet', 'balíč', 'csomag', 'pachet', 'пакет', 'pakke', 'year-round', 'toute l’année',
];
const PREIS = /\d+[.,]\d{2}[\s\u00a0]?(€|eur|kr|zł|kč|ft|lei|лв)|€[\s\u00a0]?\d|\d[\s\u00a0]?(€|eur)(?![\p{L}])/iu;
const regexText = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, (z) => '\\' + z);
function treffer(text, w) {
  const ende = w.endsWith('$');
  const kern = ende ? w.slice(0, -1) : w;
  return new RegExp(`(^|[^\\p{L}])${regexText(kern)}${ende ? '($|[^\\p{L}])' : ''}`, 'u').test(text) ? kern : null;
}
function woerter(c, text) {
  const t = text.toLocaleLowerCase(c);
  for (const w of VERBOTEN) { const k = treffer(t, w); if (k) melde(`${c}/index.html: verbotenes Wort „${k}“`); }
  for (const w of AUSLAND) { const k = treffer(t, w); if (k) melde(`${c}/index.html: im Ausland nicht erlaubt „${k}“`); }
  if (PREIS.test(t)) melde(`${c}/index.html: Preis genannt`);
}
const sichtbar = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<head>[\s\S]*?<\/head>/, (m) => (m.match(/<title>[^<]*<\/title>|content="[^"]*"/g) || []).join(' '))
  .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');

// ------------------------------------------------------------------ Seiten
const idsCache = new Map();
const ids = (f) => { if (!idsCache.has(f)) idsCache.set(f, new Set([...lies(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return idsCache.get(f); };
const ziel = (p) => path.join(ROOT, p.endsWith('/') ? p + 'index.html' : p);
const HREF = 'https://objektdex.dexware.app';

async function main() {
  let hv = null;
  if (arg('--hv')) {
    const { HtmlValidate } = require(require.resolve('html-validate', { paths: [arg('--hv')] }));
    hv = new HtmlValidate({ extends: ['html-validate:recommended'], rules: { 'no-inline-style': 'off', 'long-title': 'off', 'no-trailing-whitespace': 'off', 'void-style': 'off', 'no-raw-characters': 'off', 'no-redundant-role': 'off' } });
  } else console.log('  ℹ ohne --hv: HTML-Prüfung übersprungen');

  for (const c of NEU) {
    const f = path.join(ROOT, c, 'index.html');
    if (!fs.existsSync(f)) { melde(`${c}/index.html fehlt`); continue; }
    const h = lies(f);
    if (hv) {
      const r = await hv.validateString(h, f);
      for (const x of r.results) for (const y of x.messages) melde(`${c}/index.html ${y.ruleId} ${y.line}:${y.column} ${y.message}`);
    }
    if (!h.includes(`<html lang="${c}"`)) melde(`${c}: lang`);
    if (!h.includes(`<link rel="canonical" href="${HREF}/${c}/" />`)) melde(`${c}: canonical`);
    const hl = [...h.matchAll(/<link rel="alternate" hreflang="([a-z-]+)" href="([^"]+)" \/>/g)];
    if (hl.length !== 15) melde(`${c}: ${hl.length} statt 15 hreflang-Zeilen`);
    for (const code of [...CODES, 'x-default']) if (!hl.some((m) => m[1] === code)) melde(`${c}: hreflang ${code} fehlt`);
    for (const m of hl) if (!fs.existsSync(ziel(m[2].slice(HREF.length)))) melde(`${c}: hreflang-Ziel fehlt ${m[2]}`);
    for (const m of h.matchAll(/href="([^"]*)"/g)) {
      const href = m[1].replace(/&amp;/g, '&');
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      const [p, anker] = href.split('#');
      if (!fs.existsSync(ziel(p))) { melde(`${c}: Linkziel fehlt ${href}`); continue; }
      if (anker && !ids(ziel(p)).has(anker)) melde(`${c}: Anker fehlt ${href}`);
    }
    if ((h.match(/<details>/g) || []).length !== 10) melde(`${c}: nicht 10 Fragen`);
    for (const x of ['Alexander Pfalz', 'Hofsatz 29', '7082 Donnerskirchen', 'info@dexware.app', 'tel:+436603741411', '+43&nbsp;660&nbsp;3741411', 'support@dexware.app']) if (!h.includes(x)) melde(`${c}: ${x} fehlt`);
    for (const x of ['imprint', 'terms', 'privacy', 'dpa', 'delete-account']) if (!h.includes(`href="/${c}/${x}.html"`)) melde(`${c}: Rechtslink ${x} fehlt`);
    woerter(c, sichtbar(h));
  }

  // deutsche Startseite: nur hreflang-Zeilen und der Abfuhrkalender (tools/abfuhrkalender.js) dazu
  const ohneAbfuhr = (t) => t.replace('<a href="ratgeber-abfuhrkalender-hausmeister.html">Abfuhrkalender 2027</a>', '').replace(/[ \t]*<!-- abfuhr:start -->[\s\S]*?<!-- abfuhr:ende -->\n?/g, '').replace(/(<script type="application\/ld\+json">)(.*?"FAQPage".*?)(<\/script>)/, (_, a, j, z) => { const d = JSON.parse(j); d.mainEntity = d.mainEntity.filter((q) => !q.name.includes('Abfuhrkalender')); return a + JSON.stringify(d) + z; });
  const ohneHl = (t) => ohneAbfuhr(t.replace(/\r\n/g, '\n').replace(/https:\/\/dexware\.app\/objektdex\/(?=ratgeber-)/g, '')).replace(/  <link rel="alternate" hreflang="[a-z-]+" href="[^"]+" \/>\n/g, '');
  const de = lies(path.join(ROOT, 'index.html'));
  const git = execFileSync('git', ['-C', ROOT, 'show', `${BASIS}:index.html`], { encoding: 'utf8' });
  if (ohneHl(de) !== ohneHl(git)) melde('index.html: deutsche Startseite mehr als hreflang geändert');
  if ((de.match(/<link rel="alternate" hreflang=/g) || []).length !== 15) melde('index.html: nicht 15 hreflang-Zeilen');

  // Sitemap: jede Sprach-Startseite genau einmal, mit 15 Alternativen
  const sm = lies(path.join(ROOT, 'sitemap.xml'));
  for (const c of CODES) {
    const loc = `${HREF}${c === 'de' ? '/' : `/${c}/`}`;
    const z = sm.split('\n').filter((l) => l.includes(`<loc>${loc}</loc>`));
    if (z.length !== 1) melde(`sitemap.xml: ${loc} ${z.length}×`);
    else if ((z[0].match(/<xhtml:link /g) || []).length !== 15) melde(`sitemap.xml: ${loc} ohne 15 Alternativen`);
  }
  console.log(fehler ? `${fehler} Fehler` : `✓ Sprach-Startseiten (${NEU.length}): HTML, hreflang, Links, Fragen, Kontakt, Wörter, deutsche Seite, Sitemap ohne Fehler`);
  process.exitCode = fehler ? 1 : 0;
}
main();
