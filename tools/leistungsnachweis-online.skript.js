    (function () {
      'use strict';
      var KEY = 'objektdex.leistungsnachweis.v1';
      var $ = function (id) { return document.getElementById(id); };
      var speicherOk = true;
      var stand = { kopf: {}, eintraege: [], name: '' };
      try {
        var roh = window.localStorage.getItem(KEY);
        if (roh) {
          var s = JSON.parse(roh);
          if (s && typeof s === 'object') {
            stand.kopf = s.kopf && typeof s.kopf === 'object' ? s.kopf : {};
            stand.eintraege = Array.isArray(s.eintraege) ? s.eintraege.filter(function (e) { return e && typeof e === 'object'; }) : [];
            stand.name = typeof s.name === 'string' ? s.name : '';
          }
        }
      } catch (e) { speicherOk = false; }
      function sichern() {
        if (!speicherOk) return;
        try { window.localStorage.setItem(KEY, JSON.stringify(stand)); } catch (e) { speicherOk = false; speicherHinweis(); }
      }
      function speicherHinweis() {
        if (speicherOk) return;
        var p = $('a-speicher');
        p.textContent = 'Dein Browser lässt gerade kein Speichern zu (z. B. privates Fenster). Sichere den Nachweis vor dem Schließen als PDF.';
        p.style.color = '#E25555';
      }
      function zwei(n) { return (n < 10 ? '0' : '') + n; }
      // Datum immer aus der Ortszeit (nie toISOString: UTC wäre nachts der falsche Tag)
      function heute() { var d = new Date(); return d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate()); }
      function jetzt() { var d = new Date(); return zwei(d.getHours()) + ':' + zwei(d.getMinutes()); }
      var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
      function zeitraumVorschlag() { var d = new Date(); return MONATE[d.getMonth()] + ' ' + d.getFullYear(); }
      function datumDe(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? m[3] + '.' + m[2] + '.' + m[1] : ''; }
      function txt(v) { return v == null ? '' : String(v); }
      function esc(v) { return txt(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
      function minuten(e) {
        var a = /^(\d{2}):(\d{2})$/.exec(txt(e.von)), b = /^(\d{2}):(\d{2})$/.exec(txt(e.bis));
        if (!a || !b) return null;
        var d = (+b[1] * 60 + +b[2]) - (+a[1] * 60 + +a[2]);
        if (d < 0) d += 24 * 60; // über Mitternacht
        return d;
      }
      function dauerText(m) { if (m == null) return ''; var h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; }
      function sortiert() { return stand.eintraege.slice().sort(function (a, b) { var x = txt(a.datum) + txt(a.von), y = txt(b.datum) + txt(b.von); return x < y ? -1 : x > y ? 1 : 0; }); }

      // Kopf (Objekt)
      var kopfFelder = document.querySelectorAll('#t-kopf [data-k]');
      if (!stand.kopf.zeitraum) stand.kopf.zeitraum = zeitraumVorschlag();
      Array.prototype.forEach.call(kopfFelder, function (el) {
        el.value = txt(stand.kopf[el.getAttribute('data-k')]);
        el.addEventListener('input', function () { stand.kopf[el.getAttribute('data-k')] = el.value; sichern(); zeichnen(); });
      });

      function zeichnen() {
        var k = stand.kopf;
        $('p-sub').textContent = (txt(k.zeitraum) || 'Zeitraum ____') + ' · Stand ' + datumDe(heute());
        $('p-objekt').textContent = txt(k.objekt);
        $('p-betrieb').textContent = txt(k.betrieb);
        $('p-auftrag').textContent = txt(k.auftraggeber);
        $('p-zeitraum').textContent = txt(k.zeitraum);
        var liste = sortiert(), html = '', zaehler = {}, reihe = [], gesamt = 0, mitDauer = 0;
        if (!liste.length) html = '<tr><td class="leer" colspan="8">Noch keine Einsätze. Trag oben den ersten ein.</td></tr>';
        liste.forEach(function (e) {
          var l = Array.isArray(e.leistungen) ? e.leistungen : [];
          l.forEach(function (n) { if (!(n in zaehler)) { zaehler[n] = 0; reihe.push(n); } zaehler[n]++; });
          var m = minuten(e); if (m != null) { gesamt += m; mitDauer++; }
          html += '<tr><td>' + esc(datumDe(e.datum)) + '</td><td>' + esc(e.von) + '</td><td>' + esc(e.bis) + '</td><td>' + esc(dauerText(m)) +
            '</td><td>' + esc(l.join(', ')) + '</td><td>' + esc(e.name) + '</td><td>' + esc(e.notiz) +
            '</td><td class="weg"><button type="button" data-weg="' + esc(e.id) + '" aria-label="Einsatz vom ' + esc(datumDe(e.datum)) + ' ' + esc(e.von) + ' löschen" title="Löschen">✕</button></td></tr>';
        });
        $('p-zeilen').innerHTML = html;
        var s = '';
        reihe.forEach(function (n) { s += '<tr><td>' + esc(n) + '</td><td>' + zaehler[n] + '×</td></tr>'; });
        if (liste.length) s += '<tr><td><b>Einsätze gesamt</b></td><td><b>' + liste.length + '</b>' + (mitDauer ? ' · ' + esc(dauerText(gesamt)) + (mitDauer < liste.length ? ' (' + mitDauer + ' mit Ende)' : '') : '') + '</td></tr>';
        $('p-summe').innerHTML = s || '<tr><td class="leer" colspan="2">–</td></tr>';
      }

      // Einsatz eintragen
      var f = $('t-einsatz'), meld = $('e-meld');
      function felderZuruecksetzen() {
        $('e-datum').value = heute(); $('e-von').value = jetzt(); $('e-bis').value = '';
        $('e-weitere').value = ''; $('e-notiz').value = '';
        Array.prototype.forEach.call(document.querySelectorAll('input[name="leistung"]'), function (c) { c.checked = false; });
        if (stand.name && !$('e-name').value) $('e-name').value = stand.name;
      }
      function melden(el, t, art) { el.textContent = t; el.className = 'tmeld' + (art ? ' ' + art : ''); }
      $('e-jetzt').addEventListener('click', function () {
        $('e-datum').value = heute();
        if ($('e-von').value && !$('e-bis').value) $('e-bis').value = jetzt(); else $('e-von').value = jetzt();
      });
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var l = [];
        Array.prototype.forEach.call(document.querySelectorAll('input[name="leistung"]:checked'), function (c) { l.push(c.value); });
        var w = $('e-weitere').value.trim(); if (w) l.push(w);
        var e = {
          id: 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          datum: $('e-datum').value, von: $('e-von').value, bis: $('e-bis').value, leistungen: l,
          name: $('e-name').value.trim(), notiz: $('e-notiz').value.trim()
        };
        var fehlt = [];
        if (!/^\d{4}-\d{2}-\d{2}$/.test(e.datum)) fehlt.push('Datum');
        if (!/^\d{2}:\d{2}$/.test(e.von)) fehlt.push('Beginn');
        if (!l.length) fehlt.push('mindestens eine Leistung');
        if (!e.name) fehlt.push('Name');
        if (fehlt.length) { melden(meld, 'Bitte noch ausfüllen: ' + fehlt.join(', ') + '.', 'fehler'); return; }
        if (e.bis && !/^\d{2}:\d{2}$/.test(e.bis)) e.bis = '';
        stand.eintraege.push(e);
        stand.name = e.name;
        sichern(); zeichnen(); felderZuruecksetzen();
        melden(meld, 'Eingetragen: ' + datumDe(e.datum) + ', ' + e.von + ' Uhr, ' + l.join(', ') + '.', 'ok');
      });

      // Löschen mit Rückgängig
      var aMeld = $('a-meld'), zuletzt = null, zuletztTimer = null;
      $('p-zeilen').addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('button[data-weg]') : null;
        if (!b) return;
        var id = b.getAttribute('data-weg'), i = -1;
        stand.eintraege.forEach(function (e, j) { if (e.id === id) i = j; });
        if (i < 0) return;
        zuletzt = stand.eintraege.splice(i, 1);
        sichern(); zeichnen();
        aMeld.className = 'tmeld';
        aMeld.innerHTML = 'Einsatz gelöscht. <button type="button" id="a-undo">Rückgängig</button>';
        clearTimeout(zuletztTimer);
        zuletztTimer = setTimeout(function () { zuletzt = null; aMeld.textContent = ''; }, 8000);
      });
      aMeld.addEventListener('click', function (ev) {
        if (!ev.target || ev.target.id !== 'a-undo' || !zuletzt) return;
        stand.eintraege = stand.eintraege.concat(zuletzt); zuletzt = null;
        sichern(); zeichnen(); melden(aMeld, 'Wiederhergestellt.', 'ok');
      });

      // Alle löschen: zweimal tippen (kein Browser-Dialog)
      var leeren = $('a-leeren'), scharfTimer = null;
      leeren.addEventListener('click', function () {
        if (!stand.eintraege.length) { melden(aMeld, 'Es gibt noch keine Einsätze.', ''); return; }
        if (!leeren.classList.contains('scharf')) {
          leeren.classList.add('scharf'); leeren.textContent = 'Wirklich alle ' + stand.eintraege.length + ' löschen?';
          clearTimeout(scharfTimer);
          scharfTimer = setTimeout(function () { leeren.classList.remove('scharf'); leeren.textContent = 'Alle Einsätze löschen'; }, 5000);
          return;
        }
        clearTimeout(scharfTimer);
        zuletzt = stand.eintraege; stand.eintraege = [];
        leeren.classList.remove('scharf'); leeren.textContent = 'Alle Einsätze löschen';
        sichern(); zeichnen();
        aMeld.className = 'tmeld';
        aMeld.innerHTML = 'Alle Einsätze gelöscht. <button type="button" id="a-undo">Rückgängig</button>';
        clearTimeout(zuletztTimer);
        zuletztTimer = setTimeout(function () { zuletzt = null; aMeld.textContent = ''; }, 10000);
      });

      // PDF / Drucken: Dateiname über den Seitentitel
      var titelAlt = document.title;
      function dateiName() { var o = txt(stand.kopf.objekt).replace(/[^\wäöüÄÖÜß -]+/g, '').trim().slice(0, 40); return 'Leistungsnachweis' + (o ? ' ' + o : '') + ' ' + datumDe(heute()); }
      $('a-pdf').addEventListener('click', function () {
        if (!stand.eintraege.length) { melden(aMeld, 'Trag zuerst einen Einsatz ein.', 'fehler'); return; }
        document.title = dateiName();
        window.print();
      });
      window.addEventListener('afterprint', function () { document.title = titelAlt; });

      // CSV (Semikolon + BOM, damit Excel Umlaute und Spalten richtig liest)
      $('a-csv').addEventListener('click', function () {
        if (!stand.eintraege.length) { melden(aMeld, 'Trag zuerst einen Einsatz ein.', 'fehler'); return; }
        var q = function (v) { var s = txt(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
        var k = stand.kopf, zeilen = [
          ['Objekt', k.objekt], ['Ausführender Betrieb', k.betrieb], ['Auftraggeber', k.auftraggeber], ['Zeitraum', k.zeitraum], [],
          ['Datum', 'Beginn', 'Ende', 'Dauer (min)', 'Erledigte Leistungen', 'Name', 'Bemerkung / Mangel']
        ];
        sortiert().forEach(function (e) { var m = minuten(e); zeilen.push([datumDe(e.datum), e.von, e.bis, m == null ? '' : String(m), (e.leistungen || []).join(', '), e.name, e.notiz]); });
        var csv = '\ufeff' + zeilen.map(function (r) { return r.map(q).join(';'); }).join('\r\n');
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        a.download = dateiName().replace(/\s+/g, '-') + '.csv';
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        melden(aMeld, 'Tabelle heruntergeladen.', 'ok');
      });

      speicherHinweis();
      felderZuruecksetzen();
      zeichnen();
    })();
