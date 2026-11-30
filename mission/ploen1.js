/* MISSION PLÖN – Ein Tag in Plön (A2, große Wiederholung)
   Vier Ideen unter einem Dach:
   1) Lern-Check → persönliche Lernlandkarte (⭐ Pflicht-Stationen)
   2) Ein Tag in Plön: 7 Stationen von 7:00 bis 20:00 Uhr
   3) Escape-Room: Jede Station gibt dem Team einen Buchstaben → Tresor-Wort
   4) Redaktion: An jeder Station schreibt man einen kurzen Text für die Klassen-Zeitung
   Bei Auswahl-Aufgaben ist o[0] immer richtig (auf dem Handy wird gemischt).
   th = Hilfe-Thema (hilfe.js) */
window.MISSIONEN = window.MISSIONEN || {};
window.MISSIONEN.ploen1 = {
  titel: "Mission Plön: Ein Tag in Plön",
  zeitung: "Plöner Jugend-Zeitung",
  code: "SCHLOSS",
  codeTipp: "Ein großes, weißes Haus am See in Plön. Früher hat dort ein König gewohnt.",
  themen: { perfekt:"Perfekt", trennbar:"Verben mit 2 Teilen", modal:"können, müssen …", imperativ:"Imperativ", akkusativ:"Akkusativ", dativ:"Dativ", wowohin:"Wo? / Wohin?", praep:"zu, nach, mit", etwas:"etwas · nichts · alles", welch:"Welcher? – Der da!", satzbau:"Verb an Platz 2" },

  /* ---------- 1) Lern-Check: 2 Fragen pro Thema ---------- */
  check: [
    { th:"perfekt",  f:"Gestern ___ ich Pizza gegessen.", o:["habe","bin","hat"] },
    { th:"perfekt",  f:"Am Samstag ___ wir nach Kiel gefahren.", o:["sind","haben","seid"] },
    { th:"trennbar", f:"Ich ___ jeden Tag um 6:30 Uhr ___.", o:["stehe … auf","aufstehe … –","stehe … an"] },
    { th:"trennbar", f:"Wann ___ der Film ___?", o:["fängt … an","anfängt … –","fängt … auf"] },
    { th:"modal",    f:"___ du heute mit ins Kino kommen?", o:["Willst","Will","Wollt"] },
    { th:"modal",    f:"Ich ___ heute nicht kommen. Ich bin krank.", o:["kann","kannst","können"] },
    { th:"imperativ",f:"Du bist müde. Deine Mutter sagt: „___ jetzt ins Bett!“", o:["Geh","Gehst","Gehen"] },
    { th:"imperativ",f:"Höflich zur Lehrerin: „___ bitte langsam!“", o:["Sprechen Sie","Sprich Sie","Sie sprechen"] },
    { th:"akkusativ",f:"Ich kaufe ___ Pullover.", o:["einen","ein","einem"] },
    { th:"akkusativ",f:"Hast du ___ Schlüssel?", o:["den","der","dem"] },
    { th:"dativ",    f:"Ich fahre mit ___ Fahrrad zur Schule.", o:["dem","das","den"] },
    { th:"dativ",    f:"Ich gebe ___ Mutter eine Blume.", o:["meiner","meine","meinen"] },
    { th:"wowohin",  f:"Das Buch liegt ___ Tisch.", o:["auf dem","auf den","auf der"] },
    { th:"wowohin",  f:"Ich lege das Buch ___ Tisch.", o:["auf den","auf dem","auf der"] },
    { th:"praep",    f:"Ich gehe heute ___ Arzt.", o:["zum","zur","nach"] },
    { th:"praep",    f:"Am Wochenende fahre ich ___ Hamburg.", o:["nach","zu","zum"] },
    { th:"etwas",    f:"Ich habe Hunger. Ich habe heute noch ___ gegessen.", o:["nichts","alles","etwas"] },
    { th:"etwas",    f:"Hast du ___ verstanden? – Ja, 100 %!", o:["alles","nichts","welches"] },
    { th:"welch",    f:"___ Jacke gefällt dir? – Die blaue.", o:["Welche","Welcher","Welches"] },
    { th:"welch",    f:"Welchen Hut kaufst du? – ___ da oben.", o:["Den","Der","Das"] },
    { th:"satzbau",  f:"Welcher Satz ist richtig?", o:["Heute spiele ich Fußball.","Heute ich spiele Fußball.","Heute Fußball ich spiele."] },
    { th:"satzbau",  f:"Welcher Satz ist richtig?", o:["Am Montag habe ich Deutsch.","Am Montag ich habe Deutsch.","Ich am Montag habe Deutsch."] }
  ],

  /* ---------- 2–4) Die Stationen: ein Tag in Plön ---------- */
  stationen: [
    { id:"s1", zeit:"7:00", e:"⏰", ort:"Zuhause", titel:"Der Wecker klingelt", buchstabe:"S", th:["trennbar","imperativ","satzbau"],
      story:"Es ist 7:00 Uhr. Der Wecker klingelt. Mama ist schon weg. Am Kühlschrank hängt ein Zettel.",
      text:{ kopf:"📝 Zettel am Kühlschrank", inhalt:"Guten Morgen! Ich bin schon bei der Arbeit. Steh bitte pünktlich auf! Dein Bus fährt um 7:40 Uhr. Nimm deinen Schlüssel mit! Im Kühlschrank ist Milch. Kauf bitte nach der Schule Brot. Kuss, Mama" },
      aufgaben:[
        { t:"m", f:"Wann fährt der Bus?", o:["Um 7:40 Uhr.","Um 7:00 Uhr.","Um 7:14 Uhr."] },
        { t:"m", f:"Was soll man nach der Schule kaufen?", o:["Brot.","Milch.","Einen Schlüssel."] },
        { t:"m", th:"imperativ", f:"Mama schreibt: „___ bitte pünktlich auf!“", o:["Steh","Stehst","Stehen"] },
        { t:"m", th:"trennbar", f:"Ich ___ meinen Schlüssel ___.", o:["nehme … mit","mitnehme … –","nehme … an"] },
        { t:"s", th:"satzbau", w:["Um","sieben","Uhr","stehe","ich","auf"], p:".", a:["ich stehe um sieben uhr auf"] }
      ],
      schreiben:{ ressort:"☀️ Mein Morgen", auftrag:"Wie ist dein Morgen? Schreib 3 Sätze: Wann stehst du auf? Was isst du? Wie kommst du zur Schule?", muster:"Ich stehe um … auf. Ich esse … Ich fahre mit …", min:12 } },

    { id:"s2", zeit:"7:40", e:"🚌", ort:"Bushaltestelle", titel:"Der Bus kommt nicht!", buchstabe:"C", th:["praep","dativ","wowohin"],
      story:"Du stehst an der Haltestelle „Markt“. Aber kein Bus kommt! Da hängt ein Schild.",
      text:{ kopf:"⚠️ Schild an der Haltestelle", inhalt:"Achtung! Wegen Bauarbeiten hält die Linie 340 heute nicht am Markt. Bitte gehen Sie zur Haltestelle „Schloss“. Das sind 5 Minuten zu Fuß. Die Busse fahren alle 20 Minuten." },
      aufgaben:[
        { t:"m", f:"Wo hält der Bus heute nicht?", o:["Am Markt.","Am Schloss.","An der Schule."] },
        { t:"m", f:"Wie oft fährt der Bus?", o:["Alle 20 Minuten.","Alle 5 Minuten.","Jede Stunde."] },
        { t:"m", th:"praep", f:"Ich gehe jetzt ___ Haltestelle „Schloss“.", o:["zur","zum","nach"] },
        { t:"m", th:"dativ", f:"Ich fahre jeden Tag mit ___ Bus.", o:["dem","den","der"] },
        { t:"m", th:"wowohin", f:"Die Schule ist ___ Kirche.", o:["neben der","neben die","neben den"] }
      ],
      schreiben:{ ressort:"🚌 Unterwegs in Plön", auftrag:"Wie kommst du zur Schule? Schreib 3 Sätze. Wörter: zu Fuß, mit dem Bus, mit dem Fahrrad, links, rechts, geradeaus, neben …", muster:"Ich gehe zuerst … Dann fahre ich mit … Die Schule ist neben …", min:12 } },

    { id:"s3", zeit:"8:00", e:"🏫", ort:"Schule", titel:"Was hast du gemacht?", buchstabe:"H", th:["perfekt","etwas","satzbau"],
      story:"Du bist pünktlich in der Schule! Die Lehrerin fragt: „Was habt ihr am Wochenende gemacht?“ Aysel erzählt.",
      text:{ kopf:"🗣️ Aysel erzählt", inhalt:"Am Samstag habe ich lange geschlafen. Dann bin ich mit meiner Schwester in die Stadt gefahren. Wir haben etwas gegessen und Schuhe gekauft. Am Sonntag habe ich nichts gemacht – nur Musik gehört!" },
      aufgaben:[
        { t:"m", f:"Was hat Aysel am Sonntag gemacht?", o:["Musik gehört.","Schuhe gekauft.","Lange geschlafen."] },
        { t:"m", th:"perfekt", f:"Aysel ___ in die Stadt gefahren.", o:["ist","hat","sind"] },
        { t:"m", th:"perfekt", f:"kaufen → Wir haben Schuhe ___.", o:["gekauft","gekaufen","kauft"] },
        { t:"m", th:"etwas", f:"Hast du ___ gegessen? – Ja, ein Brötchen.", o:["etwas","nichts","alles"] },
        { t:"s", th:"satzbau", w:["Gestern","habe","ich","Hausaufgaben","gemacht"], p:".", a:["ich habe gestern hausaufgaben gemacht"] }
      ],
      schreiben:{ ressort:"🎉 Unser Wochenende", auftrag:"Was hast du am Wochenende gemacht? Schreib 3 Sätze im Perfekt.", muster:"Am Samstag habe ich … Dann bin ich … Am Sonntag habe ich …", min:12 } },

    { id:"s4", zeit:"13:00", e:"🛍️", ort:"Im Geschäft", titel:"Die neue Jacke", buchstabe:"L", th:["welch","akkusativ"],
      story:"Nach der Schule gehst du in die Stadt. Du brauchst eine Jacke für den Winter.",
      text:{ kopf:"💬 Im Geschäft", inhalt:"Verkäuferin: Kann ich helfen?\nDu: Ja, ich suche eine Jacke.\nVerkäuferin: Welche Farbe? Hier sind eine blaue und eine schwarze.\nDu: Die blaue gefällt mir. Was kostet sie?\nVerkäuferin: 49,90 €. Aber heute gibt es 10 € Rabatt." },
      aufgaben:[
        { t:"m", f:"Was kostet die blaue Jacke heute?", o:["39,90 €","49,90 €","10 €"] },
        { t:"m", th:"welch", f:"___ Pullover gefällt dir? – Der graue.", o:["Welcher","Welche","Welches"] },
        { t:"m", th:"welch", f:"Welches T-Shirt nimmst du? – ___ rote.", o:["Das","Die","Den"] },
        { t:"m", th:"welch", f:"Welchen Schal kaufst du? – ___ da links.", o:["Den","Der","Dem"] },
        { t:"m", th:"akkusativ", f:"Ich brauche ___ Mütze.", o:["eine","einen","ein"] }
      ],
      schreiben:{ ressort:"🏷️ Anzeigen", auftrag:"Schreib eine Anzeige: Du verkaufst etwas (Fahrrad, Handy, Jacke …). Was ist es? Wie ist es? Was kostet es? (Bitte keine Telefonnummer!)", muster:"Verkaufe mein Fahrrad. Es ist rot und fast neu. Es kostet 50 €.", min:10 } },

    { id:"s5", zeit:"15:00", e:"🩺", ort:"Beim Arzt", titel:"Ich bin krank", buchstabe:"O", th:["modal","imperativ"],
      story:"Am Nachmittag hast du Kopfschmerzen und Fieber. Du rufst in der Praxis an und bekommst einen Termin.",
      text:{ kopf:"📄 Terminkarte", inhalt:"Praxis Dr. Yilmaz · Ihr Termin: Donnerstag, 3. Dezember, 9:15 Uhr. Bitte bringen Sie Ihre Versichertenkarte mit. Können Sie nicht kommen? Bitte rufen Sie an!" },
      aufgaben:[
        { t:"m", f:"Wann ist der Termin?", o:["Am Donnerstag um 9:15 Uhr.","Am Dienstag um 9:15 Uhr.","Am Donnerstag um 3 Uhr."] },
        { t:"m", f:"Was soll man mitbringen?", o:["Die Versichertenkarte.","Einen Brief.","Das Rezept."] },
        { t:"m", th:"modal", f:"Der Arzt sagt: „Du hast Fieber. Du ___ heute keinen Sport machen.“", o:["darfst","darf","dürfen"] },
        { t:"m", th:"modal", f:"Ich ___ jeden Tag drei Tabletten nehmen.", o:["muss","musst","müssen"] },
        { t:"m", th:"imperativ", f:"Der Arzt sagt zu dir: „___ viel Tee!“", o:["Trink","Trinkst","Trinken"] }
      ],
      schreiben:{ ressort:"💊 Tipps vom Doktor", auftrag:"Dein Freund ist erkältet. Gib ihm 3 Tipps im Imperativ.", muster:"Trink viel Tee! Schlaf viel! Geh heute nicht raus!", min:8 } },

    { id:"s6", zeit:"17:00", e:"🏊", ort:"Schwimmhalle", titel:"Freizeit in Plön", buchstabe:"S", th:["modal","trennbar","satzbau"],
      story:"Am Abend geht es dir besser. Deine Freundin fragt: „Kommst du mit schwimmen?“ An der Schwimmhalle hängt ein Plakat.",
      text:{ kopf:"🏊 Schwimmhalle Plön", inhalt:"Montag: geschlossen · Dienstag bis Freitag: 14 bis 21 Uhr · Samstag und Sonntag: 10 bis 18 Uhr · Eintritt: Jugendliche bis 16 Jahre 3 €, Erwachsene 5 €" },
      aufgaben:[
        { t:"m", f:"Kann man am Montag schwimmen?", o:["Nein, die Halle ist geschlossen.","Ja, von 14 bis 21 Uhr.","Ja, von 10 bis 18 Uhr."] },
        { t:"m", f:"Du bist 15 Jahre alt. Was kostet der Eintritt?", o:["3 €","5 €","15 €"] },
        { t:"m", th:"modal", f:"___ ihr am Samstag mitkommen?", o:["Wollt","Willst","Wollen"] },
        { t:"m", th:"trennbar", f:"Das Training ___ um 17 Uhr ___.", o:["fängt … an","anfängt … –","fängt … mit"] },
        { t:"s", th:"satzbau", w:["Heute","kann","ich","nicht","mitkommen"], p:".", a:["ich kann heute nicht mitkommen"] }
      ],
      schreiben:{ ressort:"⚽ Sport & Freizeit", auftrag:"Was machst du gern in deiner Freizeit? Wann? Wo? Mit wem? Schreib 3 Sätze.", muster:"Ich spiele gern … Ich spiele am … mit … Das macht Spaß, …", min:12 } },

    { id:"s7", zeit:"20:00", e:"🌙", ort:"Zuhause", titel:"Eine Nachricht", buchstabe:"S", th:["etwas","praep","dativ"],
      story:"Es ist 20 Uhr. Du liegst auf dem Sofa. Dein Handy macht „Pling!“ – eine Nachricht von Leon.",
      text:{ kopf:"📱 Nachricht von Leon", inhalt:"Hey! Morgen ist Kinoabend 🎬 Willst du mitkommen? Der Film fängt um 19:30 Uhr an. Wir treffen uns um 19 Uhr vor dem Kino. Bring bitte etwas zu trinken mit! Leon" },
      aufgaben:[
        { t:"m", f:"Wann treffen sie sich?", o:["Um 19 Uhr.","Um 19:30 Uhr.","Um 20 Uhr."] },
        { t:"m", f:"Wo treffen sie sich?", o:["Vor dem Kino.","Im Kino.","Am Bahnhof."] },
        { t:"m", th:"etwas", f:"Was soll man mitbringen?", o:["Etwas zu trinken.","Nichts.","Alles."] },
        { t:"m", th:"praep", f:"Ich gehe morgen mit Leon ___ Kino.", o:["ins","in die","nach"] },
        { t:"m", th:"dativ", f:"Ich schreibe ___ Freund eine Nachricht.", o:["meinem","meinen","mein"] }
      ],
      schreiben:{ ressort:"✉️ Leserbriefe", auftrag:"Antworte Leon: Kommst du mit? Ja oder nein – und warum? Schreib 2–3 Sätze.", muster:"Hallo Leon, danke! Ich komme gern mit. Ich bringe … mit.", min:10 } }
  ]
};
