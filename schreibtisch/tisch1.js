/* MEIN SCHREIBTISCH – Hausaufgabe / Selbstlern-Einheit (A2, Jugendliche, Plön)
   Ein voller Schreibtisch: 12 Gegenstände = 12 Aufträge. Dazu:
   📨 Post: Zwei Aufträge schicken einen Text an eine zufällige Person aus der Klasse – sie antwortet.
   🤝 Partner-Telefon: Wer gerade online ist, wird zufällig mit einer anderen Person verbunden (Info-Lücke + Chat).
   Bei mc ist o[0] immer richtig (wird gemischt). th = Hilfe-Thema aus hilfe.js.
   Schritt-Typen: in (Nachricht im Chat) · mc · satz · sort · liste · zu · schreib (an die Lehrkraft) · brief (an eine Person aus der Klasse) */
window.TISCHE = window.TISCHE || {};
window.TISCHE.tisch1 = {
  titel: "Mein Schreibtisch",
  untertitel: "Räum deinen Schreibtisch auf! Jeder Gegenstand ist ein Auftrag.",
  objekte: [
    { id:"handy", icon:"📱", titel:"Chat mit Mama", rahmen:"handy", chat:{ mit:"Mama", av:"👩" },
      schritte:[
        { typ:"in", t:"Hallo Schatz! Bist du schon zu Hause? 🏠" },
        { typ:"mc", th:"perfekt", f:"Was antwortest du?", o:["Ja, ich bin seit 10 Minuten zu Hause.","Ja, ich habe seit 10 Minuten zu Hause.","Ja, ich bin seit 10 Minuten nach Hause."] },
        { typ:"in", t:"Super! Ich komme heute erst um 19 Uhr. Kannst du bitte die Wäsche aufhängen?" },
        { typ:"mc", th:"trennbar", f:"Was antwortest du?", o:["Klar, ich hänge sie gleich auf! 👍","Klar, ich aufhänge sie gleich!","Klar, ich hänge gleich auf sie!"] },
        { typ:"in", t:"Danke! Hast du deine Hausaufgaben schon gemacht?" },
        { typ:"mc", th:"perfekt", f:"Was antwortest du?", o:["Nein, noch nicht. Ich mache sie gleich.","Nein, ich habe sie noch nicht machen.","Nein, ich habe noch nicht gemacht sie."] },
        { typ:"in", t:"Und ruf bitte Oma an. Sie hat heute Geburtstag! 🎂" },
        { typ:"mc", th:"trennbar", f:"Was antwortest du?", o:["Oh, stimmt! Ich rufe sie sofort an.","Oh, stimmt! Ich anrufe sie sofort.","Oh, stimmt! Ich rufe sofort sie."] },
        { typ:"schreib", auftrag:"Oma ist nicht ans Telefon gegangen. Schreib ihr eine Nachricht zum Geburtstag (3 Sätze).", muster:"Liebe Oma, alles Gute zum Geburtstag! Ich wünsche dir … Ich besuche dich am …", min:12 }
      ] },

    { id:"einkauf", icon:"🧾", titel:"Einkaufszettel", rahmen:"zettel",
      info:[ { stil:"zettel", kopf:"🥞 Rezept: Pfannkuchen (für 4)", text:"3 Eier · 250 g Mehl · 500 ml Milch · 1 Prise Salz · 2 Äpfel · 2 Löffel Zucker" },
             { stil:"plakat", kopf:"🧊 Im Kühlschrank und im Schrank", text:"6 Eier · keine Milch · 1 Apfel · Zucker ✔ · Salz ✔ · kein Mehl" },
             { stil:"plakat", kopf:"🏷️ Angebote im Supermarkt", text:"Milch (1 Liter) 1,09 € · Mehl (1 kg) 0,89 € · Äpfel (1 kg) 2,49 €" } ],
      schritte:[
        { typ:"liste", f:"Was musst du kaufen? Tippe alles an, was fehlt.", items:[["Mehl",1],["Milch",1],["Äpfel",1],["Eier",0],["Salz",0],["Zucker",0]] },
        { typ:"mc", f:"Du kaufst 1 Liter Milch und 1 kg Mehl. Wie viel kostet das zusammen?", o:["1,98 €","2,49 €","1,09 €"] },
        { typ:"mc", th:"verb", f:"Im Supermarkt: „Entschuldigung, wo ___ ich Mehl?“", o:["finde","findest","findet"] },
        { typ:"mc", th:"akkusativ", f:"Ich brauche noch ___ Apfel.", o:["einen","ein","eine"] }
      ] },

    { id:"plan", icon:"📅", titel:"Mein Wochenplan", rahmen:"kalender",
      info:[ { stil:"kalender", kopf:"📅 Diese Woche", text:"Mo 15:00 Fußballtraining\nDi 16:30 Nachhilfe Mathe\nMi frei 🙂\nDo 9:15 Zahnarzt – Schule erst ab 11 Uhr!\nFr 18:00 Kino mit Leon\nSa 14:00 Omas Geburtstag feiern\nSo ausschlafen 😴" } ],
      schritte:[
        { typ:"mc", f:"Wann hast du Nachhilfe?", o:["Am Dienstag um halb fünf.","Am Dienstag um halb vier.","Am Donnerstag um halb fünf."] },
        { typ:"mc", f:"Warum gehst du am Donnerstag erst um 11 Uhr in die Schule?", o:["Ich habe einen Termin beim Zahnarzt.","Ich habe Fußballtraining.","Ich schlafe aus."] },
        { typ:"mc", f:"An welchem Tag hast du Zeit?", o:["Am Mittwoch.","Am Freitag.","Am Samstag."] },
        { typ:"mc", f:"18:00 Uhr – wie sagt man das?", o:["sechs Uhr abends","acht Uhr abends","sechs Uhr morgens"] },
        { typ:"satz", th:"satzbau", w:["Am","Freitag","gehe","ich","mit","Leon","ins","Kino"], p:".", a:["ich gehe am freitag mit leon ins kino"] }
      ] },

    { id:"postit", icon:"🗒️", titel:"Post-it-Chaos", rahmen:"postit",
      schritte:[
        { typ:"sort", th:"artikel", f:"Überall kleben Post-its! Ordne die Wörter: der, die oder das?", kat:["der","die","das"],
          items:[["Tisch",0],["Lampe",1],["Heft",2],["Stift",0],["Tasche",1],["Handy",2],["Schlüssel",0],["Uhr",1],["Buch",2]] },
        { typ:"sort", th:"perfekt", f:"Noch mehr Post-its: Perfekt mit „habe“ oder mit „bin“?", kat:["Ich habe …","Ich bin …"],
          items:[["… gegessen",0],["… gefahren",1],["… gespielt",0],["… aufgestanden",1],["… gekommen",1],["… gelernt",0],["… geschlafen",0],["… gegangen",1]] }
      ] },

    { id:"schulbrief", icon:"✉️", titel:"Brief von der Schule", rahmen:"brief",
      info:[ { stil:"brief", kopf:"✉️ Elternbrief – Klassenausflug", text:"Liebe Schülerinnen und Schüler,\nam Freitag, 11. Dezember, machen wir einen Ausflug nach Kiel. Wir fahren um 8:15 Uhr mit dem Zug vom Bahnhof Plön. Wir besuchen das Schifffahrtsmuseum und den Weihnachtsmarkt. Bringt bitte 10 € und etwas zu essen mit. Wir sind um 15 Uhr wieder in Plön.\nWer nicht mitkommen kann, schreibt bitte bis Montag eine E-Mail an Frau Berger.\nViele Grüße\nFrau Berger" } ],
      schritte:[
        { typ:"mc", f:"Wohin fährt die Klasse?", o:["Nach Kiel.","Nach Hamburg.","Nach Lübeck."] },
        { typ:"mc", f:"Wie fährt die Klasse?", o:["Mit dem Zug.","Mit dem Bus.","Mit dem Fahrrad."] },
        { typ:"mc", f:"Was muss man mitbringen?", o:["10 € und etwas zu essen.","Nur 10 €.","Ein Ticket und ein Buch."] },
        { typ:"mc", f:"Wann ist die Klasse wieder in Plön?", o:["Um 15 Uhr.","Um 8:15 Uhr.","Am Montag."] },
        { typ:"schreib", auftrag:"Du kannst am 11. Dezember nicht mitkommen. Schreib eine E-Mail an Frau Berger: Warum kannst du nicht?", muster:"Liebe Frau Berger, leider kann ich am Freitag nicht mitkommen. Ich habe … Viele Grüße …", min:15 }
      ] },

    { id:"einladung", icon:"🎂", titel:"Einladung von Lina", rahmen:"karte",
      info:[ { stil:"karte", kopf:"🎉 Einladung", text:"Hallo! Ich werde 16! 🎉\nIch feiere am Samstag, 12. Dezember, ab 18 Uhr bei mir zu Hause (Lange Straße 7).\nWir essen Pizza und machen Karaoke 🎤.\nBitte sag mir bis Mittwoch Bescheid. Bring gute Laune mit!\nLina" } ],
      schritte:[
        { typ:"mc", f:"Wie alt wird Lina?", o:["16","12","18"] },
        { typ:"mc", f:"Was macht man auf der Party?", o:["Pizza essen und Karaoke singen.","Pizza backen und tanzen.","Ins Kino gehen."] },
        { typ:"mc", f:"Bis wann soll man Lina antworten?", o:["Bis Mittwoch.","Bis Samstag.","Bis 18 Uhr."] },
        { typ:"brief", art:"einladung", auftrag:"Jetzt du! Lade eine Person aus der Klasse ein: Was macht ihr? Wann? Wo trefft ihr euch? Deine Einladung geht an eine zufällige Person – sie antwortet dir! 📨", muster:"Hallo! Ich möchte am Samstag ins Schwimmbad gehen. Kommst du mit? Wir treffen uns um 14 Uhr vor dem Bahnhof. Bis bald!", min:15,
          antwortAuftrag:"Du hast eine Einladung bekommen! Antworte: Kommst du mit? Wenn nein – warum nicht?", antwortMuster:"Danke für die Einladung! Ich komme gern. / Leider kann ich nicht, weil …", antwortMin:10 }
      ] },

    { id:"puzzle", icon:"🧩", titel:"Satz-Puzzle", rahmen:"spiel",
      schritte:[
        { typ:"satz", th:"perfekt", w:["Gestern","bin","ich","mit","dem","Bus","gefahren"], p:".", a:["ich bin gestern mit dem bus gefahren"] },
        { typ:"satz", th:"modal", w:["Kannst","du","mir","bitte","helfen"], p:"?" },
        { typ:"satz", th:"trennbar", w:["Der","Film","fängt","um","acht","Uhr","an"], p:".", a:["um acht uhr fängt der film an"] },
        { typ:"satz", th:"wowohin", w:["Ich","lege","das","Buch","auf","den","Tisch"], p:"." },
        { typ:"satz", th:"modal", w:["Am","Wochenende","muss","ich","mein","Zimmer","aufräumen"], p:".", a:["ich muss am wochenende mein zimmer aufräumen"] }
      ] },

    { id:"anruf", icon:"📞", titel:"Anrufbeantworter", rahmen:"handy",
      info:[ { stil:"audio", kopf:"📞 1 neue Nachricht", text:"Hallo, hier ist die Zahnarztpraxis Doktor Yilmaz. Ihr Termin am Donnerstag um 9 Uhr 15 muss leider ausfallen. Der Doktor ist krank. Können Sie am Freitag um 10 Uhr 30 kommen? Bitte rufen Sie uns bis morgen zurück. Danke und auf Wiederhören!" } ],
      schritte:[
        { typ:"mc", f:"Wer ruft an?", o:["Die Zahnarztpraxis.","Die Schule.","Oma."] },
        { typ:"mc", f:"Was ist das Problem?", o:["Der Termin am Donnerstag fällt aus.","Der Termin ist zu früh.","Die Praxis ist umgezogen."] },
        { typ:"mc", f:"Wann ist der neue Termin?", o:["Am Freitag um 10:30 Uhr.","Am Donnerstag um 10:30 Uhr.","Am Freitag um 9:15 Uhr."] },
        { typ:"mc", f:"Was sollst du machen?", o:["Bis morgen zurückrufen.","Eine E-Mail schreiben.","Am Donnerstag kommen."] }
      ] },

    { id:"weg", icon:"🗺️", titel:"Der Weg zu Leon", rahmen:"karte",
      info:[ { stil:"zettel", kopf:"📱 Nachricht von Leon", text:"Komm einfach zu mir! Vom Bahnhof gehst du geradeaus bis zur Kirche. An der Kirche gehst du links. Dann gehst du über die Brücke. Mein Haus ist das gelbe Haus neben dem Supermarkt. Ich wohne im 2. Stock." } ],
      schritte:[
        { typ:"mc", f:"Wo musst du links gehen?", o:["An der Kirche.","Am Bahnhof.","An der Brücke."] },
        { typ:"mc", f:"Wo ist Leons Haus?", o:["Neben dem Supermarkt.","Hinter der Kirche.","Am Bahnhof."] },
        { typ:"mc", th:"wowohin", f:"Ich gehe ___ Brücke.", o:["über die","über der","auf der"] },
        { typ:"mc", th:"dativ", f:"Leon wohnt ___ 2. Stock.", o:["im","in","am"] },
        { typ:"mc", th:"dativ", f:"Ich warte ___ Bahnhof auf dich.", o:["am","an","an die"] }
      ] },

    { id:"schrank", icon:"👕", titel:"Was ziehe ich an?", rahmen:"plakat",
      info:[ { stil:"plakat", kopf:"🌦️ Wetter morgen in Plön", text:"Am Vormittag regnet es, 4 Grad. Am Nachmittag scheint die Sonne, aber es ist windig. In der Nacht: minus 2 Grad – vielleicht Schnee! ❄️" } ],
      schritte:[
        { typ:"mc", f:"Wie ist das Wetter am Vormittag?", o:["Es regnet.","Die Sonne scheint.","Es schneit."] },
        { typ:"mc", f:"Was brauchst du am Vormittag?", o:["Eine Regenjacke.","Eine Sonnenbrille.","Eine Badehose."] },
        { typ:"mc", th:"welch", f:"___ Jacke nimmst du? – Die warme.", o:["Welche","Welcher","Welches"] },
        { typ:"mc", th:"welch", f:"Welchen Schal ziehst du an? – ___ rote.", o:["Den","Der","Das"] },
        { typ:"zu", f:"Was passt zusammen?", paare:[["Es regnet.","der Regenschirm"],["Es ist kalt.","die Mütze"],["Die Sonne scheint.","die Sonnenbrille"],["Es schneit.","die Stiefel"]] }
      ] },

    { id:"fragen", icon:"📮", titel:"Fragen an die Klasse", rahmen:"brief",
      schritte:[
        { typ:"mc", f:"___ wohnst du? – In Plön.", o:["Wo","Wohin","Woher"] },
        { typ:"mc", f:"___ gehst du heute? – Ins Kino.", o:["Wohin","Wo","Wann"] },
        { typ:"mc", f:"___ stehst du auf? – Um 7 Uhr.", o:["Wann","Wie","Was"] },
        { typ:"brief", art:"fragen", auftrag:"Schreib 3 Fragen an eine Person aus der Klasse – über Hobbys, Essen, Wochenende … Deine Fragen gehen an eine zufällige Person. Sie antwortet dir! 📨", muster:"Was machst du gern am Wochenende? Was ist dein Lieblingsessen? Wann stehst du am Sonntag auf?", min:9,
          antwortAuftrag:"Jemand hat dir Fragen geschickt! Beantworte alle Fragen in ganzen Sätzen.", antwortMuster:"Am Wochenende spiele ich … Mein Lieblingsessen ist … Am Sonntag stehe ich um … auf.", antwortMin:12 }
      ] },

    { id:"tagebuch", icon:"📓", titel:"Mein Tagebuch", rahmen:"tagebuch", zuletzt:true,
      schritte:[
        { typ:"schreib", auftrag:"Zum Schluss: Was hast du heute oder gestern gemacht? Schreib 5 Sätze im Perfekt.", muster:"Heute bin ich um … aufgestanden. Dann habe ich … Am Nachmittag bin ich … Am Abend habe ich …", min:22 }
      ] }
  ],

  /* ---------- 🤝 Partner-Telefon: zwei Personen, jede hat andere Infos ---------- */
  partner: [
    { id:"kino", icon:"🎬", titel:"Kinoabend planen",
      A:{ info:"🎬 Kino Plön – Freitag:\n„Die Eiskönigin“ 16:00 Uhr\n„Spider-Man“ 19:30 Uhr\n„Paddington“ 17:15 Uhr\nAlle Filme dauern 2 Stunden.\nTicket 7 € – mit Schülerausweis 5 €",
          fragen:[ { f:"Wann fährt der letzte Bus nach Hause?", o:["Um 21:45 Uhr.","Um 20:10 Uhr.","Um 18:40 Uhr."] },
                   { f:"Wie viel Taschengeld hat dein Partner?", o:["12 €","5 €","7 €"] },
                   { f:"Wo wartet Leon?", o:["Am Markt.","Vor dem Kino.","Am Bahnhof."] } ] },
      B:{ info:"🚌 Bus 340 nach Hause:\n18:40 · 20:10 · 21:45 Uhr (letzter Bus)\nTreffpunkt: Leon wartet am Markt.\nDu hast 12 € Taschengeld.",
          fragen:[ { f:"Wann beginnt „Spider-Man“?", o:["Um 19:30 Uhr.","Um 17:15 Uhr.","Um 16:00 Uhr."] },
                   { f:"Was kostet ein Ticket mit Schülerausweis?", o:["5 €","7 €","12 €"] },
                   { f:"Wie lange dauern die Filme?", o:["2 Stunden.","90 Minuten.","3 Stunden."] } ] },
      zusammen:{ f:"Ihr seht zusammen „Spider-Man“. Welchen Bus nehmt ihr nach Hause?", o:["Den Bus um 21:45 Uhr.","Den Bus um 20:10 Uhr.","Den Bus um 18:40 Uhr."] } },

    { id:"geschenk", icon:"🎁", titel:"Ein Geschenk für Oma",
      A:{ info:"👵 Das weißt du über Oma:\nSie liebt Blumen 🌷, Tee ☕ und Fotos 📷.\nSie mag keine Schokolade.\nSie hat schon sehr viele Tassen.",
          fragen:[ { f:"Wie viel Geld habt ihr zusammen?", o:["20 €","15 €","11 €"] },
                   { f:"Was kostet der Fotorahmen?", o:["11 €","9 €","8 €"] },
                   { f:"Was ist im Laden am billigsten?", o:["Die Schokolade.","Die Tasse.","Der Tee."] } ] },
      B:{ info:"🛍️ Im Geschenke-Laden:\nTasse 8 € · Tee in einer Dose 9 €\nFotorahmen 11 € · Schokolade 3 €\nBlumenstrauß 15 €\nIhr habt zusammen 20 €.",
          fragen:[ { f:"Was mag Oma nicht?", o:["Schokolade.","Tee.","Blumen."] },
                   { f:"Was hat Oma schon sehr viele?", o:["Tassen.","Fotos.","Blumen."] },
                   { f:"Was trinkt Oma gern?", o:["Tee.","Kaffee.","Saft."] } ] },
      zusammen:{ f:"Was kauft ihr für 20 €?", o:["Tee (9 €) und einen Fotorahmen (11 €).","Blumen (15 €) und Schokolade (3 €).","Eine Tasse (8 €) und Blumen (15 €)."] } },

    { id:"kiel", icon:"🚆", titel:"Samstag in Kiel",
      A:{ info:"🚆 Zug Plön → Kiel (Fahrt: 35 Minuten):\n9:05 · 10:05 · 11:05 Uhr\nTicket hin und zurück: 9 €",
          fragen:[ { f:"Wann macht der Weihnachtsmarkt auf?", o:["Um 11 Uhr.","Um 10 Uhr.","Um 12 Uhr."] },
                   { f:"Bis wann regnet es?", o:["Bis 12 Uhr.","Bis 10 Uhr.","Den ganzen Tag."] },
                   { f:"Wann muss dein Partner zu Hause sein?", o:["Um 18 Uhr.","Um 12 Uhr.","Um 11 Uhr."] } ] },
      B:{ info:"☔ Samstag in Kiel:\nRegen bis 12 Uhr, dann Sonne.\nSchwimmbad: ab 10 Uhr\nWeihnachtsmarkt: ab 11 Uhr\nDu musst um 18 Uhr zu Hause sein.",
          fragen:[ { f:"Wie lange fährt der Zug nach Kiel?", o:["35 Minuten.","9 Minuten.","Eine Stunde."] },
                   { f:"Was kostet das Ticket hin und zurück?", o:["9 €","35 €","5 €"] },
                   { f:"Wann fährt der erste Zug?", o:["Um 9:05 Uhr.","Um 10:05 Uhr.","Um 11:05 Uhr."] } ] },
      zusammen:{ f:"Ihr wollt um 10 Uhr ins Schwimmbad – genau, wenn es aufmacht. Welchen Zug nehmt ihr?", o:["Den Zug um 9:05 Uhr.","Den Zug um 10:05 Uhr.","Den Zug um 11:05 Uhr."] } }
  ],
  chatHilfen:["Was steht bei dir?","Wann …?","Wie viel kostet …?","Wo …?","Kannst du das wiederholen?","Danke! 👍","Ich bin fertig! ✅"]
};
