/* =========================================================
   BEGLEITLEKTION · Buch A2.1 · Lektion 2 „Zusammen wohnen“
   EIN Plan („a2l2“), gegliedert nach den Punkten 1–7 im Buch + Abschluss.
   Pro Punkt: Lernwortschatz (mit 🌍 Muttersprache zum Freischalten), Grammatik-Folien
   mit Erklärung in 6 Sprachen (F.mutter), Zusatzaufgaben zu den Buchtexten,
   eigene Zusatztexte und Live-Challenges (Wettlauf, Leben, Millionär, Jeopardy, Duell).
   Audio-Aufgaben aus dem Buch sind bewusst nicht dabei.
   ========================================================= */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
window.BEGLEIT = window.BEGLEIT || [];

const W = (f, o, tipp) => ({ f, o, tipp });
const S_ = (t, k, tipp) => ({ t, k, tipp });
const B_ = (w, a, p, t) => ({ w, a: a || [w.join(" ").toLowerCase()], p: p === undefined || p === null ? "." : p, t });
const KX = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
const MW = (de, e, x, fa, ar, kmr, ckb, uk, ru) => ({ de, e, x, fa, ar, kmr, ckb, uk, ru });
const wl = zeilen => `<table class="wortliste">${zeilen.map(([w, b]) => `<tr><td>${w}</td><td><i>${b}</i></td></tr>`).join("")}</table>`;
const chat = (namen, zeilen) => `<div class="chatbl">${zeilen.map(([r, t]) => `<div class="${r ? "r" : ""}"><b>${namen[r]}:</b> ${t}</div>`).join("")}</div>`;
const DDD = [{ k: "der", t: "der" }, { k: "die", t: "die" }, { k: "das", t: "das" }];
const THEATER_TAFEL = chips => ({ titel: "🎭 Theater zu dritt: So geht es", html: `<p>Ihr arbeitet in Gruppen zu dritt – <b>am Platz</b>. Jede Gruppe hat eine Szene. Am Handy seht ihr eure Rolle.</p>
  <ol class="schritte"><li><b>Schritt 1 · Lücken (4 Min.):</b> Lies deine Sätze. Wähle die richtigen Wörter.</li><li><b>Schritt 2 · Üben (6 Min.):</b> Lest den Dialog zusammen – <b>zweimal</b>.</li><li><b>Schritt 3 · Vorspielen:</b> Wer möchte, spielt vor der Klasse.</li></ol>
  <div class="chips">${chips.map(c => `<span>${c}</span>`).join("")}</div>` });
const RENNEN_TAFEL = (was) => ({ titel: "🏁 Wettlauf!", html: `<p class="gross">Wer ist zuerst fertig – und hat <b>alles richtig</b>?</p><ol class="schritte"><li>${was}</li><li>Falsch? Die Aufgabe kommt noch einmal. Erst wenn alles richtig ist, bist du im Ziel.</li><li>Die Rangliste siehst du live an der Tafel.</li></ol>` });
const mutter = (id, titel, woerter) => ({ id, typ: "paare", frei: true, titel: "🌍 Wörter in deiner Sprache: " + titel, proRunde: 4,
  anleitung: "Tippe links das deutsche Wort. Tippe dann rechts das Wort in deiner Sprache.", woerter });

const L2 = { id: "a2l2", titel: "Lektion 2: Zusammen wohnen", kurz: "L2", untertitel: "Buch A2.1 · Lektion 2 „Zusammen wohnen“ · Punkte 1–7",
  buch: "A2.1", lektion: 2, lektionTitel: "Zusammen wohnen", seiten: "S. 30–37", nurLive: "Theater, Blitzrunden, Sprechen zu zweit und Duell machen wir zusammen im Kurs.",
  text: "7 Punkte wie im Buch · Möbel, Umzug, Wo? und Wohin?, stellen/legen/hängen, kaufen & verkaufen, Haushalt · Wettlauf, Leben, Millionär, Jeopardy",
  bloecke: [], abschnitte: [] };
window.UNTERRICHT_PLAENE[L2.id] = L2; window.BEGLEIT.push(L2);
const punkt = (nr, titel, bloecke) => { bloecke.forEach(B => { B.id = `p${nr === "✓" ? "x" : nr}-${B.id}`; B.titel = `${nr} · ${B.titel}`; B.aufgaben.forEach(A => { A.id = `${B.id}-${A.id}`; }); });
  L2.bloecke.push(...bloecke); L2.abschnitte.push({ nr, titel: nr === "✓" ? titel : `${nr} ${titel}`, text: "", bloecke: bloecke.map(B => B.id) }); };

/* =====================================================================
   1 · Umzug! (Möbel und Dinge)
   ===================================================================== */
const OMID = `<p><b>Omid zieht um!</b></p><p>Am Samstag zieht Omid in seine erste eigene Wohnung. Sie ist klein, aber hell. Seine Freunde Ali und Sara helfen ihm. Um 9 Uhr kommt der Transporter.</p>
  <p>Zuerst tragen sie die Kartons nach unten. Dann kommen die großen Möbel: der Schreibtisch, das Bett und die Couch. Die Couch ist sehr schwer! Die Matratze und die Kissen nimmt Sara.</p>
  <p>Den alten Teppich nimmt Omid nicht mit – er ist kaputt. Einen Staubsauger hat er noch nicht. „Den kaufe ich nächste Woche“, sagt er.</p>
  <p>Am Abend ist alles in der neuen Wohnung. Alle sind müde, aber glücklich. Omid bestellt Pizza für alle.</p>`;
punkt(1, "Umzug!", [
  { id: "start", icon: "🚚", titel: "Start: Zusammen wohnen", minuten: 4,
    tafel: [
      { titel: "Lektion 2: Zusammen wohnen", html: `<p>In dieser Lektion lernen wir:</p><div class="chips"><span>🛋️ Möbel und Dinge</span><span>🚚 über Umzüge sprechen</span><span>❓ weil + Perfekt / Modalverb</span><span>📍 Wo? → Dativ</span><span>➡️ Wohin? → Akkusativ</span><span>📦 stellen, legen, hängen</span><span>💶 kaufen, verkaufen, verhandeln</span><span>🧹 Aufgaben im Haushalt</span></div>` },
      { titel: "🎤 Blitzrunde: Wie wohnst du?", html: `<p>Ich ziehe eine Person. Sie antwortet mit einem ganzen Satz.</p><div class="bsp">Wir sind schon dreimal umgezogen. · In meinem Zimmer gibt es ein Bett und einen Schrank.</div>` }],
    aufgaben: [{ id: "s1", typ: "sprechen", titel: "Blitzrunde: Wie wohnst du?", minuten: 3, anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
      saetze: ["Wie oft bist du schon umgezogen?", "Was hast du beim Umzug mitgenommen?", "Was gibt es in deinem Zimmer?", "Wohnst du allein oder mit anderen zusammen?", "Was ist dein Lieblingsmöbel?", "Was brauchst du in einer neuen Wohnung zuerst?"] }] },
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Möbel & Umzug", minuten: 14,
    tafel: [{ titel: "🔤 Wichtige Wörter (1)", html: wl([["die Möbel (Pl.)", "Ich habe nicht viele Möbel."], ["die Couch, -s", "Die Couch ist bequem."], ["die Matratze, -n · das Kissen, -", "eine neue Matratze, zwei Kissen"], ["der Schreibtisch, -e", "Am Schreibtisch mache ich Hausaufgaben."], ["die Stehlampe, -n · der Teppich, -e", "Neben der Couch steht eine Stehlampe."], ["der Vorhang, Vorhänge", "Die Vorhänge sind blau."], ["die Spülmaschine · das Geschirr · das Besteck", "Teller, Tassen, Messer, Gabeln …"], ["der Staubsauger, -", "Ich brauche einen Staubsauger."], ["der Umzug, Umzüge · der Karton, -s", "Beim Umzug packe ich Kartons."], ["ausziehen · mitnehmen", "Ich ziehe aus. Ich nehme alles mit."], ["Wie oft?", "Wie oft bist du schon umgezogen?"]]) + `<p class="hinweis">Nomen immer mit Artikel und Plural lernen!</p>` }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was ist das?", hilfe: "nomen", anleitung: "Tippe links ein Wort. Tippe dann rechts das passende Bild.",
        items: [
          { t: "Runde 1", p: [["die Couch", "🛋️ Hier sitzt man im Wohnzimmer."], ["die Matratze", "🛏️ Sie liegt im Bett."], ["das Kissen", "☁️ Darauf liegt der Kopf."], ["der Schreibtisch", "🖥️ Hier lernt und arbeitet man."], ["die Stehlampe", "💡 eine hohe Lampe"]] },
          { t: "Runde 2", p: [["der Teppich", "🟥 Er liegt auf dem Boden."], ["der Vorhang", "🪟 Er hängt am Fenster."], ["der Staubsauger", "🧹 Damit macht man den Boden sauber."], ["das Geschirr", "🍽️ Teller und Tassen"], ["das Besteck", "🍴 Messer, Gabel, Löffel"]] },
          { t: "Runde 3", p: [["der Umzug", "🚚 in eine neue Wohnung ziehen"], ["der Karton", "📦 Hier packt man Sachen ein."], ["ausziehen", "🚪 eine Wohnung verlassen"], ["mitnehmen", "🎒 Ich nehme es mit."], ["die Spülmaschine", "🫧 Sie wäscht das Geschirr."]] }] },
      { id: "w2", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: der, die oder das?", hilfe: "artikel", hinweis: "Lerne jedes Nomen mit Artikel!", anleitung: "Wettlauf! Tippe den richtigen Artikel – so schnell du kannst.",
        koerbe: DDD, items: [S_("Couch", "die"), S_("Matratze", "die"), S_("Kissen", "das"), S_("Schreibtisch", "der"), S_("Stehlampe", "die"), S_("Teppich", "der"), S_("Vorhang", "der"), S_("Geschirr", "das"), S_("Besteck", "das"), S_("Staubsauger", "der"), S_("Umzug", "der"), S_("Spülmaschine", "die")] },
      { id: "w3", typ: "wahl", titel: "Welches Wort passt?", anleitung: "Lies den Satz. Tippe das passende Wort.",
        items: [W("Ich schlafe auf einer neuen ___.", ["Matratze", "Couch", "Lampe"]), W("Am ___ mache ich meine Hausaufgaben.", ["Schreibtisch", "Teppich", "Vorhang"]),
          W("Beim Umzug packe ich alles in ___.", ["Kartons", "Kissen", "Besteck"]), W("Am Fenster hängt ein ___.", ["Vorhang", "Teppich", "Karton"]),
          W("Messer, Gabel und Löffel – das ist das ___.", ["Besteck", "Geschirr", "Kissen"]), W("Ich ziehe aus und ___ alle Möbel mit.", ["nehme", "gebe", "ziehe"]),
          W("___ bist du schon umgezogen? – Dreimal.", ["Wie oft", "Wie viel", "Wann"])] },
      mutter("mt", "Möbel & Umzug", [
        MW("die Möbel", "🪑", "Tisch, Stuhl, Bett …", "مبلمان", "الأثاث", "mobîlya", "کەلوپەلی ماڵ", "меблі", "мебель"),
        MW("die Couch", "🛋️", "Hier sitzt man.", "کاناپه", "الأريكة", "qenepe", "قەنەفە", "диван", "диван"),
        MW("die Matratze", "🛏️", "im Bett", "تشک", "المرتبة", "doşek", "دۆشەک", "матрац", "матрас"),
        MW("das Kissen", "☁️", "für den Kopf", "بالش", "الوسادة", "balîf", "سەرین", "подушка", "подушка"),
        MW("der Schreibtisch", "🖥️", "Hier lernt man.", "میز تحریر", "مكتب الكتابة", "maseya nivîsandinê", "مێزی نووسین", "письмовий стіл", "письменный стол"),
        MW("der Teppich", "🟥", "auf dem Boden", "فرش", "السجادة", "xalî", "فەرش", "килим", "ковёр"),
        MW("der Vorhang", "🪟", "am Fenster", "پرده", "الستارة", "perde", "پەردە", "штора", "штора"),
        MW("der Umzug", "🚚", "in eine neue Wohnung", "اسباب‌کشی", "الانتقال إلى سكن جديد", "barkirin", "گواستنەوەی ماڵ", "переїзд", "переезд"),
        MW("der Karton", "📦", "für Sachen", "کارتن", "الكرتونة", "karton", "کارتۆن", "коробка", "коробка"),
        MW("der Staubsauger", "🧹", "für den Boden", "جاروبرقی", "المكنسة الكهربائية", "gêzîka elektrîkê", "گسکی کارەبایی", "пилосос", "пылесос"),
        MW("die Spülmaschine", "🫧", "wäscht Geschirr", "ماشین ظرف‌شویی", "غسالة الصحون", "makîneya firaqan", "ئامێری قاپشۆر", "посудомийна машина", "посудомоечная машина"),
        MW("mitnehmen", "🎒", "Ich nehme es mit.", "با خود بردن", "يأخذ معه", "bi xwe re birin", "لەگەڵ خۆ بردن", "брати з собою", "брать с собой")])
    ] },
  { id: "lesen", icon: "📖", titel: "Lesen: Omid zieht um", minuten: 8,
    tafel: [{ titel: "📖 Omid zieht um", html: `<p>Lies den Text am Handy. Dann beantworte die Fragen.</p><p class="hinweis">Tipp: Erst die Frage lesen – dann im Text suchen.</p>` }],
    aufgaben: [
      { id: "l1", typ: "wahl", titel: "Omid zieht um", anleitung: "Lies den Text. Tippe die richtige Antwort.", textTitel: "Text: Omid zieht um", text: OMID,
        items: [W("Wann zieht Omid um?", ["am Samstag", "am Sonntag", "am Montag"]), W("Wie ist die neue Wohnung?", ["klein, aber hell", "groß und dunkel", "klein und dunkel"]),
          W("Was ist sehr schwer?", ["die Couch", "das Bett", "der Schreibtisch"]), W("Was trägt Sara?", ["die Matratze und die Kissen", "die Couch", "die Kartons"]),
          W("Warum nimmt Omid den Teppich nicht mit?", ["Er ist kaputt.", "Er ist zu groß.", "Er gefällt ihm nicht."]), W("Was kauft Omid nächste Woche?", ["einen Staubsauger", "einen Teppich", "eine Couch"])] },
      { id: "l2", typ: "sortieren", titel: "Richtig oder falsch?", anleitung: "Lies den Text noch einmal. Ist der Satz richtig oder falsch?", textTitel: "Text: Omid zieht um", text: OMID,
        hinweis: "Such die Stelle im Text!", koerbe: [{ k: "r", t: "✅ richtig" }, { k: "f", t: "❌ falsch" }],
        items: [S_("Omid zieht allein um.", "f", "Ali und Sara helfen."), S_("Der Transporter kommt um 9 Uhr.", "r"), S_("Zuerst tragen sie die Möbel.", "f", "Zuerst die Kartons."), S_("Omid hat noch keinen Staubsauger.", "r"), S_("Am Abend bestellt Omid Pizza.", "r"), S_("Alle sind am Abend fit und munter.", "f", "Sie sind müde.")] }
    ] }
]);

