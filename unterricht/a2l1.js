/* =========================================================
   BEGLEITLEKTION · Buch A2.1 · Lektion 1 „Sind Sie neu hier?“ (Buch S. 14–21)
   EIN Plan für die ganze Lektion, Abschnitte in Buch-Reihenfolge – live mit Tafel + Handy,
   zu Hause dieselben Übungen allein (unterricht.html?solo=a2l1).
   Audio-Aufgaben aus dem Buch sind bewusst nicht dabei.
   Aufgaben mit frei:true (Wörter in der Muttersprache) sehen die Jugendlichen
   zu Hause erst, wenn die Lehrkraft sie in der Konsole freischaltet.
   Neue Lektion: diese Datei kopieren (a2l2.js …) und in unterricht.html einbinden.
   ========================================================= */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
window.BEGLEIT = window.BEGLEIT || [];

/* ---------- kleine Helfer ---------- */
const W = (f, o, tipp) => ({ f, o, tipp });                       /* wählen: o[0] ist richtig (wird gemischt) */
const S_ = (t, k, tipp) => ({ t, k, tipp });                      /* sortieren */
const B_ = (w, a, p, t) => ({ w, a: a || [w.join(" ").toLowerCase()], p: p === undefined || p === null ? "." : p, t });  /* Satz bauen */
const KX = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
const wl = zeilen => `<table class="wortliste">${zeilen.map(([w, b]) => `<tr><td>${w}</td><td><i>${b}</i></td></tr>`).join("")}</table>`;
const chat = zeilen => `<div class="chatbl">${zeilen.map(([r, t]) => `<div class="${r ? "r" : ""}"><b>${r ? zeilen.namen[1] : zeilen.namen[0]}:</b> ${t}</div>`).join("")}</div>`;
const NUR_LIVE = "Theater, Blitzrunden, Lügendetektor und Duell machen wir zusammen im Kurs.";
const THEATER_TAFEL = (chips) => ({ titel: "🎭 Theater zu dritt: So geht es", html: `<p>Ihr arbeitet in Gruppen zu dritt – <b>am Platz</b>. Jede Gruppe hat eine Szene. Am Handy seht ihr eure Rolle.</p>
  <ol class="schritte"><li><b>Schritt 1 · Lücken (4 Min.):</b> Lies deine Sätze. Wähle die richtigen Wörter.</li>
  <li><b>Schritt 2 · Üben (6 Min.):</b> Lest den Dialog zusammen – <b>zweimal</b>. Laut und langsam!</li>
  <li><b>Schritt 3 · Vorspielen:</b> Wer möchte, spielt vor der Klasse.</li></ol>
  <div class="chips">${chips.map(c => `<span>${c}</span>`).join("")}</div>` });
/* Eine Lektion = EIN Plan („a2l1“). Die Abschnitte unten folgen dem Buch; jeder Abschnitt liefert seine Blöcke. */
const L1 = { id: "a2l1", titel: "Lektion 1: Sind Sie neu hier?", kurz: "L1", untertitel: "Buch A2.1 · Lektion 1 „Sind Sie neu hier?“ · Punkte 1–8",
  buch: "A2.1", lektion: 1, lektionTitel: "Sind Sie neu hier?", seiten: "S. 14–21", nurLive: NUR_LIVE, bloecke: [], abschnitte: [] };
window.UNTERRICHT_PLAENE[L1.id] = L1; window.BEGLEIT.push(L1);
const plan = (nr, _alt, titel, text, seiten, bloecke) => {
  bloecke.forEach(B => { B.id = `k${nr}-${B.id}`;  B.aufgaben.forEach(A => { A.id = `${B.id}-${A.id}`; }); });
  L1.bloecke.push(...bloecke); L1.abschnitte.push({ nr, titel, text, seiten, bloecke: bloecke.map(B => B.id) });
  L1.minuten = L1.bloecke.reduce((a, b) => a + b.minuten, 0); L1.text = L1.abschnitte.map(a => a.titel).join(" · "); return { bloecke }; };

/* =====================================================================
   TAG 1 · Kennenlernen (Buch S. 14)
   ===================================================================== */
const T1_MUTTER = [
  { de: "das Büro", e: "🏢", x: "Hier arbeitet man am Schreibtisch.", fa: "دفتر کار", ar: "المكتب", kmr: "ofîs", ckb: "نووسینگە", uk: "офіс", ru: "офис" },
  { de: "vorstellen", e: "🤝", x: "„Das ist Frau Berg.“", fa: "معرفی کردن", ar: "يُعرِّف / يقدِّم", kmr: "dan naskirin", ckb: "ناساندن", uk: "представляти", ru: "представлять" },
  { de: "die Entschuldigung", e: "🙏", x: "„Sorry!“", fa: "ببخشید / عذرخواهی", ar: "عذراً / اعتذار", kmr: "bibore / lêborîn", ckb: "ببورە / لێبوردن", uk: "вибачення", ru: "извинение" },
  { de: "kennen", e: "👥", x: "Ich weiß, wer das ist.", fa: "شناختن", ar: "يعرف", kmr: "nas kirin", ckb: "ناسین", uk: "знати (когось)", ru: "знать (кого-то)" },
  { de: "zusammenarbeiten", e: "🧑‍🤝‍🧑", x: "die Arbeit gemeinsam machen", fa: "با هم کار کردن", ar: "يعمل معاً", kmr: "bi hev re xebitîn", ckb: "پێکەوە کارکردن", uk: "працювати разом", ru: "работать вместе" },
  { de: "der Kollege", e: "👨‍💼", x: "Er arbeitet mit mir zusammen.", fa: "همکار", ar: "الزميل", kmr: "hevkar", ckb: "هاوکار", uk: "колега", ru: "коллега" },
  { de: "der Termin", e: "📅", x: "um 10 Uhr bei der Bank", fa: "وقت ملاقات / قرار", ar: "الموعد", kmr: "randevû", ckb: "ژوان / کاتی دیاریکراو", uk: "призначена зустріч", ru: "назначенная встреча" },
  { de: "das Konto", e: "🏦", x: "Hier ist mein Geld in der Bank.", fa: "حساب بانکی", ar: "الحساب البنكي", kmr: "hesabê bankê", ckb: "هەژماری بانک", uk: "банківський рахунок", ru: "банковский счёт" },
  { de: "neu", e: "🆕", x: "erst seit Montag hier", fa: "جدید / تازه", ar: "جديد", kmr: "nû", ckb: "نوێ", uk: "новий", ru: "новый" },
  { de: "sich freuen", e: "😊", x: "„Freut mich!“", fa: "خوشحال شدن", ar: "يفرح", kmr: "kêfxweş bûn", ckb: "دڵخۆش بوون", uk: "радіти", ru: "радоваться" }
];

