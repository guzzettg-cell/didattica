/* =============================================================
   BARRA COMUNE DEL SITO · assets/barra.js
   Si collega a ogni pagina con una riga prima di </body>, per esempio
       <script src="../../assets/barra.js"></script>
   (il percorso dipende da quanto è «profonda» la cartella).
   Fa queste cose:
   0. Il MENU DEL SITO, in alto a sinistra su tutte le pagine (sulla
      stessa riga dei pulsanti A− / A+): ⌂ pagina principale, le quattro
      materie (Storia, Geografia, Italiano, Educazione civica; quella
      della pagina è evidenziata) e, a destra subito prima di A− / A+, la
      casella «Cerca nel sito». Il menu scorre via con la pagina.
      Resta sempre della stessa grandezza, anche quando si ingrandisce.
   1. Se la pagina non ha già un link «← Torna…» in alto, aggiunge
      «← Materia: tutti i moduli».
   2. Se la pagina non ha già i pulsanti A− / A+, aggiunge quelli
      del sito (zoom-ctrl v2, gli stessi delle pagine di storia).
   ============================================================= */
(function () {
  "use strict";
  if (window.self !== window.top) return;           /* pagina mostrata dentro un'altra: niente */
  if (window.__barraSito) return; window.__barraSito = true;

  var me = document.currentScript || (function () { var s = document.getElementsByTagName("script"); return s[s.length - 1]; })();
  var ROOT = String(me.src).replace(/assets\/barra\.js(\?.*)?$/, "");
  var MATERIE = { "geografia": "Geografia", "storia": "Storia", "italiano": "Italiano", "educazione-civica": "Educazione civica" };
  /* ordine e colori dei pulsanti del menu (gli stessi di assets/stile.css) */
  var MENU = [["storia", "#2b5f6b"], ["geografia", "#b05e3b"], ["italiano", "#7a4a6e"], ["educazione-civica", "#56682c"]];
  var CLASSI = ["prima", "seconda", "terza"];

  /* dove siamo: percorso della pagina rispetto alla cartella principale del sito */
  var qui = String(location.href).split("#")[0].split("?")[0];
  var rel = qui.indexOf(ROOT) === 0 ? qui.slice(ROOT.length) : "";
  var pezzi = rel.split("/").filter(function (x) { return x; });
  if (pezzi.length && /^index\.html?$/.test(pezzi[pezzi.length - 1])) pezzi.pop();
  var materia = MATERIE[pezzi[0]] ? pezzi[0] : null;
  var home = pezzi.length === 0;                                   /* la pagina principale */
  var paginaMateria = materia && pezzi.length === 1;               /* geografia/, storia/… */

  function testo(el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }

  /* ---------- 1. pulsanti in alto ---------- */
  var CSS_BARRA =
    ".barra-sito{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0;padding:0 16px 6px;font:600 .92rem/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;position:relative;z-index:5}" +
    ".barra-sito a{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid rgba(127,127,127,.45);background:rgba(255,255,255,.85);color:#1f3f46;text-decoration:none}" +
    ".barra-sito a:hover{background:#1f3f46;color:#fff;border-color:#1f3f46}" +
    "@media (prefers-color-scheme:dark){.barra-sito a{background:rgba(20,28,31,.85);color:#cfe3e7;border-color:rgba(200,200,200,.35)}.barra-sito a:hover{background:#cfe3e7;color:#10181b}}" +
    "@media print{.barra-sito{display:none!important}}";
  function aggiungiStile(t) { var st = document.createElement("style"); st.textContent = t; document.head.appendChild(st); }
  var paginaCerca = rel === "cerca.html";
  function barra() {
    if (home || paginaMateria || paginaCerca || !materia) return;
    var tutti = document.querySelectorAll("a[href]");
    /* un link «← …» già presente in alto nella pagina: basta quello */
    for (var j = 0; j < tutti.length; j++) {
      var a = tutti[j], t = testo(a);
      if (!/^\u2190/.test(t)) continue;
      if (a.closest && a.closest("nav.indice,.passo,.naviga-officine,footer,.menu-sito")) continue;
      var r = a.getBoundingClientRect();
      if (r.width && r.top + window.pageYOffset < 420) return;
    }
    aggiungiStile(CSS_BARRA);
    var box = document.createElement("nav");
    box.className = "barra-sito"; box.setAttribute("aria-label", "Torna indietro");
    var cl = CLASSI.indexOf(pezzi[1]) >= 0 ? "?classe=" + pezzi[1] : "";
    var m = document.createElement("a");
    m.href = ROOT + materia + "/index.html" + cl;
    m.textContent = "\u2190 " + MATERIE[materia] + ": tutti i moduli";
    box.appendChild(m);
    var menu = document.querySelector(".menu-sito");
    if (menu && menu.parentNode === document.body) document.body.insertBefore(box, menu.nextSibling);
    else document.body.insertBefore(box, primoElemento());
  }
  function primoElemento() {
    var primo = document.body.firstElementChild;
    if (primo && primo.tagName === "A" && /salta|skip/i.test(primo.className + " " + testo(primo))) primo = primo.nextElementSibling;
    return primo;
  }

  /* ---------- 0. menu del sito: ⌂ · materie · ricerca ---------- */
  var CSS_MENU =
    ".menu-sito{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:66px;margin:0;padding:10px 14px;padding-left:max(14px,env(safe-area-inset-left,0px));font:600 16px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;position:relative;z-index:6;text-align:left;width:auto;max-width:none;float:none;transform:none;background:none;border:0}" +
    ".menu-sito.ms-zm{padding-right:210px}" +
    ".menu-sito *{box-sizing:border-box;margin:0}" +
    ".menu-sito .ms-materie{display:flex;flex-wrap:wrap;gap:8px}" +
    ".menu-sito a{display:inline-flex;align-items:center;flex:none;height:40px;padding:0 17px;border-radius:999px;text-decoration:none;white-space:nowrap;color:var(--mc);background:var(--mt);border:1px solid transparent;font:inherit;letter-spacing:0;transition:background .15s,color .15s}" +
    ".menu-sito a:hover,.menu-sito a[aria-current]{background:var(--mc);color:#fff}" +
    ".menu-sito a.ms-casa{--mc:#23262a;--mt:#fff;border-color:#d6d3cc;padding:0;width:40px;justify-content:center;font-size:19px}" +
    ".menu-sito a.ms-casa:hover,.menu-sito a.ms-casa[aria-current]{background:#23262a;color:#fff;border-color:#23262a}" +
    ".menu-sito a:focus-visible,.menu-sito input:focus-visible{outline:3px solid #2b5f6b;outline-offset:2px}" +
    ".menu-sito form{display:flex;align-items:center;flex:0 1 260px;min-width:150px;position:relative;margin-left:auto}" +
    ".menu-sito input{-webkit-appearance:none;appearance:none;width:100%;height:40px;padding:0 14px 0 38px;border:1px solid #d6d3cc;border-radius:999px;background:#fff;color:#23262a;font:400 16px/normal system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;box-shadow:none;outline-offset:2px}" +
    ".menu-sito input::placeholder{color:#6b6f74;opacity:1}" +
    ".menu-sito input::-webkit-search-decoration{-webkit-appearance:none}" +
    ".menu-sito form::before{content:'';position:absolute;left:15px;top:50%;width:11px;height:11px;margin-top:-8px;border:2px solid #6b6f74;border-radius:50%;pointer-events:none}" +
    ".menu-sito form::after{content:'';position:absolute;left:26px;top:50%;width:2px;height:7px;margin-top:2px;background:#6b6f74;transform:rotate(-45deg);pointer-events:none}" +
    ".menu-sito button{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);border:0}" +
    "@media (max-width:1100px){.menu-sito a{padding:0 13px;font-size:15px}.menu-sito a.ms-casa{padding:0}.menu-sito form{flex:1 1 170px}}" +
    /* schermi stretti: in alto ⌂ e ricerca (accanto ad A− / A+), sotto le materie in una riga */
    ".menu-sito .ms-corto{display:none}" +
    "@media (max-width:880px){.menu-sito,.menu-sito.ms-zm{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;padding:10px 12px 8px}" +
    ".menu-sito.ms-zm{grid-template-columns:minmax(0,1fr) 250px}" +
    ".menu-sito form{grid-column:1;grid-row:1;margin:0;min-width:0}" +
    ".menu-sito .ms-materie{grid-column:1/-1;grid-row:2;flex-wrap:nowrap;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}" +
    ".menu-sito .ms-materie::-webkit-scrollbar{display:none}" +
    ".menu-sito a{height:36px;padding:0 12px;font-size:14px}.menu-sito a.ms-casa{width:36px;font-size:17px}}" +
    "@media (max-width:600px){.menu-sito .ms-lungo{display:none}.menu-sito .ms-corto{display:inline}}" +
    "@media (max-width:420px){.menu-sito a{padding:0 10px}}" +
    "@media (max-width:360px){.menu-sito a{padding:0 8px;font-size:13px}.menu-sito input{padding-right:6px}}" +
    "@media print{.menu-sito{display:none!important}}";
  function menu() {
    if (document.querySelector(".menu-sito")) return;
    aggiungiStile(CSS_MENU);
    var nav = document.createElement("nav");
    nav.className = "menu-sito"; nav.setAttribute("aria-label", "Menu del sito");
    var c = document.createElement("a");
    c.href = ROOT + "index.html"; c.className = "ms-casa"; c.textContent = "\u2302";
    c.title = "Materiali didattici: la pagina principale"; c.setAttribute("aria-label", "Materiali didattici: pagina principale");
    if (home) c.setAttribute("aria-current", "page");
    var mat = document.createElement("div"); mat.className = "ms-materie";
    mat.appendChild(c);
    for (var i = 0; i < MENU.length; i++) {
      var k = MENU[i][0], col = MENU[i][1], a = document.createElement("a");
      a.href = ROOT + k + "/index.html" + (k === "geografia" ? "?classe=prima" : "");
      if (k === "educazione-civica") a.innerHTML = '<span class="ms-lungo">Educazione civica</span><span class="ms-corto">Ed. civica</span>';
      else a.textContent = MATERIE[k];
      a.style.setProperty("--mc", col);
      a.style.setProperty("--mt", "color-mix(in srgb, " + col + " 12%, #fff)");
      if (!window.CSS || !CSS.supports || !CSS.supports("color", "color-mix(in srgb, red 10%, #fff)")) a.style.setProperty("--mt", "#f1efea");
      if (materia === k) a.setAttribute("aria-current", paginaMateria ? "page" : "true");
      mat.appendChild(a);
    }
    /* pulsante «Ricomincia»: cancella ciò che il sito ha salvato in questo browser (risposte, testi scritti,
       punteggi, zoom…) e riapre la pagina dall'inizio, così un nuovo studente trova tutto pulito.
       Restano solo: il sito salvato per l'uso senza internet (scuolafacile-offline…), la modalità docente
       (scuolafacile-docente), lo sfondo chiaro/scuro (sito-tema) e il brano incollato dal docente (cl-brano). Il primo tocco chiede conferma, il secondo cancella. */
    var r = document.createElement("a");
    r.href = "#"; r.className = "ms-reset"; r.setAttribute("role", "button");
    r.textContent = "↺ Ricomincia";
    r.title = "Cancella le risposte e i dati salvati in questo browser e riapre la pagina dall'inizio";
    r.style.setProperty("--mc", "#8a2d2d"); r.style.setProperty("--mt", "#f6e9e7");
    var attesa = null;
    r.addEventListener("click", function (e) {
      e.preventDefault();
      if (!attesa) {
        r.textContent = "Sicuro? Tocca di nuovo"; r.setAttribute("aria-current", "true");
        attesa = setTimeout(function () { attesa = null; r.textContent = "↺ Ricomincia"; r.removeAttribute("aria-current"); }, 4000);
        return;
      }
      clearTimeout(attesa);
      var tieni = /^(scuolafacile-offline|scuolafacile-docente$|cl-brano$|sito-tema$)/;
      try { for (var i = localStorage.length - 1; i >= 0; i--) { var k = localStorage.key(i); if (!tieni.test(k)) localStorage.removeItem(k); } } catch (err) {}
      try { sessionStorage.clear(); } catch (err) {}
      try { history.replaceState(null, "", location.pathname); } catch (err) {}
      location.reload();
    });
    mat.appendChild(r);
    nav.appendChild(mat);
    if (document.querySelector(".zm")) nav.className += " ms-zm";
    var f = document.createElement("form");
    f.action = ROOT + "cerca.html"; f.method = "get"; f.setAttribute("role", "search");
    var inp = document.createElement("input");
    inp.type = "search"; inp.name = "q"; inp.placeholder = "Cerca nel sito\u2026";
    inp.setAttribute("aria-label", "Cerca nel sito"); inp.autocomplete = "off";
    var bt = document.createElement("button"); bt.type = "submit"; bt.textContent = "Cerca";
    f.appendChild(inp); f.appendChild(bt);
    f.addEventListener("submit", function (e) { if (!inp.value.trim()) { e.preventDefault(); location.href = ROOT + "cerca.html"; } });
    /* la ricerca sta nel menu, a destra, subito prima dei pulsanti A− / A+;
       scorre via con il menu quando si scorre la pagina */
    var zm = document.querySelector(".zm"), altroZoom = zm ? null : zoomInAlto();
    nav.appendChild(f);
    if (altroZoom && !/ms-zm/.test(nav.className)) nav.className += " ms-zm";
    document.body.insertBefore(nav, primoElemento());

    /* lo spazio in alto che le pagine lasciavano per i pulsanti A− / A+ ora lo occupa il menu */
    var bs = document.body.style;
    if (document.querySelector(".zm") && getComputedStyle(document.body).paddingTop === "40px") bs.paddingTop = "0px";

    /* il menu non si ingrandisce con la pagina (come i pulsanti A− / A+) */
    var html = document.documentElement;
    /* se la pagina ha margini o spazi interni, il menu va comunque fino all'angolo in alto a sinistra */
    var cs = getComputedStyle(document.body), blocco = /^(block|flow-root)$/.test(cs.display);
    function px(v) { return parseFloat(v) || 0; }
    function fermo() {
      var z = parseFloat(html.style.zoom) || 1, want = z === 1 ? "" : String(1 / z);
      if (nav.style.zoom !== want) nav.style.zoom = want;
      if (blocco) {
        var t = -(px(cs.marginTop) + px(cs.paddingTop)) * z, l = -(px(cs.marginLeft) + px(cs.paddingLeft)) * z, r = -(px(cs.marginRight) + px(cs.paddingRight)) * z;
        var mt = t ? t + "px" : "", ml = l ? l + "px" : "", mr = r ? r + "px" : "";
        if (nav.style.marginTop !== mt) nav.style.marginTop = mt;
        if (nav.style.marginLeft !== ml) nav.style.marginLeft = ml;
        if (nav.style.marginRight !== mr) nav.style.marginRight = mr;
      }
      if (nav.style.transform) { nav.style.transform = ""; nav.style.width = ""; nav.style.marginBottom = ""; nav.style.transformOrigin = ""; }
      accanto();
    }
    /* a destra il menu lascia libero lo spazio dei pulsanti A− / A+ (fissi), così la ricerca finisce subito prima */
    function accanto() {
      var w = document.documentElement.clientWidth, destra = 14;
      if (zm) destra = (parseFloat(getComputedStyle(zm).right) || 10) + zm.offsetWidth + 8;
      else if (altroZoom) {
        var r = altroZoom.getBoundingClientRect();
        if (getComputedStyle(altroZoom).position === "fixed") destra = w - r.left + 8;
      }
      var pr = w > 880 ? Math.round(destra) + "px" : "";
      if (nav.style.paddingRight !== pr) nav.style.paddingRight = pr;
    }
    fermo();
    if (window.MutationObserver) {
      var mo = new MutationObserver(fermo);
      mo.observe(html, { attributes: true, attributeFilter: ["style"] });
      mo.observe(nav, { attributes: true, attributeFilter: ["style"] });
    }
    window.addEventListener("resize", fermo);
  }

  /* il gruppo di pulsanti A− / A+ della pagina, se è fisso in alto a destra */
  function zoomInAlto() {
    var b = document.querySelectorAll("button,[role=button],a");
    for (var i = 0; i < b.length; i++) {
      if (!/^A\s*[+\uff0b]$/.test(testo(b[i]))) continue;
      for (var el = b[i]; el && el !== document.body; el = el.parentElement) {
        if (getComputedStyle(el).position !== "fixed") continue;
        var r = el.getBoundingClientRect();
        if (r.top < 90 && r.height < 90 && r.right > document.documentElement.clientWidth - 60) return el;
        return null;
      }
    }
    return null;
  }

  /* ---------- 2. ingrandimento A− / A+ ---------- */
  function haZoom() {
    if (document.querySelector(".zm")) return true;
    var b = document.querySelectorAll("button,[role=button],a");
    for (var i = 0; i < b.length; i++) {
      var t = testo(b[i]), l = (b[i].getAttribute("aria-label") || "") + " " + (b[i].title || "");
      if (/^A\s*[+\uff0b]$/.test(t) || /ingrand|allarga|aumenta (il )?testo|dimensione del testo/i.test(l)) return true;
    }
    return false;
  }
  var ZM_CSS = ".zm{position:fixed;top:10px;right:10px;top:max(10px,env(safe-area-inset-top,0px));right:max(10px,env(safe-area-inset-right,0px));z-index:100;display:flex;gap:4px;align-items:center;background:var(--surface,var(--card,#fff));border:1px solid var(--line,#ccd);border-radius:999px;padding:4px;box-shadow:0 2px 8px rgba(0,0,0,.15);font-family:system-ui,sans-serif}\n.zm button{border:0;background:var(--soft,var(--paper,#eef));color:var(--ink,#123);border-radius:999px;min-width:36px;height:36px;font-weight:800;font-size:1rem;cursor:pointer;padding:0 8px;margin:0}\n.zm button:hover{background:var(--accent,#336);color:var(--accent-ink,#fff)}\n.zm button:disabled{opacity:.35;cursor:default}\n.zm button:disabled:hover{background:var(--soft,var(--paper,#eef));color:var(--ink,#123)}\n.zm span{min-width:44px;text-align:center;font-weight:700;font-size:.85rem;color:var(--muted,#567);font-variant-numeric:tabular-nums;cursor:pointer}\nbody{padding-top:40px}\n@media print{.zm{display:none!important}body{padding-top:0}}";
  var ZM_HTML = "<div class=\"zm\" role=\"group\" aria-label=\"Dimensione della pagina\">\n<button type=\"button\" data-z=\"-1\" title=\"Restringi (tasto \u2212)\" aria-label=\"Restringi\">A\u2212</button><span data-zv title=\"Torna al 100%\">100%</span><button type=\"button\" data-z=\"1\" title=\"Allarga (tasto +)\" aria-label=\"Allarga\">A+</button><button type=\"button\" data-z=\"0\" title=\"Dimensione normale (tasto 0)\" aria-label=\"Dimensione normale\">\u21ba</button>\n</div>";
  function zoom() {
    if (haZoom()) return;
    aggiungiStile(ZM_CSS);
    var w = document.createElement("div"); w.innerHTML = ZM_HTML;
    document.body.appendChild(w.firstElementChild);
    zoomCtrl();
  }
  function zoomCtrl() {

  var STEPS=[.6,.7,.8,.9,1,1.1,1.25,1.4,1.6,1.8,2,2.3], KEY='ripasso-zoom', html=document.documentElement;
  var box=document.querySelector('.zm'), out=box.querySelector('[data-z="-1"]'), inn=box.querySelector('[data-z="1"]'), val=box.querySelector('[data-zv]'), rst=box.querySelector('[data-z="0"]');
  var sup=function(p,v){ try{ return !!(window.CSS&&CSS.supports&&CSS.supports(p,v)); }catch(e){ return false; } };
  var hasZoom=sup('zoom','2'), hasAR=sup('aspect-ratio','1/1');
  function parts(){ return Array.prototype.filter.call(document.body.children,function(e){ return !e.matches('.zm,.menu-sito,script,style,link,template'); }); }
  function each(list,fn){ Array.prototype.forEach.call(list,fn); }

  /* le regole @media (max-width) valgono anche quando la pagina è ingrandita (lo zoom non le attiva da solo) */
  var MQ=[];
  each(document.styleSheets,function(sh){
    var rules; try{ rules=sh.cssRules; }catch(e){ return; } if(!rules) return;
    var adds=[];
    for(var r=0;r<rules.length;r++){
      var R=rules[r]; if(R.type!==4) continue;
      var m=/^\s*(?:(?:only\s+)?screen\s+and\s+)?\(\s*max-width\s*:\s*(\d+(?:\.\d+)?)px\s*\)\s*$/.exec(R.media.mediaText); if(!m) continue;
      var n=parseFloat(m[1]), cls='pz-mq-'+String(n).replace('.','_'); if(MQ.indexOf(n)<0) MQ.push(n);
      for(var k=0;k<R.cssRules.length;k++){ var S=R.cssRules[k]; if(S.type!==1) continue;
        var sel=S.selectorText.split(',').map(function(x){ x=x.trim();
          if(/^:root/.test(x)) return 'html.'+cls+x.slice(5); if(/^html(?![\w-])/.test(x)) return 'html.'+cls+x.slice(4); return 'html.'+cls+' '+x; }).join(',');
        adds.push(sel+'{'+S.style.cssText+'}'); }
    }
    adds.forEach(function(t){ try{ sh.insertRule(t,sh.cssRules.length); }catch(e){} });
  });
  /* larghezza dello schermo misurata senza ingrandimento (sui tablet lo zoom può allargare la finestra virtuale) */
  var W0=0, I0=0;
  function measure(){ var hz=html.style.zoom; if(hz) html.style.zoom=''; var w=html.clientWidth||window.innerWidth; I0=window.innerWidth||w; if(hz) html.style.zoom=hz; return w; }
  function vw(){ return W0||(W0=measure()); }
  function setMQ(z){ var lw=vw()/z; MQ.forEach(function(n){ var c='pz-mq-'+String(n).replace('.','_'); if(lw<=n) html.classList.add(c); else html.classList.remove(c); }); }

  /* aspect-ratio per i browser che non lo conoscono (iOS 14 e precedenti, Chrome prima dell'88) */
  var AR=[];
  function grab(txt,media){
    txt.replace(/([^{}]+)\{([^{}]*)\}/g,function(m,sel,decl){
      var a=/aspect-ratio\s*:\s*([0-9.]+)\s*(?:\/\s*([0-9.]+))?|aspect-ratio\s*:\s*auto/.exec(decl);
      if(a&&sel.indexOf('@')<0) AR.push({sel:sel.trim(),media:media,r:a[1]?parseFloat(a[1])/(a[2]?parseFloat(a[2]):1):0});
      return '';
    });
  }
  if(!hasAR){
    each(document.querySelectorAll('style'),function(st){
      var t=st.textContent.replace(/\/\*[\s\S]*?\*\//g,'');
      t=t.replace(/@media([^{]+)\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/g,function(m,q,body){ grab(body,q.trim()); return ''; });
      grab(t,null);
    });
  }
  function mqOn(q){ var m=/max-width\s*:\s*(\d+(?:\.\d+)?)px/.exec(q); if(m&&/^\s*\(\s*max-width[^)]*\)\s*$/.test(q)) return vw()/STEPS[i]<=parseFloat(m[1]); return matchMedia(q).matches; }
  function fixAR(){
    if(hasAR) return;
    var done=[];
    AR.forEach(function(rule){
      if(rule.media&&!mqOn(rule.media)) return;
      var els; try{ els=document.querySelectorAll(rule.sel); }catch(e){ return; }
      each(els,function(el){ el.__ar=rule.r; if(done.indexOf(el)<0) done.push(el); });
    });
    each(document.querySelectorAll('[data-ar]'),function(el){ var q=String(el.getAttribute('data-ar')).split('/'); var r=parseFloat(q[0])/(q[1]?parseFloat(q[1]):1); if(r>0){ el.__ar=r; if(done.indexOf(el)<0) done.push(el); } });
    done.forEach(function(el){ if(document.fullscreenElement&&document.fullscreenElement.contains(el)){ el.style.height=''; return; }
      el.style.height=el.__ar&&el.clientWidth?(el.clientWidth/el.__ar)+'px':''; });
  }

  /* ingrandimento: zoom CSS dove esiste, altrimenti (Firefox fino a maggio 2024) una scala equivalente.
     Sui telefoni stretti si ferma quando la pagina non ci starebbe più (larghezza minima 300 px). */
  function zmax(){ return Math.max(1,vw()/300); }
  var i=STEPS.indexOf(1);
  try{ var z0=parseFloat(localStorage.getItem(KEY)), k=STEPS.indexOf(z0); if(k>=0) i=k; }catch(e){}
  var want=i;
  function fixHeights(){ if(hasZoom) return; var z=STEPS[i]; parts().forEach(function(e){ e.style.marginBottom=z===1?'':(e.offsetHeight*(z-1))+'px'; }); }
  function apply(save){
    W0=measure(); i=want; while(i>STEPS.indexOf(1)&&STEPS[i]>zmax()+0.001) i--;
    for(var guard=0;guard<STEPS.length;guard++){ setZ(STEPS[i]);
      /* se a questo ingrandimento la pagina non ci sta in larghezza, si scende di un passo */
      var over=html.scrollWidth>html.clientWidth+2||(window.innerWidth||0)>I0+2;
      if(!over||i<=STEPS.indexOf(1)) break; i--; }
    var z=STEPS[i];
    if(save){ try{ localStorage.setItem(KEY,String(z)); }catch(e){} }
    val.textContent=Math.round(z*100)+'%'; out.disabled=i===0; inn.disabled=i===STEPS.length-1||STEPS[i+1]>zmax()+0.001||i<want;
    fixAR(); fixHeights(); refresh();
  }
  function setZ(z){
    parts().forEach(function(e){
      if(hasZoom) return;
      if(z===1){ e.style.transform=''; e.style.transformOrigin=''; e.style.width=''; e.style.boxSizing=''; e.style.marginBottom=''; }
      else { e.style.transformOrigin='50% 0'; e.style.transform='scale('+z+')'; e.style.boxSizing='border-box'; e.style.width=(100/z)+'%'; }
    });
    if(hasZoom){ html.style.zoom=z===1?'':String(z); box.style.zoom=z===1?'':String(1/z); }
    setMQ(z); fixAR();
  }
  var busy=false, lastW=measure();
  function refresh(){ busy=true; try{ var ev; try{ ev=new Event('resize'); }catch(e){ ev=document.createEvent('Event'); ev.initEvent('resize',true,true); } window.dispatchEvent(ev); }finally{ busy=false; } }
  window.addEventListener('resize',function(){ if(busy) return; var mw=measure(); if(mw!==lastW){ lastW=mw; apply(false); return; } fixAR(); fixHeights(); });
  if(!hasZoom||!hasAR){ setInterval(function(){ fixAR(); fixHeights(); },1000); }
  function minus(){ if(i>0){ want=i-1; apply(true); } }
  function plus(){ if(!inn.disabled){ want=i+1; apply(true); } }
  function reset(){ want=STEPS.indexOf(1); apply(true); }
  out.addEventListener('click',minus); inn.addEventListener('click',plus); rst.addEventListener('click',reset); val.addEventListener('click',reset);
  document.addEventListener('keydown',function(e){
    if(/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||'')||(e.target&&e.target.isContentEditable)||e.ctrlKey||e.metaKey||e.altKey) return;
    if(e.key==='+'||e.key==='='){ e.preventDefault(); plus(); }
    else if(e.key==='-'){ e.preventDefault(); minus(); }
    else if(e.key==='0'){ e.preventDefault(); reset(); }
  });
  apply(false);

  }

  function avvia() { try { zoom(); } catch (e) {} try { menu(); } catch (e) {} try { barra(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", avvia); else avvia();
})();

/* =============================================================
   6. SFONDO CHIARO / SCURO
   Due pulsanti (☀ chiaro, ☾ scuro) accanto ad A− / A+. La scelta vale
   per tutto il sito e resta salvata su questo dispositivo.
   - Le pagine che hanno già i loro colori scuri (regole con
     [data-theme="dark"]) li usano: basta <html data-theme="dark">.
   - Le altre si scuriscono invertendo i colori; foto, video, mappe
     e riquadri incorporati vengono rigirati, così restano come sono.
   Finché non si sceglie niente, ogni pagina resta com'è sempre stata.
   ============================================================= */
(function () {
  "use strict";
  if (window.__temaSito) return; window.__temaSito = true;
  var KEY = "sito-tema", html = document.documentElement;
  function leggi() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function scrivi(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var CSS = "html.tema-filtro{filter:invert(1) hue-rotate(180deg);background:#fff}" +
    "html.tema-filtro img,html.tema-filtro video,html.tema-filtro iframe,html.tema-filtro canvas,html.tema-filtro embed,html.tema-filtro object," +
    "html.tema-filtro .leaflet-tile-pane,html.tema-filtro [data-non-invertire]{filter:invert(1) hue-rotate(180deg)}" +
    "html.tema-filtro picture img,html.tema-filtro .leaflet-tile-pane img{filter:none}" +
    ".tema-sito{display:inline-flex;gap:2px;align-items:center;margin-left:4px;padding-left:6px;border-left:1px solid rgba(127,127,127,.4)}" +
    ".tema-sito button[aria-pressed=true]{outline:2px solid currentColor;outline-offset:-2px}" +
    "@media print{html.tema-filtro{filter:none}html.tema-filtro img,html.tema-filtro video,html.tema-filtro iframe,html.tema-filtro canvas{filter:none}.tema-sito{display:none!important}}";
  var st = document.createElement("style"); st.textContent = CSS; (document.head || html).appendChild(st);
  /* la pagina ha già un tema scuro suo? */
  var nativo = null;
  function haScuro() {
    if (nativo !== null) return nativo;
    nativo = false;
    var ss = document.querySelectorAll("style");
    for (var i = 0; i < ss.length; i++) if (/data-theme=["']?dark/.test(ss[i].textContent)) { nativo = true; break; }
    return nativo;
  }
  function applica(t) {
    html.classList.remove("tema-filtro");
    if (t === "scuro") { if (haScuro()) html.setAttribute("data-theme", "dark"); else { html.removeAttribute("data-theme"); html.classList.add("tema-filtro"); } }
    else if (t === "chiaro") { if (haScuro()) html.setAttribute("data-theme", "light"); else html.removeAttribute("data-theme"); }
    var bb = document.querySelectorAll(".tema-sito button");
    for (var k = 0; k < bb.length; k++) bb[k].setAttribute("aria-pressed", bb[k].getAttribute("data-tema") === t ? "true" : "false");
  }
  if (window.self !== window.top) { applica(leggi()); return; }   /* pagina dentro un'altra: solo i colori */
  function pulsanti() {
    if (document.querySelector(".tema-sito")) return;
    var g = document.createElement("span"); g.className = "tema-sito"; g.setAttribute("role", "group"); g.setAttribute("aria-label", "Sfondo della pagina");
    [["chiaro", "☀", "Sfondo chiaro"], ["scuro", "☾", "Sfondo scuro"]].forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-tema", x[0]);
      b.textContent = x[1]; b.title = x[2]; b.setAttribute("aria-label", x[2]); b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { scrivi(x[0]); applica(x[0]); });
      g.appendChild(b);
    });
    var zm = document.querySelector(".zm");
    if (zm) zm.appendChild(g);
    else {
      var m = document.querySelector(".menu-sito");
      if (m) m.appendChild(g);
      else { g.style.cssText = "position:fixed;top:10px;right:10px;z-index:100;background:#fff;border:1px solid #ccd;border-radius:999px;padding:4px"; document.body.appendChild(g); }
    }
    applica(leggi());
    /* il menu del sito si sposta per lasciare spazio ai pulsanti */
    try { window.dispatchEvent(new Event("resize")); } catch (e) {}
  }
  applica(leggi());
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(pulsanti, 0); });
  else setTimeout(pulsanti, 0);
})();

/* =============================================================
   3. PAGINA APERTA DAL SITO DELLE CLASSI
   Il sito delle classi apre le pagine con due aggiunte nell'indirizzo:
     ?parti=idea,parole   mostra solo quelle parti della pagina
     &torna=<indirizzo>   nasconde il menu del sito e mostra «← Torna alla classe»
   Le parti sono le stesse di assets/indice-parti.js (vedi strumenti/crea-indice-parti.py):
     - le <section class="parte" id="..."> e gli elementi con data-parte="...";
     - se non ce ne sono, le <section> principali: il loro id oppure p1, p2... in ordine.
   Nelle lezioni a schede (una parte alla volta, con nav.indice) le parti non scelte
   spariscono dall'indice e dai pulsanti ← →; nelle altre pagine si nascondono.
   Le presentazioni a diapositive (section.slide) restano sempre intere.
   Senza queste aggiunte nell'indirizzo la pagina è quella di sempre.
   ============================================================= */
(function () {
  "use strict";
  var q = new URLSearchParams(location.search);
  var parti = (q.get("parti") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  var torna = q.get("torna") || "";
  if (!/^(https?:|file:)/.test(torna)) torna = "";
  if (!parti.length && !torna) return;

  if (torna) {
    var st = document.createElement("style");
    st.textContent = ".menu-sito,.barra-sito{display:none!important}" +
      ".torna-classe{display:inline-block;margin:.6rem 1rem;padding:.35rem .9rem;border-radius:999px;background:#1d5fa8;color:#fff!important;" +
      "text-decoration:none;font:600 15px/1.4 system-ui,sans-serif}.torna-classe:focus-visible{outline:3px solid #f0a500;outline-offset:2px}" +
      "@media print{.torna-classe{display:none}}";
    document.head.appendChild(st);
  }

  function sezioniPrincipali() {
    return Array.prototype.filter.call(document.querySelectorAll("section"), function (s) {
      return !(s.parentElement && s.parentElement.closest("section"));
    });
  }
  function filtra() {
    if (!parti.length) return;
    var esplicite = Array.prototype.filter.call(document.querySelectorAll("section.parte[id], [data-parte]"), function (el) {
      return !(el.parentElement && el.parentElement.closest("section.parte[id], [data-parte]"));
    });
    var elenco;
    if (esplicite.length) {
      elenco = esplicite.map(function (el) { return [el.getAttribute("data-parte") || el.id, el]; });
    } else {
      var sez = sezioniPrincipali();
      if (sez.some(function (s) { return s.classList.contains("slide"); })) return;
      elenco = sez.map(function (s, i) { return [s.id || "p" + (i + 1), s]; });
    }
    var scelte = elenco.filter(function (x) { return parti.indexOf(x[0]) > -1; });
    if (!scelte.length) return; /* nomi sbagliati: pagina intera */
    var idScelti = scelte.map(function (x) { return x[1].id; });

    var indice = document.querySelector("nav.indice");
    var aSchede = indice && indice.querySelector('a.voce[href^="#"]');
    if (aSchede) {
      /* LEZIONI A SCHEDE (una parte alla volta): la pagina decide quale parte si vede.
         Qui si tolgono dall'indice e dai pulsanti ← → le parti non scelte. */
      Array.prototype.forEach.call(indice.querySelectorAll('a.voce[href^="#"]'), function (v) {
        if (idScelti.indexOf(v.getAttribute("href").slice(1)) === -1) v.style.display = "none";
      });
      Array.prototype.forEach.call(indice.querySelectorAll(".indice-gruppo"), function (g) {
        var n = g.nextElementSibling, visibili = 0;
        while (n && !n.classList.contains("indice-gruppo")) { if (n.matches("a.voce") && n.style.display !== "none") visibili++; n = n.nextElementSibling; }
        if (!visibili) g.style.display = "none";
      });
      function nome(id) { var v = indice.querySelector('a.voce[href="#' + id + '"] .nome'); return v ? v.textContent : ""; }
      scelte.forEach(function (x, k) {
        Array.prototype.forEach.call(x[1].querySelectorAll(".parte-nav a"), function (a) {
          var succ = a.classList.contains("succ"), altra = scelte[succ ? k + 1 : k - 1];
          if (!altra) { a.style.display = "none"; return; }
          a.setAttribute("href", "#" + altra[1].id);
          var n = nome(altra[1].id);
          if (n) a.textContent = succ ? n + " →" : "← " + n;
        });
      });
      function controlla() {
        var h = decodeURIComponent((location.hash || "").slice(1)), el = h && document.getElementById(h);
        var sx = el && el.closest("section.parte, [data-parte]");
        if (!sx || idScelti.indexOf(sx.id) === -1) location.replace("#" + idScelti[0]);
      }
      window.addEventListener("hashchange", controlla);
      controlla();
      return;
    }
    /* PAGINE NORMALI: si nascondono le parti non scelte */
    elenco.forEach(function (x) {
      if (parti.indexOf(x[0]) === -1) { x[1].hidden = true; x[1].style.display = "none"; }
    });
    /* via i collegamenti interni a parti nascoste (indici, «vai a…») */
    Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function (a) {
      var id = a.getAttribute("href").slice(1); if (!id) return;
      var t = document.getElementById(id);
      if (t && t.closest("[hidden]")) { var li = a.closest("li"); (li || a).style.display = "none"; }
    });
  }
  function aggiungiTorna() {
    if (!torna || document.querySelector(".torna-classe")) return;
    var a = document.createElement("a");
    a.className = "torna-classe"; a.href = torna; a.textContent = "← Torna alla classe";
    /* la pagina della classe apre le lezioni in una scheda nuova: qui si prova a chiudere la scheda
       per tornare a quella dell'indice; se il browser non lo permette, si va alla pagina della classe */
    a.addEventListener("click", function (e) {
      e.preventDefault();
      try { window.close(); } catch (er) {}
      setTimeout(function () { location.href = torna; }, 150);
    });
    document.body.insertBefore(a, document.body.firstChild);
  }
  function avvia() { try { filtra(); } catch (e) {} try { aggiungiTorna(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", avvia); else avvia();
})();

/* =============================================================
   4. MODALITÀ DOCENTE: «＋ classe» per mettere materiali nella programmazione delle classi
   Si accende una volta sola, su questo computer e browser, aprendo una pagina del sito
   con ?docente=1 alla fine dell'indirizzo (si spegne con ?docente=0 o con «esci»).
   I ragazzi non la vedono. Quando è accesa:
     - nella pagina di una materia, accanto a moduli, lezioni e attività c'è «＋ classe»;
     - in ogni altra pagina c'è il pulsante «＋ Aggiungi a una classe».
   Il pulsante apre la pagina docente del sito delle classi (indirizzo in CLASSI qui sotto).
   ============================================================= */
(function () {
  "use strict";
  if (window.self !== window.top) return;
  var me = document.currentScript || (function () { var s = document.getElementsByTagName("script"); return s[s.length - 1]; })();
  var ROOT = String(me.src).replace(/assets\/barra\.js(\?.*)?$/, "");
  /* Indirizzo del sito delle classi. Sul computer: la cartella «classi» accanto a «didattica». */
  var CLASSI = location.protocol === "file:" ? ROOT + "../classi/" : "https://classi.amnesiacreativa.it/";
  var CHIAVE = "scuolafacile-docente";

  var q = new URLSearchParams(location.search);
  var acceso = q.get("docente") === "1";
  try {
    if (q.get("docente") === "1") localStorage.setItem(CHIAVE, "1");
    if (q.get("docente") === "0") localStorage.removeItem(CHIAVE);
    if (localStorage.getItem(CHIAVE) === "1") acceso = true;
  } catch (e) {}
  if (q.get("docente") === "0" || !acceso) return;

  var qui = String(location.href).split("#")[0].split("?")[0];
  var rel = qui.indexOf(ROOT) === 0 ? decodeURI(qui.slice(ROOT.length)) : "";
  var pezzi = rel.split("/").filter(Boolean);
  if (pezzi.length && /^index\.html?$/.test(pezzi[pezzi.length - 1])) pezzi.pop();
  var MATERIE = ["geografia", "storia", "italiano", "educazione-civica"];
  var paginaMateria = pezzi.length === 1 && MATERIE.indexOf(pezzi[0]) > -1;
  var home = pezzi.length === 0 || rel === "cerca.html";

  function apri(param) {
    var p = [];
    for (var k in param) if (param[k]) p.push(k + "=" + encodeURIComponent(param[k]));
    window.open(CLASSI + "docente.html?" + p.join("&"), "docente-classi");
  }
  function relDi(href) {
    var h = String(href).split("#")[0].split("?")[0];
    return h.indexOf(ROOT) === 0 ? decodeURI(h.slice(ROOT.length)) : "";
  }
  function bottone(testo, titolo, param) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "piu-classe"; b.textContent = testo; b.title = titolo;
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); apri(param); });
    return b;
  }

  var st = document.createElement("style");
  st.textContent =
    ".piu-classe{font:600 12px/1.3 system-ui,sans-serif;color:#1d5fa8;background:#e4eefa;border:1px solid #b9d0ee;border-radius:999px;" +
    "padding:2px 9px;margin:0 0 0 8px;cursor:pointer;vertical-align:middle;white-space:nowrap}" +
    ".piu-classe:hover{background:#1d5fa8;color:#fff}.piu-classe:focus-visible{outline:3px solid #f0a500;outline-offset:2px}" +
    ".piu-classe.grande{position:fixed;right:16px;bottom:16px;z-index:9999;font-size:15px;padding:9px 16px;box-shadow:0 3px 12px rgba(0,0,0,.25);background:#1d5fa8;color:#fff}" +
    ".modo-docente{position:fixed;left:12px;bottom:12px;z-index:9999;font:12px/1.3 system-ui,sans-serif;background:#fff3c4;border:1px solid #e0c060;" +
    "border-radius:999px;padding:4px 10px;color:#5a4500}.modo-docente a{color:inherit;margin-left:6px}" +
    "@media print{.piu-classe,.modo-docente{display:none!important}}";
  document.head.appendChild(st);

  function segnale() {
    var d = document.createElement("div");
    d.className = "modo-docente";
    d.innerHTML = "Modalità docente<a class=\"md-classi\" href=\"" + CLASSI + "docente.html\" target=\"docente-classi\">Classi</a><a href=\"?docente=0\">esci</a>";
    document.body.appendChild(d);
  }

  /* ---- pagina di una materia: pulsanti accanto a moduli, lezioni e attività ---- */
  function materia() {
    var materiaPag = pezzi[0], classePag = q.get("classe") || "";
    var moduli = (typeof MODULI !== "undefined" ? MODULI : []).filter(function (m) { return m.materia === materiaPag; });
    var perLink = {};
    moduli.forEach(function (m) {
      (m.lezioni || []).forEach(function (l) { if (l.link) perLink[l.link] = 1; (l.attivita || []).forEach(function (a) { if (a.link) perLink[a.link] = 1; }); });
      (m.attivita || []).forEach(function (a) { if (a.link) perLink[a.link] = 1; });
    });
    function moduloDi(det) {
      var t = det.querySelector("summary .titolo-modulo"); if (!t) return null;
      var tit = t.textContent.trim();
      var c = moduli.filter(function (m) { return m.titolo === tit; });
      if (c.length > 1 && classePag) c = c.filter(function (m) { return m.classe === classePag; }).concat(c).slice(0, 1);
      if (c.length > 1) { /* stesso titolo in più classi: si riconosce dai link delle lezioni */
        var link = Array.prototype.map.call(det.querySelectorAll("a[href]"), function (a) { return relDi(a.href); });
        c = c.filter(function (m) { return (m.lezioni || []).some(function (l) { return link.indexOf(l.link) > -1; }); }).concat(c).slice(0, 1);
      }
      return c[0] || null;
    }
    function metti() {
      Array.prototype.forEach.call(document.querySelectorAll("details.modulo"), function (det) {
        var s = det.querySelector("summary"); if (!s || s.querySelector(".piu-classe")) return;
        var m = moduloDi(det); if (!m) return;
        s.appendChild(bottone("＋ classe", "Metti tutto il modulo nella programmazione di una classe",
          { materia: m.materia, anno: m.classe, modulo: m.titolo }));
        /* lezioni senza pagina: si riconoscono dal titolo */
        Array.prototype.forEach.call(det.querySelectorAll("li.lezione"), function (li) {
          if (li.querySelector(":scope > h4 > .piu-classe")) return;
          var a = li.querySelector(":scope > h4 a");
          var lezione = null;
          (m.lezioni || []).forEach(function (l) {
            if (a ? relDi(a.href) === l.link : (!l.link && (li.querySelector(":scope > h4") || li).textContent.trim() === l.titolo && (!lezione || l.titolo.length > lezione.titolo.length))) lezione = l;
          });
          if (!lezione) {
            var tutti = Array.prototype.map.call(li.querySelectorAll("a[href]"), function (x) { return relDi(x.href); });
            (m.lezioni || []).forEach(function (l) { if (l.link && tutti.indexOf(l.link) > -1 && !lezione) lezione = l; });
          }
          if (!lezione) return;
          var dove = li.querySelector(":scope > h4") || li;
          dove.appendChild(bottone("＋ classe", "Metti questa lezione nella programmazione di una classe",
            { materia: m.materia, anno: m.classe, modulo: m.titolo, lezione: lezione.titolo, link: lezione.link || "" }));
        });
      });
      /* attività (dentro le lezioni, per tutto il modulo, o nella pagina senza moduli) */
      Array.prototype.forEach.call(document.querySelectorAll("li.attivita > a[href], li.voce > a[href]"), function (a) {
        var li = a.parentNode; if (li.querySelector(":scope > .piu-classe")) return;
        var r = relDi(a.href); if (!perLink[r]) return;
        li.appendChild(bottone("＋ classe", "Metti questa attività nella programmazione di una classe", { link: r }));
      });
    }
    var attesa = null;
    function presto() { clearTimeout(attesa); attesa = setTimeout(metti, 80); }
    metti();
    new MutationObserver(presto).observe(document.body, { childList: true, subtree: true });
  }

  /* ---- ogni altra pagina: un pulsante fisso ---- */
  function pagina() {
    var h1 = document.querySelector("h1");
    var titolo = (h1 ? h1.textContent : document.title).replace(/\s+/g, " ").trim();
    var b = bottone("＋ Aggiungi a una classe", "Metti questa pagina nella programmazione di una classe", { link: rel, titolo: titolo });
    b.classList.add("grande");
    document.body.appendChild(b);
  }

  /* ---- pagina principale: pulsante «Classi» che apre la pagina docente del sito delle classi ---- */
  function principale() {
    var a = document.createElement("a");
    a.className = "piu-classe grande"; a.textContent = "Classi"; a.href = CLASSI + "docente.html"; a.target = "docente-classi";
    a.title = "Apri la pagina docente del sito delle classi (programmazioni)";
    a.style.textDecoration = "none";
    document.body.appendChild(a);
  }

  function avvia() {
    try { segnale(); } catch (e) {}
    try { if (paginaMateria) materia(); else if (home) principale(); else if (rel) pagina(); } catch (e) {}
    /* titolo nella linguetta del browser: si riconoscono le pagine aperte in modalità docente */
    try { document.title = home ? "Docente - SF" : "Docente - SF · " + document.title; } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", avvia); else avvia();
})();

/* =============================================================
   5. SITO SENZA INTERNET: se su questo dispositivo il sito è salvato
   (pulsante «Salva il sito sul dispositivo» nella pagina principale),
   carica assets/offline.js, che lo tiene aggiornato quando c'è internet.
   ============================================================= */
(function () {
  "use strict";
  if (window.self !== window.top || window.__sitoOffline || !/^https?:$/.test(location.protocol)) return;
  try { if (localStorage.getItem("scuolafacile-offline") !== "1") return; } catch (e) { return; }
  var me = document.currentScript || (function () { var s = document.getElementsByTagName("script"); return s[s.length - 1]; })();
  var s = document.createElement("script");
  s.src = String(me.src).replace(/barra\.js(\?.*)?$/, "offline.js");
  s.async = true;
  document.head.appendChild(s);
})();