/* =====================================================================
   2 · Warum zieht Laura um? (weil + Perfekt / Modalverb)
   ===================================================================== */
const ANZEIGE = `<p><b>🏠 WG-Zimmer frei in Plön!</b></p><p>Wir sind Mina (19) und Jonas (21) und suchen einen neuen Mitbewohner oder eine neue Mitbewohnerin. Unser Mitbewohner Karim ist nach Hamburg gezogen, weil er dort eine Ausbildung angefangen hat.</p>
  <p>Das Zimmer ist 14 m² groß und hat einen Balkon. Die Miete ist 320 € – warm. Die WG liegt in der Nähe vom Bahnhof. Wir haben eine große Küche, aber leider keine Badewanne, nur eine Dusche.</p>
  <p>Haustiere sind okay – wir haben schon eine Katze 🐱. Rauchen darf man nur auf dem Balkon. Schreib uns!</p>`;
punkt(2, "Warum zieht Laura um?", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Gründe", minuten: 10,
    tafel: [{ titel: "🔤 Wichtige Wörter (2)", html: wl([["die WG (= Wohngemeinschaft)", "Ich ziehe in eine WG."], ["die Miete · der Vermieter", "Der Vermieter hat die Miete erhöht."], ["das Haustier, -e · das Tier, -e", "Ich darf kein Haustier haben."], ["die Badewanne, -n", "Wir brauchen keine Badewanne."], ["allein", "Ich will nicht mehr allein wohnen."], ["glücklich", "Laura ist glücklich."], ["abgeben", "Sie muss den Schlüssel abgeben."], ["zurückgehen", "Lilly ist nach Boston zurückgegangen."], ["außerdem · nämlich", "Außerdem ist die Wohnung laut."]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["die WG", "🏠 Mehrere junge Leute wohnen zusammen."], ["die Miete", "💶 Geld für die Wohnung – jeden Monat"], ["der Vermieter", "🔑 Ihm gehört die Wohnung."], ["das Haustier", "🐱 Katze oder Hund zu Hause"], ["allein", "🧍 ohne andere Menschen"]] },
          { t: "Runde 2", p: [["die Badewanne", "🛁 Hier badet man."], ["glücklich", "😊 sehr froh"], ["abgeben", "🔑 Der Vermieter bekommt den Schlüssel."], ["zurückgehen", "↩️ wieder nach Hause gehen"], ["außerdem", "➕ und noch etwas"]] }] },
      mutter("mt", "Wohnen & Gründe", [
        MW("die WG", "🏠", "zusammen wohnen", "خانهٔ اشتراکی", "سكن مشترك", "mala hevpar", "ماڵی هاوبەش", "спільна квартира", "общая квартира"),
        MW("die Miete", "💶", "Geld für die Wohnung", "اجاره", "الإيجار", "kirê", "کرێ", "орендна плата", "квартплата"),
        MW("der Vermieter", "🔑", "Ihm gehört die Wohnung.", "صاحبخانه", "المؤجِّر", "xwediyê xanî", "خاوەن ماڵ", "орендодавець", "арендодатель"),
        MW("das Haustier", "🐱", "Katze, Hund …", "حیوان خانگی", "حيوان أليف", "heywanê malê", "ئاژەڵی ماڵی", "домашня тварина", "домашнее животное"),
        MW("die Badewanne", "🛁", "Hier badet man.", "وان حمام", "حوض الاستحمام", "banyo", "بانیۆ", "ванна", "ванна"),
        MW("allein", "🧍", "ohne andere", "تنها", "وحيداً", "bi tenê", "بە تەنها", "сам", "один"),
        MW("glücklich", "😊", "sehr froh", "خوشحال", "سعيد", "dilxweş", "بەختەوەر", "щасливий", "счастливый"),
        MW("abgeben", "🔑", "zurückgeben", "تحویل دادن", "يُسلِّم", "radest kirin", "ڕادەستکردن", "здавати", "сдавать")])
    ] },
  { id: "buch", icon: "📖", titel: "Lauras Nachricht im Buch", minuten: 8,
    tafel: [{ titel: "📖 Buch, Punkt 2a: Lauras Nachricht", html: `<ol class="schritte"><li>Lies im Buch die Nachricht von Laura (Punkt 2a).</li><li>Beantworte die Fragen am Handy.</li></ol>` }],
    aufgaben: [
      { id: "b1", typ: "wahl", titel: "Fragen zu Lauras Nachricht", anleitung: "Lies die Nachricht im Buch (Punkt 2a). Tippe die richtige Antwort.",
        items: [W("Wohin zieht Laura?", ["in die WG von Selina und Davi", "zu ihren Eltern", "nach Boston"]), W("Warum ist in der WG ein Zimmer frei?", ["Lilly ist nach Boston zurückgegangen.", "Davi ist ausgezogen.", "Selina hat ein neues Zimmer."]),
          W("Warum ist Lauras Wohnung zu teuer?", ["Der Vermieter hat die Miete erhöht.", "Sie hat ein großes Auto.", "Sie hat eine Badewanne."]), W("Warum ist die Wohnung laut?", ["Sie liegt über einer Kneipe.", "Die Nachbarn haben Kinder.", "Sie liegt an einer Autobahn."]),
          W("Warum hatte Laura Probleme?", ["Sie darf kein Haustier haben.", "Sie hat keine Arbeit.", "Sie hat zu viele Möbel."]), W("Warum möchte Laura in eine WG ziehen?", ["Sie will nicht mehr allein wohnen.", "Sie will viel Geld sparen.", "Sie mag Boston."])] },
      { id: "b2", typ: "sortieren", titel: "Richtig oder falsch?", anleitung: "Lies die Nachricht im Buch noch einmal.", hinweis: "Such die Stelle in Lauras Nachricht!", koerbe: [{ k: "r", t: "✅ richtig" }, { k: "f", t: "❌ falsch" }],
        items: [S_("Lauras Wohnung ist in der Altstadt.", "r"), S_("Selina und Davi mögen keine Tiere.", "f"), S_("Die Wohnung liegt über einer Kneipe.", "r"), S_("Laura will allein wohnen.", "f"), S_("Lilly ist jetzt in Boston.", "r")] }
    ] },
  { id: "weil", icon: "❓", titel: "weil + Perfekt / Modalverb", minuten: 14,
    tafel: [
      { titel: "❓ weil … Verb am Ende – auch im Perfekt!", mutter: "weil2", html: `<table><tr><th>Hauptsatz</th><th></th><th></th><th>Verb · Ende</th></tr>
        <tr><td>Da ist ein Zimmer frei,</td><td class="rot"><b>weil</b></td><td>Lilly nach Boston zurück</td><td>gegangen <b>ist</b>.</td></tr>
        <tr><td>Die Wohnung ist zu teuer,</td><td class="rot"><b>weil</b></td><td>der Vermieter die Miete</td><td>erhöht <b>hat</b>.</td></tr>
        <tr><td>Ich hatte Probleme,</td><td class="rot"><b>weil</b></td><td>ich kein Haustier</td><td>haben <b>darf</b>.</td></tr>
        <tr><td>Ich ziehe in eine WG,</td><td class="rot"><b>weil</b></td><td>ich nicht allein</td><td>wohnen <b>will</b>.</td></tr></table>
        <p class="hinweis">✏️ Perfekt: Partizip + <b>ist/hat</b> ganz am Ende. Modalverb: Infinitiv + <b>darf/muss/will</b> ganz am Ende.</p>` }],
    aufgaben: [
      { id: "x1", typ: "wahl", titel: "Was steht ganz am Ende?", hilfe: "weil2", anleitung: "Tippe das Wort für das Ende.",
        items: [W("Laura ist zufrieden, weil der Umzug nicht lange gedauert ___.", ["hat", "ist", "haben"]), W("Der Umzug war schnell, weil alle geholfen ___.", ["haben", "sind", "hat"]),
          W("Laura geht in die Altstadt, weil sie die Wohnung noch putzen ___.", ["muss", "müssen", "musst"]), W("Laura ist glücklich, weil sie in der WG ein Haustier haben ___.", ["darf", "dürfen", "darfst"]),
          W("Lilly ist weg, weil sie nach Boston zurückgegangen ___.", ["ist", "hat", "war"]), W("Ich bin müde, weil ich viele Kartons getragen ___.", ["habe", "bin", "hat"])] },
      { id: "x2", typ: "bauen", titel: "Baue den weil-Satz", hilfe: "weil2", anleitung: "Der erste Teil steht schon da. Baue den Teil mit weil. Das konjugierte Verb kommt ganz ans Ende!",
        items: [B_(["weil", "der", "Umzug", "nicht", "lange", "gedauert", "hat"], null, ".", "Laura ist zufrieden, …"), B_(["weil", "alle", "geholfen", "haben"], null, ".", "Der Umzug hat nicht lange gedauert, …"),
          B_(["weil", "sie", "die", "Wohnung", "putzen", "muss"], null, ".", "Laura geht morgen in die Altstadt, …"), B_(["weil", "sie", "ein", "Haustier", "haben", "darf"], null, ".", "Laura ist glücklich, …"),
          B_(["weil", "sie", "den", "Schlüssel", "abgeben", "muss"], null, ".", "Laura geht zu ihrem Vermieter, …"), B_(["weil", "er", "nach", "Hamburg", "gezogen", "ist"], null, ".", "Das Zimmer ist frei, …")] },
      { id: "x3", typ: "paare", titel: "Warum? Satzhälften", hilfe: "weil2", anleitung: "Tippe links den Anfang. Tippe dann rechts den passenden Grund.",
        items: [{ t: "Was passt?", p: [["Wir brauchen einen Fernseher,", "weil wir zusammen fernsehen wollen."], ["Wir brauchen keine Badewanne,", "weil wir eine Dusche haben."], ["Ich bin so müde,", "weil ich die ganze Nacht gepackt habe."], ["Ich nehme die Couch nicht mit,", "weil sie kaputt ist."], ["Wir kaufen keinen Staubsauger,", "weil Jonas schon einen hat."]] }] }
    ] },
  { id: "anzeige", icon: "🏠", titel: "Zusatztext: Zimmer frei!", minuten: 8,
    tafel: [{ titel: "🏠 WG-Zimmer frei!", html: `<p>Mina und Jonas suchen einen neuen Mitbewohner. Lies ihre Anzeige am Handy.</p>` }],
    aufgaben: [
      { id: "a1", typ: "wahl", titel: "WG-Zimmer frei in Plön", anleitung: "Lies die Anzeige. Tippe die richtige Antwort.", textTitel: "Anzeige: WG-Zimmer frei", text: ANZEIGE,
        items: [W("Warum ist das Zimmer frei?", ["Karim hat in Hamburg eine Ausbildung angefangen.", "Karim mag keine Katzen.", "Karim hat zu viel Miete bezahlt."]), W("Wie groß ist das Zimmer?", ["14 m²", "20 m²", "41 m²"]),
          W("Was kostet das Zimmer?", ["320 € warm", "320 € kalt", "230 € warm"]), W("Wo liegt die WG?", ["in der Nähe vom Bahnhof", "in Hamburg", "über einer Kneipe"]),
          W("Was gibt es NICHT?", ["eine Badewanne", "eine Dusche", "einen Balkon"]), W("Wo darf man rauchen?", ["nur auf dem Balkon", "in der Küche", "nirgends"])] },
      { id: "a2", typ: "bauen", titel: "Antworte mit weil", hilfe: "weil2", anleitung: "Warum? Baue die Antwort mit weil.", textTitel: "Anzeige: WG-Zimmer frei", text: ANZEIGE,
        items: [B_(["Weil", "Karim", "nach", "Hamburg", "gezogen", "ist"], null, ".", "Warum suchen Mina und Jonas einen Mitbewohner?"), B_(["Weil", "sie", "schon", "eine", "Katze", "haben"], ["weil sie schon eine katze haben"], ".", "Warum sind Haustiere okay?"),
          B_(["Weil", "es", "nur", "eine", "Dusche", "gibt"], null, ".", "Warum kann man nicht baden?")] }
    ] },
  { id: "mio", icon: "💰", titel: "Wer wird Millionär? weil", minuten: 8,
    tafel: [{ titel: "💰 Wer wird Millionär?", html: `<p>8 Fragen zu <b>weil</b>. Ein Fehler – und du bist raus. Jede Person hat <b>einen 50:50-Joker</b> am Handy.</p>` }],
    aufgaben: [{ id: "m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Millionär? weil-Sätze", anleitung: "Lies die Frage und tippe. Ein Fehler – raus! Du hast einen 50:50-Joker.",
      items: [
        { f: "Ich ziehe um, weil die Wohnung zu teuer ___.", o: ["ist", "hat", "sind", "bin"] },
        { f: "…, weil ich nicht allein wohnen ___.", o: ["will", "willst", "wollen", "wollt"] },
        { f: "Welcher Satz ist richtig?", o: ["…, weil der Vermieter die Miete erhöht hat.", "…, weil der Vermieter hat die Miete erhöht.", "…, weil hat der Vermieter die Miete erhöht.", "…, weil der Vermieter die Miete hat erhöht."] },
        { f: "…, weil Lilly nach Boston zurückgegangen ___.", o: ["ist", "hat", "wird", "war"] },
        { f: "Welcher Satz ist richtig?", o: ["…, weil ich kein Haustier haben darf.", "…, weil ich darf kein Haustier haben.", "…, weil ich kein Haustier darf haben.", "…, weil darf ich kein Haustier haben."] },
        { f: "Wir brauchen einen Tisch, weil wir zusammen ___ wollen.", o: ["essen", "isst", "gegessen", "esst"] },
        { f: "Welches Wort passt? „Laura ist glücklich, ___ die WG supernett ist.“", o: ["weil", "deshalb", "aber", "und"] },
        { f: "Welcher Satz ist richtig?", o: ["…, weil wir die ganze Nacht Kartons gepackt haben.", "…, weil wir haben die ganze Nacht Kartons gepackt.", "…, weil wir die ganze Nacht haben Kartons gepackt.", "…, weil haben wir die ganze Nacht Kartons gepackt."] }
      ] }] }
]);