plan(1, "a2l1t1", "Kennenlernen", "Wortschatz · sich und andere vorstellen · du oder Sie? · Theater zu dritt · Quiz", "S. 14", [
  { id: "start", icon: "🚦", titel: "Start: Neues Buch!", minuten: 4,
    tafel: [
      { titel: "Neues Buch! Lektion 1: Sind Sie neu hier?", html: `<p>Diese Woche lernen wir:</p>
        <div class="chips"><span>👋 sich vorstellen</span><span>🧑‍💼 du oder Sie?</span><span>⏪ Was hast du schon gemacht?</span><span>❓ Warum? – weil …</span><span>🎁 Verben mit Dativ</span><span>🙏 höflich bitten</span><span>🏢 die erste Woche in der Firma</span></div>
        <h3>So arbeiten wir</h3><ol class="schritte"><li>📖 Wir arbeiten im <b>Buch</b>.</li><li>📱 Dazu: <b>Tafel + Handy</b> mit Übungen und Spielen.</li><li>🏠 Zu Hause: <b>Lernwelt → Lektion 1</b> – noch einmal üben.</li></ol>` },
      { titel: "🎤 Blitzrunde: Wer bist du?", html: `<p>Ich ziehe eine Person. Sie antwortet mit <b>einem ganzen Satz</b>.</p><div class="bsp">Ich heiße … und ich komme aus … · Ich wohne seit … in Plön.</div>` }
    ],
    aufgaben: [
      { id: "s1", typ: "sprechen", titel: "Blitzrunde: Wer bist du?", minuten: 3, anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
        saetze: ["Wie heißt du und woher kommst du?", "Seit wann wohnst du in Plön?", "Was machst du gern in der Freizeit?", "Wen kennst du hier im Kurs schon gut?", "Was ist dein Traumberuf?", "Welche Sprachen sprichst du?"] }
    ] },
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Neu hier", minuten: 12,
    tafel: [
      { titel: "🔤 Wichtige Wörter (1)", html: wl([["das Büro, die Büros", "Ich arbeite im Büro."], ["vorstellen", "Darf ich Ihnen Frau Berg vorstellen?"], ["die Entschuldigung", "Entschuldigung, wie ist Ihr Name?"], ["sich freuen", "Freut mich!"], ["kennen", "Kennt ihr euch?"], ["zusammenarbeiten", "Wir arbeiten zusammen."], ["der Kollege / die Kollegin", "Das ist meine Kollegin Betty."], ["der Termin, die Termine", "Ich habe um 10 Uhr einen Termin."], ["das Konto, die Konten", "Es geht um mein Konto."], ["neu", "Sind Sie neu hier?"]]) + `<p class="hinweis">Lerne Nomen <b>immer</b> mit der, die oder das – und mit Plural!</p>` }
    ],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Wörter und Bilder", hilfe: "nomen", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [
          { t: "Runde 1", p: [["das Büro", "🏢 Hier arbeitet man am Schreibtisch."], ["der Termin", "📅 um 10 Uhr bei der Bank sein"], ["das Konto", "🏦 Hier ist mein Geld in der Bank."], ["die Kollegin", "👩‍💼 Sie arbeitet mit mir zusammen."], ["neu", "🆕 erst seit Montag hier"]] },
          { t: "Runde 2", p: [["vorstellen", "🤝 „Das ist Frau Berg.“"], ["kennen", "👥 Ich weiß, wer das ist."], ["zusammenarbeiten", "🧑‍🤝‍🧑 die Arbeit gemeinsam machen"], ["die Entschuldigung", "🙏 „Sorry!“"], ["Freut mich!", "😊 Das sagt man nach „Ich heiße …“."]] }
        ] },
      { id: "w2", typ: "wahl", titel: "Welches Wort passt?", anleitung: "Lies den Satz. Tippe das passende Wort.",
        items: [
          W("___, wie ist Ihr Name?", ["Entschuldigung", "Freut mich", "Willkommen"], "Höflich fragen: Entschuldigung, …"),
          W("Darf ich Ihnen meine Kollegin ___?", ["vorstellen", "kennen", "heißen"], "Eine Person vorstellen = sagen, wer sie ist."),
          W("___ ihr euch schon? – Ja, wir sind Freunde.", ["Kennt", "Heißt", "Freut"]),
          W("Hallo, ich bin Ivan. – ___! Ich bin Tim.", ["Freut mich", "Entschuldigung", "Bitte schön"]),
          W("Frau Weber und ich arbeiten ___. Wir sind ein Team.", ["zusammen", "neu", "früh"]),
          W("Ich habe heute um 10 Uhr einen ___ bei der Bank.", ["Termin", "Konto", "Kollegen"]),
          W("Ich bin ___ hier. Ich arbeite erst seit Montag in der Firma.", ["neu", "alt", "müde"]),
          W("Was kann ich für Sie tun? – Es geht um mein ___.", ["Konto", "Büro", "Termin"], "Geld in der Bank → das Konto")
        ] },
      { id: "w3", typ: "sortieren", titel: "der, die oder das?", hilfe: "artikel", hinweis: "Lerne jedes Nomen mit der, die oder das!", anleitung: "Tippe den richtigen Artikel.",
        koerbe: [{ k: "der", t: "der" }, { k: "die", t: "die" }, { k: "das", t: "das" }],
        items: [S_("Büro", "das"), S_("Termin", "der"), S_("Konto", "das"), S_("Kollege", "der"), S_("Kollegin", "die", "Frau → die Kollegin"), S_("Entschuldigung", "die", "-ung → immer die"),
          S_("Name", "der"), S_("Team", "das"), S_("Firma", "die"), S_("Chef", "der")] },
      { id: "w4", typ: "paare", frei: true, titel: "🌍 Wörter in deiner Sprache: Kennenlernen", hilfe: "nomen", proRunde: 5,
        anleitung: "Tippe links das deutsche Wort. Tippe dann rechts das Wort in deiner Sprache.", woerter: T1_MUTTER }
    ] },
  { id: "vorstellen", icon: "👋", titel: "Sich und andere vorstellen", minuten: 12,
    tafel: [
      { titel: "👋 Sich vorstellen – andere vorstellen", html: `<div class="zwei-sp"><div class="box-blau"><h3>🙋 sich selbst vorstellen</h3><p>Hallo! / Guten Tag!<br>Ich bin … / Ich heiße …<br>Mein Name ist …<br>Wie heißt du? / Wie heißen Sie?</p></div>
        <div class="box-gruen"><h3>👉 andere vorstellen</h3><p>Kennt ihr euch? / Kennen Sie sich?<br>Das ist …<br>Darf ich dir / Ihnen … vorstellen?<br>Freut mich!</p></div></div>` },
      { titel: "🧑‍💼 du oder Sie?", html: `<div class="zwei-sp"><div class="box-blau"><h3>👋 du</h3><p>Freunde, Familie<br>Kinder und Jugendliche<br>oft Kollegen: „Bei uns sagen alle <b>du</b>.“</p><div class="bsp">Wie heißt <b>du</b>? · Kennt <b>ihr</b> euch?</div></div>
        <div class="box-gruen"><h3>🤝 Sie</h3><p>fremde Erwachsene<br>Amt, Bank, Arzt<br>oft die Chefin / der Chef</p><div class="bsp">Wie heißen <b>Sie</b>? · Kennen <b>Sie</b> sich?</div></div></div>
        <p class="hinweis">Unsicher? Sag zuerst <b>Sie</b>. Vielleicht sagt die andere Person dann: „Sag doch du!“</p>` }
    ],
    aufgaben: [
      { id: "v1", typ: "sortieren", titel: "du oder Sie?", hilfe: "vorstellen", anleitung: "Lies die Situation. Sagst du du oder Sie?",
        hinweis: "Freunde, Familie, Kinder, Jugendliche → du. Fremde Erwachsene, Amt, Bank, Arzt → Sie.",
        koerbe: [{ k: "du", t: "👋 du" }, { k: "Sie", t: "🤝 Sie" }],
        items: [S_("Du sprichst mit deinem besten Freund.", "du"), S_("Du bist in der Bank und sprichst mit der Mitarbeiterin.", "Sie"), S_("Du fragst ein Kind im Park nach dem Namen.", "du"),
          S_("Du hast einen Termin beim Arzt.", "Sie"), S_("Deine neuen Kollegen sagen: „Bei uns sagen alle du.“", "du"), S_("Du fragst eine fremde Frau auf der Straße nach dem Weg.", "Sie"),
          S_("Du schreibst deiner Schwester eine Nachricht.", "du"), S_("Du sprichst im Jobcenter mit Herrn Krüger.", "Sie"), S_("Du triffst Jugendliche im Jugendtreff.", "du"), S_("Du rufst bei einer Firma an und fragst nach einem Praktikum.", "Sie")] },
      { id: "v2", typ: "wahl", titel: "Was passt? Reagiere richtig!", hilfe: "vorstellen", anleitung: "Jemand sagt etwas. Was antwortest du?",
        items: [
          W("„Hallo, ich bin Ivan. Ich bin neu hier.“", ["Hallo Ivan, freut mich! Ich bin Tim.", "Nein, danke. Ich bin Tim.", "Entschuldigung, ich bin neu."]),
          W("„Darf ich Ihnen Frau Weber vorstellen?“", ["Guten Tag, Frau Weber. Freut mich.", "Ja, Frau Weber darf.", "Danke, ich habe keinen Hunger."]),
          W("„Kennt ihr euch schon?“", ["Nein, noch nicht. Hallo, ich bin Lena.", "Ja, ich kenne Plön.", "Nein, ich heiße nicht so."]),
          W("„Entschuldigung, wie ist Ihr Name?“", ["Mein Name ist Casas.", "Ich bin 19 Jahre alt.", "Mein Name ist gut."]),
          W("„Was kann ich für Sie tun?“", ["Ich habe eine Frage zu meinem Konto.", "Ich tue es gern.", "Danke, gleichfalls."]),
          W("„Unter Kollegen sagen wir hier du.“", ["Gut! Ich bin Ivan.", "Gut! Wie heißen Sie?", "Nein, ich sage nichts."]),
          W("„Das ist Betty. Sie arbeitet mit mir zusammen.“", ["Hallo Betty, freut mich!", "Hallo Betty, gute Besserung!", "Tschüss Betty, bis morgen!"]),
          W("Du triffst am ersten Tag den neuen Chef. Was sagst du?", ["Guten Tag, Herr Lang. Ich bin Ali Karimi.", "Hey Chef, was geht?", "Hallo, wie heißt du?"])
        ] },
      { id: "v3", typ: "bauen", titel: "Sätze bauen: vorstellen", hilfe: "satzbau", anleitung: "Tippe die Wörter in der richtigen Reihenfolge. Das Verb steht an Platz 2 – oder bei Ja/Nein-Fragen vorne.",
        items: [B_(["Darf", "ich", "Ihnen", "Frau", "Berg", "vorstellen"], null, "?"), B_(["Wie", "ist", "Ihr", "Name"], null, "?"),
          B_(["Unter", "Kollegen", "sagen", "wir", "hier", "du"], ["unter kollegen sagen wir hier du", "hier sagen wir unter kollegen du", "wir sagen hier unter kollegen du"]),
          B_(["Ich", "arbeite", "seit", "Montag", "in", "der", "Firma"], ["ich arbeite seit montag in der firma", "seit montag arbeite ich in der firma"]),
          B_(["Kennt", "ihr", "euch", "schon"], null, "?"), B_(["Das", "ist", "meine", "Kollegin", "Betty"])] }
    ] },
  { id: "theater", icon: "🎭", titel: "Theater zu dritt: Neu hier!", minuten: 10,
    tafel: [THEATER_TAFEL(["🏢 Der erste Tag im Büro", "🏦 In der Bank", "🏀 Im Jugendtreff"])],
    aufgaben: [
      { id: "t1", typ: "theater", minuten: 4, schrittMin: [4, 6, 2], titel: "Theater: Neu hier!", hilfe: "vorstellen", anleitung: "Jede Gruppe bekommt eine Szene. Die Lehrkraft sagt, wann der nächste Schritt beginnt.",
        szenen: [
          { id: "buero", icon: "🏢", titel: "Der erste Tag im Büro", situation: "Ivan ist neu in der Firma. Die Chefin, Frau Weber, stellt ihn Tim vor.", rollen: ["Frau Weber", "Ivan", "Tim"],
            zeilen: [[0, "Guten Morgen, Tim! {Darf|Muss} ich dir unseren neuen Kollegen vorstellen?"], [0, "Das {ist|sind} Ivan Boyko. Er arbeitet ab heute bei uns."], [2, "Hallo Ivan! {Freut|Freue} mich. Ich bin Tim."],
              [1, "Hallo Tim! Freut mich {auch|nicht}."], [2, "Bei uns sagen alle {du|Sie}. Ist das okay?"], [1, "Ja, klar! Was {machst|macht} du hier in der Firma?"],
              [2, "Ich bin Teamleiter. Wir arbeiten {zusammen|zusammenarbeiten}."], [0, "Tim, {zeigst|zeigt} du Ivan das Büro?"], [2, "Gern! Komm {mit|vor}, Ivan!"]] },
          { id: "bank", icon: "🏦", titel: "In der Bank", situation: "Celia Casas hat einen Termin bei der Bank. Frau Schmid arbeitet dort. Ihr Kollege Herr Lang kommt dazu.", rollen: ["Frau Schmid", "Frau Casas", "Herr Lang"],
            zeilen: [[0, "Guten Tag! Was kann ich für {Sie|dich} tun?"], [1, "Guten Tag! Ich {habe|bin} um 10 Uhr einen Termin."], [0, "Entschuldigung, wie ist {Ihr|dein} Name?"],
              [1, "Mein Name {ist|heißt} Casas. Celia Casas."], [0, "Ah ja, Frau Casas. Es geht um {Ihr|Ihre} Konto, richtig?"], [1, "Ja, genau. Ich {möchte|möchten} ein Konto für meinen Lohn."],
              [2, "Hallo, Frau Schmid! Oh, Entschuldigung, Sie {haben|sind} Besuch."], [0, "Kein Problem. {Darf|Muss} ich Ihnen Herrn Lang vorstellen? Er hilft Ihnen gleich."], [2, "Guten Tag, Frau Casas. {Freut|Freuen} mich!"]] },
          { id: "treff", icon: "🏀", titel: "Im Jugendtreff", situation: "Sara ist neu in Plön. Ali kennt alle im Jugendtreff. Er stellt Sara und Leo vor.", rollen: ["Ali", "Sara", "Leo"],
            zeilen: [[0, "Hey Leo! {Kennt|Kennen} ihr euch schon? Das ist Sara."], [2, "Nein, noch nicht. Hallo Sara! Ich {bin|habe} Leo."], [1, "Hallo Leo! Freut {mich|dich}."],
              [2, "Bist du {neu|alt} in Plön?"], [1, "Ja, ich wohne erst seit zwei Wochen {hier|dort}."], [0, "Sara spielt super Basketball. Sie {spielt|spielen} jeden Tag."],
              [2, "Cool! Spielst du heute {mit|zusammen}?"], [1, "Ja, gern! Aber {wo|wie} ist hier der Ball?"], [-1, "Los geht's!"]] }
        ] }
    ] },
  { id: "quiz", icon: "⚡", titel: "Quiz: Neu hier?", minuten: 6,
    tafel: [{ titel: "⚡ Quiz mit 3 Leben", html: `<p>Alle antworten am Handy. Wer 3 Fehler hat, ist raus – rät aber weiter mit!</p>` }],
    aufgaben: [
      { id: "q1", typ: "quiz", leben: 3, titel: "Quiz: Neu hier?", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
        items: [
          { f: "Wie stellst du höflich eine Person vor?", o: ["Darf ich Ihnen Frau Berg vorstellen?", "Das da ist Berg.", "Wer ist Frau Berg?", "Frau Berg, kennen?"] },
          { f: "Was sagt man nach „Ich heiße Ivan.“?", o: ["Freut mich.", "Entschuldigung.", "Gute Besserung.", "Bis gleich."] },
          { f: "Mit wem sagst du Sie?", o: ["mit der Ärztin", "mit meinem Bruder", "mit einem Kind", "mit meiner Freundin"] },
          { f: "Kennt ___ euch? – Ja, wir sind Kollegen.", o: ["ihr", "du", "Sie", "wir"] },
          { f: "___ Büro", o: ["das", "der", "die", "den"] },
          { f: "Wie ist ___ Name? (höflich)", o: ["Ihr", "dein", "euer", "sein"] },
          { f: "„Unter Kollegen sagen wir hier du.“ Was bedeutet das?", o: ["Die Kollegen sagen du zueinander.", "Alle sagen Sie.", "Nur der Chef sagt du.", "Man darf nicht sprechen."] },
          { f: "„Was kann ich für Sie tun?“ – Was passt?", o: ["Ich habe einen Termin um 10 Uhr.", "Ich kann gut kochen.", "Ich tue nichts.", "Sie sind neu hier."] }
        ] }
    ] }
]);

/* =====================================================================
   TAG 2 · Was hast du schon gemacht? (Buch S. 15)
   ===================================================================== */
const NADIA = `<p>Hallo, ich bin <b>Nadia</b>, 19 Jahre alt. Ich komme aus Syrien und bin vor zwei Jahren nach Deutschland gekommen. Zuerst habe ich in Hamburg gewohnt. Dort habe ich einen Deutschkurs gemacht und im Kino gearbeitet – ich habe Popcorn verkauft.</p>
  <p>Letzten Sommer bin ich nach Plön umgezogen. Meine Tante wohnt hier. Jetzt mache ich ein Praktikum im Altenheim. Das gefällt mir sehr gut!</p>
  <p>Den Führerschein habe ich noch nicht gemacht, aber ich lerne schon für die Prüfung. Im Herbst möchte ich eine Ausbildung als Pflegefachfrau anfangen.</p>`;
