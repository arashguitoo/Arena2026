/* =========================================================
   BEGLEITLEKTION · Buch A2.1 · Lektion 3 „Arbeit und Freizeit“
   EIN Plan („a2l3“), gegliedert nach den Punkten 1–8 im Buch + Abschluss.
   Pro Punkt: Lernwortschatz (mit 🌍 Muttersprache zum Freischalten), Grammatik-Folien
   mit Erklärung in 6 Sprachen (F.mutter: dass · modalpraet · termine), Aufgaben mit dem Buch,
   eigene Zusatztexte und Live-Challenges (Wettlauf, Leben, Millionär, Jeopardy, Duell, Theater).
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
const RF = [{ k: "r", t: "✅ richtig" }, { k: "f", t: "❌ falsch" }];
const THEATER_TAFEL = chips => ({ titel: "🎭 Theater zu dritt: So geht es", html: `<p>Ihr arbeitet in Gruppen zu dritt – <b>am Platz</b>. Jede Gruppe hat eine Szene. Am Handy seht ihr eure Rolle.</p>
  <ol class="schritte"><li><b>Schritt 1 · Lücken (4 Min.):</b> Lies deine Sätze. Wähle die richtigen Wörter.</li><li><b>Schritt 2 · Üben (6 Min.):</b> Lest den Dialog zusammen – <b>zweimal</b>.</li><li><b>Schritt 3 · Vorspielen:</b> Wer möchte, spielt vor der Klasse.</li></ol>
  <div class="chips">${chips.map(c => `<span>${c}</span>`).join("")}</div>` });
const mutter = (id, titel, woerter) => ({ id, typ: "paare", frei: true, titel: "🌍 Wörter in deiner Sprache: " + titel, proRunde: 4,
  anleitung: "Tippe links das deutsche Wort. Tippe dann rechts das Wort in deiner Sprache.", woerter });
const BUCH = (punkt, was) => ({ titel: `📖 Buch, Punkt ${punkt}`, html: `<ol class="schritte">${was.map(w => `<li>${w}</li>`).join("")}</ol>` });

const L3 = { id: "a2l3", titel: "Lektion 3: Arbeit und Freizeit", kurz: "L3", untertitel: "Buch A2.1 · Lektion 3 „Arbeit und Freizeit“ · Punkte 1–8",
  buch: "A2.1", lektion: 3, lektionTitel: "Arbeit und Freizeit", seiten: "S. 50–57", nurLive: "Theater, Blitzrunden, Sprechen zu zweit und Duell machen wir zusammen im Kurs.",
  text: "8 Punkte wie im Buch · Arbeit, Freizeit-ABC, Neues aus der Firma, dass-Sätze, Termine (ab/bis), wollte/musste/konnte/durfte, Freizeitangebote, Sportverein · Wettlauf, Leben, Millionär, Jeopardy",
  bloecke: [], abschnitte: [] };
window.UNTERRICHT_PLAENE[L3.id] = L3; window.BEGLEIT.push(L3);
const punkt = (nr, titel, bloecke) => { bloecke.forEach(B => { B.id = `p${nr === "✓" ? "x" : nr}-${B.id}`; B.titel = `${nr} · ${B.titel}`; B.aufgaben.forEach(A => { A.id = `${B.id}-${A.id}`; }); });
  L3.bloecke.push(...bloecke); L3.abschnitte.push({ nr, titel: nr === "✓" ? titel : `${nr} ${titel}`, text: "", bloecke: bloecke.map(B => B.id) }); };

/* =====================================================================
   1 · Arbeit
   ===================================================================== */
const JOBS = `<p><b>Drei Menschen – drei Arbeitstage</b></p>
  <p><b>Aysel (24), Pflegerin:</b> Ich arbeite im Altenheim in Plön. Ich habe Schichtdienst: Mal arbeite ich früh von 6 bis 14 Uhr, mal spät von 14 bis 22 Uhr. Die Arbeit ist anstrengend, aber ich helfe gern Menschen.</p>
  <p><b>Jonas (31), Mechaniker:</b> Ich arbeite in einer Werkstatt. Ich repariere Autos. Ich arbeite Vollzeit, 40 Stunden pro Woche. Manchmal mache ich Überstunden, weil viele Kunden warten.</p>
  <p><b>Mina (19), Verkäuferin:</b> Ich arbeite Teilzeit in einer Bäckerei – nur vormittags. Am Nachmittag gehe ich zur Berufsschule. Ich verdiene nicht viel, aber meine Kolleginnen sind supernett.</p>`;
punkt(1, "Arbeit", [
  { id: "start", icon: "💼", titel: "Start: Arbeit und Freizeit", minuten: 4,
    tafel: [
      { titel: "Lektion 3: Arbeit und Freizeit", html: `<p>In dieser Lektion lernen wir:</p><div class="chips"><span>💼 über Arbeit sprechen</span><span>🎨 Freizeit und Hobbys</span><span>📰 Neuigkeiten erzählen</span><span>💬 Hast du gehört, dass …?</span><span>📅 Termine: ab, bis, von … bis</span><span>⏪ wollte, musste, konnte, durfte</span><span>🎟️ Freizeitangebote</span><span>⚽ einen Sportverein suchen</span></div>` },
      { titel: "🎤 Blitzrunde: Arbeit", html: `<p>Ich ziehe eine Person. Sie antwortet mit einem ganzen Satz.</p><div class="bsp">Ich möchte Mechaniker werden. · Meine Mutter arbeitet im Krankenhaus.</div>` }],
    aufgaben: [{ id: "s1", typ: "sprechen", titel: "Blitzrunde: Arbeit", minuten: 3, anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
      saetze: ["Was möchtest du später arbeiten?", "Wo arbeitet jemand aus deiner Familie?", "Hast du schon ein Praktikum gemacht? Wo?", "Möchtest du lieber drinnen oder draußen arbeiten?", "Was ist für dich wichtig bei der Arbeit?", "Welcher Beruf ist sehr anstrengend?"] }] },
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Arbeit", minuten: 14,
    tafel: [{ titel: "🔤 Wichtige Wörter (1)", html: wl([["der Beruf, -e", "Was ist dein Beruf?"], ["der Arbeitsplatz, -plätze", "Mein Arbeitsplatz ist im Büro."], ["die Arbeitszeit, -en", "Meine Arbeitszeit: 8 bis 16 Uhr."], ["Vollzeit ↔ Teilzeit", "Ich arbeite Teilzeit, nur vormittags."], ["die Schicht, -en · der Schichtdienst", "Heute habe ich Spätschicht."], ["die Überstunde, -n", "Ich mache oft Überstunden."], ["verdienen · der Lohn, Löhne", "Er verdient gut."], ["der Kunde, -n / die Kundin, -nen", "Die Kunden warten."], ["die Werkstatt, -stätten", "Er repariert Autos in der Werkstatt."], ["anstrengend", "Die Arbeit ist anstrengend."], ["drinnen ↔ draußen", "Ich arbeite gern draußen."]]) + `<p class="hinweis">Nomen immer mit Artikel und Plural lernen!</p>` }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [
          { t: "Runde 1", p: [["der Beruf", "👩‍🔧 Das lernt man in der Ausbildung."], ["Vollzeit", "🕗 ungefähr 40 Stunden pro Woche"], ["Teilzeit", "🕙 nur ein paar Stunden am Tag"], ["die Schicht", "🌙 früh, spät oder in der Nacht arbeiten"], ["die Überstunde", "⏰ länger arbeiten als geplant"]] },
          { t: "Runde 2", p: [["verdienen", "💶 Geld für die Arbeit bekommen"], ["der Kunde", "🛒 Er kauft etwas oder braucht Hilfe."], ["die Werkstatt", "🔧 Hier repariert man Autos."], ["anstrengend", "😓 Danach ist man sehr müde."], ["draußen", "🌳 nicht im Haus"]] }] },
      { id: "w2", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: der, die oder das?", hilfe: "artikel", hinweis: "Lerne jedes Nomen mit Artikel!", anleitung: "Wettlauf! Tippe den richtigen Artikel – so schnell du kannst.",
        koerbe: DDD, items: [S_("Beruf", "der"), S_("Arbeitsplatz", "der"), S_("Arbeitszeit", "die"), S_("Schicht", "die"), S_("Überstunde", "die"), S_("Lohn", "der"), S_("Kunde", "der"), S_("Werkstatt", "die"), S_("Büro", "das"), S_("Krankenhaus", "das"), S_("Firma", "die"), S_("Team", "das")] },
      { id: "w3", typ: "bauen", titel: "Sätze bauen: Meine Arbeit", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["Ich", "arbeite", "Teilzeit", "in", "einer", "Bäckerei"]), B_(["Heute", "habe", "ich", "Spätschicht"], ["heute habe ich spätschicht", "ich habe heute spätschicht"]),
          B_(["Er", "repariert", "Autos", "in", "der", "Werkstatt"], ["er repariert autos in der werkstatt", "er repariert in der werkstatt autos"]), B_(["Meine", "Arbeit", "ist", "sehr", "anstrengend"]), B_(["Was", "ist", "dein", "Beruf"], null, "?")] },
      mutter("mt", "Arbeit", [
        MW("der Beruf", "👩‍🔧", "Das lernt man.", "شغل / حرفه", "المهنة", "pîşe", "پیشە", "професія", "профессия"),
        MW("der Arbeitsplatz", "🏢", "Hier arbeitet man.", "محل کار", "مكان العمل", "cihê kar", "شوێنی کار", "робоче місце", "рабочее место"),
        MW("die Arbeitszeit", "🕗", "von 8 bis 16 Uhr", "ساعات کاری", "ساعات العمل", "dema kar", "کاتی کار", "робочий час", "рабочее время"),
        MW("die Teilzeit", "🕙", "nur ein paar Stunden", "پاره‌وقت", "دوام جزئي", "nîvdem", "نیوەکات", "неповний робочий день", "неполный рабочий день"),
        MW("die Schicht", "🌙", "früh / spät / nachts", "شیفت", "المناوبة", "şift", "شەفت", "зміна", "смена"),
        MW("verdienen", "💶", "Geld bekommen", "درآمد داشتن", "يكسب (المال)", "qezenc kirin", "پارە پەیداکردن", "заробляти", "зарабатывать"),
        MW("der Kunde", "🛒", "Er kauft etwas.", "مشتری", "الزبون", "mişterî", "موشتەری", "клієнт", "клиент"),
        MW("die Werkstatt", "🔧", "Hier repariert man.", "کارگاه / تعمیرگاه", "الورشة", "atolye", "کارگە", "майстерня", "мастерская"),
        MW("anstrengend", "😓", "Danach ist man müde.", "خسته‌کننده / سخت", "مُتعِب", "westiner", "ماندووکەر", "виснажливий", "утомительный")])
    ] },
  { id: "lesen", icon: "📖", titel: "Zusatztext: Drei Arbeitstage", minuten: 9,
    tafel: [{ titel: "📖 Drei Menschen – drei Arbeitstage", html: `<p>Aysel, Jonas und Mina erzählen von ihrer Arbeit. Lies den Text am Handy.</p><p class="hinweis">Tipp: Erst die Frage lesen – dann im Text suchen.</p>` }],
    aufgaben: [
      { id: "l1", typ: "paare", titel: "Wer ist das?", anleitung: "Lies den Text. Tippe links den Satz. Tippe dann rechts die Person.", textTitel: "Text: Drei Arbeitstage", text: JOBS,
        items: [{ t: "Wer sagt das?", p: [["„Ich repariere Autos.“", "🔧 Jonas"], ["„Ich gehe nachmittags zur Berufsschule.“", "🥐 Mina"], ["„Ich arbeite im Altenheim.“", "🧓 Aysel"]] },
          { t: "Noch einmal: Wer?", p: [["„Ich arbeite 40 Stunden pro Woche.“", "🔧 Jonas"], ["„Ich habe Schichtdienst.“", "🧓 Aysel"], ["„Ich arbeite nur vormittags.“", "🥐 Mina"]] }] },
      { id: "l2", typ: "sortieren", titel: "Richtig oder falsch?", anleitung: "Lies den Text noch einmal. Ist der Satz richtig oder falsch?", textTitel: "Text: Drei Arbeitstage", text: JOBS,
        hinweis: "Such die Stelle im Text!", koerbe: RF,
        items: [S_("Aysels Frühschicht beginnt um 6 Uhr.", "r"), S_("Aysel findet ihre Arbeit leicht.", "f", "Sie ist anstrengend."), S_("Jonas arbeitet Teilzeit.", "f", "Er arbeitet Vollzeit."), S_("Jonas macht manchmal Überstunden.", "r"),
          S_("Mina verdient sehr viel Geld.", "f", "Sie verdient nicht viel."), S_("Minas Kolleginnen sind nett.", "r")] }
    ] }
]);