/* =====================================================================
   3 · Wo ist die Katze? (Wo? → Präposition + Dativ · stehen, liegen, hängen, sitzen)
   ===================================================================== */
const HANDY = (() => chat(["Leo", "Mama"], [[0, "Mama, wo ist mein Handy?? 😱"], [1, "Liegt es nicht auf deinem Schreibtisch?"], [0, "Nein. Auf dem Schreibtisch liegen nur Bücher."], [1, "Und in der Tasche? Oder unter der Bettdecke?"],
  [0, "Nein, nein … Auch nicht hinter dem Sofa."], [1, "Hast du es vielleicht im Bad gelassen? Neben dem Waschbecken?"], [0, "Ich schaue … Ja! Es liegt im Bad, zwischen der Zahnpasta und dem Shampoo 😅"], [1, "Siehst du! Und jetzt räumst du bitte dein Zimmer auf. 😉"]]))();
punkt(3, "Wo ist die Katze?", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Wo?", minuten: 10,
    tafel: [{ titel: "🔤 Wichtige Wörter (3)", html: `<div class="chips"><span>unter</span><span>neben</span><span>an</span><span>hinter</span><span>in</span><span>vor</span><span>auf</span><span>über</span><span>zwischen</span></div>` + wl([["der Boden, die Böden", "Das Werkzeug liegt auf dem Boden."], ["die Decke, -n (Zimmer)", "Die Lampe hängt an der Decke."], ["die Bettdecke, -n", "Die Katze liegt unter der Bettdecke."], ["die Leiter, -n", "Davi steht auf der Leiter."], ["der Papierkorb, -körbe", "Neben der Tür steht ein Papierkorb."], ["das Werkzeug, -e", "Wo ist das Werkzeug?"], ["beschreiben · üben", "Beschreib dein Klassenzimmer!"]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Wo ist die Katze?", anleitung: "Tippe links die Präposition. Tippe dann rechts das passende Bild.",
        items: [{ t: "Runde 1", p: [["unter", "🐱⬇️ Die Katze ist darunter."], ["auf", "🐱⬆️ Die Katze ist oben drauf."], ["neben", "🐱➡️📦 Die Katze ist daneben."], ["zwischen", "📦🐱📦 Die Katze ist in der Mitte."], ["in", "📦🐱 Die Katze ist drin."]] },
          { t: "Runde 2", p: [["hinter", "🪴🐱 Man sieht die Katze nicht – sie ist dahinter."], ["vor", "🐱🪞 Die Katze sitzt davor."], ["über", "🐱 oben, ohne Kontakt"], ["an", "🐱🪟 direkt am Fenster"], ["die Decke", "⬆️ oben im Zimmer"]] }] },
      mutter("mt", "Wo?", [
        MW("unter", "⬇️", "darunter", "زیرِ", "تحت", "di bin … de", "لەژێر", "під", "под"),
        MW("neben", "➡️", "daneben", "کنارِ", "بجانب", "li kêleka", "لەتەنیشت", "поруч з", "рядом с"),
        MW("hinter", "🔙", "dahinter", "پشتِ", "خلف", "li pişt", "لەپشت", "за", "за"),
        MW("zwischen", "↔️", "in der Mitte", "بینِ", "بين", "di navbera", "لەنێوان", "між", "между"),
        MW("über", "⬆️", "oben", "بالای", "فوق", "li jor", "لەسەرووی", "над", "над"),
        MW("der Boden", "🟫", "unten im Zimmer", "کف اتاق", "الأرضية", "erd", "زەوی ژوور", "підлога", "пол"),
        MW("die Decke", "⬆️", "oben im Zimmer", "سقف", "السقف", "ban", "بنمیچ", "стеля", "потолок"),
        MW("die Leiter", "🪜", "Darauf steht man.", "نردبان", "السلّم", "nêrdewan", "پەیژە", "драбина", "стремянка")])
    ] },
  { id: "wo", icon: "📍", titel: "Wo? Präposition + Dativ", minuten: 14,
    tafel: [
      { titel: "📍 Wo? → Präposition + Dativ", mutter: "wechselpraep", html: `<table><tr><th>der / das</th><th>die</th><th>Plural</th></tr>
        <tr><td>auf <b>dem</b> Tisch · unter <b>dem</b> Bett</td><td>in <b>der</b> Tasche · hinter <b>der</b> Pflanze</td><td>zwischen <b>den</b> Kartons</td></tr></table>
        <p>an + dem = <b>am</b> Fenster · in + dem = <b>im</b> Schrank</p><div class="bsp">Wo ist die Katze? – <b>Unter der</b> Bettdecke. · <b>Neben dem</b> Computer.</div>` },
      { titel: "📍 stehen · liegen · hängen · sitzen", mutter: "positionsverben", html: `<div class="chips"><span>🧍 stehen – hoch</span><span>🛌 liegen – flach</span><span>🖼️ hängen – oben fest</span><span>🪑 sitzen – Menschen & Tiere</span></div>
        <div class="bsp">Davi <b>steht</b> auf der Leiter. · Das Werkzeug <b>liegt</b> auf dem Boden. · Die Lampe <b>hängt</b> an der Decke. · Selina <b>sitzt</b> auf dem Stuhl.</div>` }],
    aufgaben: [
      { id: "x1", typ: "wahl", rennen: true, titel: "🏁 Wettlauf: dem, der oder den?", hilfe: "wechselpraep", anleitung: "Wettlauf! Wo? → Dativ. Tippe den richtigen Artikel.",
        items: [W("Die Katze liegt unter ___ Bettdecke. (die)", ["der", "die", "dem"]), W("Die Katze schläft neben ___ Computer. (der)", ["dem", "den", "der"]),
          W("Die Katze sitzt hinter ___ Pflanze. (die)", ["der", "die", "den"]), W("Die Katze sitzt vor ___ Spiegel. (der)", ["dem", "den", "die"]),
          W("Die Katze liegt auf ___ Bett. (das)", ["dem", "das", "der"]), W("Die Katze sitzt zwischen ___ Kartons. (Plural)", ["den", "dem", "die"]),
          W("Die Katze liegt ___ Schrank. (in + dem)", ["im", "ins", "in die"]), W("Die Katze sitzt ___ Fenster. (an + dem)", ["am", "ans", "an die"])] },
      { id: "x2", typ: "sortieren", titel: "stehen, liegen, hängen oder sitzen?", hilfe: "positionsverben", anleitung: "Was passt? Tippe das Verb.", hinweis: "hoch → stehen · flach → liegen · oben fest → hängen · Menschen/Tiere → sitzen",
        koerbe: [{ k: "st", t: "stehen" }, { k: "li", t: "liegen" }, { k: "h", t: "hängen" }, { k: "si", t: "sitzen" }],
        items: [S_("Der Schrank … an der Wand.", "st"), S_("Der Teppich … auf dem Boden.", "li"), S_("Das Bild … an der Wand.", "h"), S_("Die Katze … auf dem Stuhl.", "si"), S_("Die Flasche … auf dem Tisch.", "st"),
          S_("Das Handy … im Bett.", "li"), S_("Die Lampe … an der Decke.", "h"), S_("Laura … auf der Couch.", "si")] },
      { id: "x3", typ: "bauen", titel: "Sätze bauen: Wo?", hilfe: "wechselpraep", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["Die", "Lampe", "hängt", "an", "der", "Decke"]), B_(["Das", "Werkzeug", "liegt", "auf", "dem", "Boden"]), B_(["Neben", "der", "Tür", "steht", "ein", "Papierkorb"], ["neben der tür steht ein papierkorb", "ein papierkorb steht neben der tür"]),
          B_(["Die", "Katze", "sitzt", "zwischen", "den", "Kartons"]), B_(["Wo", "ist", "der", "Stift"], null, "?"), B_(["Der", "Stift", "ist", "hinter", "dem", "Ohr"])] }
    ] },
  { id: "handy", icon: "📱", titel: "Zusatztext: Wo ist mein Handy?", minuten: 7,
    tafel: [{ titel: "📱 Wo ist mein Handy?", html: `<p>Leo sucht sein Handy. Lies den Chat am Handy.</p>` }],
    aufgaben: [
      { id: "h1", typ: "wahl", titel: "Wo ist das Handy?", anleitung: "Lies den Chat. Tippe die richtige Antwort.", textTitel: "Chat: Leo und Mama", text: HANDY,
        items: [W("Was liegt auf dem Schreibtisch?", ["nur Bücher", "das Handy", "die Tasche"]), W("Wo sucht Leo zuerst NICHT?", ["in der Küche", "unter der Bettdecke", "hinter dem Sofa"]),
          W("Wo ist das Handy?", ["im Bad", "im Wohnzimmer", "in der Tasche"]), W("Was liegt neben dem Handy?", ["die Zahnpasta und das Shampoo", "die Bücher", "die Bettdecke"]),
          W("Was soll Leo jetzt machen?", ["sein Zimmer aufräumen", "ein neues Handy kaufen", "das Bad putzen"])] }
    ] },
  { id: "leben", icon: "❤️", titel: "Wer überlebt? Wo ist …?", minuten: 8,
    tafel: [{ titel: "❤️ Quiz mit 3 Leben", html: `<p>Alle antworten am Handy. Wer 3 Fehler hat, ist raus – rät aber weiter mit! Wer überlebt?</p>` }],
    aufgaben: [{ id: "q", typ: "quiz", leben: 3, titel: "❤️ Wer überlebt? Wo ist …?", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
      items: [
        { f: "Das Bild hängt an ___ Wand.", o: ["der", "die", "dem", "den"] },
        { f: "Die Schuhe stehen unter ___ Bett.", o: ["dem", "das", "den", "der"] },
        { f: "Die Lampe ___ an der Decke.", o: ["hängt", "liegt", "steht", "sitzt"] },
        { f: "Der Hund ___ vor der Tür.", o: ["sitzt", "hängt", "legt", "stellt"] },
        { f: "Die Bücher liegen ___ Regal. (in + dem)", o: ["im", "ins", "in den", "in die"] },
        { f: "Der Papierkorb steht neben ___ Schreibtisch.", o: ["dem", "den", "der", "das"] },
        { f: "Die Katze sitzt zwischen ___ Pflanzen.", o: ["den", "die", "der", "dem"] },
        { f: "Das Handy ___ auf dem Tisch.", o: ["liegt", "hängt", "sitzt", "legt"] },
        { f: "Wo ist der Stift? – ___ dem Ohr.", o: ["Hinter", "Hinten", "Nach", "Zu"] },
        { f: "Mein Zimmer: ___ Fenster steht ein Tisch. (an + dem)", o: ["Am", "Ans", "An die", "An den"] }
      ] }] },
  { id: "blitz", icon: "🎤", titel: "Blitzrunde: Unser Klassenzimmer", minuten: 5,
    tafel: [{ titel: "🎤 Unser Klassenzimmer", html: `<p>Ich ziehe eine Person. Sie beschreibt: <b>Wo ist …?</b></p><div class="bsp">Neben der Tür steht ein Papierkorb. · Die Tafel hängt an der Wand.</div>` }],
    aufgaben: [{ id: "s", typ: "sprechen", minuten: 5, titel: "Blitzrunde: Wo ist …?", anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
      saetze: ["Wo ist die Tafel?", "Wo steht der Papierkorb?", "Wo liegt dein Handy?", "Wo sitzt dein Nachbar / deine Nachbarin?", "Was hängt an der Wand?", "Was steht auf dem Tisch der Lehrkraft?", "Was siehst du vor dem Fenster?"] }] }
]);

