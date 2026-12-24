/* Abfuhrkalender (App 1.1.9): Anleitung je Sprache (abfuhrkalender.html, /<code>/collection-calendar.html), kurzer Abschnitt und
 * Frage auf den Startseiten, Absatz in der Hilfe (hilfe.html, /<code>/support.html), sitemap.xml und llms.txt.
 * Die Hilfeseiten werden seit 22.12.2026 von Hand gepflegt, tools/hilfeseiten.js passt nicht mehr zu ihnen.
 *
 *   node tools/abfuhrkalender.js --app-texte <mobile/src/i18n>   vorher die Beschriftungen aus der App übernehmen
 *   node tools/abfuhrkalender.js [--pruefen]                     schreiben bzw. nur prüfen
 *
 * Mehrfach ausführbar: Eigene Stücke stehen zwischen <!-- abfuhr:start --> und <!-- abfuhr:ende --> und werden ersetzt.
 * Aussehen: Deutsch wie die Ratgeber (Vorlage ratgeber-leistungsnachweis-hausbetreuung.html), sonst wie die Startseite der Sprache. */
'use strict';
const fs = require('fs');
const path = require('path');
const { appTexteLesen } = require('./app-texte');
const T = require('./abfuhrkalender-texte');
const ZEICHEN = require('./hilfeseiten-texte');

const ROOT = path.join(__dirname, '..');
const BASIS = 'https://objektdex.dexware.app';
const HEUTE = '2026-12-24';
const APP = path.join(__dirname, 'abfuhrkalender-app-texte.json');
const CODES = ['de', 'en', 'fr', 'it', 'nl', 'pl', 'cs', 'hu', 'ro', 'bg', 'fi', 'sv', 'nb', 'da'];
const NAME = { de: 'Deutsch', en: 'English', fr: 'Français', it: 'Italiano', nl: 'Nederlands', pl: 'Polski', cs: 'Čeština', hu: 'Magyar', ro: 'Română', bg: 'Български', fi: 'Suomi', sv: 'Svenska', nb: 'Norsk bokmål', da: 'Dansk' };
/** Platzhalter → Schlüssel im Wörterbuch der App */
const SCHLUESSEL = {
  mehr: 'app.tab.mehr', heute: 'app.tab.heute', titel: 'abfuhr.titel', datei: 'abfuhr.start.datei', tippen: 'abfuhr.start.tippen', link: 'abfuhr.link.titel', holen: 'abfuhr.link.holen',
  tag: 'abfuhr.raus.tag', vortag: 'abfuhr.raus.vortag', arbeitstag: 'abfuhr.raus.arbeitstag', uebernehmen: 'abfuhr.uebernehmen', erinnerung: 'abfuhr.erinnerung.ein',
};
const datei = (c) => (c === 'de' ? 'abfuhrkalender.html' : `${c}/collection-calendar.html`);
const start = (c) => (c === 'de' ? 'index.html' : `${c}/index.html`);
const hilfe = (c) => (c === 'de' ? 'hilfe.html' : `${c}/support.html`);
const A = '<!-- abfuhr:start -->';
const E = '<!-- abfuhr:ende -->';

const roh = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const lies = (f) => roh(f).replace(/\r\n/g, '\n');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const ohne = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
function eins(s, re, neu, wo) {
  const n = (s.match(new RegExp(re.source, re.flags.replace('g', '') + 'g')) || []).length;
  if (n !== 1) throw new Error(`${wo}: ${re} ${n}-mal gefunden`);
  return s.replace(re, typeof neu === 'function' ? neu : () => neu);
}
const einmal = (s, alt, neu, wo) => { if (s.split(alt).length !== 2) throw new Error(`${wo}: ${s.split(alt).length - 1}-mal „${alt.slice(0, 60)}“`); return s.replace(alt, () => neu); };

