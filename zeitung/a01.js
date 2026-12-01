/* =========================================================
   AUSGABE 1 · Thema der Woche: „Freizeit in Plön“
   Eine Ausgabe = Thema + Lesetext + Umfragen + Interview-Runden + eigene Aufträge + Ablauf (Blöcke).
   Daueraufträge aus basis.js werden nur mit ihrer id eingetragen („pause“, „anzeige“ …).
   ========================================================= */
(function(){
const L = window.ZL;
window.ZEITUNG_AUSGABEN.a01 = {
  nr: 1,
  thema: "Freizeit in Plön",
  aufmacher: "Was ist los in Plön? Wir haben nachgefragt!",

  /* ---------- 📖 Lesetext (ausgedacht – wird in der Zeitung so gekennzeichnet) ---------- */
  artikel: {
    titel: "Plön bekommt einen Jugendtreff am See",
    text: "Plön. Ab März gibt es in Plön einen neuen Jugendtreff. Er liegt direkt am Großen Plöner See, in einem alten Bootshaus. Die Stadt bezahlt die Renovierung. Sie kostet 80.000 Euro.\nIm Jugendtreff gibt es einen Raum für Musik, eine kleine Küche und einen Raum mit Computern. Draußen gibt es Platz für Basketball und Tischtennis. Der Treff ist von Dienstag bis Samstag geöffnet, von 14 bis 20 Uhr. Der Eintritt ist kostenlos.\n„Junge Menschen brauchen einen Ort, wo sie sich treffen können“, sagt Sara Meyer. Sie arbeitet bei der Stadt. „Viele Jugendliche haben uns gesagt: In Plön ist zu wenig los.“\nDie Jugendlichen dürfen mitbestimmen. Am 15. Januar gibt es ein Treffen im Rathaus. Dort können alle ihre Ideen sagen: Welche Farben sollen die Wände haben? Welche Spiele brauchen wir? Soll es auch Kurse geben, zum Beispiel Kochen oder Tanzen?\nZwei Sozialarbeiter arbeiten im Treff. Sie helfen auch bei Hausaufgaben und bei Bewerbungen.",
    fragen: [
      { f:"Wo liegt der neue Jugendtreff?", o:["Am Großen Plöner See.","Im Rathaus.","In der Schule."] },
      { f:"Wann ist der Treff geöffnet?", o:["Dienstag bis Samstag, 14 bis 20 Uhr.","Montag bis Freitag, 14 bis 20 Uhr.","Jeden Tag, 10 bis 18 Uhr."] },
      { f:"Was kostet der Eintritt?", o:["Nichts.","80.000 Euro.","2 Euro."] },
      { f:"Richtig oder falsch? Im Treff gibt es eine Küche.", o:["Richtig.","Falsch."] },
      { f:"Richtig oder falsch? Die Jugendlichen dürfen nicht mitbestimmen.", o:["Falsch.","Richtig."] },
      { f:"Was passiert am 15. Januar?", o:["Es gibt ein Treffen im Rathaus.","Der Treff macht auf.","Es gibt ein Konzert."] },
      { f:"Wobei helfen die Sozialarbeiter?", o:["Bei Hausaufgaben und Bewerbungen.","Beim Kochen.","Beim Basketball."] },
      { f:"„kostenlos“ bedeutet …", o:["Man muss nichts bezahlen.","Es ist sehr teuer.","Es ist geschlossen."] },
      { f:"„mitbestimmen“ bedeutet …", o:["mitentscheiden","mitbringen","mitfahren"] } ]
  },

  /* ---------- 📊 Umfragen (ressort = wo das Diagramm in der Zeitung steht; titel:true = Umfrage der Woche auf Seite 1) ---------- */
  umfrage: [
    { id:"u1", ressort:"thema", titel:true, f:"Was fehlt in Plön am meisten?", o:["ein Kino","ein Jugendtreff","mehr Geschäfte","mehr Busse","mehr Sportplätze","nichts"] },
    { id:"u2", ressort:"sport", f:"Welchen Sport machst du am liebsten?", o:["Fußball","Basketball","Schwimmen","Fitness","Boxen","Volleyball","keinen Sport"] },
    { id:"u3", ressort:"kultur", f:"Welche Musik hörst du am liebsten?", o:["Rap","Pop","Musik aus meinem Land","Rock","Klassik"] },
    { id:"u4", ressort:"kultur", f:"Was schaust du am liebsten?", o:["Serien","Filme","YouTube / TikTok","Sport im TV","Anime"] },
    { id:"u5", ressort:"pause", f:"Was isst du in der Pause?", o:["ein Brot","Obst","Süßigkeiten","Chips","etwas vom Kiosk","nichts"] },
    { id:"u6", ressort:"thema", f:"Wie viele Stunden bist du am Tag am Handy?", o:["weniger als 1","1 bis 2","3 bis 4","mehr als 4"] },
    { id:"u7", ressort:"thema", nachLesen:true, f:"Würdest du in den neuen Jugendtreff gehen?", o:["Ja, oft!","Ja, manchmal.","Vielleicht.","Nein."] }
  ],

  /* ---------- 🎤 Interview-Runden (jede Runde: neue Partnerin / neuer Partner) ---------- */
  interviews: [
    { id:"i1", titel:"Sport & Freizeit", min:4,
      uebung:{ titel:"W-Fragen: Verb an Platz 2", th:"satzbau", items:[
        { w:["Was","machst","du","gern"], p:"?" }, { w:["Wie","oft","spielst","du","Fußball"], p:"?" },
        { f:"Welche Frage ist richtig?", o:["Wann stehst du auf?","Wann du stehst auf?","Wann aufstehst du?"] },
        { f:"___ kommst du? – Aus Kiel.", o:["Woher","Wo","Wohin"] } ] },
      fragen:[
        { f:"Welchen Sport machst du gern?", a:["Ich ", L(["spiele gern Fußball","spiele gern Basketball","gehe gern schwimmen","gehe gern ins Fitnessstudio","boxe gern","fahre gern Fahrrad","mache keinen Sport"],1), "."] },
        { f:"Wie oft machst du Sport?", a:["Ich mache ", L(["jeden Tag","zweimal pro Woche","einmal pro Woche","nur am Wochenende","fast nie"]), " Sport."] },
        { f:"Hast du einen Lieblingsverein?", a:["Mein Lieblingsverein ist ", L(["Real Madrid","der FC Barcelona","Bayern München","der HSV","Holstein Kiel"],1), "."] },
        { f:"Wer ist dein Star im Sport?", a:["Mein Star ist ", L([],1,"Name"), "."] },
        { f:"Was machst du nach der Schule?", a:["Nach der Schule ", L(["mache ich Hausaufgaben","treffe ich Freunde","spiele ich Fußball","schlafe ich","helfe ich zu Hause","bin ich am Handy"],1), "."] },
        { f:"Was machst du am Wochenende gern?", a:["Am Wochenende ", L(["gehe ich gern spazieren","treffe ich gern Freunde","schlafe ich gern lange","fahre ich gern nach Kiel","spiele ich gern Computerspiele"],1), "."] },
        { f:"Was kannst du besser: schwimmen oder tanzen?", th:"modal", a:["Ich kann besser ", L(["schwimmen","tanzen"]), "."] },
        { f:"Was gefällt dir in Plön in der Freizeit?", a:["Mir gefällt ", L(["der See","der Wald","das Schwimmbad","der Sportplatz","die Stadt"],1), "."] } ] },
    { id:"i2", titel:"Kultur: Musik, Filme, Essen", min:4,
      uebung:{ titel:"gefallen + mir / dir", th:"dativ", items:[
        { f:"Der Film gefällt ___. (ich)", o:["mir","mich","ich"] },
        { f:"Welcher Song ___ dir?", o:["gefällt","gefallen","gefällst"] },
        { f:"Die Lieder gefallen ___. (wir)", o:["uns","wir","unser"] } ] },
      fragen:[
        { f:"Welche Musik hörst du gern?", a:["Ich höre gern ", L(["Rap","Pop","Rock","Musik aus meinem Land","alte Musik"],1), "."] },
        { f:"Wer ist dein Lieblingssänger oder deine Lieblingssängerin?", a:["Ich mag ", L([],1,"Name"), " sehr."] },
        { f:"Welchen Film oder welche Serie magst du?", a:["Ich mag ", L([],1,"Titel"), "."] },
        { f:"Welches Essen aus deinem Land empfiehlst du?", a:["Probiert mal ", L([],1,"Essen"), "! Das ist ", L(["lecker","süß","scharf","gesund"]), "."] },
        { f:"Welches deutsche Essen magst du?", a:["Ich mag ", L(["Currywurst","Brezeln","Pommes","Kartoffelsalat","Schnitzel","nichts"],1), "."] },
        { f:"Welches Fest feierst du gern?", a:["Ich feiere gern ", L(["Newroz","Nouruz","Eid","Weihnachten","Silvester","meinen Geburtstag"],1), "."] },
        { f:"Welche Sprache möchtest du noch lernen?", a:["Ich möchte noch ", L(["Englisch","Spanisch","Französisch","Türkisch","Koreanisch","Japanisch"],1), " lernen."] },
        { f:"Welches Spiel oder Buch magst du?", a:["Ich mag ", L([],1,"Titel"), ", weil es ", L(["spannend","lustig","schön","cool"]), " ist."] } ] },
    { id:"i3", titel:"Zukunft & Träume", min:4,
      uebung:{ titel:"möchte + Infinitiv am Ende", th:"modal", items:[
        { f:"Ich ___ Ärztin werden.", o:["möchte","möchten","möchtest"] },
        { f:"Er ___ in Hamburg wohnen.", o:["möchte","möchtest","möchten"] },
        { w:["Ich","möchte","später","Koch","werden"], p:"." } ] },
      fragen:[
        { f:"Was möchtest du später werden?", a:["Ich möchte ", L(["Mechatroniker","Friseurin","Arzt","Ärztin","Polizist","Erzieherin","Koch","Programmierer","Pflegefachkraft"],1), " werden."] },
        { f:"Wo möchtest du in 10 Jahren wohnen?", a:["In 10 Jahren möchte ich in ", L(["Plön","Kiel","Hamburg","Berlin","einem anderen Land"],1), " wohnen."] },
        { f:"Was möchtest du unbedingt einmal machen?", a:["Ich möchte einmal ", L(["eine Weltreise machen","Fallschirm springen","ein Konzert besuchen","ein eigenes Café haben","ein Auto kaufen"],1), "."] },
        { f:"Was ist für dich am wichtigsten?", a:["Für mich ist ", L(["die Familie","Gesundheit","Freundschaft","Geld","eine gute Arbeit","Bildung"],1), " am wichtigsten."] },
        { f:"Was möchtest du nächstes Jahr machen?", a:["Nächstes Jahr möchte ich ", L(["Auto fahren lernen","besser Deutsch sprechen","kochen lernen","Gitarre lernen","ein Praktikum machen"],1), "."] },
        { f:"Was würdest du mit 1000 Euro machen?", a:["Ich würde ", L(["ein Handy kaufen","meiner Familie helfen","eine Reise machen","sparen","Kleidung kaufen"],1), "."] },
        { f:"Was wünschst du dir für Plön?", a:["Ich wünsche mir für Plön ", L(["mehr Geschäfte","einen Jugendtreff","mehr Busse","ein Kino","mehr Sportplätze"],1), "."] },
        { f:"Was ist dein Tipp für neue Schüler?", th:"imperativ", a:["Mein Tipp: ", L(["Sprich viel Deutsch!","Mach viele Freunde!","Hab keine Angst!","Lern jeden Tag ein bisschen!"],1)] } ] }
  ],

  /* ---------- Aufträge dieser Ausgabe (Text-ids = Daueraufträge aus basis.js) ---------- */
  auftraege: [
    "umfrage", "geburtstag",
    { id:"artikel", icon:"📖", titel:"Thema der Woche: Lesen & Leserbrief", ressort:"thema", layout:"leserbrief",
      info:"Lies den Zeitungsartikel. Beantworte die Fragen. Dann schreibst du einen Leserbrief: Was denkst du?",
      schritte:[
        { typ:"lesen" },
        { typ:"umfrage", ids:["u7"] },
        { typ:"uebung", titel:"weil: Das Verb geht ans Ende", th:"satzbau", items:[
          { f:"Welcher Satz ist richtig?", o:["Ich finde das gut, weil ich gern Musik höre.","Ich finde das gut, weil ich höre gern Musik.","Ich finde das gut, weil höre ich gern Musik."] },
          { f:"Ich gehe in den Treff, weil er kostenlos ___.", o:["ist","sein","bin"] },
          { f:"Ich komme nicht, weil ich keine Zeit ___.", o:["habe","haben","hat"] } ] },
        { typ:"tippen", auftrag:"Dein Leserbrief: Wie findest du den Jugendtreff? Was wünschst du dir dort? (mindestens 3 Sätze)", min:20,
          chips:["Ich finde den Jugendtreff gut, weil …","Ich finde die Idee nicht so gut, weil …","Ich wünsche mir im Treff …","Ich möchte gern einen Kurs für … machen.","Die Wände sollen … sein.","Ich komme bestimmt, weil …"] } ] },
    { id:"i1", interview:"i1", icon:"🎤", titel:"Interview 1: Sport & Freizeit", ressort:"interviews", layout:"interview" },
    { id:"i2", interview:"i2", icon:"🎤", titel:"Interview 2: Kultur", ressort:"interviews", layout:"interview" },
    { id:"i3", interview:"i3", icon:"🎤", titel:"Interview 3: Zukunft & Träume", ressort:"interviews", layout:"interview" },
    "pause", "gestern",
    { id:"sport", icon:"⚽", titel:"Sportnachricht schreiben", ressort:"sport", layout:"text",
      info:"Am Samstag gab es ein Hallenturnier. Lies die Ergebnisse und schreib die Sportnachricht.",
      schritte:[
        { typ:"info", kopf:"🏆 Hallenturnier der Plöner Schulen (Samstag)", text:"Halbfinale: FC Seeblick – TSV Schloss 3:1\nHalbfinale: Team Ostsee – Wald United 2:2 (Elfmeterschießen 4:3)\nFinale: FC Seeblick – Team Ostsee 4:3\nBeste Torschützin: Lina (FC Seeblick), 5 Tore\nZuschauer: 250" },
        { typ:"uebung", titel:"besser, am besten …", th:"", items:[
          { f:"Der FC Seeblick war ___ als Team Ostsee.", o:["besser","gut","am besten"] },
          { f:"Lina ist die ___ Spielerin.", o:["beste","besser","gute"] },
          { f:"Fußball finde ich ___ als Tennis.", o:["spannender","spannend","am spannendsten"] },
          { f:"Wer läuft am ___?", o:["schnellsten","schneller","schnell"] } ] },
        { typ:"lesen", eigeneFragen:true, items:[
          { f:"Wer hat das Turnier gewonnen?", o:["Der FC Seeblick.","Team Ostsee.","Der TSV Schloss."] },
          { f:"Wie ist das Finale ausgegangen?", o:["4:3","3:1","2:2"] },
          { f:"Wie hat Team Ostsee das Halbfinale gewonnen?", o:["Im Elfmeterschießen.","Mit 3:1.","Gar nicht."] },
          { f:"Wie viele Tore hat Lina geschossen?", o:["5","4","3"] } ] },
        { typ:"bau", saetze:[
          ["Am Samstag hat ", L(["der FC Seeblick","Team Ostsee","der TSV Schloss"]), " das Hallenturnier gewonnen."],
          ["Im Finale stand es am Ende ", L(["4:3","3:1","2:2"]), "."],
          [L(["Lina","Leon"]), " war die beste Spielerin. Sie hat ", L(["5","3","10"]), " Tore geschossen."],
          ["Es kamen ", L(["250","25","2.500"]), " Zuschauer."] ],
          pruef:"sport" },
        { typ:"tippen", frei:true, auftrag:"Freiwillig: Ein Satz von dir – welchen Sport machst du?", min:5, chips:["Ich spiele …","Mein Lieblingssport ist …","Ich trainiere …"] } ] },
    { id:"kritik", icon:"🎬", titel:"Kultur-Tipp: Film, Song, Serie …", ressort:"kultur", layout:"kritik", mehrfach:2,
      info:"Empfiehl der Klasse etwas: einen Film, einen Song, eine Serie, ein Spiel … Mit Sternen!",
      schritte:[
        { typ:"uebung", titel:"ein spannender Film / eine lustige Serie", th:"artikel", nurErstes:true, items:[
          { f:"Das ist ein ___ Film. (der Film)", o:["spannender","spannende","spannendes"] },
          { f:"Das ist eine ___ Serie. (die Serie)", o:["lustige","lustiger","lustiges"] },
          { f:"Das ist ein ___ Spiel. (das Spiel)", o:["cooles","cooler","coole"] },
          { f:"Der Song gefällt ___. (ich)", o:["mir","mich","ich"] } ] },
        { typ:"wahl", key:"kategorie", f:"Was empfiehlst du?", o:["Film","Serie","Song","Spiel","Buch","YouTube-Kanal"] },
        { typ:"zeile", key:"titel", f:"Wie heißt es?", ph:"Titel" },
        { typ:"sterne", key:"sterne", f:"Wie viele Sterne gibst du?" },
        { typ:"tippen", auftrag:"Worum geht es? Warum sollen die anderen es ansehen oder anhören? (mindestens 2 Sätze)", min:14,
          chips:["Es geht um …","Die Hauptperson heißt …","Am besten finde ich …","Ich empfehle es, weil …","Es ist sehr …"] } ] },
    { id:"feste", icon:"🎉", titel:"Ein Fest aus meiner Kultur", ressort:"kultur", layout:"text",
      info:"Stell ein Fest vor, das du feierst. Die anderen lernen etwas Neues!",
      schritte:[
        { typ:"uebung", titel:"im März – am 21. März", th:"praep", items:[
          { f:"Newroz ist ___ März.", o:["im","am","um"] },
          { f:"Newroz ist ___ 21. März.", o:["am","im","um"] },
          { f:"Das Fest beginnt ___ 18 Uhr.", o:["um","am","im"] } ] },
        { typ:"bau", saetze:[
          ["Bei uns feiert man ", L(["Newroz","Nouruz","Eid","Weihnachten","Neujahr","Ostern"],1), "."],
          ["Das Fest ist im ", L(["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"]), "."],
          ["Man ", L(["trifft die Familie","isst zusammen","tanzt und singt","bekommt Geschenke","zieht schöne Kleidung an","macht ein Feuer"],1), "."] ] },
        { typ:"tippen", auftrag:"Was magst du an dem Fest? Was isst man? (mindestens 2 Sätze)", min:12, chips:["Ich mag das Fest, weil …","Man isst …","Die Kinder …","Am schönsten ist …"] },
        { typ:"foto", pflicht:false } ] },
    "anzeige", "glueckwunsch", "raetsel",
    { id:"kette", spezial:"kette", icon:"📖", titel:"Kettengeschichte: Das Geheimnis im Bootshaus", ressort:"geschichte" }
  ],

  /* ---------- 📖 Kettengeschichte (jede Person ist ca. 2-mal dran) ----------
     Jedes Kapitel: 1) Ordnen (Kapitelanfang)  2) mehrere Personen schreiben weiter  3) Entscheidung → bestimmt das nächste Kapitel
     {A} und {B} = zwei Personen aus der Klasse (werden beim Start zufällig gewählt).
     varianten[0] / varianten[1] = je nach Entscheidung im Kapitel davor. */
  kette: {
    titel: "Das Geheimnis im Bootshaus",
    chips: ["Plötzlich …","Dann …","Danach …","Zum Glück …","Leider …","Aber …","Deshalb …","{A} sagt: „…“","{B} fragt: „…?“"],
    kapitel: [
      { varianten:[
        { titel:"Licht im Bootshaus",
          ordnen:["Es ist Freitagabend in Plön.","{A} und {B} gehen am See spazieren.","Plötzlich sehen sie Licht im alten Bootshaus.","Die Tür ist offen – und auf dem Boden liegt ein Brief."],
          auftrag:"Was steht im Brief? Was sagen und machen {A} und {B}?",
          entscheidung:{ f:"Was machen {A} und {B} jetzt?", o:["Sie gehen in das Bootshaus.","Sie rufen die Polizei."] } } ] },
      { varianten:[
        { titel:"Die alte Kiste",
          ordnen:["Langsam gehen sie in das Bootshaus.","Drinnen ist es dunkel und kalt.","In der Ecke steht eine alte Kiste.","Auf der Kiste klebt ein Zettel: „Nicht öffnen!“"],
          auftrag:"Was hören oder sehen sie im Bootshaus? Haben sie Angst?",
          entscheidung:{ f:"Was passiert mit der Kiste?", o:["Sie öffnen die Kiste.","Sie hören ein Geräusch draußen und laufen zum Steg."] } },
        { titel:"Frau Krüger kommt",
          ordnen:["{B} ruft die Polizei an.","Nach zehn Minuten kommt ein Polizeiauto.","Die Polizistin heißt Frau Krüger.","Sie sagt: „Das Bootshaus ist seit 20 Jahren leer!“"],
          auftrag:"Was erzählen {A} und {B} der Polizistin? Was finden sie zusammen?",
          entscheidung:{ f:"Was finden sie im Bootshaus?", o:["Eine alte Kiste mit einem Schloss.","Nasse Fußspuren, die zum Steg gehen."] } } ] },
      { varianten:[
        { titel:"Die Karte",
          ordnen:["In der Kiste liegt eine alte Karte von Plön.","Auf der Karte ist ein rotes Kreuz.","Das Kreuz ist auf der Prinzeninsel.","Neben dem Kreuz steht: „Der Schatz der Schwäne“."],
          auftrag:"Was ist der „Schatz der Schwäne“? Was planen {A} und {B}?",
          entscheidung:{ f:"Wie geht es weiter?", o:["Sie fahren sofort mit einem Boot zur Insel.","Sie warten bis morgen und fragen die Klasse um Hilfe."] } },
        { titel:"Ein Hund am Steg",
          ordnen:["Am Steg liegt ein kleines Boot.","Im Boot sitzt ein Hund mit einem roten Halsband.","Am Halsband hängt ein Schlüssel.","Auf dem Schlüssel steht: „Prinzeninsel“."],
          auftrag:"Wem gehört der Hund? Was machen {A} und {B} mit dem Schlüssel?",
          entscheidung:{ f:"Wie geht es weiter?", o:["Sie fahren mit dem Boot und dem Hund zur Insel.","Sie warten bis morgen und fragen die Klasse um Hilfe."] } } ] },
      { varianten:[
        { titel:"Nachts auf dem See",
          ordnen:["Das Boot fährt langsam über den dunklen See.","Der Wind ist stark und es wird kalt.","Plötzlich sehen sie auf der Insel ein Feuer.","Neben dem Feuer steht eine Person mit einer Taschenlampe."],
          auftrag:"Wie fühlen sich {A} und {B}? Was sehen sie auf der Insel?",
          entscheidung:{ f:"Was machen {A} und {B}?", o:["Sie rufen: „Hallo! Wer bist du?“","Sie verstecken sich hinter einem Baum."] } },
        { titel:"Die Klasse hilft",
          ordnen:["Am Samstagmorgen treffen sich alle im Kursraum.","{A} zeigt den Brief und alles, was sie gefunden haben.","Alle haben eine Idee, aber niemand ist sicher.","Dann sagt die Lehrkraft: „Ich kenne diese Schrift!“"],
          auftrag:"Welche Ideen hat die Klasse? Wer hat den Brief geschrieben?",
          entscheidung:{ f:"Was passiert jetzt?", o:["Die Lehrkraft lädt alle zur Insel ein.","Die ganze Klasse geht heimlich zum See."] } } ] },
      { varianten:[
        { titel:"Die Überraschung",
          ordnen:["Eine Person kommt näher – es ist Sara Meyer von der Stadt.","Sie lacht und sagt: „Ihr habt mein Rätsel gelöst!“","Alles war ein Spiel für den neuen Jugendtreff.","Der Preis: {A} und {B} dürfen den Treff eröffnen!"],
          auftrag:"Wie feiern {A} und {B}? Was sagen sie bei der Eröffnung?", ende:true },
        { titel:"Das große Fest",
          ordnen:["Hinter den Bäumen hören sie Musik.","Auf der Wiese am See ist eine große Party.","Alle aus der Klasse rufen: „Überraschung!“","Es ist die Eröffnungsfeier für den neuen Jugendtreff."],
          auftrag:"Wie ist die Party? Was essen, tanzen und sagen alle?", ende:true } ] }
    ]
  },

  /* ---------- ⏱ Ablauf: 5 UE (225 Min.) ---------- */
  bloecke: [
    { id:"b1", t:"Start: Umfrage & Geburtstage", min:25, auf:["umfrage","geburtstag"] },
    { id:"b2", t:"Thema der Woche: Lesen & Leserbrief", min:25, auf:["artikel"] },
    { id:"b3", t:"Interviews (3 Runden)", min:40, auf:["i1","i2","i3"] },
    { id:"b4", t:"☕ Pause – Fotoreporter", min:15, auf:["pause"] },
    { id:"b5", t:"Gestern & Sport", min:30, auf:["gestern","sport"] },
    { id:"b6", t:"Kultur", min:25, auf:["kritik","feste"] },
    { id:"b7", t:"Anzeigen, Glückwünsche, Rätsel", min:20, auf:["anzeige","glueckwunsch","raetsel"] },
    { id:"b9", t:"📖 Kettengeschichte (alle zusammen)", min:30, auf:["kette"], kette:true },
    { id:"b8", t:"Zeitung zeigen & drucken", min:15, auf:[] }
  ]
};
/* Prüfung für die Sportnachricht */
window.ZEITUNG_BASIS.pruef.sport = (w)=>{
  if(w[0]&&w[0]!=="der FC Seeblick") return "Schau noch einmal in die Ergebnisse: Wer hat das Finale gewonnen?";
  if(w[1]&&w[1]!=="4:3") return "Wie stand es im Finale?";
  if(w[2]&&w[2]!=="Lina") return "Wer war die beste Torschützin?";
  if(w[3]&&w[3]!=="5") return "Wie viele Tore hat Lina geschossen?";
  if(w[4]&&w[4]!=="250") return "Wie viele Zuschauer waren da?"; return ""; };
})();