/* =====================================================================
   4 · Laura zieht ein. (Wohin? → Präposition + Akkusativ · stellen, legen, hängen, setzen)
   ===================================================================== */
const SARA = `<p><b>Sara richtet ihr Zimmer ein</b></p><p>Endlich hat Sara ein eigenes Zimmer! Zuerst stellt sie das Bett an die Wand. Den Schreibtisch stellt sie ans Fenster, weil es dort hell ist.</p>
  <p>Den kleinen Teppich legt sie vor das Bett. Dann hängt sie die Vorhänge ans Fenster und ein Poster über den Schreibtisch.</p>
  <p>Die Bücher stellt sie ins Regal. Ihre Katze Mimi setzt sie aufs Bett – aber Mimi springt sofort in einen leeren Karton 😄.</p><p>Die leeren Kartons bringt Sara in den Keller. Fertig!</p>`;
punkt(4, "Laura zieht ein.", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Wohin damit?", minuten: 9,
    tafel: [{ titel: "🔤 Wichtige Wörter (4)", html: wl([["stellen · legen · hängen · setzen", "Wohin stellst du den Schrank?"], ["einrichten", "Ich richte mein Zimmer ein."], ["der Grundriss, -e", "Zeichne einen Grundriss!"], ["die Kiste, -n", "Die Kisten kommen in den Keller."], ["der Müll (Sg.) · werfen", "Er wirft die Kartons in den Müll."], ["die Vase, -n", "Sie stellt die Vase ins Regal."], ["die Wand, Wände", "Das Bild hängt an der Wand."], ["darauf", "Ein Bett – und darauf liegen Kissen."]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["stellen", "🧍 etwas hoch hinstellen"], ["legen", "🛌 etwas flach hinlegen"], ["hängen", "🖼️ etwas oben festmachen"], ["setzen", "🪑 ein Kind / ein Tier hinsetzen"], ["einrichten", "🛋️ Möbel ins Zimmer bringen"]] },
          { t: "Runde 2", p: [["der Müll", "🗑️ Das braucht man nicht mehr."], ["die Kiste", "📦 ein großer Karton"], ["die Vase", "💐 Hier sind Blumen drin."], ["die Wand", "🧱 Hier hängen Bilder."], ["der Grundriss", "📐 eine Zeichnung von der Wohnung"]] }] },
      mutter("mt", "Wohin damit?", [
        MW("stellen", "🧍", "hoch hinstellen", "(ایستاده) گذاشتن", "يضع واقفاً", "rast danîn", "بە وەستاوی دانان", "ставити", "ставить"),
        MW("legen", "🛌", "flach hinlegen", "(خوابیده) گذاشتن", "يضع ممدوداً", "dirêj danîn", "بە ڕاکشاوی دانان", "класти", "класть"),
        MW("hängen", "🖼️", "oben festmachen", "آویزان کردن", "يعلّق", "daliqandin", "هەڵواسین", "вішати", "вешать"),
        MW("setzen", "🪑", "hinsetzen", "نشاندن", "يُجلِس", "rûniştandin", "دانیشاندن", "садити", "сажать"),
        MW("die Wand", "🧱", "Hier hängen Bilder.", "دیوار", "الجدار", "dîwar", "دیوار", "стіна", "стена"),
        MW("der Müll", "🗑️", "Das braucht man nicht mehr.", "زباله", "القمامة", "zibil", "زبڵ", "сміття", "мусор"),
        MW("die Kiste", "📦", "ein großer Karton", "جعبه", "الصندوق", "sindoq", "سندووق", "ящик", "ящик"),
        MW("einrichten", "🛋️", "Möbel ins Zimmer bringen", "چیدن خانه", "يؤثّث", "mal amade kirin", "ڕازاندنەوەی ماڵ", "облаштовувати", "обставлять")])
    ] },
  { id: "wohin", icon: "➡️", titel: "Wohin? Präposition + Akkusativ", minuten: 14,
    tafel: [
      { titel: "➡️ Wohin? → Präposition + Akkusativ", mutter: "wechselpraep", html: `<table><tr><th>der</th><th>das</th><th>die</th><th>Plural</th></tr>
        <tr><td>in <b>den</b> Flur</td><td>an <b>das</b> = <b>ans</b> Fenster<br>auf <b>das</b> = <b>aufs</b> Bett<br>in <b>das</b> = <b>ins</b> Regal</td><td>vor <b>die</b> Heizung</td><td>zwischen <b>die</b> Regale</td></tr></table>
        <div class="bsp">Wohin stellen wir den Schrank? – <b>Neben die</b> Tür. · Nein, lieber <b>ans</b> Fenster!</div>` },
      { titel: "➡️ Wo? oder Wohin?", mutter: "positionsverben", html: `<table><tr><th>📍 Wo? + Dativ</th><th>➡️ Wohin? + Akkusativ</th></tr>
        <tr><td>Der Schrank <b>steht</b> an <b>der</b> Wand.</td><td>Ich <b>stelle</b> den Schrank an <b>die</b> Wand.</td></tr>
        <tr><td>Der Teppich <b>liegt</b> auf <b>dem</b> Boden.</td><td>Ich <b>lege</b> den Teppich auf <b>den</b> Boden.</td></tr>
        <tr><td>Das Bild <b>hängt</b> an <b>der</b> Wand.</td><td>Ich <b>hänge</b> das Bild an <b>die</b> Wand.</td></tr>
        <tr><td>Der Hund <b>sitzt</b> auf <b>dem</b> Bett.</td><td>Ich <b>setze</b> den Hund <b>aufs</b> Bett.</td></tr></table>` }],
    aufgaben: [
      { id: "x1", typ: "sortieren", titel: "Wo? oder Wohin?", hilfe: "wechselpraep", anleitung: "Ist das Wo? (Dativ) oder Wohin? (Akkusativ)?", hinweis: "Bewegung → Wohin? + Akkusativ. Keine Bewegung → Wo? + Dativ.",
        koerbe: [{ k: "wo", t: "📍 Wo?" }, { k: "wohin", t: "➡️ Wohin?" }],
        items: [S_("Ich lege das Buch auf den Tisch.", "wohin"), S_("Das Buch liegt auf dem Tisch.", "wo"), S_("Die Vase steht im Regal.", "wo"), S_("Sie stellt die Vase ins Regal.", "wohin"), S_("Er hängt den Vorhang ans Fenster.", "wohin"),
          S_("Der Vorhang hängt am Fenster.", "wo"), S_("Wir werfen die Kartons in den Müll.", "wohin"), S_("Die Katze sitzt auf dem Bett.", "wo")] },
      { id: "x2", typ: "wahl", titel: "Wohin? Was ist richtig?", hilfe: "wechselpraep", anleitung: "Wohin? → Akkusativ. Tippe das richtige Wort.",
        items: [W("Sie legen den Teppich auf ___ Boden.", ["den", "dem", "der"]), W("Sie setzt den Hund ___ Bett.", ["aufs", "auf dem", "am"]), W("Sie stellen den Schrank an ___ Wand.", ["die", "der", "den"]),
          W("Er wirft die Kartons in ___ Müll.", ["den", "dem", "die"]), W("Er hängt den Vorhang ___ Fenster.", ["ans", "am", "an dem"]), W("Sie stellt die Vase ___ Regal.", ["ins", "im", "in dem"]),
          W("Wir stellen die Pflanze ___ die Heizung.", ["vor", "vorne", "von"])] },
      { id: "x3", typ: "bauen", rennen: true, titel: "🏁 Wettlauf: Wohin damit?", hilfe: "positionsverben", anleitung: "Wettlauf! Baue die Sätze so schnell du kannst – alles muss richtig sein.",
        items: [B_(["Wir", "stellen", "den", "Schrank", "neben", "die", "Tür"]), B_(["Ich", "lege", "das", "Kissen", "aufs", "Bett"]), B_(["Er", "hängt", "das", "Bild", "an", "die", "Wand"]),
          B_(["Sie", "stellt", "die", "Bücher", "ins", "Regal"]), B_(["Wir", "bringen", "die", "Kisten", "in", "den", "Keller"]), B_(["Stellen", "wir", "den", "Schrank", "ans", "Fenster"], null, "?")] }
    ] },
  { id: "sara", icon: "📖", titel: "Zusatztext: Sara richtet ihr Zimmer ein", minuten: 9,
    tafel: [{ titel: "📖 Sara richtet ihr Zimmer ein", html: `<p>Lies den Text am Handy. Achte auf <b>Wohin?</b> – stellen, legen, hängen, setzen.</p>` }],
    aufgaben: [
      { id: "s1", typ: "wahl", titel: "Wohin? Fragen zum Text", anleitung: "Lies den Text. Tippe die richtige Antwort.", textTitel: "Text: Sara richtet ihr Zimmer ein", text: SARA,
        items: [W("Wohin stellt Sara den Schreibtisch?", ["ans Fenster", "an die Wand", "vor das Bett"]), W("Warum stellt sie den Schreibtisch dorthin?", ["Dort ist es hell.", "Dort ist es warm.", "Dort ist Platz für die Katze."]),
          W("Wohin legt sie den Teppich?", ["vor das Bett", "unter den Schreibtisch", "in den Keller"]), W("Was hängt sie über den Schreibtisch?", ["ein Poster", "die Vorhänge", "eine Lampe"]),
          W("Wohin springt Mimi?", ["in einen leeren Karton", "aufs Bett", "ins Regal"]), W("Wohin bringt Sara die Kartons?", ["in den Keller", "in den Müll", "ins Regal"])] },
      { id: "s2", typ: "bauen", zeilen: true, titel: "Was macht Sara zuerst?", anleitung: "Bring Saras Arbeit in die richtige Reihenfolge.", textTitel: "Text: Sara richtet ihr Zimmer ein", text: SARA,
        items: [B_(["Sie stellt das Bett an die Wand.", "Sie stellt den Schreibtisch ans Fenster.", "Sie legt den Teppich vor das Bett.", "Sie hängt die Vorhänge ans Fenster.", "Sie stellt die Bücher ins Regal.", "Sie bringt die Kartons in den Keller."], null, "", "Sara richtet ihr Zimmer ein.")] }
    ] },
  { id: "partner", icon: "🗣️", titel: "Sprechen zu zweit: Zimmer einrichten", minuten: 8,
    tafel: [{ titel: "🗣️ Zimmer einrichten", html: `<ol class="schritte"><li>Ihr arbeitet zu zweit – <b>am Platz</b>.</li><li>Ihr richtet zusammen ein Zimmer ein. A fragt, B antwortet.</li><li>Dann „Nächste Karte“ – Rollen tauschen.</li></ol><div class="bsp">Stellen wir den Schrank neben die Tür? – Nein, lieber ans Fenster.</div>` }],
    aufgaben: [{ id: "i", typ: "partner", minuten: 7, titel: "Zimmer einrichten", hilfe: "positionsverben", anleitung: "A fragt: Wohin …? B antwortet mit einem ganzen Satz. Dann tauschen.",
      karten: [
        KX("Der Schrank 🚪", "Frag: Wohin stellen wir den Schrank?", ["Wohin stellen wir den Schrank?", "Stellen wir den Schrank neben die Tür?"], "Antworte: an die Wand / neben die Tür / ans Fenster.", ["Wir stellen ihn an die Wand.", "Nein, lieber ans Fenster."]),
        KX("Der Teppich 🟥", "Frag: Wohin legen wir den Teppich?", ["Wohin legen wir den Teppich?"], "Antworte: vor das Bett / unter den Tisch / auf den Boden.", ["Wir legen ihn vor das Bett."]),
        KX("Das Bild 🖼️", "Frag: Wohin hängen wir das Bild?", ["Wohin hängen wir das Bild?"], "Antworte: über die Couch / an die Wand / neben das Fenster.", ["Wir hängen es über die Couch."]),
        KX("Die Pflanze 🪴", "Frag: Wohin stellen wir die Pflanze?", ["Wohin stellen wir die Pflanze?", "Stellen wir sie ins Bad?"], "Antworte: ins Bad / ans Fenster / neben den Schreibtisch.", ["Wir stellen sie ins Bad.", "Lieber ans Fenster."])] }] }
]);

