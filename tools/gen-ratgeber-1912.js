/* ObjektDex – drei neue Ratgeber (19.12.2026, Alex: „Indexierung … schau, was du unterkriegst“).
 * Anlass: Search Console 20.11.–17.12.2026 zeigt Suchbegriffe ohne passende Seite: „leistungsverzeichnis hausmeister“,
 * „bürgersteig unkraut entfernen pflicht“, „gehwegreinigung“. Dazu die Betriebskosten-Frage der Hausverwaltungen.
 * EINMAL-ERZEUGER: Optik (Kopf, Seitenkopf, Fuß, CSS) aus ratgeber-leistungsnachweis-hausbetreuung.html; danach sind die Seiten die Quelle.
 * Recht: nur Normen, deren Inhalt hier wiedergegeben wird (BetrKV § 2, BGB § 556, PflSchG § 12/§ 68, BNatSchG § 39, StVO § 93 AT);
 * keine Absolutaussagen (Wortsperre unten), „keine Rechtsberatung“-Hinweis auf jeder Seite.
 *
 *   node tools/gen-ratgeber-1912.js
 */
// 24.12.2026: Zwei der drei Seiten liegen jetzt unter dexware.app/objektdex/ (Repo dexware.github.io). Nicht mehr laufen lassen,
// sonst überschreibt das Skript die Weiterleitungen und die von Hand gepflegten Seiten.
throw new Error('Einmal-Erzeuger: die Seiten selbst sind die Quelle, zwei davon liegen unter dexware.app/objektdex/');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const BASE = 'https://objektdex.dexware.app/';
const VORLAGE = fs.readFileSync(path.join(ROOT, 'ratgeber-leistungsnachweis-hausbetreuung.html'), 'utf8').replace(/\r\n/g, '\n');
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const KASTEN = 'style="margin:16px 0 20px;padding:12px 16px;border:1px solid rgba(127,127,127,.35);border-radius:12px;font-size:14.5px;line-height:1.55"';

