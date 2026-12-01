/* «Le bambole» – attività di riscrittura: script comune */
(function () {
  "use strict";

  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* memoria non disponibile */ } }

  /* ---------- Dimensione del testo (A− / A+), condivisa con le pagine dei verbi ---------- */
  var CHIAVE_ZOOM = "bambole-verbi-zoom";
  var z = parseInt(leggi(CHIAVE_ZOOM), 10) || 100;
  var zv = document.getElementById("zv");
  function setZ(v) {
    z = Math.max(70, Math.min(200, v));
    document.documentElement.style.fontSize = z + "%";
    if (zv) zv.textContent = z + "%";
    scrivi(CHIAVE_ZOOM, String(z));
  }
  var zp = document.getElementById("zp"), zm = document.getElementById("zm");
  if (zp) zp.onclick = function () { setZ(z + 10); };
  if (zm) zm.onclick = function () { setZ(z - 10); };
  setZ(z);

  /* ---------- Testi liberi: salvataggio automatico e conta parole ---------- */
  var pagina = location.pathname.split("/").pop() || "index";
  function contaParole(t) { var m = t.trim().match(/\S+/g); return m ? m.length : 0; }

  document.querySelectorAll("textarea.scrittura").forEach(function (ta, i) {
    var chiave = "bambole-riscrittura:" + pagina + ":" + (ta.dataset.chiave || i);
    var salvato = leggi(chiave);
    if (salvato) ta.value = salvato;

    if (ta.hasAttribute("data-semplice")) {
      ta.addEventListener("input", function () { scrivi(chiave, ta.value); });
      return;
    }

    var barra = document.createElement("div");
    barra.className = "sotto-testo";
    var info = document.createElement("span");
    var bottoni = document.createElement("span");
    bottoni.style.display = "flex";
    bottoni.style.gap = ".4rem";

    var copia = document.createElement("button");
    copia.type = "button"; copia.className = "btn secondario"; copia.textContent = "Copia";
    copia.addEventListener("click", function () {
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      if (navigator.clipboard) { navigator.clipboard.writeText(ta.value).then(function () {}, function () {}); ok = true; }
      copia.textContent = ok ? "Copiato!" : "Seleziona e copia";
      setTimeout(function () { copia.textContent = "Copia"; }, 1500);
    });

    var scarica = document.createElement("button");
    scarica.type = "button"; scarica.className = "btn secondario"; scarica.textContent = "Scarica .txt";
    scarica.addEventListener("click", function () {
      var titolo = (document.querySelector("h1") || {}).textContent || "riscrittura";
      var blob = new Blob([titolo + "\n\n" + ta.value], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = (ta.dataset.file || pagina.replace(".html", "")) + ".txt";
      document.body.appendChild(a); a.click(); a.remove();
    });

    bottoni.appendChild(copia); bottoni.appendChild(scarica);
    barra.appendChild(info); barra.appendChild(bottoni);
    ta.insertAdjacentElement("afterend", barra);

    var min = parseInt(ta.dataset.min || "0", 10);
    function aggiorna() {
      var n = contaParole(ta.value);
      info.textContent = n + (n === 1 ? " parola" : " parole") + (min ? " (almeno " + min + ")" : "") + " · salvato su questo dispositivo";
      info.style.color = min && n < min ? "" : (min ? "var(--verde)" : "");
    }
    ta.addEventListener("input", function () { scrivi(chiave, ta.value); aggiorna(); });
    aggiorna();
  });

  /* ---------- Liste di controllo: ricordano le spunte ---------- */
  document.querySelectorAll(".lista-controllo input[type=checkbox]").forEach(function (cb, i) {
    var chiave = "bambole-riscrittura:" + pagina + ":cb" + i;
    cb.checked = leggi(chiave) === "1";
    cb.addEventListener("change", function () { scrivi(chiave, cb.checked ? "1" : "0"); });
  });

  /* ---------- Esercizi a risposta chiusa ---------- */
  function normalizza(s) {
    return (s || "").toLowerCase()
      .replace(/[’`´]/g, "'")
      .replace(/[.,;:!?«»"]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  document.querySelectorAll(".esercizio[data-controllo]").forEach(function (es) {
    var input = es.querySelectorAll("input[data-risposta]");
    var esito = es.querySelector(".esito");
    var bCont = es.querySelector("[data-azione=controlla]");
    var bSol = es.querySelector("[data-azione=soluzione]");
    var bRip = es.querySelector("[data-azione=ripulisci]");

    input.forEach(function (inp) {
      inp.setAttribute("autocomplete", "off");
      inp.setAttribute("spellcheck", "false");
      inp.addEventListener("input", function () { inp.classList.remove("giusto", "sbagliato"); });
    });

    if (bCont) bCont.addEventListener("click", function () {
      var giusti = 0, vuoti = 0;
      input.forEach(function (inp) {
        var ammesse = inp.dataset.risposta.split("|").map(normalizza);
        var v = normalizza(inp.value);
        inp.classList.remove("giusto", "sbagliato");
        if (!v) { vuoti++; return; }
        if (ammesse.indexOf(v) !== -1) { inp.classList.add("giusto"); giusti++; }
        else inp.classList.add("sbagliato");
      });
      var tot = input.length;
      var msg = giusti + " su " + tot + " corrette.";
      if (vuoti) msg += " Ne mancano " + vuoti + ".";
      if (giusti === tot) msg = "Tutte corrette! Ottimo lavoro.";
      if (esito) { esito.textContent = msg; esito.style.color = giusti === tot ? "var(--verde)" : "var(--tenue)"; }
    });

    if (bSol) bSol.addEventListener("click", function () {
      input.forEach(function (inp) {
        inp.value = inp.dataset.risposta.split("|")[0];
        inp.classList.remove("sbagliato"); inp.classList.add("giusto");
      });
      if (esito) { esito.textContent = "Ecco la soluzione: confrontala con le tue risposte."; esito.style.color = "var(--tenue)"; }
    });

    if (bRip) bRip.addEventListener("click", function () {
      input.forEach(function (inp) { inp.value = ""; inp.classList.remove("giusto", "sbagliato"); });
      if (esito) esito.textContent = "";
    });
  });
})();
