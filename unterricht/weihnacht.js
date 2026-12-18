/* =========================================================
   🎄 WEIHNACHTSSTUNDE – letzter Tag vor den Ferien (5 UE)
   Nur Spiele: Wettlauf, Steh auf!, E-Mail-Werkstatt (DTZ), Rückendiktat,
   Pantomime, Millionär, Theater, Lügendetektor, Duell, Wer überlebt?, Jeopardy.
   Thema „winter“: Schnee, Weihnachtsfarben, Funken bei richtigen Antworten.
   ========================================================= */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
const W = (f, o, tipp) => ({ f, o, tipp });
const S_ = (t, k, tipp) => ({ t, k, tipp });
const B_ = (w, a, p, t) => ({ w, a: a || [w.join(" ").toLowerCase()], p: p === undefined || p === null ? "." : p, t });
const KX = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
const schritte = (titel, liste, extra) => ({ titel, html: `<ol class="schritte">${liste.map(x => `<li>${x}</li>`).join("")}</ol>${extra || ""}` });
const DDD = [{ k: "der", t: "der" }, { k: "die", t: "die" }, { k: "das", t: "das" }];

const P = { id: "weihnacht", titel: "🎄 Weihnachtsstunde", kurz: "🎄 Weihnachten", thema: "winter",
  untertitel: "Letzter Tag vor den Ferien · 5 UE · nur Spiele", nurLive: "Das ist eine Spielestunde im Kurs.",
  text: "Wettlauf, Steh auf!, E-Mail-Werkstatt (DTZ), Rückendiktat, Pantomime, Millionär, Theater, Lügendetektor, Duell, Wer überlebt?, Jeopardy",
  bloecke: [], abschnitte: [] };
window.UNTERRICHT_PLAENE[P.id] = P;
const station = (nr, titel, bloecke) => { P.bloecke.push(...bloecke); P.abschnitte.push({ nr, titel: `${nr} ${titel}`, text: "", bloecke: bloecke.map(B => B.id) }); };

/* ---------- 🎄 Start ---------- */
station("🎄", "Start", [
  { id: "start", icon: "🎄", titel: "Willkommen zur Weihnachtsstunde!", minuten: 8,
    tafel: [
      { titel: "🎄 Heute: nur Spiele!", html: `<p style="font-size:1.2em">Heute ist der letzte Tag vor den Ferien. Wir spielen den ganzen Tag – und wiederholen dabei.</p>
        <div class="chips"><span>🏁 Wettlauf</span><span>🧍 Steh auf!</span><span>✉️ E-Mail-Werkstatt</span><span>🔙 Rückendiktat</span><span>🎭 Pantomime</span><span>💰 Millionär</span><span>🎭 Theater</span><span>🤥 Lügendetektor</span><span>⚔️ Duell</span><span>❤️ Wer überlebt?</span><span>🏆 Jeopardy</span></div>
        <p class="hinweis">Ab morgen gibt es die <b>❄️ Winter-Challenge</b>: jeden Tag ein Türchen bis zum 6. Januar!</p>` },
      { titel: "🎤 Blitzrunde: Deine Ferien", html: `<p>Ich ziehe eine Person. Sie antwortet mit einem Satz.</p><div class="bsp">In den Ferien möchte ich … · Ich fahre zu … · Ich treffe mich mit …</div>` }],
    aufgaben: [{ id: "s1", typ: "sprechen", titel: "Blitzrunde: Ferien", minuten: 5, anleitung: "Wer gezogen wird, antwortet mit einem ganzen Satz.",
      saetze: ["Was machst du in den Ferien?", "Was isst du gern im Winter?", "Was ist dein Lieblingsgeschenk?", "Feierst du Silvester? Wie?", "Was hast du letzte Woche gemacht?", "Wen möchtest du in den Ferien treffen?", "Was machst du am 31. Dezember um Mitternacht?", "Magst du Schnee? Warum (nicht)?"] }] },
  { id: "woerter", icon: "❄️", titel: "Winter-Wörter: Wettlauf", minuten: 10,
    tafel: [{ titel: "❄️ Winter-Wörter", html: `<table class="wortliste"><tr><td>der Schnee · schneien</td><td><i>Es schneit! ❄️</i></td></tr><tr><td>der Schneemann</td><td><i>Wir bauen einen Schneemann. ⛄</i></td></tr><tr><td>die Mütze · der Schal · die Handschuhe</td><td><i>Mir ist kalt! 🧣🧤</i></td></tr><tr><td>das Geschenk · schenken</td><td><i>Ich schenke dir ein Buch. 🎁</i></td></tr><tr><td>der Weihnachtsbaum · die Kerze</td><td><i>🎄🕯️</i></td></tr><tr><td>Silvester · das Feuerwerk</td><td><i>Frohes neues Jahr! 🎆</i></td></tr><tr><td>Ski fahren · Schlittschuh laufen</td><td><i>⛷️ ⛸️</i></td></tr><tr><td>frieren · Mir ist kalt.</td><td><i>🥶</i></td></tr></table>` },
      schritte("🏁 So geht der Wettlauf", ["Alle bekommen dieselbe Aufgabe am Handy.", "Wer zuerst <b>alles richtig</b> hat, gewinnt.", "Schau auf die Leinwand: Deine Figur läuft mit!"])],
    aufgaben: [
      { id: "w1", typ: "paare", rennen: true, titel: "🏁 Wettlauf: Winter-Bilder", anleitung: "Wettlauf! Tippe links das Wort, dann rechts das Bild.",
        items: [{ t: "Runde 1", p: [["der Schneemann", "⛄"], ["die Handschuhe", "🧤"], ["der Schal", "🧣"], ["das Geschenk", "🎁"], ["die Kerze", "🕯️"]] },
          { t: "Runde 2", p: [["Ski fahren", "⛷️"], ["Schlittschuh laufen", "⛸️"], ["das Feuerwerk", "🎆"], ["frieren", "🥶"], ["der Weihnachtsbaum", "🎄"]] }] },
      { id: "w2", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: der, die oder das?", hilfe: "artikel", anleitung: "Wettlauf! Tippe den richtigen Artikel.", hinweis: "Nomen immer mit Artikel lernen!",
        koerbe: DDD, items: [S_("Schnee", "der"), S_("Mütze", "die"), S_("Geschenk", "das"), S_("Kerze", "die"), S_("Feuerwerk", "das"), S_("Schal", "der"), S_("Termin", "der"), S_("Werkstatt", "die"), S_("Büro", "das"), S_("Verein", "der"), S_("Kantine", "die"), S_("Schnäppchen", "das")] }
    ] }
]);

