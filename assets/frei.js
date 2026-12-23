/* Freigabe der Mappe. Für die Klasse freischalten: FREI auf true setzen und hochladen.
   Solange false: Inhalt nur im Lehrermodus (?L1 einschalten, ?L0 ausschalten). */
const FREI = false;
(function(){
 const K='bs1-lehrer', q=location.search; let l=/[?&]L1\b/.test(q);
 try{ if(l)localStorage.setItem(K,'1'); if(/[?&]L0\b/.test(q))localStorage.removeItem(K); l=l||localStorage.getItem(K)==='1'; }catch(e){}
 window.LEHRER=l;
 if(FREI||l)return;
 document.documentElement.classList.add('gesperrt');
 const s=document.createElement('style');
 s.textContent='html.gesperrt body>*:not(.sperre){display:none!important}.sperre{max-width:520px;margin:12vh auto;padding:28px;background:#fff;border-top:6px solid #1565c0;border-radius:12px;text-align:center;font-family:"Segoe UI",Arial,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.1)}.sperre a{color:#1565c0;font-weight:700}';
 document.head.appendChild(s);
 document.addEventListener('DOMContentLoaded',()=>{const d=document.createElement('div');d.className='sperre';d.innerHTML='<h1>🔒 Noch nicht freigeschaltet</h1><p>Diese Mappe öffnet deine Lehrkraft, sobald das Thema im Unterricht beginnt.</p><p><a href="https://bs1-et.github.io/EIE12/">Zur Übersicht EIE 12</a></p>';document.body.appendChild(d)});
})();
