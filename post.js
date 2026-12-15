/* =========================================================
   POST – kurze Nachrichten der Lehrkraft an EIN Handy (Psst, Lob, eigener Text).
   Gespeichert unter ligaunterricht/{kurs}_post/{pid}/{id} = {typ, text, ts, gelesen}
   Die Konsole (lehrer.html) schickt, Live-Unterricht und Lernwelt zeigen sie an.
   ========================================================= */
(function(){
const TYPEN = {
  psst:   { e: "🤫", t: "Psst!",                        x: "Bitte etwas leiser – danke! 🙂" },
  lob:    { e: "🌟", t: "Super gemacht!",               x: "Weiter so! 💪" },
  weiter: { e: "⏳", t: "Mach bitte weiter.",            x: "Du schaffst das! 🙂" },
  komm:   { e: "🙋", t: "Komm bitte kurz zu mir.",       x: "" },
  handy:  { e: "📱", t: "Bitte nur die Aufgabe.",        x: "Keine anderen Apps am Handy – danke!" },
  text:   { e: "💬", t: "Nachricht von deiner Lehrkraft", x: "" }
};
let lauf = null, offen = {}, zeigt = null;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function zeige(){
  if (zeigt && document.getElementById("postBox")) return;
  const neu = Object.entries(offen).filter(([, m]) => m && !m.gelesen && (!m.ts || Date.now() - m.ts < 3 * 864e5)).sort((a, b) => (a[1].ts || 0) - (b[1].ts || 0));
  if (!neu.length) return;
  const [id, m] = neu[0]; const T = TYPEN[m.typ] || TYPEN.text; zeigt = id;
  try { navigator.vibrate && navigator.vibrate([120, 80, 120]); } catch (e) {}
  const d = document.createElement("div"); d.id = "postBox";
  d.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(17,24,39,.72);display:flex;align-items:center;justify-content:center;padding:20px;font-family:inherit";
  const text = m.typ === "text" ? m.text : (m.text || T.x);
  d.innerHTML = `<div style="background:#fff;color:#111827;border-radius:24px;padding:28px 24px;text-align:center;max-width:360px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.35)">
    <div style="font-size:72px;line-height:1">${T.e}</div><h2 style="margin:10px 0 6px;font-size:26px">${esc(T.t)}</h2>
    ${text ? `<p style="margin:0 0 18px;font-size:19px;white-space:pre-wrap">${esc(text)}</p>` : `<div style="height:12px"></div>`}
    <button style="width:100%;min-height:56px;font-size:20px;font-weight:800;border:0;border-radius:14px;background:#2563EB;color:#fff;cursor:pointer">👍 Okay</button>
    <p style="margin:10px 0 0;font-size:13px;color:#6B7280">🔒 Das siehst nur du.</p></div>`;
  document.body.appendChild(d);
  d.querySelector("button").onclick = () => { d.remove(); zeigt = null; offen[id] = Object.assign({}, m, { gelesen: true });
    try { lauf.ref.child(id + "/gelesen").set(firebase.database.ServerValue.TIMESTAMP); } catch (e) {} setTimeout(zeige, 300); };
}
function start(db, kurs, pid){
  if (!db || !pid) return; const key = kurs + "/" + pid; if (lauf && lauf.key === key) return;
  if (lauf) try { lauf.ref.off(); } catch (e) {}
  const ref = db.ref(`ligaunterricht/${kurs}_post/${pid}`); lauf = { key, ref };
  ref.on("value", s => { offen = s.val() || {}; zeige(); });
}
window.POST = { TYPEN, start };
})();