/* ---------- 📸 Kinderfotos: Wer ist das? ---------- */
station("📸", "Kinderfotos", [
  { id: "kinder", icon: "📸", titel: "Wer ist das? Kinderfotos", minuten: 20,
    tafel: [schritte("📸 Schritt 1: Foto hochladen", ["Such auf deinem Handy ein Foto von dir als <b>Kind</b>.", "Tippe <b>📷 Foto wählen</b> und dann <b>⬆️ Hochladen</b>.", "Ich prüfe jedes Foto. <b>Niemand sieht es vorher!</b>", "Psst – nicht verraten, welches Foto deins ist! 🤫"]),
      schritte("🤔 Schritt 2: Wer ist das?", ["An der Leinwand kommt ein Kinderfoto.", "Am Handy tippst du den Namen: <b>Wer ist das?</b>", "Ich löse auf. Die Person erzählt einen Satz:"], `<div class="bsp">Auf dem Foto bin ich … Jahre alt. Als Kind wollte ich … / konnte ich … / durfte ich nicht …</div>`)],
    aufgaben: [{ id: "kf", typ: "kindfoto", titel: "📸 Wer ist das? Kinderfotos", minuten: 18, anleitung: "Lade ein Kinderfoto hoch. Dann raten alle: Wer ist das?" }] }
]);