plan(2, "a2l1t2", "Was hast du schon gemacht?", "Wortschatz · Perfekt: haben oder sein? · Lesen: Nadia · Lügendetektor · Sprechen zu zweit", "S. 15", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Ausbildung & Co.", minuten: 10,
    tafel: [
      { titel: "🔤 Wichtige Wörter (2)", html: wl([["die Ausbildung, -en", "eine Ausbildung machen"], ["der Führerschein, -e", "den Führerschein machen"], ["der Lkw, -s", "Lkw fahren"], ["das Praktikum, die Praktika", "ein Praktikum machen"], ["studieren", "an der Universität studieren"], ["heiraten", "Sie haben im Sommer geheiratet."], ["umziehen", "Wir ziehen nach Kiel um."], ["das Altenheim, -e", "Hier wohnen alte Menschen."], ["die Prüfung, -en", "eine Prüfung bestehen"]]) }
    ],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links den Ausdruck. Tippe dann rechts die passende Erklärung.",
        items: [
          { t: "Runde 1", p: [["eine Ausbildung machen", "🧑‍🔧 3 Jahre einen Beruf lernen"], ["den Führerschein machen", "🪪 die Prüfung für das Auto"], ["Lkw fahren", "🚚 mit einem großen Auto Waren bringen"], ["heiraten", "💍 „Ja, ich will!“"], ["umziehen", "📦 in eine neue Wohnung gehen"]] },
          { t: "Runde 2", p: [["studieren", "🎓 an der Universität lernen"], ["ein Praktikum machen", "🏥 ein paar Wochen in einer Firma mitarbeiten"], ["im Kino arbeiten", "🎬 Tickets und Popcorn verkaufen"], ["das Altenheim", "👵 Hier wohnen alte Menschen."], ["die Prüfung bestehen", "✅ Ich habe es geschafft!"]] }
        ] },
      { id: "w2", typ: "paare", titel: "Infinitiv und Partizip", hilfe: "perfekt", anleitung: "Welches Partizip gehört zu welchem Verb?",
        items: [
          { t: "Runde 1", p: [["machen", "gemacht"], ["fahren", "gefahren"], ["heiraten", "geheiratet"], ["studieren", "studiert"], ["umziehen", "umgezogen"]] },
          { t: "Runde 2", p: [["arbeiten", "gearbeitet"], ["anfangen", "angefangen"], ["kennenlernen", "kennengelernt"], ["kommen", "gekommen"], ["essen", "gegessen"]] }
        ] }
    ] },
  { id: "perfekt", icon: "⏪", titel: "Perfekt: haben oder sein?", minuten: 12,
    tafel: [
      { titel: "⏪ Was hast du schon gemacht?", html: `<table><tr><th></th><th>Platz 2</th><th></th><th>Ende</th></tr>
        <tr><td>Tim</td><td><b>hat</b></td><td>eine Ausbildung</td><td><b>gemacht</b>.</td></tr>
        <tr><td>Ivan</td><td><b>ist</b></td><td>drei Jahre Lkw</td><td><b>gefahren</b>.</td></tr>
        <tr><td>Betty</td><td><b>ist</b></td><td>nach Plön</td><td><b>umgezogen</b>.</td></tr>
        <tr><td>Celia</td><td><b>hat</b></td><td>im Sommer</td><td><b>geheiratet</b>.</td></tr></table>
        <div class="zwei-sp"><div class="box-blau"><h3>haben – fast immer</h3><p>gemacht, gearbeitet, geheiratet, studiert</p></div><div class="box-gruen"><h3>sein – Bewegung & Veränderung</h3><p>fahren → gefahren, kommen → gekommen<br>umziehen → umgezogen, aufstehen → aufgestanden</p></div></div>
        <p class="klein">Partizip: ge…t (gemacht) · ge…en (gefahren) · trennbar: um<b>ge</b>zogen · -ieren ohne ge: studiert</p>` }
    ],
    aufgaben: [
      { id: "p1", typ: "sortieren", titel: "haben oder sein?", hilfe: "perfekt", anleitung: "Tippe: Perfekt mit haben oder mit sein?",
        koerbe: [{ k: "haben", t: "haben" }, { k: "sein", t: "sein" }],
        items: [S_("eine Ausbildung gemacht", "haben"), S_("Lkw gefahren", "sein", "fahren = Bewegung → sein"), S_("studiert", "haben"), S_("geheiratet", "haben"), S_("umgezogen", "sein", "umziehen = Veränderung → sein"),
          S_("im Kino gearbeitet", "haben"), S_("nach Deutschland gekommen", "sein"), S_("früh aufgestanden", "sein"), S_("den Führerschein gemacht", "haben"), S_("ein Praktikum gemacht", "haben")] },
      { id: "p2", typ: "wahl", titel: "Perfekt: Was ist richtig?", hilfe: "perfekt", anleitung: "Lies den Satz. Tippe die richtige Form.",
        items: [
          W("Tim hat eine Ausbildung ___.", ["gemacht", "gemachen", "machte"]), W("Betty ist letztes Jahr ___. (umziehen)", ["umgezogen", "geumzogen", "umgezieht"], "trennbar: um-ge-zogen"),
          W("Celia hat im Sommer ___. (heiraten)", ["geheiratet", "geheiraten", "heiratet"]), W("Ivan hat in Kiel ___. (studieren)", ["studiert", "gestudiert", "studieren"], "-ieren → ohne ge: studiert"),
          W("Ich ___ schon mal Lkw gefahren.", ["bin", "habe", "hat"], "fahren → sein"), W("Wir ___ im Kino gearbeitet.", ["haben", "sind", "hat"]),
          W("___ du schon den Führerschein gemacht?", ["Hast", "Bist", "Hat"]), W("Mein Bruder ___ nach Hamburg umgezogen.", ["ist", "hat", "bin"])
        ] },
      { id: "p3", typ: "bauen", titel: "Sätze bauen: Perfekt", hilfe: "perfekt", anleitung: "haben/sein an Platz 2 – das Partizip ans Ende!",
        items: [B_(["Ich", "habe", "schon", "ein", "Praktikum", "gemacht"]), B_(["Tim", "ist", "letztes", "Jahr", "umgezogen"], ["tim ist letztes jahr umgezogen", "letztes jahr ist tim umgezogen"]),
          B_(["Hast", "du", "schon", "den", "Führerschein", "gemacht"], null, "?"), B_(["Ivan", "ist", "drei", "Jahre", "Lkw", "gefahren"], ["ivan ist drei jahre lkw gefahren", "drei jahre ist ivan lkw gefahren"]),
          B_(["Wir", "haben", "im", "Kino", "gearbeitet"]), B_(["Celia", "hat", "im", "Sommer", "geheiratet"], ["celia hat im sommer geheiratet", "im sommer hat celia geheiratet"])] }
    ] },
  { id: "lesen", icon: "📖", titel: "Lesen: Nadia erzählt", minuten: 8,
    tafel: [{ titel: "📖 Lesen: Nadia erzählt", html: `<p>Lies den Text am Handy. Beantworte dann die Fragen.</p><p class="hinweis">Tipp: Lies zuerst die Frage – dann such die Antwort im Text.</p>` }],
    aufgaben: [
      { id: "l1", typ: "wahl", titel: "Nadia erzählt", anleitung: "Lies den Text. Tippe die richtige Antwort. Den Text kannst du immer wieder öffnen.", textTitel: "Text: Nadia erzählt", text: NADIA,
        items: [
          W("Wie lange ist Nadia schon in Deutschland?", ["zwei Jahre", "zwei Monate", "neunzehn Jahre"]), W("Wo hat Nadia zuerst gewohnt?", ["in Hamburg", "in Plön", "in Kiel"]),
          W("Was hat Nadia im Kino gemacht?", ["Sie hat Popcorn verkauft.", "Sie hat Filme gesehen.", "Sie hat Tickets kontrolliert."]), W("Wer wohnt in Plön?", ["Nadias Tante", "Nadias Bruder", "Nadias Chefin"]),
          W("Was macht Nadia jetzt?", ["ein Praktikum im Altenheim", "eine Ausbildung im Kino", "einen Deutschkurs in Hamburg"]),
          W("Hat Nadia schon den Führerschein?", ["Nein, sie lernt noch für die Prüfung.", "Ja, seit letztem Sommer.", "Ja, sie ist schon Lkw gefahren."]),
          W("Was möchte Nadia im Herbst machen?", ["eine Ausbildung anfangen", "nach Hamburg umziehen", "heiraten"])
        ] }
    ] },
  { id: "luege", icon: "🤥", titel: "Lügendetektor: Ich habe schon …", minuten: 8,
    tafel: [{ titel: "🤥 Lügendetektor", html: `<ol class="schritte"><li>Ich ziehe <b>eine Person</b>. Sie überlegt sich <b>3 Sätze im Perfekt</b> über sich.</li>
      <li><b>Ein Satz ist gelogen.</b> Sie tippt geheim: Welcher?</li><li>Sie sagt die Sätze laut: <b>„Satz 1: … Satz 2: … Satz 3: …“</b></li><li>Alle stimmen ab: Welcher Satz war gelogen?</li></ol>
      <div class="bsp">Ich habe schon mal im Kino gearbeitet. · Ich bin schon dreimal umgezogen. · Ich habe schon einen Lkw gefahren.</div>` }],
    aufgaben: [
      { id: "g1", typ: "luege", minuten: 3, titel: "Lügendetektor: Was hast du schon gemacht?", hilfe: ["Ich habe schon mal … gemacht.", "Ich bin schon mal … gefahren.", "Ich habe schon in … gewohnt.", "Ich bin schon … umgezogen.", "Ich habe schon mal … gearbeitet.", "Ich habe noch nie …", "Ich habe schon … gesehen.", "Ich bin schon mal nach … geflogen."],
        anleitung: "Eine Person sagt 3 Sätze im Perfekt über sich. Ein Satz ist gelogen! Hör gut zu und tippe: Welcher Satz war gelogen – 1, 2 oder 3?" }
    ] },
  { id: "partner", icon: "🗣️", titel: "Sprechen zu zweit: Interview", minuten: 7,
    tafel: [{ titel: "🗣️ Sprechen zu zweit", html: `<ol class="schritte"><li>Ihr arbeitet zu zweit – <b>am Platz</b>.</li><li>A fragt, B antwortet mit ganzen Sätzen.</li><li>Dann „Nächste Karte“ – und Rollen tauschen.</li></ol>` }],
    aufgaben: [
      { id: "i1", typ: "partner", minuten: 6, titel: "Interview: Was hast du schon gemacht?", anleitung: "1. Lies deine Rolle. 2. A fragt, B antwortet mit ganzen Sätzen. 3. Fertig? Tippt „Nächste Karte“ – dann tauscht ihr die Rollen.",
        karten: [
          KX("Schule 🏫", "Frag: Wo bist du zur Schule gegangen? Wie lange?", ["Wo bist du zur Schule gegangen?", "Wie lange bist du zur Schule gegangen?"], "Antworte mit dem Perfekt.", ["Ich bin in … zur Schule gegangen.", "Ich bin … Jahre zur Schule gegangen."]),
          KX("Arbeit 💼", "Frag: Hast du schon mal gearbeitet? Wo?", ["Hast du schon mal gearbeitet?", "Wo hast du gearbeitet?", "Was hast du da gemacht?"], "Antworte. Noch nicht? Dann sag, was du möchtest.", ["Ja, ich habe in … gearbeitet.", "Nein, noch nicht. Aber ich möchte …"]),
          KX("Umziehen 📦", "Frag: Bist du schon mal umgezogen? Von wo nach wo?", ["Bist du schon mal umgezogen?", "Von wo nach wo?", "Wann war das?"], "Antworte mit „bin umgezogen“.", ["Ich bin von … nach … umgezogen.", "Das war vor … Jahren."]),
          KX("Pläne 🎯", "Frag: Was hast du schon gemacht? Was möchtest du noch machen?", ["Hast du schon den Führerschein gemacht?", "Was möchtest du später machen?"], "Sag 1 Satz im Perfekt und 1 Satz mit „möchte“.", ["Ich habe schon … gemacht.", "Später möchte ich eine Ausbildung als … machen."])
        ] }
    ] }
]);

/* =====================================================================
   TAG 3 · Warum? – weil (Buch S. 16)
   ===================================================================== */
const ALI_MINA = (() => { const z = [[0, "Hey Mina, kommst du heute zum Basketball? 🏀"], [1, "Hi Ali! Heute leider nicht 😕"], [0, "Warum nicht?"],
  [1, "Ich muss zu Hause bleiben, weil meine kleine Schwester krank ist."], [0, "Oh, gute Besserung! Und morgen?"], [1, "Morgen kann ich auch nicht, weil ich um 16 Uhr einen Termin beim Jobcenter habe."],
  [0, "Schade! Am Samstag spielen wir ein Turnier. Kommst du?"], [1, "Ja, auf jeden Fall! Aber ich komme ein bisschen später, weil ich bis 14 Uhr arbeite."], [0, "Kein Problem. Das Turnier fängt erst um 15 Uhr an. LG"]];
  z.namen = ["Ali", "Mina"]; return chat(z); })();