const SEITEN = [
  {
    datei: 'ratgeber-leistungsverzeichnis-hausmeister.html', crumb: 'Leistungsverzeichnis', kampagne: 'leistungsverzeichnis-hausmeister',
    title: 'Leistungsverzeichnis Hausmeister mit Muster | ObjektDex',
    desc: 'Leistungsverzeichnis für Hausmeister und Hausbetreuung: welche Positionen hineingehören, übliche Turnusse als Muster-Tabelle und wie du Soll/Ist belegst.',
    ogTitle: 'Leistungsverzeichnis für Hausmeister und Hausbetreuung: Muster und Turnus',
    h1: 'Leistungsverzeichnis für Hausmeister: <em>Muster und Turnus</em>',
    land: '<strong>Gilt für welches Land?</strong> Ein Leistungsverzeichnis ist Vertragssache, kein Gesetz schreibt ein bestimmtes Muster vor. Das gilt in <strong>Deutschland</strong>, <strong>Österreich</strong> und der <strong>Schweiz</strong> gleich. Länderunterschiede gibt es bei der Umlage auf die Mieter, siehe unten.',
    stand: 'Stand: Dezember 2026 · Lesezeit ca. 5 Minuten · Für Hausmeisterdienste, Hausbetreuung und Hausverwaltungen',
    lead: 'Was genau soll der Hausmeister tun, wie oft und bis wann? Das <strong>Leistungsverzeichnis</strong> beantwortet diese Fragen, bevor Streit entsteht. Es ist die Grundlage für den Preis, für die Kontrolle durch die Verwaltung und für den späteren Nachweis.',
    kurz: ['Je Position: <strong>Bereich, Leistung, Turnus</strong> und wenn nötig Zeitfenster und Umfang (Fläche, Anzahl).',
      'Messbar formulieren: „Treppenhaus nass wischen, wöchentlich“ statt „Treppenhaus sauber halten“.',
      'Sonderleistungen und Stundensatz extra aufführen, Winterdienst meist als eigene Position.',
      'Gleich mit vereinbaren, <strong>wie nachgewiesen wird</strong>, zum Beispiel monatlich als PDF mit Soll/Ist.'],
    body: `
      <h2>Wozu ein Leistungsverzeichnis?</h2>
      <p>Ohne Leistungsverzeichnis steht im Vertrag oft nur „Hausbetreuung inkl. Reinigung und Grünpflege“. Was das heißt, legt dann jeder anders aus: Der Eigentümer erwartet wöchentliches Fensterputzen, der Hausmeister denkt an zweimal im Jahr. Ein klares Verzeichnis macht aus der Erwartung eine Liste, die beide Seiten prüfen können.</p>
      <p>Für die Hausverwaltung ist es außerdem die Grundlage der Kontrolle: Nur wenn feststeht, wie oft das Treppenhaus gereinigt werden soll, lässt sich am Monatsende sagen, ob es gereinigt wurde. Genau das ist <strong>Soll/Ist</strong>.</p>

      <h2>Was in jede Position gehört</h2>
      <ul>
        <li><strong>Bereich:</strong> Treppenhaus, Keller, Außenanlage, Müllplatz, Spielplatz, Technikraum.</li>
        <li><strong>Leistung:</strong> ein Tätigkeitswort, das man prüfen kann: kehren, nass wischen, mähen, schneiden, kontrollieren, Tonnen bereitstellen.</li>
        <li><strong>Turnus:</strong> täglich, an bestimmten Wochentagen, alle 14 Tage, monatlich, saisonal oder nach Bedarf.</li>
        <li><strong>Zeitfenster</strong>, wenn es darauf ankommt: Mülltonnen am Abend vor der Abfuhr, Treppenhaus nicht während der Mittagsruhe.</li>
        <li><strong>Umfang:</strong> Fläche, Stockwerke, Anzahl der Tonnen, Länge der Hecke.</li>
        <li><strong>Was nicht dazugehört:</strong> etwa Reparaturen oder Grundreinigung, die extra beauftragt werden.</li>
      </ul>

      <h2>Muster: typische Positionen und Turnus</h2>
      <p>Die Tabelle zeigt übliche Beispiele. Was bei dir gilt, hängt von Objekt, Nutzung und Vertrag ab.</p>
      <table class="rg-table">
        <thead><tr><th>Bereich</th><th>Leistung</th><th>Typischer Turnus</th></tr></thead>
        <tbody>
          <tr><td>Treppenhaus</td><td>Stufen und Podeste kehren und nass wischen, Handläufe abwischen</td><td>wöchentlich, große Anlagen 2× wöchentlich</td></tr>
          <tr><td>Treppenhaus</td><td>Fenster, Glastüren und Briefkastenanlage reinigen</td><td>vierteljährlich bis halbjährlich</td></tr>
          <tr><td>Müllplatz</td><td>Tonnen zur Abfuhr bereitstellen und zurückstellen, Platz sauber halten</td><td>nach Abfuhrplan</td></tr>
          <tr><td>Gesamtes Objekt</td><td>Kontrollgang: Türen, Beleuchtung, Schäden, Verunreinigungen</td><td>wöchentlich</td></tr>
          <tr><td>Beleuchtung</td><td>Leuchtmittel in Allgemeinflächen prüfen und tauschen</td><td>monatlich</td></tr>
          <tr><td>Außenanlage</td><td>Wege, Zufahrt und Eingangsbereich kehren</td><td>wöchentlich</td></tr>
          <tr><td>Grünfläche</td><td>Rasen mähen, Schnittgut entsorgen</td><td>alle 14 Tage in der Saison</td></tr>
          <tr><td>Grünfläche</td><td>Hecke schneiden</td><td>1–2× im Jahr</td></tr>
          <tr><td>Außenanlage</td><td>Laub entfernen</td><td>im Herbst nach Bedarf</td></tr>
          <tr><td>Spielplatz</td><td>Sichtkontrolle der Geräte und des Sandes</td><td>wöchentlich</td></tr>
          <tr><td>Technik</td><td>Zählerstände ablesen</td><td>monatlich oder jährlich</td></tr>
        </tbody>
      </table>
      <p>Beim Heckenschnitt gilt in Deutschland: Vom 1. März bis 30. September sind nur schonende Form- und Pflegeschnitte erlaubt, starke Rückschnitte nicht (§ 39 Abs. 5 BNatSchG). Den Winterdienst führst du am besten als eigene Position mit eigenem Nachweis, mehr dazu bei <a href="https://dexware.app/winterdex/ratgeber-winterdienst-hausverwaltung.html">Winterdienst für Hausverwaltungen</a>.</p>

      <h2>So wird das Verzeichnis prüfbar</h2>
      <ul>
        <li><strong>Messbare Wörter</strong> statt „sauber halten“ oder „bei Bedarf pflegen“.</li>
        <li><strong>Ausfälle regeln:</strong> Was passiert an Feiertagen, bei Dauerregen oder zugeparkten Tonnen? Ein Satz im Vertrag erspart später Diskussionen.</li>
        <li><strong>Mängelweg festlegen:</strong> Wem meldet der Hausmeister einen kaputten Türschließer, und wie schnell?</li>
        <li><strong>Nachweis vereinbaren:</strong> etwa ein PDF je Monat mit allen Einsätzen und Soll/Ist je Leistung, oder ein Lese-Link für die Verwaltung.</li>
      </ul>

      <h2>Leistungsverzeichnis und Betriebskosten</h2>
      <p>In <strong>Deutschland</strong> dürfen Vermieter die Kosten für den Hauswart nur umlegen, soweit sie nicht Instandhaltung, Instandsetzung, Erneuerung, Schönheitsreparaturen oder Hausverwaltung betreffen (§ 2 Nr. 14 BetrKV). Ein Verzeichnis, das diese Arbeiten getrennt aufführt, macht die Abrechnung einfacher. Mehr dazu im Ratgeber <a href="ratgeber-hauswart-betriebskosten.html">Hauswartkosten in der Betriebskostenabrechnung</a>. In <strong>Österreich</strong> regelt das Mietrechtsgesetz die Betriebskosten und die Hausbetreuung (§§ 21 und 23 MRG).</p>

      <h2>Quellen</h2>
      <ul class="rg-quellen">
        <li>Deutschland: Betriebskostenverordnung (BetrKV) § 2 Nr. 14</li>
        <li>Deutschland: Bundesnaturschutzgesetz (BNatSchG) § 39 Abs. 5</li>
        <li>Österreich: Mietrechtsgesetz (MRG) §§ 21, 23</li>
      </ul>`,
    cta: ['Das Leistungsverzeichnis direkt in der App', '<b>ObjektDex</b> legt je Objekt die Leistungen mit Turnus an: täglich, an Wochentagen, alle 14 Tage bis jährlich oder nach Bedarf. Jeden Morgen zeigt „Heute“, was fällig ist, und am Monatsende entsteht das PDF mit Soll/Ist je Leistung für die Hausverwaltung.'],
    faq: [
      ['Ist ein Leistungsverzeichnis für den Hausmeister Pflicht?', 'Gesetzlich nicht. Es ist Teil des Vertrags zwischen Auftraggeber und Hausmeisterdienst. Ohne Verzeichnis ist aber kaum zu klären, was geschuldet ist und ob es erbracht wurde.'],
      ['Wie genau muss das Leistungsverzeichnis sein?', 'So genau, dass ein Dritter prüfen kann, ob die Leistung erbracht wurde: Bereich, Tätigkeit, Turnus und wenn nötig Zeitfenster und Umfang.'],
      ['Wer erstellt das Leistungsverzeichnis?', 'Meist die Hausverwaltung oder der Eigentümer als Teil der Ausschreibung. Viele Hausmeisterdienste bringen ein eigenes Muster mit, das dann angepasst wird.'],
      ['Wie prüft die Verwaltung, ob alles erledigt wurde?', 'Mit einem Nachweis je Einsatz und einer Monatsübersicht Soll/Ist: wie oft war die Leistung vereinbart, wie oft wurde sie erbracht. Fehlende Termine sollten einen Grund haben, etwa „Rasen zu nass“.'],
    ],
    weiter: [['ratgeber-leistungsnachweis-hausbetreuung.html', 'Leistungsnachweis für Hausbetreuung', 'Was hineingehört'], ['ratgeber-hauswart-betriebskosten.html', 'Hauswartkosten und Betriebskosten', 'Was umgelegt werden darf'], ['ratgeber-treppenhausreinigung-nachweis.html', 'Treppenhausreinigung nachweisen', 'Reinigungsplan und Nachweis'], ['leistungsnachweis-online.html', 'Leistungsnachweis online', 'Gratis ausfüllen, als PDF speichern']],
    hinweis: 'Dieser Ratgeber gibt einen allgemeinen Überblick (Stand 12/2026) und ersetzt keine Rechtsberatung. Die Turnus-Angaben sind Beispiele; maßgeblich ist der Vertrag.',
  },
  {
    datei: 'ratgeber-unkraut-gehweg-entfernen.html', crumb: 'Unkraut auf dem Gehweg', kampagne: 'unkraut-gehweg',
    title: 'Unkraut auf dem Gehweg: wer muss es entfernen? | ObjektDex',
    desc: 'Unkraut auf Gehweg und Bürgersteig: wer laut Satzung reinigen muss, warum Unkrautvernichter auf Pflaster in Deutschland verboten sind, Methoden und Nachweis.',
    ogTitle: 'Unkraut auf Gehweg und Bürgersteig: Pflicht, Verbot und Nachweis',
    h1: 'Unkraut auf dem Gehweg: <em>Wer muss es entfernen?</em>',
    land: '<strong>Gilt für welches Land?</strong> In <strong>Deutschland</strong> regelt die Straßenreinigungssatzung der Gemeinde, ob Anlieger den Gehweg reinigen müssen; das Verbot von Unkrautvernichtern auf Pflaster steht im Pflanzenschutzgesetz. In <strong>Österreich</strong> verpflichtet § 93 StVO Eigentümer im Ortsgebiet, Gehsteige von Verunreinigungen zu säubern; Details regeln Gemeinden und Länder. Frag im Zweifel bei deiner Gemeinde nach.',
    stand: 'Stand: Dezember 2026 · Lesezeit ca. 4 Minuten · Für Eigentümer, Hausbetreuung, Hausverwaltungen und Mieter',
    lead: 'Zwischen den Gehwegplatten wächst es, der Rinnstein wird grün. Wer muss das <strong>Unkraut auf dem Gehweg</strong> entfernen, was ist dabei erlaubt, und wie zeigst du später, dass es erledigt wurde?',
    kurz: ['Zuständig ist meist der <strong>Anlieger</strong>, wenn die Gemeinde die Gehwegreinigung per Satzung überträgt.',
      'In Deutschland dürfen <strong>Unkrautvernichter auf Pflaster und Wegen nicht</strong> eingesetzt werden (§ 12 Abs. 2 PflSchG).',
      'Erlaubt sind mechanische und thermische Methoden: Fugenkratzer, Bürste, Heißwasser, Abflammen mit Vorsicht.',
      'Wer das für andere erledigt, hält es als <strong>Leistung mit Turnus</strong> fest, am besten mit Foto.'],
    body: `
      <h2>Wer ist zuständig?</h2>
      <p>Für öffentliche Gehwege ist zunächst die Gemeinde verantwortlich. In <strong>Deutschland</strong> übertragen viele Gemeinden die Reinigung der Gehwege aber mit ihrer <strong>Straßenreinigungssatzung</strong> auf die Eigentümer der angrenzenden Grundstücke. Viele dieser Satzungen nennen ausdrücklich auch Wildkraut oder Unkraut auf dem Gehweg und im Rinnstein. Was genau bei dir gilt, steht in der Satzung deiner Gemeinde.</p>
      <p>In <strong>Österreich</strong> verpflichtet § 93 StVO Eigentümer von Liegenschaften im Ortsgebiet, Gehsteige und Gehwege entlang ihrer Liegenschaft von Verunreinigungen zu säubern. Was darüber hinaus für Bewuchs gilt, regeln Gemeinden und Länder unterschiedlich.</p>
      <p><strong>Mieter</strong> müssen nur ran, wenn Mietvertrag oder Hausordnung die Gehwegreinigung wirksam auf sie übertragen. Oft übernimmt das ein Hausmeisterdienst, die Kosten landen dann in der Betriebskostenabrechnung.</p>

      <h2>Unkrautvernichter: auf Pflaster verboten</h2>
      <p>In Deutschland dürfen Pflanzenschutzmittel auf befestigten Flächen wie Gehwegen, Hofeinfahrten und Pflaster nicht angewendet werden, außer mit einer Genehmigung der zuständigen Behörde (§ 12 Abs. 2 PflSchG). Der Grund: Von versiegelten Flächen gelangen die Mittel schnell in Kanal und Gewässer. Verstöße können mit einem Bußgeld von bis zu 50.000 Euro geahndet werden (§ 68 PflSchG).</p>
      <p>Von Hausmitteln wie Salz oder Essig raten Behörden ebenfalls ab. Sie schaden Boden und Pflanzen am Wegrand, und wer sie gezielt gegen Unkraut auf Pflaster einsetzt, riskiert ebenfalls Ärger.</p>

      <h2>Diese Methoden sind erlaubt</h2>
      <table class="rg-table">
        <thead><tr><th>Methode</th><th>Gut für</th><th>Zu beachten</th></tr></thead>
        <tbody>
          <tr><td>Fugenkratzer, Fugenmesser</td><td>kleine Flächen, einzelne Fugen</td><td>mühsam, Wurzeln bleiben oft</td></tr>
          <tr><td>Wildkrautbürste (Maschine)</td><td>lange Gehwege, Parkplätze</td><td>Splitt und Sand danach wegkehren</td></tr>
          <tr><td>Heißwasser oder Heißschaum</td><td>größere Flächen, gründlich</td><td>Gerät nötig, mehrere Durchgänge pro Saison</td></tr>
          <tr><td>Abflammgerät</td><td>Fugen ohne angrenzendes Grün</td><td>nicht bei Trockenheit, Brandgefahr an Hecken und Mülltonnen</td></tr>
          <tr><td>Fugen neu verfüllen</td><td>dauerhaft weniger Bewuchs</td><td>einmaliger Aufwand, eventuell mit Fugenmörtel</td></tr>
        </tbody>
      </table>
      <p>In der Wachstumszeit von etwa April bis Oktober reicht bei den meisten Objekten eine Kontrolle alle vier bis sechs Wochen. Regelmäßig entfernt, bleibt der Aufwand klein.</p>

      <h2>Nachweis: zeigen, dass es erledigt wurde</h2>
      <p>Wer die Gehwegreinigung für Eigentümer oder Verwaltung übernimmt, sollte sie wie jede andere Leistung festhalten: Datum, Objekt, was gemacht wurde und ein Foto vorher und nachher. Kommt eine Beschwerde der Gemeinde oder eine Rückfrage zur Abrechnung, liegt die Antwort schon vor. Wie Laub auf dem Gehweg behandelt wird, steht im Ratgeber <a href="ratgeber-gehweg-reinigen-laub.html">Laub auf dem Gehweg</a>.</p>

      <h2>Quellen</h2>
      <ul class="rg-quellen">
        <li>Deutschland: Pflanzenschutzgesetz (PflSchG) § 12 Abs. 2, § 68</li>
        <li>Deutschland: Straßenreinigungssatzung der jeweiligen Gemeinde</li>
        <li>Österreich: Straßenverkehrsordnung (StVO) § 93</li>
      </ul>`,
    cta: ['Gehweg und Außenanlage mit Turnus belegen', '<b>ObjektDex</b> legt „Kehren“ oder „Unkraut Gehweg“ als Leistung mit Turnus an. Am Objekt ein Tipp, Foto dazu, Uhrzeit und Standort kommen automatisch dazu. Am Monatsende zeigt das PDF, wie oft es erledigt wurde.'],
    faq: [
      ['Muss ich als Mieter Unkraut auf dem Gehweg entfernen?', 'Nur wenn Mietvertrag oder Hausordnung dir die Gehwegreinigung wirksam übertragen. Sonst ist der Eigentümer zuständig, der oft einen Hausmeisterdienst beauftragt.'],
      ['Darf ich Unkrautvernichter auf dem Gehweg verwenden?', 'In Deutschland nein: Auf befestigten Flächen wie Gehwegen und Pflaster dürfen Pflanzenschutzmittel nur mit Genehmigung der Behörde eingesetzt werden (§ 12 Abs. 2 PflSchG). Verstöße können mit bis zu 50.000 Euro Bußgeld geahndet werden.'],
      ['Wie oft muss Unkraut auf dem Gehweg entfernt werden?', 'Feste Fristen nennen manche Satzungen, oft heißt es nur „regelmäßig“ oder „nach Bedarf“. In der Wachstumszeit hat sich eine Kontrolle alle vier bis sechs Wochen bewährt.'],
      ['Sind Essig oder Salz eine Alternative?', 'Nein. Behörden raten davon ab, weil sie Boden und Pflanzen schaden. Besser sind Fugenkratzer, Bürsten oder Heißwasser.'],
    ],
    weiter: [['ratgeber-gehweg-reinigen-laub.html', 'Laub auf dem Gehweg', 'Pflicht und Nachweis im Herbst'], ['ratgeber-gruenpflege-dokumentieren.html', 'Grünpflege dokumentieren', 'Mähen, Hecke und Laub'], ['ratgeber-leistungsverzeichnis-hausmeister.html', 'Leistungsverzeichnis Hausmeister', 'Muster und Turnus'], ['leistungsnachweis-online.html', 'Leistungsnachweis online', 'Gratis ausfüllen, als PDF speichern']],
    hinweis: 'Dieser Ratgeber gibt einen allgemeinen Überblick (Stand 12/2026) und ersetzt keine Rechtsberatung. Maßgeblich sind die Satzung deiner Gemeinde und die geltenden Gesetze.',
  },
  {
    datei: 'ratgeber-hauswart-betriebskosten.html', crumb: 'Hauswartkosten', kampagne: 'hauswart-betriebskosten',
    title: 'Hauswartkosten in der Betriebskostenabrechnung | ObjektDex',
    desc: 'Hauswartkosten umlegen: was nach § 2 Nr. 14 BetrKV umlagefähig ist, was herausgerechnet wird und wie ein Leistungsnachweis bei Rückfragen der Mieter hilft.',
    ogTitle: 'Hauswartkosten in der Betriebskostenabrechnung: was umlagefähig ist',
    h1: 'Hauswartkosten in der Betriebskosten&shy;abrechnung: <em>Was umlagefähig ist</em>',
    land: '<strong>Gilt für welches Land?</strong> Dieser Ratgeber beschreibt die Regeln in <strong>Deutschland</strong> (Betriebskostenverordnung, BGB). In <strong>Österreich</strong> regelt das Mietrechtsgesetz Betriebskosten und Hausbetreuung (§§ 21 und 23 MRG), in der <strong>Schweiz</strong> gelten die Nebenkosten-Regeln des OR.',
    stand: 'Stand: Dezember 2026 · Lesezeit ca. 5 Minuten · Für Hausverwaltungen, Vermieter und Hausmeisterdienste',
    lead: 'Die Kosten für den Hausmeister gehören zu den Posten, über die in der Betriebskostenabrechnung am häufigsten gestritten wird. Was darf auf die Mieter umgelegt werden, was nicht, und wie hilft ein <strong>Leistungsnachweis</strong>, wenn ein Mieter fragt, ob überhaupt jemand da war?',
    kurz: ['Umlagefähig sind die Kosten für den Hauswart nach <strong>§ 2 Nr. 14 BetrKV</strong>, aber nicht für Instandhaltung, Reparaturen oder Verwaltung.',
      'Was der Hauswart selbst erledigt, etwa Treppenhausreinigung oder Gartenpflege, darf <strong>nicht zusätzlich</strong> unter Gebäudereinigung oder Gartenpflege abgerechnet werden.',
      'Mieter dürfen die <strong>Belege einsehen</strong>, und es gilt das Gebot der Wirtschaftlichkeit (§ 556 Abs. 3 BGB).',
      'Ein Leistungsnachweis mit Soll/Ist beantwortet die Frage „Wurde das überhaupt gemacht?“.'],
    body: `
      <h2>Was zu den Hauswartkosten zählt</h2>
      <p>Nach § 2 Nr. 14 BetrKV gehören zu den Kosten für den Hauswart die Vergütung, die Sozialbeiträge und alle geldwerten Leistungen, die der Eigentümer dem Hauswart für seine Arbeit gewährt. Ob der Hauswart angestellt ist oder ein Hausmeisterdienst beauftragt wird, ändert daran grundsätzlich nichts.</p>
      <p>Nicht umlagefähig ist der Teil, der <strong>Instandhaltung, Instandsetzung, Erneuerung, Schönheitsreparaturen oder die Hausverwaltung</strong> betrifft. Tauscht der Hausmeister einen defekten Türschließer oder kümmert er sich um Wohnungsübergaben, gehört dieser Anteil nicht in die Betriebskosten.</p>

      <h2>Keine doppelte Abrechnung</h2>
      <p>Erledigt der Hauswart Arbeiten, die in der Betriebskostenverordnung eigene Nummern haben, etwa Gebäudereinigung (Nr. 9), Gartenpflege (Nr. 10) oder Straßenreinigung (Nr. 8), dürfen dafür nicht zusätzlich Kosten unter diesen Nummern angesetzt werden. Das schreibt § 2 Nr. 14 BetrKV ausdrücklich vor. In der Abrechnung muss also klar sein, wer welche Leistung erbracht hat.</p>

      <h2>Typische Streitpunkte</h2>
      <table class="rg-table">
        <thead><tr><th>Streitpunkt</th><th>Worum es geht</th><th>Was hilft</th></tr></thead>
        <tbody>
          <tr><td>Reparaturanteil</td><td>Mieter bezweifeln, dass der Hausmeister nur umlagefähige Arbeiten erledigt</td><td>Leistungsverzeichnis, das Reparaturen getrennt aufführt</td></tr>
          <tr><td>Doppelte Posten</td><td>Treppenhausreinigung unter Hauswart und unter Gebäudereinigung</td><td>klare Zuordnung je Leistung</td></tr>
          <tr><td>Leistung nicht erbracht</td><td>„Hier war monatelang keiner“</td><td>Einsätze mit Datum, Uhrzeit und Foto, Soll/Ist je Monat</td></tr>
          <tr><td>Zu teuer</td><td>Kosten deutlich über ortsüblichem Niveau</td><td>Vergleichsangebote, nachvollziehbarer Umfang</td></tr>
        </tbody>
      </table>

      <h2>Belegeinsicht und Wirtschaftlichkeit</h2>
      <p>Mieter haben das Recht, die Belege zur Abrechnung einzusehen. Und Vermieter müssen bei den Betriebskosten den Grundsatz der Wirtschaftlichkeit beachten (§ 556 Abs. 3 BGB). Die Abrechnung muss dem Mieter spätestens zwölf Monate nach Ende des Abrechnungszeitraums zugehen.</p>
      <p>Spätestens bei der Belegeinsicht hilft es, wenn neben Vertrag und Rechnung auch ein <strong>Leistungsnachweis</strong> vorliegt: je Einsatz Objekt, Datum, Uhrzeit, erledigte Leistungen und Person, dazu je Monat Soll/Ist. Was in einen solchen Nachweis gehört, steht im Ratgeber <a href="ratgeber-leistungsnachweis-hausbetreuung.html">Leistungsnachweis für Hausbetreuung</a>.</p>

      <h2>Tipps für Verwaltungen</h2>
      <ul>
        <li>Mit dem Hausmeisterdienst ein <a href="ratgeber-leistungsverzeichnis-hausmeister.html">Leistungsverzeichnis</a> vereinbaren, das umlagefähige Arbeiten und Reparaturen trennt.</li>
        <li>Reparaturen und Sonderleistungen gesondert in Rechnung stellen lassen.</li>
        <li>Monatlich einen Nachweis mit Soll/Ist anfordern und ablegen, nicht erst bei der Abrechnung.</li>
        <li>Rückfragen von Mietern mit konkreten Einsätzen beantworten statt mit der Gesamtrechnung.</li>
      </ul>

      <h2>Quellen</h2>
      <ul class="rg-quellen">
        <li>Deutschland: Betriebskostenverordnung (BetrKV) § 2 Nr. 8, 9, 10, 14</li>
        <li>Deutschland: Bürgerliches Gesetzbuch (BGB) § 556 Abs. 3</li>
        <li>Österreich: Mietrechtsgesetz (MRG) §§ 21, 23</li>
      </ul>`,
    cta: ['Der Nachweis zur Abrechnung, Monat für Monat', '<b>ObjektDex</b> hält jeden Einsatz mit Uhrzeit, Standort, erledigten Leistungen und Foto fest. Am Monatsende gibt es das PDF mit Soll/Ist je Leistung, mit Pro auch als Lese-Link für die Verwaltung. Gespeicherte Einsätze lassen sich nur sichtbar stornieren.'],
    faq: [
      ['Sind Hausmeisterkosten auf Mieter umlegbar?', 'In Deutschland ja, nach § 2 Nr. 14 BetrKV, wenn das im Mietvertrag vereinbart ist. Ausgenommen ist der Anteil für Instandhaltung, Instandsetzung, Erneuerung, Schönheitsreparaturen und Hausverwaltung.'],
      ['Darf der Vermieter Hausmeister und Treppenhausreinigung getrennt abrechnen?', 'Nur, wenn die Treppenhausreinigung nicht vom Hausmeister erledigt wird. Soweit der Hauswart die Reinigung übernimmt, dürfen dafür keine zusätzlichen Kosten unter Gebäudereinigung angesetzt werden.'],
      ['Kann ein Mieter Nachweise über die Hausmeistertätigkeit verlangen?', 'Mieter dürfen die Belege zur Betriebskostenabrechnung einsehen. Ein Leistungsnachweis mit Einsätzen und Soll/Ist macht es leichter, die Frage zu beantworten, ob die Leistungen erbracht wurden.'],
      ['Wie wird der Reparaturanteil herausgerechnet?', 'Am einfachsten, indem Reparaturen gar nicht erst in der Hauswart-Pauschale stecken, sondern gesondert beauftragt und abgerechnet werden. Sonst muss der Anteil nachvollziehbar abgezogen werden.'],
    ],
    weiter: [['ratgeber-leistungsnachweis-hausbetreuung.html', 'Leistungsnachweis für Hausbetreuung', 'Was hineingehört'], ['ratgeber-leistungsverzeichnis-hausmeister.html', 'Leistungsverzeichnis Hausmeister', 'Muster und Turnus'], ['ratgeber-treppenhausreinigung-nachweis.html', 'Treppenhausreinigung nachweisen', 'Reinigungsplan und Nachweis'], ['https://dexware.app/winterdex/ratgeber-winterdienst-hausverwaltung.html', 'Winterdienst für Hausverwaltungen', 'Pflichten und Nachweis im Winter']],
    hinweis: 'Dieser Ratgeber gibt einen allgemeinen Überblick über die Rechtslage in Deutschland (Stand 12/2026) und ersetzt keine Rechtsberatung. Maßgeblich sind Mietvertrag und die geltenden Gesetze.',
  },
];

