/* =========================================================
   ANMELDUNG MIT EIGENEM CODE – für alle Seiten mit Namensliste
   (Datei heißt aus Gründen der Kompatibilität weiter namecheck.js)

   • Lernende sehen KEINE Namensliste mehr. Sie geben einmal pro Handy ihren
     persönlichen Code ein (vom Zettel der Lehrkraft) – derselbe Code wie in der Lernwelt.
     Danach erkennt jede Seite sie automatisch.
   • Die Seite rendert weiter <div class="namen"><button data-p="pid">…</button></div>.
     Dieses Skript versteckt die Liste und tippt automatisch auf den eigenen Namen.
   • Aufräumen: Gespeicherte Anmeldungen von Namen, die nicht (mehr) in der Klassenliste stehen
     oder nicht zum eigenen Code passen, werden gelöscht → gelöschte Personen tauchen nicht wieder auf.
   ========================================================= */
(function(){
  const KURS="ploen-jik", KEY=`liga_code_${KURS}`;
  const DB="https://lern-deutsch-arash-default-rtdb.europe-west1.firebasedatabase.app/jugendliga/"+KURS;
  const Q=new URLSearchParams(location.search);
  if(Q.get("leitung")) return;               /* Lehrkraft: nichts verändern */
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const lies=()=>{ try{ const c=JSON.parse(localStorage.getItem(KEY)||"null"); return c&&c.code&&c.pid?c:null; }catch(e){ return null; } };
  const hol=p=>fetch(`${DB}/${p}.json`,{cache:"no-store"}).then(r=>r.ok?r.json():Promise.reject(r.status));
  const normCode=s=>String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  let ICH=lies(), geprueft=false, NAMEN=null;

  const css=`.an-box{background:#fff;border:3px solid #2F6FDB;border-radius:18px;padding:16px;margin:8px 0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1E2A44;text-align:center}
  .an-box h3{margin:0 0 6px;font-size:22px} .an-box p{margin:6px 0}
  .an-box input{width:100%;max-width:280px;font-size:30px;font-weight:900;letter-spacing:.25em;text-align:center;text-transform:uppercase;border:3px solid #E5E0D5;border-radius:12px;padding:8px;margin:8px 0;color:#1E2A44;background:#fff}
  .an-box .an-btn{display:block;width:100%;min-height:52px;border:0;border-radius:12px;background:#2F6FDB;color:#fff;font-size:19px;font-weight:800;cursor:pointer;margin-top:6px}
  .an-box .an-link{border:0;background:none;color:#2F6FDB;font-weight:700;text-decoration:underline;cursor:pointer;margin-top:10px;font-size:15px}
  .an-box .an-err{color:#E2483D;font-weight:800;min-height:1.2em} .an-gross{font-size:30px;font-weight:900}
  .an-weg{display:none!important}`;
  try{ const st=document.createElement("style"); st.textContent=css; document.head.appendChild(st); }catch(e){}

  /* ---------- Code prüfen / speichern ---------- */
  async function codePruefen(code){ code=normCode(code); if(code.length<4) return null;
    const v=await hol(`codes/${code}`); if(!v||!v.pid) return null; return {code, pid:v.pid, name:v.name||""}; }
  function speichern(c){ ICH=c; try{ localStorage.setItem(KEY, JSON.stringify(c)); }catch(e){} }
  function abmelden(){ ICH=null; try{ localStorage.removeItem(KEY); }catch(e){} }

  /* ---------- Aufräumen: falsche oder gelöschte Anmeldungen entfernen ---------- */
  async function aufraeumen(){
    try{ NAMEN=await hol("public/names")||{}; }catch(e){ return; }
    if(ICH){ try{ const v=await codePruefen(ICH.code); if(!v) abmelden(); else { geprueft=true; if(v.name!==ICH.name||v.pid!==ICH.pid) speichern(v); } }catch(e){} }
    let weg=0;
    try{ Object.keys(localStorage).forEach(k=>{ if(k===KEY) return; let v=null; try{ v=JSON.parse(localStorage.getItem(k)); }catch(e){ return; }
      if(!v||typeof v!=="object"||typeof v.pid!=="string"||!("name" in v)) return;
      const geloescht=!NAMEN[v.pid]; const fremd=ICH?(geprueft&&v.pid!==ICH.pid):!("code" in v); /* ohne Code: alte Namens-Anmeldungen gelten nicht mehr */
      if(geloescht||fremd){ localStorage.removeItem(k); weg++; } }); }catch(e){}
    try{ if(weg && !sessionStorage.getItem("an_neu")){ sessionStorage.setItem("an_neu","1"); location.reload(); } else if(!weg) sessionStorage.removeItem("an_neu"); }catch(e){}
  }

  /* ---------- Die Namensliste ersetzen ---------- */
  const erledigt=new WeakSet(); const BOXEN=[];
  const neuMalen=()=>BOXEN.forEach(([b,l])=>{ if(document.body.contains(b)) male(b,l); });
  function ersetze(liste){
    if(erledigt.has(liste)) return; const knoepfe=[...liste.querySelectorAll("button[data-p]")]; if(!knoepfe.length) return;
    erledigt.add(liste); liste.classList.add("an-weg");
    /* Hinweise unter der Liste („Durchgestrichen = …“) ausblenden */
    let s=liste.nextElementSibling; while(s){ if(/durchgestrichen|dein name fehlt|tippe/i.test(s.textContent||"")) s.classList.add("an-weg"); s=s.nextElementSibling; }
    const box=document.createElement("div"); box.className="an-box"; box.setAttribute("translate","no"); liste.after(box);
    BOXEN.push([box, liste]); male(box, liste);
  }
  function male(box, liste, fehler){
    const knopf=ICH&&liste.querySelector(`button[data-p="${CSS.escape(ICH.pid)}"]`);
    if(!ICH){
      box.innerHTML=`<h3>🔑 Dein Code</h3><p>Gib deinen <b>persönlichen Code</b> ein. Er steht auf deinem Zettel (mit QR-Code).<br><span style="font-size:14px;color:#6B7280">Nur einmal pro Handy – danach kennt dich jede Seite.</span></p>
        <input id="an-code" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" placeholder="z. B. K7XQ2">
        <div class="an-err">${esc(fehler||"")}</div><button class="an-btn" id="an-los">Anmelden ▶</button>`;
      const i=box.querySelector("#an-code"), b=box.querySelector("#an-los");
      const go=async()=>{ b.disabled=true; b.textContent="Prüfe …";
        try{ const c=await codePruefen(i.value); if(!c){ b.disabled=false; return male(box, liste, "Diesen Code gibt es nicht. Schau genau – oder frag die Lehrkraft."); }
          if(NAMEN&&!NAMEN[c.pid]){ b.disabled=false; return male(box, liste, "Dieser Code ist nicht mehr aktiv. Frag die Lehrkraft."); }
          speichern(c); geprueft=true; male(box, liste); }
        catch(e){ b.disabled=false; male(box, liste, "Keine Verbindung. Versuch es gleich noch einmal."); } };
      b.onclick=go; i.onkeydown=e=>{ if(e.key==="Enter") go(); }; setTimeout(()=>{ try{ i.focus(); }catch(e){} },50); return; }
    const wechsel=`<button class="an-link" id="an-wechsel">Du bist nicht ${esc(ICH.name)}? Anderen Code eingeben</button>`;
    if(!knopf){ box.innerHTML=`<div class="an-gross">👋 ${esc(ICH.name)}</div><p>Dein Name ist hier nicht in der Liste. Bitte sag es der Lehrkraft.</p>${wechsel}`; }
    else if(knopf.disabled){ box.innerHTML=`<div class="an-gross">👋 ${esc(ICH.name)}</div><p>Du bist hier schon angemeldet – vielleicht auf einem anderen Handy?<br>Schließe die Seite dort oder sag es der Lehrkraft.</p><button class="an-btn" id="an-neu">↻ Noch einmal versuchen</button>${wechsel}`;
      box.querySelector("#an-neu").onclick=()=>location.reload(); }
    else { box.innerHTML=`<div class="an-gross">👋 Hallo ${esc(ICH.name)}!</div><p>Einen Moment …</p>`; setTimeout(()=>{ if(document.body.contains(knopf)) knopf.click(); }, 150); }
    const w=box.querySelector("#an-wechsel"); if(w) w.onclick=()=>{ abmelden(); male(box, liste); };
  }

  /* ---------- Start ---------- */
  (async()=>{
    const qc=Q.get("code"); if(qc){ try{ const c=await codePruefen(qc); if(c){ speichern(c); geprueft=true; neuMalen(); } }catch(e){} }
    const vorher=ICH&&ICH.pid; await aufraeumen(); if((ICH&&ICH.pid)!==vorher) neuMalen();
  })();
  const scan=()=>document.querySelectorAll(".namen").forEach(l=>{ if(l.querySelector("button[data-p]")) ersetze(l); });
  new MutationObserver(scan).observe(document.documentElement,{childList:true, subtree:true});
  document.addEventListener("DOMContentLoaded", scan);
})();