/* =====================================================================
   2 · Das Freizeit-ABC
   ===================================================================== */
punkt(2, "Das Freizeit-ABC", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Freizeit", minuten: 12,
    tafel: [{ titel: "🔤 Wichtige Wörter (2)", html: wl([["die Freizeit (Sg.)", "In meiner Freizeit spiele ich Fußball."], ["das Hobby, -s", "Mein Hobby ist Zeichnen."], ["angeln", "Am See kann man angeln."], ["basteln", "Wir basteln Karten."], ["wandern", "Am Sonntag wandern wir."], ["zeichnen · malen", "Ich zeichne gern Tiere."], ["tanzen · singen", "Sie tanzt gern."], ["sich treffen (mit)", "Ich treffe mich mit Freunden."], ["faulenzen", "Am Wochenende faulenze ich."], ["ins Fitnessstudio gehen", "Er geht zweimal pro Woche ins Fitnessstudio."], ["Spaß machen", "Tanzen macht mir Spaß."]]) + `<div class="bsp">Was machst du in deiner Freizeit? – Ich … gern. · … macht mir Spaß. · … finde ich langweilig.</div>` }],
    aufgaben: [
      { id: "w1", typ: "paare", rennen: true, titel: "🏁 Wettlauf: Freizeit-Bilder", anleitung: "Wettlauf! Welches Bild passt? So schnell du kannst!",
        items: [{ t: "Runde 1", p: [["angeln", "🎣"], ["basteln", "✂️📄"], ["wandern", "🥾⛰️"], ["zeichnen", "✏️🖼️"], ["tanzen", "💃"]] },
          { t: "Runde 2", p: [["faulenzen", "🛋️😴"], ["sich treffen", "👋🧑‍🤝‍🧑"], ["ins Fitnessstudio gehen", "🏋️"], ["Musik machen", "🎸"], ["Computerspiele spielen", "🎮"]] }] },
      { id: "w2", typ: "sortieren", titel: "Drinnen oder draußen?", anleitung: "Wo macht man das meistens? Tippe drinnen oder draußen.",
        koerbe: [{ k: "d", t: "🏠 drinnen" }, { k: "o", t: "🌳 draußen" }],
        items: [S_("angeln", "o"), S_("basteln", "d"), S_("wandern", "o"), S_("Computerspiele spielen", "d"), S_("Rad fahren", "o"), S_("ins Fitnessstudio gehen", "d"), S_("joggen im Park", "o"), S_("ein Buch lesen auf dem Sofa", "d")] },
      { id: "w3", typ: "bauen", titel: "Sätze bauen: Meine Freizeit", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["In", "meiner", "Freizeit", "spiele", "ich", "Fußball"], ["in meiner freizeit spiele ich fußball", "ich spiele in meiner freizeit fußball"]), B_(["Tanzen", "macht", "mir", "Spaß"], ["tanzen macht mir spaß", "mir macht tanzen spaß"]),
          B_(["Am", "Wochenende", "treffe", "ich", "mich", "mit", "Freunden"], ["am wochenende treffe ich mich mit freunden", "ich treffe mich am wochenende mit freunden"]), B_(["Was", "machst", "du", "in", "deiner", "Freizeit"], null, "?")] },
      mutter("mt", "Freizeit", [
        MW("die Freizeit", "🕶️", "keine Arbeit, keine Schule", "اوقات فراغت", "وقت الفراغ", "dema vala", "کاتی بەتاڵ", "вільний час", "свободное время"),
        MW("das Hobby", "🎨", "Das mache ich gern.", "سرگرمی", "الهواية", "hobî", "خولیا", "хобі", "хобби"),
        MW("angeln", "🎣", "Fische fangen", "ماهیگیری کردن", "يصطاد السمك", "masî girtin", "ماسی گرتن", "рибалити", "рыбачить"),
        MW("basteln", "✂️", "mit Papier etwas machen", "کاردستی ساختن", "يصنع أشغالاً يدوية", "destkarî çêkirin", "دەستکاری دروستکردن", "майструвати", "мастерить"),
        MW("wandern", "🥾", "lange zu Fuß gehen", "پیاده‌روی در طبیعت", "يتنزّه سيراً على الأقدام", "meşa xwezayê kirin", "گەشتی پیادە کردن", "ходити в похід", "ходить в поход"),
        MW("zeichnen", "✏️", "ein Bild mit dem Stift", "طراحی کردن / نقاشی کشیدن", "يرسم", "xêz kirin", "وێنە کێشان", "малювати", "рисовать"),
        MW("sich treffen", "👋", "Freunde sehen", "همدیگر را دیدن", "يلتقي", "hev dîtin", "یەکتر بینین", "зустрічатися", "встречаться"),
        MW("faulenzen", "😴", "nichts tun", "تنبلی کردن / استراحت کردن", "يتكاسل / يرتاح", "tembelî kirin", "تەمبەڵی کردن", "ледарювати", "бездельничать"),
        MW("tanzen", "💃", "zur Musik bewegen", "رقصیدن", "يرقص", "dans kirin", "سەما کردن", "танцювати", "танцевать")])
    ] },
  { id: "buch", icon: "📖", titel: "Mit dem Buch: Unser Freizeit-ABC", minuten: 10,
    tafel: [BUCH("2", ["Schau im Buch das Freizeit-ABC an (Punkt 2).", "Jede Person sucht <b>drei</b> Hobbys: Was machst du gern? Was nie?", "Dann Blitzrunde: Ich ziehe Namen."]),
      { titel: "🔤 Unser Klassen-Freizeit-ABC", html: `<p>Wer findet für einen Buchstaben ein Hobby? Ich schreibe an die Tafel.</p><div class="chips"><span>A · angeln</span><span>B · basteln</span><span>C · …</span><span>D · …</span><span>…</span><span>Z · zeichnen</span></div>` }],
    aufgaben: [{ id: "s", typ: "sprechen", minuten: 6, titel: "Blitzrunde: Was machst du gern?", anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
      saetze: ["Was machst du in deiner Freizeit?", "Was macht dir Spaß?", "Was findest du langweilig?", "Was machst du am Wochenende?", "Was hast du als Kind gern gemacht?", "Welches Hobby möchtest du ausprobieren?", "Mit wem triffst du dich gern?"] }] },
  { id: "umfrage", icon: "📊", titel: "Zusatztext: Freizeit-Umfrage", minuten: 8,
    tafel: [{ titel: "📊 Freizeit-Umfrage in der Klasse 9b", html: `<p>Die Klasse 9b hat eine Umfrage gemacht. Lies das Ergebnis am Handy.</p>` }],
    aufgaben: [
      { id: "u1", typ: "sortieren", titel: "Umfrage: Richtig oder falsch?", anleitung: "Lies die Umfrage. Ist der Satz richtig oder falsch?", textTitel: "Umfrage: Was machst du in deiner Freizeit? (24 Schüler)",
        text: `<table><tr><th>Hobby</th><th>Personen</th></tr><tr><td>🎮 Computerspiele spielen</td><td>15</td></tr><tr><td>👋 sich mit Freunden treffen</td><td>14</td></tr><tr><td>⚽ Fußball spielen</td><td>9</td></tr><tr><td>🏋️ ins Fitnessstudio gehen</td><td>6</td></tr><tr><td>✏️ zeichnen</td><td>4</td></tr><tr><td>🎣 angeln</td><td>2</td></tr></table><p>Lehrer Herr Kaya: „Ich finde gut, dass viele Schüler Sport machen. Aber nur zwei Personen lesen gern – schade!“</p>`,
        koerbe: RF, hinweis: "Schau genau auf die Zahlen!",
        items: [S_("Die meisten spielen gern Computerspiele.", "r"), S_("Neun Schüler spielen Fußball.", "r"), S_("Mehr Schüler zeichnen als angeln.", "r"), S_("Zehn Schüler gehen ins Fitnessstudio.", "f", "Es sind 6."), S_("Herr Kaya findet Sport gut.", "r"), S_("Viele Schüler lesen gern.", "f", "Nur zwei.")] }
    ] }
]);

/* =====================================================================
   3 · Neues aus der Firma
   ===================================================================== */
const NEWS = `<p><b>📰 Nordlicht-News – die Zeitung für unsere Mitarbeiter</b></p>
  <p><b>Neu im Team:</b> Seit dem 1. März arbeitet Herr Demir in der Abteilung Verkauf. Er kommt aus Kiel und hat vorher in einem Autohaus gearbeitet. Herzlich willkommen!</p>
  <p><b>Abschied:</b> Frau Lange aus der Buchhaltung geht im Mai in Rente. Sie hat 35 Jahre bei uns gearbeitet. Wir feiern am 28. April in der Kantine.</p>
  <p><b>Gute Nachricht:</b> Unsere Kollegin Sara hat ihre Prüfung bestanden. Ab Juni ist sie Teamleiterin!</p>
  <p><b>Betriebsausflug:</b> Am 14. Juni fahren wir alle zusammen an die Ostsee. Bitte meldet euch bis zum 31. Mai bei Frau Ahmadi an.</p>
  <p><b>Leider:</b> Die Kantine ist im Juli geschlossen, weil sie renoviert wird.</p>`;
