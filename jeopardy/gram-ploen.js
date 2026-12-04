/* =========================================================
   GRAMMATIK-JEOPARDY · Plöner Jugendkurs (A1–A2, Stand: Lektion 8–12 + A2.1 Lektion 1)
   Wenig Multiple Choice – vor allem Aufgaben zum MACHEN:
     t:"satz"  Satz bauen       w = Wörter in richtiger Reihenfolge, alt = weitere richtige Reihenfolgen, l = Lösungstext
     t:"wort"  Wort bauen       w = Teile in richtiger Reihenfolge (werden ohne Leerzeichen verbunden), x = Ablenker-Teile
     t:"reihe" Reihenfolge      w = Teile in richtiger Reihenfolge
     t:"sort"  Zuordnen         k = Gruppen, w = Wörter/Sätze, z = richtige Gruppe (Index) je Wort
     t:"lesen" Lesen + Frage    txt, f, o (o[0] richtig – wird gemischt)
     (ohne t)  Auswahl          o[0] richtig – wird gemischt (selten!)
   s = Stufe 1–5 (100–500 Punkte). Pro Stufe 2 Aufgaben, damit es bei jedem Spiel anders ist.
   ========================================================= */
window.JEOPARDY_TITEL = "Grammatik-Jeopardy";
const DDD = ["der", "die", "das"];
window.JEOPARDY_KATEGORIEN = [
  { id: "satz", name: "Satzbau", icon: "🧩", fragen: [
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "spiele", "heute", "Fußball"], alt: ["heute spiele ich fußball"] },
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Wir", "wohnen", "seit", "einem", "Jahr", "in", "Plön"], alt: ["seit einem jahr wohnen wir in plön"] },
    { s: 2, t: "satz", f: "Bilde einen Satz:", w: ["Am", "Montag", "habe", "ich", "Deutschkurs"], alt: ["ich habe am montag deutschkurs"] },
    { s: 2, t: "sort", f: "Verb auf Platz 2? Richtig oder falsch?", k: ["✅ richtig", "❌ falsch"], w: ["Morgen ich gehe ins Kino.", "Morgen gehe ich ins Kino.", "Am Abend sehe ich fern.", "Heute ich habe keine Zeit.", "Um 8 Uhr beginnt der Kurs."], z: [1, 0, 0, 1, 0] },
    { s: 3, t: "satz", f: "Bilde eine Frage:", w: ["Wann", "fängt", "der", "Kurs", "an"], l: "Wann fängt der Kurs an?" },
    { s: 3, t: "satz", f: "Bilde eine Frage:", w: ["Kommst", "du", "heute", "mit", "ins", "Kino"], l: "Kommst du heute mit ins Kino?" },
    { s: 4, t: "satz", f: "Bilde einen Satz:", w: ["Nach", "der", "Schule", "gehe", "ich", "mit", "meinen", "Freunden", "in", "den", "Park"], alt: ["ich gehe nach der schule mit meinen freunden in den park"] },
    { s: 4, t: "lesen", txt: "Hi Leo! Heute habe ich keine Zeit. Nach der Schule muss ich meiner Mutter helfen. Aber morgen gehe ich mit Sara ins Schwimmbad. Kommst du mit? LG Ali", f: "Was macht Ali morgen?", o: ["Er geht mit Sara ins Schwimmbad.", "Er hilft seiner Mutter.", "Er geht mit Leo ins Kino.", "Er hat keine Zeit."] },
    { s: 5, t: "reihe", f: "Bring das Gespräch in die richtige Reihenfolge:", w: ["Hallo! Bist du neu hier?", "Ja, ich bin seit Montag in Plön.", "Woher kommst du?", "Ich komme aus Syrien. Und du?", "Ich komme aus der Ukraine."] },
    { s: 5, t: "satz", f: "Bilde einen Satz:", w: ["Gestern", "bin", "ich", "mit", "dem", "Bus", "nach", "Kiel", "gefahren"], alt: ["ich bin gestern mit dem bus nach kiel gefahren"] }
  ] },
  { id: "perf", name: "Perfekt", icon: "⏪", fragen: [
    { s: 1, t: "wort", f: "Ich habe Pizza ___. (essen)", w: ["ge", "gess", "en"], x: ["t"] },
    { s: 1, t: "sort", f: "Perfekt mit haben oder sein?", k: ["haben", "sein"], w: ["gegessen", "gefahren", "gespielt", "gekommen", "gelernt", "gegangen"], z: [0, 1, 0, 1, 0, 1] },
    { s: 2, t: "wort", f: "Wir haben Fußball ___. (spielen)", w: ["ge", "spiel", "t"], x: ["en"] },
    { s: 2, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "habe", "gestern", "Musik", "gehört"], alt: ["gestern habe ich musik gehört"] },
    { s: 3, t: "wort", f: "Sie ist um 7 Uhr ___. (aufstehen)", w: ["auf", "ge", "stand", "en"], x: ["t"] },
    { s: 3, t: "sort", f: "Partizip mit ge- oder ohne ge-?", k: ["mit ge-", "ohne ge-"], w: ["machen", "studieren", "telefonieren", "kaufen", "besuchen", "arbeiten"], z: [0, 1, 1, 0, 1, 0] },
    { s: 4, t: "satz", f: "Bilde eine Frage:", w: ["Hast", "du", "schon", "deine", "Hausaufgaben", "gemacht"], l: "Hast du schon deine Hausaufgaben gemacht?" },
    { s: 4, t: "wort", f: "Er hat seine Oma ___. (anrufen)", w: ["an", "ge", "ruf", "en"], x: ["t"] },
    { s: 5, t: "lesen", txt: "Am Samstag bin ich früh aufgestanden. Dann habe ich mit meinem Bruder gefrühstückt. Am Nachmittag sind wir nach Kiel gefahren und haben Schuhe gekauft. Am Abend haben wir einen Film gesehen.", f: "Was haben die beiden in Kiel gemacht?", o: ["Sie haben Schuhe gekauft.", "Sie haben gefrühstückt.", "Sie haben einen Film gesehen.", "Sie sind früh aufgestanden."] },
    { s: 5, t: "reihe", f: "Was war zuerst? Ordne die Sätze:", w: ["Ich bin aufgewacht.", "Ich bin aufgestanden.", "Ich habe geduscht.", "Ich habe gefrühstückt.", "Ich bin zur Schule gegangen."] }
  ] },
  { id: "trenn", name: "Trennbare Verben", icon: "✂️", fragen: [
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "stehe", "um", "7", "Uhr", "auf"], alt: ["um 7 uhr stehe ich auf"] },
    { s: 1, t: "sort", f: "Trennbar oder nicht trennbar?", k: ["✂️ trennbar", "nicht trennbar"], w: ["aufstehen", "einkaufen", "besuchen", "anrufen", "verstehen", "fernsehen"], z: [0, 0, 1, 0, 1, 0] },
    { s: 2, t: "satz", f: "Bilde einen Satz:", w: ["Wir", "kaufen", "im", "Supermarkt", "ein"], alt: ["im supermarkt kaufen wir ein"] },
    { s: 2, t: "satz", f: "Bilde einen Satz:", w: ["Der", "Film", "fängt", "um", "20", "Uhr", "an"], alt: ["um 20 uhr fängt der film an"] },
    { s: 3, t: "satz", f: "Bilde eine Frage:", w: ["Rufst", "du", "mich", "heute", "Abend", "an"], l: "Rufst du mich heute Abend an?" },
    { s: 3, t: "lesen", txt: "Lena hat am Samstag viel vor: Um 9 Uhr räumt sie ihr Zimmer auf. Um 11 Uhr kauft sie mit ihrer Mutter ein. Am Nachmittag holt sie ihre Freundin ab. Am Abend sehen sie zusammen fern.", f: "Was macht Lena am Nachmittag?", o: ["Sie holt ihre Freundin ab.", "Sie räumt ihr Zimmer auf.", "Sie kauft ein.", "Sie sieht fern."] },
    { s: 4, t: "satz", f: "Mit Modalverb – bilde einen Satz:", w: ["Ich", "muss", "morgen", "früh", "aufstehen"], alt: ["morgen muss ich früh aufstehen"] },
    { s: 4, t: "satz", f: "Bilde eine Frage:", w: ["Kannst", "du", "mich", "bitte", "abholen"], l: "Kannst du mich bitte abholen?" },
    { s: 5, t: "satz", f: "Mit weil – bilde einen Satz:", w: ["Ich", "bin", "müde", "weil", "ich", "jeden", "Tag", "früh", "aufstehe"], l: "Ich bin müde, weil ich jeden Tag früh aufstehe." },
    { s: 5, t: "wort", f: "Er hat das Fenster ___. (zumachen)", w: ["zu", "ge", "mach", "t"], x: ["en"] }
  ] },
  { id: "modal", name: "Modalverben", icon: "💪", fragen: [
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "kann", "gut", "schwimmen"] },
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "möchte", "eine", "Cola"] },
    { s: 2, t: "satz", f: "Bilde einen Satz:", w: ["Wir", "müssen", "heute", "Hausaufgaben", "machen"], alt: ["heute müssen wir hausaufgaben machen"] },
    { s: 2, t: "sort", f: "ich oder du?", k: ["ich", "du"], w: ["kann", "kannst", "muss", "musst", "will", "willst"], z: [0, 1, 0, 1, 0, 1] },
    { s: 3, t: "satz", f: "Bilde eine Frage:", w: ["Darf", "ich", "das", "Fenster", "aufmachen"], l: "Darf ich das Fenster aufmachen?" },
    { s: 3, f: "Im Kurs ___ man nicht essen. Das ist verboten.", o: ["darf", "muss", "will", "möchte"] },
    { s: 4, t: "satz", f: "Bilde einen Satz:", w: ["Am", "Wochenende", "will", "ich", "lange", "schlafen"], alt: ["ich will am wochenende lange schlafen"] },
    { s: 4, t: "lesen", txt: "Regeln im Jugendtreff: Hier darf man Musik hören und Billard spielen. Man muss um 21 Uhr nach Hause gehen. Rauchen ist verboten. Man kann auch Hausaufgaben machen – Frau Krüger hilft gern.", f: "Was darf man im Jugendtreff NICHT?", o: ["rauchen", "Billard spielen", "Musik hören", "Hausaufgaben machen"] },
    { s: 5, t: "satz", f: "Bilde eine Frage:", w: ["Kannst", "du", "mir", "bitte", "beim", "Umzug", "helfen"], l: "Kannst du mir bitte beim Umzug helfen?" },
    { s: 5, t: "reihe", f: "Bring das Gespräch in die richtige Reihenfolge:", w: ["Kannst du heute Fußball spielen?", "Nein, ich muss für den Test lernen.", "Schade! Und morgen?", "Morgen kann ich. Um wie viel Uhr?", "Um 16 Uhr im Park."] }
  ] },
  { id: "weil", name: "weil-Sätze", icon: "❓", fragen: [
    { s: 1, t: "satz", f: "Ich bleibe zu Hause, …", w: ["weil", "ich", "krank", "bin"], l: "…, weil ich krank bin." },
    { s: 1, t: "sort", f: "Steht das Verb richtig am Ende?", k: ["✅ richtig", "❌ falsch"], w: ["…, weil ich müde bin.", "…, weil ich bin müde.", "…, weil es regnet.", "…, weil hat sie Geburtstag.", "…, weil wir Hunger haben."], z: [0, 1, 0, 1, 0] },
    { s: 2, t: "satz", f: "Ich lerne Deutsch, …", w: ["weil", "ich", "eine", "Ausbildung", "machen", "möchte"], l: "…, weil ich eine Ausbildung machen möchte." },
    { s: 2, t: "satz", f: "Er ist glücklich, …", w: ["weil", "er", "den", "Test", "bestanden", "hat"], l: "…, weil er den Test bestanden hat." },
    { s: 3, t: "satz", f: "Betty geht früh schlafen, …", w: ["weil", "die", "Arbeit", "früh", "anfängt"], l: "…, weil die Arbeit früh anfängt." },
    { s: 3, t: "lesen", txt: "Mina: Ich komme heute nicht zum Training, weil meine kleine Schwester krank ist. Ich muss auf sie aufpassen, weil meine Mutter arbeitet. Am Samstag komme ich aber!", f: "Warum muss Mina auf ihre Schwester aufpassen?", o: ["Ihre Mutter arbeitet.", "Sie hat Training.", "Mina ist krank.", "Es ist Samstag."] },
    { s: 4, t: "satz", f: "Bilde einen Satz:", w: ["Wir", "machen", "eine", "Pause", "weil", "wir", "müde", "sind"], l: "Wir machen eine Pause, weil wir müde sind." },
    { s: 4, t: "satz", f: "Warum warst du nicht da? – …", w: ["Weil", "ich", "den", "Bus", "verpasst", "habe"], l: "Weil ich den Bus verpasst habe." },
    { s: 5, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "kann", "nicht", "kommen", "weil", "ich", "arbeiten", "muss"], l: "Ich kann nicht kommen, weil ich arbeiten muss." },
    { s: 5, t: "reihe", f: "Bring den Chat in die richtige Reihenfolge:", w: ["Kommst du heute zum Basketball?", "Nein, leider nicht.", "Warum nicht?", "Weil ich einen Termin beim Arzt habe.", "Okay, gute Besserung!"] }
  ] },
  { id: "akk", name: "Akkusativ", icon: "🎯", fragen: [
    { s: 1, t: "sort", f: "Akkusativ: den, die oder das?", k: ["den", "die", "das"], w: ["Ich kaufe … Rock.", "Ich kaufe … Hose.", "Ich kaufe … Hemd.", "Ich suche … Schlüssel.", "Ich brauche … Tasche.", "Ich nehme … Fahrrad."], z: [0, 1, 2, 0, 1, 2] },
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "habe", "einen", "Bruder", "und", "eine", "Schwester"] },
    { s: 2, t: "wort", f: "Ich habe ___ Hunger. (kein)", w: ["kein", "en"], x: ["e", "em"] },
    { s: 2, t: "satz", f: "Bilde eine Frage:", w: ["Hast", "du", "einen", "Stift", "für", "mich"], l: "Hast du einen Stift für mich?" },
    { s: 3, t: "wort", f: "Ich besuche ___ Oma. (mein)", w: ["mein", "e"], x: ["en", "em"] },
    { s: 3, t: "wort", f: "Er ruft ___ Freund an. (sein)", w: ["sein", "en"], x: ["e", "em"] },
    { s: 4, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "finde", "den", "Pullover", "schön"], alt: ["den pullover finde ich schön"] },
    { s: 4, t: "lesen", txt: "Einkaufsliste für die Party: einen Kuchen, eine Flasche Saft, ein Brot und zwei Tüten Chips. Ali bringt den Lautsprecher mit.", f: "Was bringt Ali mit?", o: ["den Lautsprecher", "einen Kuchen", "ein Brot", "die Chips"] },
    { s: 5, t: "sort", f: "Ich sehe … – ihn, sie oder es?", k: ["ihn", "sie", "es"], w: ["den Ball", "die Jacke", "das Handy", "den Film", "die Lehrerin", "das Buch"], z: [0, 1, 2, 0, 1, 2] },
    { s: 5, t: "satz", f: "Bilde eine Frage:", w: ["Kennst", "du", "meinen", "Bruder", "schon"], l: "Kennst du meinen Bruder schon?" }
  ] },
  { id: "dat", name: "Dativ", icon: "🎁", fragen: [
    { s: 1, t: "wort", f: "Ich fahre mit ___ Bus. (der Bus)", w: ["d", "em"], x: ["en", "er", "as"] },
    { s: 1, t: "sort", f: "dem oder der?", k: ["dem", "der"], w: ["mit … Bus", "mit … Bahn", "mit … Fahrrad", "bei … Ärztin", "zu … Arzt", "aus … Schule"], z: [0, 1, 0, 1, 0, 1] },
    { s: 2, t: "satz", f: "Bilde eine Frage:", w: ["Kannst", "du", "mir", "helfen"], l: "Kannst du mir helfen?" },
    { s: 2, t: "wort", f: "Das Handy gehört ___. (ich)", w: ["m", "ir"], x: ["ich", "ein"] },
    { s: 3, t: "satz", f: "Bilde einen Satz:", w: ["Die", "Jacke", "gefällt", "mir", "gut"], alt: ["mir gefällt die jacke gut"] },
    { s: 3, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "schenke", "meiner", "Mutter", "Blumen"] },
    { s: 4, t: "sort", f: "mir oder mich?", k: ["mir", "mich"], w: ["Kannst du … helfen?", "Ruf … bitte an!", "Das gehört …", "Besuchst du … ?", "Gib … bitte das Buch!", "Er fragt …"], z: [0, 1, 0, 1, 0, 1] },
    { s: 4, t: "lesen", txt: "Willkommen im Jugendtreff! Herr Weber zeigt dir am ersten Tag alles. Er gibt dir auch einen Schlüssel für den Schrank. Frau Krüger hilft dir bei den Hausaufgaben.", f: "Wer hilft bei den Hausaufgaben?", o: ["Frau Krüger", "Herr Weber", "der Hausmeister", "niemand"] },
    { s: 5, t: "satz", f: "Wem? + Was? – bilde einen Satz:", w: ["Der", "Lehrer", "erklärt", "den", "Schülern", "die", "Aufgabe"] },
    { s: 5, t: "satz", f: "Wem? + Was? – bilde einen Satz:", w: ["Ich", "gebe", "dem", "Hausmeister", "den", "Schlüssel"] }
  ] },
  { id: "wo", name: "Wo? Wohin?", icon: "📍", fragen: [
    { s: 1, t: "sort", f: "Wo? oder Wohin?", k: ["📍 Wo?", "➡️ Wohin?"], w: ["im Park", "in den Park", "in der Schule", "in die Schule", "im Kino", "ins Kino"], z: [0, 1, 0, 1, 0, 1] },
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Am", "Abend", "gehen", "wir", "ins", "Kino"], alt: ["wir gehen am abend ins kino"] },
    { s: 2, t: "sort", f: "Ich gehe / fahre … – was passt?", k: ["nach", "zum / zur", "ins"], w: ["… Kiel", "… Arzt", "… Kino", "… Hamburg", "… Bäckerei", "… Schwimmbad"], z: [0, 1, 2, 0, 1, 2] },
    { s: 2, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "fahre", "morgen", "nach", "Kiel"], alt: ["morgen fahre ich nach kiel"] },
    { s: 3, t: "wort", f: "Das Buch liegt auf ___ Tisch. (Wo?)", w: ["d", "em"], x: ["en", "er"] },
    { s: 3, t: "wort", f: "Ich lege das Buch auf ___ Tisch. (Wohin?)", w: ["d", "en"], x: ["em", "er"] },
    { s: 4, t: "satz", f: "Wohin? – bilde einen Satz:", w: ["Ich", "hänge", "das", "Bild", "an", "die", "Wand"] },
    { s: 4, t: "lesen", txt: "Leo sucht sein Handy. Es ist nicht in der Tasche und nicht auf dem Tisch. Seine Schwester sagt: „Schau mal unter dem Sofa!“ Und wirklich: Da liegt es.", f: "Wo ist das Handy?", o: ["unter dem Sofa", "in der Tasche", "auf dem Tisch", "bei der Schwester"] },
    { s: 5, t: "reihe", f: "Den Weg erklären: Ordne die Sätze.", w: ["Geh hier geradeaus bis zur Ampel.", "An der Ampel gehst du nach links.", "Dann gehst du über die Brücke.", "Nach der Brücke siehst du das Kino."] },
    { s: 5, t: "satz", f: "Bilde einen Satz:", w: ["Stell", "die", "Flaschen", "bitte", "in", "den", "Kühlschrank"], l: "Stell die Flaschen bitte in den Kühlschrank!" }
  ] },
  { id: "imp", name: "Imperativ & höflich", icon: "🙏", fragen: [
    { s: 1, t: "sort", f: "Höflich oder unhöflich?", k: ["😊 höflich", "😠 unhöflich"], w: ["Kannst du mir bitte helfen?", "Hilf mir!", "Ich hätte gern ein Wasser.", "Wasser!", "Können Sie das bitte wiederholen?", "Sag das noch mal!"], z: [0, 1, 0, 1, 0, 1] },
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Mach", "bitte", "das", "Fenster", "zu"], alt: ["mach das fenster bitte zu"], l: "Mach bitte das Fenster zu!" },
    { s: 2, t: "sort", f: "Zu wem sagt man das? du, ihr oder Sie?", k: ["du", "ihr", "Sie"], w: ["Komm!", "Kommt!", "Kommen Sie!", "Lies!", "Lest!", "Lesen Sie!"], z: [0, 1, 2, 0, 1, 2] },
    { s: 2, t: "satz", f: "Bilde einen Satz:", w: ["Komm", "bitte", "pünktlich"], l: "Komm bitte pünktlich!" },
    { s: 3, t: "satz", f: "Bilde eine höfliche Frage:", w: ["Können", "Sie", "mir", "bitte", "helfen"], l: "Können Sie mir bitte helfen?" },
    { s: 3, t: "satz", f: "Im Café – bilde einen Satz:", w: ["Ich", "hätte", "gern", "eine", "Cola"] },
    { s: 4, t: "satz", f: "Bilde eine höfliche Frage:", w: ["Kannst", "du", "mir", "bitte", "das", "Salz", "geben"], alt: ["kannst du mir das salz bitte geben"], l: "Kannst du mir bitte das Salz geben?" },
    { s: 4, t: "lesen", txt: "Liebe Jugendliche, bitte bringt morgen eure Sportsachen mit! Kommt um 8 Uhr zur Turnhalle. Vergesst eure Wasserflasche nicht! Viele Grüße, Herr Lang", f: "Was sollen die Jugendlichen mitbringen?", o: ["Sportsachen und eine Wasserflasche", "nur ihre Bücher", "Essen für alle", "nichts"] },
    { s: 5, t: "reihe", f: "Im Café: Ordne das Gespräch.", w: ["Guten Tag! Was möchten Sie?", "Ich hätte gern einen Tee, bitte.", "Gern. Möchten Sie auch etwas essen?", "Ja, ein Stück Kuchen, bitte.", "Das macht 5,50 Euro."] },
    { s: 5, t: "satz", f: "Bilde einen Satz:", w: ["Sprechen", "Sie", "bitte", "etwas", "langsamer"], l: "Sprechen Sie bitte etwas langsamer!" }
  ] },
  { id: "art", name: "Artikel & Plural", icon: "🔤", fragen: [
    { s: 1, t: "sort", f: "Möbel: der, die oder das?", k: DDD, w: ["Tisch", "Lampe", "Bett", "Stuhl", "Tür", "Sofa"], z: [0, 1, 2, 0, 1, 2] },
    { s: 1, t: "sort", f: "Kleidung: der, die oder das?", k: DDD, w: ["Rock", "Hose", "Hemd", "Pullover", "Jacke", "T-Shirt"], z: [0, 1, 2, 0, 1, 2] },
    { s: 2, t: "sort", f: "Familie: der, die oder das?", k: DDD, w: ["Vater", "Mutter", "Kind", "Bruder", "Schwester", "Baby"], z: [0, 1, 2, 0, 1, 2] },
    { s: 2, t: "wort", f: "ein Buch – zwei ___", w: ["Büch", "er"], x: ["en", "e"] },
    { s: 3, t: "wort", f: "ein Apfel – drei ___", w: ["Äpf", "el"], x: ["en", "e", "s"] },
    { s: 3, t: "sort", f: "Tipp: Schau auf das Ende! die oder das?", k: ["die", "das"], w: ["Wohnung", "Freiheit", "Mädchen", "Zeitung", "Brötchen", "Gesundheit"], z: [0, 0, 1, 0, 1, 0] },
    { s: 4, t: "wort", f: "eine Stadt – viele ___", w: ["Städt", "e"], x: ["en", "er"] },
    { s: 4, t: "sort", f: "Plural mit -s oder mit -(e)n?", k: ["-s", "-(e)n"], w: ["Handy", "Auto", "Frau", "Zeitung", "Kino", "Tür"], z: [0, 0, 1, 1, 0, 1] },
    { s: 5, f: "Welcher Plural ist richtig?", o: ["die Zimmer", "die Zimmers", "die Zimmern", "die Zimmere"] },
    { s: 5, t: "wort", f: "ein Haus – zwei ___", w: ["Häus", "er"], x: ["en", "e", "s"] }
  ] },
  { id: "zeit", name: "Zeit & Datum", icon: "📅", fragen: [
    { s: 1, t: "sort", f: "am, um oder im?", k: ["am", "um", "im"], w: ["… Montag", "… 8 Uhr", "… Juli", "… Wochenende", "… halb drei", "… Sommer"], z: [0, 1, 2, 0, 1, 2] },
    { s: 1, t: "satz", f: "Bilde einen Satz:", w: ["Der", "Kurs", "beginnt", "um", "acht", "Uhr"], alt: ["um acht uhr beginnt der kurs"] },
    { s: 2, t: "wort", f: "Heute ist der ___ Mai. (3.)", w: ["dri", "tte"], x: ["ten", "ste"] },
    { s: 2, t: "reihe", f: "Ordne die Wochentage:", w: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"] },
    { s: 3, t: "wort", f: "Ich habe am ___ Juni Geburtstag. (1.)", w: ["erst", "en"], x: ["e", "er"] },
    { s: 3, t: "reihe", f: "Ordne die Monate:", w: ["Januar", "März", "Mai", "August", "Oktober", "Dezember"] },
    { s: 4, t: "lesen", txt: "Einladung! Ich werde 18 und mache eine Party. Wann? Am Samstag, den 12. Dezember, um 19 Uhr. Wo? Im Jugendtreff am See. Bitte sag mir bis Mittwoch Bescheid! Deine Sara", f: "Bis wann soll man Bescheid sagen?", o: ["bis Mittwoch", "bis Samstag", "bis zum 12. Dezember", "bis 19 Uhr"] },
    { s: 4, t: "satz", f: "Bilde einen Satz:", w: ["Ich", "wohne", "seit", "zwei", "Jahren", "in", "Deutschland"], alt: ["seit zwei jahren wohne ich in deutschland"] },
    { s: 5, t: "sort", f: "seit oder vor?", k: ["seit", "vor"], w: ["Ich wohne … drei Jahren hier.", "Ich bin … drei Jahren gekommen.", "… einer Woche bin ich krank.", "Er hat … zwei Tagen angerufen."], z: [0, 1, 0, 1] },
    { s: 5, t: "reihe", f: "Ordne den Tag:", w: ["Um 7 Uhr stehe ich auf.", "Um halb acht frühstücke ich.", "Um 8 Uhr beginnt der Kurs.", "Um 13 Uhr esse ich zu Mittag.", "Am Abend treffe ich Freunde."] }
  ] },
  { id: "neu", name: "Neu hier! (L1)", icon: "👋", fragen: [
    { s: 1, t: "sort", f: "du oder Sie?", k: ["👋 du", "🤝 Sie"], w: ["deine Freundin", "die Ärztin", "dein Bruder", "Herr Lang, der Chef", "ein Kind", "die Frau in der Bank"], z: [0, 1, 0, 1, 0, 1] },
    { s: 1, t: "satz", f: "Bilde eine Frage:", w: ["Darf", "ich", "Ihnen", "Frau", "Berg", "vorstellen"], l: "Darf ich Ihnen Frau Berg vorstellen?" },
    { s: 2, t: "satz", f: "Bilde eine Frage:", w: ["Kennt", "ihr", "euch", "schon"], l: "Kennt ihr euch schon?" },
    { s: 2, t: "reihe", f: "Ordne das Gespräch:", w: ["Hallo! Bist du neu hier?", "Ja, ich heiße Ivan.", "Freut mich, ich bin Tim.", "Freut mich auch!"] },
    { s: 3, t: "satz", f: "Wem? + Was? – bilde einen Satz:", w: ["Der", "Hausmeister", "zeigt", "mir", "die", "Garderobe"] },
    { s: 3, t: "wort", f: "Ich danke ___ für die Hilfe! (Sie)", w: ["Ihn", "en"], x: ["e", "er"] },
    { s: 4, t: "satz", f: "Bilde einen Satz:", w: ["Wir", "wünschen", "Ihnen", "viel", "Freude"] },
    { s: 4, t: "lesen", txt: "Neu im Café Seeblick: Am ersten Tag zeigt Ihnen Tom die Küche. Die Arbeitskleidung bekommen Sie von Frau Ali. Bitte geben Sie Ihre Dokumente im Büro ab.", f: "Wo gibt man die Dokumente ab?", o: ["im Büro", "in der Küche", "bei Tom", "bei Frau Ali"] },
    { s: 5, t: "satz", f: "Bilde eine höfliche Frage:", w: ["Kannst", "du", "mir", "bitte", "das", "Formular", "erklären"], l: "Kannst du mir bitte das Formular erklären?" },
    { s: 5, t: "reihe", f: "Ordne die Mail:", w: ["Hallo Mina,", "meine erste Woche ist vorbei!", "Am Montag habe ich das Team kennengelernt.", "Am Freitag haben wir in der Kantine gegessen.", "Liebe Grüße, Nadia"] }
  ] }
];

