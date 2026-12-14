/* =========================================================
   WIEDERHOLUNG · Buch A2.1 · Lektion 1 und Lektion 2
   Zwei Pläne: „a2l1w“ und „a2l2w“ – Wortschatz und Grammatik wiederholen,
   mit NEUEN Sätzen und Texten (nicht dieselben Aufgaben wie in der Lektion).
   Muss NACH a2l1.js und a2l2.js geladen werden (🌍-Wörter kommen aus den Lektionen).
   ========================================================= */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
window.BEGLEIT = window.BEGLEIT || [];

const W = (f, o, tipp) => ({ f, o, tipp });
const S_ = (t, k, tipp) => ({ t, k, tipp });
const B_ = (w, a, p, t) => ({ w, a: a || [w.join(" ").toLowerCase()], p: p === undefined || p === null ? "." : p, t });
const KX = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
const chat = (namen, zeilen) => `<div class="chatbl">${zeilen.map(([r, t]) => `<div class="${r ? "r" : ""}"><b>${namen[r]}:</b> ${t}</div>`).join("")}</div>`;
const DDD = [{ k: "der", t: "der" }, { k: "die", t: "die" }, { k: "das", t: "das" }];
const RF = [{ k: "r", t: "✅ richtig" }, { k: "f", t: "❌ falsch" }];
const DUELL_T = { titel: "⚔️ Duell: 1 gegen 1", html: `<ol class="schritte"><li>Ich ziehe <b>zwei Namen</b>. Die beiden <b>stehen kurz auf</b>.</li><li>Alle sehen dieselbe Frage und tippen mit.</li><li>Ich löse auf. Die zwei lesen den richtigen Satz laut vor.</li></ol>` };

/* 🌍 Muttersprache: Wörter aus der Lektion – aus jedem Punkt die ersten drei, gemischt */
function mutterMix(quelle, titel) {
  const Q = window.UNTERRICHT_PLAENE[quelle]; const woerter = [], schon = new Set();
  if (Q) Q.bloecke.forEach(B => B.aufgaben.filter(A => A.frei && A.woerter).forEach(A => A.woerter.slice(0, 3).forEach(w => { if (!schon.has(w.de)) { schon.add(w.de); woerter.push(w); } })));
  return { id: "mt", typ: "paare", frei: true, titel: "🌍 Wörter in deiner Sprache: " + titel, proRunde: 4,
    anleitung: "Tippe links das deutsche Wort. Tippe dann rechts das Wort in deiner Sprache.", woerter };
}

function plan(id, quelle, lek, kurz, titelLek, text) {
  const P = { id, titel: `Wiederholung Lektion ${lek}`, kurz, untertitel: `Buch A2.1 · Wiederholung Lektion ${lek} „${titelLek}“ · Wortschatz & Grammatik`,
    buch: "A2.1", lektion: lek, wdh: true, zu: quelle, lektionTitel: `Wiederholung „${titelLek}“`, seiten: "", nurLive: "Sprechen, Duell und Jeopardy machen wir zusammen im Kurs.",
    text, bloecke: [], abschnitte: [] };
  window.UNTERRICHT_PLAENE[id] = P; window.BEGLEIT.push(P);
  P.teil = (nr, titel, bloecke) => { bloecke.forEach(B => { B.id = `${nr === "✓" ? "x" : nr.toLowerCase()}-${B.id}`; B.titel = `${nr} · ${B.titel}`; B.aufgaben.forEach(A => { A.id = `${B.id}-${A.id}`; }); });
    P.bloecke.push(...bloecke); P.abschnitte.push({ nr, titel: nr === "✓" ? titel : `${nr} ${titel}`, text: "", bloecke: bloecke.map(B => B.id) }); };
  P.fertig = () => { const pool = [];
    P.bloecke.forEach(B => B.aufgaben.forEach(A => { if (A.typ === "wahl") A.items.forEach(it => { if (it.f.includes("___")) pool.push({ f: it.f, o: it.o.slice(), tipp: it.tipp || "" }); }); }));
    const du = P.bloecke.find(B => B.id === "x-duell"); du.tafel = [window.DUELL_TAFEL || DUELL_T];
    du.aufgaben = [{ id: "x-duell-d0", typ: "duell", minuten: 10, titel: `Duell: Wiederholung L${lek}`, fragen: 3, pool, anleitung: "Zwei stehen kurz auf und beantworten 3 Fragen. Alle anderen raten am Platz mit." }];
    P.minuten = P.bloecke.reduce((a, b) => a + b.minuten, 0); delete P.teil; delete P.fertig; };
  return P;
}

/* =====================================================================
   WIEDERHOLUNG LEKTION 1 „Sind Sie neu hier?“
   ===================================================================== */
const R1 = plan("a2l1w", "a2l1", 1, "W1", "Sind Sie neu hier?", "Wortschatz-Mix, du oder Sie, Perfekt, weil, Dativ, Wem + Was, höflich bitten · neuer Text · Millionär, Leben, Duell, Jeopardy");

