/* ObjektDex – schlanke Startseiten je Sprache (/<code>/index.html) aus den Play-Store-Texten und kurzen Fragen & Antworten,
 * dazu die hreflang-Gruppe aller Startseiten und die Einträge in sitemap.xml. Muster: winterdex-web/tools/sprachseiten.js.
 *
 *   node tools/sprachseiten.js                          Seiten aus tools/sprachseiten-daten.json + sprachseiten-faq.json schreiben
 *   node tools/sprachseiten.js --store-texte <ordner>   vorher Titel, Kurz- und Langbeschreibung aus <ordner>/<code>.md
 *                                                       (Ausgabe des Store-Text-Generators) in die Daten übernehmen
 *
 * Inhalt je Seite = Store-Text der Sprache (gleiche Aussagen wie bei Google Play: keine Preise, keine Rechtsbehauptungen,
 * kein Wetter-Guide, keine Rechnungen, keine Pakete – das gibt es nur auf Deutsch) + Fragen & Antworten aus
 * tools/sprachseiten-faq.json. Rechtstexte: /<code>/terms.html usw. (Titel wörtlich aus den Rechtsseiten).
 * Deutsch (index.html): nur die hreflang-Zeilen nach <!-- seo:end --> werden gesetzt, sonst nichts.
 * ACHTUNG 22.12.2026: Die Seiten enthalten inzwischen App-Bilder, den Abschnitt zum Selbst-Ausprobieren und das neue
 * Teilen-Bild – beides kennt dieses Skript NICHT. Ein Lauf würde sie entfernen. Bis es nachgezogen ist, Texte direkt in den
 * Seiten ändern (und in sprachseiten-faq.json mitführen).
 * Prüfung danach: node tools/sprachseiten-pruefen.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BASIS = 'https://objektdex.dexware.app';
const DATEN = path.join(__dirname, 'sprachseiten-daten.json');
const FAQ = JSON.parse(fs.readFileSync(path.join(__dirname, 'sprachseiten-faq.json'), 'utf8'));
const VERTRAG = JSON.parse(fs.readFileSync(path.join(__dirname, 'vertrag-links.json'), 'utf8'));
/** Einführung zum Durchblättern (PDF je Sprache, erzeugt in dexware-suite vertrieb/objektdex-einfuehrung) */
const EINFUEHRUNG = JSON.parse(fs.readFileSync(path.join(__dirname, 'einfuehrung-pdf.json'), 'utf8'));
function einfuehrungKnopf(c) {
  if (!EINFUEHRUNG[c]) throw new Error(`tools/einfuehrung-pdf.json: ${c} fehlt`);
  if (!fs.existsSync(path.join(ROOT, 'assets', `einfuehrung-${c}.pdf`))) throw new Error(`assets/einfuehrung-${c}.pdf fehlt`);
  return `<a class="btn ghost" href="/assets/einfuehrung-${c}.pdf" type="application/pdf" hreflang="${c}" target="_blank" rel="noopener">${esc(EINFUEHRUNG[c])} (PDF)</a>`;
}
const HEUTE = '2026-12-20';

