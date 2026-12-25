/* =============================================================
   TIMER PER I GIOCHI · assets/timer.js
   Si collega alle pagine dei giochi con una riga prima di </body>,
   subito dopo quella di barra.js:
       <script src="../../assets/timer.js"></script>
   Aggiunge in basso a destra il pulsante «⏱ Timer». Il pulsante apre la
   scelta del tempo; poi il timer copre tutto il gioco e comincia con PARTI
   (lo stesso tasto, dopo la partenza, diventa RICOMINCIA).
   Finché è aperto non si può toccare il gioco, e i conti alla rovescia
   del gioco (setInterval) restano fermi.
   I tempi già pronti sono nella riga TEMPI, in secondi.
   ============================================================= */
(function () {
  "use strict";
  if (window.self !== window.top || window.__timerSito) return; window.__timerSito = true;

  var TEMPI = [5, 10, 30, 50, 60, 120, 180, 300, 600, 900, 1200, 1800];
  var ULTIMI = 10;                                    /* negli ultimi secondi i numeri cambiano colore */

  var aperto = false, totale = 0, resta = 0, fine = 0, corre = false, finito = false, pronto = false;
  var battito = null, conferma = null, audio = null, sveglia = null;

  /* mentre il timer copre la pagina, i setInterval del gioco saltano il turno */
  var intervallo = window.setInterval;
  window.setInterval = function (f, ms) {
    if (typeof f !== "function") return intervallo.apply(window, arguments);
    var altri = Array.prototype.slice.call(arguments, 2);
    return intervallo.call(window, function () { if (!aperto) f.apply(window, altri); }, ms);
  };

  var CSS =
    ".tmr-apri,.tmr,.tmr *{box-sizing:border-box;margin:0;letter-spacing:0;text-transform:none;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    ".tmr [hidden]{display:none!important}" +
    ".tmr-apri{position:fixed;right:16px;bottom:16px;z-index:9998;min-height:46px;padding:0 20px;border:2px solid #fff;border-radius:999px;background:#1f3f46;color:#fff;font-size:17px;font-weight:700;line-height:1.2;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.35);width:auto}" +
    ".tmr-apri.su{bottom:72px}" +
    ".tmr{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:safe center;overflow:auto;padding:64px 20px 24px;background:#12292e;color:#fff;text-align:center;line-height:1.3;font-size:18px}" +
    ".tmr button{min-height:56px;padding:0 24px;border:2px solid #6f9299;border-radius:14px;background:#1f3f46;color:#fff;font-size:20px;font-weight:700;line-height:1.2;cursor:pointer;width:auto;box-shadow:none}" +
    ".tmr button:hover{background:#2f5a63;border-color:#fff;filter:none}" +
    ".tmr button:focus-visible,.tmr input:focus-visible,.tmr-apri:focus-visible{outline:4px solid #ffd47d;outline-offset:3px}" +
    ".tmr button.forte{background:#ffd47d;border-color:#ffd47d;color:#12292e}.tmr button.forte:hover{background:#ffe3a8}" +
    ".tmr button.tmr-chiudi{position:absolute;top:14px;right:14px;min-height:44px;padding:0 16px;font-size:16px;background:none}" +
    ".tmr h2{font-size:clamp(26px,4vw,42px);font-weight:800;color:#fff;margin:0 0 24px}" +
    ".tmr-tempi{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:100%;max-width:760px}" +
    ".tmr .tmr-tempi button{min-height:76px;padding:0 6px;font-size:clamp(20px,3vw,28px)}" +
    ".tmr-altro{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:flex-end;justify-content:center;margin-top:28px;padding-top:24px;border-top:1px solid #45666d;width:100%;max-width:640px}" +
    ".tmr-altro label{display:block;margin:0 0 6px;font-size:17px;font-weight:600;color:#fff}" +
    ".tmr-num{display:flex;gap:6px}.tmr .tmr-num button{width:52px;padding:0;font-size:26px}" +
    ".tmr input{width:76px;height:56px;padding:0;border:2px solid #6f9299;border-radius:14px;background:#fff;color:#12292e;font-size:26px;font-weight:700;text-align:center;-moz-appearance:textfield;appearance:textfield}" +
    ".tmr input::-webkit-inner-spin-button,.tmr input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}" +
    ".tmr-cifre{font-size:30vw;font-size:min(30vw,58vh);font-weight:800;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}" +
    ".tmr-barra{width:min(84vw,1100px);height:16px;margin:2vh 0 4vh;border-radius:99px;background:#2b4a51;overflow:hidden}" +
    ".tmr-barra i{display:block;height:100%;background:#76e0cc}" +
    ".tmr-stato{min-height:1.4em;font-size:clamp(20px,3vw,34px);font-weight:700}" +
    ".tmr-comandi{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}" +
    ".tmr .tmr-comandi button{min-height:64px;min-width:180px;font-size:22px}" +
    ".tmr.ultimi .tmr-cifre{color:#ffd47d}.tmr.ultimi .tmr-barra i{background:#ffd47d}" +
    ".tmr.fermo .tmr-cifre{opacity:.55}" +
    ".tmr.finito{background:#7d2020}.tmr.finito .tmr-barra{visibility:hidden}.tmr.finito button{background:#5c1515;border-color:#d99}.tmr.finito button.forte{background:#ffd47d;border-color:#ffd47d}" +
    "@media(max-width:560px){.tmr-tempi{gap:8px}.tmr .tmr-tempi button{min-height:64px;padding:0 2px;font-size:18px}.tmr .tmr-comandi button{min-width:0;width:100%;min-height:56px}.tmr-comandi{width:100%;gap:10px}}" +
    "@media(max-height:560px){.tmr{padding-top:20px}.tmr h2{margin-bottom:12px}.tmr .tmr-tempi button{min-height:52px}.tmr-altro{margin-top:14px;padding-top:12px}}" +
    /* spazio in fondo alla pagina, così il pulsante non resta sopra il gioco */
    "@media screen{body{padding-bottom:76px!important}}" +
    "@media print{.tmr-apri,.tmr{display:none!important}}";

  function nomeTempo(s) { return s < 60 ? s + " s" : s / 60 + " min"; }
  function nomeLungo(s) { return s < 60 ? s + " secondi" : s === 60 ? "1 minuto" : s / 60 + " minuti"; }
  function due(n) { return (n < 10 ? "0" : "") + n; }

  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var apri = document.createElement("button");
  apri.type = "button"; apri.className = "tmr-apri"; apri.textContent = "⏱ Timer";
  apri.setAttribute("data-non-invertire", ""); apri.setAttribute("aria-haspopup", "dialog");

  var box = document.createElement("div");
  box.className = "tmr"; box.hidden = true; box.style.display = "none";
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Timer");
  box.setAttribute("data-non-invertire", "");
  function num(id, nome, max, passo, val) {
    return '<div><label for="' + id + '">' + nome + '</label><div class="tmr-num"><button type="button" data-n="' + id + '" data-p="-' + passo + '" aria-label="' + nome + ': meno">−</button>' +
      '<input id="' + id + '" type="number" inputmode="numeric" min="0" max="' + max + '" value="' + val + '"><button type="button" data-n="' + id + '" data-p="' + passo + '" aria-label="' + nome + ': più">+</button></div></div>';
  }
  box.innerHTML =
    '<button type="button" class="tmr-chiudi">✕ Chiudi</button>' +
    '<div class="tmr-scelta" style="width:100%;display:flex;flex-direction:column;align-items:center"><h2>Quanto tempo?</h2><div class="tmr-tempi">' +
    TEMPI.map(function (s) { return '<button type="button" data-s="' + s + '" aria-label="' + nomeLungo(s) + '">' + nomeTempo(s) + "</button>"; }).join("") +
    '</div><div class="tmr-altro">' + num("tmr-min", "Minuti", 99, 1, 7) + num("tmr-sec", "Secondi", 59, 5, 0) +
    '<button type="button" class="forte tmr-via">SCEGLI</button></div></div>' +
    '<div class="tmr-conto" hidden style="width:100%"><div class="tmr-cifre" role="timer"></div>' +
    '<div class="tmr-barra" style="margin-left:auto;margin-right:auto"><i></i></div><p class="tmr-stato" role="status" style="margin-bottom:2vh"></p>' +
    '<div class="tmr-comandi"><button type="button" class="forte tmr-gioco" hidden>VAI AL GIOCO</button><button type="button" class="tmr-rico">PARTI</button>' +
    '<button type="button" class="tmr-ferma">FERMA</button><button type="button" class="tmr-nuovo">NUOVO</button></div></div>';
  function q(s) { return box.querySelector(s); }
  var scelta = q(".tmr-scelta"), conto = q(".tmr-conto"), cifre = q(".tmr-cifre"), linea = q(".tmr-barra i"),
      stato = q(".tmr-stato"), ferma = q(".tmr-ferma"), gioco = q(".tmr-gioco"), chiudi = q(".tmr-chiudi"), rico = q(".tmr-rico"),
      min = q("#tmr-min"), sec = q("#tmr-sec");

  /* ---------- aspetto ---------- */
  function classe(n, si) { box.classList[si ? "add" : "remove"](n); }
  function scrivi() {
    var s = Math.ceil(resta / 1000);
    cifre.textContent = due(Math.floor(s / 60)) + ":" + due(s % 60);
    linea.style.width = (totale ? resta / totale * 100 : 0) + "%";
    classe("ultimi", !finito && resta <= ULTIMI * 1000 && resta < totale);
    classe("fermo", !corre && !finito && !pronto); classe("finito", finito);
    rico.textContent = pronto ? "PARTI" : "RICOMINCIA"; rico.className = pronto ? "tmr-rico forte" : "tmr-rico";
    ferma.textContent = corre || pronto ? "FERMA" : "RIPRENDI";
    ferma.hidden = finito || pronto; gioco.hidden = !finito;
    var t = finito ? "Tempo scaduto!" : corre ? "" : pronto ? "Pronti?" : "In pausa";
    if (stato.textContent !== t) stato.textContent = t;
  }
  function mostra(quale) {
    scelta.hidden = quale !== "scelta"; scelta.style.display = quale === "scelta" ? "flex" : "none";
    conto.hidden = quale !== "conto";
    annulla();
  }

  /* ---------- suono e schermo acceso ---------- */
  function preparaSuono() {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === "suspended") audio.resume(); } catch (e) {}
  }
  function suona() {
    if (!audio) return;
    try {
      [0, .35, .7].forEach(function (d, i) {
        var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + d;
        o.frequency.value = i === 2 ? 1046 : 784; o.connect(g); g.connect(audio.destination);
        g.gain.setValueAtTime(.35, t); g.gain.exponentialRampToValueAtTime(.001, t + (i === 2 ? .9 : .28));
        o.start(t); o.stop(t + 1);
      });
    } catch (e) {}
  }
  function acceso(si) {
    try {
      if (si && !sveglia && navigator.wakeLock) { sveglia = navigator.wakeLock.request("screen"); sveglia.catch(function () { sveglia = null; }); }
      else if (!si && sveglia) { sveglia.then(function (w) { w.release(); }).catch(function () {}); sveglia = null; }
    } catch (e) {}
  }

  /* ---------- conto alla rovescia (sull'orologio: non perde secondi) ---------- */
  function batti() {
    if (!corre) return;
    resta = Math.max(0, fine - Date.now());
    if (!resta) { spegni(); finito = true; suona(); scrivi(); gioco.focus(); return; }
    scrivi();
  }
  function spegni() { corre = false; clearInterval(battito); battito = null; acceso(false); }
  function parti() {
    spegni(); finito = pronto = false; corre = true; fine = Date.now() + resta;
    battito = intervallo.call(window, batti, 100); acceso(true); scrivi();
  }
  /* scelto il tempo, il timer aspetta che si prema PARTI */
  function prepara(s) {
    spegni(); totale = resta = s * 1000; finito = false; pronto = true; mostra("conto"); scrivi(); rico.focus();
  }
  function pausa() { resta = Math.max(0, fine - Date.now()); spegni(); scrivi(); }

  /* ---------- apertura e chiusura ---------- */
  function apriBox() {
    aperto = true; spegni(); finito = false; classe("finito", false); classe("ultimi", false); classe("fermo", false);
    var z = parseFloat(document.documentElement.style.zoom) || 1; box.style.zoom = z === 1 ? "" : String(1 / z);
    box.hidden = false; box.style.display = ""; mostra("scelta"); q(".tmr-tempi button").focus();
  }
  function chiudiBox() { spegni(); aperto = false; annulla(); box.hidden = true; box.style.display = "none"; apri.focus(); }
  function annulla() { clearTimeout(conferma); conferma = null; chiudi.textContent = "✕ Chiudi"; }

  apri.addEventListener("click", apriBox);
  gioco.addEventListener("click", chiudiBox);
  chiudi.addEventListener("click", function () {
    /* a conto aperto serve un secondo tocco: così non si scopre il gioco per sbaglio */
    if (conto.hidden || finito || pronto || conferma) return chiudiBox();
    chiudi.textContent = "Sicuro? Tocca di nuovo"; conferma = setTimeout(annulla, 4000);
  });
  ferma.addEventListener("click", function () { if (corre) pausa(); else { preparaSuono(); parti(); } });
  rico.addEventListener("click", function () { resta = totale; preparaSuono(); annulla(); parti(); });
  q(".tmr-nuovo").addEventListener("click", apriBox);
  function valore(i) { return Math.min(+i.max, Math.max(0, Math.floor(+i.value || 0))); }
  function libero() {
    var s = valore(min) * 60 + valore(sec);
    min.value = valore(min); sec.value = valore(sec);
    if (s) prepara(s); else min.focus();
  }
  q(".tmr-via").addEventListener("click", libero);
  box.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button") : null; if (!b) return;
    if (b.getAttribute("data-s")) prepara(+b.getAttribute("data-s"));
    else if (b.getAttribute("data-n")) { var i = b.getAttribute("data-n") === "tmr-min" ? min : sec; i.value = valore(i) + Number(b.getAttribute("data-p")); i.value = valore(i); }
  });

  /* la tastiera non deve arrivare al gioco sotto (1-4, Invio…) e Tab resta nel timer */
  ["keydown", "keyup", "keypress"].forEach(function (tipo) {
    window.addEventListener(tipo, function (e) {
      if (!aperto) return;
      e.stopImmediatePropagation();
      if (!box.contains(document.activeElement)) { e.preventDefault(); box.querySelector("button").focus(); return; }
      if (tipo !== "keydown") return;
      if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); libero(); }
      if (e.key === "Escape" && conto.hidden) { e.preventDefault(); chiudiBox(); }
      if (e.key === "Tab") {
        var f = Array.prototype.filter.call(box.querySelectorAll("button,input"), function (x) { return x.offsetParent !== null; });
        var a = document.activeElement, u = f[f.length - 1];
        if (e.shiftKey && a === f[0]) { e.preventDefault(); u.focus(); } else if (!e.shiftKey && a === u) { e.preventDefault(); f[0].focus(); }
      }
    }, true);
  });

  /* a schermo intero si vede solo l'elemento ingrandito: il timer ci va dentro */
  function colloca() {
    var fs = document.fullscreenElement || document.webkitFullscreenElement, dove = fs && fs !== document.documentElement ? fs : document.body;
    if (apri.parentNode !== dove) { dove.appendChild(apri); dove.appendChild(box); }
  }
  document.addEventListener("fullscreenchange", colloca); document.addEventListener("webkitfullscreenchange", colloca);
  function inizia() {
    colloca();
    /* in modalità docente in basso a destra c'è già «＋ Aggiungi a una classe» */
    setTimeout(function () { if (document.querySelector(".piu-classe.grande")) apri.classList.add("su"); }, 0);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inizia); else inizia();
})();