R1.teil("A", "Wortschatz", [
  { id: "mix", icon: "🔤", titel: "Wörter-Mix: Neu hier & Arbeit", minuten: 12,
    tafel: [{ titel: "🔤 Wiederholung: Wortschatz Lektion 1", html: `<p>Erinnerst du dich? Diese Wörter kennst du aus Lektion 1.</p><div class="chips"><span>das Büro</span><span>der Kollege</span><span>der Termin</span><span>die Ausbildung</span><span>das Praktikum</span><span>die Prüfung</span><span>die Firma</span><span>der Hausmeister</span><span>das Personalbüro</span><span>die Kantine</span><span>das Formular</span><span>der Einstand</span></div><p class="hinweis">Sag zu jedem Wort einen Satz!</p>` }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["das Personalbüro", "📁 Hier gibt man die Dokumente ab."], ["der Hausmeister", "🔧 Er repariert Sachen im Haus."], ["die Kantine", "🍽️ Hier essen die Mitarbeiter."], ["der Einstand", "🎉 eine kleine Feier: Ich bin neu!"], ["das Konto", "🏦 Hier ist mein Geld in der Bank."]] },
          { t: "Runde 2", p: [["das Praktikum", "🏥 ein paar Wochen in einer Firma arbeiten"], ["der Führerschein", "🪪 Damit darf man Auto fahren."], ["die Prüfung", "📝 ein Test am Ende"], ["das Formular", "📄 ein Papier zum Ausfüllen"], ["die Arbeitskleidung", "🦺 Das trägt man bei der Arbeit."]] },
          { t: "Runde 3", p: [["stressig", "😵 viel Arbeit, wenig Zeit"], ["peinlich", "😳 Das ist mir unangenehm."], ["ungefähr", "≈ nicht genau"], ["spätestens", "⏰ nicht später als"], ["vorbei", "🔚 fertig, zu Ende"]] }] },
      { id: "w2", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: der, die oder das?", hilfe: "artikel", hinweis: "Lerne jedes Nomen mit Artikel!", anleitung: "Wettlauf! Tippe den richtigen Artikel – so schnell du kannst.",
        koerbe: DDD, items: [S_("Büro", "das"), S_("Termin", "der"), S_("Konto", "das"), S_("Ausbildung", "die"), S_("Führerschein", "der"), S_("Praktikum", "das"), S_("Prüfung", "die"), S_("Firma", "die"), S_("Schlüssel", "der"), S_("Formular", "das"), S_("Kantine", "die"), S_("Getränk", "das")] },
      { id: "w3", typ: "paare", titel: "Was macht man damit?", anleitung: "Tippe links das Nomen. Tippe dann rechts das passende Verb.",
        items: [{ t: "Runde 1", p: [["ein Formular", "ausfüllen"], ["eine Prüfung", "bestehen"], ["den Führerschein", "machen"], ["die Dokumente", "abgeben"], ["Bescheid", "sagen"]] },
          { t: "Runde 2", p: [["den Einstand", "feiern"], ["die Tür", "schließen"], ["einen Termin", "haben"], ["eine Ausbildung", "anfangen"], ["Getränke", "mitbringen"]] }] },
      mutterMix("a2l1", "Wiederholung Lektion 1")
    ] },
  { id: "gegen", icon: "↔️", titel: "Gegenteile & Wortfamilien", minuten: 8,
    tafel: [{ titel: "↔️ Gegenteile", html: `<div class="chips"><span>früh ↔ spät</span><span>höflich ↔ unhöflich</span><span>freundlich ↔ unfreundlich</span><span>neu ↔ alt</span><span>stressig ↔ entspannt</span><span>anfangen ↔ aufhören</span></div>` }],
    aufgaben: [
      { id: "g1", typ: "paare", titel: "Was ist das Gegenteil?", anleitung: "Tippe links ein Wort. Tippe dann rechts das Gegenteil.",
        items: [{ t: "Runde 1", p: [["früh", "spät"], ["höflich", "unhöflich"], ["freundlich", "unfreundlich"], ["neu", "alt"], ["stressig", "entspannt"]] },
          { t: "Runde 2", p: [["anfangen", "aufhören"], ["aufstehen", "ins Bett gehen"], ["frei haben", "arbeiten"], ["müde", "fit"], ["zurückkommen", "weggehen"]] }] },
      { id: "g2", typ: "sortieren", titel: "Arbeit, Ausbildung oder Feier?", anleitung: "Wozu passt das Wort? Tippe die richtige Gruppe.",
        koerbe: [{ k: "a", t: "💼 Arbeit" }, { k: "b", t: "🎓 Ausbildung" }, { k: "f", t: "🎉 Feier" }],
        items: [S_("der Teamleiter", "a"), S_("die Prüfung", "b"), S_("das Knabberzeug", "f"), S_("die Arbeitskleidung", "a"), S_("die Berufsschule", "b"), S_("der Einstand", "f"), S_("das Personalbüro", "a"), S_("das Praktikum", "b"), S_("die Getränke", "f")] }
    ] }
]);