/** Reihenfolge = Reihenfolge der hreflang-Gruppe und der Sprachliste. latin1: Inter (nur Latin-Teil) reicht für alle Zeichen. */
const SPRACHEN = {
  de: { name: 'Deutsch', pfad: '/' },
  en: { name: 'English', og: 'en_GB', hl: 'en', latin1: true },
  fr: { name: 'Français', og: 'fr_FR', hl: 'fr', latin1: true },
  it: { name: 'Italiano', og: 'it_IT', hl: 'it', latin1: true },
  nl: { name: 'Nederlands', og: 'nl_NL', hl: 'nl', latin1: true },
  pl: { name: 'Polski', og: 'pl_PL', hl: 'pl' },
  cs: { name: 'Čeština', og: 'cs_CZ', hl: 'cs' },
  hu: { name: 'Magyar', og: 'hu_HU', hl: 'hu' },
  ro: { name: 'Română', og: 'ro_RO', hl: 'ro' },
  bg: { name: 'Български', og: 'bg_BG', hl: 'bg' },
  fi: { name: 'Suomi', og: 'fi_FI', hl: 'fi', latin1: true },
  sv: { name: 'Svenska', og: 'sv_SE', hl: 'sv', latin1: true },
  nb: { name: 'Norsk bokmål', og: 'nb_NO', hl: 'no', latin1: true },
  da: { name: 'Dansk', og: 'da_DK', hl: 'da', latin1: true },
};
const CODES = Object.keys(SPRACHEN);
const NEU = CODES.filter((c) => c !== 'de');
const pfad = (c) => SPRACHEN[c].pfad ?? `/${c}/`;
/** x-default: Besucher, deren Sprache keine eigene Seite hat, verstehen eher Englisch als Deutsch */
const X_DEFAULT = '/en/';
/** Rechtstexte unter /<code>/ (Reihenfolge der Fußzeile) */
const RECHT_DATEIEN = ['imprint', 'terms', 'privacy', 'dpa', 'delete-account'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lesen = (f) => fs.readFileSync(f, 'utf8');
/** Datei schreiben und die Zeilenenden der vorhandenen Datei behalten */
function schreiben(f, text) {
  const alt = fs.existsSync(f) ? lesen(f) : null;
  const crlf = alt ? alt.includes('\r\n') : false;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, crlf ? text.replace(/\r?\n/g, '\r\n') : text);
}
/** Französisch: geschütztes Leerzeichen vor ? ! : ; » und nach « (FAQ und Store-Texte sind mit normalen Leerzeichen geschrieben) */
const typo = (c, t) => (c === 'fr' ? t.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : t);

// ------------------------------------------------------------------------------------------------ Daten aus den Store-Texten
function storeTexteUebernehmen(ordner) {
  const daten = {};
  for (const c of NEU) {
    const md = lesen(path.join(ordner, `${c}.md`)).replace(/\r\n/g, '\n');
    const block = (titel) => {
      const m = md.match(new RegExp(`## ${titel}\\n\`\`\`\\n([\\s\\S]*?)\\n\`\`\``));
      if (!m) throw new Error(`${c}.md: Abschnitt „${titel}“ fehlt`);
      return m[1];
    };
    daten[c] = { titel: block('App-Name'), kurz: block('Kurzbeschreibung'), lang: block('Vollständige Beschreibung') };
  }
  fs.writeFileSync(DATEN, JSON.stringify(daten, null, 1) + '\n');
  console.log(`Store-Texte übernommen: ${NEU.length} Sprachen → ${path.relative(ROOT, DATEN)}`);
}

// ------------------------------------------------------------------------------------------------ Langbeschreibung zerlegen
/**
 * Aufbau jeder Langbeschreibung (alle 13 Sprachen gleich, 17 Blöcke): Einleitung; 11 Abschnitte „Emoji ÜBERSCHRIFT“ + Absatz;
 * „🌍 SPRACHE“ + Punkte •; „GRATIS UND PRO“ + Absatz; „WAS OBJEKTDEX NICHT IST“ + Absatz; Hinweis; Kontaktzeile.
 */
