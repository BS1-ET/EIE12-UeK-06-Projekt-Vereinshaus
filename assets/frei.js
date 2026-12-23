/* Freigabe einer Mappe über die Schaltseite. In jeder Mappe dieselbe Datei: assets/frei.js
   Reihenfolge: Stand vom Server > zuletzt geladener Stand > FREI_STANDARD.
   Lehrermodus: ?L1 an, ?L0 aus. Die Sperre ist nur eine Anzeige, das Repo ist öffentlich. */
(function(){
 const FREI_STANDARD=false;
 const CFG={url:"https://ofcxwfleflwrfcuqscdg.supabase.co",key:"sb_publishable_MU5yatFMkOrxqi5P4X8YJQ_RCU8BCpr"};
 const ID=location.pathname.split("/").filter(Boolean)[0]||"", KLASSE=ID.split("-")[0].toLowerCase();
 const SP="bs1-frei-"+KLASSE, H=document.documentElement;
 const q=location.search; let l=/[?&]L1\b/.test(q);
 try{ if(l)localStorage.setItem("bs1-lehrer","1"); if(/[?&]L0\b/.test(q))localStorage.removeItem("bs1-lehrer"); l=l||localStorage.getItem("bs1-lehrer")==="1"; }catch(e){}
 window.LEHRER=l;
 if(l)return;
 const s=document.createElement("style");
 s.textContent='html.gesperrt body>*:not(.sperre){display:none!important}html:not(.gesperrt) .sperre{display:none}.sperre{max-width:520px;margin:12vh auto;padding:28px;background:#fff;color:#202124;border-top:6px solid #1565c0;border-radius:12px;text-align:center;font-family:"Segoe UI",Arial,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.1)}.sperre a{color:#1565c0;font-weight:700}';
 document.head.appendChild(s);
 const offen=m=>m&&typeof m[ID]==="boolean"?m[ID]:FREI_STANDARD;
 const setzen=m=>H.classList.toggle("gesperrt",!offen(m));
 let alt=null; try{alt=JSON.parse(localStorage.getItem(SP))}catch(e){}
 setzen(alt);
 document.addEventListener("DOMContentLoaded",()=>{const d=document.createElement("div");d.className="sperre";
  d.innerHTML='<h1>🔒 Noch nicht freigeschaltet</h1><p>Diese Mappe öffnet deine Lehrkraft, sobald das Thema im Unterricht beginnt.</p><p><a href="https://bs1-et.github.io/'+KLASSE.toUpperCase()+'/">Zur Übersicht</a></p>';document.body.appendChild(d);});
 fetch(CFG.url+"/rest/v1/rpc/bs1_frei_lesen",{method:"POST",headers:{apikey:CFG.key,"Content-Type":"application/json"},body:JSON.stringify({p_klasse:KLASSE})})
  .then(r=>{if(!r.ok)throw 0;return r.json()}).then(m=>{try{localStorage.setItem(SP,JSON.stringify(m))}catch(e){} setzen(m);}).catch(()=>{});
})();