plan(3, "a2l1t3", "Warum? – weil …", "Wortschatz · Fragen zum Chat im Buch · weil: Verb am Ende · neuer Chat · Blitzrunde Warum?", "S. 16", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Mein Tag", minuten: 8,
    tafel: [
      { titel: "🔤 Wichtige Wörter (3)", html: wl([["frei haben", "Heute habe ich frei."], ["stressig", "Heute ist die Arbeit so stressig."], ["aufstehen", "Ich stehe um 6 Uhr auf."], ["anfangen", "Die Arbeit fängt um 8 Uhr an."], ["früh ↔ spät", "Ich gehe früh schlafen."], ["müde", "Ich bin müde."], ["vorher", "Vorher trinken wir einen Kaffee."], ["der Grund, die Gründe", "Was ist der Grund?"], ["weil", "…, weil ich müde bin."], ["LG", "= Liebe Grüße"]]) }
    ],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [
          { t: "Runde 1", p: [["früh", "🌅 um 6 Uhr morgens"], ["spät", "🌙 um 23 Uhr"], ["müde", "😴 Ich möchte schlafen."], ["stressig", "😫 viel Arbeit, wenig Zeit"], ["frei haben", "🏖️ heute keine Arbeit"]] },
          { t: "Runde 2", p: [["anfangen", "▶️ beginnen"], ["aufstehen", "🛏️ aus dem Bett kommen"], ["vorher", "⏮️ vor einer anderen Sache"], ["der Grund", "❓ die Antwort auf „Warum?“"], ["LG", "💌 Liebe Grüße"]] }
        ] },
      { id: "w2", typ: "wahl", titel: "Welches Wort passt?", anleitung: "Lies den Satz. Tippe das passende Wort.",
        items: [
          W("Heute arbeite ich nicht. Ich habe ___.", ["frei", "früh", "müde"]), W("Ich habe nur 5 Stunden geschlafen. Ich bin so ___!", ["müde", "frei", "stressig"]),
          W("Der Kurs fängt um 8:30 Uhr ___.", ["an", "auf", "vor"], "anfangen: Der Kurs fängt … an."), W("Ich ___ jeden Tag um 6 Uhr auf.", ["stehe", "fange", "habe"], "aufstehen: Ich stehe … auf."),
          W("Heute ist viel los im Büro. Es ist sehr ___.", ["stressig", "frei", "vorher"]), W("Wir gehen ins Kino. ___ essen wir eine Pizza.", ["Vorher", "Weil", "Spät"]),
          W("Warum? Was ist der ___?", ["Grund", "Termin", "Kollege"])
        ] }
    ] },
  { id: "buch", icon: "📖", titel: "Der Chat im Buch", minuten: 7,
    tafel: [{ titel: "📖 Buch S. 16: Der Chat von Betty und Celia", html: `<ol class="schritte"><li>Öffne das Buch auf <b>Seite 16</b>.</li><li>Lies den Chat (Aufgabe 3a).</li><li>Beantworte die Fragen am Handy.</li></ol>` }],
    aufgaben: [
      { id: "c1", typ: "wahl", titel: "Fragen zum Chat (Buch S. 16)", anleitung: "Lies den Chat im Buch auf S. 16. Tippe dann die richtige Antwort.",
        items: [
          W("Wo ist Celia gerade?", ["auf dem Balkon", "im Büro", "im Café Penz"]), W("Warum hat Celia Zeit?", ["Sie hat heute frei.", "Sie ist krank.", "Sie hat Urlaub in Spanien."]),
          W("Warum macht Betty eine Pause?", ["Heute ist es sehr stressig.", "Sie ist krank.", "Sie hat Hunger."]), W("Wie lange arbeitet Betty heute noch?", ["vier Stunden – bis 21 Uhr", "zwei Stunden – bis 18 Uhr", "acht Stunden – bis 23 Uhr"]),
          W("Warum geht Betty bald schlafen?", ["Die Arbeit fängt morgen früh an.", "Sie hat keine Lust auf Celia.", "Sie hat um 21 Uhr einen Termin."]),
          W("Wann und wo treffen sich die beiden?", ["morgen um 8 Uhr im Café Penz", "heute um 21 Uhr auf dem Balkon", "morgen um 8:30 Uhr im Büro"]),
          W("Was hat Celia um 8:30 Uhr?", ["einen Termin", "Arbeit", "einen Deutschkurs"])
        ] }
    ] },
  { id: "weil", icon: "❓", titel: "weil: Das Verb geht ans Ende!", minuten: 14,
    tafel: [
      { titel: "❓ Warum? – weil … Verb am Ende!", html: `<table><tr><th>Hauptsatz</th><th></th><th></th><th>Verb</th></tr>
        <tr><td>Celia chillt auf dem Balkon,</td><td class="rot"><b>weil</b></td><td>sie heute frei</td><td><b>hat</b>.</td></tr>
        <tr><td>Betty braucht eine Pause,</td><td class="rot"><b>weil</b></td><td>es heute so stressig</td><td><b>ist</b>.</td></tr>
        <tr><td>Betty geht früh schlafen,</td><td class="rot"><b>weil</b></td><td>die Arbeit morgen früh</td><td><b>anfängt</b>.</td></tr>
        <tr><td>Ich bleibe zu Hause,</td><td class="rot"><b>weil</b></td><td>ich lernen</td><td><b>muss</b>.</td></tr>
        <tr><td>Ich bin müde,</td><td class="rot"><b>weil</b></td><td>ich spät ins Bett gegangen</td><td><b>bin</b>.</td></tr></table>
        <p class="hinweis">✏️ Vor <b>weil</b> steht ein <b>Komma</b>. Das Verb steht <b>ganz am Ende</b>.</p>` },
      { titel: "❓ Drei Tricks", html: `<ol class="schritte"><li><b>trennbar:</b> an|fangen → …, weil die Arbeit früh <b>anfängt</b>. (wieder zusammen!)</li>
        <li><b>Modalverb:</b> …, weil ich lernen <b>muss</b>. (muss ganz am Ende)</li><li><b>Perfekt:</b> …, weil ich spät ins Bett gegangen <b>bin</b>. (bin / habe ganz am Ende)</li></ol>
        <div class="bsp">Warum lernst du Deutsch? – <b>Weil</b> ich hier eine Ausbildung machen <b>möchte</b>.</div>` }
    ],
    aufgaben: [
      { id: "x1", typ: "wahl", titel: "Welcher Satz ist richtig?", hilfe: "weil", anleitung: "Drei Sätze – nur einer ist richtig. Wo steht das Verb?",
        items: [
          W("Ich trinke Kaffee, …", ["…, weil ich müde bin.", "…, weil ich bin müde.", "…, weil bin ich müde."]),
          W("Sie geht früh schlafen, …", ["…, weil die Arbeit früh anfängt.", "…, weil die Arbeit fängt früh an.", "…, weil die Arbeit früh fängt an."], "trennbar: anfängt – zusammen am Ende"),
          W("Ich bleibe zu Hause, …", ["…, weil ich lernen muss.", "…, weil ich muss lernen.", "…, weil muss ich lernen."], "Modalverb ganz am Ende"),
          W("Er ist glücklich, …", ["…, weil er den Führerschein gemacht hat.", "…, weil er hat den Führerschein gemacht.", "…, weil er den Führerschein hat gemacht."], "Perfekt: hat ganz am Ende"),
          W("Wir machen eine Pause, …", ["…, weil es so stressig ist.", "…, weil ist es so stressig.", "…, weil es ist so stressig."]),
          W("Mina kommt später, …", ["…, weil sie bis 14 Uhr arbeitet.", "…, weil sie arbeitet bis 14 Uhr.", "…, weil arbeitet sie bis 14 Uhr."])
        ] },
      { id: "x2", typ: "wahl", titel: "Was steht am Ende?", hilfe: "weil", anleitung: "Tippe das Verb für das Ende.",
        items: [
          W("Celia hat Zeit, weil sie heute frei ___.", ["hat", "haben", "ist"]), W("Betty braucht eine Pause, weil es heute so stressig ___.", ["ist", "hat", "sind"]),
          W("Ich gehe früh ins Bett, weil ich um 6 Uhr ___.", ["aufstehe", "stehe auf", "aufstehen"], "trennbar nach weil: aufstehe (zusammen)"),
          W("Wir lernen viel, weil wir die Prüfung schaffen ___.", ["wollen", "will", "wollt"]), W("Tim ist müde, weil er gestern spät ins Bett gegangen ___.", ["ist", "hat", "war"], "gehen → sein: ist gegangen"),
          W("Celia spricht mit ihrem Chef, weil sie zwei Tage Urlaub ___.", ["braucht", "brauchen", "brauche"])
        ] },
      { id: "x3", typ: "bauen", titel: "Baue den weil-Satz", hilfe: "weil", anleitung: "Der erste Teil steht schon da. Baue den Teil mit weil. Das Verb kommt ans Ende!",
        items: [B_(["weil", "ich", "krank", "bin"], null, ".", "Ich bleibe heute zu Hause, …"), B_(["weil", "die", "Arbeit", "früh", "anfängt"], null, ".", "Betty geht früh schlafen, …"),
          B_(["weil", "er", "am", "Montag", "einen", "Test", "hat"], ["weil er am montag einen test hat", "weil er einen test am montag hat"], ".", "Ali lernt am Wochenende, …"),
          B_(["weil", "sie", "den", "Führerschein", "gemacht", "hat"], null, ".", "Sara ist glücklich, …"), B_(["weil", "wir", "sehr", "müde", "sind"], null, ".", "Wir trinken vorher einen Kaffee, …"),
          B_(["weil", "sie", "arbeiten", "muss"], null, ".", "Celia kann nicht kommen, …")] },
      { id: "x4", typ: "paare", titel: "Warum? Satzhälften", hilfe: "weil", anleitung: "Tippe links den Anfang. Tippe dann rechts den passenden Grund.",
        items: [{ t: "Was passt?", p: [["Ich gehe zum Arzt,", "weil ich Kopfschmerzen habe."], ["Ich kaufe Blumen,", "weil meine Mutter Geburtstag hat."], ["Wir machen eine Pause,", "weil es so stressig ist."], ["Er nimmt den Bus,", "weil sein Fahrrad kaputt ist."], ["Sie lernt jeden Tag Deutsch,", "weil sie eine Ausbildung machen möchte."]] }] }
    ] },
  { id: "chat", icon: "💬", titel: "Neuer Chat: Ali und Mina", minuten: 7,
    tafel: [{ titel: "💬 Ali und Mina chatten", html: `<p>Lies den Chat am Handy. Achte auf <b>weil</b> – wo steht das Verb?</p>` }],
    aufgaben: [
      { id: "c2", typ: "wahl", titel: "Ali und Mina", anleitung: "Lies den Chat. Tippe dann die richtige Antwort.", textTitel: "Chat: Ali und Mina", text: ALI_MINA,
        items: [
          W("Warum kommt Mina heute nicht zum Basketball?", ["Ihre kleine Schwester ist krank.", "Sie ist krank.", "Sie hat keine Lust."]), W("Was hat Mina morgen um 16 Uhr?", ["einen Termin beim Jobcenter", "Basketball", "ein Turnier"]),
          W("Wann fängt das Turnier an?", ["am Samstag um 15 Uhr", "heute um 16 Uhr", "am Sonntag um 14 Uhr"]), W("Warum kommt Mina am Samstag später?", ["Sie arbeitet bis 14 Uhr.", "Ihre Schwester ist krank.", "Sie hat einen Termin."]),
          W("Was bedeutet „LG“?", ["Liebe Grüße", "Leider gar nicht", "Lange gewartet"])
        ] }
    ] },
  { id: "blitz", icon: "🎤", titel: "Blitzrunde: Warum? – Weil …", minuten: 6,
    tafel: [{ titel: "🎤 Warum? – Weil …", html: `<p>Ich ziehe eine Person. Sie antwortet mit <b>weil</b> – das Verb ans Ende!</p><div class="bsp">Warum lernst du Deutsch? – Weil ich hier arbeiten <b>möchte</b>.</div>` }],
    aufgaben: [
      { id: "s2", typ: "sprechen", minuten: 6, titel: "Blitzrunde: Warum? – Weil …", anleitung: "Wer gezogen wird, antwortet mit einem weil-Satz.",
        saetze: ["Warum lernst du Deutsch?", "Warum bist du heute müde – oder nicht müde?", "Warum magst du deine Lieblingsstadt?", "Warum stehst du am Wochenende spät auf?", "Warum möchtest du (k)einen Führerschein machen?", "Warum ist Plön schön – oder langweilig?", "Warum hast du heute gute Laune?", "Warum trinkst du (keinen) Kaffee?"] }
    ] }
]);

/* =====================================================================
   TAG 4 · Verben mit Dativ · Dativ + Akkusativ (Buch S. 17–18)
   ===================================================================== */
const HOTEL = `<p><b>Neu im Team vom Hotel Seeblick – herzlich willkommen!</b></p><p>Liebe neue Kolleginnen und Kollegen,</p>
  <p>• Am ersten Tag zeigt Ihnen Herr Petersen das Hotel. Er ist der Hausmeister. Er gibt Ihnen auch den Schlüssel für Ihren Schrank.</p>
  <p>• Die Arbeitskleidung bekommen Sie von Frau Yilmaz. Sie leitet die Küche.</p>
  <p>• Ihre Teamleiterin heißt Anna Krüger. Sie erklärt Ihnen die Arbeit und gibt Ihnen jeden Morgen die Aufträge.</p>
  <p>• Bitte schicken Sie dem Personalbüro bis Freitag eine Kopie von Ihrem Ausweis.</p><p>Wir wünschen Ihnen viel Freude bei uns!<br>Ihr Hotel-Team</p>`;