R1.teil("B", "Grammatik", [
  { id: "sie", icon: "🧑‍💼", titel: "du oder Sie?", minuten: 8,
    tafel: [{ titel: "🧑‍💼 du oder Sie?", mutter: "vorstellen", html: `<table><tr><th>du 👋</th><th>Sie 🧑‍💼</th></tr><tr><td>Freunde, Familie, Kinder, Kollegen (oft)</td><td>fremde Erwachsene, Amt, Bank, Arzt, Chef (oft)</td></tr>
      <tr><td>Wie heißt <b>du</b>? · Kommst <b>du</b>?</td><td>Wie heißen <b>Sie</b>? · Kommen <b>Sie</b>?</td></tr></table>` }],
    aufgaben: [
      { id: "s1", typ: "sortieren", titel: "du oder Sie?", hilfe: "vorstellen", anleitung: "Mit wem sprichst du? Tippe du oder Sie.",
        koerbe: [{ k: "d", t: "👋 du" }, { k: "s", t: "🧑‍💼 Sie" }],
        items: [S_("deine Schwester", "d"), S_("die Ärztin", "s"), S_("ein Freund aus dem Kurs", "d"), S_("der Mann in der Bank", "s"), S_("ein kleines Kind", "d"), S_("die neue Chefin", "s"), S_("die Frau im Jobcenter", "s"), S_("dein Mitbewohner", "d")] },
      { id: "s2", typ: "wahl", titel: "Welche Form passt?", hilfe: "vorstellen", anleitung: "Tippe die richtige Form.",
        items: [W("Frau Weber, ___ Sie neu hier?", ["sind", "bist", "seid"]), W("Ali, woher ___ du?", ["kommst", "kommen", "kommt"]), W("Herr Lang, wie ___ Sie das?", ["finden", "findest", "findet"]), W("Lena und Mina, ___ ihr euch?", ["kennt", "kennen", "kennst"])] }
    ] },
  { id: "perf", icon: "⏪", titel: "Perfekt: haben oder sein?", minuten: 12,
    tafel: [{ titel: "⏪ Perfekt wiederholen", mutter: "perfekt", html: `<table><tr><th>Platz 2</th><th>Ende</th></tr><tr><td>Ich <b>habe</b> eine Ausbildung</td><td><b>gemacht</b>.</td></tr><tr><td>Wir <b>sind</b> nach Kiel</td><td><b>umgezogen</b>.</td></tr><tr><td>Sie <b>hat</b> im Sommer</td><td><b>geheiratet</b>.</td></tr></table>
      <p class="hinweis">✏️ Bewegung (gehen, fahren, umziehen …) → <b>sein</b>. Fast alles andere → <b>haben</b>.</p>` }],
    aufgaben: [
      { id: "p1", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: haben oder sein?", hilfe: "perfekt", anleitung: "Wettlauf! Perfekt mit haben oder sein?", hinweis: "Bewegung → sein",
        koerbe: [{ k: "h", t: "haben" }, { k: "s", t: "sein" }],
        items: [S_("arbeiten", "h"), S_("fahren", "s"), S_("studieren", "h"), S_("umziehen", "s"), S_("heiraten", "h"), S_("gehen", "s"), S_("lernen", "h"), S_("fliegen", "s"), S_("machen", "h"), S_("kommen", "s")] },
      { id: "p2", typ: "wahl", titel: "Welches Partizip?", hilfe: "perfekt", anleitung: "Tippe die richtige Form.",
        items: [W("Ich habe ein Praktikum ___.", ["gemacht", "gemachen", "machte"]), W("Wir sind letztes Jahr nach Plön ___.", ["umgezogen", "umgeziehen", "geumzogen"]),
          W("Hast du die Prüfung ___?", ["bestanden", "gebestanden", "bestehen"]), W("Er hat in einer Bäckerei ___.", ["gearbeitet", "gearbeiten", "arbeitet"]), W("Sie ist mit dem Bus ___.", ["gefahren", "gefahrt", "fuhr"])] },
      { id: "p3", typ: "bauen", titel: "Perfekt-Sätze bauen", hilfe: "perfekt", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["Ich", "habe", "den", "Führerschein", "gemacht"]), B_(["Wir", "sind", "nach", "Kiel", "umgezogen"]), B_(["Letztes", "Jahr", "hat", "sie", "geheiratet"], ["letztes jahr hat sie geheiratet", "sie hat letztes jahr geheiratet"]),
          B_(["Hast", "du", "schon", "ein", "Praktikum", "gemacht"], null, "?"), B_(["Er", "ist", "um", "6", "Uhr", "aufgestanden"])] }
    ] },
  { id: "weil", icon: "❓", titel: "weil: Verb am Ende", minuten: 8,
    tafel: [{ titel: "❓ weil … Verb am Ende", mutter: "weil", html: `<div class="bsp">Ich bin müde. Ich bin spät ins Bett gegangen.<br>→ Ich bin müde, <b>weil</b> ich spät ins Bett gegangen <b>bin</b>.</div><p class="hinweis">Komma vor weil · Verb ganz am Ende.</p>` }],
    aufgaben: [
      { id: "x1", typ: "bauen", titel: "Baue den weil-Satz", hilfe: "weil", anleitung: "Der Anfang steht schon da. Baue den Teil mit weil.",
        items: [B_(["weil", "ich", "heute", "frei", "habe"], null, ".", "Ich gehe ins Kino, …"), B_(["weil", "die", "Arbeit", "stressig", "ist"], null, ".", "Ich bin müde, …"),
          B_(["weil", "der", "Kurs", "früh", "anfängt"], null, ".", "Ich stehe um 6 Uhr auf, …"), B_(["weil", "ich", "neu", "hier", "bin"], null, ".", "Ich kenne niemanden, …"), B_(["weil", "er", "die", "Prüfung", "bestanden", "hat"], null, ".", "Omid ist glücklich, …")] },
      { id: "x2", typ: "paare", titel: "Warum? Satzhälften", hilfe: "weil", anleitung: "Tippe links den Anfang. Tippe dann rechts den passenden Grund.",
        items: [{ t: "Was passt?", p: [["Ich komme zu spät,", "weil viel Verkehr war."], ["Wir feiern,", "weil Lisa neu im Team ist."], ["Ich bleibe zu Hause,", "weil ich krank bin."], ["Er lernt viel,", "weil er bald eine Prüfung hat."], ["Ich frage den Hausmeister,", "weil ich einen Schlüssel brauche."]] }] }
    ] },
  { id: "dativ", icon: "🎁", titel: "Dativ: Wem? – und Wem + Was?", minuten: 12,
    tafel: [{ titel: "🎁 Wem? Dativ", mutter: "dativverb", html: `<table><tr><th>der / das</th><th>die</th><th>Pronomen</th></tr><tr><td>dem Mann · dem Kind</td><td>der Frau</td><td>mir · dir · ihm · ihr · uns · euch · ihnen · Ihnen</td></tr></table>
      <div class="bsp">Ich helfe <b>dir</b>. · Das Büro gefällt <b>mir</b>. · Der Schlüssel gehört <b>dem</b> Hausmeister.</div>` },
      { titel: "📦 Wem? + Was?", mutter: "datakk", html: `<div class="bsp">Die Chefin erklärt <b>dem Praktikanten</b> (Wem?) <b>die Arbeit</b> (Was?).<br>Ich zeige <b>dir</b> (Wem?) <b>die Kantine</b> (Was?).</div>` }],
    aufgaben: [
      { id: "d1", typ: "wahl", rennen: true, titel: "🏁 Wettlauf: Dativ", hilfe: "dativverb", anleitung: "Wettlauf! Tippe die richtige Form.",
        items: [W("Kannst du ___ helfen? (ich)", ["mir", "mich", "ich"]), W("Die Jacke gehört ___ Frau. (die)", ["der", "die", "dem"]), W("Ich danke ___ Hausmeister. (der)", ["dem", "den", "der"]),
          W("Wie gefällt ___ die Firma? (du)", ["dir", "dich", "du"]), W("Das Essen schmeckt ___ Kind. (das)", ["dem", "das", "den"]), W("Wir helfen ___ gern. (Sie)", ["Ihnen", "Sie", "Ihr"])] },
      { id: "d2", typ: "bauen", titel: "Wem + Was: Sätze bauen", hilfe: "datakk", anleitung: "Tippe die Wörter in der richtigen Reihenfolge. Zuerst die Person, dann die Sache.",
        items: [B_(["Ich", "zeige", "dir", "die", "Kantine"]), B_(["Die", "Chefin", "erklärt", "dem", "Praktikanten", "die", "Arbeit"]), B_(["Der", "Hausmeister", "gibt", "mir", "den", "Schlüssel"]),
          B_(["Wir", "wünschen", "Ihnen", "viel", "Erfolg"]), B_(["Kannst", "du", "mir", "das", "Formular", "geben"], null, "?")] }
    ] },
  { id: "hoeflich", icon: "🙏", titel: "Höflich bitten", minuten: 8,
    tafel: [{ titel: "🙏 Höflich bitten", mutter: "hoeflich", html: `<div class="bsp">Gib mir den Stift! 😠 → Kannst du mir bitte den Stift geben? 🙂<br>Ich will einen Termin. 😠 → Ich hätte gern einen Termin. 🙂</div>` }],
    aufgaben: [
      { id: "h1", typ: "sortieren", titel: "Höflich oder unhöflich?", hilfe: "hoeflich", anleitung: "Wie klingt der Satz? Tippe höflich oder unhöflich.",
        koerbe: [{ k: "h", t: "🙂 höflich" }, { k: "u", t: "😠 unhöflich" }],
        items: [S_("Können Sie bitte das Fenster schließen?", "h"), S_("Fenster zu!", "u"), S_("Ich hätte gern ein Formular.", "h"), S_("Gib mir das Blatt!", "u"), S_("Kannst du mir bitte Bescheid sagen?", "h"), S_("Sag mir das jetzt!", "u"), S_("Könnten Sie das bitte aufschreiben?", "h")] },
      { id: "h2", typ: "bauen", titel: "Mach den Satz höflich", hilfe: "hoeflich", anleitung: "Baue die höfliche Bitte.",
        items: [B_(["Kannst", "du", "mir", "bitte", "helfen"], null, "?", "Hilf mir!"), B_(["Können", "Sie", "das", "bitte", "aufschreiben"], null, "?", "Schreiben Sie das auf!"),
          B_(["Ich", "hätte", "gern", "einen", "Kaffee"], null, ".", "Einen Kaffee!"), B_(["Kannst", "du", "mir", "bitte", "Bescheid", "sagen"], null, "?", "Sag Bescheid!")] }
    ] }
]);

