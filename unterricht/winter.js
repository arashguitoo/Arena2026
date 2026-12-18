/* =========================================================
   ❄️ WINTER-CHALLENGE · 18.12.2026 – 06.01.2027 · 20 Türchen
   Jeden Tag 3 Aufgaben: 2 × nur Deutsch, 1 × 🌍 Übersetzen (Wörter oder Sätze).
   Punkte: am eigenen Tag ×2, am nächsten ×1, dann ×½, danach ×¼ (siehe unterricht.html, PLAN.challenge).
   Muttersprache: fa, ar, kmr, ckb, uk, ru – ohne Sprache: Bild + deutsche Hilfe.
   ========================================================= */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
const W = (f, o, tipp) => ({ f, o, tipp });
const S_ = (t, k, tipp) => ({ t, k, tipp });
const B_ = (w, a, p, t) => ({ w, a: a || [w.join(" ").toLowerCase()], p: p === undefined || p === null ? "." : p, t });
const MW = (de, e, x, fa, ar, kmr, ckb, uk, ru) => ({ de, e, x, fa, ar, kmr, ckb, uk, ru });
/* Satz übersetzen: m = Satz in der Muttersprache, t = Hilfe ohne eigene Sprache */
const MS = (w, t, fa, ar, kmr, ckb, uk, ru, p, a) => Object.assign(B_(w, a, p, t), { m: { fa, ar, kmr, ckb, uk, ru } });
const DDD = [{ k: "der", t: "der" }, { k: "die", t: "die" }, { k: "das", t: "das" }];
const RF = [{ k: "r", t: "✅ richtig" }, { k: "f", t: "❌ falsch" }];

const P = { id: "winter", titel: "❄️ Winter-Challenge", kurz: "❄️ Winter-Challenge", thema: "winter", mutterOffen: true,
  untertitel: "20 Türchen · 18. Dezember bis 6. Januar", challenge: { start: "2026-12-18", basis: 30, key: "winter" },
  text: "Jeden Tag ein Türchen mit 3 Aufgaben – heute gemacht = doppelte Punkte", bloecke: [], abschnitte: [] };
window.UNTERRICHT_PLAENE[P.id] = P;
let nr = 0;
const tag = (icon, titel, heute, aufgaben) => { nr++; const id = "d" + String(nr).padStart(2, "0");
  aufgaben.forEach((A, i) => { A.id = `${id}-${["a", "b", "c"][i]}`; });
  P.bloecke.push({ id, icon, titel, minuten: 10, tafel: [{ titel: `${icon} Tag ${nr}: ${titel}`, html: heute + `<p class="hinweis">3 Aufgaben · ca. 10 Minuten · 🌍 = Übersetzen</p>` }], aufgaben }); };
const wl = z => `<table class="wortliste">${z.map(([a, b]) => `<tr><td>${a}</td><td><i>${b}</i></td></tr>`).join("")}</table>`;
const mtW = (titel, woerter) => ({ typ: "paare", titel: "🌍 " + titel, proRunde: 5, anleitung: "Tippe links das deutsche Wort. Tippe dann rechts das Wort in deiner Sprache.", woerter });
const mtS = (titel, items) => ({ typ: "bauen", titel: "🌍 " + titel, anleitung: "Lies den Satz in deiner Sprache. Bau ihn auf Deutsch.", items });