const T4_MUTTER = [
  { de: "die Firma", e: "🏭", x: "Hier arbeiten viele Menschen.", fa: "شرکت", ar: "الشركة", kmr: "şirket", ckb: "کۆمپانیا", uk: "фірма", ru: "фирма" },
  { de: "der Chef", e: "👨‍💼", x: "die Nummer 1 in der Firma", fa: "رئیس", ar: "المدير", kmr: "şef / serok", ckb: "بەڕێوەبەر", uk: "начальник", ru: "начальник" },
  { de: "der Hausmeister", e: "🔧", x: "Er repariert und hat die Schlüssel.", fa: "سرایدار", ar: "عامل الصيانة", kmr: "xizmetkarê avahiyê", ckb: "پاسەوانی بینا", uk: "завгосп", ru: "завхоз" },
  { de: "der Schlüssel", e: "🔑", x: "Damit macht man die Tür auf.", fa: "کلید", ar: "المفتاح", kmr: "kilîl", ckb: "کلیل", uk: "ключ", ru: "ключ" },
  { de: "die Arbeitskleidung", e: "🦺", x: "Das trägt man bei der Arbeit.", fa: "لباس کار", ar: "ملابس العمل", kmr: "cilên kar", ckb: "جلی کار", uk: "робочий одяг", ru: "рабочая одежда" },
  { de: "erklären", e: "💬", x: "sagen, wie etwas geht", fa: "توضیح دادن", ar: "يشرح", kmr: "rave kirin", ckb: "ڕوونکردنەوە", uk: "пояснювати", ru: "объяснять" },
  { de: "zeigen", e: "👉", x: "„Schau mal, hier ist …“", fa: "نشان دادن", ar: "يُري / يعرض", kmr: "nîşan dan", ckb: "نیشاندان", uk: "показувати", ru: "показывать" },
  { de: "helfen", e: "🤲", x: "Ich mache es mit dir zusammen.", fa: "کمک کردن", ar: "يساعد", kmr: "alîkarî kirin", ckb: "یارمەتیدان", uk: "допомагати", ru: "помогать" },
  { de: "gehören", e: "🏷️", x: "„Das ist meins.“", fa: "مال کسی بودن", ar: "يخصّ", kmr: "yê kesekî bûn", ckb: "هی کەسێک بوون", uk: "належати", ru: "принадлежать" },
  { de: "gefallen", e: "😍", x: "„Das finde ich schön.“", fa: "خوش آمدن (از چیزی)", ar: "يُعجِب", kmr: "xweş hatin", ckb: "بەدڵ بوون", uk: "подобатися", ru: "нравиться" }
];
plan(4, "a2l1t4", "Wem? Verben mit Dativ", "Wortschatz Firma · Verben mit Dativ · Dativ + Akkusativ · Lesen: Hotel Seeblick · Karten-Spiel", "S. 17–18", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: In der Firma", minuten: 10,
    tafel: [
      { titel: "🔤 Wichtige Wörter (4)", html: wl([["die Firma, die Firmen", "Ich arbeite in einer Firma."], ["der Chef, -s / die Chefin, -nen", "Die Chefin heißt Frau Weber."], ["das Team, -s", "Herzlich willkommen im Team!"], ["der Teamleiter / die Teamleiterin", "Er gibt Ihnen die Aufträge."], ["der Hausmeister / die Hausmeisterin", "Er zeigt Ihnen die Garderobe."], ["das Personalbüro, -s", "Geben Sie die Dokumente im Personalbüro ab."], ["die Arbeitskleidung", "Die Arbeitskleidung bekommen Sie vom Hausmeister."], ["der Schlüssel, -", "der Schlüssel für den Schrank"], ["erklären · zeigen · wünschen", "Wir wünschen Ihnen viel Freude!"], ["gehören · danken · gefallen", "Das gehört mir. · Danke!"]]) }
    ],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Wer? Was? In der Firma", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [
          { t: "Runde 1", p: [["der Hausmeister", "🔧 Er repariert und hat die Schlüssel."], ["das Personalbüro", "🗂️ Hier gibt man die Dokumente ab."], ["die Arbeitskleidung", "🦺 Das trägt man bei der Arbeit."], ["der Schlüssel", "🔑 Damit macht man die Tür auf."], ["der Teamleiter", "👨‍💼 Er leitet ein Team und gibt Aufträge."]] },
          { t: "Runde 2", p: [["die Firma", "🏭 Hier arbeiten viele Menschen."], ["die Chefin", "👩‍💼 Sie ist die Nummer 1 in der Firma."], ["erklären", "💬 sagen, wie etwas geht"], ["wünschen", "🍀 „Viel Erfolg!“ sagen"], ["Herzlich willkommen!", "🎉 „Schön, dass du da bist!“"]] }
        ] },
      { id: "w2", typ: "paare", frei: true, titel: "🌍 Wörter in deiner Sprache: Firma", proRunde: 5,
        anleitung: "Tippe links das deutsche Wort. Tippe dann rechts das Wort in deiner Sprache.", woerter: T4_MUTTER }
    ] },
  { id: "dativ", icon: "🎁", titel: "Verben mit Dativ", minuten: 12,
    tafel: [
      { titel: "🎁 Wem? Verben mit Dativ", html: `<p><b>helfen · danken · gefallen · gehören · schmecken</b> → immer <b>Dativ</b> (Wem?)</p>
        <table><tr><th>ich</th><th>du</th><th>er / es</th><th>sie</th><th>wir</th><th>ihr</th><th>sie / Sie</th></tr><tr><td><b>mir</b></td><td><b>dir</b></td><td><b>ihm</b></td><td><b>ihr</b></td><td><b>uns</b></td><td><b>euch</b></td><td><b>ihnen / Ihnen</b></td></tr></table>
        <div class="bsp">Warten Sie, ich helfe <b>Ihnen</b>. · Die Socken gefallen <b>mir</b> gut. · Ich danke <b>dir</b>! · Schmeckt <b>dir</b> die Pizza?</div>` },
      { titel: "🎁 Dativ mit Artikel", html: `<table><tr><th></th><th>Nominativ</th><th>Dativ</th></tr><tr><td>der</td><td>der Mann</td><td><b>dem</b> Mann</td></tr><tr><td>das</td><td>das Kind</td><td><b>dem</b> Kind</td></tr><tr><td>die</td><td>die Frau</td><td><b>der</b> Frau</td></tr><tr><td>Plural</td><td>die Kinder</td><td><b>den</b> Kinder<b class="rot">n</b></td></tr></table>
        <div class="bsp">Der Wagen gehört <b>dem</b> Mann. · Ich helfe <b>meiner</b> Mutter. · Das Eis schmeckt <b>den</b> Kinder<b>n</b>.</div>` }
    ],
    aufgaben: [
      { id: "d1", typ: "wahl", titel: "mir, dir, ihm …?", hilfe: "dativverb", anleitung: "Tippe das richtige Wort im Dativ.",
        items: [
          W("Kannst du ___ helfen? (ich)", ["mir", "mich", "ich"]), W("Die Jacke gefällt ___. (sie, eine Frau)", ["ihr", "sie", "ihm"]), W("Ich danke ___ für die Hilfe! (Sie)", ["Ihnen", "Sie", "Ihr"]),
          W("Gehört das Handy ___? (du)", ["dir", "dich", "du"]), W("Schmeckt ___ die Pizza? (ihr)", ["euch", "ihr", "ihnen"]), W("Der Ball gehört ___. (wir)", ["uns", "wir", "unser"]),
          W("Wir helfen ___ beim Umzug. (er)", ["ihm", "ihn", "er"]), W("Die Socken gefallen ___ gut. (ich)", ["mir", "mich", "meine"])
        ] },
      { id: "d2", typ: "wahl", titel: "dem oder der?", hilfe: "dativ", anleitung: "der/das → dem · die → der · Plural → den …n",
        items: [
          W("Der Wagen gehört ___ Mann.", ["dem", "den", "der"]), W("Ich helfe ___ Frau.", ["der", "die", "dem"]), W("Das Eis schmeckt ___ Kind.", ["dem", "das", "den"]),
          W("Die Blumen gefallen ___ Kolleginnen.", ["den", "die", "der"], "Plural im Dativ: den"), W("Wir danken ___ Chef.", ["dem", "den", "der"]), W("Die Tasche gehört ___ Freundin.", ["meiner", "meine", "meinem"])
        ] },
      { id: "d3", typ: "bauen", titel: "Sätze bauen: Dativ", hilfe: "dativverb", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["Die", "Socken", "gefallen", "mir", "gut"], ["die socken gefallen mir gut", "mir gefallen die socken gut"]), B_(["Der", "Wagen", "gehört", "dem", "Mann"]),
          B_(["Kann", "ich", "Ihnen", "helfen"], null, "?"), B_(["Ich", "danke", "dir", "für", "die", "Hilfe"], ["ich danke dir für die hilfe", "für die hilfe danke ich dir"], "!"),
          B_(["Schmeckt", "dir", "der", "Kuchen"], null, "?"), B_(["Wem", "gehört", "die", "Tasche"], null, "?")] }
    ] },
  { id: "datakk", icon: "📦", titel: "Wem? + Was? Dativ und Akkusativ", minuten: 14,
    tafel: [
      { titel: "📦 Wem? (Person) + Was? (Sache)", html: `<table><tr><th>Wer?</th><th>Verb</th><th>Wem? · Dativ</th><th>Was? · Akkusativ</th></tr>
        <tr><td>Der Teamleiter</td><td><b>erklärt</b></td><td class="rot">dem Mitarbeiter</td><td>die Arbeit.</td></tr>
        <tr><td>Der Hausmeister</td><td><b>zeigt</b></td><td class="rot">Ivan</td><td>die Garderobe.</td></tr>
        <tr><td>Ich</td><td><b>schenke</b></td><td class="rot">meiner Mutter</td><td>einen Schal.</td></tr>
        <tr><td>Wir</td><td><b>wünschen</b></td><td class="rot">Ihnen</td><td>viel Freude.</td></tr></table>
        <div class="chips"><span>geben</span><span>zeigen</span><span>erklären</span><span>bringen</span><span>kaufen</span><span>schenken</span><span>wünschen</span><span>mitbringen</span><span>schicken</span><span>schreiben</span></div>
        <p class="hinweis">Meistens: zuerst die <b>Person</b> (Wem?), dann die <b>Sache</b> (Was?).</p>` }
    ],
    aufgaben: [
      { id: "a1", typ: "wahl", titel: "Wem? Was? – Was ist richtig?", hilfe: "datakk", anleitung: "Tippe das richtige Wort.",
        items: [
          W("Der Chef wünscht ___ Mitarbeiter viel Erfolg.", ["dem", "den", "der"], "Wem? → dem Mitarbeiter"), W("Der Hausmeister gibt Ivan ___ Schlüssel.", ["den", "dem", "der"], "Was? → den Schlüssel (Akkusativ)"),
          W("Die Teamleiterin zeigt ___ Mitarbeiterin die Firma.", ["der", "die", "den"]), W("Die Chefin schickt ___ Kundin eine Mail.", ["der", "die", "dem"]),
          W("Tim schreibt ___ Freundin eine Nachricht.", ["seiner", "seine", "seinen"]), W("Kannst du ___ den Weg zeigen? (ich)", ["mir", "mich", "ich"]),
          W("Ich bringe der Kollegin ___ Kaffee.", ["einen", "einem", "ein"], "Was? → einen Kaffee (Akkusativ)"), W("Wir schenken ___ einen Gutschein. (er)", ["ihm", "ihn", "er"])
        ] },
      { id: "a2", typ: "bauen", titel: "Sätze bauen: Wem? + Was?", hilfe: "datakk", anleitung: "Zuerst die Person (Wem?), dann die Sache (Was?).",
        items: [B_(["Der", "Chef", "wünscht", "dem", "Mitarbeiter", "viel", "Erfolg"]), B_(["Der", "Hausmeister", "gibt", "ihm", "den", "Schlüssel"]),
          B_(["Die", "Teamleiterin", "zeigt", "der", "Mitarbeiterin", "die", "Firma"]), B_(["Ich", "bringe", "der", "Kollegin", "einen", "Kaffee"]),
          B_(["Tim", "schreibt", "seiner", "Freundin", "eine", "Nachricht"]), B_(["Kannst", "du", "mir", "das", "Formular", "erklären"], null, "?")] },
      { id: "a3", typ: "wahl", titel: "Lesen: Willkommen im Hotel Seeblick", anleitung: "Lies den Text. Tippe dann die richtige Antwort.", textTitel: "Text: Neu im Hotel Seeblick", text: HOTEL,
        items: [
          W("Wer zeigt den neuen Mitarbeitern das Hotel?", ["Herr Petersen, der Hausmeister", "Frau Yilmaz", "Anna Krüger"]), W("Von wem bekommt man den Schlüssel für den Schrank?", ["vom Hausmeister", "von der Teamleiterin", "vom Personalbüro"]),
          W("Wer gibt den Mitarbeitern die Arbeitskleidung?", ["Frau Yilmaz", "Herr Petersen", "Anna Krüger"]), W("Was macht Anna Krüger jeden Morgen?", ["Sie gibt die Aufträge.", "Sie leitet die Küche.", "Sie schickt eine Kopie."]),
          W("Was muss man bis Freitag machen?", ["dem Personalbüro eine Kopie vom Ausweis schicken", "den Schlüssel abgeben", "die Arbeitskleidung kaufen"]),
          W("Was wünscht das Team den neuen Kollegen?", ["viel Freude", "viel Glück beim Test", "gute Besserung"])
        ] }
    ] },
  { id: "karten", icon: "🃏", titel: "Karten-Spiel: Verb + Sache + Person", minuten: 8,
    tafel: [{ titel: "🃏 Karten-Spiel", html: `<ol class="schritte"><li>Ich ziehe eine Person. Sie bekommt <b>3 Karten</b>: Verb · Sache · Person.</li><li>Sie sagt einen Satz – <b>Wem?</b> vor <b>Was?</b></li><li>Alle hören zu: Stimmt der Dativ?</li></ol>
      <div class="bsp">bringen · der Kaffee · die Kollegin → Ich bringe <b>der Kollegin</b> <b>einen Kaffee</b>.</div>` }],
    aufgaben: [
      { id: "k1", typ: "sprechen", minuten: 8, titel: "Karten-Spiel: Sag einen Satz!", hilfe: "datakk", anleitung: "Wer gezogen wird, sagt einen Satz mit den 3 Karten: Person (Wem?) vor Sache (Was?).",
        saetze: ["bringen · der Kaffee · die Kollegin", "schenken · die Blumen · meine Mutter", "zeigen · das Büro · der neue Kollege", "erklären · die Aufgabe · die Praktikantin", "geben · der Schlüssel · der Mitarbeiter", "schicken · die Mail · der Chef", "kaufen · ein Eis · mein Bruder", "wünschen · viel Erfolg · du", "mitbringen · der Kuchen · das Team", "schreiben · eine Nachricht · meine Freundin"] }
    ] }
]);

