/* =========================================================
   WOCHENZEITUNG – GRUNDGERÜST (bleibt jede Woche gleich)
   • Rubriken (Ressorts) und ihre Reihenfolge in der Zeitung
   • Daueraufträge, die jede Ausgabe benutzen kann (per id in der Ausgabe eintragen)
   • Geburtstage werden dauerhaft gespeichert (nicht pro Ausgabe) → Extra-Seite in jeder Ausgabe

   Schritt-Typen eines Auftrags:
     uebung   – Grammatik-Training: items [{f,o}] (o[0] richtig, wird gemischt) oder {w:[Wörter], p:"?"} (Satz bauen)
     lesen    – Text lesen + Fragen (items wie uebung); text kommt aus der Ausgabe (artikel) oder aus info
     info     – Kasten mit Informationen (bleibt beim Auftrag sichtbar)
     bau      – Satzbaukasten (saetze: Text + Lücken L([...],eigen,"Hinweis")); pruef(werte) → Hinweis
     tippen   – freies Schreiben mit Satzanfängen zum Antippen (min Wörter; frei:true = freiwillig)
     zeile    – ein kurzes Feld (z. B. Titel) → meta[key]
     wahl     – eine Auswahl antippen → meta[key]
     sterne   – 1–5 Sterne → meta[key]
     foto     – Foto (pflicht:true/false)
     umfrage  – Umfrage-Fragen (ids aus der Ausgabe)
     datum    – Geburtstag (Tag + Monat) → dauerhaft gespeichert
     person   – eine Person aus der Klasse wählen → meta.an
     interview– Interview (Runde aus der Ausgabe)
   Sonderauftrag: { spezial:"kette" } = Kettengeschichte der Ausgabe (kette: { titel, chips, kapitel:[{varianten:[…]}] })
   layout (wie es in der Zeitung aussieht): text · interview · kritik · foto · anzeige · raetsel · gruss · geburtstag · leserbrief
   ========================================================= */