/* ---------- 🧍 Bewegung: Steh auf! ---------- */
station("🧍", "Bewegung: Steh auf!", [
  { id: "steh", icon: "🧍", titel: "Steh auf, wenn es richtig ist!", minuten: 15,
    tafel: [schritte("🧍 So geht „Steh auf!“", ["An der Leinwand kommt ein Satz.", "Ist der Satz <b>richtig</b>? → <b>Steh auf!</b> 🧍", "Ist der Satz <b>falsch</b>? → <b>Bleib sitzen.</b> 🪑", "Ich löse auf. Dann setzen sich alle wieder hin."],
      `<div class="bsp">Ich bin nach Kiel gefahren. → richtig → 🧍 aufstehen!</div>`)],
    aufgaben: [{ id: "st", typ: "stehauf", titel: "🧍 Steh auf, wenn es richtig ist!", minuten: 12, anleitung: "Lies den Satz an der Leinwand. Richtig → aufstehen. Falsch → sitzen bleiben.",
      items: [
        { s: "Ich bin gestern nach Kiel gefahren.", r: true },
        { s: "Ich habe gestern nach Kiel gefahren.", r: false, k: "Ich bin gestern nach Kiel gefahren." },
        { s: "Das Handy liegt auf dem Tisch.", r: true },
        { s: "Ich lege das Handy auf dem Tisch.", r: false, k: "Ich lege das Handy auf den Tisch." },
        { s: "Ich bleibe zu Hause, weil ich krank bin.", r: true },
        { s: "Ich bleibe zu Hause, weil ich bin krank.", r: false, k: "…, weil ich krank bin." },
        { s: "Hast du gehört, dass Ali morgen kommt?", r: true },
        { s: "Ich glaube, dass ist das Konzert super.", r: false, k: "Ich glaube, dass das Konzert super ist." },
        { s: "Gestern musste ich lange arbeiten.", r: true },
        { s: "Als Kind ich durfte nicht allein Bus fahren.", r: false, k: "Als Kind durfte ich nicht allein Bus fahren." },
        { s: "Ich helfe dem Hausmeister.", r: true },
        { s: "Kannst du mich bitte helfen?", r: false, k: "Kannst du mir bitte helfen?" },
        { s: "Ich habe ab 17 Uhr Zeit.", r: true },
        { s: "„Sehr geehrte Damen und Herren“ schreibt man an Freunde.", r: false, k: "So schreibt man an eine Firma oder ein Amt (formell)." },
        { s: "„Mit freundlichen Grüßen“ steht am Ende einer formellen E-Mail.", r: true },
        { s: "Die Kerze, der Schnee, das Geschenk – alle Artikel sind richtig.", r: true }
      ] }] }
]);