punkt(3, "Neues aus der Firma", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: In der Firma", minuten: 10,
    tafel: [{ titel: "🔤 Wichtige Wörter (3)", html: wl([["die Abteilung, -en", "Er arbeitet in der Abteilung Verkauf."], ["der Mitarbeiter, - / die Mitarbeiterin, -nen", "Die Firma hat 80 Mitarbeiter."], ["die Stelle, -n", "Sie hat eine neue Stelle."], ["der Vertrag, Verträge", "Ich habe den Vertrag unterschrieben."], ["kündigen", "Er hat gekündigt."], ["in Rente gehen", "Frau Lange geht in Rente."], ["die Besprechung, -en", "Um 10 Uhr haben wir eine Besprechung."], ["das Projekt, -e", "ein neues Projekt anfangen"], ["der Betriebsausflug, -flüge", "Der Betriebsausflug geht an die Ostsee."], ["die Neuigkeit, -en", "Ich habe eine Neuigkeit!"]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["in Rente gehen", "👵 Man arbeitet nicht mehr – man ist alt."], ["kündigen", "✋ „Ich höre bei der Firma auf.“"], ["der Vertrag", "📝 Papier: Lohn, Arbeitszeit, Urlaub"], ["die Besprechung", "🗣️ Kollegen sprechen über die Arbeit."], ["die Abteilung", "🏢 ein Teil von der Firma"]] },
          { t: "Runde 2", p: [["der Betriebsausflug", "🚌 Alle Kollegen machen zusammen eine Reise."], ["die Neuigkeit", "📰 Das ist neu – das weiß man noch nicht."], ["die Stelle", "💼 der Arbeitsplatz in einer Firma"], ["das Projekt", "📈 eine große Aufgabe mit Plan"], ["der Mitarbeiter", "🧑‍💼 Er arbeitet in der Firma."]] }] },
      { id: "w2", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: der, die oder das?", hilfe: "artikel", anleitung: "Wettlauf! Tippe den richtigen Artikel.", hinweis: "Lerne jedes Nomen mit Artikel!",
        koerbe: DDD, items: [S_("Abteilung", "die"), S_("Mitarbeiter", "der"), S_("Stelle", "die"), S_("Vertrag", "der"), S_("Besprechung", "die"), S_("Projekt", "das"), S_("Betriebsausflug", "der"), S_("Neuigkeit", "die"), S_("Kantine", "die"), S_("Personalbüro", "das")] },
      mutter("mt", "In der Firma", [
        MW("die Abteilung", "🏢", "ein Teil von der Firma", "بخش", "القسم", "beş", "بەش", "відділ", "отдел"),
        MW("die Stelle", "💼", "der Arbeitsplatz", "موقعیت شغلی", "الوظيفة", "kar (cihê kar)", "پۆستی کار", "посада", "должность"),
        MW("der Vertrag", "📝", "ein wichtiges Papier", "قرارداد", "العقد", "peyman", "گرێبەست", "договір", "договор"),
        MW("kündigen", "✋", "bei der Firma aufhören", "استعفا دادن", "يستقيل", "dev ji kar berdan", "واز لە کار هێنان", "звільнятися", "увольняться"),
        MW("in Rente gehen", "👵", "alt sein, nicht mehr arbeiten", "بازنشسته شدن", "يتقاعد", "teqawît bûn", "خانەنشین بوون", "виходити на пенсію", "выходить на пенсию"),
        MW("die Besprechung", "🗣️", "ein Treffen bei der Arbeit", "جلسه", "الاجتماع", "civîn", "کۆبوونەوە", "нарада", "совещание"),
        MW("das Projekt", "📈", "eine große Aufgabe", "پروژه", "المشروع", "proje", "پرۆژە", "проєкт", "проект"),
        MW("die Neuigkeit", "📰", "etwas Neues", "خبر تازه", "الخبر الجديد", "nûçe", "هەواڵی نوێ", "новина", "новость")])
    ] },
  { id: "buch", icon: "📖", titel: "Mit dem Buch: Adita und Alex", minuten: 8,
    tafel: [BUCH("3", ["Lies im Buch die Texte von <b>Adita</b> und <b>Alex</b> (Punkt 3).", "Unterstreiche: Was ist <b>neu</b> bei Adita? Was ist <b>neu</b> bei Alex?", "Erzähl deinem Nachbarn / deiner Nachbarin: <i>Adita …, Alex …</i>"])],
    aufgaben: [{ id: "s", typ: "sprechen", minuten: 5, titel: "Blitzrunde: Was ist neu?", anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
      saetze: ["Was ist neu bei Adita?", "Was ist neu bei Alex?", "Wer hat die bessere Neuigkeit? Warum?", "Was ist neu bei dir?", "Was ist neu in unserer Schule / in unserem Kurs?"] }] },
  { id: "news", icon: "📰", titel: "Zusatztext: Nordlicht-News", minuten: 10,
    tafel: [{ titel: "📰 Nordlicht-News", html: `<p>Die Firma Nordlicht in Plön hat eine Zeitung für die Mitarbeiter. Lies die Neuigkeiten am Handy.</p>` }],
    aufgaben: [
      { id: "n1", typ: "wahl", titel: "Fragen zu den Nordlicht-News", anleitung: "Lies den Text. Tippe die richtige Antwort.", textTitel: "Nordlicht-News", text: NEWS,
        items: [W("Wo arbeitet Herr Demir?", ["in der Abteilung Verkauf", "in der Buchhaltung", "in der Kantine"]), W("Was macht Frau Lange im Mai?", ["Sie geht in Rente.", "Sie wird Teamleiterin.", "Sie fährt an die Ostsee."]),
          W("Was ist ab Juni neu bei Sara?", ["Sie ist Teamleiterin.", "Sie arbeitet in Kiel.", "Sie hat gekündigt."]), W("Bis wann muss man sich für den Ausflug anmelden?", ["bis zum 31. Mai", "bis zum 14. Juni", "bis zum 28. April"])] },
      { id: "n2", typ: "sortieren", titel: "Gute oder schlechte Nachricht?", anleitung: "Wie findest du die Nachricht? Tippe 🙂 oder 🙁.", textTitel: "Nordlicht-News", text: NEWS,
        koerbe: [{ k: "g", t: "🙂 Toll!" }, { k: "s", t: "🙁 Wie schade!" }], hinweis: "Toll! = gute Nachricht · Wie schade! = schlechte Nachricht",
        items: [S_("Sara hat ihre Prüfung bestanden.", "g"), S_("Die Kantine ist im Juli geschlossen.", "s"), S_("Wir fahren zusammen an die Ostsee.", "g"), S_("Herr Demir ist neu im Team.", "g"), S_("Mein Kollege hat gekündigt. Ich vermisse ihn.", "s"), S_("Die Besprechung fällt aus – ich habe den ganzen Tag gewartet.", "s")] }
    ] }
]);

/* =====================================================================
   4 · Hast du gehört, dass …? (dass-Sätze · reagieren)
   ===================================================================== */
const KLATSCH = chat(["Lea", "Omid"], [[0, "Omid! Hast du schon gehört, dass Frau Lange in Rente geht? 😮"], [1, "Ja, ich weiß. Ich finde, dass sie eine tolle Kollegin ist. Wie schade!"], [0, "Und weißt du, dass Sara Teamleiterin wird?"], [1, "Wirklich? Das ist ja toll! Ich glaube, dass sie das sehr gut macht. 👍"],
  [0, "Aber hast du auch gehört, dass die Kantine im Juli zu ist?"], [1, "Oh nein! Wo essen wir dann? 😩"], [0, "Ich denke, dass wir Brötchen mitbringen müssen. 😅"], [1, "Na gut. Hauptsache, dass wir an die Ostsee fahren! 🌊"]]);
punkt(4, "Hast du gehört, dass …?", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Reagieren", minuten: 8,
    tafel: [{ titel: "🔤 Wichtige Wörter (4)", html: wl([["hören · Hast du gehört …?", "Hast du gehört, dass …?"], ["wissen · Weißt du …?", "Weißt du schon, dass …?"], ["glauben · denken", "Ich glaube, dass …"], ["finden", "Ich finde, dass …"], ["Toll! · Super! · Wie schön!", "😀 gute Nachricht"], ["Wie schade! · Oh nein!", "🙁 schlechte Nachricht"], ["Wirklich? · Echt?", "😮 Ich bin überrascht."], ["Herzlichen Glückwunsch!", "🎉 Du hast es geschafft!"], ["schrecklich", "Das ist ja schrecklich!"]]) }],
    aufgaben: [
      { id: "w1", typ: "sortieren", titel: "Was sagst du?", anleitung: "Gute oder schlechte Nachricht? Tippe die passende Reaktion.", hinweis: "gute Nachricht → Toll! · schlechte Nachricht → Wie schade!",
        koerbe: [{ k: "g", t: "😀 Toll! / Super!" }, { k: "s", t: "🙁 Wie schade! / Oh nein!" }],
        items: [S_("Ich habe den Führerschein bestanden!", "g"), S_("Mein Handy ist kaputt.", "s"), S_("Wir bekommen ein neues Fitnessstudio.", "g"), S_("Das Konzert fällt aus.", "s"), S_("Ich habe eine Stelle gefunden!", "g"), S_("Mein Freund zieht nach München.", "s"), S_("Morgen haben wir frei!", "g"), S_("Ich bin krank und kann nicht mitfahren.", "s")] },
      { id: "w2", typ: "paare", titel: "Nachricht und Reaktion", anleitung: "Tippe links die Nachricht. Tippe dann rechts die passende Reaktion.",
        items: [{ t: "Was passt?", p: [["Ich habe die Prüfung bestanden!", "Herzlichen Glückwunsch! 🎉"], ["Ich habe mir das Bein gebrochen.", "Oh nein, das ist ja schrecklich!"], ["Ich habe ein Kind bekommen!", "Wie schön! Wie heißt es?"], ["Der Ausflug fällt leider aus.", "Wie schade!"], ["Ali heiratet im Sommer!", "Wirklich? Echt toll!"]] }] },
      mutter("mt", "Reagieren", [
        MW("hören", "👂", "mit den Ohren", "شنیدن", "يسمع", "bihîstin", "بیستن", "чути", "слышать"),
        MW("wissen", "🧠", "Ich weiß es.", "دانستن", "يعرف", "zanîn", "زانین", "знати", "знать"),
        MW("glauben", "💭", "Ich denke, es ist so.", "فکر کردن / باور داشتن", "يعتقد", "bawer kirin", "باوەڕ کردن", "вважати", "думать / верить"),
        MW("finden", "👍", "meine Meinung", "به نظرم … است", "يرى (رأيي)", "bi min …", "پێم وایە", "вважати (думка)", "считать"),
        MW("Toll!", "😀", "sehr gut!", "عالی!", "رائع!", "Pir baş!", "نایاب!", "Чудово!", "Здорово!"),
        MW("Wie schade!", "🙁", "nicht gut", "حیف شد!", "يا للأسف!", "Mixabin!", "حەیف!", "Як шкода!", "Как жаль!"),
        MW("schrecklich", "😱", "sehr schlecht", "وحشتناک", "فظيع", "tirsnak", "ترسناک", "жахливо", "ужасно"),
        MW("Herzlichen Glückwunsch!", "🎉", "Du hast es geschafft!", "تبریک می‌گویم!", "مبروك!", "Pîroz be!", "پیرۆزە!", "Вітаю!", "Поздравляю!")])
    ] },
  { id: "dass", icon: "💬", titel: "dass-Sätze: Verb am Ende", minuten: 15,
    tafel: [
      { titel: "💬 dass … Verb am Ende!", mutter: "dass", html: `<table><tr><th>Hauptsatz</th><th></th><th></th><th>Verb · Ende</th></tr>
        <tr><td>Hast du gehört,</td><td class="rot"><b>dass</b></td><td>Frau Lange in Rente</td><td><b>geht</b>?</td></tr>
        <tr><td>Ich glaube,</td><td class="rot"><b>dass</b></td><td>Sara das sehr gut</td><td><b>macht</b>.</td></tr>
        <tr><td>Ich finde,</td><td class="rot"><b>dass</b></td><td>Wandern Spaß</td><td><b>macht</b>.</td></tr>
        <tr><td>Weißt du,</td><td class="rot"><b>dass</b></td><td>Alex in Wien</td><td><b>arbeitet</b>?</td></tr></table>
        <p class="hinweis">✏️ Komma vor <b>dass</b>! Das Verb geht ans Ende – genau wie bei <b>weil</b>.</p>` },
      { titel: "💬 So geht der Trick", mutter: "dass", html: `<ol class="schritte"><li>Satz: Alex <b>arbeitet</b> jetzt in Wien.</li><li>dass davor: … dass Alex <b>arbeitet</b> jetzt in Wien.</li><li>Verb nach hinten: … dass Alex jetzt in Wien <b>arbeitet</b>. ✅</li></ol>
        <div class="bsp">Trennbar? Wieder zusammen: Der Kurs fängt um 9 Uhr an. → …, dass der Kurs um 9 Uhr <b>anfängt</b>.</div>` }],
    aufgaben: [
      { id: "x1", typ: "sortieren", titel: "Steht das Verb richtig?", hilfe: "dass", anleitung: "Ist der dass-Satz richtig oder falsch?", hinweis: "Im dass-Satz steht das Verb ganz am Ende!", koerbe: RF,
        items: [S_("Ich glaube, dass er morgen kommt.", "r"), S_("Ich glaube, dass er kommt morgen.", "f"), S_("Hast du gehört, dass Mina eine Stelle hat?", "r"), S_("Ich finde, dass ist Yoga langweilig.", "f"), S_("Weißt du, dass das Konzert ausfällt?", "r"), S_("Ich denke, dass wir müssen Brötchen mitbringen.", "f")] },
      { id: "x2", typ: "bauen", titel: "Baue den dass-Satz", hilfe: "dass", anleitung: "Der Anfang steht schon da. Baue den Teil mit dass. Das Verb kommt ganz ans Ende!",
        items: [B_(["dass", "Alex", "jetzt", "in", "Wien", "arbeitet"], null, "?", "Hast du gehört, …"), B_(["dass", "Sara", "Teamleiterin", "wird"], null, ".", "Ich finde toll, …"),
          B_(["dass", "Wandern", "gesund", "ist"], null, ".", "Ich glaube, …"), B_(["dass", "die", "Kantine", "im", "Juli", "zu", "ist"], null, "?", "Weißt du schon, …"),
          B_(["dass", "der", "Kurs", "um", "9", "Uhr", "anfängt"], null, ".", "Ich weiß, …"), B_(["dass", "Frau", "Lange", "in", "Rente", "geht"], null, ".", "Es ist schade, …")] },
      { id: "x3", typ: "wahl", rennen: true, titel: "🏁 Wettlauf: Was steht am Ende?", hilfe: "dass", anleitung: "Wettlauf! Tippe das Wort für das Ende.",
        items: [W("Ich glaube, dass Omid heute keine Zeit ___.", ["hat", "haben", "habe"]), W("Hast du gehört, dass Lea ein Kind bekommen ___?", ["hat", "ist", "haben"]),
          W("Ich finde, dass Tanzen Spaß ___.", ["macht", "machen", "machst"]), W("Weißt du, dass der Bus um 8 Uhr ___?", ["abfährt", "fährt ab", "abfahren"]),
          W("Ich denke, dass wir morgen arbeiten ___.", ["müssen", "muss", "musst"]), W("Hast du gehört, dass Herr Demir aus Kiel ___?", ["kommt", "kommen", "kommst"])] }
    ] },
  { id: "chat", icon: "📱", titel: "Zusatztext: Hast du schon gehört?", minuten: 7,
    tafel: [{ titel: "📱 Lea und Omid chatten", html: `<p>Lea und Omid arbeiten bei Nordlicht. Lies den Chat am Handy. Achte auf <b>dass</b>!</p>` }],
    aufgaben: [
      { id: "c1", typ: "wahl", titel: "Fragen zum Chat", anleitung: "Lies den Chat. Tippe die richtige Antwort.", textTitel: "Chat: Lea und Omid", text: KLATSCH,
        items: [W("Wie findet Omid Frau Lange?", ["Sie ist eine tolle Kollegin.", "Sie ist zu streng.", "Er kennt sie nicht."]), W("Was glaubt Omid über Sara?", ["Sie macht das sehr gut.", "Sie hat keine Zeit.", "Sie geht in Rente."]),
          W("Warum ist Omid traurig? 😩", ["Die Kantine ist im Juli zu.", "Der Ausflug fällt aus.", "Er hat gekündigt."]), W("Was ist für Omid am wichtigsten?", ["dass sie an die Ostsee fahren", "dass er Brötchen hat", "dass Sara Chefin wird"])] },
      { id: "c2", typ: "bauen", zeilen: true, titel: "Ordne den Chat", anleitung: "Bring die Nachrichten in die richtige Reihenfolge.",
        items: [B_(["Hast du gehört, dass Jonas eine neue Stelle hat?", "Wirklich? Wo denn?", "In einer Werkstatt in Kiel.", "Toll! Ich finde, dass er das verdient hat.", "Ja, aber schade, dass er nicht mehr bei uns ist."], null, "", "Mina schreibt Ali.")] }
    ] },
  { id: "partner", icon: "🗣️", titel: "Sprechen zu zweit: Neuigkeiten", minuten: 8,
    tafel: [{ titel: "🗣️ Hast du gehört, dass …?", html: `<ol class="schritte"><li>Ihr arbeitet zu zweit – <b>am Platz</b>.</li><li>A erzählt eine Neuigkeit mit <b>dass</b>. B reagiert: Toll! / Wie schade! / Wirklich?</li><li>Dann „Nächste Karte“ – Rollen tauschen.</li></ol><div class="bsp">Hast du gehört, dass Ali heiratet? – Wirklich? Wie schön!</div>` }],
    aufgaben: [{ id: "i", typ: "partner", minuten: 7, titel: "Neuigkeiten erzählen", hilfe: "dass", anleitung: "A erzählt die Neuigkeit mit dass. B reagiert. Dann tauschen.",
      karten: [
        KX("Prüfung 🎓", "Erzähl: Mina hat die Prüfung bestanden.", ["Hast du gehört, dass Mina die Prüfung bestanden hat?"], "Reagiere – gute oder schlechte Nachricht?", ["Toll! Herzlichen Glückwunsch, Mina!"]),
        KX("Kantine 🍽️", "Erzähl: Die Kantine ist im Juli geschlossen.", ["Weißt du schon, dass die Kantine im Juli geschlossen ist?"], "Reagiere und frag weiter.", ["Oh nein! Wo essen wir dann?"]),
        KX("Neue Stelle 💼", "Erzähl: Jonas arbeitet jetzt in Kiel.", ["Hast du gehört, dass Jonas jetzt in Kiel arbeitet?"], "Reagiere mit: Ich finde, dass …", ["Wirklich? Ich finde, dass das super ist."]),
        KX("Ausflug 🚌", "Erzähl: Der Ausflug geht an die Ostsee.", ["Weißt du, dass der Ausflug an die Ostsee geht?"], "Reagiere mit: Ich glaube, dass …", ["Toll! Ich glaube, dass das Spaß macht."])] }] },
  { id: "mio", icon: "💰", titel: "Wer wird Millionär? dass", minuten: 8,
    tafel: [{ titel: "💰 Wer wird Millionär?", html: `<p>8 Fragen zu <b>dass</b>. Ein Fehler – und du bist raus. Jede Person hat <b>einen 50:50-Joker</b> am Handy.</p>` }],
    aufgaben: [{ id: "m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Millionär? dass-Sätze", anleitung: "Lies die Frage und tippe. Ein Fehler – raus! Du hast einen 50:50-Joker.",
      items: [
        { f: "Ich glaube, ___ er heute kommt.", o: ["dass", "weil", "und", "aber"] },
        { f: "Hast du gehört, dass Lea in Rente ___?", o: ["geht", "gehen", "gehst", "gegangen"] },
        { f: "Gute Nachricht! Was sagst du?", o: ["Toll!", "Wie schade!", "Oh nein!", "Schrecklich!"] },
        { f: "Was ist richtig? – „Ich finde, …“", o: ["… dass Wandern Spaß macht.", "… dass macht Wandern Spaß.", "… dass Wandern macht Spaß.", "… Wandern dass Spaß macht."] },
        { f: "Weißt du, dass der Kurs um 9 Uhr ___?", o: ["anfängt", "fängt an", "anfangen", "anfängst"] },
        { f: "Wo steht das Komma? „Ich weiß ___ dass du Zeit hast.“", o: ["vor dass", "nach dass", "am Ende", "kein Komma"] },
        { f: "Was ist richtig? – „Hast du gehört, …?“", o: ["… dass Ali eine Stelle gefunden hat", "… dass Ali hat eine Stelle gefunden", "… dass hat Ali eine Stelle gefunden", "… dass Ali eine Stelle hat gefunden"] },
        { f: "Was ist richtig? – „Ich denke, …“", o: ["… dass wir morgen arbeiten müssen.", "… dass wir müssen morgen arbeiten.", "… dass müssen wir morgen arbeiten.", "… dass wir morgen müssen arbeiten."] }
      ] }] }
]);