/* =====================================================================
   TAG 5 · Höflich bitten · Die erste Woche (Buch S. 19–20)
   ===================================================================== */
plan(5, "a2l1t5", "Höflich bitten & die erste Woche", "Wortschatz · höflich bitten · Mails ordnen · Theater: Pizzeria, Büro, Nachbarn", "S. 19–20", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Bitten & erste Woche", minuten: 9,
    tafel: [
      { titel: "🔤 Wichtige Wörter (5)", html: wl([["Bescheid sagen", "Kannst du mir bitte Bescheid sagen?"], ["schließen", "Können Sie die Tür schließen?"], ["das Blatt, die Blätter", "Kannst du mir ein Blatt geben?"], ["höflich ↔ unhöflich", "Frag bitte höflich!"], ["freundlich ↔ unfreundlich", "Das klingt freundlich."], ["aufschreiben", "Können Sie das bitte aufschreiben?"], ["das Formular, -e · ausfüllen", "Ich fülle das Formular aus."], ["der Verkehr", "Es war viel Verkehr."], ["zurückkommen", "Ich komme um 5 zurück."], ["die Kantine, -n", "Wir essen in der Kantine."], ["kennenlernen · hoffen", "Ich hoffe, es geht dir gut."], ["vorbei", "Die erste Woche ist vorbei!"]]) }
    ],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [
          { t: "Runde 1", p: [["Bescheid sagen", "📲 eine Information geben"], ["schließen", "🚪 zumachen"], ["aufschreiben", "✍️ auf ein Blatt schreiben"], ["ausfüllen", "📝 ein Formular schreiben"], ["zurückkommen", "↩️ wieder da sein"]] },
          { t: "Runde 2", p: [["die Kantine", "🍽️ das Restaurant in der Firma"], ["der Verkehr", "🚗🚗🚗 viele Autos auf der Straße"], ["kennenlernen", "🤝 eine Person zum ersten Mal treffen"], ["vorbei", "🏁 fertig, zu Ende"], ["unfreundlich", "😠 nicht nett"]] }
        ] },
      { id: "w2", typ: "wahl", titel: "Welches Wort passt?", anleitung: "Lies den Satz. Tippe das passende Wort.",
        items: [
          W("Kannst du mir bitte ___ sagen? – Ja, ich rufe dich an.", ["Bescheid", "Formular", "Verkehr"]), W("Es ist kalt. Kannst du bitte das Fenster ___?", ["schließen", "ausfüllen", "kennenlernen"]),
          W("Bitte füllen Sie das Formular ___.", ["aus", "auf", "zurück"], "ausfüllen: Sie füllen … aus."), W("Mittags essen wir in der ___.", ["Kantine", "Tür", "Kollegin"]),
          W("Ich bin spät gekommen. Es war so viel ___ auf der Autobahn.", ["Verkehr", "Auftrag", "Termin"]), W("Die erste Woche ist schon ___.", ["vorbei", "zurück", "freundlich"]),
          W("Ich ___, es geht dir gut.", ["hoffe", "schließe", "lerne"])
        ] }
    ] },
  { id: "hoeflich", icon: "🙏", titel: "Höflich bitten", minuten: 13,
    tafel: [
      { titel: "🙏 Höflich bitten", html: `<table><tr><th>😠 unhöflich</th><th>😊 höflich</th></tr>
        <tr><td>Gib mir den Stift!</td><td>Kannst du mir <b>bitte</b> den Stift geben?</td></tr>
        <tr><td>Ich will Wasser.</td><td>Ich <b>hätte gern</b> ein Wasser, bitte.</td></tr>
        <tr><td>Mach das Fenster zu!</td><td><b>Kannst du bitte</b> das Fenster schließen?</td></tr>
        <tr><td>Erklären Sie mir das!</td><td><b>Können Sie</b> mir das <b>bitte</b> erklären?</td></tr>
        <tr><td>Die Rechnung!</td><td><b>Kann ich bitte</b> die Rechnung haben?</td></tr></table>
        <div class="chips"><span>Ich möchte gern …</span><span>Ich hätte gern …</span><span>Kannst du bitte …?</span><span>Können Sie bitte …?</span><span>Kann ich bitte … haben?</span></div>` },
      { titel: "🙏 Und die Antwort?", html: `<div class="zwei-sp"><div class="box-gruen"><h3>👍 Ja</h3><p>Ja, gern! · Klar! · Hier, bitte.<br>Das ist sehr nett, vielen Dank!</p></div><div class="box-blau"><h3>🙅 Nein – aber freundlich</h3><p>Tut mir leid, das geht leider nicht.<br>Leider nicht, ich brauche ihn selbst.</p></div></div>
        <p class="hinweis">🎵 Der Ton macht die Musik: Stimme freundlich, lächeln – und <b>bitte</b> und <b>danke</b> sagen!</p>` }
    ],
    aufgaben: [
      { id: "h1", typ: "sortieren", titel: "höflich oder unhöflich?", hilfe: "hoeflich", anleitung: "Ist der Satz höflich oder unhöflich?", hinweis: "bitte, eine Frage, möchte / hätte gern → höflich.",
        koerbe: [{ k: "h", t: "😊 höflich" }, { k: "u", t: "😠 unhöflich" }],
        items: [S_("Kannst du mir bitte helfen?", "h"), S_("Hilf mir!", "u"), S_("Ich hätte gern einen Tee.", "h"), S_("Tee! Schnell!", "u"), S_("Können Sie bitte das Fenster schließen?", "h"),
          S_("Fenster zu!", "u"), S_("Ich will jetzt zahlen.", "u"), S_("Kann ich bitte zahlen?", "h"), S_("Gib her!", "u"), S_("Entschuldigung, können Sie das bitte aufschreiben?", "h")] },
      { id: "h2", typ: "wahl", titel: "Was sagst du höflich?", hilfe: "hoeflich", anleitung: "Lies die Situation. Tippe den höflichen Satz.",
        items: [
          W("Du möchtest einen Kaffee im Café.", ["Ich hätte gern einen Kaffee, bitte.", "Kaffee!", "Ich will Kaffee."]), W("Du brauchst einen Stift von deiner Nachbarin.", ["Kannst du mir bitte einen Stift geben?", "Gib mir den Stift!", "Stift, schnell!"]),
          W("Du verstehst die Lehrerin nicht.", ["Können Sie das bitte noch einmal sagen?", "Was? Noch mal!", "Sag das noch mal!"]), W("Im Restaurant: Du willst bezahlen.", ["Kann ich bitte bezahlen?", "Zahlen! Jetzt!", "Ich gehe. Tschüss."]),
          W("Dein Kollege soll dir Bescheid sagen.", ["Kannst du mir bitte Bescheid sagen?", "Sag Bescheid!", "Du musst Bescheid sagen!"]),
          W("Im Amt: Du verstehst das Formular nicht.", ["Können Sie mir bitte das Formular erklären?", "Erklär mir das!", "Formular erklären!"]),
          W("„Kannst du mir bitte helfen?“ – Was antwortest du?", ["Ja, gern!", "Nein, mach doch selbst!", "Was willst du?"])
        ] },
      { id: "h3", typ: "bauen", titel: "Sätze bauen: höflich bitten", hilfe: "hoeflich", anleitung: "Bei Fragen steht das Verb vorne: Kannst du …? Können Sie …?",
        items: [B_(["Kannst", "du", "mir", "bitte", "das", "Salz", "geben"], ["kannst du mir bitte das salz geben", "kannst du mir das salz bitte geben"], "?"), B_(["Ich", "hätte", "gern", "eine", "Pizza", "Margherita"]),
          B_(["Können", "Sie", "das", "bitte", "aufschreiben"], ["können sie das bitte aufschreiben", "können sie bitte das aufschreiben"], "?"), B_(["Kann", "ich", "bitte", "einen", "Tisch", "für", "zwei", "Personen", "haben"], null, "?"),
          B_(["Ich", "möchte", "gern", "einen", "Termin", "machen"]), B_(["Kannst", "du", "bitte", "die", "Tür", "schließen"], ["kannst du bitte die tür schließen", "kannst du die tür bitte schließen"], "?")] }
    ] },
  { id: "woche", icon: "📧", titel: "Die erste Woche: Nachrichten ordnen", minuten: 10,
    tafel: [{ titel: "📧 Die erste Woche", html: `<p>Nadia macht ein Praktikum im Altenheim. Ivan fährt Lkw. Beide schreiben Nachrichten – aber die Sätze sind durcheinander!</p>
      <p class="hinweis">Tipp: Achte auf <b>Hallo …</b> (Anfang), <b>Montag → Dienstag → …</b> und <b>Liebe Grüße</b> (Ende).</p>` }],
    aufgaben: [
      { id: "m1", typ: "bauen", zeilen: true, titel: "Ordne die Nachricht!", hilfe: "perfekt", anleitung: "Tippe die Sätze in der richtigen Reihenfolge. Falsch? Tippe auf einen Satz oben – dann geht er zurück.",
        items: [
          B_(["Hallo Mina,", "meine erste Woche im Altenheim ist vorbei!", "Am Montag habe ich meine Chefin und das Team kennengelernt.", "Am Dienstag hat mir die Teamleiterin die Arbeit erklärt.", "Am Mittwoch habe ich ein Formular ausgefüllt und einen Schlüssel bekommen.", "Am Freitag haben wir zusammen in der Kantine gegessen.", "Ich hoffe, es geht dir gut. Liebe Grüße, Nadia"], null, "", "Nadia schreibt ihrer Freundin Mina."),
          B_(["Hallo Tim,", "ich komme heute später zurück.", "Es gibt so viel Verkehr auf der Autobahn.", "Kannst du bitte der Chefin Bescheid sagen?", "Danke! Bis später, Ivan"], null, "", "Ivan schreibt seinem Teamleiter Tim.")
        ] },
      { id: "m2", typ: "sprechen", minuten: 4, titel: "Blitzrunde: Deine letzte Woche", hilfe: "perfekt", anleitung: "Wer gezogen wird, antwortet mit einem Satz im Perfekt.",
        saetze: ["Was hast du letzte Woche gemacht?", "Wen hast du letzte Woche kennengelernt?", "Wo hast du letzte Woche gegessen?", "Was hast du am Wochenende gemacht?", "Wann bist du heute aufgestanden?", "Was war letzte Woche stressig?"] }
    ] },
  { id: "theater", icon: "🎭", titel: "Theater: Bitte, bitte!", minuten: 10,
    tafel: [THEATER_TAFEL(["🍕 In der Pizzeria", "🏢 Im Büro: Hilfe, bitte!", "🏠 Die neuen Nachbarn"])],
    aufgaben: [
      { id: "t1", typ: "theater", minuten: 4, schrittMin: [4, 6, 2], titel: "Theater: Bitte, bitte!", hilfe: "hoeflich", anleitung: "Jede Gruppe bekommt eine Szene. Die Lehrkraft sagt, wann der nächste Schritt beginnt.",
        szenen: [
          { id: "pizza", icon: "🍕", titel: "In der Pizzeria", situation: "Zwei Freunde essen in einer Pizzeria. Der Kellner ist sehr freundlich.", rollen: ["Gast 1", "Gast 2", "Kellner"],
            zeilen: [[2, "Guten Abend! Was {möchten|möchtest} Sie trinken?"], [0, "Ich {hätte|habe} gern eine Cola, bitte."], [1, "Und ich {möchte|möchten} ein Wasser."],
              [2, "Gern. Und was möchten Sie essen?"], [0, "Ich {nehme|nimmt} die Pizza Margherita."], [1, "{Können|Kann} Sie mir bitte etwas ohne Fleisch empfehlen?"],
              [2, "Ja, klar. Die Gemüse-Pizza ist sehr {gut|gern}."], [1, "Super, dann nehme ich {die|den} Gemüse-Pizza."], [0, "Entschuldigung, kann ich bitte noch {eine|einen} Serviette haben?"],
              [2, "Hier, bitte. {Guten|Gute} Appetit!"], [-1, "Danke schön!"]] },
          { id: "buero", icon: "🏢", titel: "Im Büro: Hilfe, bitte!", situation: "Frau Rahimi ist neu im Büro. Sie versteht ein Formular nicht. Ihr Kollege Tim hilft. Dann kommt die Chefin.", rollen: ["Frau Rahimi", "Tim", "Chefin"],
            zeilen: [[0, "Entschuldigung, Tim, {kannst|kann} du mir bitte helfen?"], [1, "Ja, gern! Was {ist|hat} das Problem?"], [0, "Ich verstehe das Formular nicht. Kannst du es mir bitte {erklären|erklärst}?"],
              [1, "Klar. Hier schreibst du deinen Namen und hier {deine|dein} Adresse."], [0, "Danke! Das ist sehr {nett|neu}."], [2, "Guten Tag, Frau Rahimi! Können Sie mir das Formular bitte bis 12 Uhr {geben|gibt}?"],
              [0, "Ja, natürlich. Ich {bringe|bringen} es Ihnen gleich."], [2, "Danke! Tim, sagst du mir bitte {Bescheid|Termin}, wenn du Zeit hast?"], [1, "Ja, gern. Ich {komme|kommst} in zehn Minuten."]] },
          { id: "nachbarn", icon: "🏠", titel: "Die neuen Nachbarn", situation: "Herr Haddad zieht heute in ein neues Haus. Er trifft seine Nachbarin Frau Brandt und ihren Sohn Paul.", rollen: ["Herr Haddad", "Frau Brandt", "Paul"],
            zeilen: [[0, "Hallo! Ich bin neu hier. Ich {wohne|wohnt} oben im zweiten Stock."], [1, "Herzlich willkommen! Ich bin Frau Brandt. Das ist {mein|meine} Sohn Paul."], [2, "Hallo! {Brauchen|Brauchst} Sie Hilfe beim Umzug?"],
              [0, "Oh, das ist sehr {freundlich|unfreundlich}! Kannst du mir bitte die Kiste tragen?"], [2, "Klar! Wo {soll|sollst} ich sie hinstellen?"], [0, "In die Küche, bitte. Frau Brandt, haben Sie vielleicht eine Leiter? Kann ich {sie|ihr} kurz haben?"],
              [1, "Ja, natürlich. Ich {bringe|bringt} sie Ihnen gleich."], [0, "Vielen Dank! Ich lade Sie bald zum Kaffee {ein|an}."], [-1, "Bis bald!"]] }
        ] }
    ] }
]);