const KEMAL = `<p><b>Kemals erste Woche im Praktikum</b></p>
  <p>Kemal ist 17 und macht ein Praktikum in einer Autowerkstatt in Plön. Am Montag ist er sehr früh aufgestanden, weil die Arbeit um 7 Uhr anfängt. Zuerst ist er ins Personalbüro gegangen und hat ein Formular ausgefüllt.</p>
  <p>Dann hat ihm der Hausmeister die Arbeitskleidung und einen Schlüssel für den Schrank gegeben. Sein Teamleiter, Herr Brandt, hat ihm die Werkstatt gezeigt. „Wenn Sie eine Frage haben, sagen Sie mir bitte Bescheid“, hat er gesagt.</p>
  <p>Am Mittwoch war es stressig: Viele Kunden haben gewartet. Kemal hat einem Kollegen beim Reifenwechsel geholfen. Am Freitag hat er seinen Einstand gefeiert. Er hat Brötchen und Getränke mitgebracht. Die Kollegen haben gesagt: „Willkommen im Team, Kemal!“</p>`;
R1.teil("C", "Lesen", [
  { id: "kemal", icon: "📖", titel: "Neuer Text: Kemals erste Woche", minuten: 12,
    tafel: [{ titel: "📖 Kemals erste Woche im Praktikum", html: `<p>Ein neuer Text mit vielen Wörtern aus Lektion 1. Lies ihn am Handy.</p><p class="hinweis">Achte auf das Perfekt und auf weil!</p>` }],
    aufgaben: [
      { id: "k1", typ: "wahl", titel: "Fragen zum Text", anleitung: "Lies den Text. Tippe die richtige Antwort.", textTitel: "Text: Kemals erste Woche", text: KEMAL,
        items: [W("Wo macht Kemal sein Praktikum?", ["in einer Autowerkstatt", "in einem Büro", "in einer Bäckerei"]), W("Warum ist er so früh aufgestanden?", ["Die Arbeit fängt um 7 Uhr an.", "Er wollte joggen.", "Der Bus ist ausgefallen."]),
          W("Was hat er im Personalbüro gemacht?", ["ein Formular ausgefüllt", "einen Kaffee getrunken", "einen Schlüssel bekommen"]), W("Wer hat ihm die Werkstatt gezeigt?", ["Herr Brandt, der Teamleiter", "der Hausmeister", "ein Kunde"]),
          W("Was hat Kemal zum Einstand mitgebracht?", ["Brötchen und Getränke", "Kuchen und Kaffee", "Pizza"])] },
      { id: "k2", typ: "sortieren", titel: "Richtig oder falsch?", anleitung: "Lies den Text noch einmal. Richtig oder falsch?", textTitel: "Text: Kemals erste Woche", text: KEMAL, koerbe: RF, hinweis: "Such die Stelle im Text!",
        items: [S_("Kemal ist 17 Jahre alt.", "r"), S_("Der Teamleiter hat ihm die Arbeitskleidung gegeben.", "f", "Der Hausmeister."), S_("Am Mittwoch war es ruhig.", "f", "Es war stressig."), S_("Kemal hat einem Kollegen geholfen.", "r"), S_("Die Kollegen sagen „du“ zu Kemal.", "r", "„Willkommen im Team, Kemal!“")] },
      { id: "k3", typ: "bauen", zeilen: true, titel: "Was war zuerst?", anleitung: "Bring Kemals Woche in die richtige Reihenfolge.", textTitel: "Text: Kemals erste Woche", text: KEMAL,
        items: [B_(["Er ist früh aufgestanden.", "Er hat ein Formular ausgefüllt.", "Er hat die Arbeitskleidung bekommen.", "Herr Brandt hat ihm die Werkstatt gezeigt.", "Er hat einem Kollegen geholfen.", "Er hat seinen Einstand gefeiert."], null, "", "Kemals erste Woche")] }
    ] },
  { id: "sprechen", icon: "🗣️", titel: "Sprechen zu zweit: Dein erster Tag", minuten: 8,
    tafel: [{ titel: "🗣️ Dein erster Tag", html: `<p>A ist neu in der Firma. B ist Kollege / Kollegin und hilft. Dann tauschen.</p><div class="bsp">Entschuldigung, wo ist die Kantine? – Ich zeige sie Ihnen gern.</div>` }],
    aufgaben: [{ id: "i", typ: "partner", minuten: 7, titel: "Neu in der Firma", hilfe: "hoeflich", anleitung: "A fragt höflich. B hilft. Dann tauschen.",
      karten: [
        KX("Die Kantine 🍽️", "Frag höflich nach der Kantine.", ["Entschuldigung, können Sie mir bitte sagen, wo die Kantine ist?"], "Hilf: Zeig den Weg.", ["Gern! Ich zeige Ihnen die Kantine."]),
        KX("Vorstellen 👋", "Stell dich vor: Name, woher, was machst du hier?", ["Hallo, ich bin … Ich komme aus … Ich mache hier ein Praktikum."], "Reagiere und stell dich auch vor.", ["Freut mich! Ich bin … Ich arbeite im Büro."]),
        KX("Der Schlüssel 🔑", "Frag: Wer gibt mir den Schlüssel?", ["Wer kann mir bitte den Schlüssel geben?"], "Antworte mit Dativ.", ["Der Hausmeister gibt Ihnen den Schlüssel."]),
        KX("Erfahrung ⏪", "Frag: Was hast du schon gemacht?", ["Was hast du schon gemacht?"], "Antworte im Perfekt.", ["Ich habe schon ein Praktikum gemacht.", "Ich bin nach Plön umgezogen."])] }] }
]);