/* =====================================================================
   5 · Nach der Arbeit (Termine vereinbaren · ab, bis, von … bis)
   ===================================================================== */
const KAL = `<p><b>📅 Die Woche von Aysel und Omid</b></p>
  <table><tr><th></th><th>👩 Aysel</th><th>👨 Omid</th></tr>
  <tr><td>Montag</td><td>Frühschicht 6–14 Uhr · ab 16 Uhr Fitnessstudio</td><td>Deutschkurs 9–12 Uhr · Training 18–20 Uhr</td></tr>
  <tr><td>Dienstag</td><td>Spätschicht 14–22 Uhr</td><td>Arbeit bis 17 Uhr · danach frei</td></tr>
  <tr><td>Mittwoch</td><td>frei 🎉</td><td>Arbeit bis 17 Uhr · ab 19 Uhr Kino mit Ali</td></tr>
  <tr><td>Donnerstag</td><td>Frühschicht 6–14 Uhr · ab 15 Uhr frei</td><td>Arzttermin um 15 Uhr · ab 17 Uhr frei</td></tr>
  <tr><td>Freitag</td><td>Spätschicht 14–22 Uhr</td><td>Arbeit bis 14 Uhr · Party bei Mina ab 20 Uhr</td></tr></table>`;
punkt(5, "Nach der Arbeit", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Termine", minuten: 10,
    tafel: [{ titel: "🔤 Wichtige Wörter (5)", html: wl([["der Termin, -e · der Kalender, -", "Ich schaue in meinen Kalender."], ["sich verabreden", "Wir verabreden uns für Freitag."], ["Zeit haben ↔ keine Zeit haben", "Hast du am Montag Zeit?"], ["vorschlagen", "Ich schlage Dienstag vor."], ["zusagen ↔ absagen", "Ich muss leider absagen."], ["der Feierabend, -e", "Nach dem Feierabend gehe ich joggen."], ["leider", "Leider kann ich nicht."], ["ab · bis · von … bis", "ab 17 Uhr · bis 20 Uhr · von 9 bis 12 Uhr"], ["Wie wäre es mit …?", "Wie wäre es mit Mittwoch?"], ["Das passt (mir) gut.", "Donnerstag passt mir gut."]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["der Kalender", "📅 Hier stehen meine Termine."], ["absagen", "❌ „Ich kann leider nicht kommen.“"], ["zusagen", "✅ „Ja, ich komme!“"], ["vorschlagen", "💡 „Wie wäre es mit Montag?“"], ["der Feierabend", "🍺 Die Arbeit ist fertig für heute."]] },
          { t: "Runde 2", p: [["ab 17 Uhr", "▶️ Start: 17 Uhr – und dann immer"], ["bis 17 Uhr", "⏹️ Ende: 17 Uhr"], ["von 9 bis 12 Uhr", "↔️ Start 9 Uhr, Ende 12 Uhr"], ["sich verabreden", "🤝 einen Termin mit Freunden machen"], ["leider", "😕 nicht schön, aber so ist es"]] }] },
      mutter("mt", "Termine", [
        MW("der Kalender", "📅", "Hier stehen Termine.", "تقویم", "التقويم", "salname", "ڕۆژژمێر", "календар", "календарь"),
        MW("sich verabreden", "🤝", "einen Termin machen", "قرار گذاشتن", "يتّفق على موعد", "li hev kirin", "ژوان دانان", "домовлятися про зустріч", "договариваться о встрече"),
        MW("vorschlagen", "💡", "eine Idee sagen", "پیشنهاد دادن", "يقترح", "pêşniyar kirin", "پێشنیار کردن", "пропонувати", "предлагать"),
        MW("absagen", "❌", "nicht kommen", "لغو کردن", "يُلغي", "betal kirin", "هەڵوەشاندنەوە", "скасовувати", "отменять"),
        MW("der Feierabend", "🍺", "Die Arbeit ist fertig.", "پایان ساعت کاری", "نهاية الدوام", "dawiya kar", "کۆتایی دەوام", "кінець робочого дня", "конец рабочего дня"),
        MW("leider", "😕", "nicht schön", "متأسفانه", "للأسف", "mixabin", "بەداخەوە", "на жаль", "к сожалению"),
        MW("ab", "▶️", "Start: ab 17 Uhr", "از … به بعد", "ابتداءً من", "ji … pê ve", "لە … بەدواوە", "з (починаючи з)", "с (начиная с)"),
        MW("bis", "⏹️", "Ende: bis 20 Uhr", "تا", "حتى", "heta", "تا", "до", "до")])
    ] },
  { id: "termine", icon: "📅", titel: "Termine: ab, bis, von … bis", minuten: 12,
    tafel: [
      { titel: "📅 ab · bis · von … bis", mutter: "termine", html: `<table><tr><th>▶️ ab</th><th>⏹️ bis</th><th>↔️ von … bis</th></tr>
        <tr><td>Ich habe <b>ab</b> 17 Uhr Zeit.</td><td>Ich arbeite <b>bis</b> 17 Uhr.</td><td>Ich arbeite <b>von</b> 8 <b>bis</b> 16 Uhr.</td></tr></table>
        <div class="chips"><span><b>am</b> Montag</span><span><b>um</b> 7 Uhr</span><span><b>am</b> Wochenende</span><span><b>im</b> Juli</span></div>` },
      { titel: "📅 Einen Termin vereinbaren", mutter: "termine", html: `<table><tr><th>❓ fragen</th><th>✅ ja</th><th>❌ nein</th></tr>
        <tr><td>Hast du am Mittwoch Zeit?<br>Wie wäre es mit Donnerstag?<br>Wann hast du Zeit?</td><td>Ja, das passt gut.<br>Gern! Ab 17 Uhr.<br>Gute Idee!</td><td>Leider nicht. Ich muss arbeiten.<br>Da kann ich leider nicht.<br>Am Mittwoch geht es nicht.</td></tr></table>` }],
    aufgaben: [
      { id: "x1", typ: "wahl", titel: "ab, bis oder von?", hilfe: "termine", anleitung: "Tippe das passende Wort.",
        items: [W("Die Bäckerei ist ___ 6 Uhr geöffnet. (Start)", ["ab", "bis", "um"]), W("Ich arbeite heute ___ 18 Uhr. (Ende)", ["bis", "ab", "am"]),
          W("Der Kurs ist ___ 9 bis 12 Uhr.", ["von", "ab", "am"]), W("Hast du ___ Freitag Zeit?", ["am", "um", "im"]), W("Wir treffen uns ___ 19 Uhr.", ["um", "am", "im"])] },
      { id: "x2", typ: "sortieren", titel: "Ja oder nein?", hilfe: "termine", anleitung: "Sagt die Person ja oder nein zum Termin?",
        koerbe: [{ k: "j", t: "✅ ja, das geht" }, { k: "n", t: "❌ nein, leider nicht" }],
        items: [S_("Ja, das passt mir gut.", "j"), S_("Da kann ich leider nicht.", "n"), S_("Gern! Ab 17 Uhr habe ich Zeit.", "j"), S_("Am Mittwoch geht es nicht.", "n"), S_("Gute Idee, bis dann!", "j"), S_("Ich muss leider absagen.", "n")] },
      { id: "x3", typ: "bauen", titel: "Sätze bauen: Termine", hilfe: "termine", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["Hast", "du", "am", "Mittwoch", "Zeit"], null, "?"), B_(["Ich", "habe", "ab", "17", "Uhr", "Zeit"], ["ich habe ab 17 uhr zeit", "ab 17 uhr habe ich zeit"]),
          B_(["Wie", "wäre", "es", "mit", "Donnerstag"], null, "?"), B_(["Leider", "muss", "ich", "bis", "20", "Uhr", "arbeiten"], ["leider muss ich bis 20 uhr arbeiten", "ich muss leider bis 20 uhr arbeiten"])] }
    ] },
  { id: "kalender", icon: "🗓️", titel: "Zusatztext: Wann haben beide Zeit?", minuten: 10,
    tafel: [{ titel: "🗓️ Aysel und Omid wollen ins Kino", html: `<p>Lies die Kalender am Handy. <b>Wann haben beide Zeit?</b></p>` }],
    aufgaben: [
      { id: "k1", typ: "wahl", titel: "Fragen zu den Kalendern", anleitung: "Lies die Kalender. Tippe die richtige Antwort.", textTitel: "Kalender: Aysel und Omid", text: KAL,
        items: [W("Wann hat Aysel den ganzen Tag frei?", ["am Mittwoch", "am Montag", "am Freitag"]), W("Bis wann arbeitet Omid am Dienstag?", ["bis 17 Uhr", "bis 14 Uhr", "bis 22 Uhr"]),
          W("Wann hat Omid Training?", ["am Montag von 18 bis 20 Uhr", "am Dienstag ab 17 Uhr", "am Donnerstag um 15 Uhr"]), W("Was macht Omid am Mittwochabend?", ["Er geht mit Ali ins Kino.", "Er hat Training.", "Er geht zum Arzt."]),
          W("Wann haben beide Zeit?", ["am Donnerstag ab 17 Uhr", "am Dienstag ab 17 Uhr", "am Freitag um 15 Uhr"])] },
      { id: "k2", typ: "bauen", zeilen: true, titel: "Ordne das Gespräch", anleitung: "Aysel ruft Omid an. Bring das Gespräch in die richtige Reihenfolge.", textTitel: "Kalender: Aysel und Omid", text: KAL,
        items: [B_(["Hast du am Dienstag Zeit? Wir können ins Kino gehen.", "Am Dienstag kann ich, aber du hast doch Spätschicht.", "Stimmt! Wie wäre es mit Donnerstag?", "Donnerstag passt gut – ab 17 Uhr habe ich Zeit.", "Super! Dann treffen wir uns um 18 Uhr am Kino."], null, "", "Aysel ruft Omid an.")] }
    ] },
  { id: "theater", icon: "🎭", titel: "Theater: Wann hast du Zeit?", minuten: 12,
    tafel: [THEATER_TAFEL(["🎬 Kino", "⚽ Fußball", "🎂 Geburtstag"])],
    aufgaben: [{ id: "t", typ: "theater", minuten: 4, schrittMin: [4, 6, 2], titel: "Theater: Wann hast du Zeit?", anleitung: "Jede Gruppe bekommt eine Szene. Die Lehrkraft sagt, wann der nächste Schritt beginnt.",
      szenen: [
        { id: "kino", icon: "🎬", titel: "Ins Kino", situation: "Drei Freunde wollen zusammen ins Kino. Aber wann haben alle Zeit?", rollen: ["Lena", "Ali", "Mina"],
          zeilen: [[0, "Es gibt einen neuen Film. {Hast|Habt} ihr am Montag Zeit?"], [1, "Am Montag {kann|könnt} ich leider nicht. Ich habe Training."], [2, "Und am Dienstag? Ich arbeite nur {bis|ab} 16 Uhr."],
            [0, "Dienstag {passt|passen} mir gut!"], [1, "Ich habe aber erst {ab|bis} 19 Uhr Zeit."], [2, "Kein Problem. Der Film {fängt|anfängt} um 20 Uhr an."],
            [0, "Super! Wir treffen uns {um|am} halb acht vor dem Kino."], [1, "{Gute|Guter} Idee! Bis Dienstag!"]] },
        { id: "fuss", icon: "⚽", titel: "Fußball am Wochenende", situation: "Omid organisiert ein Fußballspiel. Jonas und Sara sind nicht sicher.", rollen: ["Omid", "Jonas", "Sara"],
          zeilen: [[0, "Wir spielen am Samstag Fußball. {Kommt|Kommen} ihr mit?"], [1, "Am Samstag muss ich {von|ab} 8 bis 14 Uhr arbeiten."], [2, "Ich kann leider {nicht|kein}. Meine Oma hat Geburtstag."],
            [0, "{Wie|Was} wäre es mit Sonntag?"], [1, "Sonntag ist gut. Ich habe {ab|bis} 10 Uhr Zeit."], [2, "Am Sonntag kann ich auch. Aber nur {bis|ab} 13 Uhr."],
            [0, "Dann spielen wir {von|ab} 10 bis 12 Uhr. Okay?"], [1, "{Einverstanden|Verstanden}!"]] },
        { id: "geb", icon: "🎂", titel: "Eine Geburtstagsparty", situation: "Aysel plant eine Party. Sie fragt ihre Freunde Leo und Nora.", rollen: ["Aysel", "Leo", "Nora"],
          zeilen: [[0, "Ich habe nächste Woche Geburtstag. Ich {mache|macht} eine Party!"], [1, "Toll! {Wann|Wo} ist die Party?"], [0, "Am Freitag {ab|bis} 19 Uhr."],
            [2, "Oh nein, am Freitag {muss|müssen} ich bis 22 Uhr arbeiten."], [1, "Dann komm doch {später|früher}! Die Party geht bis Mitternacht."], [2, "Gute Idee! Ich {komme|kommt} nach der Arbeit."],
            [0, "Super! Ich freue mich, {dass|weil} ihr kommt!"]] }
      ] }] },
  { id: "leben", icon: "❤️", titel: "Wer überlebt? Termine", minuten: 8,
    tafel: [{ titel: "❤️ Quiz mit 3 Leben", html: `<p>Alle antworten am Handy. Wer 3 Fehler hat, ist raus – rät aber weiter mit! Wer überlebt?</p>` }],
    aufgaben: [{ id: "q", typ: "quiz", leben: 3, titel: "❤️ Wer überlebt? Termine", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
      items: [
        { f: "Ich habe ___ Montag einen Arzttermin.", o: ["am", "um", "im", "ab"] },
        { f: "Der Kurs ist ___ 9 bis 12 Uhr.", o: ["von", "ab", "um", "am"] },
        { f: "Ich arbeite heute ___ 18 Uhr. Dann habe ich Feierabend.", o: ["bis", "ab", "von", "am"] },
        { f: "„Ja, das passt mir gut!“ – Das ist eine …", o: ["Zusage", "Absage", "Frage", "Entschuldigung"] },
        { f: "Wie ___ es mit Freitag?", o: ["wäre", "ist", "war", "hat"] },
        { f: "Das Schwimmbad ist ___ 7 Uhr geöffnet. (Start)", o: ["ab", "bis", "am", "im"] },
        { f: "Hast du ___ Wochenende Zeit?", o: ["am", "um", "im", "ab"] },
        { f: "Ich kann leider nicht. Ich muss den Termin ___.", o: ["absagen", "zusagen", "vorschlagen", "verabreden"] },
        { f: "Nach der Arbeit = nach dem …", o: ["Feierabend", "Kalender", "Termin", "Wochenende"] },
        { f: "Wir treffen uns ___ 20 Uhr vor dem Kino.", o: ["um", "am", "im", "von"] }
      ] }] }
]);