function zerlegen(c, lang) {
  const bloecke = lang.split(/\n{2,}/).map((b) => b.split('\n'));
  if (bloecke.length !== 17) throw new Error(`${c}: Langbeschreibung hat ${bloecke.length} statt 17 Blöcke`);
  const abschnitt = (b, mitEmoji) => {
    const [kopfRoh, ...rest] = b;
    const m = kopfRoh.match(/^(\p{Extended_Pictographic}\uFE0F?)\s+(.+)$/u);
    if (mitEmoji && !m) throw new Error(`${c}: „${kopfRoh}“ ohne Emoji`);
    const kopf = m ? m[2] : kopfRoh;
    if (kopf !== kopf.toLocaleUpperCase(c)) throw new Error(`${c}: „${kopf}“ ist keine Überschrift`);
    if (!rest.length) throw new Error(`${c}: „${kopf}“ ohne Text`);
    return { emoji: m ? m[1] : '', kopf, zeilen: rest };
  };
  const karten = bloecke.slice(1, 12).map((b) => abschnitt(b, true));
  for (const k of karten) if (k.zeilen.length !== 1) throw new Error(`${c}: „${k.kopf}“ ist nicht ein Absatz`);
  const sprache = abschnitt(bloecke[12], true);
  sprache.punkte = sprache.zeilen.map((x) => {
    const m = x.match(/^•\s+(.*)$/u);
    if (!m) throw new Error(`${c}: Zeile ohne Aufzählungszeichen: „${x}“`);
    return m[1];
  });
  const gratisPro = abschnitt(bloecke[13], false);
  const nicht = abschnitt(bloecke[14], false);
  for (const k of [gratisPro, nicht]) if (k.zeilen.length !== 1) throw new Error(`${c}: „${k.kopf}“ ist nicht ein Absatz`);
  const kontakt = bloecke[16].join(' ');
  if (!kontakt.includes('support@dexware.app')) throw new Error(`${c}: Kontaktzeile ohne support@dexware.app`);
  return { einleitung: bloecke[0].join(' '), karten, sprache, gratisPro, nicht, hinweis: bloecke[15].join(' '), kontakt };
}

/** „TODAY: SEE AT A GLANCE“ → „Today: see at a glance“; Eigennamen und Abkürzungen bleiben */
function satzanfang(c, kopf) {
  let s = kopf.toLocaleLowerCase(c);
  s = s.charAt(0).toLocaleUpperCase(c) + s.slice(1);
  return s.replace(/objektdex/gu, 'ObjektDex').replace(/winterdex/gu, 'WinterDex').replace(/(?<![\p{L}])pdf(?![\p{L}])/giu, 'PDF').replace(/(?<![\p{L}])gps(?![\p{L}])/giu, 'GPS')
    .replace(/([?!][\s\u00a0]+)(\p{Ll})/gu, (m, a, b) => a + b.toLocaleUpperCase(c)).replace(/\(pro\)/u, '(Pro)').replace(/(^|\s)pro(\s|$)/gu, '$1Pro$2').replace(/(^|\s)pro$/u, '$1Pro');
}

/** „Free: 2 properties …“ → <b>Free:</b> 2 properties … (nur wenn der Teil vor dem Doppelpunkt kurz ist) */
function fett(text) {
  const m = text.match(/^(.{2,42}?)([\s\u00a0\u202f]?:)\s(.+)$/u);
  if (!m || /[.!?]/.test(m[1])) return esc(text);
  return `<b>${esc(m[1] + m[2])}</b> ${esc(m[3])}`;
}

/** Anschrift, E-Mail und Telefon wörtlich aus dem Impressum der Sprache (/<code>/imprint.html) */
function impressumKontakt(c, umbruch) {
  const datei = `${c}/imprint.html`;
  const s = lesen(path.join(ROOT, datei));
  const a = s.match(/(Alexander Pfalz)<br\s*\/?>[\s\S]*?(Hofsatz 29)<br\s*\/?>\s*(7082 [^<\r\n]+)/);
  const k = s.match(/(?:[\r\n]\s*|<p>)([^\r\n<>]*?)info@dexware\.app<br\s*\/?>\s*([^\r\n<]*?)(\+43 660 3741411)/);
  if (!a || !k) throw new Error(`${datei}: Anschrift oder Kontakt nicht gefunden`);
  return {
    anschrift: [a[1], a[2], a[3].trim()].join(umbruch),
    kontakt: `${esc(k[1])}<a href="mailto:info@dexware.app">info@dexware.app</a>${umbruch}${esc(k[2])}<a href="tel:+436603741411">${k[3].replace(/ /g, '&nbsp;')}</a>`,
  };
}