R1.teil("✓", "Challenges", [
  { id: "mio", icon: "💰", titel: "Wer wird Millionär? Wiederholung L1", minuten: 10,
    tafel: [{ titel: "💰 Wer wird Millionär?", html: `<p>10 Fragen aus Lektion 1. Ein Fehler – raus (du rätst weiter mit). Jede Person hat <b>einen 50:50-Joker</b>.</p>` }],
    aufgaben: [{ id: "m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Millionär? Wiederholung L1", anleitung: "Lies die Frage und tippe. Ein Fehler – raus! Du hast einen 50:50-Joker.",
      items: [
        { f: "Wo essen die Mitarbeiter in der Firma?", o: ["in der Kantine", "im Personalbüro", "in der Garderobe", "im Konto"] },
        { f: "Mit einer fremden Ärztin sagt man …", o: ["Sie", "du", "ihr", "dich"] },
        { f: "Ich ___ nach Kiel umgezogen.", o: ["bin", "habe", "hat", "ist"] },
        { f: "Hast du die Prüfung ___?", o: ["bestanden", "bestehen", "gebestanden", "bestand"] },
        { f: "Ich bin müde, weil ich spät ins Bett gegangen ___.", o: ["bin", "habe", "hat", "ist"] },
        { f: "Kannst du ___ bitte helfen?", o: ["mir", "mich", "ich", "mein"] },
        { f: "Der Schlüssel gehört ___ Hausmeister.", o: ["dem", "den", "der", "des"] },
        { f: "Was ist höflich?", o: ["Können Sie bitte die Tür schließen?", "Tür zu!", "Schließ die Tür!", "Die Tür – jetzt!"] },
        { f: "Wem? + Was? – Welcher Satz ist richtig?", o: ["Die Chefin erklärt dem Praktikanten die Arbeit.", "Die Chefin erklärt den Praktikanten der Arbeit.", "Die Chefin erklärt die Arbeit dem Praktikant.", "Die Chefin dem Praktikanten erklärt die Arbeit."] },
        { f: "Welcher weil-Satz ist richtig?", o: ["Ich komme zu spät, weil viel Verkehr war.", "Ich komme zu spät, weil war viel Verkehr.", "Ich komme zu spät, weil viel war Verkehr.", "Ich komme zu spät weil, viel Verkehr war."] }
      ] }] },
  { id: "leben", icon: "❤️", titel: "Wer überlebt? Wiederholung L1", minuten: 8,
    tafel: [{ titel: "❤️ Wer überlebt?", html: `<p>12 Fragen. 3 Leben – wer überlebt?</p>` }],
    aufgaben: [{ id: "q", typ: "quiz", leben: 3, titel: "❤️ Wer überlebt? Wiederholung L1", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
      items: [
        { f: "___ Praktikum", o: ["das", "der", "die", "den"] },
        { f: "___ Führerschein", o: ["der", "die", "das", "dem"] },
        { f: "Wie heißen ___? (höflich)", o: ["Sie", "du", "dich", "dir"] },
        { f: "Sie ___ im Sommer geheiratet.", o: ["hat", "ist", "haben", "sind"] },
        { f: "Er ___ um 6 Uhr aufgestanden.", o: ["ist", "hat", "sind", "haben"] },
        { f: "Ich helfe ___ Frau.", o: ["der", "die", "dem", "den"] },
        { f: "Wie gefällt ___ das Büro? (du)", o: ["dir", "dich", "du", "dein"] },
        { f: "Ich zeige ___ die Kantine. (Sie)", o: ["Ihnen", "Sie", "Ihr", "Ihre"] },
        { f: "Ich ___ gern einen Termin. (höflich)", o: ["hätte", "habe", "hatte", "haben"] },
        { f: "…, weil die Arbeit um 8 Uhr ___.", o: ["anfängt", "fängt an", "anfangen", "angefangen"] },
        { f: "Gegenteil von „früh“:", o: ["spät", "müde", "neu", "frei"] },
        { f: "Ein Papier zum Ausfüllen ist ein …", o: ["Formular", "Konto", "Termin", "Einstand"] }
      ] }] },
  { id: "jeo", icon: "🏆", titel: "Grammatik-Jeopardy: Lektion 1", minuten: 30,
    tafel: [{ titel: "🏆 Grammatik-Jeopardy", html: `<p>Die große Show: Sätze bauen, Wörter bauen, zuordnen, ordnen. <b>Alle antworten mit</b> – wer richtig liegt, kann Punkte klauen!</p>
      <p><a class="btn acc" href="grammatik-jeopardy.html?show=1&neu=1&lek=l1" target="_blank">▶ Jeopardy-Show öffnen</a></p><p class="klein">Die Kategorien zu Lektion 1 sind schon gewählt.</p>` }], aufgaben: [] },
  { id: "duell", icon: "⚔️", titel: "Duell 1 gegen 1 (am Platz)", minuten: 10, tafel: [], aufgaben: [] }
]);
R1.fertig();

/* =====================================================================
   WIEDERHOLUNG LEKTION 2 „Zusammen wohnen“
   ===================================================================== */
const R2 = plan("a2l2w", "a2l2", 2, "W2", "Zusammen wohnen", "Wortschatz-Mix, weil + Perfekt/Modalverb, Wo? + Dativ, Wohin? + Akkusativ, stehen ↔ stellen · neuer Text · Millionär, Leben, Duell, Jeopardy");