window.JEOPARDY_FINALE = [
  { kat: "Perfekt", f: "Welcher Satz ist RICHTIG?", o: ["Ich bin gestern nach Kiel gefahren.", "Ich habe gestern nach Kiel gefahren.", "Ich bin gestern nach Kiel gefahrt.", "Ich gestern bin nach Kiel gefahren."] },
  { kat: "weil", f: "Welcher Satz ist RICHTIG?", o: ["Ich komme nicht, weil ich arbeiten muss.", "Ich komme nicht, weil ich muss arbeiten.", "Ich komme nicht, weil muss ich arbeiten.", "Ich komme nicht, weil arbeiten ich muss."] },
  { kat: "Dativ", f: "Der Lehrer gibt … Schülerin das Buch.", o: ["der", "die", "dem", "den"] },
  { kat: "Wo? Wohin?", f: "Ich stelle die Tasche … Tisch.", o: ["auf den", "auf dem", "auf der", "auf das"] },
  { kat: "Trennbare Verben", f: "Welcher Satz ist RICHTIG?", o: ["Ich rufe dich heute Abend an.", "Ich anrufe dich heute Abend.", "Ich rufe an dich heute Abend.", "Ich dich rufe heute Abend an."] },
  { kat: "Höflich bitten", f: "Was ist am höflichsten?", o: ["Können Sie mir bitte helfen?", "Helfen Sie mir!", "Hilf mir mal!", "Sie müssen mir helfen."] }
];