/* =====================================================================
   TAG 6 · Neu im Team + Lektionsabschluss (Buch S. 21)
   ===================================================================== */
const T6 = plan(6, "a2l1t6", "Neu im Team + Abschluss", "Wortschatz · Fragen zum Forum im Buch · Wortschatz-Test · Duell · Quiz: Lektion-1-Profi", "S. 21", [
  { id: "wort", icon: "🔤", titel: "Lernwortschatz: Einstand feiern", minuten: 9,
    tafel: [
      { titel: "🔤 Wichtige Wörter (6)", html: wl([["der Einstand · die Einstandsfeier", "Wann feiern wir deinen Einstand?"], ["der Fahrer / die Fahrerin", "Ivan ist Fahrer."], ["am besten", "Wie mache ich das am besten?"], ["das Brötchen, - · das Knabberzeug", "Brötchen, Chips, Nüsse …"], ["die Spezialität, -en", "eine Spezialität aus meinem Land"], ["das Getränk, -e", "genug Getränke mitbringen"], ["peinlich", "Das war sehr peinlich!"], ["spätestens · ungefähr", "spätestens nach einem Monat · ungefähr 120 Leute"], ["übrigens · natürlich", "Übrigens: Donnerstag ist am besten."], ["die Kaffeepause, -n", "Kuchen für die Kaffeepause"], ["die Nachbarschaft · der Verein", "neu in der Nachbarschaft / im Verein"]]) }
    ],
    aufgaben: [
      { id: "w1", typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung.",
        items: [
          { t: "Runde 1", p: [["der Einstand", "🎉 eine kleine Feier: Ich bin neu in der Firma."], ["das Getränk", "🥤 Wasser, Saft, Cola …"], ["das Knabberzeug", "🥨 Chips, Salzstangen, Nüsse"], ["die Spezialität", "🥘 ein typisches Essen aus meinem Land"], ["peinlich", "😳 Oh nein! Alle sehen mich an."]] },
          { t: "Runde 2", p: [["spätestens", "⏰ nicht später als"], ["ungefähr", "≈ circa, etwa"], ["übrigens", "💡 noch eine Information: …"], ["die Nachbarschaft", "🏘️ die Menschen in meiner Straße"], ["der Verein", "⚽ ein Club, z. B. für Sport"]] }
        ] },
      { id: "w2", typ: "wahl", titel: "Welches Wort passt?", anleitung: "Lies den Satz. Tippe das passende Wort.",
        items: [
          W("Ich bin neu in der Firma. Am Donnerstag feiere ich meinen ___.", ["Einstand", "Verein", "Verkehr"]), W("Bring bitte genug ___ mit: Wasser, Saft und Cola.", ["Getränke", "Brötchen", "Spezialitäten"]),
          W("Feier ___ nach einem Monat – nicht später!", ["spätestens", "ungefähr", "übrigens"]), W("In der Firma arbeiten ___ 120 Leute.", ["ungefähr", "spätestens", "peinlich"]),
          W("Ich hatte zu wenig Getränke. Das war sehr ___!", ["peinlich", "natürlich", "freundlich"]), W("Mein Bruder spielt Fußball in einem ___.", ["Verein", "Einstand", "Getränk"]),
          W("Ich bringe Baklava mit. Das ist eine ___ aus meinem Land.", ["Spezialität", "Nachbarschaft", "Kantine"])
        ] }
    ] },
  { id: "forum", icon: "💻", titel: "Das Forum im Buch", minuten: 8,
    tafel: [{ titel: "💻 Buch S. 21: Neu im Team", html: `<ol class="schritte"><li>Öffne das Buch auf <b>Seite 21</b>.</li><li>Lies das Forum (Aufgabe 8a): Ivans Frage und die Antworten.</li><li>Beantworte die Fragen am Handy.</li></ol>` }],
    aufgaben: [
      { id: "f1", typ: "wahl", titel: "Fragen zum Forum (Buch S. 21)", anleitung: "Lies das Forum im Buch auf S. 21. Tippe dann die richtige Antwort.",
        items: [
          W("Was bedeutet „Einstand feiern“?", ["Ich bin neu in der Firma und lade die Kollegen ein.", "Ich feiere mit meiner Familie meinen neuen Job.", "Die Chefin macht eine Party für alle neuen Leute."]),
          W("Wie viele Leute arbeiten in Ivans Firma?", ["ungefähr 120", "ungefähr 12", "sieben oder acht"]), W("Was ist Ivan von Beruf?", ["Fahrer", "Hausmeister", "Koch"]),
          W("Thorsten sagt: Wo kann Ivan feiern?", ["in der Kantine oder im Raum für die Mitarbeiter", "in einer Pizzeria", "bei sich zu Hause"]),
          W("Was war für LuckyLuke peinlich?", ["Er hatte zu wenig Getränke.", "Er hatte keinen Kuchen.", "Niemand ist gekommen."]),
          W("Welcher Tag ist nach Miriam am besten?", ["Donnerstag", "Freitag", "Montag"]), W("Was soll Ivan nach Lotta mitbringen?", ["eine Spezialität aus seinem Land", "nur Brötchen", "Bier und Wein"])
        ] }
    ] },
  { id: "test", icon: "🏅", abschluss: true, titel: "Wortschatz-Test: Lektion 1", minuten: 8,
    tafel: [{ titel: "🏅 Wortschatz-Test", html: `<p>20 Wörter aus der ganzen Lektion – 4 Runden. Ohne Fehler? Dann bist du Wortschatz-Profi!</p>` }],
    aufgaben: [
      { id: "wt", typ: "paare", titel: "Wortschatz-Test: Lektion 1", anleitung: "Tippe links ein Wort. Tippe dann rechts die passende Erklärung. 4 Runden.",
        items: [
          { t: "Runde 1 · Kennenlernen", p: [["vorstellen", "🤝 „Das ist Frau Berg.“"], ["das Konto", "🏦 mein Geld in der Bank"], ["der Termin", "📅 um 10 Uhr bei der Bank sein"], ["die Ausbildung", "🧑‍🔧 3 Jahre einen Beruf lernen"], ["umziehen", "📦 in eine neue Wohnung gehen"]] },
          { t: "Runde 2 · Mein Tag", p: [["stressig", "😫 viel Arbeit, wenig Zeit"], ["frei haben", "🏖️ heute keine Arbeit"], ["anfangen", "▶️ beginnen"], ["müde", "😴 Ich möchte schlafen."], ["der Grund", "❓ die Antwort auf „Warum?“"]] },
          { t: "Runde 3 · In der Firma", p: [["der Hausmeister", "🔧 Er repariert und hat die Schlüssel."], ["das Personalbüro", "🗂️ Hier gibt man die Dokumente ab."], ["die Kantine", "🍽️ das Restaurant in der Firma"], ["das Formular", "📝 Das füllt man aus."], ["gehören", "🏷️ „Das ist meins.“"]] },
          { t: "Runde 4 · Neu im Team", p: [["Bescheid sagen", "📲 eine Information geben"], ["der Einstand", "🎉 Feier: Ich bin neu in der Firma."], ["peinlich", "😳 Oh nein! Alle sehen mich an."], ["ungefähr", "≈ circa, etwa"], ["höflich", "😊 mit „bitte“ und „danke“"]] }
        ] }
    ] },
  { id: "duell", icon: "⚔️", abschluss: true, titel: "Duell 1 gegen 1 (am Platz)", minuten: 10, tafel: [], aufgaben: [] },
  { id: "quiz", icon: "⚡", titel: "Quiz: Lektion-1-Profi", abschluss: true, minuten: 8,
    tafel: [{ titel: "⚡ Wer wird Lektion-1-Profi?", html: `<p>12 Fragen aus der ganzen Lektion. Alle antworten am Handy. 3 Leben!</p>` }],
    aufgaben: [
      { id: "q1", typ: "quiz", leben: 3, titel: "Wer wird Lektion-1-Profi?", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
        items: [
          { f: "„Darf ich Ihnen Herrn Lang ___?“", o: ["vorstellen", "kennen", "heißen", "freuen"] },
          { f: "Mit wem sagst du du?", o: ["mit meiner Schwester", "mit der Ärztin", "mit Herrn Krüger im Amt", "mit der Frau in der Bank"] },
          { f: "Betty ist nach Plön ___.", o: ["umgezogen", "umgezieht", "geumzogen", "umziehen"] },
          { f: "Ich ___ schon drei Jahre Lkw gefahren.", o: ["bin", "habe", "hat", "ist"] },
          { f: "Ich gehe früh ins Bett, weil ich müde ___.", o: ["bin", "habe", "ist", "sein"] },
          { f: "…, weil die Arbeit um 7 Uhr ___.", o: ["anfängt", "fängt an", "anfangen", "angefangen"] },
          { f: "Die Jacke gefällt ___. (ich)", o: ["mir", "mich", "ich", "mein"] },
          { f: "Der Ball gehört ___ Kind.", o: ["dem", "das", "den", "der"] },
          { f: "Der Teamleiter erklärt ___ Mitarbeiterin die Arbeit.", o: ["der", "die", "dem", "den"] },
          { f: "Was ist höflich?", o: ["Kann ich bitte zahlen?", "Zahlen!", "Ich will zahlen.", "Gib die Rechnung!"] },
          { f: "„Ich ___ gern einen Kaffee.“", o: ["hätte", "habe", "hat", "hatte"] },
          { f: "Was ist ein Einstand?", o: ["Ich bin neu und lade die Kollegen ein.", "Der erste Tag in der Schule.", "Eine Pause in der Kantine.", "Ein Termin im Personalbüro."] }
        ] }
    ] }
]);

/* Duell in Tag 6: Fragen aus allen Lücken-Sätzen („___“) der Tage 1–5 */
const pool = [];
L1.bloecke.filter(B => !B.id.startsWith("k6-")).forEach(B => B.aufgaben.forEach(A => {
  if (A.typ === "wahl") A.items.forEach(it => { if (it.f.includes("___")) pool.push({ f: it.f, o: it.o.slice(), tipp: it.tipp || "" }); }); }));
const du = T6.bloecke.find(B => B.id === "k6-duell");
du.tafel = [window.DUELL_TAFEL || { titel: "⚔️ Duell: 1 gegen 1", html: `<ol class="schritte"><li>Ich ziehe <b>zwei Namen</b>. Die beiden <b>stehen kurz auf</b>.</li><li>Alle sehen dieselbe Frage und tippen mit.</li><li>Ich löse auf. Die zwei lesen den richtigen Satz laut vor.</li></ol>` }];
du.aufgaben = [{ id: "k6-duell-d0", typ: "duell", minuten: 10, titel: "Duell: Lektion 1", fragen: 3, pool, anleitung: "Zwei stehen kurz auf und beantworten 3 Fragen. Alle anderen raten am Platz mit. Nach jeder Frage lesen die beiden den Satz laut vor." }];

