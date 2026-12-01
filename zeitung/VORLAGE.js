/* =========================================================
   VORLAGE für eine neue Ausgabe (kopieren als zeitung/a02.js, a03.js …)
   1) id unten ändern (window.ZEITUNG_AUSGABEN.a02), nr und thema eintragen
   2) Lesetext + Fragen, Umfragen und Interview-Fragen zum Thema schreiben
   3) In zeitung/ausgaben.js eintragen: { id:"a02", nr:2, thema:"…" }
   4) In zeitung.html?leitung=1 → „Ablauf & Vorschau“ → Ausgabe a02 aktiv schalten
   Daueraufträge aus basis.js: "umfrage", "geburtstag", "glueckwunsch", "pause", "gestern", "anzeige", "raetsel"
   ========================================================= */
(function(){
const L = window.ZL;
window.ZEITUNG_AUSGABEN.aXX = {
  nr: 0,
  thema: "Thema der Woche",
  aufmacher: "Große Überschrift für Seite 1",
  artikel: {
    titel: "Überschrift des Lesetexts",
    text: "Absatz 1 …\nAbsatz 2 …",
    fragen: [ { f:"Frage?", o:["richtige Antwort","falsch","falsch"] } ]
  },
  umfrage: [
    { id:"u1", ressort:"thema", titel:true, f:"Umfrage der Woche?", o:["A","B","C"] }
  ],
  interviews: [
    { id:"i1", titel:"Runde 1", min:4, uebung:{ titel:"W-Fragen", th:"satzbau", items:[ { w:["Was","machst","du","gern"], p:"?" } ] },
      fragen:[ { f:"Frage?", a:["Antwort beginnt ", L(["Baustein 1","Baustein 2"],1), "."] } ] }
  ],
  auftraege: [ "umfrage", "geburtstag",
    { id:"artikel", icon:"📖", titel:"Thema der Woche: Lesen & Leserbrief", ressort:"thema", layout:"leserbrief", info:"…",
      schritte:[ { typ:"lesen" }, { typ:"tippen", auftrag:"Dein Leserbrief …", min:20, chips:["Ich finde …, weil …"] } ] },
    { id:"i1", interview:"i1", icon:"🎤", titel:"Interview 1", ressort:"interviews", layout:"interview" },
    "pause", "gestern", "anzeige", "glueckwunsch", "raetsel" ],
  bloecke: [
    { id:"b1", t:"Start", min:30, auf:["umfrage","geburtstag"] },
    { id:"b2", t:"Thema der Woche", min:30, auf:["artikel"] }
  ]
};
})();