R2.teil("A", "Wortschatz", [
  { id: "mix", icon: "🔤", titel: "Wörter-Mix: Wohnen", minuten: 12,
    tafel: [{ titel: "🔤 Wiederholung: Wortschatz Lektion 2", html: `<p>Erinnerst du dich? Diese Wörter kennst du aus Lektion 2.</p><div class="chips"><span>die Couch</span><span>der Vorhang</span><span>der Teppich</span><span>der Umzug</span><span>die WG</span><span>die Miete</span><span>der Vermieter</span><span>der Mitbewohner</span><span>das Schnäppchen</span><span>gebraucht</span><span>gießen</span><span>staubsaugen</span></div><p class="hinweis">Sag zu jedem Wort einen Satz!</p>` }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1 · Möbel", p: [["die Stehlampe", "💡 eine hohe Lampe"], ["der Schreibtisch", "🖥️ Hier lernt man."], ["das Kissen", "☁️ Darauf liegt der Kopf."], ["das Geschirr", "🍽️ Teller und Tassen"], ["der Staubsauger", "🧹 Damit macht man den Boden sauber."]] },
          { t: "Runde 2 · Wohnen", p: [["die Miete", "💶 Geld für die Wohnung – jeden Monat"], ["der Vermieter", "🔑 Ihm gehört die Wohnung."], ["die WG", "🏠 Junge Leute wohnen zusammen."], ["das Haustier", "🐱 Katze oder Hund zu Hause"], ["die Nähe", "📍 nicht weit weg"]] },
          { t: "Runde 3 · Kaufen & Haushalt", p: [["das Schnäppchen", "🤑 sehr billig"], ["verhandeln", "💬 über den Preis sprechen"], ["abholen", "🚗 Ich hole es selbst."], ["gießen", "🪴 Wasser für Pflanzen"], ["dran sein", "👉 Jetzt bist du an der Reihe."]] }] },
      { id: "w2", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: der, die oder das?", hilfe: "artikel", hinweis: "Lerne jedes Nomen mit Artikel!", anleitung: "Wettlauf! Tippe den richtigen Artikel.",
        koerbe: DDD, items: [S_("Couch", "die"), S_("Vorhang", "der"), S_("Teppich", "der"), S_("Kissen", "das"), S_("Umzug", "der"), S_("Miete", "die"), S_("Haustier", "das"), S_("Badewanne", "die"), S_("Schnäppchen", "das"), S_("Kühlschrank", "der"), S_("Haushalt", "der"), S_("Müll", "der")] },
      { id: "w3", typ: "paare", titel: "Was macht man damit?", anleitung: "Tippe links das Nomen. Tippe dann rechts das passende Verb.",
        items: [{ t: "Runde 1", p: [["den Müll", "wegbringen"], ["die Pflanzen", "gießen"], ["die Miete", "bezahlen"], ["die Kartons", "packen"], ["den Preis", "verhandeln"]] },
          { t: "Runde 2", p: [["das Geschirr", "spülen"], ["die Spülmaschine", "ausräumen"], ["das Zimmer", "einrichten"], ["den Schlüssel", "abgeben"], ["das Bild", "an die Wand hängen"]] }] },
      mutterMix("a2l2", "Wiederholung Lektion 2")
    ] },
  { id: "zimmer", icon: "🏠", titel: "In welchem Zimmer?", minuten: 7,
    tafel: [{ titel: "🏠 Küche, Bad, Wohnzimmer, Schlafzimmer", html: `<div class="chips"><span>🍳 die Küche</span><span>🛁 das Bad</span><span>🛋️ das Wohnzimmer</span><span>🛏️ das Schlafzimmer</span></div>` }],
    aufgaben: [
      { id: "z1", typ: "sortieren", titel: "Wo steht das meistens?", anleitung: "In welchem Zimmer ist das meistens? Tippe das Zimmer.",
        koerbe: [{ k: "k", t: "🍳 Küche" }, { k: "b", t: "🛁 Bad" }, { k: "w", t: "🛋️ Wohnzimmer" }, { k: "s", t: "🛏️ Schlafzimmer" }],
        items: [S_("der Kühlschrank", "k"), S_("die Badewanne", "b"), S_("die Couch", "w"), S_("die Matratze", "s"), S_("die Spülmaschine", "k"), S_("das Waschbecken", "b"), S_("der Fernseher", "w"), S_("der Kleiderschrank", "s")] }
    ] }
]);

R2.teil("B", "Grammatik", [
  { id: "weil", icon: "❓", titel: "weil + Perfekt / Modalverb", minuten: 10,
    tafel: [{ titel: "❓ weil … ganz am Ende: ist/hat · muss/will/darf", mutter: "weil2", html: `<div class="bsp">…, weil Karim nach Hamburg <b>gezogen ist</b>.<br>…, weil ich nicht allein <b>wohnen will</b>.</div><p class="hinweis">Partizip / Infinitiv zuerst – dann das konjugierte Verb ganz am Ende.</p>` }],
    aufgaben: [
      { id: "x1", typ: "bauen", titel: "Baue den weil-Satz", hilfe: "weil2", anleitung: "Der Anfang steht schon da. Baue den Teil mit weil.",
        items: [B_(["weil", "der", "Vermieter", "die", "Miete", "erhöht", "hat"], null, ".", "Wir ziehen aus, …"), B_(["weil", "ich", "eine", "Katze", "haben", "will"], null, ".", "Ich suche eine neue Wohnung, …"),
          B_(["weil", "wir", "den", "ganzen", "Tag", "Kartons", "getragen", "haben"], null, ".", "Wir sind müde, …"), B_(["weil", "sie", "den", "Schlüssel", "abgeben", "muss"], null, ".", "Laura geht zum Vermieter, …"), B_(["weil", "Jonas", "ausgezogen", "ist"], null, ".", "Das Zimmer ist frei, …")] },
      { id: "x2", typ: "sortieren", titel: "Steht das Verb richtig?", hilfe: "weil2", anleitung: "Richtig oder falsch?", koerbe: RF, hinweis: "Das konjugierte Verb steht ganz am Ende!",
        items: [S_("…, weil ich keinen Balkon habe.", "r"), S_("…, weil ich habe keinen Balkon.", "f"), S_("…, weil alle geholfen haben.", "r"), S_("…, weil alle haben geholfen.", "f"), S_("…, weil wir nicht rauchen dürfen.", "r"), S_("…, weil wir dürfen nicht rauchen.", "f")] }
    ] },
  { id: "wo", icon: "📍", titel: "Wo? + Dativ · Wohin? + Akkusativ", minuten: 14,
    tafel: [{ titel: "📍 Wo? oder ➡️ Wohin?", mutter: "wechselpraep", html: `<table><tr><th>📍 Wo? → Dativ</th><th>➡️ Wohin? → Akkusativ</th></tr>
      <tr><td>auf <b>dem</b> Tisch · in <b>der</b> Küche · <b>im</b> Regal · <b>am</b> Fenster</td><td>auf <b>den</b> Tisch · in <b>die</b> Küche · <b>ins</b> Regal · <b>ans</b> Fenster</td></tr></table>` },
      { titel: "📦 stehen ↔ stellen · liegen ↔ legen …", mutter: "positionsverben", html: `<table><tr><th>📍 Wo?</th><th>➡️ Wohin?</th></tr><tr><td>stehen · liegen · hängen · sitzen</td><td>stellen · legen · hängen · setzen</td></tr></table><div class="bsp">Ich <b>lege</b> das Handy auf <b>den</b> Tisch. → Jetzt <b>liegt</b> es auf <b>dem</b> Tisch.</div>` }],
    aufgaben: [
      { id: "w1", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: Wo? oder Wohin?", hilfe: "wechselpraep", anleitung: "Wettlauf! Ist das Wo? (Dativ) oder Wohin? (Akkusativ)?", hinweis: "Bewegung → Wohin? + Akkusativ",
        koerbe: [{ k: "wo", t: "📍 Wo?" }, { k: "wohin", t: "➡️ Wohin?" }],
        items: [S_("Die Vase steht auf dem Regal.", "wo"), S_("Ich stelle die Vase aufs Regal.", "wohin"), S_("Er legt die Jacke auf das Bett.", "wohin"), S_("Die Jacke liegt auf dem Bett.", "wo"), S_("Das Poster hängt über der Couch.", "wo"),
          S_("Wir hängen das Poster über die Couch.", "wohin"), S_("Sie setzt das Kind auf den Stuhl.", "wohin"), S_("Das Kind sitzt auf dem Stuhl.", "wo")] },
      { id: "w2", typ: "wahl", titel: "Welcher Artikel?", hilfe: "wechselpraep", anleitung: "Tippe den richtigen Artikel.",
        items: [W("Das Handy liegt unter ___ Kissen. (das)", ["dem", "das", "den"]), W("Ich lege das Handy unter ___ Kissen. (das)", ["das", "dem", "den"]),
          W("Die Schuhe stehen vor ___ Tür. (die)", ["der", "die", "den"]), W("Stell die Schuhe vor ___ Tür! (die)", ["die", "der", "dem"]),
          W("Der Teppich liegt in ___ Flur. (der)", ["dem", "den", "der"]), W("Wir legen den Teppich in ___ Flur. (der)", ["den", "dem", "der"])] },
      { id: "w3", typ: "sortieren", titel: "Welches Verb passt?", hilfe: "positionsverben", anleitung: "Was passt in die Lücke?",
        koerbe: [{ k: "st", t: "steht" }, { k: "stl", t: "stellt" }, { k: "li", t: "liegt" }, { k: "le", t: "legt" }],
        items: [S_("Der Schrank … an der Wand.", "st"), S_("Er … den Schrank an die Wand.", "stl"), S_("Das Buch … auf dem Tisch.", "li"), S_("Sie … das Buch auf den Tisch.", "le"), S_("Die Flasche … im Kühlschrank.", "st"), S_("Er … die Flasche in den Kühlschrank.", "stl")] },
      { id: "w4", typ: "bauen", titel: "Erst Wohin? – dann Wo?", hilfe: "positionsverben", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["Ich", "hänge", "die", "Jacke", "an", "die", "Tür"]), B_(["Jetzt", "hängt", "die", "Jacke", "an", "der", "Tür"], ["jetzt hängt die jacke an der tür", "die jacke hängt jetzt an der tür"]),
          B_(["Wir", "stellen", "die", "Couch", "neben", "das", "Fenster"]), B_(["Die", "Katze", "sitzt", "zwischen", "den", "Kissen"])] }
    ] }
]);