/** Titel der Rechtsseite der Sprache (ohne „ — ObjektDex“), wörtlich aus /<code>/<datei>.html */
function rechtTitel(c, datei) {
  const m = lesen(path.join(ROOT, c, `${datei}.html`)).match(/<title>([^<]+)<\/title>/);
  if (!m) throw new Error(`${c}/${datei}.html: <title> fehlt`);
  return m[1].replace(/\s+—\s+ObjektDex$/u, '').replace(/&amp;/g, '&');
}

// ------------------------------------------------------------------------------------------------ Seiten
function hreflangZeilen(einzug) {
  const z = CODES.map((c) => `${einzug}<link rel="alternate" hreflang="${c}" href="${BASIS}${pfad(c)}" />`);
  z.push(`${einzug}<link rel="alternate" hreflang="x-default" href="${BASIS}${X_DEFAULT}" />`);
  return z.join('\n');
}

function sprachListe(aktuell) {
  return CODES.map((c) => (c === aktuell
    ? `<span lang="${c}" aria-current="page">${esc(SPRACHEN[c].name)}</span>`
    : `<a href="${pfad(c)}" hreflang="${c}" lang="${c}">${esc(SPRACHEN[c].name)}</a>`)).join('');
}

const play = (c, stelle) => `https://play.google.com/store/apps/details?id=com.objektdex.app&amp;hl=${SPRACHEN[c].hl}&amp;referrer=utm_source%3Dobjektdex-landing%26utm_medium%3Dweb%26utm_campaign%3D${c}-${stelle}`;
const PLAY_SYMBOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z"/></svg>';

const STIL = `
    :root{--accent:#34D8A6;--on-accent:#04261D;--bg:#0A1615;--soft:#0d1c1b;--surface:#112321;--border:rgba(255,255,255,.085);--ink:#f6f5f7;--muted:#aab4b1;--accent-text:#7FE3C4;--wrap:1040px}
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:var(--bg);color:var(--ink);font:400 16px/1.6 SCHRIFT;-webkit-font-smoothing:antialiased;overflow-x:hidden}
    a{color:var(--accent-text);text-decoration:none}
    a:hover{text-decoration:underline}
    .wrap{max-width:var(--wrap);margin:0 auto;padding:0 24px}
    .top{position:sticky;top:0;z-index:40;background:rgba(10,22,21,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid var(--border)}
    .top .wrap{display:flex;align-items:center;gap:24px;height:64px}
    .brand{display:flex;align-items:center;gap:10px;color:var(--ink);font-weight:700;font-size:18px;letter-spacing:-.02em}
    .brand:hover{text-decoration:none}
    .brand img{border-radius:8px}
    .brand .wm span{color:var(--accent-text)}
    .top .btn{margin-left:auto}
    .btn{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 22px;border-radius:15px;font-weight:600;font-size:15.5px;background:var(--accent);color:var(--on-accent)}
    .btn:hover{text-decoration:none;filter:brightness(1.06)}
    .btn.sm{height:38px;padding:0 16px;font-size:14px;border-radius:12px}
    .btn.ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--border)}
    .btn.ghost:hover{background:var(--soft)}
    .btn svg{width:15px;height:15px;fill:currentColor}
    .hero{position:relative;overflow:hidden}
    .hero::before{content:'';position:absolute;inset:-20% -10% auto 40%;height:120%;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(52,216,166,.18),transparent 75%)}
    .hero .wrap{padding-top:56px;padding-bottom:48px}
    .kicker{display:inline-block;font-size:13px;font-weight:600;color:var(--accent-text);background:rgba(52,216,166,.12);padding:6px 12px;border-radius:999px;margin-bottom:22px}
    h1{font-size:clamp(32px,4.4vw,50px);line-height:1.08;font-weight:750;letter-spacing:-.03em;max-width:820px}
    .sub{margin-top:20px;font-size:18px;color:var(--muted);max-width:720px}
    .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
    section{padding:60px 0}
    section.soft{background:var(--soft);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
    h2{font-size:clamp(24px,3vw,34px);line-height:1.15;font-weight:650;letter-spacing:-.025em;max-width:780px}
    .lead{margin-top:14px;font-size:17px;color:var(--muted);max-width:760px}
    .karten{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:16px;margin-top:26px}
    .karte{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:20px 22px}
    .karte h3{font-size:16.5px;font-weight:650;line-height:1.3;margin-bottom:6px}
    .karte h3 span{margin-right:8px}
    .karte p{font-size:15px;color:var(--muted)}
    ul.liste{list-style:none;margin-top:24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:10px 28px}
    ul.liste li{font-size:15.5px;padding-left:24px;position:relative;color:var(--muted)}
    ul.liste li b{color:var(--ink);font-weight:600}
    ul.liste li::before{content:'✓';position:absolute;left:0;color:var(--accent-text);font-weight:800}
    .plan{background:var(--surface);border:1px solid rgba(52,216,166,.5);border-radius:20px;padding:20px 24px;margin-top:24px;max-width:860px;color:var(--muted)}
    .faq{margin-top:22px;max-width:860px;display:grid;gap:10px}
    .faq details{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px 18px}
    .faq summary{cursor:pointer;font-weight:600;font-size:16px}
    .faq details p{margin-top:8px;font-size:15px;color:var(--muted)}
    .note{margin-top:22px;font-size:14px;color:var(--muted);max-width:860px}
    footer{border-top:1px solid var(--border);padding:32px 0 44px;font-size:14px;color:var(--muted)}
    footer .wrap{display:flex;flex-wrap:wrap;gap:18px 36px;justify-content:space-between}
    footer nav{display:flex;flex-wrap:wrap;gap:8px 20px}
    footer a{color:var(--muted)}
    footer a:hover{color:var(--ink)}
    footer .langs{flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px 16px;padding-top:14px;border-top:1px solid var(--border)}
    footer .langs span{color:var(--ink)}`;