/* =====================================================================
   6 · Wir wollten doch … (Modalverben im Präteritum)
   ===================================================================== */
const ENTSCH = chat(["Ali", "Sara"], [[0, "Sara, wo warst du gestern? 😕 Wir wollten doch zusammen joggen!"], [1, "Tut mir echt leid, Ali! Ich musste länger arbeiten. Mein Chef war krank."], [0, "Warum hast du nicht angerufen?"], [1, "Ich konnte nicht anrufen – mein Akku war leer. 🔋"],
  [0, "Okay … Und am Samstag? Kannst du da?"], [1, "Ja! Aber ich darf nicht so lange bleiben. Ich muss um 16 Uhr bei meiner Oma sein."], [0, "Kein Problem. Dann laufen wir von 10 bis 11 Uhr. 🏃"], [1, "Super! Und dieses Mal komme ich – versprochen! 😊"]]);
punkt(6, "Wir wollten doch …", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Entschuldigung!", minuten: 8,
    tafel: [{ titel: "🔤 Wichtige Wörter (6)", html: wl([["sich entschuldigen", "Ich möchte mich entschuldigen."], ["Tut mir leid!", "Tut mir echt leid!"], ["vergessen", "Ich habe den Termin vergessen."], ["die Verspätung, -en", "Der Zug hatte Verspätung."], ["der Stau, -s", "Ich stand im Stau."], ["krank · der Akku ist leer", "Ich war krank."], ["ausfallen", "Der Bus ist ausgefallen."], ["versprechen", "Ich komme – versprochen!"], ["gestern · letzte Woche · am Wochenende", "Was war gestern los?"]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was ist passiert?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["der Stau", "🚗🚗🚗 Die Autos stehen auf der Straße."], ["die Verspätung", "🚆⏰ Der Zug kommt zu spät."], ["vergessen", "🤔 Ich weiß es nicht mehr."], ["ausfallen", "🚫 Der Bus fährt heute nicht."], ["Der Akku ist leer.", "🔋 Das Handy geht nicht mehr."]] },
          { t: "Runde 2", p: [["sich entschuldigen", "🙏 „Tut mir leid!“ sagen"], ["versprechen", "🤞 „Ich mache es ganz sicher!“"], ["krank", "🤒 Ich muss im Bett bleiben."], ["gestern", "⏪ der Tag vor heute"], ["letzte Woche", "📅 vor sieben Tagen"]] }] },
      mutter("mt", "Entschuldigung!", [
        MW("sich entschuldigen", "🙏", "„Tut mir leid!“", "عذرخواهی کردن", "يعتذر", "lêborîn xwestin", "داوای لێبوردن کردن", "вибачатися", "извиняться"),
        MW("vergessen", "🤔", "nicht mehr wissen", "فراموش کردن", "ينسى", "ji bîr kirin", "لەبیر کردن", "забувати", "забывать"),
        MW("die Verspätung", "⏰", "zu spät", "تأخیر", "التأخير", "derengmayîn", "دواکەوتن", "запізнення", "опоздание"),
        MW("der Stau", "🚗", "Autos stehen.", "ترافیک", "ازدحام مروري", "qerebalixa trafîkê", "قەرەباڵغی هاتوچۆ", "затор", "пробка"),
        MW("ausfallen", "🚫", "nicht stattfinden", "لغو شدن", "يُلغى", "betal bûn", "هەڵوەشانەوە", "не відбутися", "отменяться"),
        MW("krank", "🤒", "nicht gesund", "بیمار", "مريض", "nexweş", "نەخۆش", "хворий", "больной"),
        MW("versprechen", "🤞", "ganz sicher machen", "قول دادن", "يَعِد", "soz dan", "بەڵێن دان", "обіцяти", "обещать"),
        MW("gestern", "⏪", "der Tag vor heute", "دیروز", "أمس", "duh", "دوێنێ", "учора", "вчера")])
    ] },
  { id: "modal", icon: "⏪", titel: "wollte, musste, konnte, durfte", minuten: 15,
    tafel: [
      { titel: "⏪ Modalverben im Präteritum", mutter: "modalpraet", html: `<table><tr><th></th><th>wollen</th><th>müssen</th><th>können</th><th>dürfen</th></tr>
        <tr><td>ich</td><td><b>wollte</b></td><td><b>musste</b></td><td><b>konnte</b></td><td><b>durfte</b></td></tr>
        <tr><td>du</td><td>wolltest</td><td>musstest</td><td>konntest</td><td>durftest</td></tr>
        <tr><td>er / sie / es</td><td><b>wollte</b></td><td><b>musste</b></td><td><b>konnte</b></td><td><b>durfte</b></td></tr>
        <tr><td>wir / sie / Sie</td><td>wollten</td><td>mussten</td><td>konnten</td><td>durften</td></tr>
        <tr><td>ihr</td><td>wolltet</td><td>musstet</td><td>konntet</td><td>durftet</td></tr></table>
        <p class="hinweis">✏️ Kein Umlaut: m<b>ü</b>ssen → m<b>u</b>sste · k<b>ö</b>nnen → k<b>o</b>nnte · d<b>ü</b>rfen → d<b>u</b>rfte. ich = er/sie/es!</p>` },
      { titel: "⏪ Im Satz: Platz 2 und Ende", mutter: "modalpraet", html: `<table><tr><th>Platz 1</th><th>Platz 2</th><th>…</th><th>Ende</th></tr>
        <tr><td>Wir</td><td><b>wollten</b></td><td>doch zusammen</td><td>joggen.</td></tr>
        <tr><td>Ich</td><td><b>musste</b></td><td>länger</td><td>arbeiten.</td></tr>
        <tr><td>Gestern</td><td><b>konnte</b></td><td>ich nicht</td><td>anrufen.</td></tr>
        <tr><td>Als Kind</td><td><b>durfte</b></td><td>ich nicht lange</td><td>fernsehen.</td></tr></table>` }],
    aufgaben: [
      { id: "x1", typ: "sortieren", titel: "Heute oder gestern?", hilfe: "modalpraet", anleitung: "Ist das jetzt (Präsens) oder früher (Präteritum)?",
        koerbe: [{ k: "j", t: "▶️ heute (Präsens)" }, { k: "g", t: "⏪ gestern (Präteritum)" }],
        items: [S_("Ich muss arbeiten.", "j"), S_("Ich musste arbeiten.", "g"), S_("Er konnte nicht kommen.", "g"), S_("Er kann nicht kommen.", "j"), S_("Wir wollten joggen.", "g"), S_("Wir wollen joggen.", "j"), S_("Sie durfte nicht mitspielen.", "g"), S_("Sie darf nicht mitspielen.", "j")] },
      { id: "x2", typ: "wahl", titel: "Welche Form passt?", hilfe: "modalpraet", anleitung: "Tippe die richtige Form.",
        items: [W("Gestern ___ ich länger arbeiten. (müssen)", ["musste", "muss", "müsste"]), W("Wir ___ ins Kino gehen, aber es war zu spät. (wollen)", ["wollten", "wollen", "wollte"]),
          W("Mein Akku war leer. Ich ___ nicht anrufen. (können)", ["konnte", "kann", "könnte"]), W("Als Kind ___ ich nicht allein Bus fahren. (dürfen)", ["durfte", "darf", "dürfte"]),
          W("___ du gestern nicht kommen? (können)", ["Konntest", "Konnte", "Kannst"]), W("Ihr ___ doch um 8 Uhr da sein! (müssen)", ["musstet", "musste", "müsst"])] },
      { id: "x3", typ: "bauen", rennen: true, titel: "🏁 Wettlauf: Sätze im Präteritum", hilfe: "modalpraet", anleitung: "Wettlauf! Baue die Sätze so schnell du kannst – alles muss richtig sein.",
        items: [B_(["Wir", "wollten", "doch", "zusammen", "joggen"]), B_(["Ich", "musste", "länger", "arbeiten"]), B_(["Gestern", "konnte", "ich", "nicht", "anrufen"], ["gestern konnte ich nicht anrufen", "ich konnte gestern nicht anrufen"]),
          B_(["Als", "Kind", "durfte", "ich", "nicht", "lange", "fernsehen"]), B_(["Warum", "konntest", "du", "nicht", "kommen"], null, "?"), B_(["Der", "Bus", "ist", "ausgefallen"])] }
    ] },
  { id: "chat", icon: "📱", titel: "Zusatztext: Wo warst du gestern?", minuten: 8,
    tafel: [{ titel: "📱 Ali und Sara chatten", html: `<p>Ali hat gestern auf Sara gewartet. Lies den Chat am Handy.</p>` }],
    aufgaben: [
      { id: "c1", typ: "wahl", titel: "Fragen zum Chat", anleitung: "Lies den Chat. Tippe die richtige Antwort.", textTitel: "Chat: Ali und Sara", text: ENTSCH,
        items: [W("Was wollten Ali und Sara gestern machen?", ["joggen", "ins Kino gehen", "arbeiten"]), W("Warum musste Sara länger arbeiten?", ["Ihr Chef war krank.", "Sie hatte Verspätung.", "Sie wollte mehr Geld."]),
          W("Warum konnte Sara nicht anrufen?", ["Ihr Akku war leer.", "Sie hatte keine Zeit.", "Sie hat es vergessen."]), W("Warum darf Sara am Samstag nicht so lange bleiben?", ["Sie muss um 16 Uhr bei ihrer Oma sein.", "Sie muss arbeiten.", "Sie ist krank."]),
          W("Wann laufen sie am Samstag?", ["von 10 bis 11 Uhr", "ab 16 Uhr", "bis 10 Uhr"])] },
      { id: "c2", typ: "sortieren", titel: "Richtig oder falsch?", anleitung: "Lies den Chat noch einmal. Richtig oder falsch?", textTitel: "Chat: Ali und Sara", text: ENTSCH, koerbe: RF, hinweis: "Such die Stelle im Chat!",
        items: [S_("Sara entschuldigt sich.", "r"), S_("Sara wollte nicht joggen.", "f"), S_("Sara konnte nicht anrufen.", "r"), S_("Am Samstag kann Sara nicht.", "f"), S_("Sara verspricht: Diesmal komme ich.", "r")] },
      { id: "c3", typ: "bauen", titel: "Entschuldige dich!", hilfe: "modalpraet", anleitung: "Baue die Sätze für deine Entschuldigung.",
        items: [B_(["Tut", "mir", "leid"], null, "!"), B_(["Ich", "musste", "meiner", "Mutter", "helfen"]), B_(["Ich", "konnte", "leider", "nicht", "kommen"], ["ich konnte leider nicht kommen", "leider konnte ich nicht kommen"])] }
    ] },
  { id: "luege", icon: "🤥", titel: "Lügendetektor: Als Kind …", minuten: 8,
    tafel: [{ titel: "🤥 Lügendetektor: Als Kind …", html: `<p>Eine Person sagt <b>zwei wahre Sätze und einen falschen</b>. Die Klasse rät: Was ist gelogen?</p><div class="bsp">Als Kind durfte ich nicht allein Bus fahren. · Mit 5 konnte ich schon schwimmen. · Ich wollte Pilot werden.</div>` }],
    aufgaben: [{ id: "g", typ: "luege", minuten: 6, titel: "Lügendetektor: Als Kind …", hilfe: ["Als Kind durfte ich nicht …", "Als Kind durfte ich …", "Mit … Jahren konnte ich schon …", "Ich konnte nicht …", "Ich wollte … werden.", "Ich musste immer …", "Ich musste nie …", "Ich wollte immer …"],
      anleitung: "Sag zwei wahre Sätze und einen falschen – mit wollte, musste, konnte, durfte. Die anderen raten." }] }
]);