/* ---------- ✉️ DTZ: E-Mail-Werkstatt ---------- */
station("✉️", "E-Mail-Werkstatt (DTZ)", [
  { id: "mail", icon: "✉️", titel: "E-Mail-Werkstatt: Redemittel", minuten: 25,
    tafel: [
      { titel: "✉️ So baust du eine E-Mail (DTZ)", html: `<table><tr><th>Teil</th><th>🧑‍💼 formell (Sie)</th><th>🧑‍🤝‍🧑 informell (du)</th></tr>
        <tr><td>1 · Anrede</td><td>Sehr geehrte Frau Weber, / Sehr geehrte Damen und Herren,</td><td>Liebe Lena, / Hallo Ali,</td></tr>
        <tr><td>2 · Grund</td><td>ich schreibe Ihnen, weil …</td><td>ich schreibe dir, weil …</td></tr>
        <tr><td>3 · Bitte / Frage</td><td>Können Sie mir bitte … ? · Ich möchte gern …</td><td>Kannst du mir … ? · Hast du Lust …?</td></tr>
        <tr><td>4 · Schluss</td><td>Ich freue mich auf Ihre Antwort.</td><td>Ich freue mich auf deine Antwort!</td></tr>
        <tr><td>5 · Gruß</td><td>Mit freundlichen Grüßen</td><td>Viele Grüße / Liebe Grüße</td></tr></table>
        <p class="hinweis">✏️ Nach der Anrede steht ein <b>Komma</b> – der nächste Satz beginnt <b>klein</b>!</p>` },
      schritte("✉️ Heute in 3 Schritten", ["Redemittel sortieren: Wohin gehört der Satz?", "Formell oder informell?", "Eine ganze E-Mail ordnen."])],
    aufgaben: [
      { id: "m1", typ: "sortieren", titel: "Wohin gehört der Satz?", anleitung: "Tippe den richtigen Teil der E-Mail.", hinweis: "Anrede · Grund · Bitte · Schluss",
        koerbe: [{ k: "a", t: "1 · Anrede" }, { k: "g", t: "2 · Grund" }, { k: "b", t: "3 · Bitte" }, { k: "s", t: "4/5 · Schluss & Gruß" }],
        items: [S_("Sehr geehrte Frau Weber,", "a"), S_("ich schreibe Ihnen, weil ich krank bin.", "g"), S_("Können Sie mir bitte einen neuen Termin geben?", "b"), S_("Mit freundlichen Grüßen", "s"),
          S_("Liebe Lena,", "a"), S_("leider kann ich am Montag nicht kommen.", "g"), S_("Kannst du mir bitte die Hausaufgaben schicken?", "b"), S_("Ich freue mich auf Ihre Antwort.", "s"), S_("Viele Grüße", "s"), S_("Ich möchte mich für den Kurs anmelden.", "g")] },
      { id: "m2", typ: "sortieren", rennen: true, titel: "🏁 Wettlauf: formell oder informell?", anleitung: "Wettlauf! Schreibst du an die Chefin (Sie) oder an einen Freund (du)?",
        koerbe: [{ k: "f", t: "🧑‍💼 formell" }, { k: "i", t: "🧑‍🤝‍🧑 informell" }],
        items: [S_("Sehr geehrte Damen und Herren,", "f"), S_("Hallo Ali,", "i"), S_("Können Sie mir bitte helfen?", "f"), S_("Hast du am Samstag Zeit?", "i"), S_("Mit freundlichen Grüßen", "f"), S_("Liebe Grüße", "i"), S_("Ich freue mich auf Ihre Antwort.", "f"), S_("Bis bald!", "i")] },
      { id: "m3", typ: "bauen", titel: "Redemittel bauen", anleitung: "Tippe die Wörter in der richtigen Reihenfolge.",
        items: [B_(["Sehr", "geehrte", "Damen", "und", "Herren"], null, ","), B_(["vielen", "Dank", "für", "Ihre", "E-Mail"]), B_(["Können", "Sie", "mir", "bitte", "einen", "neuen", "Termin", "geben"], null, "?"),
          B_(["Ich", "freue", "mich", "auf", "Ihre", "Antwort"]), B_(["Mit", "freundlichen", "Grüßen"], null, "")] },
      { id: "m4", typ: "bauen", zeilen: true, titel: "Ordne die E-Mail", anleitung: "Omid ist krank. Bring seine E-Mail an die Lehrerin in die richtige Reihenfolge.",
        items: [B_(["Betreff: Entschuldigung für Montag", "Sehr geehrte Frau Weber,", "leider kann ich am Montag nicht zum Kurs kommen.", "Ich bin krank und muss zum Arzt.", "Können Sie mir bitte die Hausaufgaben schicken?", "Ich freue mich auf Ihre Antwort.", "Mit freundlichen Grüßen", "Omid Rahimi"], null, "", "Omid schreibt an Frau Weber.")] }
    ] },
  { id: "ruecken", icon: "🔙", titel: "Rückendiktat: E-Mail-Wörter", minuten: 25,
    tafel: [schritte("🔙 Rückendiktat – so geht's", ["Ihr arbeitet zu zweit. <b>Dreht die Stühle: Rücken an Rücken.</b> 🪑🔙🪑", "<b>Person A</b> sieht am Handy einen Satz oder ein Wort und <b>liest laut vor</b>.", "<b>Person B</b> hört zu und baut es am Handy: aus <b>Wortsalat</b> oder <b>Buchstabensalat</b>. Achtung: 2 Teile sind zu viel!", "Richtig? → Ihr <b>tauscht</b> automatisch die Rollen.", "Nicht verstanden? Fragt nach!"],
      `<div class="chips"><span>💬 Kannst du das bitte wiederholen?</span><span>💬 Langsamer, bitte!</span><span>💬 Wie schreibt man das?</span></div>`)],
    aufgaben: [{ id: "rd", typ: "ruecken", titel: "🔙 Rückendiktat: E-Mail & Termine", minuten: 20, anleitung: "Rücken an Rücken! A liest vor, B baut. Dann tauschen.",
      items: [
        { s: "Termin", x: ["N", "A"], b: "Buchstabiere: T – E – R – M – I – N" },
        { s: "Sehr geehrte Damen und Herren,", x: ["geehrter", "Frau"] },
        { s: "Betreff", x: ["T", "R"], b: "B – E – T – R – E – F – F" },
        { s: "vielen Dank für Ihre E-Mail.", x: ["deine", "mit"] },
        { s: "Anmeldung", x: ["E", "B"], b: "A – N – M – E – L – D – U – N – G" },
        { s: "Leider kann ich am Montag nicht kommen.", x: ["Dienstag", "muss"] },
        { s: "Entschuldigung", x: ["T", "A"], b: "E – N – T – S – C – H – U – L – D – I – G – U – N – G" },
        { s: "Können Sie mir bitte helfen?", x: ["mich", "du"] },
        { s: "Einladung", x: ["E", "R"], b: "E – I – N – L – A – D – U – N – G" },
        { s: "Ich möchte mich für den Kurs anmelden.", x: ["dem", "abmelden"] },
        { s: "Antwort", x: ["D", "E"], b: "A – N – T – W – O – R – T" },
        { s: "Ich freue mich auf Ihre Antwort.", x: ["deine", "über"] },
        { s: "Mit freundlichen Grüßen", x: ["Liebe", "Viele"] },
        { s: "Frohe Weihnachten und ein gutes neues Jahr!", x: ["schönes", "alte"] }
      ] }] }
]);