const CHAOS = `<p><b>Neue WG – neues Chaos! 😅</b></p>
  <p>Vor zwei Wochen ist Nora in eine WG in Kiel gezogen, weil sie dort eine Ausbildung angefangen hat. Ihre Mitbewohner heißen Tarek und Julia. Die Wohnung ist schön und liegt in der Nähe vom Hafen, aber leider ist sie ein bisschen dunkel.</p>
  <p>Am ersten Tag war alles voll mit Kartons. Nora hat ihr Bett unter das Fenster gestellt und einen alten Teppich vor den Schrank gelegt. Den Teppich hat sie auf dem Flohmarkt gekauft – für nur 5 Euro, ein Schnäppchen!</p>
  <p>Ein Problem gibt es aber: Tarek räumt nie die Küche auf. Das Geschirr steht oft tagelang in der Spüle. Deshalb haben die drei jetzt einen Putzplan gemacht. Diese Woche ist Tarek mit Spülen dran – und Nora muss den Müll wegbringen.</p>`;
R2.teil("C", "Lesen", [
  { id: "chaos", icon: "📖", titel: "Neuer Text: Neue WG – neues Chaos", minuten: 12,
    tafel: [{ titel: "📖 Neue WG – neues Chaos!", html: `<p>Ein neuer Text mit vielen Wörtern aus Lektion 2. Lies ihn am Handy.</p><p class="hinweis">Achte auf Wo? und Wohin?</p>` }],
    aufgaben: [
      { id: "c1", typ: "wahl", titel: "Fragen zum Text", anleitung: "Lies den Text. Tippe die richtige Antwort.", textTitel: "Text: Neue WG – neues Chaos", text: CHAOS,
        items: [W("Warum ist Nora nach Kiel gezogen?", ["Sie hat dort eine Ausbildung angefangen.", "Ihre Wohnung war zu teuer.", "Sie wollte ans Meer."]), W("Was ist nicht so gut an der Wohnung?", ["Sie ist ein bisschen dunkel.", "Sie ist sehr laut.", "Sie ist weit weg vom Hafen."]),
          W("Wohin hat Nora ihr Bett gestellt?", ["unter das Fenster", "neben die Tür", "vor den Schrank"]), W("Wie viel hat der Teppich gekostet?", ["5 Euro", "15 Euro", "50 Euro"]),
          W("Wer ist diese Woche mit Spülen dran?", ["Tarek", "Nora", "Julia"])] },
      { id: "c2", typ: "sortieren", titel: "Wo? oder Wohin? im Text", anleitung: "Suche die Sätze im Text. Ist das Wo? oder Wohin?", textTitel: "Text: Neue WG – neues Chaos", text: CHAOS,
        koerbe: [{ k: "wo", t: "📍 Wo?" }, { k: "wohin", t: "➡️ Wohin?" }],
        items: [S_("Sie hat ihr Bett unter das Fenster gestellt.", "wohin"), S_("Die Wohnung liegt in der Nähe vom Hafen.", "wo"), S_("Sie hat einen Teppich vor den Schrank gelegt.", "wohin"), S_("Das Geschirr steht in der Spüle.", "wo")] },
      { id: "c3", typ: "bauen", titel: "Antworte mit weil", hilfe: "weil2", anleitung: "Warum? Baue die Antwort mit weil.", textTitel: "Text: Neue WG – neues Chaos", text: CHAOS,
        items: [B_(["Weil", "Tarek", "nie", "die", "Küche", "aufräumt"], null, ".", "Warum haben sie einen Putzplan gemacht?"), B_(["Weil", "er", "nur", "5", "Euro", "gekostet", "hat"], null, ".", "Warum war der Teppich ein Schnäppchen?")] }
    ] },
  { id: "sprechen", icon: "🗣️", titel: "Sprechen zu zweit: Unsere WG", minuten: 8,
    tafel: [{ titel: "🗣️ Unsere WG", html: `<p>Ihr zieht zusammen in eine WG. Plant zusammen – A fragt, B antwortet. Dann tauschen.</p><div class="bsp">Wohin stellen wir die Couch? – Ans Fenster, weil es dort hell ist.</div>` }],
    aufgaben: [{ id: "i", typ: "partner", minuten: 7, titel: "Unsere WG", hilfe: "positionsverben", anleitung: "A fragt. B antwortet mit einem ganzen Satz. Dann tauschen.",
      karten: [
        KX("Die Couch 🛋️", "Frag: Wohin stellen wir die Couch?", ["Wohin stellen wir die Couch?"], "Antworte mit Wohin? + weil.", ["Ans Fenster, weil es dort hell ist."]),
        KX("Der Putzplan 🧹", "Frag: Wer ist diese Woche mit Spülen dran?", ["Wer ist diese Woche mit Spülen dran?"], "Antworte und mach einen Vorschlag.", ["Du bist dran. Ich bringe den Müll weg."]),
        KX("Flohmarkt 💶", "Du willst einen Tisch für 30 € verkaufen.", ["Der Tisch kostet 30 Euro. Er ist fast neu!"], "Verhandle: Biete 20 €.", ["Das ist zu teuer. Ich gebe dir 20 Euro."]),
        KX("Wo ist …? 🔑", "Frag: Wo ist mein Schlüssel?", ["Wo ist mein Schlüssel?"], "Antworte mit Wo? + Dativ.", ["Er liegt auf dem Tisch neben der Tür."])] }] }
]);

