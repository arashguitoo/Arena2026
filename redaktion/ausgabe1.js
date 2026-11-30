/* REDAKTION – Wir machen eine Zeitung (A2, Jugendliche, ca. 90 Min.)
   Satzbaukasten: Ein Satz ist eine Liste aus Text und Lücken. Lücke = { o:[Auswahl …], e:1 (eigenes Wort erlaubt), ph:"Hinweis" }
   Die Kinder tippen fast nichts: Sie wählen Bausteine. Nur bei „✏️ eigenes Wort“ tippen sie ein Wort.
   th = Hilfe-Thema aus hilfe.js · bsp = fertiges Beispiel („So kann es aussehen“) */
(function(){
const L=(o,e,ph)=>({o, e:e?1:0, ph:ph||""});
window.REDAKTIONEN = window.REDAKTIONEN || {};
window.REDAKTIONEN.ausgabe1 = {
  zeitung: "Plöner Jugend-Zeitung",
  slogan: "Von uns – für alle in Plön",
  aufmacher: "Wir sind die Redaktion!",

  /* ---------- 📊 Umfrage: alle antworten mit einem Tipp ---------- */
  umfrage: [
    { id:"u1", f:"Wie kommst du zur Schule?", o:["zu Fuß","mit dem Bus","mit dem Fahrrad","mit dem Auto","mit dem Zug"] },
    { id:"u2", f:"Was ist dein Lieblingsessen?", o:["Pizza","Döner","Reis mit Hähnchen","Nudeln","Burger","Suppe"] },
    { id:"u3", f:"Was machst du am liebsten am Wochenende?", o:["Freunde treffen","Sport machen","lange schlafen","am Handy sein","die Familie besuchen","einkaufen gehen"] },
    { id:"u4", f:"Wie viele Stunden schläfst du in der Nacht?", o:["weniger als 6","6 bis 7","8 bis 9","mehr als 9"] }
  ],

  /* ---------- 🎤 Interview: Fragen wählen, Partner fragen, Antwort antippen ---------- */
  interview: {
    min: 5,
    fragen: [
      { f:"Seit wann wohnst du in Plön?", a:["Ich wohne seit ", L(["einem Monat","einem halben Jahr","einem Jahr","zwei Jahren","drei Jahren"],1), " in Plön."] },
      { f:"Woher kommst du?", a:["Ich komme aus ", L([],1,"Land oder Stadt"), "."] },
      { f:"Welche Sprachen sprichst du?", a:["Ich spreche ", L(["Arabisch","Persisch","Kurdisch","Ukrainisch","Russisch","Türkisch","Englisch"],1), " und Deutsch."] },
      { f:"Was machst du gern in deiner Freizeit?", a:["Ich ", L(["spiele gern Fußball","höre gern Musik","treffe gern Freunde","spiele gern Computerspiele","zeichne gern","gehe gern schwimmen","koche gern"],1), "."] },
      { f:"Was ist dein Lieblingsessen?", a:["Mein Lieblingsessen ist ", L(["Pizza","Reis mit Hähnchen","Döner","Nudeln","Suppe","Falafel"],1), "."] },
      { f:"Welches Fach magst du in der Schule?", a:["Ich mag ", L(["Mathe","Sport","Kunst","Deutsch","Englisch","Musik"],1), ", weil es ", L(["Spaß macht","interessant ist","leicht ist","spannend ist"]), "."] },
      { f:"Was möchtest du später werden?", a:["Ich möchte ", L(["Mechatroniker","Friseurin","Arzt","Ärztin","Polizist","Erzieherin","Koch","Programmierer","Fußballprofi"],1), " werden."] },
      { f:"Was gefällt dir in Plön?", a:["Mir gefällt ", L(["der See","das Schloss","die Natur","das Schwimmbad","die Schule","der Markt"],1), "."] },
      { f:"Was gefällt dir in Plön nicht so gut?", a:["Mir gefällt nicht, dass ", L(["es oft regnet","es wenig Geschäfte gibt","die Busse selten fahren","es so ruhig ist","es im Winter früh dunkel ist"],1), "."] },
      { f:"Was hast du am Wochenende gemacht?", th:"perfekt", a:["Am Wochenende ", L(["habe ich Fußball gespielt","bin ich nach Kiel gefahren","habe ich lange geschlafen","habe ich meine Familie besucht","habe ich Freunde getroffen","bin ich schwimmen gegangen"]), "."] },
      { f:"Welche Musik hörst du gern?", a:["Ich höre gern ", L(["Rap","Pop","Rock","arabische Musik","kurdische Musik","persische Musik","ukrainische Musik"],1), "."] },
      { f:"Was ist dein großer Traum?", a:["Mein Traum ist, ", L(["eine Weltreise zu machen","einen guten Job zu finden","Fußballprofi zu werden","ein eigenes Auto zu haben","perfekt Deutsch zu sprechen"],1), "."] },
      { f:"Was kannst du richtig gut?", th:"modal", a:["Ich kann richtig gut ", L(["kochen","tanzen","Fußball spielen","zeichnen","singen","Auto-Teile reparieren"],1), "."] },
      { f:"Wie ist dein Deutsch-Kurs?", a:["Der Kurs ist ", L(["super","lustig","anstrengend","interessant","manchmal schwer"]), ", und die Lehrkraft ist ", L(["nett","streng","lustig","cool"]), "."] }
    ]
  },

  /* ---------- Weitere Aufträge (Satzbaukasten) ---------- */
  auftraege: [
    { id:"steckbrief", icon:"🪪", titel:"Mein Steckbrief", ressort:"Unsere Redaktion",
      info:"Stell dich vor! Dein Steckbrief kommt auf die Seite „Unsere Redaktion“.", foto:"frei",
      fotoInfo:"Foto von deinem Hobby oder deiner Lieblingssache (Ball, Gitarre, Essen …) – bitte kein Gesicht.",
      bsp:"Hobby: Fußball spielen\nLieblingsessen: Pizza\nLieblingsfach: Sport\nTraumberuf: Mechatroniker\nDas mag ich nicht: früh aufstehen\nMein Tipp für Plön: der See",
      saetze:[ ["Hobby: ", L(["Fußball spielen","Musik hören","zeichnen","schwimmen","kochen","Computerspiele","tanzen"],1)],
               ["Lieblingsessen: ", L(["Pizza","Döner","Reis mit Hähnchen","Nudeln","Falafel","Burger"],1)],
               ["Lieblingsfach: ", L(["Mathe","Sport","Kunst","Deutsch","Englisch","Musik"],1)],
               ["Traumberuf: ", L(["Mechatroniker/in","Friseur/in","Arzt/Ärztin","Polizist/in","Erzieher/in","Koch/Köchin","Programmierer/in"],1)],
               ["Das mag ich nicht: ", L(["früh aufstehen","Regen","Hausaufgaben","Spinnen","Streit","kaltes Essen"],1)],
               ["Mein Tipp für Plön: ", L(["der See","das Schloss","der Markt","das Schwimmbad","der Wald"],1)] ] },

    { id:"bericht", icon:"📰", titel:"Bericht: Unsere Woche", ressort:"Aus dem Kurs", th:"perfekt",
      info:"Was war los im Kurs? Bau 3 Sätze. Satz 1 ist im Perfekt: haben oder sein + ge…t/ge…en.",
      bsp:"Am Montag haben wir einen Test geschrieben. Das war schwer, weil die Aufgaben lang waren. Nächste Woche wollen wir einen Ausflug machen.",
      saetze:[ ["Am ", L(["Montag","Dienstag","Mittwoch","Donnerstag","Freitag"]), " ", L(["haben wir einen Test geschrieben","haben wir Spiele gespielt","haben wir eine Mission gemacht","sind wir in die Stadt gegangen","haben wir eine Zeitung gemacht","haben wir viel Grammatik gelernt"],1), "."],
               [L(["Das war","Es war"]), " ", L(["super","toll","lustig","schwer","langweilig","anstrengend","spannend"]), ", weil ", L(["wir viel gelacht haben","die Aufgaben lang waren","wir im Team gearbeitet haben","wir viel gelernt haben","alle mitgemacht haben"],1), "."],
               [L(["Nächste Woche","Morgen","Bald"]), " ", L(["wollen wir","möchten wir","müssen wir"]), " ", L(["einen Ausflug machen","mehr spielen","eine Prüfung schreiben","wieder eine Zeitung machen","Weihnachten feiern"],1), "."] ],
      frei:"Noch ein eigener Satz? (freiwillig)" },

    { id:"foto", icon:"📸", titel:"Fotoreporter", ressort:"Fotos aus Plön", foto:"pflicht",
      info:"Mach ein Foto im Kursraum, vor der Schule oder in Plön – und schreib die Bildunterschrift.",
      fotoInfo:"Fotos von Sachen, Orten, Essen, Tieren … Keine anderen Personen ohne Erlaubnis! Die Lehrkraft prüft jedes Foto.",
      bsp:"Hier sieht man unseren Kursraum. Das Foto habe ich in der Schule gemacht.",
      saetze:[ [L(["Hier sieht man","Das ist","Auf dem Foto ist"]), " ", L(["unseren Kursraum","den Großen Plöner See","das Schloss","unsere Schule","mein Lieblingsessen","den Bahnhof"],1), "."],
               ["Das Foto habe ich ", L(["in der Schule","in Plön","am See","zu Hause","in der Stadt"],1), " gemacht."] ] },

    { id:"anzeige", icon:"🏷️", titel:"Kleinanzeige", ressort:"Kleinanzeigen", th:"artikel",
      info:"Du verkaufst, suchst oder verschenkst etwas. Achtung: der/das → „Er/Es ist …“, die → „Sie ist …“!",
      bsp:"Verkaufe meine Jacke. Sie ist fast neu. Preis: 15 €.",
      saetze:[ [L(["Verkaufe","Suche","Tausche","Verschenke"]), " ", L(["mein Fahrrad","meine Jacke","mein Handy","meinen Ball","meine Bücher","meine Spielkonsole"],1), "."],
               [L(["Es ist","Sie ist","Er ist","Sie sind"]), " ", L(["fast neu","alt, aber gut","blau","sehr schön","super schnell"],1), "."],
               ["Preis: ", L(["5 €","10 €","20 €","50 €","gratis"],1), "."] ],
      pruef:(w)=>{ const o=w[1]||"", p=w[2]||""; if(/^meine (Jacke|Spielkonsole)$/.test(o)&&p!=="Sie ist") return "Tipp: die Jacke / die Spielkonsole → „Sie ist …“"; if(/^meine Bücher$/.test(o)&&p!=="Sie sind") return "Tipp: die Bücher (Plural) → „Sie sind …“"; if(/^mein (Fahrrad|Handy)$/.test(o)&&p!=="Es ist") return "Tipp: das Fahrrad / das Handy → „Es ist …“"; if(/^meinen Ball$/.test(o)&&p!=="Er ist") return "Tipp: der Ball → „Er ist …“"; return ""; } },

    { id:"raetsel", icon:"🧩", titel:"Rätsel: Was bin ich?", ressort:"Rätselecke", th:"artikel",
      info:"Denk dir eine Sache oder ein Tier aus. Schreib 3 Tipps – die Leser raten! Die Lösung steht klein und auf dem Kopf.",
      bsp:"Ich bin groß und grün. Ich wachse im Wald. Man kann mich im Dezember kaufen. – Lösung: der Tannenbaum",
      saetze:[ ["Ich bin ", L(["groß","klein","rund","lang","weich","schwer"]), " und ", L(["grün","weiß","rot","schwarz","bunt","braun"],1), "."],
               ["Ich ", L(["wohne im Wasser","stehe in der Küche","bin in jeder Schule","fahre auf der Straße","wachse im Wald","lebe auf dem Bauernhof"],1), "."],
               ["Man kann mich ", L(["essen","anziehen","fahren","lesen","spielen","streicheln","kaufen"],1), "."] ],
      loesung:{ f:"Die Lösung (mit Artikel!)", art:["der","die","das"] } },

    { id:"statistik", icon:"📊", titel:"Statistik-Reporter", ressort:"Unsere Umfrage", nachUmfrage:true,
      info:"Schau dir die Umfrage-Ergebnisse an (unten). Schreib 2 Sätze dazu: Was haben die meisten gewählt?",
      bsp:"Die meisten kommen mit dem Bus zur Schule. Viele essen gern Pizza.",
      saetze:[ [L(["Die meisten","Viele","Einige","Wenige"]), " kommen ", L(["zu Fuß","mit dem Bus","mit dem Fahrrad","mit dem Auto","mit dem Zug"]), " zur Schule."],
               [L(["Die meisten","Viele","Einige","Wenige"]), " ", L(["essen gern Pizza","essen gern Döner","essen gern Reis mit Hähnchen","essen gern Nudeln","essen gern Burger","essen gern Suppe"]), "."],
               [L(["Die meisten","Viele","Einige","Wenige"]), " ", L(["treffen am Wochenende Freunde","machen am Wochenende Sport","schlafen am Wochenende lange","sind am Wochenende am Handy","besuchen am Wochenende die Familie","gehen am Wochenende einkaufen"]), "."] ] }
  ]
};
})();