/* ---------- 🎭 Pantomime ---------- */
station("🎅", "Pantomime", [
  { id: "panto", icon: "🎅", titel: "Pantomime: Was macht sie/er?", minuten: 15,
    tafel: [schritte("🎅 So geht die Pantomime", ["Ich ziehe eine Person. Sie <b>steht auf</b>.", "Am Handy sieht sie einen <b>geheimen Auftrag</b>.", "Sie spielt ihn vor – <b>ohne zu sprechen</b>!", "Die Klasse rät mit einem ganzen Satz: <b>Sie fährt Ski. / Er hat …</b>"],
      `<div class="bsp">⛷️ → „Er fährt Ski!“ · 🎁 → „Sie packt ein Geschenk ein!“</div>`)],
    aufgaben: [{ id: "pa", typ: "bewegung", titel: "🎅 Pantomime: Winter & Freizeit", minuten: 13, anleitung: "1. Ich ziehe eine Person. 2. Sie liest ihren geheimen Auftrag am Handy und spielt ihn – ohne zu sprechen. 3. Die Klasse rät mit einem ganzen Satz.",
      items: [
        { befehl: "Fahr Ski! ⛷️ (ohne Worte)", frage: "Was macht sie/er?", antwort: "Sie/Er fährt Ski." },
        { befehl: "Bau einen Schneemann! ⛄", frage: "Was macht sie/er?", antwort: "Sie/Er baut einen Schneemann." },
        { befehl: "Pack ein Geschenk ein! 🎁", frage: "Was macht sie/er?", antwort: "Sie/Er packt ein Geschenk ein." },
        { befehl: "Lauf Schlittschuh! ⛸️", frage: "Was macht sie/er?", antwort: "Sie/Er läuft Schlittschuh." },
        { befehl: "Dir ist sehr kalt! Du frierst. 🥶", frage: "Wie geht es ihr/ihm?", antwort: "Ihr/Ihm ist kalt. Sie/Er friert." },
        { befehl: "Back Plätzchen! 🍪", frage: "Was macht sie/er?", antwort: "Sie/Er backt Plätzchen." },
        { befehl: "Angle am See! 🎣", frage: "Was macht sie/er?", antwort: "Sie/Er angelt." },
        { befehl: "Schreib eine E-Mail und schick sie ab! ✉️", frage: "Was macht sie/er?", antwort: "Sie/Er schreibt eine E-Mail." },
        { befehl: "Ruf an und mach einen Termin! 📞", frage: "Was macht sie/er?", antwort: "Sie/Er telefoniert und macht einen Termin." },
        { befehl: "Spiel Gitarre! 🎸", frage: "Was macht sie/er?", antwort: "Sie/Er spielt Gitarre." },
        { befehl: "Schau um Mitternacht das Feuerwerk an! 🎆", frage: "Was macht sie/er?", antwort: "Sie/Er schaut das Feuerwerk an." },
        { befehl: "Zieh Mütze, Schal und Handschuhe an! 🧣", frage: "Was macht sie/er?", antwort: "Sie/Er zieht Mütze, Schal und Handschuhe an." }
      ] }] }
]);