/** Text → HTML: {name} = Beschriftung der App in Anführungszeichen, {=name} ohne, **…** = fett, Französisch mit geschütztem Leerzeichen */
function satz(c, app, s) {
  const [auf, zu] = ZEICHEN[c].zeichen;
  let t = esc(s).replace(/\{(=?)(\w+)\}/g, (_, ohneZeichen, n) => { if (!app[c][n]) throw new Error(`${c}: Beschriftung ${n} fehlt`); return ohneZeichen ? esc(app[c][n]) : `${auf}${esc(app[c][n])}${zu}`; });
  if (c === 'fr') t = t.replace(/ ([:?!;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  return t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}

const HREFLANG = [...CODES.map((c) => [c, datei(c)]), ['x-default', datei('en')]];
function kopfDaten(s, c, t, wo) {
  const url = `${BASIS}/${datei(c)}`, titel = `${esc(t.title)} | ObjektDex`, d = esc(t.desc).replace(/"/g, '&quot;');
  s = eins(s, /<title>[^<]*<\/title>/, `<title>${titel}</title>`, wo);
  s = eins(s, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`, wo);
  s = s.replace(/ *<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\n/g, '');
  s = eins(s, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />\n${HREFLANG.map(([x, f]) => `  <link rel="alternate" hreflang="${x}" href="${BASIS}/${f}" />`).join('\n')}`, wo);
  for (const [n, w] of [['og:title', esc(t.h1)], ['og:description', d], ['og:url', url]]) s = eins(s, new RegExp(`<meta property="${n}" content="[^"]*" \\/>`), `<meta property="${n}" content="${w}" />`, wo);
  for (const [n, w] of [['twitter:title', esc(t.h1)], ['twitter:description', d]]) s = s.replace(new RegExp(`<meta name="${n}" content="[^"]*" \\/>`), () => `<meta name="${n}" content="${w}" />`);
  return s;
}
const strukturdaten = (c, t) => json({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'Article', headline: t.h1, description: t.desc, inLanguage: c === 'nb' ? 'nb' : c, datePublished: HEUTE, dateModified: HEUTE,
    author: { '@type': 'Organization', name: 'Dexware', url: 'https://dexware.app/' }, publisher: { '@type': 'Organization', name: 'Dexware', url: 'https://dexware.app/' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASIS}/${datei(c)}` } },
  { '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'ObjektDex', item: c === 'de' ? `${BASIS}/` : `${BASIS}/${c}/` },
    { '@type': 'ListItem', position: 2, name: t.krumen, item: `${BASIS}/${datei(c)}` }] }] });

/** Inhalt der Anleitung, in beiden Vorlagen gleich */
function anleitung(c, app, t) {
  const x = (s) => satz(c, app, s);
  const ol = (l) => `<ol>\n${l.map((s) => `        <li>${x(s)}</li>`).join('\n')}\n      </ol>`;
  const h = (s) => `<h2>${x(s)}</h2>`;
  return `${h(t.dateiH)}
      ${ol(t.datei)}

      ${h(t.linkH)}
      ${ol(t.link)}
      <p>${x(t.linkInfo)}</p>

      ${h(t.handH)}
      ${ol(t.hand)}
      <p class="ak-tipp">${x(t.pdf)}</p>

      ${h(t.wannH)}
      <ul>
${t.wann.map((s) => `        <li>${x(s)}</li>`).join('\n')}
      </ul>

      ${h(t.erinnernH)}
      <p>${x(t.erinnern)}</p>

      ${h(t.aendernH)}
      <p>${x(t.aendern)}</p>

      ${h(t.nachweisH)}
      <p>${x(t.nachweis)}</p>

      ${h(t.endeH)}
      <p>${x(t.ende)}</p>

      ${h(t.werH)}
      <p>${x(t.wer)}</p>`;
}
const sprachen = (c, trenner) => CODES.map((y) => (y === c ? `<span lang="${y}" aria-current="page">${NAME[y]}</span>` : `<a href="/${datei(y)}" hreflang="${y}" lang="${y}">${NAME[y]}</a>`)).join(trenner);

function seiteDe(app) {
  const t = T.de, wo = 'ratgeber-leistungsnachweis-hausbetreuung.html';
  let s = kopfDaten(lies(wo), 'de', t, wo);
  let erste = true;
  s = s.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, () => { const e = erste; erste = false; return e ? `\n  <script type="application/ld+json">${strukturdaten('de', t)}</script>` : ''; });
  s = eins(s, /<\/head>/, `  <style>.rg ol li { margin-bottom: 10px; } .ak-tipp { margin: 4px 0 18px; padding: 14px 18px; border: 1px solid var(--border); border-radius: 14px; } .ak-sprachen { margin-top: 36px; font-size: 14px; } .ak-sprachen :is(a, span) { display: inline-block; padding: 6px 14px 6px 0; }</style>\n</head>`, wo);
  s = eins(s, /utm_campaign%3Dleistungsnachweis-hausbetreuung/, 'utm_campaign%3Dabfuhrkalender', wo);
  const main = `<main>
    <div class="wrap rg">
      <p class="rg-crumb"><a href="index.html">Start</a> › Anleitung › ${t.krumen}</p>
      <p class="rg-kicker">Anleitung</p>
      <h1>${satz('de', app, t.h1)}</h1>
      <p class="rg-lead">${satz('de', app, t.lead)}</p>

      ${anleitung('de', app, t)}

      <div class="rg-cta">
        <h3>ObjektDex ausprobieren</h3>
        <p>Kostenlos für 2 Objekte, ohne Zeitlimit.</p>
        <a class="btn" href="index.html">ObjektDex ansehen</a>
      </div>
      <nav class="ak-sprachen" aria-label="Sprachen">${sprachen('de', '')}</nav>
    </div>
  `;
  return s.slice(0, s.indexOf('<main>')) + main + s.slice(s.indexOf('</main>'));
}

function seite(c, app) {
  const t = T[c], wo = start(c);
  let s = kopfDaten(ohneStuecke(lies(wo)), c, t, wo);
  s = eins(s, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${strukturdaten(c, t)}</script>`, wo);
  s = eins(s, /<meta property="og:type" content="website" \/>/, '<meta property="og:type" content="article" />', wo);
  // Aussehen der Bilder-Abschnitte braucht die Anleitung nicht
  s = eins(s, / *<!-- dxs:stil --><style>[\s\S]*?<\/style><!-- \/dxs:stil -->\n/, `  <style>
    .ak{max-width:760px;padding-top:44px;padding-bottom:72px}
    .ak .krumen{font-size:14px;color:var(--muted);margin-bottom:18px}
    .ak h2{margin:44px 0 12px;font-size:clamp(22px,2.6vw,28px)}
    .ak :is(p,li){font-size:16.5px;line-height:1.7;color:color-mix(in oklab,var(--ink) 86%,transparent)}
    .ak .sub{font-size:18px;color:var(--muted)}
    .ak :is(ol,ul){padding-left:22px}
    .ak li{margin-bottom:10px}
    .ak-tipp{margin-top:18px;padding:14px 18px;background:var(--surface);border:1px solid var(--border);border-radius:14px}
  </style>\n`, wo);
  s = s.replace(/(utm_campaign%3D[a-z]{2})-leiste/g, '$1-abfuhrkalender');
  const play = s.match(/<a class="btn sm" (href="[^"]*" target="_blank" rel="noopener">[\s\S]*?<\/a>)/)[1];
  const main = `<main>
    <div class="wrap ak">
      <p class="krumen"><a href="/${c}/">ObjektDex</a> › ${satz(c, app, t.krumen)}</p>
      <h1>${satz(c, app, t.h1)}</h1>
      <p class="sub">${satz(c, app, t.lead)}</p>

      ${anleitung(c, app, t)}

      <div class="cta"><a class="btn" ${play}</div>
    </div>
  `;
  s = s.slice(0, s.indexOf('<main>')) + main + s.slice(s.indexOf('</main>'));
  return eins(s, /(<nav class="langs"[^>]*>)[\s\S]*?(<\/nav>)/, (_, a, z) => a + sprachen(c, '') + z, wo);
}

const ICON = (p) => `<span class="ic"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg></span>`;
const ICONS = ['<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m9 15 2 2 4-4" />',
  '<path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" />',
  '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />'];
/** eigene Stücke entfernen (Abschnitt, Frage, Frage in den strukturierten Daten) */
const ohneStuecke = (s) => s.replace(new RegExp(`[ \\t]*${A}[\\s\\S]*?${E}\\n?`, 'g'), '');

function startseite(c, app) {
  const t = T[c], wo = start(c), x = (s) => satz(c, app, s), link = c === 'de' ? 'abfuhrkalender.html' : `/${datei(c)}`;
  const alt = roh(wo), nl = alt.includes('\r\n') ? '\r\n' : '\n';
  let s = ohneStuecke(alt.replace(/\r\n/g, '\n'));
  const antwort = `${x(t.antwort)} <a href="${link}">${x(t.knopf)}</a>`;
  if (c === 'de') {
    const li = t.punkte.map((p, i) => { const m = /^\*\*(.+?):\*\* (.+)$/.exec(p); return `            <li>${ICON(ICONS[i])}<span><b>${x(m[1])}</b>${x(m[2][0].toUpperCase() + m[2].slice(1))}</span></li>`; }).join('\n');
    s = einmal(s, '    <section id="preise">', `    ${A}<section class="soft" id="abfuhrkalender">
      <div class="wrap duty">
        <div class="rv">
          <p class="eyebrow">Abfuhrkalender</p>
          <h2>${x(t.kurzH)}</h2>
          <p class="lead">${x(t.kurz)} ${x(t.pdfKurz)}</p>
          <div class="cta"><a class="btn ghost" href="${link}">${x(t.knopf)}</a></div>
        </div>
          <ul class="rules rv">
${li}
          </ul>
      </div>
    </section>
${E}
    <section id="preise">`, wo);
    const pfeil = s.match(/<details><summary>Wird mein Team geortet\?(<svg[\s\S]*?<\/svg>)<\/summary>/)[1];
    s = einmal(s, '          <details><summary>Wird mein Team geortet?', `          ${A}<details><summary>${x(t.frage)}${pfeil}</summary><div class="a">${antwort}</div></details>${E}\n          <details><summary>Wird mein Team geortet?`, wo);
  } else {
    s = einmal(s, '    <section id="sprache">', `    ${A}<section id="abfuhrkalender">
      <div class="wrap">
        <h2>${x(t.kurzH)}</h2>
        <p class="lead">${x(t.kurz)}</p>
        <ul class="liste">${t.punkte.map((p) => `<li>${x(p)}</li>`).join('')}</ul>
        <p class="note">${x(t.pdfKurz)}</p>
        <div class="cta"><a class="btn ghost" href="${link}">${x(t.knopf)}</a></div>
      </div>
    </section>
${E}
    <section id="sprache">`, wo);
    s = eins(s, /(<div class="faq"><details>[\s\S]*?<\/details>)/, (m) => `${m}${A}<details><summary>${x(t.frage)}</summary><p>${antwort}</p></details>${E}`, wo);
  }
  // dieselbe Frage in den strukturierten Daten, an derselben Stelle
  let da = 0;
  s = s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, j, z) => {
    if (!j.includes('"FAQPage"')) return m;
    const d = JSON.parse(j), f = d['@graph'] ? d['@graph'].find((n) => n['@type'] === 'FAQPage') : d;
    const frage = ohne(x(t.frage)), neu = { '@type': 'Question', name: frage, acceptedAnswer: { '@type': 'Answer', text: ohne(x(t.antwort)) } };
    const l = f.mainEntity.filter((q) => q.name !== frage), vor = c === 'de' ? l.findIndex((q) => q.name === 'Wird mein Team geortet?') : 1;
    if (vor < 0) throw new Error(`${wo}: Platz in den strukturierten Daten nicht gefunden`);
    l.splice(vor, 0, neu); f.mainEntity = l; da++;
    return a + json(d) + z;
  });
  if (da !== 1) throw new Error(`${wo}: ${da} FAQPage`);
  return s.replace(/\n/g, nl);
}

/** Absatz in der Hilfe. Kein Link auf die Anleitung: Die Hilfe ist auch die Support-Adresse im App Store, die Anleitung verweist auf Google Play. */
function hilfeseite(c, app) {
  const t = T[c], wo = hilfe(c), alt = roh(wo), nl = alt.includes('\r\n') ? '\r\n' : '\n';
  const block = `    ${A}<h2 id="abfuhrkalender">${satz(c, app, t.krumen)}</h2>\n    <ul>\n${t.hilfe.map((x) => `      <li>${satz(c, app, x)}</li>`).join('\n')}\n    </ul>\n${E}\n`;
  return einmal(ohneStuecke(alt.replace(/\r\n/g, '\n')), '    <h2 id="abo">', `${block}    <h2 id="abo">`, wo).replace(/\n/g, nl);
}

function sitemap() {
  let s = lies('sitemap.xml').split('\n').filter((z) => !/<loc>[^<]*\/(abfuhrkalender|collection-calendar)\.html<\/loc>/.test(z)).join('\n');
  const alt = HREFLANG.map(([x, f]) => `<xhtml:link rel="alternate" hreflang="${x}" href="${BASIS}/${f}"/>`).join('');
  for (const c of CODES) s = s.replace(new RegExp(`(<loc>${BASIS}/${c === 'de' ? '' : c + '/'}</loc><lastmod>)[^<]*`), `$1${HEUTE}`);
  return einmal(s, '</urlset>', CODES.map((c) => `  <url><loc>${BASIS}/${datei(c)}</loc><lastmod>${HEUTE}</lastmod><priority>0.7</priority>${alt}</url>\n`).join('') + '</urlset>', 'sitemap.xml');
}
function llms(app) {
  const t = T.de, x = (s) => ohne(satz('de', app, s));
  let s = lies('llms.txt').split('\n').filter((z) => !z.includes('bfuhrkalender') || z.includes('ratgeber-abfuhrkalender')).join('\n');
  s = einmal(s, '- Was sieht die Hausverwaltung über den Link?', `- ${x(t.frage)} ${x(t.antwort)}\n- Was sieht die Hausverwaltung über den Link?`, 'llms.txt');
  return einmal(s, '## Ratgeber\n', `## Ratgeber\n- [Abfuhrkalender übernehmen (Anleitung)](${BASIS}/abfuhrkalender.html): Abfuhrtermine aus der Kalenderdatei (.ics) des Entsorgers übernehmen oder im Monatskalender antippen, in 14 Sprachen (/<code>/collection-calendar.html).\n`, 'llms.txt');
}
/** Fragen der Sprachseiten mitführen (Quelle für tools/sprachseiten.js) */
function faqJson(app) {
  const j = JSON.parse(roh('tools/sprachseiten-faq.json'));
  for (const c of CODES.slice(1)) { const x = (s) => ohne(satz(c, app, s)).replace(/\u00a0/g, ' '), l = j[c].fragen.filter((q) => q[0] !== x(T[c].frage)); l.splice(1, 0, [x(T[c].frage), x(T[c].antwort)]); j[c].fragen = l; }
  return JSON.stringify(j, null, 1) + '\n';
}

const VERBOTEN = /rechtssicher|gerichtsfest|lückenlos|prüfsicher|garantiert|guarantee|garanti|gwarant|zaruč|garant|гарант|takuu|taattu/i;
function pruefen(f, s) {
  const x = [], text = s.replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  if (/undefined|\{=?\w+\}|\*\*|TODO/.test(text)) x.push('Platzhalter');
  if (VERBOTEN.test(text)) x.push(`verbotenes Wort ${text.match(VERBOTEN)[0]}`);
  if ((s.match(/<h1/g) || []).length !== 1) x.push('h1');
  const ti = ohne(s.match(/<title>([^<]*)/)[1]).length, d = ohne(s.match(/name="description" content="([^"]*)"/)[1]).length;
  if (ti > 62) x.push(`Titel ${ti}`); if (d < 50 || d > 160) x.push(`Beschreibung ${d}`);
  if ((s.match(/hreflang="[^"]*" href="https:\/\/objektdex/g) || []).length !== 15) x.push('hreflang');
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  for (const [, l] of s.replace(/<script(?![^>]*src=)[\s\S]*?<\/script>/g, '').matchAll(/(?:href|src)="((?:\/|(?!https?:|mailto:|tel:|#|data:))[^"#?]*)/g)) { const p = l.startsWith('/') ? l : path.posix.join('/', path.posix.dirname(f), l); const z = p.endsWith('/') ? p + 'index.html' : p; if (!neu.has(z.slice(1)) && !fs.existsSync(path.join(ROOT, z))) x.push(`Ziel fehlt: ${l}`); }
  return x;
}

const arg = process.argv.slice(2);
if (arg.includes('--app-texte')) {
  const j = appTexteLesen(path.resolve(arg[arg.indexOf('--app-texte') + 1]), CODES, Object.values(SCHLUESSEL));
  fs.writeFileSync(APP, JSON.stringify(Object.fromEntries(CODES.map((c) => [c, Object.fromEntries(Object.entries(SCHLUESSEL).map(([n, k]) => [n, j[c][k]]))])), null, 2) + '\n');
}
const app = JSON.parse(roh('tools/abfuhrkalender-app-texte.json'));
const neu = new Map();
for (const c of CODES) { neu.set(start(c), startseite(c, app)); neu.set(datei(c), c === 'de' ? seiteDe(app) : seite(c, app)); neu.set(hilfe(c), hilfeseite(c, app)); }
let fehler = 0;
for (const [f, s] of neu) { const x = pruefen(f, s); if (arg.includes('--pruefen') && (!fs.existsSync(path.join(ROOT, f)) || roh(f) !== s)) x.push('nicht aktuell'); fehler += x.length; if (x.length) console.log('FEHLER', f, x.join('; ')); }
neu.set('sitemap.xml', sitemap()); neu.set('llms.txt', llms(app)); neu.set('tools/sprachseiten-faq.json', faqJson(app));
if (app._zweck) console.log('ACHTUNG: Beschriftungen noch vorläufig');
if (!fehler && !arg.includes('--pruefen')) for (const [f, s] of neu) fs.writeFileSync(path.join(ROOT, f), s);
console.log(fehler ? `${fehler} Fehler, nichts geschrieben` : `ok, ${neu.size} Dateien`);
process.exit(fehler ? 1 : 0);