window.ZL = (o, e, ph) => ({ o, e: e ? 1 : 0, ph: ph || "" });
(function(){
const L = window.ZL;
const MONATE = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
window.ZEITUNG_BASIS = {
  name: "Plöner Jugend-Zeitung",
  slogan: "Von uns – für alle in Plön",
  MONATE,
  ressorts: [
    { id:"thema",       t:"📖 Thema der Woche" },
    { id:"interviews",  t:"🎤 Interviews" },
    { id:"kurs",        t:"📰 Aus dem Kurs" },
    { id:"sport",       t:"⚽ Sport" },
    { id:"kultur",      t:"🎭 Kultur" },
    { id:"pause",       t:"☕ In der Pause" },
    { id:"umfrage",     t:"📊 Umfragen" },
    { id:"markt",       t:"🏷️ Kleinanzeigen" },
    { id:"raetsel",     t:"🧩 Rätselecke" },
    { id:"geburtstage", t:"🎂 Extra: Geburtstage", extra:"geburtstage" },
    { id:"geschichte",  t:"📖 Unsere Fortsetzungsgeschichte", extra:"kette" }
  ],

  auftraege: {
    umfrage: { icon:"📊", titel:"Umfrage der Woche", info:"Tippe deine Antworten – das Ergebnis kommt in die Zeitung!", kurz:true,
      schritte:[ { typ:"umfrage", ids:"alle" } ] },

    geburtstag: { icon:"🎂", titel:"Mein Geburtstag", ressort:"geburtstage", layout:"geburtstag", einmalig:true,
      info:"Für die Extra-Seite „Geburtstage“. Du entscheidest selbst, ob dein Geburtstag in der Zeitung steht.",
      schritte:[
        { typ:"uebung", titel:"Datum sagen", th:"praep", items:[
          { f:"Wann hast du Geburtstag? – ___ Mai.", o:["Im","Am","Um"] },
          { f:"Ich habe ___ 3. März Geburtstag. (dritten)", o:["am","im","um"] },
          { f:"3. März → am ___ März", o:["dritten","drei","dritte"] },
          { f:"1. Juni → am ___ Juni", o:["ersten","eins","erste"] },
          { f:"Heute ist der ___ Dezember. (1.)", o:["erste","ersten","eins"] } ] },
        { typ:"datum" },
        { typ:"bau", saetze:[
          ["An meinem Geburtstag ", L(["feiere ich mit meiner Familie","feiere ich mit Freunden","esse ich Kuchen","gehe ich essen","mache ich nichts Besonderes"],1), "."],
          ["Ich wünsche mir ", L(["ein neues Handy","Kopfhörer","Kleidung","Geld","eine Reise","Zeit mit meiner Familie"],1), "."] ] },
        { typ:"tippen", frei:true, auftrag:"Freiwillig: Wie feiert man in deinem Land Geburtstag?", min:8,
          chips:["In meinem Land …","Man isst …","Man singt …","Die Familie …","Es gibt …"] } ] },

    glueckwunsch: { icon:"🎁", titel:"Glückwunsch-Karte", ressort:"geburtstage", layout:"gruss", mehrfach:3,
      info:"Gratuliere jemandem aus der Klasse – zum Geburtstag oder einfach so! Die Karte kommt auf die Geburtstags-Seite.",
      schritte:[
        { typ:"uebung", titel:"Dativ: dir, dem, der", th:"dativ", nurErstes:true, items:[
          { f:"Ich gratuliere ___ zum Geburtstag! (du)", o:["dir","dich","du"] },
          { f:"Alles Gute ___ Geburtstag!", o:["zum","zur","am"] },
          { f:"Ich wünsche ___ viel Glück. (du)", o:["dir","dich","dein"] } ] },
        { typ:"person", f:"Wem gratulierst du?" },
        { typ:"bau", saetze:[
          [L(["Hallo","Liebe Grüße an","Hey"]), " {AN}, ", L(["alles Gute zum Geburtstag","herzlichen Glückwunsch","danke, dass du da bist"]), "!"],
          ["Ich wünsche dir ", L(["viel Glück","viel Gesundheit","viel Erfolg in der Schule","einen tollen Tag","viele Geschenke"],1), "."],
          ["Bleib so ", L(["nett","lustig","cool","wie du bist"]), "!"] ] } ] },

    pause: { icon:"☕", titel:"In der Pause (Fotoreporter)", ressort:"pause", layout:"foto", mehrfach:3,
      info:"Mach in der Pause ein Foto und erkläre es. Bis zu 3 Fotos!",
      fotoInfo:"Fotos von Sachen, Orten, Essen … Personen nur, wenn sie Ja sagen! Die Lehrkraft prüft jedes Foto.",
      schritte:[
        { typ:"uebung", titel:"Wo? – auf dem, im, am", th:"wowohin", nurErstes:true, items:[
          { f:"Wir sitzen ___ Schulhof.", o:["auf dem","auf den","im"] },
          { f:"Ich kaufe etwas ___ Kiosk.", o:["am","an","an den"] },
          { f:"Die Jacken hängen ___ Flur.", o:["im","in","in den"] } ] },
        { typ:"foto", pflicht:true },
        { typ:"bau", saetze:[ [L(["Hier sieht man","Auf dem Foto sind","Das ist"]), " ", L(["unseren Schulhof","unser Frühstück","meine Freunde","den Kiosk","den See","unseren Kursraum"],1), "."] ] },
        { typ:"tippen", auftrag:"Erkläre: Was macht ihr in der Pause? Was esst ihr? Wo seid ihr?", min:12,
          chips:["In der Pause …","Wir essen …","Wir sitzen …","Manche …","Am liebsten …"] } ] },

    gestern: { icon:"📰", titel:"Bericht: Das war gestern", ressort:"kurs", layout:"text",
      info:"Was habt ihr gestern gemacht – im Kurs oder nach der Schule? Schreib einen kleinen Bericht im Perfekt.",
      schritte:[
        { typ:"uebung", titel:"Perfekt: haben oder sein?", th:"perfekt", items:[
          { f:"Gestern ___ wir eine Zeitung gemacht.", o:["haben","sind","hat"] },
          { f:"Danach ___ ich nach Hause gefahren.", o:["bin","habe","ist"] },
          { f:"schreiben → Wir haben viel ___.", o:["geschrieben","geschreibt","schrieben"] },
          { f:"Am Abend ___ ich früh ins Bett gegangen.", o:["bin","habe","hat"] },
          { w:["Gestern","haben","wir","Interviews","gemacht"], p:"." } ] },
        { typ:"tippen", auftrag:"Dein Bericht (mindestens 4 Sätze). Tippe auf einen Satzanfang und schreib weiter!", min:25,
          chips:["Gestern haben wir …","Zuerst …","Dann …","Danach …","Am Ende …","Am besten hat mir … gefallen.","Das war …, weil …"] },
        { typ:"foto", pflicht:false } ] },

    anzeige: { icon:"🏷️", titel:"Kleinanzeige", ressort:"markt", layout:"anzeige", mehrfach:2,
      info:"Du verkaufst, suchst, tauschst oder verschenkst etwas.",
      schritte:[
        { typ:"uebung", titel:"Akkusativ: einen, eine, ein", th:"akkusativ", nurErstes:true, items:[
          { f:"Ich verkaufe ___ Ball. (der Ball)", o:["einen","ein","eine"] },
          { f:"Ich suche ___ Jacke. (die Jacke)", o:["eine","einen","ein"] },
          { f:"Ich verschenke ___ Fahrrad. (das Fahrrad)", o:["ein","einen","eine"] } ] },
        { typ:"bau", saetze:[
          [L(["Verkaufe","Suche","Tausche","Verschenke"]), " ", L(["mein Fahrrad","meine Jacke","mein Handy","meinen Ball","meine Bücher","meine Spielkonsole"],1), "."],
          [L(["Es ist","Sie ist","Er ist","Sie sind"]), " ", L(["fast neu","alt, aber gut","blau","sehr schön","super schnell"],1), "."],
          ["Preis: ", L(["5 €","10 €","20 €","50 €","gratis"],1), "."] ],
          pruef:"pronomen" },
        { typ:"foto", pflicht:false } ] },

    raetsel: { icon:"🧩", titel:"Rätsel: Was bin ich?", ressort:"raetsel", layout:"raetsel",
      info:"Denk dir eine Sache oder ein Tier aus. 3 Tipps – die Leser raten!",
      schritte:[
        { typ:"uebung", titel:"der, die oder das?", th:"artikel", items:[
          { f:"___ Tannenbaum", o:["der","die","das"] }, { f:"___ Katze", o:["die","der","das"] }, { f:"___ Fahrrad", o:["das","der","die"] } ] },
        { typ:"bau", saetze:[
          ["Ich bin ", L(["groß","klein","rund","lang","weich","schwer"]), " und ", L(["grün","weiß","rot","schwarz","bunt","braun"],1), "."],
          ["Ich ", L(["wohne im Wasser","stehe in der Küche","bin in jeder Schule","fahre auf der Straße","wachse im Wald","lebe auf dem Bauernhof"],1), "."],
          ["Man kann mich ", L(["essen","anziehen","fahren","lesen","spielen","streicheln","kaufen"],1), "."] ] },
        { typ:"wahl", key:"art", f:"Die Lösung: der, die oder das?", o:["der","die","das"] },
        { typ:"zeile", key:"loesung", f:"Die Lösung (nur das Nomen)", ph:"z. B. Tannenbaum" } ] }
  },

  /* Prüfungen für den Satzbaukasten */
  pruef: {
    pronomen: (w)=>{ const o=w[1]||"", p=w[2]||"";
      if(/^meine (Jacke|Spielkonsole)$/.test(o)&&p!=="Sie ist") return "Tipp: die Jacke / die Spielkonsole → „Sie ist …“";
      if(/^meine Bücher$/.test(o)&&p!=="Sie sind") return "Tipp: die Bücher (Plural) → „Sie sind …“";
      if(/^mein (Fahrrad|Handy)$/.test(o)&&p!=="Es ist") return "Tipp: das Fahrrad / das Handy → „Es ist …“";
      if(/^meinen Ball$/.test(o)&&p!=="Er ist") return "Tipp: der Ball → „Er ist …“"; return ""; }
  }
};
window.ZEITUNG_AUSGABEN = window.ZEITUNG_AUSGABEN || {};
})();