/* ---------- 🎨 Malen & Raten: zusammengesetzte Wörter ---------- */
station("🎨", "Malen & Raten", [
  { id: "malen", icon: "🎨", titel: "Malen & Raten: Wörter-Puzzle", minuten: 20,
    tafel: [schritte("🎨 So geht Malen & Raten", ["Ich ziehe eine Person. Sie <b>malt am Handy</b> ein geheimes Wort – <b>ohne Buchstaben</b>!", "Alle sehen das Bild <b>live an der Leinwand</b>.", "Am Handy baut ihr das Wort aus <b>2 Teilen</b>: z. B. <b>Schnee + Mann</b>.", "Ich löse auf. Dann malt die nächste Person."]),
      { titel: "🧩 Zusammengesetzte Wörter", html: `<table><tr><th>Teil 1</th><th></th><th>Teil 2</th><th></th><th>neues Wort</th></tr>
        <tr><td>der Schnee</td><td>+</td><td><b>der</b> Mann</td><td>=</td><td><b>der</b> Schneemann ⛄</td></tr>
        <tr><td>das Haus</td><td>+</td><td><b>die</b> Tür</td><td>=</td><td><b>die</b> Haustür 🚪</td></tr>
        <tr><td>der Schnee</td><td>+</td><td><b>die</b> Flocke</td><td>=</td><td><b>die</b> Schneeflocke ❄️</td></tr></table>
        <p class="hinweis">💡 Das <b>letzte</b> Wort bestimmt den Artikel!</p>` }],
    aufgaben: [{ id: "ml", typ: "malen", titel: "🎨 Malen & Raten", minuten: 18, anleitung: "Eine Person malt am Handy. Alle anderen bauen das Wort aus 2 Teilen.",
      items: [
        { w: "Schneemann", t: ["Schnee", "Mann"], ta: ["der", "der"], art: "der" },
        { w: "Weihnachtsbaum", t: ["Weihnachts", "Baum"], ta: ["die", "der"], art: "der" },
        { w: "Handschuh", t: ["Hand", "Schuh"], ta: ["die", "der"], art: "der" },
        { w: "Schneeflocke", t: ["Schnee", "Flocke"], ta: ["der", "die"], art: "die" },
        { w: "Feuerwerk", t: ["Feuer", "Werk"], ta: ["das", "das"], art: "das" },
        { w: "Fußball", t: ["Fuß", "Ball"], ta: ["der", "der"], art: "der" },
        { w: "Haustür", t: ["Haus", "Tür"], ta: ["das", "die"], art: "die" },
        { w: "Kühlschrank", t: ["Kühl", "Schrank"], ta: ["kühl", "der"], art: "der" },
        { w: "Zahnbürste", t: ["Zahn", "Bürste"], ta: ["der", "die"], art: "die" },
        { w: "Regenschirm", t: ["Regen", "Schirm"], ta: ["der", "der"], art: "der" },
        { w: "Hallenbad", t: ["Hallen", "Bad"], ta: ["die Halle", "das"], art: "das" },
        { w: "Sonnenbrille", t: ["Sonnen", "Brille"], ta: ["die Sonne", "die"], art: "die" }
      ] }] }
]);

/* ---------- 💰 Weihnachts-Millionär ---------- */
station("💰", "Weihnachts-Millionär", [
  { id: "mio", icon: "💰", titel: "Wer wird Weihnachts-Millionär?", minuten: 15,
    tafel: [{ titel: "💰 Wer wird Weihnachts-Millionär?", html: `<p>10 Fragen aus Lektion 1, 2 und 3. Ein Fehler – raus (du rätst weiter mit). Jede Person hat <b>einen 50:50-Joker</b>.</p>` }],
    aufgaben: [{ id: "m", typ: "quiz", stil: "millionaer", leben: 1, titel: "💰 Wer wird Weihnachts-Millionär?", anleitung: "Lies die Frage und tippe. Ein Fehler – raus! Du hast einen 50:50-Joker.",
      items: [
        { f: "🎁 Was bekommt man zu Weihnachten?", o: ["ein Geschenk", "einen Termin", "eine Schicht", "eine Miete"] },
        { f: "Mir ist kalt. Ich ziehe … an.", o: ["Handschuhe", "Sandalen", "eine Badehose", "eine Sonnenbrille"] },
        { f: "Wir ___ gestern ins Kino gegangen.", o: ["sind", "haben", "hat", "ist"] },
        { f: "Das Geschenk liegt unter ___ Baum.", o: ["dem", "den", "der", "das"] },
        { f: "Ich kaufe meiner Mutter ___ Schal.", o: ["einen", "einem", "ein", "eine"] },
        { f: "Hast du gehört, dass Lena zu Weihnachten nach Hause ___?", o: ["fährt", "fahren", "fährst", "gefahren"] },
        { f: "Gestern ___ ich nicht kommen. Ich war krank.", o: ["konnte", "kann", "könnte", "gekonnt"] },
        { f: "Am Ende einer formellen E-Mail schreibt man:", o: ["Mit freundlichen Grüßen", "Hallo!", "Tschüss, Alter!", "Bis gleich!"] },
        { f: "Die Silvesterparty ist ___ 20 Uhr ___ 2 Uhr.", o: ["von … bis", "ab … am", "um … ab", "bis … von"] },
        { f: "Welcher Satz ist richtig?", o: ["Ich schenke dir ein Buch, weil du gern liest.", "Ich schenke dir ein Buch, weil du liest gern.", "Ich schenke dich ein Buch, weil du gern liest.", "Ich schenke dir ein Buch, weil gern du liest."] }
      ] }] }
]);