/* =====================================================================
   5 · Alles ist fertig. (ein Zimmer beschreiben)
   ===================================================================== */
const ALI = `<p><b>Hallo Leute! 👋</b></p><p>Endlich wohne ich in meinem neuen Zimmer im Wohnheim! Es ist nicht sehr groß, aber ich finde es super. Es gibt ein Bett, einen Schreibtisch, einen Stuhl und einen Schrank. Eine Couch gibt es leider nicht.</p>
  <p>Das Bett steht an der Wand. Über dem Bett hängt eine Flagge von meinem Lieblingsverein. Der Schreibtisch steht am Fenster, weil ich dort gern lerne. Auf dem Schreibtisch liegen mein Laptop und viele Bücher.</p>
  <p>Mein Mitbewohner heißt Paul. Er ist nett, aber er hört sehr laut Musik 🎵. Die Miete ist niedrig und in der Nähe gibt es einen Supermarkt und eine Bushaltestelle.</p><p>Wann besucht ihr mich? Ich koche für euch! Ali</p>`;
punkt(5, "Alles ist fertig.", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Mein Zimmer", minuten: 8,
    tafel: [{ titel: "🔤 Wichtige Wörter (5)", html: wl([["der Mitbewohner, - / die Mitbewohnerin, -nen", "Meine Mitbewohner sind supernett."], ["die Nähe (Sg.)", "In der Nähe ist ein Supermarkt."], ["neugierig", "Seid ihr jetzt neugierig?"], ["niedrig ↔ hoch", "Die Miete ist niedrig."], ["schön · groß · hell", "Mein Zimmer ist hell und groß."], ["die Musikgruppe, -n", "die Fotos von unserer Musikgruppe"]]) + `<div class="bsp">Mir gefällt das Zimmer (nicht), weil … · Ich finde das Zimmer sehr schön / zu klein. · Es gibt keinen / kein / keine … · Es gibt (zu) viele / (nur) wenige …</div>` }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Gegenteile", anleitung: "Tippe links ein Wort. Tippe dann rechts das Gegenteil.",
        items: [{ t: "Was ist das Gegenteil?", p: [["niedrig", "hoch"], ["hell", "dunkel"], ["groß", "klein"], ["schön", "hässlich"], ["laut", "leise"]] }, { t: "Runde 2", p: [["teuer", "billig"], ["neu", "alt"], ["allein", "zusammen"], ["in der Nähe", "weit weg"], ["gebraucht", "neu gekauft"]] }] },
      mutter("mt", "Mein Zimmer", [
        MW("der Mitbewohner", "🧑‍🤝‍🧑", "Er wohnt mit mir zusammen.", "هم‌خانه", "شريك السكن", "hevmal", "هاوماڵ", "співмешканець", "сосед по квартире"),
        MW("die Nähe", "📍", "nicht weit weg", "نزدیکی", "القُرب", "nêzîkahî", "نزیکی", "близькість", "близость"),
        MW("neugierig", "👀", "Ich will alles wissen!", "کنجکاو", "فضولي", "meraqdar", "کونجکاو", "допитливий", "любопытный"),
        MW("niedrig", "⬇️", "nicht hoch", "پایین / کم", "منخفض", "nizm", "نزم", "низький", "низкий"),
        MW("hell", "☀️", "viel Licht", "روشن", "مُضيء", "ronî", "ڕووناک", "світлий", "светлый"),
        MW("groß", "🐘", "nicht klein", "بزرگ", "كبير", "mezin", "گەورە", "великий", "большой"),
        MW("schön", "🌸", "sehr nett anzusehen", "زیبا", "جميل", "xweşik", "جوان", "гарний", "красивый"),
        MW("die Musikgruppe", "🎸", "die Band", "گروه موسیقی", "فرقة موسيقية", "koma muzîkê", "گرووپی مۆسیقا", "музичний гурт", "музыкальная группа")])
    ] },
  { id: "buch", icon: "📖", titel: "Lauras Zimmer im Buch", minuten: 8,
    tafel: [{ titel: "📖 Buch, Punkt 5b: Lauras Nachricht", html: `<ol class="schritte"><li>Lies im Buch die Nachricht von Laura (Punkt 5b).</li><li>Beantworte die Fragen am Handy: <b>Wo? Wohin? Warum?</b></li></ol>` }],
    aufgaben: [
      { id: "b1", typ: "wahl", titel: "Wo? Wohin? Warum? – Lauras Nachricht", anleitung: "Lies Lauras Nachricht im Buch (Punkt 5b). Tippe die richtige Antwort.",
        items: [W("Wie gefällt Laura ihr Zimmer?", ["gut – es ist hell und groß", "nicht so gut – es ist zu klein", "gar nicht – es ist dunkel"]), W("Wo ist ein Supermarkt?", ["in der Nähe", "im Haus", "weit weg"]),
          W("Wohin hat Laura ein paar Möbel gestellt?", ["in den Keller", "in die Küche", "auf den Balkon"]), W("Warum hat sie die Möbel dorthin gestellt?", ["Sie will sie verkaufen.", "Sie sind kaputt.", "Der Keller ist leer."]),
          W("Wohin hat Laura den Schreibtisch gestellt?", ["an die Wand neben das Fenster", "neben die Tür", "in den Flur"]), W("Wo hängen die Fotos von ihrer Band?", ["an der Wand", "an der Tür", "über dem Bett"]),
          W("Warum liegen Kissen auf der Fensterbank?", ["Man kann da schön sitzen.", "Die Katze schläft dort.", "Es gibt keinen Schrank."])] }
    ] },
  { id: "ali", icon: "🏠", titel: "Zusatztext: Alis neues Zimmer", minuten: 10,
    tafel: [{ titel: "🏠 Alis neues Zimmer", html: `<p>Ali wohnt jetzt im Wohnheim. Lies seine Nachricht am Handy.</p>` }],
    aufgaben: [
      { id: "a1", typ: "wahl", titel: "Alis neues Zimmer", anleitung: "Lies den Text. Tippe die richtige Antwort.", textTitel: "Nachricht von Ali", text: ALI,
        items: [W("Wie findet Ali sein Zimmer?", ["super, aber nicht sehr groß", "zu laut und zu teuer", "groß und dunkel"]), W("Was gibt es NICHT im Zimmer?", ["eine Couch", "einen Schrank", "einen Stuhl"]),
          W("Was hängt über dem Bett?", ["eine Flagge", "ein Poster", "eine Lampe"]), W("Warum steht der Schreibtisch am Fenster?", ["Ali lernt dort gern.", "Dort ist Platz für den Laptop.", "Paul will das so."]),
          W("Was ist das Problem mit Paul?", ["Er hört laut Musik.", "Er ist unfreundlich.", "Er kocht nie."]), W("Was ist in der Nähe?", ["ein Supermarkt und eine Bushaltestelle", "ein Kino", "die Schule"])] },
      { id: "a2", typ: "sortieren", titel: "Wo? Richtig oder falsch?", anleitung: "Lies den Text noch einmal. Richtig oder falsch?", textTitel: "Nachricht von Ali", text: ALI, hinweis: "Such die Stelle im Text!",
        koerbe: [{ k: "r", t: "✅ richtig" }, { k: "f", t: "❌ falsch" }],
        items: [S_("Das Bett steht an der Wand.", "r"), S_("Der Schreibtisch steht neben der Tür.", "f"), S_("Auf dem Schreibtisch liegt ein Laptop.", "r"), S_("Die Miete ist hoch.", "f"), S_("Ali wohnt allein.", "f")] },
      { id: "a3", typ: "bauen", titel: "Antworte Ali!", hilfe: "wechselpraep", anleitung: "Baue Sätze für deine Antwort an Ali.",
        items: [B_(["Dein", "Zimmer", "gefällt", "mir", "sehr", "gut"]), B_(["Danke", "für", "die", "Einladung"], null, "!"), B_(["Ich", "kann", "dich", "am", "Samstag", "besuchen"], ["ich kann dich am samstag besuchen", "am samstag kann ich dich besuchen"])] }
    ] },
  { id: "blitz", icon: "🎤", titel: "Blitzrunde: Wie gefällt dir das Zimmer?", minuten: 6,
    tafel: [{ titel: "🎤 Wie gefällt dir das Zimmer?", html: `<p>Schau das Foto im Buch an (Punkt 5a). Ich ziehe eine Person.</p><div class="bsp">Mir gefällt das Zimmer, weil es hell ist. · Es gibt zu viele Kissen. · Es gibt keinen Fernseher.</div>` }],
    aufgaben: [{ id: "s", typ: "sprechen", minuten: 6, titel: "Blitzrunde: Wie gefällt dir das Zimmer?", anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz – gern mit weil.",
      saetze: ["Wie gefällt dir das Zimmer im Buch? Warum?", "Was gibt es in dem Zimmer?", "Was gibt es NICHT in dem Zimmer?", "Wo steht der Schreibtisch?", "Wie ist dein Traumzimmer?", "Was hängt bei dir an der Wand?"] }] }
]);