/* =====================================================================
   7 · Freizeitangebote (Anzeigen · Situationen)
   ===================================================================== */
const ANGEBOTE = `<p><b>🎟️ Freizeit in Plön – diese Woche</b></p>
  <p><b>A · Stadtführung „Plön entdecken“</b><br>Sa 11 Uhr · Treffpunkt: Bahnhof · 90 Minuten · 5 € · für Familien und Jugendliche</p>
  <p><b>B · Kochkurs „Schnell und gesund“</b><br>Mo und Mi 18–20 Uhr · Jugendzentrum · kostenlos · Anmeldung bis Freitag</p>
  <p><b>C · Konzert: Rockband „Seeblick“</b><br>Fr ab 20 Uhr · Aula der Schule · Eintritt: 8 €, Schüler 4 €</p>
  <p><b>D · Ausstellung „Tiere am See“</b><br>Di–So 10–17 Uhr · Museum · Eintritt frei · montags geschlossen</p>
  <p><b>E · Gitarre für Anfänger</b><br>Do 16–17 Uhr · Musikschule · 10 Wochen · 40 € · Gitarren kann man leihen</p>
  <p><b>F · Kanu-Tour auf dem Großen Plöner See</b><br>So 9–13 Uhr · nur bei gutem Wetter · 15 € · Man muss schwimmen können!</p>`;