function seite(c, d) {
  const sp = SPRACHEN[c];
  const t = zerlegen(c, d.lang);
  const f = FAQ[c];
  if (!f || f.fragen.length !== 8) throw new Error(`sprachseiten-faq.json: ${c} fehlt oder nicht 8 Fragen`); // 8 seit 22.12.2026 (Mangel weiterleiten)
  if (!VERTRAG[c]) throw new Error(`vertrag-links.json: ${c} fehlt`);
  const url = `${BASIS}/${c}/`;
  const kopfzeile = d.kurz.split(/[\s\u00a0]*:\s/u)[0];
  const titelSeite = `${kopfzeile} | ObjektDex`;
  const ogBild = `${BASIS}/${c}/og-image.png`;
  const schrift = sp.latin1 ? "'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif" : "system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.titel, description: d.kurz, inLanguage: c,
        isPartOf: { '@type': 'WebSite', url: `${BASIS}/`, name: 'ObjektDex' },
        publisher: { '@type': 'Organization', '@id': 'https://dexware.app/#organization', name: 'Dexware', url: 'https://dexware.app/' },
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: c,
        mainEntity: f.fragen.map(([q, a]) => ({ '@type': 'Question', name: typo(c, q), acceptedAnswer: { '@type': 'Answer', text: typo(c, a) } })),
      },
    ],
  };
  const kontakt = esc(t.kontakt).replace('support@dexware.app', '<a href="mailto:support@dexware.app?subject=ObjektDex">support@dexware.app</a>');
  const anbieter = impressumKontakt(c, '<br />');
  const recht = RECHT_DATEIEN.map((x) => `<a href="/${c}/${x}.html" hreflang="${c}">${esc(rechtTitel(c, x))}</a>`).join('') +
    `<a href="https://dexware.app/${c}/kuendigen.html?app=objektdex" hreflang="${c}">${esc(VERTRAG[c].kuendigen)}</a>` +
    `<a href="https://dexware.app/${c}/widerrufen.html?app=objektdex" hreflang="${c}">${esc(VERTRAG[c].widerrufen)}</a>`;
  const karten = t.karten.map((k) => `<div class="karte"><h3><span aria-hidden="true">${k.emoji}</span>${esc(satzanfang(c, k.kopf))}</h3><p>${esc(k.zeilen[0])}</p></div>`).join('');
  const fragen = f.fragen.map(([q, a]) => `<details><summary>${esc(typo(c, q))}</summary><p>${esc(typo(c, a))}</p></details>`).join('');
  const brand = (lazy) => `<a class="brand" href="/${c}/" aria-label="ObjektDex"><img src="/assets/apps/objektdex.webp" alt="" width="32" height="32"${lazy ? ' loading="lazy"' : ''} /><span class="wm">Objekt<span>Dex</span></span></a>`;
  return `<!DOCTYPE html>
<html lang="${c}" class="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(titelSeite)}</title>
  <meta name="description" content="${esc(d.kurz)}" />
  <meta name="theme-color" content="#0A1615" />
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/favicon-48.png" />
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/favicon-96.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon-192.png" />
  <link rel="canonical" href="${url}" />
${hreflangZeilen('  ')}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ObjektDex" />
  <meta property="og:locale" content="${sp.og}" />
  <meta property="og:title" content="${esc(d.titel)}" />
  <meta property="og:description" content="${esc(d.kurz)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${ogBild}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${ogBild}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
${sp.latin1 ? `  <link rel="preload" href="/assets/inter-latin-var.woff2" as="font" type="font/woff2" crossorigin />\n` : ''}  <style>${sp.latin1 ? "\n    @font-face{font-family:'Inter';src:url('/assets/inter-latin-var.woff2') format('woff2');font-weight:100 900;font-style:normal;font-display:swap}" : ''}${STIL.replace('SCHRIFT', schrift)}
  </style>
</head>
<body>
  <header class="top">
    <div class="wrap">
      ${brand(false)}
      <a class="btn sm" href="${play(c, 'leiste')}" target="_blank" rel="noopener">${PLAY_SYMBOL}Google Play</a>
    </div>
  </header>

  <main>
    <div class="hero">
      <div class="wrap">
        <span class="kicker">${esc(kopfzeile)}</span>
        <h1>${esc(d.titel)}</h1>
        <p class="sub">${esc(t.einleitung)}</p>
        <div class="cta"><a class="btn" href="${play(c, 'kopf')}" target="_blank" rel="noopener">${PLAY_SYMBOL}Google Play</a>${einfuehrungKnopf(c)}</div>
      </div>
    </div>

    <section id="funktionen" class="soft">
      <div class="wrap">
        <h2>${esc(f.funktionen)}</h2>
        <div class="karten">${karten}</div>
      </div>
    </section>

    <section id="sprache">
      <div class="wrap">
        <h2>${esc(satzanfang(c, t.sprache.kopf))}</h2>
        <ul class="liste">${t.sprache.punkte.map((x) => `<li>${fett(x)}</li>`).join('')}</ul>
      </div>
    </section>

    <section id="tarife" class="soft">
      <div class="wrap">
        <h2>${esc(satzanfang(c, t.gratisPro.kopf))}</h2>
        <p class="plan">${esc(t.gratisPro.zeilen[0])}</p>
        <div class="cta"><a class="btn" href="${play(c, 'abschluss')}" target="_blank" rel="noopener">${PLAY_SYMBOL}Google Play</a></div>
      </div>
    </section>

    <section id="faq">
      <div class="wrap">
        <h2>${esc(f.faq)}</h2>
        <div class="faq">${fragen}</div>
      </div>
    </section>

    <section id="nicht" class="soft">
      <div class="wrap">
        <h2>${esc(satzanfang(c, t.nicht.kopf))}</h2>
        <p class="lead">${esc(t.nicht.zeilen[0])}</p>
      </div>
    </section>

    <section id="kontakt">
      <div class="wrap" id="contact">
        <h2>${esc(f.kontakt)}</h2>
        <p class="lead">${anbieter.anschrift}</p>
        <p class="lead">${anbieter.kontakt}</p>
        <p class="lead">${kontakt}</p>
        <p class="note">${esc(t.hinweis)}</p>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap">
      <div>
        ${brand(true)}
        <p style="margin-top:10px">© 2026 ObjektDex · <a href="https://dexware.app/">Dexware</a></p>
      </div>
      <nav aria-label="${esc(f.rechtliches)}">${recht}<a href="mailto:support@dexware.app?subject=ObjektDex%20Support">support@dexware.app</a></nav>
      <nav class="langs" aria-label="${esc(f.sprachwahl)}">${sprachListe(c)}</nav>
    </div>
  </footer>
</body>
</html>
`;
}