/* =====================================================================
   6 · Laura muss Sachen verkaufen. (kaufen, verkaufen, verhandeln)
   ===================================================================== */
const FLOH = `<p><b>🛒 Flohmarkt Plön – Anzeigen</b></p>
  <p><b>A · Fahrrad, 26 Zoll</b><br>gebraucht, aber in gutem Zustand · Farbe: blau · Preis: 60 € · Abholung in Plön, kein Versand · Kontakt: Jonas</p>
  <p><b>B · Schreibtisch aus Holz</b><br>fast neu · Breite: 120 cm, Tiefe: 60 cm · Preis: 35 € oder Gebot · Versand möglich: 19,90 € · Kontakt: Mina</p>
  <p><b>C · Wasserkocher</b><br>neu, nicht benutzt · Material: Edelstahl · Preis: 10 € · Versand: 4,99 € · Kontakt: Sara</p>
  <p><b>D · Gartenstühle (2 Stück)</b><br>aus Plastik, weiß · Preis: 0 € – zu verschenken! · nur Abholung · Kontakt: Herr Lang</p>`;
punkt(6, "Laura muss Sachen verkaufen.", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Kaufen & verkaufen", minuten: 10,
    tafel: [{ titel: "🔤 Wichtige Wörter (6)", html: wl([["kaufen · verkaufen · verhandeln", "Ich möchte deine Stühle kaufen."], ["der Käufer, - / der Verkäufer, -", "Der Käufer bietet 15 Euro."], ["das Schnäppchen, -", "Nur 5 Euro – ein Schnäppchen!"], ["das Gebot, -e · einverstanden · akzeptieren", "Das kann ich nicht akzeptieren."], ["gebraucht · benutzt · neu", "Gebraucht, aber in gutem Zustand."], ["das Material: Holz · Metall · Plastik · Edelstahl", "Das Regal ist aus Holz."], ["der Versand · verschicken · abholen", "Versand: 4,99 Euro"], ["die Höhe · die Breite · die Tiefe · cm", "Höhe: 202 cm"], ["der Kühlschrank · das Gefrierfach", "Kühlschrank mit Gefrierfach"], ["verbrauchen · die Energie", "Was verbraucht wenig Energie?"], ["niemand", "Niemand hat Interesse."]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["das Schnäppchen", "🤑 sehr billig – super!"], ["gebraucht", "♻️ nicht neu"], ["verhandeln", "💬 über den Preis sprechen"], ["der Versand", "📦 Die Post bringt es."], ["einverstanden", "🤝 „Okay, ja!“"]] },
          { t: "Runde 2", p: [["der Käufer", "🛒 Er kauft etwas."], ["der Verkäufer", "💶 Er verkauft etwas."], ["das Gebot", "✋ „Ich gebe dir 20 Euro.“"], ["niemand", "🚫 keine Person"], ["der Kühlschrank", "🧊 Hier bleibt das Essen kalt."]] }] },
      { id: "w2", typ: "sortieren", titel: "Aus welchem Material?", anleitung: "Woraus ist das meistens? Tippe das Material.",
        koerbe: [{ k: "h", t: "🪵 Holz" }, { k: "m", t: "🔩 Metall" }, { k: "p", t: "🧴 Plastik" }],
        items: [S_("ein Regal im Wohnzimmer", "h"), S_("ein Schlüssel", "m"), S_("eine Einkaufstüte", "p"), S_("ein Esstisch", "h"), S_("ein Messer", "m"), S_("eine Wasserflasche zum Wegwerfen", "p")] },
      mutter("mt", "Kaufen & verkaufen", [
        MW("verkaufen", "💶", "für Geld weggeben", "فروختن", "يبيع", "firotin", "فرۆشتن", "продавати", "продавать"),
        MW("der Käufer", "🛒", "Er kauft etwas.", "خریدار", "المشتري", "kirrîyar", "کڕیار", "покупець", "покупатель"),
        MW("verhandeln", "💬", "über den Preis sprechen", "چانه زدن", "يُفاوض على السعر", "bazar kirin", "سەودا کردن", "торгуватися", "торговаться"),
        MW("das Schnäppchen", "🤑", "sehr billig", "جنس ارزان (فرصت خوب)", "صفقة رابحة", "firsenda erzan", "هەرزانی", "вигідна покупка", "выгодная покупка"),
        MW("gebraucht", "♻️", "nicht neu", "دست دوم", "مستعمل", "bikaranîbûyî", "بەکارهاتوو", "вживаний", "подержанный"),
        MW("das Holz", "🪵", "ein Material", "چوب", "الخشب", "dar", "دار", "дерево", "дерево"),
        MW("der Kühlschrank", "🧊", "Hier bleibt Essen kalt.", "یخچال", "الثلاجة", "sarinc", "سەلاجە", "холодильник", "холодильник"),
        MW("einverstanden", "🤝", "„Okay, ja!“", "موافق", "موافق", "razî", "ڕازی", "згоден", "согласен")])
    ] },
  { id: "buch", icon: "📖", titel: "Lauras Anzeigen im Buch", minuten: 7,
    tafel: [{ titel: "📖 Buch, Punkt 6a: Lauras Anzeigen", html: `<ol class="schritte"><li>Schau im Buch Lauras drei Anzeigen an (A, B, C).</li><li>Beantworte die Fragen am Handy.</li></ol>` }],
    aufgaben: [
      { id: "b1", typ: "wahl", titel: "Fragen zu Lauras Anzeigen", anleitung: "Schau die Anzeigen im Buch an (Punkt 6a). Welche Anzeige passt?",
        items: [W("Welches Angebot endet heute?", ["B – die Kaffeemaschine", "A – das Badregal", "C – der Kühlschrank"]), W("Was muss man abholen?", ["C – den Kühlschrank", "A – das Badregal", "B – die Kaffeemaschine"]),
          W("Was ist ganz neu?", ["B – die Kaffeemaschine", "A – das Badregal", "C – der Kühlschrank"]), W("Was ist aus Holz?", ["A – das Badregal", "B – die Kaffeemaschine", "C – der Kühlschrank"]),
          W("Was ist aus Edelstahl?", ["B – die Kaffeemaschine", "A – das Badregal", "C – der Kühlschrank"]), W("Was verbraucht wenig Energie?", ["C – der Kühlschrank", "A – das Badregal", "B – die Kaffeemaschine"]),
          W("Für welches Angebot gibt es schon 7 Gebote?", ["A – das Badregal", "B – die Kaffeemaschine", "C – der Kühlschrank"])] }
    ] },
  { id: "floh", icon: "🛒", titel: "Zusatztext: Flohmarkt Plön", minuten: 9,
    tafel: [{ titel: "🛒 Flohmarkt Plön", html: `<p>Vier Anzeigen. Lies sie am Handy und beantworte die Fragen.</p>` }],
    aufgaben: [
      { id: "f1", typ: "wahl", titel: "Welche Anzeige?", anleitung: "Lies die Anzeigen. Tippe die richtige Antwort.", textTitel: "Flohmarkt Plön – Anzeigen", text: FLOH,
        items: [W("Was bekommt man gratis?", ["die Gartenstühle", "den Wasserkocher", "das Fahrrad"]), W("Was ist noch nicht benutzt?", ["der Wasserkocher", "das Fahrrad", "der Schreibtisch"]),
          W("Was kann man NICHT verschicken?", ["das Fahrrad", "den Schreibtisch", "den Wasserkocher"]), W("Wie breit ist der Schreibtisch?", ["120 cm", "60 cm", "35 cm"]),
          W("Was kostet der Wasserkocher mit Versand?", ["14,99 €", "10 €", "4,99 €"]), W("Bei welcher Anzeige kann man ein Gebot machen?", ["beim Schreibtisch", "beim Fahrrad", "bei den Gartenstühlen"])] },
      { id: "f2", typ: "sortieren", titel: "Käufer oder Verkäufer?", anleitung: "Wer sagt das? Tippe Käufer oder Verkäufer.", hinweis: "Der Käufer will wenig bezahlen. Der Verkäufer will viel Geld.",
        koerbe: [{ k: "k", t: "🛒 Käufer/in" }, { k: "v", t: "💶 Verkäufer/in" }],
        items: [S_("60 Euro? Das ist viel zu teuer!", "k"), S_("Das ist ein Schnäppchen!", "v"), S_("Es ist schon gebraucht.", "k"), S_("Das Fahrrad ist fast neu!", "v"), S_("Ich gebe dir 40 Euro.", "k"), S_("Das kann ich nicht akzeptieren.", "v"), S_("Mehr kann ich nicht bezahlen.", "k"), S_("Du bekommst es für 50 Euro.", "v")] }
    ] },
  { id: "theater", icon: "🎭", titel: "Theater: Auf dem Flohmarkt", minuten: 12,
    tafel: [THEATER_TAFEL(["🚲 Das Fahrrad", "🛋️ Die Couch", "🎧 Die Kopfhörer"])],
    aufgaben: [{ id: "t", typ: "theater", minuten: 4, schrittMin: [4, 6, 2], titel: "Theater: Auf dem Flohmarkt", anleitung: "Jede Gruppe bekommt eine Szene. Die Lehrkraft sagt, wann der nächste Schritt beginnt.",
      szenen: [
        { id: "rad", icon: "🚲", titel: "Das Fahrrad", situation: "Jonas verkauft sein Fahrrad. Lena will es kaufen. Ihr Freund Tim hilft beim Verhandeln.", rollen: ["Jonas (verkauft)", "Lena (kauft)", "Tim (Freund)"],
          zeilen: [[1, "Hallo! Ich möchte dein Fahrrad {kaufen|verkaufen}. Was kostet es?"], [0, "60 Euro. Es ist fast {neu|alt}!"], [2, "60 Euro? Das ist viel zu {teuer|billig}!"],
            [1, "Es ist schon {gebraucht|benutzen}. Ich {gebe|gibt} dir 40 Euro."], [0, "Nein, das kann ich nicht {akzeptieren|verkaufen}. 55 Euro."], [2, "Lena, das Licht ist {kaputt|neu}. Sag 45!"],
            [1, "45 Euro – mehr kann ich nicht {bezahlen|verhandeln}."], [0, "Okay, 50 Euro. {Einverstanden|Verstanden}?"], [1, "Ja, einverstanden! Das ist ein {Schnäppchen|Gebot}."]] },
        { id: "couch", icon: "🛋️", titel: "Die Couch", situation: "Laura verkauft ihre alte Couch. Ein Ehepaar, Herr und Frau Demir, schaut sie an.", rollen: ["Laura (verkauft)", "Frau Demir", "Herr Demir"],
          zeilen: [[1, "Guten Tag! Ist die Couch noch {zu|zum} verkaufen?"], [0, "Ja! Sie ist {aus|von} Leder und sehr bequem."], [2, "Wie {groß|viel} ist sie?"],
            [0, "Sie ist 2 Meter {breit|hoch} und 90 Zentimeter tief."], [1, "Und was {kostet|kosten} sie?"], [0, "80 Euro. Ich {verschicke|verschickt} sie aber nicht – nur Abholung."],
            [2, "Wir {holen|holt} sie gern ab. Geht 60 Euro?"], [0, "70 Euro, und ich {helfe|helfen} Ihnen beim Tragen."], [1, "Gut, {einverstanden|einverstehen}!"]] },
        { id: "kopf", icon: "🎧", titel: "Die Kopfhörer", situation: "Sara verkauft Kopfhörer im Internet. Ali ruft an. Saras Bruder Omid hört mit.", rollen: ["Sara (verkauft)", "Ali (kauft)", "Omid (Bruder)"],
          zeilen: [[1, "Hallo, ich rufe {wegen|weil} der Kopfhörer an."], [0, "Hallo! Sie sind ganz neu, {nicht|kein} benutzt."], [1, "Wie viele {Gebote|Gebot} gibt es schon?"],
            [0, "Leider {niemand|nichts} hat geboten."], [2, "Sara, sag 25 Euro. Das ist ein guter {Preis|Versand}!"], [0, "Also: 25 Euro plus 4,99 Euro {Versand|Abholung}."],
            [1, "Kann ich sie nicht {abholen|abholt}? Ich wohne in Plön."], [0, "Doch, klar! Dann {kostet|kosten} es nur 25 Euro."], [1, "Super, ich {komme|kommt} morgen um 5!"]] }
      ] }] }
]);