punkt(7, "Freizeitangebote", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Freizeitangebote", minuten: 9,
    tafel: [{ titel: "🔤 Wichtige Wörter (7)", html: wl([["das Angebot, -e", "Es gibt viele Freizeitangebote."], ["der Kurs, -e · für Anfänger", "ein Gitarrenkurs für Anfänger"], ["sich anmelden · die Anmeldung", "Ich melde mich für den Kurs an."], ["kostenlos · Eintritt frei", "Der Kurs ist kostenlos."], ["der Eintritt (Sg.)", "Der Eintritt kostet 8 Euro."], ["die Führung, -en", "eine Führung durch die Stadt"], ["das Konzert, -e", "Am Freitag gehe ich ins Konzert."], ["die Ausstellung, -en", "eine Ausstellung im Museum"], ["geöffnet ↔ geschlossen", "Montags ist das Museum geschlossen."], ["leihen", "Gitarren kann man leihen."]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [{ t: "Runde 1", p: [["kostenlos", "🆓 Man muss nichts bezahlen."], ["der Eintritt", "🎟️ So viel kostet es, hineinzugehen."], ["die Führung", "🧑‍🏫 Eine Person zeigt die Stadt."], ["für Anfänger", "🐣 Man kann es noch nicht."], ["sich anmelden", "📝 Namen auf die Liste schreiben"]] },
          { t: "Runde 2", p: [["das Konzert", "🎸 Eine Band spielt live."], ["die Ausstellung", "🖼️ Bilder oder Dinge im Museum"], ["geschlossen", "🔒 Man kann nicht hinein."], ["leihen", "🤲 Ich bekomme es – und gebe es zurück."], ["das Angebot", "📋 Das kann man machen."]] }] },
      mutter("mt", "Freizeitangebote", [
        MW("das Angebot", "📋", "Das kann man machen.", "برنامه / پیشنهاد", "العرض", "pêşkêşî", "ئۆفەر", "пропозиція", "предложение"),
        MW("der Kurs", "👩‍🏫", "Hier lernt man.", "دوره / کلاس", "الدورة", "kurs", "خول", "курс", "курс"),
        MW("sich anmelden", "📝", "auf die Liste", "ثبت‌نام کردن", "يسجّل", "xwe tomar kirin", "ناو نووسین", "записуватися", "записываться"),
        MW("kostenlos", "🆓", "0 Euro", "رایگان", "مجاني", "belaş", "بێبەرامبەر", "безкоштовно", "бесплатно"),
        MW("der Eintritt", "🎟️", "Geld für die Karte", "ورودیه", "رسم الدخول", "bihayê ketinê", "پارەی چوونەژوورەوە", "плата за вхід", "плата за вход"),
        MW("die Führung", "🧑‍🏫", "Jemand zeigt alles.", "بازدید با راهنما", "جولة مع مرشد", "gera bi rêber", "گەشت لەگەڵ ڕێنما", "екскурсія", "экскурсия"),
        MW("die Ausstellung", "🖼️", "im Museum", "نمایشگاه", "المعرض", "pêşangeh", "پێشانگا", "виставка", "выставка"),
        MW("geschlossen", "🔒", "nicht offen", "بسته", "مُغلق", "girtî", "داخراو", "зачинено", "закрыто")])
    ] },
  { id: "buch", icon: "📖", titel: "Mit dem Buch: Freizeitangebote in Köln", minuten: 8,
    tafel: [BUCH("7", ["Lies im Buch die Anzeigen A–F (Punkt 7).", "Welches Angebot findest du gut? Welches nicht? Warum?", "Blitzrunde: Ich ziehe Namen."])],
    aufgaben: [{ id: "s", typ: "sprechen", minuten: 5, titel: "Blitzrunde: Welches Angebot?", anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz – gern mit weil oder dass.",
      saetze: ["Welches Angebot findest du gut? Warum?", "Welches Angebot findest du langweilig?", "Was ist kostenlos?", "Wohin gehst du mit deiner Familie?", "Was gibt es in Plön für Jugendliche?", "Ich finde, dass … (Sag deine Meinung!)"] }] },
  { id: "angebote", icon: "🎟️", titel: "Zusatztext: Freizeit in Plön", minuten: 12,
    tafel: [{ titel: "🎟️ Freizeit in Plön – diese Woche", html: `<p>Sechs Angebote A–F. Lies sie am Handy. <b>Wer geht wohin?</b></p>` }],
    aufgaben: [
      { id: "a1", typ: "paare", titel: "Welches Angebot passt?", anleitung: "Lies die Anzeigen. Tippe links die Person. Tippe dann rechts das passende Angebot.", textTitel: "Freizeit in Plön", text: ANGEBOTE,
        items: [{ t: "Runde 1", p: [["Lena möchte Gitarre lernen, hat aber keine Gitarre.", "E · Gitarre für Anfänger"], ["Omid hat kein Geld, aber er kocht gern.", "B · Kochkurs"], ["Familie Kaya möchte am Samstag die Stadt kennenlernen.", "A · Stadtführung"]] },
          { t: "Runde 2", p: [["Ali hört gern laute Musik – am Freitagabend hat er Zeit.", "C · Konzert"], ["Mina mag Tiere und hat am Dienstag frei.", "D · Ausstellung"], ["Jonas ist sportlich, schwimmt gut und ist gern auf dem Wasser.", "F · Kanu-Tour"]] }] },
      { id: "a2", typ: "wahl", titel: "Fragen zu den Angeboten", anleitung: "Lies die Anzeigen. Tippe die richtige Antwort.", textTitel: "Freizeit in Plön", text: ANGEBOTE,
        items: [W("Was kostet das Konzert für Schüler?", ["4 €", "8 €", "nichts"]), W("Wann ist das Museum geschlossen?", ["montags", "sonntags", "dienstags"]),
          W("Bis wann muss man sich für den Kochkurs anmelden?", ["bis Freitag", "bis Montag", "bis Mittwoch"]), W("Was muss man für die Kanu-Tour können?", ["schwimmen", "Gitarre spielen", "kochen"])] },
      { id: "a3", typ: "sortieren", titel: "Kostenlos oder nicht?", anleitung: "Muss man bezahlen? Tippe die richtige Antwort.", textTitel: "Freizeit in Plön", text: ANGEBOTE,
        koerbe: [{ k: "0", t: "🆓 kostenlos" }, { k: "e", t: "💶 kostet Geld" }],
        items: [S_("A · Stadtführung", "e"), S_("B · Kochkurs", "0"), S_("C · Konzert", "e"), S_("D · Ausstellung", "0"), S_("E · Gitarrenkurs", "e"), S_("F · Kanu-Tour", "e")] }
    ] },
  { id: "partner", icon: "🗣️", titel: "Sprechen zu zweit: Kommst du mit?", minuten: 8,
    tafel: [{ titel: "🗣️ Kommst du mit?", html: `<ol class="schritte"><li>Ihr arbeitet zu zweit – <b>am Platz</b>.</li><li>A lädt ein. B fragt nach: Wann? Wo? Was kostet das?</li><li>Dann „Nächste Karte“ – Rollen tauschen.</li></ol><div class="bsp">Kommst du am Freitag mit ins Konzert? – Wann fängt es an? – Ab 20 Uhr.</div>` }],
    aufgaben: [{ id: "i", typ: "partner", minuten: 7, titel: "Kommst du mit?", hilfe: "termine", anleitung: "A lädt ein. B fragt nach und sagt ja oder nein. Dann tauschen.",
      karten: [
        KX("Konzert 🎸", "Lade ein: Konzert am Freitag, ab 20 Uhr, 4 €.", ["Kommst du am Freitag mit ins Konzert?", "Es fängt um 20 Uhr an."], "Frag: Wann? Was kostet das? Sag dann ja.", ["Wann fängt es an?", "Was kostet der Eintritt?", "Gern, ich komme mit!"]),
        KX("Kochkurs 🍳", "Lade ein: Kochkurs am Montag, 18–20 Uhr, kostenlos.", ["Hast du Lust auf einen Kochkurs?"], "Frag: Wann? Muss man sich anmelden?", ["Wann ist der Kurs?", "Muss man sich anmelden?"]),
        KX("Kanu-Tour 🛶", "Lade ein: Kanu-Tour am Sonntag, 9–13 Uhr.", ["Machst du am Sonntag die Kanu-Tour mit?"], "Sag nein und nenne einen Grund (weil …).", ["Leider nicht, weil ich nicht gut schwimmen kann."]),
        KX("Museum 🖼️", "Lade ein: Ausstellung „Tiere am See“.", ["Gehen wir zusammen ins Museum?"], "Frag: Wann ist es geöffnet? Schlag einen Tag vor.", ["Wann ist das Museum geöffnet?", "Wie wäre es mit Dienstag?"])] }] }
]);

/* =====================================================================
   8 · Ich suche einen Sportverein
   ===================================================================== */
const TSV = `<p><b>⚽ TSV Plön – Sport für alle!</b></p>
  <p>Wir sind ein Sportverein mit über 600 Mitgliedern. Bei uns kannst du Fußball, Volleyball, Tischtennis, Schwimmen und Judo machen.</p>
  <p><b>Jugend (14–18 Jahre):</b> Fußball: Di und Do 17–19 Uhr · Volleyball: Mi 18–20 Uhr in der Sporthalle am See · Schwimmen: Sa 10–12 Uhr im Hallenbad.</p>
  <p><b>Mitgliedsbeitrag:</b> Jugendliche 8 € im Monat, Erwachsene 15 €. Du willst erst einmal schauen? Kein Problem: Das <b>Probetraining</b> ist kostenlos!</p>
  <p>Fragen? Schreib eine E-Mail an Trainer Marco Brandt: jugend@tsv-ploen.de</p>`;
punkt(8, "Ich suche einen Sportverein", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Sport & Verein", minuten: 10,
    tafel: [{ titel: "🔤 Wichtige Wörter (8)", html: wl([["der Verein, -e · der Sportverein", "Ich bin im Sportverein."], ["das Mitglied, -er", "Der Verein hat 600 Mitglieder."], ["der Mitgliedsbeitrag, -beiträge", "Der Beitrag ist 8 Euro im Monat."], ["das Training · trainieren", "Wir trainieren zweimal pro Woche."], ["das Probetraining", "Das Probetraining ist kostenlos."], ["die Mannschaft, -en", "Unsere Mannschaft hat gewonnen."], ["die Sporthalle, -n · das Hallenbad, -bäder", "Wir spielen in der Sporthalle."], ["Volleyball · Tischtennis · Judo · Schwimmen · Klettern", "Ich möchte Judo machen."], ["der Trainer, - / die Trainerin, -nen", "Der Trainer heißt Marco."], ["Sehr geehrte … / Liebe … · Viele Grüße", "Anrede und Gruß in der E-Mail"]]) }],
    aufgaben: [
      { id: "w1", typ: "paare", rennen: true, titel: "🏁 Wettlauf: Sportarten", anleitung: "Wettlauf! Welches Bild passt? So schnell du kannst!",
        items: [{ t: "Runde 1", p: [["Volleyball", "🏐"], ["Tischtennis", "🏓"], ["Schwimmen", "🏊"], ["Judo", "🥋"], ["Klettern", "🧗"]] },
          { t: "Runde 2", p: [["die Mannschaft", "👥 Das Team spielt zusammen."], ["das Mitglied", "🪪 Es ist im Verein."], ["der Mitgliedsbeitrag", "💶 So viel bezahlt man pro Monat."], ["das Probetraining", "👀 einmal mitmachen und schauen"], ["die Sporthalle", "🏟️ Hier trainiert man drinnen."]] }] },
      { id: "w2", typ: "sortieren", titel: "Wo macht man diesen Sport?", anleitung: "In der Halle, im Wasser oder auf dem Platz?",
        koerbe: [{ k: "h", t: "🏟️ in der Halle" }, { k: "w", t: "🌊 im Wasser" }, { k: "p", t: "🌳 auf dem Platz" }],
        items: [S_("Judo", "h"), S_("Schwimmen", "w"), S_("Fußball", "p"), S_("Tischtennis", "h"), S_("Kanu fahren", "w"), S_("Leichtathletik", "p"), S_("Volleyball (drinnen)", "h"), S_("Tauchen", "w")] },
      mutter("mt", "Sport & Verein", [
        MW("der Verein", "🏟️", "Leute machen zusammen Sport.", "باشگاه", "النادي", "klûb", "یانە", "клуб", "клуб"),
        MW("das Mitglied", "🪪", "Es ist im Verein.", "عضو", "العضو", "endam", "ئەندام", "член", "член"),
        MW("der Mitgliedsbeitrag", "💶", "Geld pro Monat", "حق عضویت", "رسوم الاشتراك", "aîdata endamtiyê", "پارەی ئەندامێتی", "членський внесок", "членский взнос"),
        MW("trainieren", "🏃", "Sport üben", "تمرین کردن", "يتدرّب", "antrenman kirin", "ڕاهێنان کردن", "тренуватися", "тренироваться"),
        MW("die Mannschaft", "👥", "das Team", "تیم", "الفريق", "tîm", "تیپ", "команда", "команда"),
        MW("das Probetraining", "👀", "einmal mitmachen", "جلسهٔ آزمایشی", "تدريب تجريبي", "antrenmana ceribandinê", "ڕاهێنانی تاقیکاری", "пробне тренування", "пробная тренировка"),
        MW("schwimmen", "🏊", "im Wasser", "شنا کردن", "يسبح", "avjenî kirin", "مەلە کردن", "плавати", "плавать"),
        MW("die Sporthalle", "🏟️", "Sport drinnen", "سالن ورزشی", "الصالة الرياضية", "salona werzişê", "هۆڵی وەرزش", "спортзал", "спортзал")])
    ] },
  { id: "tsv", icon: "⚽", titel: "Zusatztext: TSV Plön", minuten: 10,
    tafel: [{ titel: "⚽ Die Webseite vom TSV Plön", html: `<p>Lies die Webseite am Handy. Welcher Sport passt zu dir?</p>` }],
    aufgaben: [
      { id: "t1", typ: "wahl", titel: "Fragen zur Webseite", anleitung: "Lies den Text. Tippe die richtige Antwort.", textTitel: "TSV Plön", text: TSV,
        items: [W("Wie viele Mitglieder hat der Verein?", ["über 600", "über 60", "über 6000"]), W("Wann trainiert die Fußball-Jugend?", ["Di und Do 17–19 Uhr", "Mi 18–20 Uhr", "Sa 10–12 Uhr"]),
          W("Wo ist Volleyball?", ["in der Sporthalle am See", "im Hallenbad", "auf dem Fußballplatz"]), W("Was kostet der Verein für Jugendliche?", ["8 € im Monat", "15 € im Monat", "nichts"]),
          W("Was kostet das Probetraining?", ["nichts", "8 €", "15 €"])] },
      { id: "t2", typ: "sortieren", titel: "Richtig oder falsch?", anleitung: "Lies die Webseite noch einmal. Richtig oder falsch?", textTitel: "TSV Plön", text: TSV, koerbe: RF, hinweis: "Such die Stelle im Text!",
        items: [S_("Beim TSV kann man Judo machen.", "r"), S_("Schwimmen ist am Samstag.", "r"), S_("Erwachsene bezahlen 8 € im Monat.", "f", "15 €"), S_("Man muss sofort Mitglied werden.", "f", "Probetraining ist möglich."), S_("Marco Brandt ist der Trainer.", "r")] }
    ] },
  { id: "mail", icon: "📧", titel: "Eine E-Mail an den Verein", minuten: 10,
    tafel: [{ titel: "📧 So schreibst du eine E-Mail", html: `<table><tr><th>Teil</th><th>Beispiel</th></tr>
        <tr><td>Betreff</td><td>Probetraining Volleyball</td></tr><tr><td>Anrede</td><td>Sehr geehrter Herr Brandt, / Lieber Marco,</td></tr>
        <tr><td>Wer bist du?</td><td>ich heiße Mina und bin 16 Jahre alt.</td></tr><tr><td>Was willst du?</td><td>Ich möchte gern Volleyball spielen.</td></tr>
        <tr><td>Frage</td><td>Kann ich am Mittwoch zum Probetraining kommen?</td></tr><tr><td>Gruß</td><td>Viele Grüße, Mina</td></tr></table>` }],
    aufgaben: [
      { id: "m1", typ: "bauen", zeilen: true, titel: "Ordne die E-Mail", anleitung: "Bring die Teile der E-Mail in die richtige Reihenfolge.",
        items: [B_(["Betreff: Probetraining Volleyball", "Sehr geehrter Herr Brandt,", "ich heiße Mina Rahimi und bin 16 Jahre alt.", "Ich spiele gern Volleyball und suche einen Verein.", "Kann ich am Mittwoch zum Probetraining kommen?", "Viele Grüße, Mina Rahimi"], null, "", "Mina schreibt an den TSV Plön.")] },
      { id: "m2", typ: "bauen", titel: "Sätze für deine E-Mail", anleitung: "Baue die Sätze für deine E-Mail an den Verein.",
        items: [B_(["Ich", "möchte", "gern", "Judo", "machen"]), B_(["Wann", "ist", "das", "Training"], null, "?"), B_(["Was", "kostet", "der", "Mitgliedsbeitrag"], null, "?"),
          B_(["Kann", "ich", "zum", "Probetraining", "kommen"], null, "?")] },
      { id: "m3", typ: "sortieren", titel: "Formell oder informell?", anleitung: "Schreibst du an den Trainer (Sie) oder an einen Freund (du)?",
        koerbe: [{ k: "s", t: "🧑‍💼 an den Trainer (Sie)" }, { k: "d", t: "🧑‍🤝‍🧑 an einen Freund (du)" }],
        items: [S_("Sehr geehrter Herr Brandt,", "s"), S_("Hallo Ali,", "d"), S_("Können Sie mir bitte helfen?", "s"), S_("Hast du am Samstag Zeit?", "d"), S_("Mit freundlichen Grüßen", "s"), S_("Bis bald! LG", "d")] }
    ] },
  { id: "blitz", icon: "🎤", titel: "Blitzrunde: Sport", minuten: 5,
    tafel: [{ titel: "🎤 Sport und Verein", html: `<p>Ich ziehe eine Person. Sie antwortet mit einem ganzen Satz.</p><div class="bsp">Ich bin im Fußballverein. Wir trainieren zweimal pro Woche.</div>` }],
    aufgaben: [{ id: "s", typ: "sprechen", minuten: 5, titel: "Blitzrunde: Sport", anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
      saetze: ["Bist du in einem Verein?", "Welchen Sport machst du gern?", "Welchen Sport möchtest du ausprobieren?", "Wie oft trainierst du?", "Was ist dein Lieblingsverein?", "Welchen Sport findest du langweilig? Warum?"] }] }
]);

