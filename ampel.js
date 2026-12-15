/* =========================================================
   GERÄUSCHAMPEL – misst die Lautstärke über das Mikrofon der Lehrkraft
   und zeigt grün / gelb / rot. Nur lokal im Browser, nichts wird gespeichert
   oder gesendet. Einbinden: <script src="ampel.js"></script>, öffnen: AMPEL.toggle()
   ========================================================= */
(function(){
const MODI = {
  still:   { n: "🤫 Stillarbeit",    g: 54, r: 61 },
  partner: { n: "🗣️ Partnerarbeit",  g: 63, r: 71 },
  gruppe:  { n: "👥 Gruppenarbeit",  g: 69, r: 77 }
};
const LS = k => { try { return localStorage.getItem("ampel_" + k); } catch (e) { return null; } };
const SS = (k, v) => { try { localStorage.setItem("ampel_" + k, v); } catch (e) {} };

let box = null, ctx = null, stream = null, an = null, buf = null, raf = 0;
let modus = LS("modus") && MODI[LS("modus")] ? LS("modus") : "partner";
let empf = Number(LS("empf")) || 0;          // −15 … +15: Feineinstellung
let kal = Number(LS("kal")) || 0;            // Ausgleich für das Mikrofon (über „Jetzt ist es ruhig“)
let kalMess = null;
let pegel = 0, zustand = "g", rotSeit = 0, gelbSeit = 0, ruhig = 0, rotZahl = 0, gross = false, tLetzt = 0;
let zeit = { g: 0, y: 0, r: 0 };   // Sekunden pro Farbe – zählt weiter, auch wenn die Ampel kurz zu ist

const css = `
#ampelBox{position:fixed;right:18px;bottom:18px;z-index:9999;background:#1F2937;color:#fff;border-radius:22px;padding:14px 16px 12px;box-shadow:0 12px 40px rgba(0,0,0,.35);font-family:inherit;width:252px;user-select:none;touch-action:none}
#ampelBox.gross{width:auto;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);padding:30px 40px}
#ampelBox .kopf{display:flex;align-items:center;gap:5px;cursor:move;margin-bottom:8px;font-weight:800;font-size:15px;white-space:nowrap}
#ampelBox .kopf button{margin-left:auto}
#ampelBox button{background:#374151;color:#fff;border:0;border-radius:9px;padding:4px 9px;font:inherit;font-size:13px;cursor:pointer}
#ampelBox button.an{background:#2563EB}
#ampelBox .gehaeuse{display:flex;flex-direction:column;align-items:center;gap:10px;background:#111827;border-radius:18px;padding:12px;margin:0 auto;width:96px}
#ampelBox.gross .gehaeuse{width:210px;padding:22px;gap:20px}
#ampelBox .lampe{width:64px;height:64px;border-radius:50%;opacity:.16;transition:opacity .25s,box-shadow .25s}
#ampelBox.gross .lampe{width:150px;height:150px}
#ampelBox .lampe.r{background:#EF4444} #ampelBox .lampe.y{background:#FACC15} #ampelBox .lampe.g{background:#22C55E}
#ampelBox .lampe.an{opacity:1} #ampelBox .lampe.r.an{box-shadow:0 0 34px #EF4444} #ampelBox .lampe.y.an{box-shadow:0 0 30px #FACC15} #ampelBox .lampe.g.an{box-shadow:0 0 30px #22C55E}
#ampelBox .text{text-align:center;font-weight:900;font-size:18px;margin-top:10px;min-height:24px}
#ampelBox.gross .text{font-size:40px;margin-top:18px}
#ampelBox .mess{height:8px;background:#374151;border-radius:5px;overflow:hidden;margin-top:8px;position:relative}
#ampelBox .mess i{display:block;height:100%;width:0;background:#9CA3AF;transition:width .12s}
#ampelBox .mess b{position:absolute;top:-2px;bottom:-2px;width:2px;background:#fff}
#ampelBox .einst{margin-top:10px;display:grid;gap:6px;font-size:13px}
#ampelBox.gross .einst,#ampelBox.mini .einst,#ampelBox.mini .mess,#ampelBox.mini .stat{display:none}
#ampelBox .modi{display:flex;flex-wrap:wrap;gap:4px}
#ampelBox input[type=range]{width:100%}
#ampelBox .stat{font-size:12px;opacity:.75;text-align:center;margin-top:6px}
#ampelBox.mini{width:auto;padding:8px 10px}
#ampelBox.mini .gehaeuse{flex-direction:row;width:auto;padding:6px 8px;gap:6px}
#ampelBox.mini .lampe{width:26px;height:26px}
#ampelBox.mini .text{display:none}
#ampelBox .fehler{background:#7F1D1D;border-radius:10px;padding:8px;font-size:13px;margin-top:8px}
@keyframes ampelWackel{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
#ampelBox.rot .gehaeuse{animation:ampelWackel .4s ease-in-out 2}`;

function baue(){
  if (!document.getElementById("ampelCss")) { const st = document.createElement("style"); st.id = "ampelCss"; st.textContent = css; document.head.appendChild(st); }
  box = document.createElement("div"); box.id = "ampelBox";
  box.innerHTML = `<div class="kopf"><span>🚦 Geräuschampel</span><button data-a="mini" title="klein / normal">▁</button><button data-a="gross" title="groß in der Mitte">⛶</button><button data-a="zu" title="schließen">✕</button></div>
    <div class="gehaeuse"><div class="lampe r"></div><div class="lampe y"></div><div class="lampe g an"></div></div>
    <div class="text">…</div>
    <div class="mess"><i></i><b class="mg"></b><b class="mr"></b></div>
    <div class="stat"></div>
    <div class="einst"><div class="modi">${Object.entries(MODI).map(([k, m]) => `<button data-m="${k}">${m.n}</button>`).join("")}</div>
      <label>Empfindlichkeit <input type="range" min="-15" max="15" step="1" data-e></label>
      <div style="opacity:.7">Links = Ampel wird später rot · rechts = früher rot</div>
      <button data-a="kal" title="3 Sekunden messen, während die Klasse still ist">📏 Jetzt ist es ruhig – einstellen</button></div>`;
  document.body.appendChild(box);
  try { const pos = JSON.parse(LS("pos") || "null"); if (pos) { box.style.left = pos.x + "px"; box.style.top = pos.y + "px"; box.style.right = "auto"; box.style.bottom = "auto"; } } catch (e) {}
  box.querySelector("[data-e]").value = -empf;
  box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.a === "zu") return stopp();
    if (b.dataset.a === "kal" && stream) { kalMess = { t: 0, sum: 0, n: 0 }; b.textContent = "📏 Bitte 3 Sekunden still …"; }
    if (b.dataset.a === "gross") { gross = !gross; box.classList.toggle("gross", gross); box.classList.remove("mini"); }
    if (b.dataset.a === "mini") { box.classList.toggle("mini"); gross = false; box.classList.remove("gross"); }
    if (b.dataset.m) { modus = b.dataset.m; SS("modus", modus); rotZahl = 0; ruhig = 0; zeigeModus(); }
  });
  box.querySelector("[data-e]").addEventListener("input", e => { empf = -Number(e.target.value); SS("empf", empf); zeigeModus(); });
  // verschieben
  const kopf = box.querySelector(".kopf"); let d = null;
  kopf.addEventListener("pointerdown", e => { if (e.target.closest("button") || gross) return; const r = box.getBoundingClientRect(); d = { dx: e.clientX - r.left, dy: e.clientY - r.top }; kopf.setPointerCapture(e.pointerId); });
  kopf.addEventListener("pointermove", e => { if (!d) return; const x = Math.max(0, Math.min(innerWidth - 60, e.clientX - d.dx)), y = Math.max(0, Math.min(innerHeight - 40, e.clientY - d.dy));
    Object.assign(box.style, { left: x + "px", top: y + "px", right: "auto", bottom: "auto" }); });
  kopf.addEventListener("pointerup", () => { if (!d) return; d = null; const r = box.getBoundingClientRect(); SS("pos", JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) })); });
  zeigeModus();
}
function grenzen(){ const m = MODI[modus]; return { g: m.g + empf + kal, r: m.r + empf + kal }; }
function zeigeModus(){
  if (!box) return; box.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("an", b.dataset.m === modus));
  const G = grenzen(), sk = v => Math.max(0, Math.min(100, (v - 20) / 70 * 100));
  box.querySelector(".mg").style.left = sk(G.g) + "%"; box.querySelector(".mr").style.left = sk(G.r) + "%";
}
function setze(z){
  if (z === zustand) return; const alt = zustand; zustand = z;
  box.querySelectorAll(".lampe").forEach(l => l.classList.toggle("an", l.classList.contains(z)));
  box.querySelector(".text").textContent = z === "g" ? "👍 Gut so!" : z === "y" ? "🤏 Etwas leiser, bitte" : "🤫 Zu laut!";
  if (z === "r" && alt !== "r") { rotZahl++; box.classList.remove("rot"); void box.offsetWidth; box.classList.add("rot"); }
}
function schleife(t){
  raf = requestAnimationFrame(schleife);
  an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
  const rms = Math.sqrt(s / buf.length); const db = 20 * Math.log10(rms + 1e-8) + 100; // ungefähr 0–100
  const dt = tLetzt ? Math.min(0.1, (t - tLetzt) / 1000) : 0.016; tLetzt = t;
  pegel += (db - pegel) * (db > pegel ? 0.25 : 0.05);           // schnell hoch, langsam runter
  const G = grenzen();
  // Kurze Spitzen (Stuhl, Husten) ignorieren: Rot erst nach 1,2 s, Gelb nach 0,6 s
  if (pegel >= G.r) { rotSeit += dt; } else rotSeit = 0;
  if (pegel >= G.g) { gelbSeit += dt; } else gelbSeit = Math.max(0, gelbSeit - dt * 2);
  if (rotSeit > 1.2) setze("r"); else if (gelbSeit > 0.6) setze(zustand === "r" && pegel > G.g ? "r" : "y"); else if (pegel < G.g - 2) setze("g");
  if (kalMess) { kalMess.t += dt; kalMess.sum += db; kalMess.n++;
    if (kalMess.t > 3) { const basis = kalMess.sum / kalMess.n; kal = Math.round(basis - 46); SS("kal", kal); kalMess = null; zeigeModus();
      const kb = box.querySelector('[data-a="kal"]'); if (kb) kb.textContent = "✅ Eingestellt – noch einmal?"; } }
  if (zustand === "g") ruhig += dt;
  if (zeit[zustand] !== undefined && !kalMess) zeit[zustand] += dt;
  box.querySelector(".mess i").style.width = Math.max(0, Math.min(100, (pegel - 20) / 70 * 100)) + "%";
  box.querySelector(".mess i").style.background = zustand === "r" ? "#EF4444" : zustand === "y" ? "#FACC15" : "#22C55E";
  if (Math.floor(t / 500) !== Math.floor((t - dt * 1000) / 500)) box.querySelector(".stat").textContent = `🟢 ${Math.round(zeit.g / 60)} · 🟡 ${Math.round(zeit.y / 60)} · 🔴 ${Math.round(zeit.r / 60)} Min. · ${rotZahl}× rot`;
}
async function start(){
  if (!box) baue(); box.style.display = "";
  if (stream) return;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    ctx = new (window.AudioContext || window.webkitAudioContext)(); const src = ctx.createMediaStreamSource(stream);
    an = ctx.createAnalyser(); an.fftSize = 2048; buf = new Float32Array(an.fftSize); src.connect(an);
    zustand = ""; setze("g"); tLetzt = 0; raf = requestAnimationFrame(schleife);
  } catch (e) {
    stream = null; box.querySelector(".text").textContent = "🎤 Kein Mikrofon";
    if (!box.querySelector(".fehler")) box.querySelector(".einst").insertAdjacentHTML("beforebegin", `<div class="fehler">Bitte im Browser das Mikrofon erlauben (Symbol links neben der Adresse) und die Ampel noch einmal öffnen.</div>`);
  }
}
function stopp(){
  cancelAnimationFrame(raf); raf = 0;
  if (stream) stream.getTracks().forEach(t => t.stop()); stream = null;
  if (ctx) ctx.close().catch(() => {}); ctx = null;
  if (box) { box.remove(); box = null; }
  gross = false; zustand = "g";
}
window.AMPEL = { start, stopp, toggle: () => (box ? stopp() : start()), offen: () => !!box,
  stat: () => ({ g: Math.round(zeit.g), y: Math.round(zeit.y), r: Math.round(zeit.r), rot: rotZahl, modus, an: !!stream }) };
})();