/* =====================================================================
   STRUKTUR NACH BUCH-PUNKTEN 1–8 · Muttersprache · Live-Challenges
   ===================================================================== */
const MW = (de, e, x, fa, ar, kmr, ckb, uk, ru) => ({ de, e, x, fa, ar, kmr, ckb, uk, ru });
const BL = id => L1.bloecke.find(B => B.id === id);
const mutterPaare = (blockId, id, titel, woerter) => BL(blockId).aufgaben.push({ id: `${blockId}-${id}`, typ: "paare", frei: true, titel: "🌍 Wörter in deiner Sprache: " + titel, proRunde: 4,
  anleitung: "Tippe links das deutsche Wort. Tippe dann rechts das Wort in deiner Sprache.", woerter });
mutterPaare("k2-wort", "mt", "Ausbildung & Co.", [
  MW("die Ausbildung", "🧑‍🔧", "einen Beruf lernen", "دورهٔ آموزش حرفه‌ای", "التدريب المهني", "perwerdeya pîşeyî", "ڕاهێنانی پیشەیی", "професійне навчання", "профессиональное обучение"),
  MW("der Führerschein", "🪪", "Damit darf man Auto fahren.", "گواهینامهٔ رانندگی", "رخصة القيادة", "ehliyet", "مۆڵەتی شۆفێری", "водійські права", "водительские права"),
  MW("das Praktikum", "🏥", "ein paar Wochen in einer Firma", "کارآموزی", "التدريب العملي", "staj", "ڕاهێنانی کرداری", "практика", "практика"),
  MW("studieren", "🎓", "an der Universität lernen", "در دانشگاه تحصیل کردن", "يدرس في الجامعة", "li zanîngehê xwendin", "لە زانکۆ خوێندن", "навчатися в університеті", "учиться в университете"),
  MW("heiraten", "💍", "„Ja, ich will!“", "ازدواج کردن", "يتزوّج", "zewicîn", "هاوسەرگیری کردن", "одружуватися", "жениться / выйти замуж"),
  MW("umziehen", "📦", "in eine neue Wohnung gehen", "اسباب‌کشی کردن", "ينتقل إلى سكن جديد", "bar kirin", "گواستنەوەی ماڵ", "переїжджати", "переезжать"),
  MW("die Prüfung", "📝", "der Test am Ende", "امتحان", "الامتحان", "ezmûn", "تاقیکردنەوە", "іспит", "экзамен"),
  MW("das Altenheim", "👵", "Hier wohnen alte Menschen.", "خانهٔ سالمندان", "دار المسنين", "mala kalan", "خانەی بەساڵاچووان", "будинок для літніх людей", "дом престарелых")]);
mutterPaare("k3-wort", "mt", "Mein Tag", [
  MW("frei haben", "🏖️", "heute keine Arbeit", "تعطیل بودن", "عنده عطلة", "betlane bûn", "پشوو بوون", "мати вихідний", "иметь выходной"),
  MW("stressig", "😫", "viel Arbeit, wenig Zeit", "پراسترس", "مُرهِق", "bi stres", "پڕ لە فشار", "напружений", "напряжённый"),
  MW("aufstehen", "🛏️", "aus dem Bett kommen", "از خواب بلند شدن", "ينهض من النوم", "ji xewê rabûn", "لە خەو هەستان", "вставати", "вставать"),
  MW("anfangen", "▶️", "beginnen", "شروع کردن", "يبدأ", "dest pê kirin", "دەستپێکردن", "починати", "начинать"),
  MW("früh", "🌅", "um 6 Uhr morgens", "زود", "مبكّراً", "zû", "زوو", "рано", "рано"),
  MW("spät", "🌙", "um 23 Uhr", "دیر", "متأخراً", "dereng", "درەنگ", "пізно", "поздно"),
  MW("müde", "😴", "Ich möchte schlafen.", "خسته", "متعب", "westiyayî", "ماندوو", "втомлений", "уставший"),
  MW("der Grund", "❓", "die Antwort auf „Warum?“", "دلیل", "السبب", "sedem", "هۆکار", "причина", "причина")]);
mutterPaare("k5-wort", "mt", "Bitten & erste Woche", [
  MW("Bescheid sagen", "📲", "eine Information geben", "خبر دادن", "يُخبر", "agahdar kirin", "ئاگادار کردنەوە", "повідомити", "сообщить"),
  MW("schließen", "🚪", "zumachen", "بستن", "يُغلق", "girtin", "داخستن", "зачиняти", "закрывать"),
  MW("höflich", "🙏", "mit „bitte“ und „danke“", "مؤدب", "مهذّب", "bi rêz", "بە ڕێز", "ввічливий", "вежливый"),
  MW("freundlich", "😊", "nett", "مهربان", "لطيف", "dostane", "دۆستانە", "привітний", "приветливый"),
  MW("das Formular", "📄", "ein Blatt mit Fragen", "فرم", "الاستمارة", "form", "فۆرم", "бланк", "бланк"),
  MW("ausfüllen", "📝", "ein Formular schreiben", "پر کردن (فرم)", "يملأ استمارة", "dagirtin", "پڕکردنەوە", "заповнювати", "заполнять"),
  MW("der Verkehr", "🚗", "viele Autos auf der Straße", "ترافیک", "حركة المرور", "trafîk", "هاتوچۆ", "рух на дорогах", "дорожное движение"),
  MW("die Kantine", "🍽️", "das Restaurant in der Firma", "غذاخوری محل کار", "مطعم العمل", "xwaringeha kar", "چێشتخانەی شوێنی کار", "їдальня", "столовая")]);
mutterPaare("k6-wort", "mt", "Neu im Team", [
  MW("der Einstand", "🎉", "Feier: Ich bin neu in der Firma.", "مهمانی شروع کار", "حفلة البداية في العمل", "şahiya destpêka kar", "ئاهەنگی دەستپێکردنی کار", "частування на початку роботи", "угощение в честь начала работы"),
  MW("das Getränk", "🥤", "Wasser, Saft, Cola", "نوشیدنی", "المشروب", "vexwarin", "خواردنەوە", "напій", "напиток"),
  MW("die Spezialität", "🥘", "typisches Essen aus meinem Land", "غذای مخصوص", "أكلة مميّزة", "xwarina taybet", "خواردنی تایبەت", "фірмова страва", "фирменное блюдо"),
  MW("peinlich", "😳", "Oh nein! Alle sehen mich an.", "خجالت‌آور", "محرج", "şermok", "شەرمهێنەر", "соромно", "неловко"),
  MW("ungefähr", "≈", "circa, etwa", "تقریباً", "تقريباً", "nêzîkî", "نزیکەی", "приблизно", "примерно"),
  MW("die Kaffeepause", "☕", "kurze Pause mit Kaffee", "استراحت قهوه", "استراحة القهوة", "navbera qehweyê", "پشووی قاوە", "перерва на каву", "кофе-пауза"),
  MW("die Nachbarschaft", "🏘️", "die Menschen in meiner Straße", "همسایگی", "الجيران", "cîranî", "دراوسێیەتی", "сусідство", "соседство"),
  MW("der Verein", "⚽", "ein Club, z. B. für Sport", "باشگاه", "النادي", "klûb", "یانە", "клуб", "клуб")]);

/* Grammatik-Folien mit Erklärung in der Muttersprache */
[["k1-vorstellen", 1, "vorstellen"], ["k2-perfekt", 0, "perfekt"], ["k3-weil", 0, "weil"], ["k3-weil", 1, "weil2"], ["k4-dativ", 0, "dativverb"], ["k4-dativ", 1, "dativ"], ["k4-datakk", 0, "datakk"], ["k5-hoeflich", 0, "hoeflich"]]
  .forEach(([b, i, t]) => { const F = BL(b).tafel[i]; if (F) F.mutter = t; });

/* Live-Challenges: Wettlauf (wer ist zuerst fertig?) */
[["k1-wort", "k1-wort-w3"], ["k2-perfekt", "k2-perfekt-p1"], ["k3-weil", "k3-weil-x3"], ["k5-hoeflich", "k5-hoeflich-h1"]].forEach(([b, a]) => {
  const A = BL(b).aufgaben.find(x => x.id === a); A.rennen = true; A.titel = "🏁 Wettlauf: " + A.titel; });

/* Abschluss: Wer wird Millionär? + Jeopardy */
L1.bloecke.push({ id: "k6-mio", icon: "💰", titel: "Wer wird Millionär? Lektion 1", minuten: 10,
  tafel: [{ titel: "💰 Wer wird Millionär?", html: `<p>10 Fragen – von 50 € bis zu <b>1 Million</b>. Alle spielen am Handy mit.</p><ol class="schritte"><li>Eine falsche Antwort – und du bist raus (du rätst aber weiter mit).</li><li>Jede Person hat <b>einen 50:50-Joker</b>.</li><li>Wer kommt am weitesten?</li></ol>` }],
  aufgaben: [{ id: "k6-mio-m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Millionär? Lektion 1", anleitung: "Lies die Frage und tippe am Handy. Ein Fehler – raus! Du hast einen 50:50-Joker.",
    items: [
      { f: "Wie begrüßt du die neue Chefin?", o: ["Guten Tag, Frau Weber!", "Hey, was geht?", "Tschüss, Frau Weber!", "Gute Nacht!"] },
      { f: "„Darf ich Ihnen Herrn Lang ___?“", o: ["vorstellen", "kennen", "heißen", "freuen"] },
      { f: "Mit wem sagst du Sie?", o: ["mit dem Arzt", "mit deiner Schwester", "mit deinem Freund", "mit einem Kind"] },
      { f: "Ich ___ letztes Jahr nach Plön umgezogen.", o: ["bin", "habe", "hat", "ist"] },
      { f: "Ich bleibe zu Hause, weil ich krank ___.", o: ["bin", "habe", "ist", "sein"] },
      { f: "Die Socken gefallen ___. (ich)", o: ["mir", "mich", "ich", "mein"] },
      { f: "Der Teamleiter erklärt ___ Mitarbeiter die Arbeit.", o: ["dem", "den", "der", "das"] },
      { f: "Was ist am höflichsten?", o: ["Können Sie mir bitte helfen?", "Hilf mir!", "Sie müssen mir helfen.", "Helfen!"] },
      { f: "…, weil die Arbeit morgen früh ___.", o: ["anfängt", "fängt an", "anfangen", "angefangen"] },
      { f: "Was ist ein Einstand?", o: ["Man ist neu und lädt die Kollegen ein.", "Der letzte Tag in der Firma.", "Ein Termin beim Chef.", "Eine Pause in der Kantine."] }
    ] }] });
L1.bloecke.push({ id: "k6-jeo", icon: "🏆", titel: "Grammatik-Jeopardy", minuten: 30,
  tafel: [{ titel: "🏆 Grammatik-Jeopardy", html: `<p>Die große Show mit Glücksrad: Sätze bauen, Wörter bauen, zuordnen, ordnen. <b>Alle antworten mit</b> – wer richtig liegt, kann Punkte klauen!</p>
    <p><a class="btn acc" href="grammatik-jeopardy.html?show=1&neu=1&lek=l1" target="_blank">▶ Jeopardy-Show öffnen</a></p><p class="klein">Die Show öffnet sich in einem neuen Fenster – die Kategorien zu Lektion 1 sind schon gewählt.</p>` }], aufgaben: [] });

/* Ordnung nach den Punkten im Buch */
const PUNKTE = [
  [1, "Kennenlernen", ["k1-start", "k1-wort", "k1-vorstellen", "k1-theater", "k1-quiz"]],
  [2, "Was hast du schon gemacht?", ["k2-wort", "k2-perfekt", "k2-lesen", "k2-luege", "k2-partner"]],
  [3, "Warum?", ["k3-wort", "k3-buch", "k3-weil", "k3-chat", "k3-blitz"]],
  [4, "Ich helfe Ihnen sofort.", ["k4-dativ"]],
  [5, "Willkommen in der Firma", ["k4-wort", "k4-datakk", "k4-karten"]],
  [6, "Gehen wir Pizza essen?", ["k5-wort", "k5-hoeflich", "k5-theater"]],
  [7, "Die erste Woche", ["k5-woche"]],
  [8, "Neu im Team", ["k6-wort", "k6-forum"]],
  ["✓", "Abschluss: Spiele & Test", ["k6-test", "k6-mio", "k6-jeo", "k6-duell", "k6-quiz"]]];
const alle = L1.bloecke; L1.bloecke = []; L1.abschnitte = [];
PUNKTE.forEach(([nr, titel, ids]) => { const bl = ids.map(id => alle.find(B => B.id === id)).filter(Boolean);
  bl.forEach(B => { B.titel = `${nr} · ${B.titel}`; L1.bloecke.push(B); });
  L1.abschnitte.push({ nr, titel: nr === "✓" ? titel : `${nr} ${titel}`, text: "", bloecke: bl.map(B => B.id) }); });
L1.minuten = L1.bloecke.reduce((a, b) => a + b.minuten, 0);
L1.text = "8 Punkte wie im Buch · Wortschatz mit Muttersprache · Grammatik-Folien in 6 Sprachen · Wettlauf, Millionär, Jeopardy, Quiz mit Leben";
})();