// ------------------------------------------------------------------------------------------------ hreflang in index.html (Deutsch)
/** Nach <!-- seo:end --> die hreflang-Gruppe setzen (vorhandene hreflang-Zeilen dort ersetzen). Sonst nichts. */
function hreflangDeutsch() {
  const f = path.join(ROOT, 'index.html');
  const t = lesen(f).replace(/\r\n/g, '\n');
  const re = /(\n *<!-- seo:end -->\n)(?: *<link rel="alternate" hreflang="[^"]+" href="[^"]+" \/>\n)*/;
  if ((t.match(new RegExp(re.source, 'g')) ?? []).length !== 1) throw new Error('index.html: <!-- seo:end --> nicht genau einmal');
  if (/<link rel="alternate" hreflang=/.test(t.replace(re, '$1'))) throw new Error('index.html: hreflang-Zeilen an anderer Stelle');
  schreiben(f, t.replace(re, (m, a) => `${a}${hreflangZeilen('  ')}\n`));
}

// ------------------------------------------------------------------------------------------------ sitemap.xml
function sitemap() {
  const f = path.join(ROOT, 'sitemap.xml');
  let x = lesen(f).replace(/\r\n/g, '\n');
  if (!x.includes('xmlns:xhtml=')) x = x.replace('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">');
  const zeilen = x.split('\n');
  const alternativen = CODES.map((c) => `<xhtml:link rel="alternate" hreflang="${c}" href="${BASIS}${pfad(c)}"/>`).join('') +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${BASIS}${X_DEFAULT}"/>`;
  const eintrag = (c, lastmod, prio) => `  <url><loc>${BASIS}${pfad(c)}</loc><lastmod>${lastmod}</lastmod><priority>${prio}</priority>${alternativen}</url>`;
  const finde = (c) => zeilen.findIndex((z) => z.includes(`<loc>${BASIS}${pfad(c)}</loc>`));
  // Deutsch: Stelle, lastmod und priority bleiben, nur die Alternativen werden ergänzt
  const i = finde('de');
  if (i < 0) throw new Error(`sitemap.xml: Eintrag / fehlt`);
  zeilen[i] = eintrag('de', zeilen[i].match(/<lastmod>([^<]+)<\/lastmod>/)[1], zeilen[i].match(/<priority>([^<]+)<\/priority>/)[1]);
  for (const c of NEU) {
    const j = finde(c);
    if (j >= 0) zeilen[j] = eintrag(c, zeilen[j].match(/<lastmod>([^<]+)<\/lastmod>/)[1], '0.8');
    else zeilen.splice(finde(CODES[CODES.indexOf(c) - 1]) + 1, 0, eintrag(c, HEUTE, '0.8'));
  }
  schreiben(f, zeilen.join('\n'));
}

// ------------------------------------------------------------------------------------------------ Ablauf
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
if (arg('--store-texte')) storeTexteUebernehmen(arg('--store-texte'));
const daten = JSON.parse(lesen(DATEN));
for (const c of NEU) {
  if (!daten[c]) throw new Error(`Daten für ${c} fehlen`);
  const d = daten[c];
  schreiben(path.join(ROOT, c, 'index.html'), seite(c, { titel: typo(c, d.titel), kurz: typo(c, d.kurz), lang: typo(c, d.lang) }));
}
hreflangDeutsch();
sitemap();
console.log(`geschrieben: ${NEU.map((c) => `${c}/index.html`).join(' ')}; hreflang in index.html; sitemap.xml`);