/* =====================================================================
   7 · Aufgaben in der WG (Haushalt, sich einigen)
   ===================================================================== */
const PUTZPLAN = `<p><b>🧹 Putzplan – WG Seestraße 12</b></p>
  <table><tr><th></th><th>Mina</th><th>Jonas</th><th>Karim</th></tr>
  <tr><td>Montag</td><td>Müll wegbringen</td><td>kochen</td><td>Bad putzen</td></tr>
  <tr><td>Mittwoch</td><td>staubsaugen</td><td>Spülmaschine ausräumen</td><td>einkaufen</td></tr>
  <tr><td>Samstag</td><td>Fenster putzen</td><td>Pflanzen gießen</td><td>Küche aufräumen</td></tr></table>
  <p>📝 <b>Regeln:</b> Wer kocht, muss nicht spülen. Den Müll bringt man spätestens um 20 Uhr weg. Wer nicht kann, tauscht mit einer anderen Person und sagt in der WG-Gruppe Bescheid!</p>`;
const TAUSCH = ["Hey Jonas, kannst du am Montag für mich den Müll wegbringen?", "Warum? Was ist los?", "Ich habe am Montag bis 21 Uhr Training.", "Okay. Aber dann staubsaugst du am Mittwoch für mich.", "Einverstanden! Danke dir! 😊"];
punkt(7, "Aufgaben in der WG", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Haushalt", minuten: 10,
    tafel: [{ titel: "🔤 Wichtige Wörter (7)", html: wl([["der Haushalt, -e", "Aufgaben im Haushalt"], ["die Küche · die Arbeitsplatte", "die Arbeitsplatte reinigen"], ["aufräumen · ausräumen", "die Spülmaschine ausräumen"], ["einkaufen · kochen", "Wer kauft heute ein?"], ["gießen", "die Pflanzen gießen"], ["reinigen · putzen · spülen", "das Geschirr spülen"], ["der Topf, Töpfe", "die Töpfe spülen"], ["staubsaugen · der Staub · Staub wischen", "Ich sauge Staub."], ["wegbringen · wegwerfen", "den Müll wegbringen"], ["dran sein · verteilen", "Wer ist heute dran?"]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", rennen: true, titel: "🏁 Wettlauf: Haushalt", anleitung: "Wettlauf! Welches Bild passt? So schnell du kannst!",
        items: [{ t: "Runde 1", p: [["die Pflanzen gießen", "🪴💧"], ["das Geschirr spülen", "🍽️🫧"], ["Staub wischen", "🧽✨"], ["den Müll wegbringen", "🗑️🚶"], ["staubsaugen", "🧹🔌"]] },
          { t: "Runde 2", p: [["aufräumen", "🧺 alles an seinen Platz"], ["die Spülmaschine ausräumen", "🍽️➡️🗄️"], ["einkaufen", "🛒🥖"], ["kochen", "🍳"], ["die Fenster putzen", "🪟🧽"]] }] },
      { id: "w2", typ: "sortieren", titel: "Wo macht man das?", anleitung: "Küche, Bad oder Wohnzimmer?",
        koerbe: [{ k: "k", t: "🍳 Küche" }, { k: "b", t: "🛁 Bad" }, { k: "w", t: "🛋️ Wohnzimmer" }],
        items: [S_("die Töpfe spülen", "k"), S_("die Toilette putzen", "b"), S_("staubsaugen", "w"), S_("die Arbeitsplatte reinigen", "k"), S_("die Dusche putzen", "b"), S_("alte Zeitungen wegwerfen", "w"), S_("die Spülmaschine ausräumen", "k"), S_("das Waschbecken putzen", "b")] },
      mutter("mt", "Haushalt", [
        MW("der Haushalt", "🏠", "die Arbeit zu Hause", "کارهای خانه", "الأعمال المنزلية", "karên malê", "کاری ماڵ", "домашнє господарство", "домашнее хозяйство"),
        MW("aufräumen", "🧺", "alles an seinen Platz", "مرتب کردن", "يرتّب", "rêkxistin", "ڕێکخستن", "прибирати", "убирать"),
        MW("staubsaugen", "🧹", "mit dem Staubsauger", "جاروبرقی کشیدن", "يكنس بالمكنسة الكهربائية", "bi gêzîka elektrîkê paqij kirin", "گسک لێدان", "пилососити", "пылесосить"),
        MW("spülen", "🫧", "Geschirr waschen", "ظرف شستن", "يغسل الصحون", "firaq şuştin", "قاپ شوشتن", "мити посуд", "мыть посуду"),
        MW("gießen", "🪴", "Wasser für Pflanzen", "آب دادن (گیاه)", "يسقي", "av dan", "ئاو دان", "поливати", "поливать"),
        MW("wegbringen", "🗑️", "den Müll rausbringen", "بیرون بردن", "يُخرج (القمامة)", "derxistin", "بردنە دەرەوە", "виносити", "выносить"),
        MW("die Küche", "🍳", "Hier kocht man.", "آشپزخانه", "المطبخ", "metbex", "چێشتخانە", "кухня", "кухня"),
        MW("putzen", "🧽", "sauber machen", "تمیز کردن", "يُنظِّف", "paqij kirin", "پاککردنەوە", "прибирати", "чистить")])
    ] },
  { id: "plan", icon: "🧹", titel: "Zusatztext: Der Putzplan", minuten: 10,
    tafel: [{ titel: "🧹 Der Putzplan der WG", html: `<p>Mina, Jonas und Karim haben einen Putzplan. Lies ihn am Handy.</p><div class="bsp">Wer ist am Montag mit Kochen dran? – Jonas ist dran.</div>` }],
    aufgaben: [
      { id: "p1", typ: "wahl", titel: "Wer ist dran?", anleitung: "Lies den Putzplan. Tippe die richtige Antwort.", textTitel: "Putzplan der WG", text: PUTZPLAN,
        items: [W("Wer bringt am Montag den Müll weg?", ["Mina", "Jonas", "Karim"]), W("Was macht Karim am Mittwoch?", ["Er kauft ein.", "Er saugt Staub.", "Er putzt das Bad."]),
          W("Wer gießt am Samstag die Pflanzen?", ["Jonas", "Mina", "Karim"]), W("Jonas kocht am Montag. Was muss er NICHT machen?", ["spülen", "kochen", "einkaufen"]),
          W("Bis wann muss der Müll weg?", ["bis 20 Uhr", "bis 12 Uhr", "bis Samstag"]), W("Was macht man, wenn man nicht kann?", ["mit jemandem tauschen und Bescheid sagen", "nichts", "den Plan wegwerfen"])] },
      { id: "p2", typ: "bauen", zeilen: true, titel: "Ordne den Chat: Tauschen", anleitung: "Mina will tauschen. Bring den Chat in die richtige Reihenfolge.", textTitel: "Putzplan der WG", text: PUTZPLAN,
        items: [B_(TAUSCH, null, "", "Mina schreibt Jonas.")] }
    ] },
  { id: "partner", icon: "🗣️", titel: "Sprechen zu zweit: Wer ist dran?", minuten: 8,
    tafel: [{ titel: "🗣️ Aufgaben verteilen", html: `<p>Ihr wohnt zusammen. Verteilt die Aufgaben!</p><div class="bsp">Wer ist heute dran mit Staubsaugen? – Du bist dran. – Ich? Ich mache das nicht so gern. Aber ich kann …</div>` }],
    aufgaben: [{ id: "i", typ: "partner", minuten: 7, titel: "Wer ist dran?", anleitung: "A fragt: Wer ist dran? B antwortet und macht einen Vorschlag. Dann tauschen.",
      karten: [
        KX("Staubsaugen 🧹", "Frag: Wer ist heute mit Staubsaugen dran?", ["Wer ist heute mit Staubsaugen dran?"], "Sag: Das mache ich nicht so gern. Mach einen Vorschlag.", ["Ich mache das nicht so gern.", "Aber ich kann den Müll wegbringen."]),
        KX("Kochen 🍳", "Frag: Wer kocht heute?", ["Wer kocht heute?", "Kannst du heute kochen?"], "Sag ja oder nein – mit weil.", ["Ja, gern, weil ich gern koche.", "Nein, weil ich keine Zeit habe."]),
        KX("Einkaufen 🛒", "Frag: Wer kauft am Samstag ein?", ["Wer kauft am Samstag ein?"], "Antworte und frag zurück.", ["Ich kaufe ein. Und wer gießt die Pflanzen?"]),
        KX("Bad putzen 🛁", "Frag: Wer putzt diese Woche das Bad?", ["Wer putzt diese Woche das Bad?"], "Schlag einen Tausch vor.", ["Ich putze das Bad, aber dann spülst du."])] }] }
]);