R2.teil("✓", "Challenges", [
  { id: "mio", icon: "💰", titel: "Wer wird Millionär? Wiederholung L2", minuten: 10,
    tafel: [{ titel: "💰 Wer wird Millionär?", html: `<p>10 Fragen aus Lektion 2. Ein Fehler – raus (du rätst weiter mit). Jede Person hat <b>einen 50:50-Joker</b>.</p>` }],
    aufgaben: [{ id: "m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Millionär? Wiederholung L2", anleitung: "Lies die Frage und tippe. Ein Fehler – raus! Du hast einen 50:50-Joker.",
      items: [
        { f: "Teller und Tassen – das ist das …", o: ["Geschirr", "Besteck", "Kissen", "Werkzeug"] },
        { f: "Ihm gehört die Wohnung. Er ist der …", o: ["Vermieter", "Mitbewohner", "Käufer", "Hausmeister"] },
        { f: "Wir ziehen aus, weil die Wohnung zu klein ___.", o: ["ist", "hat", "sind", "war"] },
        { f: "Die Katze schläft unter ___ Bett.", o: ["dem", "das", "den", "der"] },
        { f: "Ich lege das Kissen ___ Bett.", o: ["aufs", "auf dem", "am", "im"] },
        { f: "Das Bild ___ an der Wand.", o: ["hängt", "liegt", "stellt", "legt"] },
        { f: "„Ich gebe dir 20 Euro.“ – Das ist ein …", o: ["Gebot", "Versand", "Material", "Umzug"] },
        { f: "Was macht man mit dem Müll?", o: ["wegbringen", "gießen", "staubsaugen", "einrichten"] },
        { f: "Welcher weil-Satz ist richtig?", o: ["…, weil Jonas nach Hamburg gezogen ist.", "…, weil Jonas ist nach Hamburg gezogen.", "…, weil Jonas nach Hamburg ist gezogen.", "…, weil ist Jonas nach Hamburg gezogen."] },
        { f: "Wohin? – Welcher Satz ist richtig?", o: ["Sie stellt die Bücher ins Regal.", "Sie stellt die Bücher im Regal.", "Sie steht die Bücher ins Regal.", "Sie legt die Bücher im Regal."] }
      ] }] },
  { id: "leben", icon: "❤️", titel: "Wer überlebt? Wiederholung L2", minuten: 8,
    tafel: [{ titel: "❤️ Wer überlebt?", html: `<p>12 Fragen. 3 Leben – wer überlebt?</p>` }],
    aufgaben: [{ id: "q", typ: "quiz", leben: 3, titel: "❤️ Wer überlebt? Wiederholung L2", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
      items: [
        { f: "___ Vorhang", o: ["der", "die", "das", "den"] },
        { f: "___ Kissen", o: ["das", "der", "die", "dem"] },
        { f: "Ich bin müde, weil ich viel gearbeitet ___.", o: ["habe", "bin", "hat", "ist"] },
        { f: "…, weil ich kein Haustier haben ___.", o: ["darf", "dürfen", "darfst", "gedurft"] },
        { f: "Wo ist die Tasche? – Neben ___ Stuhl.", o: ["dem", "den", "der", "das"] },
        { f: "Wohin stellst du die Pflanze? – Auf ___ Balkon.", o: ["den", "dem", "der", "das"] },
        { f: "Er ___ den Hund aufs Sofa.", o: ["setzt", "sitzt", "liegt", "steht"] },
        { f: "Der Hund ___ jetzt auf dem Sofa.", o: ["sitzt", "setzt", "legt", "stellt"] },
        { f: "Die Lampe hängt ___ der Decke.", o: ["an", "auf", "in", "zu"] },
        { f: "Nicht neu, schon benutzt:", o: ["gebraucht", "geschenkt", "gekauft", "geputzt"] },
        { f: "Wasser für die Pflanzen: die Pflanzen …", o: ["gießen", "spülen", "putzen", "packen"] },
        { f: "Wer ist heute mit Kochen ___?", o: ["dran", "drin", "dabei", "darauf"] }
      ] }] },
  { id: "jeo", icon: "🏆", titel: "Grammatik-Jeopardy: Lektion 2", minuten: 30,
    tafel: [{ titel: "🏆 Grammatik-Jeopardy", html: `<p>Die große Show: Sätze bauen, Wörter bauen, zuordnen, ordnen. <b>Alle antworten mit</b> – wer richtig liegt, kann Punkte klauen!</p>
      <p><a class="btn acc" href="grammatik-jeopardy.html?show=1&neu=1&lek=l2" target="_blank">▶ Jeopardy-Show öffnen</a></p><p class="klein">Die Kategorien zu Lektion 2 sind schon gewählt.</p>` }], aufgaben: [] },
  { id: "duell", icon: "⚔️", titel: "Duell 1 gegen 1 (am Platz)", minuten: 10, tafel: [], aufgaben: [] }
]);
R2.fertig();
})();