/* ---------- 🎭 Theater ---------- */
const THT = { titel: "🎭 Theater zu dritt: So geht es", html: `<ol class="schritte"><li><b>Schritt 1 · Lücken (4 Min.):</b> Lies deine Sätze. Wähle die richtigen Wörter.</li><li><b>Schritt 2 · Üben (6 Min.):</b> Lest den Dialog zusammen – zweimal.</li><li><b>Schritt 3 · Vorspielen:</b> Wer möchte, spielt vor der Klasse.</li></ol><div class="chips"><span>🎄 Weihnachtsmarkt</span><span>🎆 Silvester</span><span>🎁 Geschenke</span></div>` };
station("🎭", "Theater", [
  { id: "theater", icon: "🎭", titel: "Theater: Winter-Szenen", minuten: 20, tafel: [THT],
    aufgaben: [{ id: "t", typ: "theater", minuten: 4, schrittMin: [4, 6, 2], titel: "🎭 Theater: Winter-Szenen", anleitung: "Jede Gruppe bekommt eine Szene. Die Lehrkraft sagt, wann der nächste Schritt beginnt.",
      szenen: [
        { id: "markt", icon: "🎄", titel: "Auf dem Weihnachtsmarkt", situation: "Drei Freunde sind auf dem Weihnachtsmarkt. Sie wollen etwas essen und ein Geschenk kaufen.", rollen: ["Lena", "Ali", "Verkäuferin"],
          zeilen: [[0, "Guck mal, hier gibt es {heiße|heißer} Schokolade!"], [1, "Super! Mir {ist|bin} so kalt."], [2, "Guten Tag! Was {möchten|möchtet} Sie?"], [0, "Zwei Tassen Schokolade, {bitte|danke}."],
            [2, "Das {kostet|kosten} 6 Euro."], [1, "Und was kostet {der|die} Schal da?"], [2, "Der Schal kostet 12 Euro. Er ist {aus|mit} Wolle."], [1, "Den kaufe ich. Den schenke ich {meiner|meine} Mutter!"]] },
        { id: "silv", icon: "🎆", titel: "Die Silvesterparty", situation: "Omid plant eine Silvesterparty. Mina und Jonas haben nicht sicher Zeit.", rollen: ["Omid", "Mina", "Jonas"],
          zeilen: [[0, "Ich mache eine Silvesterparty! {Kommt|Kommen} ihr?"], [1, "Toll! {Wann|Wo} fängt die Party an?"], [0, "Sie geht {von|ab} 20 Uhr bis 2 Uhr."], [2, "Ich muss leider {bis|ab} 22 Uhr arbeiten."],
            [0, "Kein Problem. Komm {danach|davor}!"], [1, "Soll ich etwas {mitbringen|mitbringt}?"], [0, "Ja, bring bitte Chips {mit|ab}."], [2, "Ich glaube, {dass|weil} das eine super Party wird!"]] },
        { id: "gesch", icon: "🎁", titel: "Das Geschenke-Chaos", situation: "Drei Geschwister haben Geschenke gekauft. Aber wer bekommt was?", rollen: ["Sara", "Tarek", "Nora"],
          zeilen: [[0, "Was schenkst du {Mama|Mamas}?"], [1, "Ich schenke {ihr|sie} eine Kerze."], [2, "Oh nein! Ich habe {ihr|sie} auch eine Kerze gekauft!"], [0, "Dann schenkst du {Papa|Papas} die Kerze."],
            [2, "Papa {mag|mögt} keine Kerzen. Er mag Fußball."], [1, "Dann kaufen wir {ihm|ihn} ein Trikot!"], [0, "Gute Idee! Wir {gehen|geht} morgen zusammen in die Stadt."], [2, "{Frohe|Frohes} Weihnachten! 🎄"]] }
      ] }] }
]);

/* ---------- 🤥 Lügendetektor + ⚔️ Duell ---------- */
station("🤥", "Lügendetektor & Duell", [
  { id: "luege", icon: "🤥", titel: "Lügendetektor: Meine Ferien", minuten: 10,
    tafel: [schritte("🤥 Lügendetektor", ["Eine Person sagt <b>drei Sätze</b> über die Ferien oder das letzte Jahr.", "<b>Zwei</b> Sätze sind wahr, <b>einer</b> ist gelogen.", "Die Klasse rät am Handy: Was ist gelogen?"],
      `<div class="bsp">Letztes Jahr musste ich an Silvester arbeiten. · In den Ferien fahre ich nach Hamburg. · Ich wollte als Kind Pilot werden.</div>`)],
    aufgaben: [{ id: "g", typ: "luege", minuten: 8, titel: "🤥 Lügendetektor: Meine Ferien", hilfe: ["In den Ferien fahre ich …", "In den Ferien möchte ich …", "Letztes Jahr musste ich …", "Als Kind wollte ich …", "Ich habe schon einmal …", "An Silvester war ich …", "Im Winter esse ich gern …"],
      anleitung: "Sag zwei wahre Sätze und einen falschen. Die anderen raten." }] },
  { id: "duell", icon: "⚔️", titel: "Duell 1 gegen 1 (am Platz)", minuten: 10, tafel: [], aufgaben: [] }
]);