/* =====================================================================
   ✓ · Abschluss: Spiele & Test
   ===================================================================== */
punkt("✓", "Abschluss: Spiele & Test", [
  { id: "test", icon: "🏅", titel: "Wortschatz-Test: Lektion 2", minuten: 8,
    tafel: [{ titel: "🏅 Wortschatz-Test", html: `<p>20 Wörter aus der ganzen Lektion – 4 Runden. Ohne Fehler? Dann bist du Wortschatz-Profi!</p>` }],
    aufgaben: [{ id: "wt", typ: "paare", rennen: true, titel: "🏁 Wortschatz-Test: Lektion 2", anleitung: "Wettlauf! Tippe links ein Wort, dann rechts die passende Erklärung. 4 Runden.",
      items: [
        { t: "Runde 1 · Möbel", p: [["die Matratze", "🛏️ Sie liegt im Bett."], ["der Vorhang", "🪟 Er hängt am Fenster."], ["der Teppich", "🟥 Er liegt auf dem Boden."], ["das Besteck", "🍴 Messer, Gabel, Löffel"], ["der Umzug", "🚚 in eine neue Wohnung ziehen"]] },
        { t: "Runde 2 · Wohnen", p: [["die WG", "🏠 Junge Leute wohnen zusammen."], ["die Miete", "💶 Geld für die Wohnung"], ["der Vermieter", "🔑 Ihm gehört die Wohnung."], ["der Mitbewohner", "🧑‍🤝‍🧑 Er wohnt mit mir."], ["die Nähe", "📍 nicht weit weg"]] },
        { t: "Runde 3 · Kaufen", p: [["das Schnäppchen", "🤑 sehr billig"], ["gebraucht", "♻️ nicht neu"], ["verhandeln", "💬 über den Preis sprechen"], ["der Versand", "📦 Die Post bringt es."], ["einverstanden", "🤝 „Okay, ja!“"]] },
        { t: "Runde 4 · Haushalt", p: [["gießen", "🪴💧 Wasser für Pflanzen"], ["spülen", "🍽️🫧 Geschirr waschen"], ["wegbringen", "🗑️ den Müll rausbringen"], ["aufräumen", "🧺 alles an seinen Platz"], ["dran sein", "👉 „Jetzt bist du an der Reihe!“"]] }] }] },
  { id: "mio", icon: "💰", titel: "Wer wird Millionär? Lektion 2", minuten: 10,
    tafel: [{ titel: "💰 Wer wird Millionär?", html: `<p>10 Fragen – von 50 € bis zu <b>1 Million</b>. Ein Fehler – raus (du rätst weiter mit). Jede Person hat <b>einen 50:50-Joker</b>.</p>` }],
    aufgaben: [{ id: "m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Millionär? Lektion 2", anleitung: "Lies die Frage und tippe. Ein Fehler – raus! Du hast einen 50:50-Joker.",
      items: [
        { f: "Worauf schläft man?", o: ["auf der Matratze", "auf dem Vorhang", "auf dem Besteck", "auf dem Karton"] },
        { f: "Was hängt am Fenster?", o: ["der Vorhang", "der Teppich", "die Matratze", "der Staubsauger"] },
        { f: "Ich ziehe in eine WG, weil ich nicht allein wohnen ___.", o: ["will", "wollen", "willst", "gewollt"] },
        { f: "Wo ist die Katze? – Unter ___ Bett.", o: ["dem", "den", "das", "der"] },
        { f: "Die Lampe ___ an der Decke.", o: ["hängt", "liegt", "steht", "sitzt"] },
        { f: "Wohin legst du den Teppich? – Auf ___ Boden.", o: ["den", "dem", "der", "das"] },
        { f: "Er hängt den Vorhang ___ Fenster.", o: ["ans", "am", "an der", "an dem"] },
        { f: "„Nur 5 Euro – fast neu!“ Das ist ein …", o: ["Schnäppchen", "Gebot", "Versand", "Material"] },
        { f: "Wer ist heute mit Staubsaugen ___?", o: ["dran", "drin", "darauf", "dabei"] },
        { f: "Welcher Satz ist richtig?", o: ["Ich stelle die Vase ins Regal.", "Ich stelle die Vase im Regal.", "Ich stehe die Vase ins Regal.", "Die Vase stellt im Regal."] }
      ] }] },
  { id: "jeo", icon: "🏆", titel: "Grammatik-Jeopardy: Lektion 2", minuten: 30,
    tafel: [{ titel: "🏆 Grammatik-Jeopardy", html: `<p>Die große Show mit Glücksrad: Sätze bauen, Wörter bauen, zuordnen, ordnen. <b>Alle antworten mit</b> – wer richtig liegt, kann Punkte klauen!</p>
      <p><a class="btn acc" href="grammatik-jeopardy.html?show=1&neu=1&lek=l2" target="_blank">▶ Jeopardy-Show öffnen</a></p><p class="klein">Öffnet sich in einem neuen Fenster – die Kategorien zu Lektion 2 sind schon gewählt.</p>` }], aufgaben: [] },
  { id: "duell", icon: "⚔️", titel: "Duell 1 gegen 1 (am Platz)", minuten: 10, tafel: [], aufgaben: [] },
  { id: "quiz", icon: "❤️", titel: "Wer überlebt? Lektion 2", minuten: 8,
    tafel: [{ titel: "❤️ Wer überlebt?", html: `<p>12 Fragen aus der ganzen Lektion. 3 Leben!</p>` }],
    aufgaben: [{ id: "q", typ: "quiz", leben: 3, titel: "❤️ Wer überlebt? Lektion 2", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
      items: [
        { f: "___ Couch", o: ["die", "der", "das", "den"] },
        { f: "Laura zieht um, weil der Vermieter die Miete erhöht ___.", o: ["hat", "ist", "haben", "wird"] },
        { f: "Die Katze sitzt zwischen ___ Kartons.", o: ["den", "dem", "der", "die"] },
        { f: "Das Werkzeug ___ auf dem Boden.", o: ["liegt", "legt", "stellt", "hängt"] },
        { f: "Sie ___ den Hund aufs Bett.", o: ["setzt", "sitzt", "liegt", "steht"] },
        { f: "Wir bringen die Kisten in ___ Keller.", o: ["den", "dem", "der", "das"] },
        { f: "Welches Material? Ein Regal aus …", o: ["Holz", "Wasser", "Luft", "Feuer"] },
        { f: "„Mehr kann ich nicht bezahlen.“ Wer sagt das?", o: ["der Käufer", "der Verkäufer", "der Vermieter", "der Mitbewohner"] },
        { f: "Was macht man mit den Pflanzen?", o: ["gießen", "spülen", "staubsaugen", "wegwerfen"] },
        { f: "Mein Zimmer gefällt mir, weil es hell ___.", o: ["ist", "hat", "sind", "sein"] },
        { f: "Wo? – ___ Fenster steht ein Schreibtisch.", o: ["Am", "Ans", "An die", "An den"] },
        { f: "Wer ist heute mit Kochen dran? – ___ bist dran!", o: ["Du", "Dich", "Dir", "Dein"] }
      ] }] }
]);

/* Duell im Abschluss: Fragen aus allen Lücken-Sätzen („___“) der Lektion */
const pool = [];
L2.bloecke.filter(B => !B.id.startsWith("px-")).forEach(B => B.aufgaben.forEach(A => { if (A.typ === "wahl") A.items.forEach(it => { if (it.f.includes("___")) pool.push({ f: it.f, o: it.o.slice(), tipp: it.tipp || "" }); }); }));
const du = L2.bloecke.find(B => B.id === "px-duell");
du.tafel = [window.DUELL_TAFEL || { titel: "⚔️ Duell: 1 gegen 1", html: `<ol class="schritte"><li>Ich ziehe <b>zwei Namen</b>. Die beiden <b>stehen kurz auf</b>.</li><li>Alle sehen dieselbe Frage und tippen mit.</li><li>Ich löse auf. Die zwei lesen den richtigen Satz laut vor.</li></ol>` }];
du.aufgaben = [{ id: "px-duell-d0", typ: "duell", minuten: 10, titel: "Duell: Lektion 2", fragen: 3, pool, anleitung: "Zwei stehen kurz auf und beantworten 3 Fragen. Alle anderen raten am Platz mit." }];
L2.minuten = L2.bloecke.reduce((a, b) => a + b.minuten, 0);
})();