/* =====================================================================
   ✓ · Abschluss: Spiele & Test
   ===================================================================== */
punkt("✓", "Abschluss: Spiele & Test", [
  { id: "test", icon: "🏅", titel: "Wortschatz-Test: Lektion 3", minuten: 8,
    tafel: [{ titel: "🏅 Wortschatz-Test", html: `<p>20 Wörter aus der ganzen Lektion – 4 Runden. Ohne Fehler? Dann bist du Wortschatz-Profi!</p>` }],
    aufgaben: [{ id: "wt", typ: "paare", rennen: true, titel: "🏁 Wortschatz-Test: Lektion 3", anleitung: "Wettlauf! Tippe links ein Wort, dann rechts die passende Erklärung. 4 Runden.",
      items: [
        { t: "Runde 1 · Arbeit", p: [["Teilzeit", "🕙 nur ein paar Stunden"], ["die Schicht", "🌙 früh, spät oder nachts"], ["verdienen", "💶 Geld für die Arbeit bekommen"], ["kündigen", "✋ bei der Firma aufhören"], ["in Rente gehen", "👵 nicht mehr arbeiten – man ist alt"]] },
        { t: "Runde 2 · Freizeit", p: [["angeln", "🎣 Fische fangen"], ["faulenzen", "😴 nichts tun"], ["basteln", "✂️ mit Papier etwas machen"], ["die Führung", "🧑‍🏫 Jemand zeigt die Stadt."], ["kostenlos", "🆓 0 Euro"]] },
        { t: "Runde 3 · Termine", p: [["absagen", "❌ „Ich kann leider nicht.“"], ["der Feierabend", "🍺 Die Arbeit ist fertig."], ["ab 17 Uhr", "▶️ Start: 17 Uhr"], ["der Stau", "🚗🚗 Die Autos stehen."], ["vergessen", "🤔 nicht mehr wissen"]] },
        { t: "Runde 4 · Verein", p: [["das Mitglied", "🪪 Es ist im Verein."], ["die Mannschaft", "👥 das Team"], ["das Probetraining", "👀 einmal mitmachen und schauen"], ["der Mitgliedsbeitrag", "💶 Geld pro Monat für den Verein"], ["trainieren", "🏃 Sport üben"]] }] }] },
  { id: "mio", icon: "💰", titel: "Wer wird Millionär? Lektion 3", minuten: 10,
    tafel: [{ titel: "💰 Wer wird Millionär?", html: `<p>10 Fragen – von 50 € bis zu <b>1 Million</b>. Ein Fehler – raus (du rätst weiter mit). Jede Person hat <b>einen 50:50-Joker</b>.</p>` }],
    aufgaben: [{ id: "m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Millionär? Lektion 3", anleitung: "Lies die Frage und tippe. Ein Fehler – raus! Du hast einen 50:50-Joker.",
      items: [
        { f: "Wo repariert man Autos?", o: ["in der Werkstatt", "in der Kantine", "im Hallenbad", "im Museum"] },
        { f: "Mit einer Angel am See fängt man Fische. Das Hobby heißt …", o: ["angeln", "basteln", "wandern", "zeichnen"] },
        { f: "Ich arbeite nur vormittags. Ich arbeite …", o: ["Teilzeit", "Vollzeit", "Überstunden", "Schicht"] },
        { f: "Hast du gehört, dass Sara Teamleiterin ___?", o: ["wird", "werden", "wirst", "geworden"] },
        { f: "Schlechte Nachricht! Was sagst du?", o: ["Wie schade!", "Toll!", "Herzlichen Glückwunsch!", "Super!"] },
        { f: "Der Kurs ist ___ 9 bis 12 Uhr.", o: ["von", "ab", "um", "am"] },
        { f: "Gestern ___ ich länger arbeiten.", o: ["musste", "muss", "müssen", "gemusst"] },
        { f: "Mein Akku war leer. Ich ___ nicht anrufen.", o: ["konnte", "kann", "könnt", "gekonnt"] },
        { f: "Welcher dass-Satz ist richtig?", o: ["Ich finde, dass der Verein super ist.", "Ich finde, dass ist der Verein super.", "Ich finde, dass der Verein ist super.", "Ich finde dass, der Verein super ist."] },
        { f: "Welcher Satz im Präteritum ist richtig?", o: ["Als Kind durfte ich nicht allein Bus fahren.", "Als Kind ich durfte nicht allein Bus fahren.", "Als Kind darfte ich nicht allein Bus fahren.", "Als Kind durfte ich nicht allein fahren Bus."] }
      ] }] },
  { id: "jeo", icon: "🏆", titel: "Grammatik-Jeopardy: Lektion 3", minuten: 30,
    tafel: [{ titel: "🏆 Grammatik-Jeopardy", html: `<p>Die große Show mit Glücksrad: Sätze bauen, Wörter bauen, zuordnen, ordnen. <b>Alle antworten mit</b> – wer richtig liegt, kann Punkte klauen!</p>
      <p><a class="btn acc" href="grammatik-jeopardy.html?show=1&neu=1&lek=l3" target="_blank">▶ Jeopardy-Show öffnen</a></p><p class="klein">Öffnet sich in einem neuen Fenster – die Kategorien zu Lektion 3 sind schon gewählt.</p>` }], aufgaben: [] },
  { id: "duell", icon: "⚔️", titel: "Duell 1 gegen 1 (am Platz)", minuten: 10, tafel: [], aufgaben: [] },
  { id: "quiz", icon: "❤️", titel: "Wer überlebt? Lektion 3", minuten: 8,
    tafel: [{ titel: "❤️ Wer überlebt?", html: `<p>12 Fragen aus der ganzen Lektion. 3 Leben!</p>` }],
    aufgaben: [{ id: "q", typ: "quiz", leben: 3, titel: "❤️ Wer überlebt? Lektion 3", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
      items: [
        { f: "___ Werkstatt", o: ["die", "der", "das", "den"] },
        { f: "___ Verein", o: ["der", "die", "das", "dem"] },
        { f: "Ich glaube, dass er keine Zeit ___.", o: ["hat", "haben", "hast", "habe"] },
        { f: "Hast du ___ Donnerstag Zeit?", o: ["am", "um", "im", "ab"] },
        { f: "Wir ___ doch zusammen joggen! (wollen, gestern)", o: ["wollten", "wollen", "wolltet", "gewollt"] },
        { f: "Der Bus ist ___. Ich bin zu spät.", o: ["ausgefallen", "angefangen", "abgesagt", "angemeldet"] },
        { f: "Das Museum ist montags ___.", o: ["geschlossen", "kostenlos", "geöffnet", "angemeldet"] },
        { f: "„Ja, ich komme!“ – Ich ___ zu.", o: ["sage", "sagen", "sagt", "gesagt"] },
        { f: "Für den Kurs muss man sich ___.", o: ["anmelden", "abmelden", "absagen", "ausfallen"] },
        { f: "Ich finde, dass Klettern Spaß ___.", o: ["macht", "machen", "gemacht", "machst"] },
        { f: "Als Kind ___ ich nicht lange fernsehen. (dürfen)", o: ["durfte", "darf", "dürfte", "durftest"] },
        { f: "Viele Leute im Verein = viele …", o: ["Mitglieder", "Mannschaften", "Beiträge", "Trainings"] }
      ] }] }
]);

/* Duell im Abschluss: Fragen aus allen Lücken-Sätzen („___“) der Lektion */
const pool = [];
L3.bloecke.filter(B => !B.id.startsWith("px-")).forEach(B => B.aufgaben.forEach(A => { if (A.typ === "wahl") A.items.forEach(it => { if (it.f.includes("___")) pool.push({ f: it.f, o: it.o.slice(), tipp: it.tipp || "" }); }); }));
const du = L3.bloecke.find(B => B.id === "px-duell");
du.tafel = [window.DUELL_TAFEL || { titel: "⚔️ Duell: 1 gegen 1", html: `<ol class="schritte"><li>Ich ziehe <b>zwei Namen</b>. Die beiden <b>stehen kurz auf</b>.</li><li>Alle sehen dieselbe Frage und tippen mit.</li><li>Ich löse auf. Die zwei lesen den richtigen Satz laut vor.</li></ol>` }];
du.aufgaben = [{ id: "px-duell-d0", typ: "duell", minuten: 10, titel: "Duell: Lektion 3", fragen: 3, pool, anleitung: "Zwei stehen kurz auf und beantworten 3 Fragen. Alle anderen raten am Platz mit." }];
L3.minuten = L3.bloecke.reduce((a, b) => a + b.minuten, 0);
})();