/* ---------- ❤️ Finale ---------- */
station("❤️", "Finale", [
  { id: "leben", icon: "❤️", titel: "Wer überlebt den Winter?", minuten: 12,
    tafel: [{ titel: "❤️ Wer überlebt den Winter?", html: `<p>12 Fragen aus allen Lektionen. Jede Person hat <b>3 Leben</b> ❤️❤️❤️. Wer überlebt?</p>` }],
    aufgaben: [{ id: "q", typ: "quiz", leben: 3, titel: "❤️ Wer überlebt den Winter?", anleitung: "Lies die Frage an der Tafel und tippe am Handy.",
      items: [
        { f: "___ Schneemann", o: ["der", "die", "das", "den"] },
        { f: "___ Kerze", o: ["die", "der", "das", "dem"] },
        { f: "Er ___ um 6 Uhr aufgestanden.", o: ["ist", "hat", "sind", "haben"] },
        { f: "Kannst du ___ bitte helfen?", o: ["mir", "mich", "ich", "mein"] },
        { f: "Ich stelle den Baum in ___ Ecke.", o: ["die", "der", "dem", "den"] },
        { f: "Der Baum steht in ___ Ecke.", o: ["der", "die", "den", "das"] },
        { f: "…, weil ich keine Zeit ___.", o: ["habe", "hat", "haben", "hast"] },
        { f: "Ich finde, dass Weihnachten schön ___.", o: ["ist", "sind", "bist", "bin"] },
        { f: "Gestern ___ wir lange warten. (müssen)", o: ["mussten", "müssen", "musste", "gemusst"] },
        { f: "Hast du ___ Samstag Zeit?", o: ["am", "um", "im", "ab"] },
        { f: "Formelle Anrede in der E-Mail:", o: ["Sehr geehrte Frau Weber,", "Hallo Frau!", "Liebe Weber,", "Hey,"] },
        { f: "Am 31. Dezember feiern wir …", o: ["Silvester", "Ostern", "Geburtstag", "Feierabend"] }
      ] }] },
  { id: "jeo", icon: "🏆", titel: "Grammatik-Jeopardy: Das große Finale", minuten: 35,
    tafel: [{ titel: "🏆 Das große Finale: Jeopardy!", html: `<p>Die große Show mit Glücksrad: Sätze bauen, Wörter bauen, zuordnen, ordnen. <b>Alle antworten mit</b> – wer richtig liegt, kann Punkte klauen!</p>
      <p><a class="btn acc" href="grammatik-jeopardy.html?show=1&neu=1&lek=l3" target="_blank">▶ Jeopardy-Show öffnen</a></p><p class="klein">Öffnet sich in einem neuen Fenster.</p>` }], aufgaben: [] }
]);

/* Duell: Fragen aus allen Lücken-Sätzen */
const pool = [];
P.bloecke.forEach(B => B.aufgaben.forEach(A => { if (A.typ === "quiz") A.items.forEach(it => { if (it.f.includes("___")) pool.push({ f: it.f, o: it.o.slice(0, 3), tipp: "" }); }); }));
const du = P.bloecke.find(B => B.id === "duell");
du.tafel = [window.DUELL_TAFEL || { titel: "⚔️ Duell: 1 gegen 1", html: `<ol class="schritte"><li>Ich ziehe <b>zwei Namen</b>. Die beiden <b>stehen kurz auf</b>.</li><li>Alle sehen dieselbe Frage und tippen mit.</li><li>Ich löse auf. Die zwei lesen den richtigen Satz laut vor.</li></ol>` }];
du.aufgaben = [{ id: "d0", typ: "duell", minuten: 10, titel: "⚔️ Duell: Winter-Edition", fragen: 3, pool, anleitung: "Zwei stehen kurz auf und beantworten 3 Fragen. Alle anderen raten am Platz mit." }];
P.minuten = P.bloecke.reduce((a, b) => a + b.minuten, 0);
})();
