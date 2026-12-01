/* =========================================================
   JEOPARDY-SHOW – Fragenkatalog
   Jede Kategorie hat 10 Fragen: 2 pro Stufe (1 = leicht … 5 = schwer).
   o[0] ist immer richtig – im Spiel werden die Antworten gemischt (A–D, am Beamer und am Handy gleich).
   Neue Kategorie: einfach ein weiteres Objekt { id, name, icon, farbe, fragen:[ {s, f, o} … ] } anhängen.
   ========================================================= */
window.JEOPARDY_KATEGORIEN = [
  { id:"de", name:"Deutschland", icon:"🇩🇪", fragen:[
    { s:1, f:"Was ist die Hauptstadt von Deutschland?", o:["Berlin","München","Hamburg","Bonn"] },
    { s:1, f:"Welche Farben hat die deutsche Flagge?", o:["Schwarz, Rot, Gold","Schwarz, Rot, Weiß","Rot, Weiß, Blau","Schwarz, Gelb, Grün"] },
    { s:2, f:"Wie viele Bundesländer hat Deutschland?", o:["16","12","20","9"] },
    { s:2, f:"An welchem Meer liegt Kiel?", o:["an der Ostsee","an der Nordsee","am Mittelmeer","am Schwarzen Meer"] },
    { s:3, f:"Welcher Fluss fließt durch Köln?", o:["der Rhein","die Elbe","die Donau","die Spree"] },
    { s:3, f:"Wie heißt der höchste Berg Deutschlands?", o:["die Zugspitze","der Brocken","der Feldberg","der Watzmann"] },
    { s:4, f:"Welches Bundesland ist am größten (Fläche)?", o:["Bayern","Niedersachsen","Nordrhein-Westfalen","Baden-Württemberg"] },
    { s:4, f:"An wie viele Nachbarländer grenzt Deutschland?", o:["9","5","7","12"] },
    { s:5, f:"Welches Bundesland hat die meisten Einwohner?", o:["Nordrhein-Westfalen","Bayern","Baden-Württemberg","Berlin"] },
    { s:5, f:"Wie heißt die größte Insel Deutschlands?", o:["Rügen","Sylt","Fehmarn","Usedom"] } ] },

  { id:"geschichte", name:"Geschichte", icon:"🏛️", fragen:[
    { s:1, f:"In welchem Jahr fiel die Berliner Mauer?", o:["1989","1945","1961","2000"] },
    { s:1, f:"Wann endete der Zweite Weltkrieg in Europa?", o:["1945","1918","1939","1950"] },
    { s:2, f:"In welchem Jahr wurde die Berliner Mauer gebaut?", o:["1961","1949","1971","1989"] },
    { s:2, f:"In welchem Jahr wurde Deutschland wiedervereinigt?", o:["1990","1989","1945","2000"] },
    { s:3, f:"Wer erfand in Europa den Buchdruck mit beweglichen Buchstaben?", o:["Johannes Gutenberg","Martin Luther","Albert Einstein","Karl der Große"] },
    { s:3, f:"Wer war der erste Bundeskanzler der Bundesrepublik?", o:["Konrad Adenauer","Willy Brandt","Helmut Kohl","Otto von Bismarck"] },
    { s:4, f:"Wen nannte man den „Eisernen Kanzler“?", o:["Otto von Bismarck","Konrad Adenauer","Helmut Schmidt","Friedrich den Großen"] },
    { s:4, f:"In welchem Jahr begann der Erste Weltkrieg?", o:["1914","1918","1939","1871"] },
    { s:5, f:"In welchem Jahr wurde das Deutsche Kaiserreich gegründet?", o:["1871","1815","1918","1848"] },
    { s:5, f:"Welche Stadt war von 1949 bis 1990 Regierungssitz der Bundesrepublik?", o:["Bonn","Frankfurt am Main","Berlin","Köln"] } ] },

  { id:"welt", name:"Welt & Länder", icon:"🌍", fragen:[
    { s:1, f:"Welcher Kontinent ist der größte?", o:["Asien","Afrika","Europa","Südamerika"] },
    { s:1, f:"Was ist die Hauptstadt von Frankreich?", o:["Paris","Lyon","Rom","Madrid"] },
    { s:2, f:"Wie heißt der längste Fluss Afrikas?", o:["der Nil","der Kongo","der Niger","der Sambesi"] },
    { s:2, f:"In welchem Land stehen die Pyramiden von Gizeh?", o:["Ägypten","Mexiko","Peru","Sudan"] },
    { s:3, f:"Welches Land hat die meisten Einwohner der Welt?", o:["Indien","China","USA","Indonesien"] },
    { s:3, f:"Was ist die Hauptstadt von Australien?", o:["Canberra","Sydney","Melbourne","Perth"] },
    { s:4, f:"Welcher Ozean ist der größte?", o:["der Pazifik","der Atlantik","der Indische Ozean","das Nordpolarmeer"] },
    { s:4, f:"Wie viele Länder gehören zur Europäischen Union? (Stand 2025)", o:["27","15","30","50"] },
    { s:5, f:"Welches ist das kleinste Land der Welt?", o:["die Vatikanstadt","Monaco","San Marino","Liechtenstein"] },
    { s:5, f:"Welche ist die größte heiße Wüste der Welt?", o:["die Sahara","die Gobi","die Kalahari","die Atacama"] } ] },

  { id:"natur", name:"Natur & Wissenschaft", icon:"🔬", fragen:[
    { s:1, f:"Wie viele Planeten hat unser Sonnensystem?", o:["8","9","7","12"] },
    { s:1, f:"Bei wie viel Grad Celsius gefriert Wasser?", o:["0 °C","10 °C","−10 °C","100 °C"] },
    { s:2, f:"Welcher Planet ist der Sonne am nächsten?", o:["Merkur","Venus","Mars","Erde"] },
    { s:2, f:"Was brauchen Pflanzen für die Photosynthese?", o:["Licht, Wasser und CO₂","nur Wasser","Sauerstoff und Zucker","Salz und Erde"] },
    { s:3, f:"Was ist die chemische Formel von Wasser?", o:["H₂O","CO₂","O₂","NaCl"] },
    { s:3, f:"Welcher Planet ist der größte?", o:["Jupiter","Saturn","Erde","Neptun"] },
    { s:4, f:"Wie schnell ist das Licht ungefähr?", o:["300.000 km pro Sekunde","300 km pro Sekunde","3.000 km pro Stunde","30.000 km pro Sekunde"] },
    { s:4, f:"Was ist das härteste natürliche Material?", o:["Diamant","Gold","Eisen","Granit"] },
    { s:5, f:"Wer entwickelte die Relativitätstheorie?", o:["Albert Einstein","Isaac Newton","Marie Curie","Max Planck"] },
    { s:5, f:"Welches Gas ist am meisten in der Luft?", o:["Stickstoff","Sauerstoff","Kohlendioxid","Wasserstoff"] } ] },

  { id:"tiere", name:"Tiere", icon:"🐾", fragen:[
    { s:1, f:"Welches ist das größte Landtier?", o:["der Elefant","die Giraffe","das Nashorn","der Eisbär"] },
    { s:1, f:"Wie viele Beine hat eine Spinne?", o:["8","6","10","4"] },
    { s:2, f:"Welches ist das schnellste Landtier?", o:["der Gepard","der Löwe","das Pferd","der Hase"] },
    { s:2, f:"Was frisst ein Panda vor allem?", o:["Bambus","Fisch","Fleisch","Gras"] },
    { s:3, f:"Wie heißt ein junges Pferd?", o:["Fohlen","Kalb","Lamm","Ferkel"] },
    { s:3, f:"Welches Säugetier kann fliegen?", o:["die Fledermaus","der Pinguin","das Eichhörnchen","der Strauß"] },
    { s:4, f:"Wie viele Herzen hat ein Oktopus?", o:["3","1","2","8"] },
    { s:4, f:"Welches ist das größte Tier der Welt?", o:["der Blauwal","der Elefant","der Walhai","die Giraffe"] },
    { s:5, f:"Wie lange ist eine Elefantenkuh ungefähr trächtig (schwanger)?", o:["fast 2 Jahre","9 Monate","6 Monate","3 Jahre"] },
    { s:5, f:"Welcher Vogel kann rückwärts fliegen?", o:["der Kolibri","der Spatz","der Adler","die Taube"] } ] },

  { id:"sport", name:"Sport", icon:"⚽", fragen:[
    { s:1, f:"Wie viele Spieler hat eine Fußballmannschaft auf dem Platz?", o:["11","9","12","10"] },
    { s:1, f:"Wie oft finden die Olympischen Sommerspiele statt?", o:["alle 4 Jahre","jedes Jahr","alle 2 Jahre","alle 5 Jahre"] },
    { s:2, f:"In welchem Jahr wurde Deutschland zum ersten Mal Fußball-Weltmeister?", o:["1954","1974","1990","2014"] },
    { s:2, f:"Wie viele Ringe hat das olympische Symbol?", o:["5","4","6","7"] },
    { s:3, f:"Wie lang ist ein Marathon?", o:["42,195 km","21 km","50 km","30 km"] },
    { s:3, f:"In welcher Sportart gibt es einen „Slam Dunk“?", o:["Basketball","Volleyball","Tennis","Handball"] },
    { s:4, f:"Wie viele Spieler hat eine Handballmannschaft auf dem Feld (mit Torwart)?", o:["7","6","9","11"] },
    { s:4, f:"Wo fanden 1896 die ersten Olympischen Spiele der Neuzeit statt?", o:["in Athen","in Paris","in London","in Rom"] },
    { s:5, f:"Wie viele Punkte bringt ein Touchdown im American Football?", o:["6","3","7","2"] },
    { s:5, f:"Wie heißt das berühmte Tennisturnier auf Rasen in London?", o:["Wimbledon","Roland Garros","US Open","Davis Cup"] } ] },

  { id:"musik", name:"Musik & Film", icon:"🎬", fragen:[
    { s:1, f:"Wie viele Saiten hat eine normale Gitarre?", o:["6","4","5","8"] },
    { s:1, f:"Wie heißt die berühmte Maus von Walt Disney?", o:["Micky Maus","Jerry","Speedy","Pinky"] },
    { s:2, f:"Welcher berühmte Komponist wurde in Bonn geboren?", o:["Ludwig van Beethoven","Wolfgang Amadeus Mozart","Johann Sebastian Bach","Frédéric Chopin"] },
    { s:2, f:"Wie viele Tasten hat ein normales Klavier?", o:["88","64","100","72"] },
    { s:3, f:"In welcher Stadt wurde Mozart geboren?", o:["Salzburg","Wien","Berlin","Prag"] },
    { s:3, f:"Was ist ein „Blockbuster“?", o:["ein sehr erfolgreicher Film","ein Musikinstrument","ein Tanz","ein Computerspiel"] },
    { s:4, f:"Wie heißt der wichtigste Filmpreis der USA?", o:["der Oscar","der Grammy","der Emmy","die Goldene Palme"] },
    { s:4, f:"Wie heißt das große Filmfestival in Berlin?", o:["die Berlinale","die Biennale","die documenta","die Gamescom"] },
    { s:5, f:"Wer schrieb den Text der „Ode an die Freude“, die Beethoven vertonte?", o:["Friedrich Schiller","Johann Wolfgang von Goethe","Heinrich Heine","Bertolt Brecht"] },
    { s:5, f:"Wie viele Sinfonien hat Beethoven komponiert?", o:["9","5","12","41"] } ] },

  { id:"essen", name:"Essen & Trinken", icon:"🍽️", fragen:[
    { s:1, f:"Aus welchem Land kommt die Pizza?", o:["Italien","Frankreich","Spanien","Griechenland"] },
    { s:1, f:"Woraus macht man Pommes frites?", o:["aus Kartoffeln","aus Reis","aus Mais","aus Äpfeln"] },
    { s:2, f:"Was ist eine Brezel?", o:["ein Gebäck","eine Wurst","ein Käse","eine Suppe"] },
    { s:2, f:"Welche Stadt in Schleswig-Holstein ist berühmt für Marzipan?", o:["Lübeck","Kiel","Flensburg","Husum"] },
    { s:3, f:"Woraus macht man Sauerkraut?", o:["aus Weißkohl","aus Salat","aus Spinat","aus Zwiebeln"] },
    { s:3, f:"Welches Getreide nimmt man für dunkles Brot wie Schwarzbrot?", o:["Roggen","Reis","Mais","Hirse"] },
    { s:4, f:"In welcher Stadt wurde die Currywurst erfunden?", o:["in Berlin","in Stuttgart","in München","in Köln"] },
    { s:4, f:"Woraus macht man Schokolade?", o:["aus Kakaobohnen","aus Kaffeebohnen","aus Nüssen","aus Zuckerrohr"] },
    { s:5, f:"Wie viele Brotsorten gibt es in Deutschland ungefähr?", o:["über 3.000","etwa 100","etwa 500","etwa 50"] },
    { s:5, f:"Woraus macht man Tofu?", o:["aus Sojabohnen","aus Reis","aus Milch","aus Weizen"] } ] },

  { id:"zahlen", name:"Zahlen & Knobeln", icon:"🧮", fragen:[
    { s:1, f:"Wie viele Minuten hat eine Stunde?", o:["60","100","30","24"] },
    { s:1, f:"Was ist 7 × 8?", o:["56","54","64","48"] },
    { s:2, f:"Wie viele Tage hat ein Schaltjahr?", o:["366","365","364","360"] },
    { s:2, f:"Wie viele Sekunden hat eine Stunde?", o:["3.600","360","6.000","600"] },
    { s:3, f:"Welche Zahl kommt als Nächstes: 2, 4, 8, 16, …?", o:["32","24","20","18"] },
    { s:3, f:"Wie viele Stück sind ein Dutzend?", o:["12","10","20","6"] },
    { s:4, f:"Was ist die Hälfte von einem Viertel?", o:["ein Achtel","ein Halb","ein Drittel","ein Sechstel"] },
    { s:4, f:"Wie viele Ecken hat ein Würfel?", o:["8","6","12","4"] },
    { s:5, f:"Ein Vater ist 30 Jahre älter als sein Sohn. In 10 Jahren ist er doppelt so alt. Wie alt ist der Sohn heute?", o:["20","10","15","30"] },
    { s:5, f:"Welche römische Zahl bedeutet 50?", o:["L","C","V","D"] } ] },

  { id:"sprache", name:"Deutsche Sprache", icon:"🗣️", fragen:[
    { s:1, f:"Welcher Artikel passt: ___ Haus?", o:["das","der","die","den"] },
    { s:1, f:"Was ist das Gegenteil von „groß“?", o:["klein","lang","alt","dick"] },
    { s:2, f:"Was ist der Plural von „das Kind“?", o:["die Kinder","die Kinds","die Kinde","die Kindern"] },
    { s:2, f:"Was bedeutet „Ich drücke dir die Daumen“?", o:["Ich wünsche dir Glück.","Ich tue dir weh.","Ich helfe dir beim Kochen.","Ich bin wütend."] },
    { s:3, f:"Was bedeutet „Tomaten auf den Augen haben“?", o:["etwas Wichtiges nicht sehen","sehr müde sein","traurig sein","Hunger haben"] },
    { s:3, f:"Welchen Buchstaben gibt es im Deutschen, aber nicht im Englischen?", o:["ß","k","w","z"] },
    { s:4, f:"Was bedeutet „Das ist nicht mein Bier“?", o:["Das ist nicht mein Problem.","Ich trinke kein Bier.","Das gehört mir nicht.","Ich habe keinen Durst."] },
    { s:4, f:"Wie heißt das Perfekt von „gehen“? Ich bin …", o:["gegangen","gegeht","gegingen","gehen"] },
    { s:5, f:"Wie viele Fälle (Kasus) hat die deutsche Sprache?", o:["4","3","6","2"] },
    { s:5, f:"Was bedeutet „Ich verstehe nur Bahnhof“?", o:["Ich verstehe gar nichts.","Ich warte auf den Zug.","Ich mag Züge.","Ich bin am Bahnhof."] } ] },

  { id:"frage", name:"Frage gesucht!", icon:"❓", info:"Typisch Jeopardy: Die Antwort ist da – welche Frage passt?", fragen:[
    { s:1, f:"Antwort: „Ich heiße Mina.“ Welche Frage passt?", o:["Wie heißt du?","Wo heißt du?","Wer heißt du?","Was heißt du?"] },
    { s:1, f:"Antwort: „Ich komme aus Kiel.“ Welche Frage passt?", o:["Woher kommst du?","Wohin kommst du?","Wo kommst du?","Wann kommst du?"] },
    { s:2, f:"Antwort: „Es ist halb drei.“ Welche Frage passt?", o:["Wie spät ist es?","Wie alt ist es?","Wo ist es?","Wie viel ist es?"] },
    { s:2, f:"Antwort: „Ich bin 16 Jahre alt.“ Welche Frage passt?", o:["Wie alt bist du?","Wie viel bist du?","Wann bist du alt?","Wie lange bist du?"] },
    { s:3, f:"Antwort: „Ich fahre mit dem Bus.“ Welche Frage passt?", o:["Wie kommst du zur Schule?","Wo fährst du?","Wann fährst du?","Wer fährt?"] },
    { s:3, f:"Antwort: „Das kostet 3 Euro.“ Welche Frage passt?", o:["Was kostet das?","Wie viele kostet das?","Wo kostet das?","Wer kostet das?"] },
    { s:4, f:"Antwort: „Weil ich krank bin.“ Welche Frage passt?", o:["Warum kommst du nicht?","Wann kommst du nicht?","Wie kommst du nicht?","Wo kommst du nicht?"] },
    { s:4, f:"Antwort: „Mit meiner Schwester.“ Welche Frage passt?", o:["Mit wem gehst du ins Kino?","Wen gehst du ins Kino?","Wer geht ins Kino?","Wohin gehst du mit?"] },
    { s:5, f:"Antwort: „Den roten Pullover.“ Welche Frage passt?", o:["Welchen Pullover nimmst du?","Welcher Pullover nimmst du?","Welches Pullover nimmst du?","Was Pullover nimmst du?"] },
    { s:5, f:"Antwort: „Seit drei Jahren.“ Welche Frage passt?", o:["Seit wann wohnst du hier?","Wann wohnst du hier?","Wie wohnst du hier?","Bis wann wohnst du hier?"] } ] },

  { id:"feste", name:"Feste & Bräuche", icon:"🎉", fragen:[
    { s:1, f:"Wann ist Silvester?", o:["am 31. Dezember","am 1. Januar","am 24. Dezember","am 6. Dezember"] },
    { s:1, f:"Was versteckt man in Deutschland zu Ostern?", o:["bunte Eier","Geschenke unter einem Baum","Kerzen","Kürbisse"] },
    { s:2, f:"Wann ist der Tag der Deutschen Einheit?", o:["am 3. Oktober","am 9. November","am 1. Mai","am 31. Oktober"] },
    { s:2, f:"Was stellen Kinder am Abend vor dem 6. Dezember vor die Tür?", o:["Stiefel oder Schuhe","einen Teller","eine Kerze","einen Tannenbaum"] },
    { s:3, f:"Wie viele Kerzen hat ein Adventskranz?", o:["4","7","3","24"] },
    { s:3, f:"In welchem Monat beginnt das Oktoberfest in München?", o:["im September","im Oktober","im August","im November"] },
    { s:4, f:"Was feiert man am 11. November mit Laternen?", o:["Sankt Martin","Halloween","Karneval","Erntedank"] },
    { s:4, f:"Was ist Newroz (Nouruz)?", o:["das Neujahrsfest im Frühling","ein Erntefest im Herbst","ein Winterfest","ein Sportfest"] },
    { s:5, f:"In welchen Städten feiert man besonders groß Karneval?", o:["Köln, Mainz und Düsseldorf","Kiel und Lübeck","Berlin und Potsdam","Dresden und Leipzig"] },
    { s:5, f:"Was ist ein „Polterabend“?", o:["eine Feier vor der Hochzeit, bei der Geschirr zerbricht","ein Abend mit Gewitter","ein Fest zum Schulanfang","eine Feier nach dem Umzug"] } ] },

  { id:"erfindungen", name:"Erfindungen", icon:"💡", fragen:[
    { s:1, f:"Wofür benutzt man einen Kompass?", o:["um die Himmelsrichtung zu finden","um die Zeit zu messen","um etwas zu wiegen","um die Temperatur zu messen"] },
    { s:1, f:"Was hat Carl Benz erfunden?", o:["das Auto","das Fahrrad","das Flugzeug","das Telefon"] },
    { s:2, f:"In welchem Land wurde das Papier erfunden?", o:["in China","in Ägypten","in Griechenland","in Deutschland"] },
    { s:2, f:"Wie heißen die Brüder, die 1903 das erste Motorflugzeug flogen?", o:["die Gebrüder Wright","die Gebrüder Grimm","die Gebrüder Lumière","die Gebrüder Marx"] },
    { s:3, f:"Was erfand Karl Drais 1817?", o:["die Laufmaschine (Vorläufer des Fahrrads)","die Eisenbahn","das Motorrad","die Straßenbahn"] },
    { s:3, f:"Wer entdeckte die Röntgenstrahlen?", o:["Wilhelm Conrad Röntgen","Robert Koch","Albert Einstein","Johannes Gutenberg"] },
    { s:4, f:"Welche dieser Erfindungen kommt aus Deutschland?", o:["der Buchdruck mit beweglichen Buchstaben","das Papier","das Schießpulver","der Kompass"] },
    { s:4, f:"Was erfand Melitta Bentz 1908?", o:["den Kaffeefilter","den Teebeutel","die Kaffeemaschine","die Spülmaschine"] },
    { s:5, f:"Wofür ist Konrad Zuse bekannt?", o:["für den ersten programmierbaren Computer","für das Telefon","für das Radio","für das Auto"] },
    { s:5, f:"Welcher deutsche Erfinder entwickelte 1876 den Viertaktmotor?", o:["Nicolaus August Otto","Rudolf Diesel","Gottlieb Daimler","Robert Bosch"] } ] },

  { id:"staedte", name:"Städte", icon:"🏙️", fragen:[
    { s:1, f:"Welche ist die größte Stadt Deutschlands?", o:["Berlin","Hamburg","München","Köln"] },
    { s:1, f:"In welcher Stadt steht der berühmte Dom am Rhein mit zwei Türmen?", o:["in Köln","in Berlin","in Hamburg","in Leipzig"] },
    { s:2, f:"Welche Stadt hat den größten Hafen Deutschlands?", o:["Hamburg","Kiel","Bremen","Rostock"] },
    { s:2, f:"Was ist die Hauptstadt von Bayern?", o:["München","Nürnberg","Augsburg","Stuttgart"] },
    { s:3, f:"In welcher Stadt steht das Brandenburger Tor?", o:["in Berlin","in Potsdam","in Brandenburg an der Havel","in Dresden"] },
    { s:3, f:"Welche Stadt nennt man wegen ihrer Hochhäuser „Mainhattan“?", o:["Frankfurt am Main","Mainz","Würzburg","Offenbach"] },
    { s:4, f:"Wo hat das Bundesverfassungsgericht seinen Sitz?", o:["in Karlsruhe","in Berlin","in Leipzig","in Bonn"] },
    { s:4, f:"Was ist die Hauptstadt von Schleswig-Holstein?", o:["Kiel","Lübeck","Flensburg","Neumünster"] },
    { s:5, f:"Welche Stadt gilt als älteste Stadt Deutschlands?", o:["Trier","Berlin","Hamburg","Hannover"] },
    { s:5, f:"Wie heißt der Kanal, der bei Kiel in die Ostsee mündet?", o:["der Nord-Ostsee-Kanal","der Mittellandkanal","der Suezkanal","der Main-Donau-Kanal"] } ] },

  { id:"alltag", name:"Alltag in Deutschland", icon:"🏠", fragen:[
    { s:1, f:"Welche Nummer wählt man für Feuerwehr und Rettungsdienst?", o:["112","110","911","116"] },
    { s:1, f:"Welche Nummer hat die Polizei?", o:["110","112","911","115"] },
    { s:2, f:"In welche Tonne kommt meistens Altpapier?", o:["in die blaue Tonne","in die gelbe Tonne","in die braune Tonne","in die schwarze Tonne"] },
    { s:2, f:"Was bekommt man im Supermarkt für leere Pfandflaschen?", o:["Geld zurück","ein Brot","nichts","eine neue Flasche"] },
    { s:3, f:"Wie nennt man die Ruhe am Sonntag, wenn man keinen Lärm machen soll?", o:["die Sonntagsruhe","die Mittagspause","der Feierabend","die Sperrstunde"] },
    { s:3, f:"Ab wie vielen Jahren darf man in Deutschland allein Auto fahren?", o:["ab 18","ab 16","ab 17","ab 21"] },
    { s:4, f:"Was macht man auf dem Bürgeramt?", o:["die Wohnung anmelden","Brot kaufen","einen Arzttermin machen","Haare schneiden"] },
    { s:4, f:"Was bedeutet ein rundes rotes Verkehrsschild mit einem weißen Balken?", o:["Einfahrt verboten","Halt","Vorfahrt","Parken erlaubt"] },
    { s:5, f:"Wie viele Urlaubstage hat man mindestens im Jahr bei einer 5-Tage-Woche (Gesetz)?", o:["20","10","30","25"] },
    { s:5, f:"Wie schnell muss man nach einem Umzug die neue Wohnung anmelden?", o:["innerhalb von 2 Wochen","am selben Tag","innerhalb von 3 Monaten","innerhalb von 1 Jahr"] } ] },

  { id:"koerper", name:"Körper & Gesundheit", icon:"🫀", fragen:[
    { s:1, f:"Welches Organ pumpt das Blut durch den Körper?", o:["das Herz","die Lunge","der Magen","die Leber"] },
    { s:1, f:"Mit welchem Organ atmen wir?", o:["mit der Lunge","mit dem Magen","mit der Niere","mit der Leber"] },
    { s:2, f:"Wie viele Zähne hat ein Erwachsener (mit Weisheitszähnen)?", o:["32","20","28","40"] },
    { s:2, f:"Wie viele Knochen hat ein erwachsener Mensch ungefähr?", o:["206","100","300","50"] },
    { s:3, f:"Was ist das größte Organ des Menschen?", o:["die Haut","die Leber","das Herz","das Gehirn"] },
    { s:3, f:"Wie viel Blut hat ein Erwachsener ungefähr?", o:["5 bis 6 Liter","1 Liter","10 Liter","20 Liter"] },
    { s:4, f:"Welches Vitamin bildet der Körper mit Sonnenlicht?", o:["Vitamin D","Vitamin C","Vitamin A","Vitamin B12"] },
    { s:4, f:"Wo ist der kleinste Knochen des Menschen?", o:["im Ohr","im Finger","im Fuß","in der Nase"] },
    { s:5, f:"Wie oft schlägt das Herz eines Erwachsenen in Ruhe ungefähr?", o:["60 bis 80 Mal pro Minute","20 bis 30 Mal pro Minute","150 bis 200 Mal pro Minute","5 bis 10 Mal pro Minute"] },
    { s:5, f:"Welche Blutgruppe gilt als „Universalspender“?", o:["0 negativ","AB positiv","A positiv","B negativ"] } ] }
];

/* ---------- Finale: eine Frage, die Teams setzen vorher Punkte ---------- */
window.JEOPARDY_FINALE = [
  { kat:"Deutschland", f:"Welcher ist der längste Fluss in Deutschland?", o:["der Rhein","die Elbe","die Donau","der Main"] },
  { kat:"Geschichte", f:"Was passierte am 9. November 1989?", o:["Die Berliner Mauer fiel.","Deutschland wurde Weltmeister.","Der Euro kam.","Die Bundesrepublik wurde gegründet."] },
  { kat:"Welt", f:"Wie viele Länder gibt es ungefähr auf der Welt?", o:["etwa 195","etwa 100","etwa 300","etwa 50"] },
  { kat:"Weltall", f:"Wie lange braucht das Licht von der Sonne bis zur Erde?", o:["etwa 8 Minuten","etwa 8 Sekunden","etwa 8 Stunden","etwa 1 Tag"] },
  { kat:"Schleswig-Holstein", f:"Wie heißt der größte See in Schleswig-Holstein?", o:["der Große Plöner See","der Ratzeburger See","der Selenter See","der Bodensee"] }
];