// ---- Bausteine aus der Vorlage --------------------------------------------------------------------------------------------
const KOPF0 = VORLAGE.slice(0, VORLAGE.indexOf('</head>'));
const BODY = VORLAGE.slice(VORLAGE.indexOf('</head>'));
const SEITENKOPF0 = BODY.slice(0, BODY.indexOf('<main>'));
const FUSS = BODY.slice(BODY.indexOf('</main>'));

for (const S of SEITEN) {
  const URL_ = BASE + S.datei;
  let kopf = KOPF0;
  const setz = (re, neu) => { if (!re.test(kopf)) throw new Error('Vorlage: ' + re); kopf = kopf.replace(re, neu); };
  setz(/<title>[^<]*<\/title>/, `<title>${S.title}</title>`);
  setz(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${S.desc}" />`);
  setz(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${URL_}" />`);
  setz(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${S.ogTitle}" />`);
  setz(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${S.desc}" />`);
  setz(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${URL_}" />`);
  setz(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${S.ogTitle}" />`);
  setz(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${S.desc}" />`);
  // Strukturdaten der Vorlage durch eigene ersetzen (an derselben Stelle)
  const ldAlt = kopf.match(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || [];
  if (ldAlt.length !== 3) throw new Error('Vorlage: 3 Strukturdaten erwartet');
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: strip(S.h1), description: S.desc, inLanguage: 'de', datePublished: '2026-12-19', dateModified: '2026-12-19',
      author: { '@type': 'Organization', name: 'Dexware', url: 'https://dexware.app/' }, publisher: { '@type': 'Organization', name: 'Dexware', url: 'https://dexware.app/' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': URL_ } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ObjektDex', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Ratgeber', item: 'https://dexware.app/ratgeber.html' },
      { '@type': 'ListItem', position: 3, name: S.crumb, item: URL_ }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: S.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
  ];
  ldAlt.forEach((alt, i) => { kopf = kopf.replace(alt, `\n  <script type="application/ld+json">${json(ld[i])}</script>`); });

  const seitenkopf = SEITENKOPF0.replace(/utm_campaign%3Dleistungsnachweis-hausbetreuung/, `utm_campaign%3D${S.kampagne}`);
  if (seitenkopf === SEITENKOPF0) throw new Error('Vorlage: Kampagne im Seitenkopf nicht gefunden');
  const main = `<main>
    <div class="wrap rg">
      <p class="rg-crumb"><a href="index.html">Start</a> › Ratgeber › ${S.crumb}</p>
      <p class="rg-kicker">Ratgeber</p>
      <h1>${S.h1}</h1>
      <p class="ki-hinweis" style="margin:10px 0 22px;color:inherit;font-size:15.5px;line-height:1.5">Mit KI erstellt. Die <a href="#quellen">Quellen</a> stehen weiter unten auf der Seite.</p>
      <p class="land-hinweis" ${KASTEN}>${S.land}</p>
      <p class="rg-stand">${S.stand}</p>
      <p class="rg-lead">${S.lead}</p>

      <div class="rg-kurz"><b>Die Antwort in Kürze</b>
  <ul>
${S.kurz.map((k) => `    <li>${k}</li>`).join('\n')}
  </ul>
</div>
${S.body.replace('<h2>Quellen</h2>', '<h2 id="quellen">Quellen</h2>')}

      <p class="rg-tipp" style="margin:22px 0;padding:14px 18px;border:1px solid var(--border);border-radius:14px"><strong>Gratis-Werkzeug:</strong> Den <a href="leistungsnachweis-online.html" class="ln-online">Leistungsnachweis online ausfüllen</a> und als PDF speichern, ohne Konto.</p>

      <div class="rg-cta">
        <h3>${S.cta[0]}</h3>
        <p>${S.cta[1]}</p>
        <a class="btn" href="index.html">ObjektDex ansehen</a>
      </div>

      <h2>Häufige Fragen</h2>
      <div class="rg-faq">
${S.faq.map(([q, a]) => `        <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
      </div>

      <h2>Weiterlesen</h2>
<div class="rg-weiter">
${S.weiter.map(([h, t, s]) => `  <a href="${h}">${t}<span>${s}</span></a>`).join('\n')}
</div>

      <p class="rg-hinweis">${S.hinweis}</p>
    </div>
  `;
  const html = kopf + seitenkopf + main + FUSS;
  const sichtbar = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
  for (const w of ['rechtssicher', 'gerichtsfest', 'lückenlos', 'prüffest', 'prüfsicher', 'Haftungsnachweis', 'abgesichert', 'garantiert', 'fälschungssicher', 'gesetzlich gefordert'])
    if (new RegExp(w, 'i').test(sichtbar)) throw new Error(`${S.datei}: verbotenes Wort „${w}“`);
  if (S.title.length > 62 || S.desc.length > 160) console.warn(`${S.datei}: Titel ${S.title.length}, Beschreibung ${S.desc.length}`);
  fs.writeFileSync(path.join(ROOT, S.datei), html);
  console.log('wrote', S.datei, `(Titel ${S.title.length}, Beschreibung ${S.desc.length})`);
}
module.exports = SEITEN;