/* 1 */ tag("❄️", "Winter & Ferien", wl([["der Schnee", "❄️"], ["das Geschenk", "🎁"], ["die Ferien (Pl.)", "🏖️ keine Schule"], ["kalt ↔ warm", "🥶 ↔ 🔥"]]), [
  { typ: "paare", titel: "Winter-Bilder", anleitung: "Tippe links das Wort, dann rechts das Bild.", items: [{ t: "Runde 1", p: [["der Schneemann", "⛄"], ["der Schal", "🧣"], ["die Handschuhe", "🧤"], ["die Kerze", "🕯️"], ["Ski fahren", "⛷️"]] }] },
  { typ: "sortieren", titel: "der, die oder das?", hilfe: "artikel", anleitung: "Tippe den richtigen Artikel.", koerbe: DDD, items: [S_("Schnee", "der"), S_("Mütze", "die"), S_("Geschenk", "das"), S_("Kerze", "die"), S_("Feuerwerk", "das"), S_("Weihnachtsbaum", "der")] },
  mtW("Wörter: Winter", [MW("der Schnee", "❄️", "weiß und kalt", "برف", "الثلج", "berf", "بەفر", "сніг", "снег"), MW("das Geschenk", "🎁", "zum Geburtstag", "هدیه", "الهدية", "diyarî", "دیاری", "подарунок", "подарок"),
    MW("die Ferien", "🏖️", "keine Schule", "تعطیلات", "العطلة", "betlane", "پشوو", "канікули", "каникулы"), MW("kalt", "🥶", "nicht warm", "سرد", "بارد", "sar", "سارد", "холодний", "холодный"), MW("das neue Jahr", "🎆", "1. Januar", "سال نو", "السنة الجديدة", "sala nû", "ساڵی نوێ", "Новий рік", "Новый год")])
]);
/* 2 */ tag("👋", "Neu hier", wl([["Ich bin neu hier.", "👋"], ["Wie heißen Sie? / Wie heißt du?", "🧑‍💼 / 🧑‍🤝‍🧑"], ["Freut mich!", "😊"]]), [
  { typ: "sortieren", titel: "du oder Sie?", hilfe: "vorstellen", anleitung: "Mit wem sprichst du? Tippe du oder Sie.", koerbe: [{ k: "d", t: "👋 du" }, { k: "s", t: "🧑‍💼 Sie" }],
    items: [S_("deine Freundin", "d"), S_("die Ärztin", "s"), S_("dein Bruder", "d"), S_("die Frau im Jobcenter", "s"), S_("ein kleines Kind", "d"), S_("der Mann in der Bank", "s")] },
  { typ: "bauen", titel: "Sätze bauen: Vorstellen", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Woher", "kommst", "du"], null, "?"), B_(["Ich", "wohne", "seit", "einem", "Jahr", "in", "Plön"], ["ich wohne seit einem jahr in plön", "seit einem jahr wohne ich in plön"]), B_(["Wie", "heißen", "Sie"], null, "?")] },
  mtS("Sätze: Neu hier", [MS(["Ich", "bin", "neu", "hier"], "👋 Du bist neu.", "من اینجا تازه‌واردم.", "أنا جديد هنا.", "Ez li vir nû me.", "من لێرە تازەم.", "Я тут новенький.", "Я здесь новенький.", ".", ["ich bin neu hier", "ich bin hier neu"]),
    MS(["Wie", "heißen", "Sie"], "🧑‍💼 Frag höflich nach dem Namen.", "اسم شما چیست؟", "ما اسمُك؟", "Navê we çi ye?", "ناوی ئێوە چییە؟", "Як вас звати?", "Как вас зовут?", "?"),
    MS(["Ich", "wohne", "in", "Plön"], "🏠 Plön ist deine Stadt.", "من در پلون زندگی می‌کنم.", "أسكن في بلون.", "Ez li Plönê dijîm.", "من لە پلۆن دەژیم.", "Я живу в Плені.", "Я живу в Плёне.")])
]);
/* 3 */ tag("⏪", "Perfekt: haben oder sein?", `<div class="bsp">Ich <b>habe</b> Deutsch gelernt. · Wir <b>sind</b> nach Kiel gefahren.</div><p>Bewegung (fahren, gehen, aufstehen …) → <b>sein</b></p>`, [
  { typ: "sortieren", titel: "haben oder sein?", hilfe: "perfekt", anleitung: "Perfekt mit haben oder sein?", koerbe: [{ k: "h", t: "haben" }, { k: "s", t: "sein" }],
    items: [S_("lernen", "h"), S_("fahren", "s"), S_("aufstehen", "s"), S_("arbeiten", "h"), S_("kochen", "h"), S_("gehen", "s"), S_("schlafen", "h"), S_("fliegen", "s")] },
  { typ: "bauen", titel: "Perfekt-Sätze bauen", hilfe: "perfekt", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Ich", "habe", "Pizza", "gegessen"]), B_(["Hast", "du", "gut", "geschlafen"], null, "?"), B_(["Sie", "ist", "um", "7", "Uhr", "aufgestanden"], ["sie ist um 7 uhr aufgestanden", "um 7 uhr ist sie aufgestanden"])] },
  mtS("Sätze: Was hast du gemacht?", [MS(["Ich", "habe", "Deutsch", "gelernt"], "📚 Deutsch lernen – gestern", "من آلمانی یاد گرفتم.", "تعلّمتُ الألمانية.", "Min Almanî hîn bû.", "من ئەڵمانیم فێربووم.", "Я вчив німецьку мову.", "Я учил немецкий язык."),
    MS(["Wir", "sind", "nach", "Kiel", "gefahren"], "🚆 wir – nach Kiel – gestern", "ما به کیل رفتیم.", "سافرنا إلى كيل.", "Em çûn Kîlê.", "ئێمە چووین بۆ کیل.", "Ми поїхали до Кіля.", "Мы поехали в Киль."),
    MS(["Er", "ist", "früh", "aufgestanden"], "⏰ er – früh aus dem Bett", "او زود بیدار شد.", "استيقظ مبكراً.", "Ew zû rabû.", "ئەو زوو هەستا.", "Він рано встав.", "Он рано встал.")])
]);
/* 4 */ tag("❓", "weil: Verb am Ende", `<div class="bsp">Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</div>`, [
  { typ: "bauen", titel: "Baue den weil-Satz", hilfe: "weil", anleitung: "Der Anfang steht da. Baue den Teil mit weil – das Verb kommt ans Ende!",
    items: [B_(["weil", "ich", "müde", "bin"], null, ".", "Ich gehe ins Bett, …"), B_(["weil", "ich", "keine", "Zeit", "habe"], null, ".", "Ich komme nicht, …"), B_(["weil", "es", "schneit"], null, ".", "Ich bleibe zu Hause, …"), B_(["weil", "ich", "Deutsch", "lernen", "will"], null, ".", "Ich gehe zum Kurs, …")] },
  { typ: "paare", titel: "Warum? Satzhälften", hilfe: "weil", anleitung: "Tippe links den Anfang, dann rechts den passenden Grund.", items: [{ t: "Was passt?", p: [["Ich trage eine Mütze,", "weil es kalt ist."], ["Ich esse viel,", "weil ich Hunger habe."], ["Ich rufe den Arzt an,", "weil ich krank bin."], ["Ich bin glücklich,", "weil Ferien sind."]] }] },
  mtW("Wörter: Warum?", [MW("müde", "😴", "ich will schlafen", "خسته", "متعب", "westiyayî", "ماندوو", "втомлений", "усталый"), MW("krank", "🤒", "nicht gesund", "بیمار", "مريض", "nexweş", "نەخۆش", "хворий", "больной"),
    MW("warum?", "❓", "Frage nach dem Grund", "چرا؟", "لماذا؟", "çima?", "بۆچی؟", "чому?", "почему?"), MW("weil", "💡", "der Grund", "چون", "لأنّ", "ji ber ku", "چونکە", "тому що", "потому что"), MW("die Zeit", "⏰", "Uhr, Stunden", "وقت", "الوقت", "dem", "کات", "час", "время")])
]);
/* 5 */ tag("🎁", "Dativ: Wem?", `<div class="bsp">Ich helfe <b>dir</b>. · Das gefällt <b>mir</b>. · Ich schenke <b>meiner</b> Mutter eine Kerze.</div>`, [
  { typ: "wahl", titel: "Wem? Tippe die Form", hilfe: "dativverb", anleitung: "Tippe die richtige Form.", items: [W("Kannst du ___ helfen? (ich)", ["mir", "mich", "ich"]), W("Der Schal gehört ___ Frau.", ["der", "die", "dem"]), W("Ich danke ___ Lehrer.", ["dem", "den", "der"]), W("Wie gefällt ___ Plön? (du)", ["dir", "dich", "du"])] },
  { typ: "bauen", titel: "Wem + Was: Sätze bauen", hilfe: "datakk", anleitung: "Erst die Person (Wem?), dann die Sache (Was?).", items: [B_(["Ich", "schenke", "dir", "ein", "Buch"]), B_(["Er", "gibt", "seiner", "Schwester", "einen", "Kuchen"]), B_(["Kannst", "du", "mir", "das", "Salz", "geben"], null, "?")] },
  mtS("Sätze: Helfen & Schenken", [MS(["Ich", "helfe", "dir"], "🤝 ich – du – Hilfe", "من به تو کمک می‌کنم.", "أنا أساعدك.", "Ez alîkariya te dikim.", "من یارمەتیت دەدەم.", "Я тобі допомагаю.", "Я тебе помогаю."),
    MS(["Das", "gefällt", "mir"], "😍 Ich finde das schön.", "از این خوشم می‌آید.", "هذا يعجبني.", "Ev ji min re xweş tê.", "ئەمەم بەدڵە.", "Мені це подобається.", "Мне это нравится."),
    MS(["Ich", "schenke", "meiner", "Mutter", "eine", "Kerze"], "🕯️ Mutter bekommt eine Kerze.", "من به مادرم یک شمع هدیه می‌دهم.", "أُهدي أمي شمعة.", "Ez ji diya xwe re mûmekê diyarî dikim.", "من مۆمێک بە دیاری دەدەم بە دایکم.", "Я дарую мамі свічку.", "Я дарю маме свечу.")])
]);
/* 6 */ tag("🙏", "Höflich bitten", `<div class="bsp">Gib mir das! 😠 → Kannst du mir das <b>bitte</b> geben? 🙂</div>`, [
  { typ: "sortieren", titel: "Höflich oder unhöflich?", hilfe: "hoeflich", anleitung: "Wie klingt der Satz?", koerbe: [{ k: "h", t: "🙂 höflich" }, { k: "u", t: "😠 unhöflich" }],
    items: [S_("Können Sie mir bitte helfen?", "h"), S_("Hilf mir!", "u"), S_("Ich hätte gern einen Tee.", "h"), S_("Tee, jetzt!", "u"), S_("Entschuldigung, wo ist der Bahnhof?", "h"), S_("Wo ist der Bahnhof? Sag schnell!", "u")] },
  { typ: "bauen", titel: "Mach den Satz höflich", hilfe: "hoeflich", anleitung: "Baue die höfliche Bitte.", items: [B_(["Kannst", "du", "mir", "bitte", "helfen"], null, "?", "Hilf mir!"), B_(["Ich", "hätte", "gern", "ein", "Wasser"], null, ".", "Wasser!"), B_(["Können", "Sie", "das", "bitte", "wiederholen"], null, "?", "Noch mal!")] },
  mtW("Wörter: Höflich", [MW("bitte", "🙏", "höflich fragen", "لطفاً", "من فضلك", "ji kerema xwe", "تکایە", "будь ласка", "пожалуйста"), MW("danke", "😊", "für Hilfe", "ممنون", "شكراً", "spas", "سوپاس", "дякую", "спасибо"),
    MW("Entschuldigung!", "😅", "sorry", "ببخشید!", "عفواً!", "Bibore!", "ببورە!", "Вибачте!", "Извините!"), MW("gern", "👍", "mit Freude", "با کمال میل", "بكل سرور", "bi dilxweşî", "بە خۆشحاڵییەوە", "охоче", "с удовольствием"), MW("leider", "😕", "nicht schön", "متأسفانه", "للأسف", "mixabin", "بەداخەوە", "на жаль", "к сожалению")])
]);
/* 7 */ tag("🛋️", "Möbel & Zimmer", wl([["der Schrank · das Bett · der Tisch", "🚪 🛏️"], ["der Stuhl · die Lampe · das Regal", "🪑 💡"]]), [
  { typ: "paare", titel: "Möbel-Bilder", anleitung: "Tippe links das Wort, dann rechts das Bild.", items: [{ t: "Was passt?", p: [["das Bett", "🛏️"], ["der Stuhl", "🪑"], ["die Lampe", "💡"], ["die Badewanne", "🛁"], ["die Couch", "🛋️"]] }] },
  { typ: "sortieren", titel: "In welchem Zimmer?", anleitung: "Wo steht das meistens?", koerbe: [{ k: "k", t: "🍳 Küche" }, { k: "b", t: "🛁 Bad" }, { k: "s", t: "🛏️ Schlafzimmer" }],
    items: [S_("der Kühlschrank", "k"), S_("die Dusche", "b"), S_("das Bett", "s"), S_("der Herd", "k"), S_("das Waschbecken", "b"), S_("der Kleiderschrank", "s")] },
  mtW("Wörter: Möbel", [MW("der Schrank", "🚪", "für Kleidung", "کمد", "الخزانة", "dolab", "دۆڵاب", "шафа", "шкаф"), MW("das Bett", "🛏️", "zum Schlafen", "تخت", "السرير", "text", "قەرەوێڵە", "ліжко", "кровать"),
    MW("der Tisch", "🍽️", "zum Essen", "میز", "الطاولة", "mase", "مێز", "стіл", "стол"), MW("der Stuhl", "🪑", "zum Sitzen", "صندلی", "الكرسي", "kursî", "کورسی", "стілець", "стул"), MW("die Lampe", "💡", "macht Licht", "چراغ", "المصباح", "çira", "چرا", "лампа", "лампа")])
]);
/* 8 */ tag("📍", "Wo? – Dativ", `<div class="bsp">Wo? → auf <b>dem</b> Tisch · in <b>der</b> Küche · unter <b>dem</b> Bett</div>`, [
  { typ: "wahl", titel: "Wo? Welcher Artikel?", hilfe: "wechselpraep", anleitung: "Tippe den richtigen Artikel.", items: [W("Das Handy liegt auf ___ Tisch. (der)", ["dem", "den", "der"]), W("Die Katze schläft in ___ Küche. (die)", ["der", "die", "den"]), W("Das Bild hängt über ___ Bett. (das)", ["dem", "das", "den"]), W("Die Schuhe stehen vor ___ Tür. (die)", ["der", "die", "dem"])] },
  { typ: "bauen", titel: "Wo steht, liegt, ist es?", hilfe: "wechselpraep", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Die", "Lampe", "steht", "neben", "dem", "Sofa"]), B_(["Der", "Teppich", "liegt", "vor", "dem", "Bett"]), B_(["Wo", "ist", "mein", "Schlüssel"], null, "?")] },
  mtS("Sätze: Wo ist das?", [MS(["Das", "Buch", "liegt", "auf", "dem", "Tisch"], "📖 Buch + Tisch", "کتاب روی میز است.", "الكتاب على الطاولة.", "Pirtûk li ser maseyê ye.", "کتێبەکە لەسەر مێزەکەیە.", "Книжка лежить на столі.", "Книга лежит на столе."),
    MS(["Die", "Katze", "ist", "unter", "dem", "Bett"], "🐱 Katze + Bett", "گربه زیر تخت است.", "القطة تحت السرير.", "Pisîk di bin text de ye.", "پشیلەکە لەژێر قەرەوێڵەکەیە.", "Кішка під ліжком.", "Кошка под кроватью."),
    MS(["Ich", "wohne", "in", "einer", "WG"], "🏠 ich – zusammen mit anderen", "من در یک خانهٔ مشترک زندگی می‌کنم.", "أسكن في سكن مشترك.", "Ez di xaniyekî hevpar de dijîm.", "من لە خانوویەکی هاوبەشدا دەژیم.", "Я живу в квартирі з сусідами.", "Я живу в квартире с соседями.")])
]);
/* 9 */ tag("➡️", "Wohin? – Akkusativ", `<div class="bsp">Wohin? → Ich stelle die Vase auf <b>den</b> Tisch. · Ich hänge das Bild an <b>die</b> Wand.</div>`, [
  { typ: "sortieren", titel: "Wo? oder Wohin?", hilfe: "wechselpraep", anleitung: "Ist das Wo? (Dativ) oder Wohin? (Akkusativ)?", koerbe: [{ k: "wo", t: "📍 Wo?" }, { k: "wohin", t: "➡️ Wohin?" }],
    items: [S_("Die Vase steht auf dem Tisch.", "wo"), S_("Ich stelle die Vase auf den Tisch.", "wohin"), S_("Er legt das Buch ins Regal.", "wohin"), S_("Das Buch liegt im Regal.", "wo"), S_("Wir hängen das Bild an die Wand.", "wohin"), S_("Das Bild hängt an der Wand.", "wo")] },
  { typ: "bauen", titel: "Wohin? Sätze bauen", hilfe: "positionsverben", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Ich", "lege", "das", "Handy", "auf", "den", "Tisch"]), B_(["Wir", "stellen", "den", "Baum", "in", "die", "Ecke"]), B_(["Sie", "hängt", "die", "Jacke", "an", "die", "Tür"])] },
  mtW("Wörter: Wohin?", [MW("stellen", "⬆️", "es steht dann", "گذاشتن – ایستاده", "يضع – واقفاً", "danîn – rawestayî", "دانان – بە ڕاوەستاوی", "ставити", "ставить"), MW("legen", "➖", "es liegt dann", "گذاشتن – خوابیده", "يضع – ممدّداً", "danîn – dirêjkirî", "دانان – بە پاڵکەوتوویی", "класти", "класть"),
    MW("hängen", "🖼️", "an die Wand", "آویزان کردن", "يعلّق", "daliqandin", "هەڵواسین", "вішати", "вешать"), MW("sich setzen", "🪑", "auf den Stuhl", "نشستن", "يجلس", "rûniştin", "دانیشتن", "сідати", "садиться"), MW("die Wand", "🧱", "im Zimmer", "دیوار", "الجدار", "dîwar", "دیوار", "стіна", "стена")])
]);
/* 10 */ tag("🏠", "WG & Haushalt", wl([["den Müll wegbringen", "🗑️"], ["die Pflanzen gießen", "🪴"], ["Wer ist dran?", "👉"]]), [
  { typ: "paare", titel: "Was macht man damit?", anleitung: "Tippe links das Nomen, dann rechts das passende Verb.", items: [{ t: "Was passt?", p: [["den Müll", "wegbringen"], ["die Pflanzen", "gießen"], ["die Miete", "bezahlen"], ["das Geschirr", "spülen"], ["den Boden", "staubsaugen"]] }] },
  { typ: "bauen", titel: "Sätze bauen: Putzplan", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Diese", "Woche", "bin", "ich", "dran"], ["diese woche bin ich dran", "ich bin diese woche dran"]), B_(["Kannst", "du", "heute", "kochen"], null, "?"), B_(["Ich", "räume", "die", "Küche", "auf"])] },
  mtS("Sätze: In der WG", [MS(["Ich", "bringe", "den", "Müll", "weg"], "🗑️ ich – Müll – raus", "من زباله را بیرون می‌برم.", "أنا أُخرج القمامة.", "Ez gemar diavêjim derve.", "من زبڵەکە دەبەمە دەرەوە.", "Я виношу сміття.", "Я выношу мусор."),
    MS(["Wer", "ist", "heute", "dran"], "👉 Frage: heute – wer?", "امروز نوبت کیست؟", "على مَن الدور اليوم؟", "Îro dora kê ye?", "ئەمڕۆ نۆرەی کێیە؟", "Чия сьогодні черга?", "Чья сегодня очередь?", "?", ["wer ist heute dran", "wer ist dran heute"]),
    MS(["Die", "Miete", "ist", "zu", "teuer"], "💶 Miete – viel Geld", "اجاره خیلی گران است.", "الإيجار غالٍ جداً.", "Kirê pir biha ye.", "کرێکە زۆر گرانە.", "Оренда занадто дорога.", "Аренда слишком дорогая.")])
]);
/* 11 */ tag("💶", "Kaufen & Verkaufen", wl([["billig ↔ teuer", "🤑 ↔ 💸"], ["gebraucht ↔ neu", "♻️ ↔ ✨"], ["Was kostet …?", "💶"]]), [
  { typ: "paare", titel: "Auf dem Flohmarkt", anleitung: "Tippe links, dann rechts die passende Erklärung.", items: [{ t: "Was passt?", p: [["das Schnäppchen", "🤑 sehr billig"], ["verhandeln", "💬 über den Preis sprechen"], ["gebraucht", "♻️ nicht neu"], ["abholen", "🚗 selbst holen"], ["der Preis", "🏷️ So viel kostet es."]] }] },
  { typ: "bauen", titel: "Sätze bauen: Kaufen", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Was", "kostet", "der", "Tisch"], null, "?"), B_(["Das", "ist", "zu", "teuer"]), B_(["Ich", "gebe", "Ihnen", "20", "Euro"])] },
  mtW("Wörter: Kaufen", [MW("billig", "🤑", "wenig Geld", "ارزان", "رخيص", "erzan", "هەرزان", "дешевий", "дешёвый"), MW("teuer", "💸", "viel Geld", "گران", "غالٍ", "biha", "گران", "дорогий", "дорогой"),
    MW("kaufen", "🛒", "im Geschäft", "خریدن", "يشتري", "kirîn", "کڕین", "купувати", "покупать"), MW("verkaufen", "🏷️", "auf dem Flohmarkt", "فروختن", "يبيع", "firotin", "فرۆشتن", "продавати", "продавать"), MW("gebraucht", "♻️", "nicht neu", "دست‌دوم", "مستعمل", "bikaranî", "بەکارهاتوو", "вживаний", "подержанный")])
]);
/* 12 */ tag("💼", "Arbeit", wl([["der Beruf", "Was ist dein Beruf?"], ["Vollzeit ↔ Teilzeit", "🕗 ↔ 🕙"], ["verdienen", "💶"]]), [
  { typ: "paare", titel: "Was passt zusammen?", anleitung: "Tippe links das Wort, dann rechts die Erklärung.", items: [{ t: "Was passt?", p: [["die Werkstatt", "🔧 Hier repariert man Autos."], ["die Schicht", "🌙 früh, spät oder nachts arbeiten"], ["Teilzeit", "🕙 nur ein paar Stunden"], ["der Kunde", "🛒 Er kauft etwas."], ["kündigen", "✋ bei der Firma aufhören"]] }] },
  { typ: "sortieren", titel: "der, die oder das?", hilfe: "artikel", anleitung: "Tippe den richtigen Artikel.", koerbe: DDD, items: [S_("Beruf", "der"), S_("Firma", "die"), S_("Büro", "das"), S_("Schicht", "die"), S_("Vertrag", "der"), S_("Projekt", "das")] },
  mtW("Wörter: Arbeit", [MW("der Beruf", "👩‍🔧", "Das lernt man.", "شغل", "المهنة", "pîşe", "پیشە", "професія", "профессия"), MW("die Arbeitszeit", "🕗", "von 8 bis 16 Uhr", "ساعات کاری", "ساعات العمل", "dema kar", "کاتی کار", "робочий час", "рабочее время"),
    MW("der Kunde", "🛒", "Er kauft etwas.", "مشتری", "الزبون", "mişterî", "موشتەری", "клієнт", "клиент"), MW("verdienen", "💶", "Geld bekommen", "درآمد داشتن", "يكسب", "qezenc kirin", "پارە پەیداکردن", "заробляти", "зарабатывать"), MW("die Werkstatt", "🔧", "Hier repariert man.", "کارگاه", "الورشة", "atolye", "کارگە", "майстерня", "мастерская")])
]);
/* 13 */ tag("🎨", "Freizeit", wl([["In meiner Freizeit …", "🕶️"], ["… macht mir Spaß.", "😀"], ["sich treffen", "👋"]]), [
  { typ: "paare", titel: "Freizeit-Bilder", anleitung: "Tippe links das Wort, dann rechts das Bild.", items: [{ t: "Was passt?", p: [["angeln", "🎣"], ["wandern", "🥾"], ["zeichnen", "✏️"], ["tanzen", "💃"], ["faulenzen", "🛋️"]] }] },
  { typ: "bauen", titel: "Sätze bauen: Freizeit", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Was", "machst", "du", "in", "deiner", "Freizeit"], null, "?"), B_(["Ich", "spiele", "gern", "Computerspiele"]), B_(["Am", "Sonntag", "gehen", "wir", "wandern"], ["am sonntag gehen wir wandern", "wir gehen am sonntag wandern"])] },
  mtS("Sätze: Freizeit", [MS(["In", "meiner", "Freizeit", "spiele", "ich", "Fußball"], "⚽ ich – Fußball – Freizeit", "در اوقات فراغتم فوتبال بازی می‌کنم.", "في وقت فراغي ألعب كرة القدم.", "Di dema xwe ya vala de ez futbolê dilîzim.", "لە کاتی بەتاڵمدا تۆپی پێ یاری دەکەم.", "У вільний час я граю у футбол.", "В свободное время я играю в футбол.", ".", ["in meiner freizeit spiele ich fußball", "ich spiele in meiner freizeit fußball"]),
    MS(["Tanzen", "macht", "mir", "Spaß"], "💃 Tanzen finde ich toll.", "رقصیدن برایم لذت‌بخش است.", "الرقص يُمتعني.", "Dans ji min re xweş e.", "سەماکردن خۆشە بۆم.", "Мені подобається танцювати.", "Мне нравится танцевать.", ".", ["tanzen macht mir spaß", "mir macht tanzen spaß"]),
    MS(["Am", "Wochenende", "treffe", "ich", "Freunde"], "👋 Samstag/Sonntag – Freunde", "آخر هفته دوستانم را می‌بینم.", "في عطلة نهاية الأسبوع ألتقي بأصدقائي.", "Dawiya hefteyê ez hevalên xwe dibînim.", "لە کۆتایی هەفتەدا هاوڕێکانم دەبینم.", "На вихідних я зустрічаюся з друзями.", "На выходных я встречаюсь с друзьями.", ".", ["am wochenende treffe ich freunde", "ich treffe am wochenende freunde"])])
]);
/* 14 */ tag("💬", "dass-Sätze", `<div class="bsp">Ich glaube, <b>dass</b> er heute <b>kommt</b>. → Verb am Ende!</div>`, [
  { typ: "sortieren", titel: "Steht das Verb richtig?", hilfe: "dass", anleitung: "Ist der dass-Satz richtig oder falsch?", koerbe: RF,
    items: [S_("Ich glaube, dass er morgen kommt.", "r"), S_("Ich glaube, dass er kommt morgen.", "f"), S_("Ich finde, dass Schnee schön ist.", "r"), S_("Ich finde, dass ist Schnee schön.", "f"), S_("Weißt du, dass Lena Geburtstag hat?", "r")] },
  { typ: "bauen", titel: "Baue den dass-Satz", hilfe: "dass", anleitung: "Der Anfang steht da. Das Verb kommt ganz ans Ende!", items: [B_(["dass", "Ali", "eine", "Stelle", "hat"], null, "?", "Hast du gehört, …"), B_(["dass", "die", "Ferien", "toll", "sind"], null, ".", "Ich finde, …"), B_(["dass", "wir", "morgen", "frei", "haben"], null, ".", "Ich weiß, …")] },
  mtS("Sätze: dass", [MS(["Ich", "glaube,", "dass", "er", "kommt"], "💭 ich denke: er kommt", "فکر می‌کنم که او می‌آید.", "أعتقد أنه سيأتي.", "Ez bawer dikim ku ew tê.", "پێم وایە کە ئەو دێت.", "Я думаю, що він прийде.", "Я думаю, что он придёт."),
    MS(["Hast", "du", "gehört,", "dass", "Lena", "krank", "ist"], "🤒 Lena ist krank – weißt du es?", "شنیدی که لنا بیمار است؟", "هل سمعت أن لينا مريضة؟", "Te bihîst ku Lena nexweş e?", "بیستت کە لێنا نەخۆشە؟", "Ти чув, що Лена хвора?", "Ты слышал, что Лена больна?", "?"),
    MS(["Ich", "finde,", "dass", "Deutsch", "schön", "ist"], "😍 meine Meinung: Deutsch", "به نظرم آلمانی زیباست.", "أرى أن الألمانية جميلة.", "Bi min, Almanî xweş e.", "پێم وایە ئەڵمانی جوانە.", "Я вважаю, що німецька гарна.", "Я считаю, что немецкий красивый.")])
]);
/* 15 */ tag("📅", "Termine: ab, bis, von … bis", `<div class="bsp">ab 17 Uhr ▶️ · bis 20 Uhr ⏹️ · von 9 bis 12 Uhr ↔️ · am Montag · um 7 Uhr</div>`, [
  { typ: "wahl", titel: "Welches Wort passt?", hilfe: "termine", anleitung: "Tippe das passende Wort.", items: [W("Hast du ___ Freitag Zeit?", ["am", "um", "im"]), W("Wir treffen uns ___ 18 Uhr.", ["um", "am", "im"]), W("Ich arbeite ___ 9 bis 17 Uhr.", ["von", "ab", "am"]), W("Das Café ist ___ 7 Uhr offen. (Start)", ["ab", "bis", "am"]), W("Ich bleibe ___ Sonntag in Kiel. (Ende)", ["bis", "ab", "um"])] },
  { typ: "bauen", titel: "Einen Termin machen", hilfe: "termine", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Hast", "du", "am", "Montag", "Zeit"], null, "?"), B_(["Wie", "wäre", "es", "mit", "Dienstag"], null, "?"), B_(["Ich", "habe", "ab", "16", "Uhr", "Zeit"], ["ich habe ab 16 uhr zeit", "ab 16 uhr habe ich zeit"])] },
  mtW("Wörter: Termine", [MW("der Termin", "📅", "z. B. beim Arzt", "قرار ملاقات", "الموعد", "randevû", "ژوان", "зустріч", "встреча"), MW("der Kalender", "🗓️", "Hier stehen Termine.", "تقویم", "التقويم", "salname", "ڕۆژژمێر", "календар", "календарь"),
    MW("absagen", "❌", "nicht kommen", "لغو کردن", "يُلغي", "betal kirin", "هەڵوەشاندنەوە", "скасовувати", "отменять"), MW("morgen", "🌅", "der Tag nach heute", "فردا", "غداً", "sibê", "سبەینێ", "завтра", "завтра"), MW("der Feierabend", "🍵", "Die Arbeit ist fertig.", "پایان ساعت کاری", "نهاية الدوام", "dawiya kar", "کۆتایی دەوام", "кінець робочого дня", "конец рабочего дня")])
]);
/* 16 */ tag("⏪", "wollte, musste, konnte", `<div class="bsp">Ich <b>wollte</b> joggen, aber ich <b>musste</b> arbeiten. · Ich <b>konnte</b> nicht kommen.</div>`, [
  { typ: "sortieren", titel: "Heute oder gestern?", hilfe: "modalpraet", anleitung: "Ist das jetzt oder früher?", koerbe: [{ k: "j", t: "▶️ heute" }, { k: "g", t: "⏪ gestern" }],
    items: [S_("Ich muss lernen.", "j"), S_("Ich musste lernen.", "g"), S_("Wir konnten nicht kommen.", "g"), S_("Wir können nicht kommen.", "j"), S_("Er wollte Pizza essen.", "g"), S_("Er will Pizza essen.", "j")] },
  { typ: "bauen", titel: "Sätze im Präteritum", hilfe: "modalpraet", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Gestern", "musste", "ich", "lange", "arbeiten"], ["gestern musste ich lange arbeiten", "ich musste gestern lange arbeiten"]), B_(["Als", "Kind", "durfte", "ich", "nicht", "fernsehen"]), B_(["Warum", "konntest", "du", "nicht", "kommen"], null, "?")] },
  mtS("Sätze: Was war gestern?", [MS(["Ich", "musste", "arbeiten"], "💼 gestern: Arbeit, kein Frei", "مجبور بودم کار کنم.", "اضطررت إلى العمل.", "Diviya bû ez bixebitim.", "ناچار بووم کار بکەم.", "Я мусив працювати.", "Мне пришлось работать."),
    MS(["Wir", "wollten", "ins", "Kino", "gehen"], "🎬 unser Plan: Kino", "می‌خواستیم به سینما برویم.", "أردنا الذهاب إلى السينما.", "Me dixwest em biçin sînemayê.", "دەمانویست بچینە سینەما.", "Ми хотіли піти в кіно.", "Мы хотели пойти в кино."),
    MS(["Ich", "konnte", "nicht", "kommen"], "🚫 ich – nicht da", "نتوانستم بیایم.", "لم أستطع المجيء.", "Min nikaribû werim.", "نەمتوانی بێم.", "Я не міг прийти.", "Я не мог прийти.")])
]);
/* 17 */ tag("✉️", "E-Mail schreiben (DTZ)", wl([["Sehr geehrte Frau …, / Liebe …,", "Anrede"], ["leider kann ich nicht …", "Grund"], ["Mit freundlichen Grüßen", "Gruß"]]), [
  { typ: "sortieren", titel: "Wohin gehört der Satz?", anleitung: "Tippe den richtigen Teil der E-Mail.", koerbe: [{ k: "a", t: "Anrede" }, { k: "m", t: "Mitte" }, { k: "s", t: "Schluss" }],
    items: [S_("Sehr geehrte Damen und Herren,", "a"), S_("leider kann ich morgen nicht kommen.", "m"), S_("Mit freundlichen Grüßen", "s"), S_("Liebe Lena,", "a"), S_("Können Sie mir bitte helfen?", "m"), S_("Viele Grüße", "s")] },
  { typ: "bauen", zeilen: true, titel: "Ordne die E-Mail", anleitung: "Bring die E-Mail in die richtige Reihenfolge.", items: [B_(["Sehr geehrter Herr Brandt,", "ich möchte mich für den Kurs anmelden.", "Wann beginnt der Kurs?", "Ich freue mich auf Ihre Antwort.", "Mit freundlichen Grüßen", "Mina Rahimi"], null, "", "Mina schreibt an die Volkshochschule.")] },
  mtS("Sätze: E-Mail", [MS(["Vielen", "Dank", "für", "Ihre", "E-Mail"], "✉️ Danke für die E-Mail – formell", "از ایمیل شما خیلی ممنونم.", "شكراً جزيلاً على رسالتك.", "Ji bo e-nameya we gelek spas.", "زۆر سوپاس بۆ ئیمەیڵەکەتان.", "Щиро дякую за ваш лист.", "Большое спасибо за ваше письмо."),
    MS(["Leider", "kann", "ich", "nicht", "kommen"], "😕 ich – nicht kommen", "متأسفانه نمی‌توانم بیایم.", "للأسف لا أستطيع الحضور.", "Mixabin ez nikarim werim.", "بەداخەوە ناتوانم بێم.", "На жаль, я не можу прийти.", "К сожалению, я не могу прийти.", ".", ["leider kann ich nicht kommen", "ich kann leider nicht kommen"]),
    MS(["Ich", "freue", "mich", "auf", "Ihre", "Antwort"], "📩 Ich warte gern auf Ihre Antwort.", "منتظر پاسخ شما هستم.", "أتطلّع إلى ردّك.", "Ez li benda bersiva we me.", "چاوەڕێی وەڵامتانم.", "Чекаю на вашу відповідь.", "Жду вашего ответа.")])
]);
/* 18 */ tag("🎆", "Silvester & Wünsche", wl([["Frohes neues Jahr!", "🎆"], ["Ich wünsche dir …", "⭐"], ["Gesundheit · Glück · Erfolg", "💪 🍀 🏆"]]), [
  { typ: "paare", titel: "Silvester-Bilder", anleitung: "Tippe links das Wort, dann rechts das Bild.", items: [{ t: "Was passt?", p: [["das Feuerwerk", "🎆"], ["die Mitternacht", "🕛"], ["das Glück", "🍀"], ["feiern", "🥳"], ["der Kalender", "🗓️"]] }] },
  { typ: "bauen", titel: "Gute Wünsche", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Ich", "wünsche", "dir", "ein", "gutes", "neues", "Jahr"], null, "!"), B_(["Viel", "Glück", "im", "neuen", "Jahr"], null, "!"), B_(["Ich", "wünsche", "Ihnen", "viel", "Gesundheit"], null, "!")] },
  mtW("Wörter: Silvester", [MW("Frohes neues Jahr!", "🎆", "am 1. Januar", "سال نو مبارک!", "سنة جديدة سعيدة!", "Sala nû pîroz be!", "ساڵی نوێ پیرۆز بێت!", "З Новим роком!", "С Новым годом!"), MW("das Feuerwerk", "🎇", "bunt am Himmel", "آتش‌بازی", "الألعاب النارية", "agirbazî", "ئاگربازی", "феєрверк", "фейерверк"),
    MW("der Wunsch", "⭐", "Das möchte ich.", "آرزو", "الأمنية", "xwestek", "ئاوات", "бажання", "желание"), MW("die Gesundheit", "💪", "nicht krank", "سلامتی", "الصحة", "tenduristî", "تەندروستی", "здоров'я", "здоровье"), MW("das Glück", "🍀", "Viel …!", "شانس", "الحظ", "şans", "بەخت", "удача", "удача")])
]);
/* 19 */ tag("⚽", "Sport & Verein", wl([["der Verein · das Mitglied", "🏟️ 🪪"], ["das Training · trainieren", "🏃"], ["die Mannschaft", "👥"]]), [
  { typ: "sortieren", titel: "Wo macht man diesen Sport?", anleitung: "In der Halle, im Wasser oder draußen?", koerbe: [{ k: "h", t: "🏟️ Halle" }, { k: "w", t: "🌊 Wasser" }, { k: "d", t: "🌳 draußen" }],
    items: [S_("Judo", "h"), S_("Schwimmen", "w"), S_("Fußball", "d"), S_("Tischtennis", "h"), S_("Kanu fahren", "w"), S_("Joggen", "d")] },
  { typ: "bauen", titel: "Fragen an den Verein", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Wann", "ist", "das", "Training"], null, "?"), B_(["Was", "kostet", "der", "Mitgliedsbeitrag"], null, "?"), B_(["Kann", "ich", "zum", "Probetraining", "kommen"], null, "?")] },
  mtW("Wörter: Sport", [MW("der Verein", "🏟️", "Sport zusammen", "باشگاه", "النادي", "klûb", "یانە", "клуб", "клуб"), MW("die Mannschaft", "👥", "das Team", "تیم", "الفريق", "tîm", "تیپ", "команда", "команда"),
    MW("das Training", "🏃", "Sport üben", "تمرین", "التدريب", "antrenman", "ڕاهێنان", "тренування", "тренировка"), MW("das Mitglied", "🪪", "im Verein", "عضو", "العضو", "endam", "ئەندام", "член", "член"), MW("schwimmen", "🏊", "im Wasser", "شنا کردن", "يسبح", "avjenî kirin", "مەلە کردن", "плавати", "плавать")])
]);
/* 20 */ tag("🏆", "Großes Finale", `<p>Das letzte Türchen! Alles aus Lektion 1, 2 und 3. Du schaffst das! 💪</p>`, [
  { typ: "wahl", titel: "Finale: Grammatik-Mix", anleitung: "Tippe die richtige Antwort.", items: [W("Ich ___ nach Hamburg gefahren.", ["bin", "habe", "hat"]), W("Kannst du ___ helfen?", ["mir", "mich", "ich"]), W("Ich lege das Buch auf ___ Tisch.", ["den", "dem", "der"]),
    W("…, weil ich keine Zeit ___.", ["habe", "hat", "haben"]), W("Ich glaube, dass er krank ___.", ["ist", "sind", "bin"]), W("Gestern ___ ich lange arbeiten.", ["musste", "muss", "müssen"])] },
  { typ: "bauen", titel: "Finale: Sätze bauen", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.", items: [B_(["Ich", "habe", "in", "den", "Ferien", "viel", "geschlafen"], ["ich habe in den ferien viel geschlafen", "in den ferien habe ich viel geschlafen"]), B_(["Ich", "freue", "mich", "auf", "den", "Kurs"]), B_(["Hast", "du", "am", "Montag", "Zeit"], null, "?")] },
  mtS("Sätze: Bis bald!", [MS(["Ich", "lerne", "jeden", "Tag", "Deutsch"], "📚 jeden Tag – Deutsch", "من هر روز آلمانی یاد می‌گیرم.", "أتعلّم الألمانية كل يوم.", "Ez her roj Almanî hîn dibim.", "من هەموو ڕۆژێک ئەڵمانی فێر دەبم.", "Я щодня вчу німецьку.", "Я каждый день учу немецкий.", ".", ["ich lerne jeden tag deutsch", "jeden tag lerne ich deutsch"]),
    MS(["Ich", "bin", "stolz", "auf", "mich"], "🏆 Ich finde mich super!", "به خودم افتخار می‌کنم.", "أنا فخور بنفسي.", "Ez bi xwe serbilind im.", "شانازی بە خۆمەوە دەکەم.", "Я пишаюся собою.", "Я горжусь собой."),
    MS(["Bis", "bald", "im", "Kurs"], "👋 Wir sehen uns im Kurs.", "به زودی در کلاس می‌بینمت!", "إلى اللقاء قريباً في الدورة!", "Heta demeke nêzîk di kursê de!", "بەم زووانە لە خولەکەدا دەتبینمەوە!", "До зустрічі на курсі!", "До встречи на курсе!", "!")])
]);

/* 🇮🇹 Italienisch (ergänzt 18.12.) – Wörter nach dem deutschen Wort, Sätze nach dem deutschen Satz */
const IT = {
  "der Schnee": "la neve", "das Geschenk": "il regalo", "die Ferien": "le vacanze", "kalt": "freddo", "das neue Jahr": "l'anno nuovo",
  "müde": "stanco", "krank": "malato", "warum?": "perché?", "weil": "poiché", "die Zeit": "il tempo",
  "bitte": "per favore", "danke": "grazie", "Entschuldigung!": "Scusi!", "gern": "volentieri", "leider": "purtroppo",
  "der Schrank": "l'armadio", "das Bett": "il letto", "der Tisch": "il tavolo", "der Stuhl": "la sedia", "die Lampe": "la lampada",
  "stellen": "mettere – in piedi", "legen": "mettere – sdraiato", "hängen": "appendere", "sich setzen": "sedersi", "die Wand": "la parete",
  "billig": "economico", "teuer": "caro", "kaufen": "comprare", "verkaufen": "vendere", "gebraucht": "usato",
  "der Beruf": "la professione", "die Arbeitszeit": "l'orario di lavoro", "der Kunde": "il cliente", "verdienen": "guadagnare", "die Werkstatt": "l'officina",
  "der Termin": "l'appuntamento", "der Kalender": "il calendario", "absagen": "disdire", "morgen": "domani", "der Feierabend": "la fine del lavoro",
  "Frohes neues Jahr!": "Buon anno!", "das Feuerwerk": "i fuochi d'artificio", "der Wunsch": "il desiderio", "die Gesundheit": "la salute", "das Glück": "la fortuna",
  "der Verein": "il club", "die Mannschaft": "la squadra", "das Training": "l'allenamento", "das Mitglied": "il socio", "schwimmen": "nuotare",
  "Ich bin neu hier": "Sono nuovo qui.", "Wie heißen Sie": "Come si chiama?", "Ich wohne in Plön": "Abito a Plön.",
  "Ich habe Deutsch gelernt": "Ho studiato il tedesco.", "Wir sind nach Kiel gefahren": "Siamo andati a Kiel.", "Er ist früh aufgestanden": "Si è alzato presto.",
  "Ich helfe dir": "Ti aiuto.", "Das gefällt mir": "Mi piace.", "Ich schenke meiner Mutter eine Kerze": "Regalo una candela a mia madre.",
  "Das Buch liegt auf dem Tisch": "Il libro è sul tavolo.", "Die Katze ist unter dem Bett": "Il gatto è sotto il letto.", "Ich wohne in einer WG": "Vivo in un appartamento condiviso.",
  "Ich bringe den Müll weg": "Porto fuori la spazzatura.", "Wer ist heute dran": "Di chi è il turno oggi?", "Die Miete ist zu teuer": "L'affitto è troppo caro.",
  "In meiner Freizeit spiele ich Fußball": "Nel tempo libero gioco a calcio.", "Tanzen macht mir Spaß": "Mi piace ballare.", "Am Wochenende treffe ich Freunde": "Nel fine settimana incontro gli amici.",
  "Ich glaube, dass er kommt": "Credo che venga.", "Hast du gehört, dass Lena krank ist": "Hai sentito che Lena è malata?", "Ich finde, dass Deutsch schön ist": "Trovo che il tedesco sia bello.",
  "Ich musste arbeiten": "Dovevo lavorare.", "Wir wollten ins Kino gehen": "Volevamo andare al cinema.", "Ich konnte nicht kommen": "Non sono potuto venire.",
  "Vielen Dank für Ihre E-Mail": "Grazie mille per la Sua e-mail.", "Leider kann ich nicht kommen": "Purtroppo non posso venire.", "Ich freue mich auf Ihre Antwort": "Attendo con piacere la Sua risposta.",
  "Ich lerne jeden Tag Deutsch": "Studio il tedesco ogni giorno.", "Ich bin stolz auf mich": "Sono orgoglioso di me.", "Bis bald im Kurs": "A presto al corso!"
};
P.bloecke.forEach(B => B.aufgaben.forEach(A => {
  (A.woerter || []).forEach(w => { if (IT[w.de]) w.it = IT[w.de]; });
  (A.items || []).forEach(x => { if (x.m && x.w) { const k = x.w.join(" "); if (IT[k]) x.m.it = IT[k]; } });
}));
P.abschnitte = [{ nr: "❄️", titel: "❄️ 20 Türchen", text: "", bloecke: P.bloecke.map(B => B.id) }];
})();
