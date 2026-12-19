/* ObjektDex – Gratis-Werkzeug „Leistungsnachweis online ausfüllen“ (19.12.2026, Vorbild winterdex-web/streuprotokoll-online.html).
 * EINMAL-ERZEUGER: baut leistungsnachweis-online.html aus Kopf/Seitenkopf/Fuß des Ratgebers „Leistungsnachweis“ (gleiche Optik)
 * und dem Werkzeug unten. Danach ist die Seite im Repo die Quelle.
 * Belege: Leistungsarten = ObjektDex-App mobile/src/types.ts SERVICE_TEMPLATES; App-Aussagen = Ratgeber-CTA + Startseite
 * („Gratis für 2 Objekte“). Kein Server, keine Cookies; Einträge nur im Browser (localStorage objektdex.leistungsnachweis.v1).
 *
 *   node tools/gen-leistungsnachweis-online.js
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const DATEI = 'leistungsnachweis-online.html';
const URL_ = 'https://objektdex.dexware.app/' + DATEI;
const VORLAGE = fs.readFileSync(path.join(ROOT, 'ratgeber-leistungsnachweis-hausbetreuung.html'), 'utf8').replace(/\r\n/g, '\n');
const PLAY = 'https://play.google.com/store/apps/details?id=com.objektdex.app&amp;referrer=utm_source%3Dobjektdex-ratgeber%26utm_medium%3Dweb%26utm_campaign%3Dleistungsnachweis-online';

const TITLE = 'Leistungsnachweis online ausfüllen – gratis als PDF | ObjektDex';
const OGT = 'Leistungsnachweis für Hausbetreuung online ausfüllen und als PDF speichern';
const DESC = 'Leistungsnachweis für Hausmeister, Hausbetreuung und Reinigung gratis online: Einsätze mit Zeit und Leistungen eintragen, Monatsübersicht, PDF oder Excel. Ohne Konto.';

const LEISTUNGEN = ['Treppenhausreinigung', 'Mülltonnen raus/rein', 'Rasen mähen', 'Hecke schneiden', 'Laub entfernen', 'Kehren',
  'Kontrollgang', 'Leuchtmittel prüfen', 'Spielplatz-Sichtkontrolle', 'Zählerstände', 'Sonderreinigung'];

const FAQ = [
  ['Ist der Leistungsnachweis wirklich kostenlos?', 'Ja. Du brauchst kein Konto und keine Anmeldung, und es gibt keine Werbung. Du trägst deine Einsätze ein und speicherst den Nachweis als PDF oder druckst ihn aus.'],
  ['Wo werden meine Einträge gespeichert?', 'Nur im Browser auf deinem Gerät, damit sie beim nächsten Besuch noch da sind. An uns oder an andere wird nichts übertragen. Auf einem anderen Gerät oder nach dem Löschen der Browserdaten sind die Einträge nicht mehr da. Speichere den Nachweis deshalb regelmäßig als PDF.'],
  ['Was gehört in einen Leistungsnachweis?', 'Je Einsatz Objekt, Datum, Beginn und Ende, Person und die erledigten Leistungen laut Leistungsverzeichnis, dazu Abweichungen und gemeldete Mängel. Mehr dazu im Ratgeber <a href="ratgeber-leistungsnachweis-hausbetreuung.html">Leistungsnachweis für Hausbetreuung</a>.'],
  ['Kann ich den Nachweis am Handy ausfüllen?', 'Ja, die Seite funktioniert am Handy, Tablet und PC. Für das PDF tippst du auf „Als PDF speichern“ und wählst im Druckfenster „Als PDF speichern“. Am iPhone geht das über das Druckfenster und dann „Teilen“.'],
  ['Was kann die ObjektDex-App mehr?', 'ObjektDex hält am Objekt Beginn, Ende und Standort fest, die heute fälligen Leistungen sind schon angehakt, Fotos und Mängel kommen dazu. Am Monatsende gibt es das PDF mit Soll/Ist je Leistung für die Hausverwaltung. Gespeicherte Einsätze lassen sich nur sichtbar stornieren. Für 2 Objekte ist die App gratis.'],
];
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

// ---- Kopf: aus dem Ratgeber, Titel/Meta/Strukturdaten ersetzt ----------------------------------------------------------
let kopf = VORLAGE.slice(0, VORLAGE.indexOf('</head>'));
const setz = (re, neu) => { if (!re.test(kopf)) throw new Error('Vorlage: ' + re); kopf = kopf.replace(re, neu); };
setz(/<title>[^<]*<\/title>/, `<title>${TITLE.replace(/&/g, '&amp;')}</title>`);
setz(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${DESC}" />`);
setz(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${URL_}" />`);
setz(/<meta property="og:type" content="article" \/>/, '<meta property="og:type" content="website" />');
setz(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${OGT}" />`);
setz(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${DESC}" />`);
setz(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${URL_}" />`);
setz(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${OGT}" />`);
setz(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${DESC}" />`);
kopf = kopf.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
const LD = [
  { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Leistungsnachweis online (ObjektDex)', url: URL_, description: DESC,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Browser', inLanguage: 'de', isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@type': 'Organization', name: 'Dexware', url: 'https://dexware.app/' },
    datePublished: '2026-12-19', dateModified: '2026-12-19' },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'ObjektDex', item: 'https://objektdex.dexware.app/' },
    { '@type': 'ListItem', position: 2, name: 'Ratgeber', item: 'https://objektdex.dexware.app/ratgeber-leistungsnachweis-hausbetreuung.html' },
    { '@type': 'ListItem', position: 3, name: 'Leistungsnachweis online', item: URL_ }] },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
];
kopf += LD.map((o) => `  <script type="application/ld+json">${json(o)}</script>\n`).join('');
kopf += `  <style>
    /* Werkzeug Leistungsnachweis online */
    .tool { position: relative; background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 22px 22px 18px; margin: 22px 0; box-shadow: var(--shadow); }
    .tool h2 { margin: 4px 0 12px; font-size: 21px; }
    .tool h2 .nr { display: inline-grid; place-items: center; width: 28px; height: 28px; margin-right: 8px; border-radius: 50%;
      background: var(--accent-soft); color: var(--accent-text); font-size: 15px; vertical-align: 2px; }
    .tgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; }
    .tgrid .voll { grid-column: 1 / -1; }
    .tgrid.drei { grid-template-columns: 1fr 1fr 1fr; }
    .tf label, .tf .lbl { display: block; font-size: 13.5px; font-weight: 700; color: var(--muted); margin-bottom: 5px; }
    .tf label small, .tf .lbl small { font-weight: 500; opacity: .85; }
    .tf input, .tf select { width: 100%; box-sizing: border-box; font: inherit; font-size: 16px; color: var(--ink); background: var(--bg);
      border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; min-height: 44px; }
    .tf input:focus, .tf select:focus { outline: 2px solid var(--accent); outline-offset: 1px; border-color: transparent; }
    .dark .tf input[type="date"], .dark .tf input[type="time"] { color-scheme: dark; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .chips label { display: inline-flex; align-items: center; gap: 7px; font-size: 15px; font-weight: 600; color: var(--ink); margin: 0;
      border: 1px solid var(--border); border-radius: 999px; padding: 8px 13px; cursor: pointer; background: var(--bg); min-height: 40px; box-sizing: border-box; }
    .chips input { accent-color: var(--accent); width: 18px; height: 18px; margin: 0; }
    .chips label:has(input:checked) { border-color: var(--accent); background: var(--accent-soft); }
    .tbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 16px; }
    .tbtn { font: inherit; font-weight: 750; font-size: 16px; padding: 12px 22px; border-radius: 12px; cursor: pointer; border: 0;
      color: var(--on-accent); background: var(--accent); min-height: 46px; }
    .tbtn:hover { filter: brightness(1.06); }
    .tbtn.leise { background: transparent; color: var(--accent-text); border: 1.5px solid var(--accent); }
    .tbtn.warn { background: transparent; color: #E25555; border: 1.5px solid rgba(226,85,85,.6); }
    .tbtn.warn.scharf { background: #B91C1C; color: #fff; border-color: #B91C1C; }
    .tmeld { font-size: 14.5px; color: var(--muted); min-height: 1.4em; margin-top: 10px; }
    .tmeld.ok { color: var(--accent-text); }
    .tmeld.fehler { color: #E25555; }
    .tmeld button { font: inherit; font-weight: 700; color: var(--accent-text); background: none; border: 0; cursor: pointer; text-decoration: underline; padding: 0 4px; }
    .tspeicher { font-size: 13px; color: var(--muted); margin-top: 12px; }
    .sheet { background: #fff; color: #111; border-radius: 14px; padding: 22px; margin: 22px 0; overflow-x: auto; }
    .sheet h3 { color: #111; margin: 0 0 4px; font-size: 18px; }
    .sheet .sub { font-size: 13px; color: #444; margin-bottom: 12px; }
    .sheet .kopf { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 18px; font-size: 13px; margin-bottom: 12px; }
    .sheet .kopf div { border-bottom: 1px solid #999; padding: 6px 0 2px; min-height: 28px; }
    .sheet .kopf b { color: #333; font-weight: 600; margin-right: 6px; }
    .sheet table { border-collapse: collapse; width: 100%; min-width: 680px; font-size: 12.5px; }
    .sheet th, .sheet td { border: 1px solid #777; padding: 6px 5px; text-align: left; vertical-align: top; color: #111; }
    .sheet th { background: #e3f6ef; font-weight: 700; }
    .sheet td.leer { color: #666; font-style: italic; text-align: center; height: 46px; }
    .sheet td.weg { width: 34px; text-align: center; }
    .sheet td.weg button { font: inherit; font-size: 15px; line-height: 1; width: 30px; height: 30px; border-radius: 8px; cursor: pointer;
      border: 1px solid #bbb; background: #fff; color: #9b1c1c; }
    .sheet h4 { color: #111; font-size: 14px; margin: 18px 0 6px; }
    .sheet table.summe { min-width: 0; width: auto; }
    .sheet .unter { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 26px; font-size: 13px; }
    .sheet .unter div { border-top: 1px solid #555; padding-top: 4px; color: #333; }
    .sheet .fuss { font-size: 11.5px; color: #555; margin-top: 14px; }
    @media (max-width: 640px) { .tgrid, .tgrid.drei { grid-template-columns: 1fr; } .sheet .kopf, .sheet .unter { grid-template-columns: 1fr; } }
    @media print {
      body { background: #fff !important; }
      header.top, footer, main .rg > *:not(.sheet) { display: none !important; }
      .wrap { max-width: none; padding: 0; }
      .sheet { border-radius: 0; padding: 0; margin: 0; color: #000; }
      .sheet table { min-width: 0; }
      .sheet th.weg, .sheet td.weg { display: none !important; }
      @page { size: A4 landscape; margin: 12mm; }
    }
  </style>
`;

// ---- Seitenkopf + Fuß aus der Vorlage ------------------------------------------------------------------------------------
const body = VORLAGE.slice(VORLAGE.indexOf('</head>'));
const seitenkopf = body.slice(0, body.indexOf('<main>')).replace(/utm_campaign%3Dleistungsnachweis-hausbetreuung/, 'utm_campaign%3Dleistungsnachweis-online');
let fuss = body.slice(body.indexOf('</main>'));
// Fußzeilen-Link auf das Werkzeug (erster Link „Ratgeber“ bleibt)
fuss = fuss.replace('<a href="ratgeber-leistungsnachweis-hausbetreuung.html">Ratgeber</a>',
  '<a href="ratgeber-leistungsnachweis-hausbetreuung.html">Ratgeber</a><a href="leistungsnachweis-online.html">Leistungsnachweis online</a>');

const chips = LEISTUNGEN.map((l, i) => `<label><input type="checkbox" name="leistung" value="${l}" id="l-${i}" />${l}</label>`).join('\n            ');

const main = `<main>
    <div class="wrap rg">
      <p class="rg-crumb"><a href="index.html">Start</a> › <a href="ratgeber-leistungsnachweis-hausbetreuung.html">Ratgeber</a> › Leistungsnachweis online</p>
      <p class="rg-kicker">Kostenloses Werkzeug · ohne Anmeldung</p>
      <h1>Leistungsnachweis <em>online ausfüllen</em> und als PDF speichern</h1>
      <p class="rg-lead">Für Hausmeister, Hausbetreuung, Reinigung und Grünpflege: Einsätze mit Datum, Uhrzeit und erledigten Leistungen
        eintragen. Unten entsteht dein Leistungsnachweis mit Monatsübersicht, den du als PDF speicherst, druckst oder als Tabelle
        für Excel herunterlädst. Kostenlos und ohne Konto. Deine Einträge bleiben auf deinem Gerät.</p>

      <form class="tool" id="t-kopf" autocomplete="on" onsubmit="return false">
        <h2><span class="nr">1</span>Objekt</h2>
        <div class="tgrid">
          <div class="tf voll"><label for="k-objekt">Objekt / Adresse</label><input id="k-objekt" data-k="objekt" maxlength="120" placeholder="z. B. Wohnanlage Lindenhof, Lindenstraße 12, 80331 München" /></div>
          <div class="tf"><label for="k-betrieb">Ausführender Betrieb</label><input id="k-betrieb" data-k="betrieb" maxlength="100" placeholder="z. B. Hausbetreuung Muster" /></div>
          <div class="tf"><label for="k-auftrag">Auftraggeber / Hausverwaltung <small>(optional)</small></label><input id="k-auftrag" data-k="auftraggeber" maxlength="100" /></div>
          <div class="tf"><label for="k-zeitraum">Zeitraum</label><input id="k-zeitraum" data-k="zeitraum" maxlength="30" placeholder="z. B. Dezember 2026" /></div>
        </div>
      </form>

      <form class="tool" id="t-einsatz" autocomplete="off" novalidate>
        <h2><span class="nr">2</span>Einsatz eintragen</h2>
        <div class="tgrid drei">
          <div class="tf"><label for="e-datum">Datum</label><input id="e-datum" type="date" required /></div>
          <div class="tf"><label for="e-von">Beginn</label><input id="e-von" type="time" required /></div>
          <div class="tf"><label for="e-bis">Ende <small>(optional)</small></label><input id="e-bis" type="time" /></div>
          <div class="tf voll"><span class="lbl" id="l-titel">Erledigte Leistungen</span>
            <div class="chips" role="group" aria-labelledby="l-titel">
            ${chips}
            </div></div>
          <div class="tf"><label for="e-weitere">Weitere Leistung <small>(optional)</small></label><input id="e-weitere" maxlength="60" placeholder="z. B. Fenster Podest gereinigt" /></div>
          <div class="tf"><label for="e-name">Name</label><input id="e-name" maxlength="60" autocomplete="name" required /></div>
          <div class="tf"><label for="e-notiz">Bemerkung / Mangel <small>(optional)</small></label><input id="e-notiz" maxlength="160" placeholder="z. B. Licht Keller defekt, Verwaltung informiert" /></div>
        </div>
        <div class="tbar">
          <button class="tbtn" type="submit">Einsatz hinzufügen</button>
          <button class="tbtn leise" type="button" id="e-jetzt">Uhrzeit auf jetzt</button>
        </div>
        <p class="tmeld" id="e-meld" role="status" aria-live="polite"></p>
      </form>

      <div class="tool no-print" id="t-aktionen">
        <h2><span class="nr">3</span>Speichern</h2>
        <p style="margin:0">Unten siehst du deinen Nachweis. Speichere ihn regelmäßig als PDF: Das ist deine Sicherung, falls die Browserdaten gelöscht werden.</p>
        <div class="tbar">
          <button class="tbtn" type="button" id="a-pdf">Als PDF speichern / drucken</button>
          <button class="tbtn leise" type="button" id="a-csv">Als Tabelle (CSV, Excel)</button>
          <button class="tbtn warn" type="button" id="a-leeren">Alle Einsätze löschen</button>
        </div>
        <p class="tmeld" id="a-meld" role="status" aria-live="polite"></p>
        <p class="tspeicher" id="a-speicher">Deine Einträge speichert nur dein Browser auf diesem Gerät. Es wird nichts an uns übertragen.</p>
      </div>

      <div class="sheet" id="protokoll">
        <h3>Leistungsnachweis · Hausbetreuung</h3>
        <div class="sub" id="p-sub">Zeitraum</div>
        <div class="kopf">
          <div><b>Objekt / Adresse:</b><span id="p-objekt"></span></div>
          <div><b>Ausführender Betrieb:</b><span id="p-betrieb"></span></div>
          <div><b>Auftraggeber:</b><span id="p-auftrag"></span></div>
          <div><b>Zeitraum:</b><span id="p-zeitraum"></span></div>
        </div>
        <table>
          <thead>
            <tr><th>Datum</th><th>Beginn</th><th>Ende</th><th>Dauer</th><th>Erledigte Leistungen</th><th>Name</th><th>Bemerkung / Mangel</th><th class="weg"><span class="no-print" aria-hidden="true"></span></th></tr>
          </thead>
          <tbody id="p-zeilen">
            <tr><td class="leer" colspan="8">Noch keine Einsätze. Trag oben den ersten ein.</td></tr>
          </tbody>
        </table>
        <h4>Übersicht je Leistung</h4>
        <table class="summe">
          <thead><tr><th>Leistung</th><th>Wie oft erbracht</th></tr></thead>
          <tbody id="p-summe"><tr><td class="leer" colspan="2">–</td></tr></tbody>
        </table>
        <div class="unter">
          <div>Datum, Unterschrift ausführender Betrieb</div>
          <div>Gesehen: Datum, Unterschrift Auftraggeber</div>
        </div>
        <p class="fuss">Erstellt mit dem kostenlosen Leistungsnachweis von ObjektDex (objektdex.dexware.app). Alle Angaben wurden von Hand eingetragen.</p>
      </div>

      <div class="rg-kurz"><b>Was ein Nachweis zum Selbstausfüllen nicht kann</b>
        <p style="margin:8px 0 0">Datum, Uhrzeit und Leistungen trägst du hier selbst ein, genau wie auf Papier. Bei Rückfragen kann die
        Hausverwaltung fragen, ob die Einträge wirklich zur angegebenen Zeit entstanden sind. In der ObjektDex-App hält jeder Einsatz
        Beginn, Ende und Standort am Objekt fest, Fotos und Mängel kommen dazu, und gespeicherte Einsätze lassen sich nur sichtbar stornieren.</p>
      </div>

      <h2>So hat dein Nachweis den meisten Wert</h2>
      <ul>
        <li>Jeden Einsatz einzeln eintragen, am besten direkt danach.</li>
        <li>Die Leistungen so benennen wie im Leistungsverzeichnis des Vertrags. Dann kann die Verwaltung Soll und Ist direkt vergleichen.</li>
        <li>Wenn etwas nicht ging, das auch eintragen, mit Grund, zum Beispiel „Rasen zu nass“ oder „Tonnen zugeparkt“.</li>
        <li>Mängel gleich in die Bemerkung schreiben und notieren, wem du sie gemeldet hast.</li>
        <li>Am Monatsende als PDF speichern und an die Hausverwaltung schicken. Was hineingehört, steht im Ratgeber <a href="ratgeber-leistungsnachweis-hausbetreuung.html">Leistungsnachweis für Hausbetreuung</a>.</li>
      </ul>

      <div class="rg-cta">
        <h3>Nachweis mit einem Tipp statt von Hand</h3>
        <p><b>ObjektDex</b> hält am Objekt Beginn, Ende und Standort fest, die heute fälligen Leistungen sind schon angehakt, Fotos und Mängel kommen dazu. Am Monatsende gibt es das PDF mit Soll/Ist je Leistung für die Hausverwaltung. Für 2 Objekte ist die App gratis.</p>
        <a class="btn" href="index.html">ObjektDex ansehen</a>
      </div>

      <h2>Häufige Fragen</h2>
      <div class="rg-faq">
        ${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n        ')}
      </div>

      <h2>Weiterlesen</h2>
<div class="rg-weiter">
  <a href="ratgeber-leistungsnachweis-hausbetreuung.html">Leistungsnachweis für Hausbetreuung<span>Was hineingehört</span></a>
  <a href="ratgeber-treppenhausreinigung-nachweis.html">Treppenhausreinigung nachweisen<span>Reinigungsplan und Nachweis</span></a>
  <a href="ratgeber-kontrollgang-wohnanlage.html">Kontrollgang in der Wohnanlage<span>Checkliste und Nachweis</span></a>
  <a href="ratgeber-gruenpflege-dokumentieren.html">Grünpflege dokumentieren<span>Mähen, Hecke und Laub nachweisbar machen</span></a>
  <a href="https://winterdex.dexware.app/streuprotokoll-online.html">Streuprotokoll online<span>Das Gleiche für den Winterdienst</span></a>
</div>

      <p class="rg-hinweis">Vorlage zur Dokumentation, keine Rechtsberatung. Maßgeblich sind der Vertrag mit dem Auftraggeber und das Leistungsverzeichnis.</p>
    </div>
  `;

const SKRIPT = fs.readFileSync(path.join(__dirname, 'leistungsnachweis-online.skript.js'), 'utf8');
const html = kopf + seitenkopf + main + fuss.replace('</body>', `  <script>\n${SKRIPT}  </script>\n</body>`);
fs.writeFileSync(path.join(ROOT, DATEI), html);
console.log('wrote', DATEI, html.length, 'Zeichen');
