/* =========================================================
   EXTRA-MISSIONEN – Nachhol-Aufgaben, wenn jemand den Unterricht gestört hat.
   Die Lehrkraft vergibt sie still in der Konsole (lehrer.html). Die Jugendlichen
   sehen sie nur auf dem eigenen Handy in der Schreibwerkstatt – nie an der Leinwand.
   n = für wie viele Personen (1 Text · 2 Dialog · 3 Theaterszene)
   ========================================================= */
window.MISSIONEN = [
  /* ---------- allein: ein Text ---------- */
  { id: "t-traumberuf", n: 1, lek: 3, icon: "💼", titel: "Mein Traumberuf", ziel: 60, art: "informell",
    situation: "Schreib einen Text über deinen Traumberuf. Schreib mindestens 6 Sätze.",
    punkte: ["Welcher Beruf ist dein Traum?", "Warum? (Benutze weil.)", "Wo und wann arbeitet man in dem Beruf?", "Was ist schön, was ist anstrengend?"],
    redemittel: ["Mein Traumberuf ist …", "Ich möchte … werden, weil …", "Man arbeitet in einem/einer …", "Die Arbeitszeit ist von … bis …", "Ich finde, dass …", "Anstrengend ist …"] },
  { id: "t-neuigkeiten", n: 1, lek: 3, icon: "💬", titel: "Hast du gehört, dass …?", ziel: 50, art: "informell",
    situation: "Schreib 6 Neuigkeiten aus deinem Leben, aus dem Kurs oder aus Plön – jede mit dass. Zu 2 Neuigkeiten schreibst du auch eine Reaktion.",
    punkte: ["3 Sätze mit „Hast du gehört, dass …?“ oder „Weißt du, dass …?“", "3 Sätze mit „Ich finde / glaube, dass …“", "2 Reaktionen: Toll! / Wie schade! / Wirklich?", "Das Verb steht im dass-Satz am Ende!"],
    redemittel: ["Hast du gehört, dass …?", "Weißt du schon, dass …?", "Ich glaube, dass …", "Ich finde, dass …", "Toll!", "Wie schade!", "Wirklich?"] },
  { id: "t-entschuldigung", n: 1, lek: 3, icon: "🙏", titel: "Eine Entschuldigung", ziel: 60, art: "formell",
    situation: "Du hast gestern einen Termin verpasst. Schreib eine E-Mail an deine Lehrkraft und entschuldige dich.",
    punkte: ["Was wolltest du gestern machen?", "Warum konntest du nicht kommen? (musste …)", "Entschuldige dich.", "Schlag einen neuen Termin vor."],
    redemittel: ["Sehr geehrte/r …,", "Ich wollte gestern …", "Leider musste ich …", "Ich konnte nicht …, weil …", "Es tut mir sehr leid.", "Haben Sie am … Zeit?", "Mit freundlichen Grüßen"] },
  { id: "t-wochenende", n: 1, lek: 3, icon: "🎨", titel: "Mein perfektes Wochenende", ziel: 60, art: "informell",
    situation: "Schreib einen Text: So sieht dein perfektes Wochenende aus.",
    punkte: ["Was machst du am Samstag?", "Was machst du am Sonntag?", "Mit wem triffst du dich?", "Was macht dir am meisten Spaß – und warum?"],
    redemittel: ["Am Samstag …", "Am Sonntag …", "Ab … Uhr …", "Ich treffe mich mit …", "… macht mir Spaß, weil …", "Am liebsten …"] },
  { id: "t-zimmer", n: 1, lek: 2, icon: "🛋️", titel: "Mein Zimmer", ziel: 60, art: "informell",
    situation: "Beschreib dein Zimmer. Wo steht was? Schreib mindestens 6 Sätze mit Wo? (Dativ).",
    punkte: ["Wie groß ist dein Zimmer? Wie findest du es?", "Welche Möbel gibt es?", "Wo steht / liegt / hängt was? (mindestens 4 Sätze)", "Was möchtest du noch kaufen? Wohin stellst du es?"],
    redemittel: ["Mein Zimmer ist …", "Das Bett steht neben dem …", "Der Teppich liegt vor der …", "Das Poster hängt über dem …", "Ich möchte noch … kaufen.", "Ich stelle es in die Ecke."] },
  { id: "t-wg", n: 1, lek: 2, icon: "🏠", titel: "Meine Traum-WG", ziel: 60, art: "informell",
    situation: "Du suchst eine WG. Schreib eine Anzeige: Was suchst du? Was ist dir wichtig?",
    punkte: ["Wer bist du? (Name, Alter, Schule/Arbeit)", "Was für eine WG suchst du?", "Was ist dir wichtig – und warum? (weil)", "Was kannst du in der WG machen? (Putzplan)"],
    redemittel: ["Hallo, ich heiße …", "Ich suche eine WG in …", "Mir ist wichtig, dass …", "…, weil ich … will.", "Ich koche gern / bringe den Müll weg.", "Meldet euch bei mir!"] },
  { id: "t-ersterTag", n: 1, lek: 1, icon: "⏪", titel: "Mein erster Tag", ziel: 60, art: "informell",
    situation: "Erzähl im Perfekt: dein erster Tag in Deutschland, in der Schule oder im Kurs.",
    punkte: ["Wann und wo war das?", "Was hast du gemacht? (mindestens 4 Sätze im Perfekt)", "Wen hast du kennengelernt?", "Wie hast du dich gefühlt – und warum?"],
    redemittel: ["Mein erster Tag war …", "Ich bin … gefahren / gegangen.", "Ich habe … gesehen / gemacht.", "Ich habe … kennengelernt.", "Ich war …, weil …"] },
  { id: "t-lernen", n: 1, lek: 0, icon: "🧠", titel: "So lerne ich gut", ziel: 60, art: "informell",
    situation: "Schreib einen Text: Was hilft dir beim Lernen im Kurs? Was stört dich? Was kannst du selbst besser machen?",
    punkte: ["Was hilft dir beim Lernen? (weil)", "Was stört dich im Unterricht?", "Was machst du ab morgen besser?", "Was wünschst du dir vom Kurs?"],
    redemittel: ["Mir hilft, dass …", "Ich lerne gut, wenn …", "Mich stört, wenn …", "Ab morgen will ich …", "Ich wünsche mir, dass …"] },

  /* ---------- zu zweit: ein Dialog ---------- */
  { id: "d-termin", n: 2, lek: 3, icon: "📅", titel: "Dialog: Wann hast du Zeit?", ziel: 70, art: "informell", dialog: true,
    situation: "Schreibt zu zweit einen Dialog: A und B wollen zusammen etwas machen und suchen einen Termin. Jede Person schreibt den ganzen Dialog auf ihr Handy. In der nächsten Stunde lest ihr ihn vor.",
    punkte: ["Mindestens 10 Zeilen (A: … / B: …)", "A schlägt etwas vor, B hat zuerst keine Zeit.", "Benutzt ab, bis und von … bis.", "Am Ende: Termin, Uhrzeit und Treffpunkt."],
    redemittel: ["A: Hast du am … Zeit?", "B: Leider nicht, ich muss …", "A: Wie wäre es mit …?", "B: Ja, ab … Uhr habe ich Zeit.", "A: Super! Wir treffen uns um … am …", "B: Bis dann!"] },
  { id: "d-angebot", n: 2, lek: 3, icon: "🎟️", titel: "Dialog: Kommst du mit?", ziel: 70, art: "informell", dialog: true,
    situation: "Schreibt zu zweit einen Dialog: A lädt B zu einem Freizeitangebot ein (Konzert, Kurs, Museum …). B fragt nach. Jede Person schreibt den Dialog auf ihr Handy. In der nächsten Stunde lest ihr ihn vor.",
    punkte: ["Mindestens 10 Zeilen (A: … / B: …)", "B fragt: Wann? Wo? Was kostet das?", "B sagt einmal nein – mit weil.", "Am Ende findet ihr eine Lösung."],
    redemittel: ["A: Kommst du mit ins …?", "B: Wann fängt es an?", "B: Was kostet der Eintritt?", "B: Leider nicht, weil …", "A: Und am …?", "B: Gute Idee!"] },
  { id: "d-flohmarkt", n: 2, lek: 2, icon: "💶", titel: "Dialog: Auf dem Flohmarkt", ziel: 70, art: "informell", dialog: true,
    situation: "Schreibt zu zweit einen Dialog: A verkauft ein Möbelstück, B möchte es kaufen und verhandelt. Jede Person schreibt den Dialog auf ihr Handy. In der nächsten Stunde lest ihr ihn vor.",
    punkte: ["Mindestens 10 Zeilen (A: … / B: …)", "B fragt nach Zustand und Preis.", "B verhandelt (Gebot).", "Am Ende: Kauft B – ja oder nein? Wann holt B es ab?"],
    redemittel: ["B: Was kostet …?", "A: … Euro. Er ist fast neu.", "B: Das ist zu teuer. Ich gebe Ihnen …", "A: Okay, für … Euro.", "B: Kann ich es am … abholen?"] },
  { id: "d-neu", n: 2, lek: 1, icon: "👋", titel: "Dialog: Neu in der Firma", ziel: 70, art: "informell", dialog: true,
    situation: "Schreibt zu zweit einen Dialog: A ist neu in einer Firma, B ist Kollege/Kollegin und hilft. Jede Person schreibt den Dialog auf ihr Handy. In der nächsten Stunde lest ihr ihn vor.",
    punkte: ["Mindestens 10 Zeilen (A: … / B: …)", "A und B stellen sich vor.", "A fragt höflich nach etwas (Kantine, Schlüssel …).", "B erklärt mit Dativ (mir, dir, Ihnen …)."],
    redemittel: ["A: Hallo, ich bin neu hier.", "B: Herzlich willkommen! Ich heiße …", "A: Können Sie mir bitte sagen, wo …?", "B: Ich zeige Ihnen …", "A: Vielen Dank!"] },

  /* ---------- zu dritt: eine Szene ---------- */
  { id: "s-pause", n: 3, lek: 3, icon: "🎭", titel: "Szene: Neuigkeiten in der Pause", ziel: 80, art: "informell", dialog: true,
    situation: "Schreibt zu dritt eine kurze Szene: A, B und C erzählen sich in der Pause Neuigkeiten. Jede Person schreibt die Szene auf ihr Handy. In der nächsten Stunde spielt ihr sie vor.",
    punkte: ["Mindestens 12 Zeilen (A, B und C sprechen)", "Mindestens 4 Sätze mit dass", "Reaktionen: Toll! / Wie schade! / Wirklich?", "Ein Satz im Präteritum (wollte, musste, konnte)"],
    redemittel: ["A: Hast du gehört, dass …?", "B: Wirklich?", "C: Ich glaube, dass …", "A: Wie schade!", "B: Ich wollte …, aber ich musste …"] },
  { id: "s-putzplan", n: 3, lek: 2, icon: "🧹", titel: "Szene: WG-Besprechung", ziel: 80, art: "informell", dialog: true,
    situation: "Schreibt zu dritt eine kurze Szene: Drei Mitbewohner machen einen Putzplan. Jemand räumt nie auf … Jede Person schreibt die Szene auf ihr Handy. In der nächsten Stunde spielt ihr sie vor.",
    punkte: ["Mindestens 12 Zeilen (A, B und C sprechen)", "Wer ist wann mit was dran?", "Mindestens 2 Sätze mit weil", "Am Ende: Der Plan steht."],
    redemittel: ["A: Wir brauchen einen Putzplan.", "B: Ich bringe den Müll weg.", "C: Ich kann nicht spülen, weil …", "A: Diese Woche bist du dran.", "B: Einverstanden!"] }
];
window.MISSION_KURZ = n => n === 1 ? "✍️ Text" : n === 2 ? "💬 Dialog zu zweit" : "🎭 Szene zu dritt";
