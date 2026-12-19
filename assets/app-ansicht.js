/* Ansicht für die ObjektDex-App auf iPhone und iPad (Vorbild: WinterDex assets/app-ansicht.js).
   Die App öffnet unsere Seiten mit „?app=ios“. Dann zeigen Rechtstexte und Hilfe nur ihren Inhalt: ohne Kauf über andere
   Wege, ohne andere Läden, ohne Pakete mit anderen Apps und ohne Weg zur Startseite. Die Kennung wandert beim Weiterklicken mit.
   Ohne Kennung lädt keine Seite diese Datei (siehe die eine Zeile im <head>). Nichts wird gespeichert, kein Cookie.
   Rechtstexte: Es wird nur ausgeblendet, nie umgeschrieben; oben steht dann ein Hinweis auf die vollständige Fassung. */
(function () {
  'use strict';
  var KENNUNG = 'app=ios';
  var wurzel = document.documentElement;
  wurzel.classList.add('app-ios');

  var stil = document.createElement('style');
  stil.textContent =
    '.app-ios [hidden],.app-ios a.back{display:none!important}' +
    '.app-ios a:not([href]){color:inherit;text-decoration:none;cursor:default}' +
    '.app-ios .note{background:#112321;border:1px solid #21403B;border-radius:12px;padding:14px 16px;margin:16px 0;font-size:14px;color:#93AEA8}';
  document.head.appendChild(stil);

  // Stellen, die nur Käufe außerhalb des App Store, das Suite-Abo oder WinterDex betreffen: vor{weg}nach, „…“ = beliebiger Text.
  // Reihenfolge je Sprache gleich: 1 Suite · 2 Store (AGB) · 3 Konto (AGB) · 4 Abwicklung · 5 Empfänger · 6 Kündigen beim Löschen ·
  // 7 Wetterserver (Impressum) · 8 Wetterserver (Datenschutz) · 9 eigene Tabellen (Datenschutz) · 10 Überschrift g) (Datenschutz)
  var STELLEN = {
    de: [
      '{ObjektDex ist nicht Teil des Abonnements „Dexware Suite“. }Der jeweils',
      'Apple App Store{ bzw. Google Play})',
      'Apple-ID{ bzw. Google-Konto})',
      'über {Google Play bzw. }den Apple App Store',
      '{Google Play bzw. }Apple App Store —',
      'separat {in Google Play (Profil → Zahlungen und Abos → Abos) bzw. }dort',
      'Wetterservers{ (derselbe wie bei WinterDex)}.',
      'Frankfurt{; derselbe Wetterserver wie für WinterDex})',
      'Tabellen{ – getrennt von den Daten der WinterDex-Betriebe –} je',
      'g) Käufe{ und Empfehlungsprogramm}'
    ],
    en: [
      '{ObjektDex is not part of the “Dexware Suite” subscription. }The current',
      'Apple App Store{ or Google Play})',
      'Apple ID{ or Google account})',
      'via {Google Play or }the Apple App Store',
      '{Google Play or }Apple App Store —',
      'separately {in Google Play (Profile → Payments & subscriptions → Subscriptions) or }wherever',
      'weather server{ (the same one as for WinterDex)}.',
      'Frankfurt{; the same weather server as for WinterDex})',
      'tables{ – separately from the data of the WinterDex businesses –} per',
      'g) Purchases{ and referral programme}'
    ],
    fr: [
      '{ObjektDex ne fait pas partie de l’abonnement « Dexware Suite ». }L’étendue',
      'Apple App Store{ ou Google Play})',
      'identifiant Apple{ ou compte Google})',
      'via {Google Play ou }l’Apple App Store',
      '{Google Play ou }Apple App Store —',
      'séparément {dans Google Play (Profil → Paiements et abonnements → Abonnements) ou }à l’endroit',
      'Dexware{ (le même que pour WinterDex)}.',
      'Francfort{ ; le même serveur météo que pour WinterDex})',
      'tables{ – séparément des données des entreprises WinterDex –} pour',
      'g) Achats{ et programme de parrainage}'
    ],
    it: [
      '{ObjektDex non fa parte dell’abbonamento «Dexware Suite». }Le prestazioni',
      'Apple App Store{ o Google Play})',
      'ID Apple{ o account Google})',
      'tramite {Google Play o }l’Apple App Store',
      '{Google Play o }Apple App Store —',
      'separatamente {in Google Play (Profilo → Pagamenti e abbonamenti → Abbonamenti) o }nel luogo',
      'Dexware{ (lo stesso di WinterDex)}.',
      'Francoforte{; lo stesso server meteo di WinterDex})',
      'proprie{ – separate dai dati delle aziende WinterDex –} per',
      'g) Acquisti{ e programma inviti}'
    ],
    nl: [
      '{ObjektDex maakt geen deel uit van het abonnement ‘Dexware Suite’. }De actuele',
      'Apple App Store{ resp. Google Play})',
      'Apple ID{ resp. Google-account})',
      'via {Google Play resp. }de Apple App Store',
      '{Google Play resp. }Apple App Store —',
      'afzonderlijk op {in Google Play (Profiel → Betalingen en abonnementen → Abonnementen) of }daar',
      'Dexware-weerserver{ (dezelfde als bij WinterDex)}.',
      'Frankfurt{; dezelfde weerserver als voor WinterDex})',
      'tabellen{ – gescheiden van de gegevens van de WinterDex-bedrijven –} per',
      'g) Aankopen{ en aanbevelingsprogramma}'
    ],
    pl: [
      '{ObjektDex nie jest częścią subskrypcji „Dexware Suite”. }Aktualny',
      'Apple App Store{ lub Google Play})',
      'Apple ID{ lub konto Google})',
      'przez {Google Play lub }Apple App Store',
      '{Google Play lub }Apple App Store –',
      'osobno {w Google Play (Profil → Płatności i subskrypcje → Subskrypcje) lub }tam',
      'Dexware{ (tego samego co w WinterDex)}.',
      'Frankfurt{; ten sam serwer pogodowy co dla WinterDex})',
      'tabelach{ – oddzielnie od danych firm WinterDex –} dla',
      'g) Zakupy{ i program poleceń}'
    ],
    cs: [
      '{ObjektDex není součástí předplatného „Dexware Suite“. }Aktuální',
      'Apple App Store{, resp. Google Play})',
      'Apple ID{, resp. účet Google})',
      'přes {Google Play, resp. }Apple App Store',
      '{Google Play, resp. }Apple App Store –',
      'samostatně {v Google Play (Profil → Platby a předplatné → Předplatné), resp. }tam',
      'Dexware{ (stejného jako u WinterDex)}.',
      'Frankfurt{; stejný meteorologický server jako pro WinterDex})',
      'tabulkách{ – odděleně od údajů firem WinterDex –} pro',
      'g) Nákupy{ a program doporučení}'
    ],
    hu: [
      '{Az ObjektDex nem része a „Dexware Suite” előfizetésnek. }Az aktuális',
      'Apple App Store{, illetve Google Play})',
      'Apple ID{, illetve Google-fiók})',
      'lebonyolítása {a Google Playen, illetve }az Apple App Store',
      '{Google Play, illetve }Apple App Store —',
      'külön {a Google Playben (Profil → Fizetések és előfizetések → Előfizetések), illetve }ott',
      'kiértékeléseit mutatja{ (ugyanazét, mint a WinterDexnél)}.',
      'Frankfurt{; ugyanaz az időjárás-szerver, mint a WinterDexnél})',
      'tábláiban{ – a WinterDex-cégek adataitól elkülönítve –}',
      'g) Vásárlások{ és ajánlóprogram}'
    ],
    ro: [
      '{ObjektDex nu face parte din abonamentul „Dexware Suite”. }Sfera',
      'Apple App Store{, respectiv Google Play})',
      'Apple ID{, respectiv cont Google})',
      'prin {Google Play, respectiv }Apple App Store',
      '{Google Play, respectiv }Apple App Store —',
      'separat {în Google Play (Profil → Plăți și abonamente → Abonamente), respectiv }acolo',
      'Dexware{ (același ca la WinterDex)}.',
      'Frankfurt{; același server meteo ca pentru WinterDex})',
      'tabele{ – separat de datele firmelor WinterDex –} pentru',
      'g) Achiziții{ și programul de recomandare}'
    ],
    bg: [
      '{ObjektDex не е част от абонамента „Dexware Suite“. }Актуалният',
      'Apple App Store{ или Google Play})',
      'Apple ID{ или профил в Google})',
      'чрез {Google Play или }Apple App Store',
      '{Google Play или }Apple App Store —',
      'отделно {в Google Play (Профил → Плащания и абонаменти → Абонаменти) или }там',
      'Dexware{ (същия като при WinterDex)}.',
      'Франкфурт{; същият метеорологичен сървър като при WinterDex})',
      'таблици{ – отделно от данните на фирмите в WinterDex –} за',
      'g) Покупки{ и програма за препоръки}'
    ],
    fi: [
      '{ObjektDex ei sisälly ”Dexware Suite” -tilaukseen. }Palvelujen',
      'Apple App Store{ tai Google Play})',
      'Apple ID{ tai Google-tili})',
      'käsitellään {Google Playn tai }Apple App Storen',
      '{Google Play tai }Apple App Store —',
      'erikseen {Google Playssa (Profiili → Maksut ja tilaukset → Tilaukset) tai }siellä',
      'analyysejä{ (sama kuin WinterDexissä)}.',
      'Frankfurt{; sama sääpalvelin kuin WinterDexissä})',
      'tauluihinsa{ – erillään WinterDex-yritysten tiedoista –} kustakin',
      'g) Ostot{ ja suositteluohjelma}'
    ],
    sv: [
      '{ObjektDex ingår inte i prenumerationen ”Dexware Suite”. }Det aktuella',
      'Apple App Store{ respektive Google Play})',
      'Apple-ID{ respektive Google-konto})',
      'via {Google Play respektive }Apple App Store',
      '{Google Play respektive }Apple App Store –',
      'separat {i Google Play (Profil → Betalningar och prenumerationer → Prenumerationer) eller }där',
      'väderserver{ (samma som i WinterDex)}.',
      'Frankfurt{; samma väderserver som för WinterDex})',
      'tabeller{ – åtskilt från WinterDex-företagens uppgifter –} per',
      'g) Köp{ och tipsprogram}'
    ],
    nb: [
      '{ObjektDex er ikke en del av abonnementet «Dexware Suite». }Det aktuelle',
      'Apple App Store{ eller Google Play})',
      'Apple-ID{ eller Google-konto})',
      'via {Google Play eller }Apple App Store',
      '{Google Play eller }Apple App Store —',
      'separat {i Google Play (Profil → Betalinger og abonnementer → Abonnementer) eller }der',
      'værserver{ (den samme som i WinterDex)}.',
      'Frankfurt{; den samme værserveren som for WinterDex})',
      'tabeller{ – atskilt fra dataene til WinterDex-bedrifter –} per',
      'g) Kjøp{ og anbefalingsprogram}'
    ],
    da: [
      '{ObjektDex er ikke en del af abonnementet »Dexware Suite«. }Det aktuelle',
      'Apple App Store{ eller Google Play})',
      'Apple-id{ eller Google-konto})',
      'via {Google Play eller }Apple App Store',
      '{Google Play eller }Apple App Store —',
      'separat {i Google Play (Profil → Betalinger og abonnementer → Abonnementer) eller }dér',
      'vejrserver{ (den samme som i WinterDex)}.',
      'Frankfurt{; den samme vejrserver som til WinterDex})',
      'tabeller{ – adskilt fra WinterDex-virksomhedernes data –} pr.',
      'g) Køb{ og anbefalingsprogram}'
    ]
  };

  // Empfehlungsprogramm: auf iPhone und iPad bietet die App es nicht an (Absatz im Datenschutz, § 5 der AGB samt Überschrift)
  var EMPFEHLEN = {
    de: 'Empfehlungsprogramm',
    en: 'Referral programme',
    fr: 'Programme de parrainage',
    it: 'Programma inviti',
    nl: 'Aanbevelingsprogramma',
    pl: 'Program poleceń',
    cs: 'Program doporučení',
    hu: 'Ajánlóprogram',
    ro: 'Programul de recomandare',
    bg: 'Програма за препоръки',
    fi: 'Suositteluohjelma',
    sv: 'Tipsprogram',
    nb: 'Anbefalingsprogram',
    da: 'Anbefalingsprogram'
  };

  var HINWEIS = {
    de: 'Fassung für die App auf iPhone und iPad. Vollständige Fassung: ',
    en: 'Version for the app on iPhone and iPad. Full version: ',
    fr: 'Version pour l’application sur iPhone et iPad. Version complète : ',
    it: 'Versione per l’app su iPhone e iPad. Versione completa: ',
    nl: 'Versie voor de app op iPhone en iPad. Volledige versie: ',
    nb: 'Versjon for appen på iPhone og iPad. Fullstendig versjon: ',
    da: 'Version til appen på iPhone og iPad. Fuld version: ',
    sv: 'Version för appen på iPhone och iPad. Fullständig version: ',
    fi: 'Versio iPhonen ja iPadin sovellukselle. Koko versio: ',
    pl: 'Wersja dla aplikacji na iPhonie i iPadzie. Pełna wersja: ',
    cs: 'Znění pro aplikaci na iPhonu a iPadu. Úplné znění: ',
    hu: 'Változat az iPhone-on és iPaden futó alkalmazáshoz. Teljes változat: ',
    ro: 'Versiune pentru aplicația de pe iPhone și iPad. Versiunea completă: ',
    bg: 'Версия за приложението на iPhone и iPad. Пълна версия: '
  };

  // Was die Prüfung nachsieht (welche Stellen, Absätze und Abschnitte ausgeblendet sind); nichts davon verlässt das Gerät
  var bericht = { stellen: [], absaetze: [], abschnitte: [] };
  window.__appAnsicht = bericht;

  var alle = function (wahl, in_) {
    return Array.prototype.slice.call((in_ || document).querySelectorAll(wahl));
  };
  var zuRegex = function (s) {
    return s
      .replace(/[.*+?^$()|[\]\\\/]/g, '\\$&')
      .replace(/\s+/g, '\\s+')
      .replace(/…/g, '[\\s\\S]*?');
  };
  var kurz = function (s) {
    return s.replace(/\s+/g, ' ').trim().slice(0, 80);
  };

  /** Textstück [von, bis) eines Elements ausblenden, auch über Links hinweg */
  function ausblenden(el, von, bis) {
    var gang = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var knoten = [];
    var ort = 0;
    while (gang.nextNode()) {
      knoten.push([gang.currentNode, ort]);
      ort += gang.currentNode.data.length;
    }
    knoten.forEach(function (k) {
      var a = Math.max(von - k[1], 0);
      var b = Math.min(bis - k[1], k[0].data.length);
      if (a >= b) return;
      var teil = a ? k[0].splitText(a) : k[0];
      if (b - a < teil.data.length) teil.splitText(b - a);
      var huelle = document.createElement('span');
      huelle.hidden = true;
      teil.parentNode.replaceChild(huelle, teil);
      huelle.appendChild(teil);
    });
  }

  /** Was man von einem Element noch sieht */
  function sichtbar(el) {
    var k = el.cloneNode(true);
    alle('[hidden]', k).forEach(function (x) {
      x.parentNode.removeChild(x);
    });
    return k.textContent;
  }

  /** Überschrift samt allem bis zur nächsten */
  function abschnittWeg(h) {
    h.hidden = true;
    bericht.abschnitte.push(kurz(h.textContent));
    for (var n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) n.hidden = true;
  }

  function absatzWeg(el) {
    if (el.hidden) return;
    el.hidden = true;
    bericht.absaetze.push(kurz(el.textContent));
  }

  function rechtstext() {
    var sprache = (wurzel.lang || 'de').slice(0, 2);
    var bloecke = alle('.wrap p, .wrap li, .wrap h3');
    var vorher = alle('[hidden]').length;
    (STELLEN[sprache] || []).forEach(function (s, nr) {
      var t = /^([\s\S]*)\{([\s\S]*)\}([\s\S]*)$/.exec(s);
      var re = new RegExp('(' + zuRegex(t[1]) + ')(' + zuRegex(t[2]) + ')' + zuRegex(t[3]));
      bloecke.forEach(function (el) {
        var m = re.exec(el.textContent);
        if (!m) return;
        ausblenden(el, m.index + m[1].length, m.index + m[1].length + m[2].length);
        bericht.stellen.push(nr + 1);
      });
    });
    // Nur in den AGB: § 4a (Ganzjahres-Paket und Kombi-Preis) und § 5 (Empfehlungsprogramm) samt Überschrift
    if (/\/(agb|[a-z]{2}\/terms)\.html$/.test(location.pathname)) {
      alle('.wrap h2').forEach(function (h) {
        if (/§\s*(4a|5)\b|\b(4a|5)\.\s*§/.test(h.textContent)) abschnittWeg(h);
      });
    }
    var empfehlen = EMPFEHLEN[sprache];
    if (empfehlen) {
      bloecke.forEach(function (el) {
        if (el.textContent.replace(/^\s+/, '').indexOf(empfehlen + ' (') === 0) absatzWeg(el);
      });
    }
    // Was danach noch einen anderen Verkäufer, das Suite-Abo oder das Paket nennt, betrifft nur Käufe dort
    bloecke.forEach(function (el) {
      if (/Paddle|Google Play|Dexware Suite|Dexware-Suite/.test(sichtbar(el))) absatzWeg(el);
    });
    var h1 = document.querySelector('.wrap h1');
    if (h1 && HINWEIS[sprache] && alle('[hidden]').length > vorher) {
      var n = document.createElement('div');
      n.className = 'note';
      n.textContent = HINWEIS[sprache] + location.host + location.pathname;
      h1.parentNode.insertBefore(n, h1.nextSibling);
    }
  }

  // --------------------------------------------------------------------------------------------------------------- Links
  var EIGEN = /(^|\.)objektdex\.dexware\.app$/;
  // Seiten, die in der App-Ansicht weiterführen: Rechtstexte, Konto löschen und Hilfe (je Sprache)
  var ERLAUBT = /^\/((agb|datenschutz|avv|impressum|konto-loeschung|hilfe)\.html|(en|fr|it|nl|pl|cs|hu|ro|bg|fi|sv|nb|da)\/(terms|privacy|dpa|imprint|delete-account|support)\.html)$/;
  function ziel(a) {
    try {
      return new URL(a.getAttribute('href'), location.href);
    } catch (e) {
      return null;
    }
  }
  function link(a) {
    var u = ziel(a);
    if (!u || !/^https?:$/.test(u.protocol)) return;
    var hier = u.host === location.host || EIGEN.test(u.host);
    if (hier && ERLAUBT.test(u.pathname)) {
      if (u.search.slice(1).split('&').indexOf(KENNUNG) < 0) u.search += (u.search ? '&' : '?') + KENNUNG;
      a.setAttribute('href', u.host === location.host ? u.pathname + u.search + u.hash : u.href);
    } else if (hier) {
      // Startseiten, Ratgeber und Werkzeuge: in Leisten verschwindet der Eintrag, im Text bleibt nur das Wort
      if (a.closest('nav')) a.hidden = true;
      else a.removeAttribute('href');
    } else if (u.host === 'play.google.com') {
      a.hidden = true;
    } else if (/(^|\.)(dexware\.app|paddle\.net|paddle\.com)$/.test(u.host)) {
      a.removeAttribute('href');
      a.removeAttribute('target');
    }
  }

  function los() {
    rechtstext();
    alle('a[href]').forEach(link);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los);
  else los();
})();
