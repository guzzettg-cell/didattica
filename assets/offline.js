/* =============================================================
   SITO SENZA INTERNET · assets/offline.js
   Nella pagina principale c'è il riquadro «Usare il sito senza internet»
   con il pulsante «Salva il sito sul dispositivo»: scarica sul tablet
   (o computer) tutte le pagine, i programmi, gli stili e le immagini
   elencati in elenco-offline.json, più i caratteri e le immagini di altri
   siti usati dalle pagine. Poi il sito si apre anche senza internet
   (lo serve sw.js) e si può installare come app.
   Sui dispositivi dove il sito è salvato, assets/barra.js carica questo
   file in ogni pagina: quando c'è internet, al massimo una volta ogni
   mezz'ora, controlla l'elenco e scarica solo i file cambiati.
   Non serve nella copia sul computer o sulla chiavetta (file://).
   ============================================================= */
(function () {
  "use strict";
  if (window.__sitoOffline) return; window.__sitoOffline = true;

  var me = document.currentScript || (function () { var s = document.getElementsByTagName("script"); return s[s.length - 1]; })();
  var BASE = String(me.src).replace(/assets\/offline\.js(\?.*)?$/, "");
  var CACHE = "scuolafacile-offline";
  var K_SALVATO = "scuolafacile-offline";            /* "1" se il sito è salvato su questo dispositivo */
  var K_STATO = "scuolafacile-offline-stato";        /* impronte dei file salvati, data dell'ultimo aggiornamento */
  var K_CONTROLLO = "scuolafacile-offline-controllo";
  var OGNI = 30 * 60 * 1000;                         /* controllo automatico: al massimo ogni mezz'ora */
  var INSIEME = 6;                                   /* download contemporanei */

  var possibile = /^https?:$/.test(location.protocol) && "serviceWorker" in navigator && "caches" in window && window.Promise && window.fetch;

  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function scrivi(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function stato() { try { return JSON.parse(leggi(K_STATO)) || null; } catch (e) { return null; } }
  function salvato() { return leggi(K_SALVATO) === "1"; }

  /* stessa regola di sw.js: le pagine del sito senza ?… e #…, le cartelle → index.html */
  function chiave(url) {
    var u = new URL(url, BASE);
    u.hash = "";
    if (u.origin === location.origin) { u.search = ""; if (u.pathname.slice(-1) === "/") u.pathname += "index.html"; }
    return u.href;
  }

  function registra() {
    return navigator.serviceWorker.register(BASE + "sw.js", { scope: BASE });
  }

  function leggiElenco() {
    return fetch(BASE + "elenco-offline.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("elenco non trovato");
      return r.json();
    });
  }

  /* scarica una risorsa: le pagine del sito direttamente dal server (non dalla copia salvata) */
  function scaricaDelSito(cache, percorso) {
    var url = new URL(percorso, BASE).href;
    return fetch(url + "?scuolafacile-scarica=" + Date.now(), { cache: "no-store", credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return cache.put(chiave(url), r);
    });
  }
  function scaricaEsterno(cache, url) {
    return fetch(url, { mode: "cors", credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r;
    }).catch(function () {
      return fetch(url, { mode: "no-cors", credentials: "omit" });   /* immagini di siti che non lo permettono */
    }).then(function (r) {
      var copia = r.clone();
      return cache.put(url, r).then(function () { return copia; });
    }).then(function (r) {
      /* fogli di Google Fonts: si salvano anche i file dei caratteri (alfabeto latino) */
      if (url.indexOf("fonts.googleapis.com") < 0 || r.type === "opaque") return;
      return r.text().then(function (css) {
        var caratteri = [], re = /\/\*\s*(latin|latin-ext)\s*\*\/[^}]*?url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g, m;
        while ((m = re.exec(css))) if (caratteri.indexOf(m[2]) < 0) caratteri.push(m[2]);
        return Promise.all(caratteri.map(function (f) {
          return cache.match(f).then(function (c) {
            if (c) return;
            return fetch(f, { mode: "cors", credentials: "omit" }).then(function (fr) { if (fr.ok) return cache.put(f, fr); }).catch(function () {});
          });
        }));
      });
    });
  }

  /* esegue i lavori al massimo INSIEME alla volta */
  function inFila(lavori, avanza) {
    var i = 0, fatti = 0, errori = 0;
    return new Promise(function (fine) {
      if (!lavori.length) return fine(0);
      function prossimo() {
        if (i >= lavori.length) return;
        var lavoro = lavori[i++];
        lavoro().catch(function () { errori++; }).then(function () {
          fatti++; if (avanza) avanza(fatti, lavori.length);
          if (fatti === lavori.length) fine(errori); else prossimo();
        });
      }
      for (var k = 0; k < INSIEME; k++) prossimo();
    });
  }

  var inCorso = null;
  /* salva o aggiorna: scarica solo i file nuovi o cambiati, toglie quelli che non ci sono più */
  function sincronizza(avanza) {
    if (inCorso) return inCorso;
    inCorso = Promise.all([registra(), leggiElenco(), caches.open(CACHE)]).then(function (x) {
      return x[2].match(chiave(BASE + "index.html")).then(function (c) { x.push(!!c); return x; });
    }).then(function (x) {
      var elenco = x[1], cache = x[2];
      /* se il browser ha cancellato le copie (memoria piena), si ricomincia da capo */
      var vecchio = (x[3] && stato()) || { file: {}, esterni: [] };
      var nuovo = { versione: elenco.versione, file: {}, esterni: [], quando: vecchio.quando || null };
      var lavori = [], via = [];
      Object.keys(elenco.file).forEach(function (p) {
        var h = elenco.file[p][0];
        if (vecchio.file[p] === h) { nuovo.file[p] = h; return; }
        lavori.push(function () { return scaricaDelSito(cache, p).then(function () { nuovo.file[p] = h; }); });
      });
      Object.keys(vecchio.file).forEach(function (p) { if (!elenco.file[p]) via.push(chiave(new URL(p, BASE).href)); });
      (elenco.esterni || []).forEach(function (u) {
        if (vecchio.esterni.indexOf(u) > -1) { nuovo.esterni.push(u); return; }
        lavori.push(function () { return scaricaEsterno(cache, u).then(function () { nuovo.esterni.push(u); }); });
      });
      (vecchio.esterni || []).forEach(function (u) { if ((elenco.esterni || []).indexOf(u) < 0) via.push(u); });
      /* ogni tanto si annota il lavoro fatto: se si interrompe, si riprende da lì */
      var conta = 0;
      function annota(fatti, tot) {
        if (++conta % 25 === 0) scrivi(K_STATO, JSON.stringify(nuovo));
        if (avanza) avanza(fatti, tot);
      }
      return Promise.all(via.map(function (k) { return cache.delete(k); }))
        .then(function () { return inFila(lavori, annota); })
        .then(function (errori) {
          var completo = Object.keys(nuovo.file).length === Object.keys(elenco.file).length;
          if (completo) nuovo.quando = new Date().toISOString();
          scrivi(K_STATO, JSON.stringify(nuovo));
          scrivi(K_SALVATO, "1");
          scrivi(K_CONTROLLO, String(Date.now()));
          return { completo: completo, mancanti: Object.keys(elenco.file).length - Object.keys(nuovo.file).length, errori: errori, nuovi: lavori.length };
        });
    });
    inCorso.then(fine, fine);
    function fine() { inCorso = null; }
    return inCorso;
  }

  function togli() {
    scrivi(K_SALVATO, null); scrivi(K_STATO, null); scrivi(K_CONTROLLO, null);
    return caches.delete(CACHE).then(function () {
      return navigator.serviceWorker.getRegistrations();
    }).then(function (regs) {
      return Promise.all(regs.map(function (r) { return r.scope === BASE ? r.unregister() : null; }));
    });
  }

  /* aggiornamento automatico, in silenzio */
  function controllaDaSolo() {
    if (!possibile || !salvato() || !navigator.onLine) return;
    var ultimo = +leggi(K_CONTROLLO) || 0;
    if (Date.now() - ultimo < OGNI) return;
    scrivi(K_CONTROLLO, String(Date.now()));
    setTimeout(function () { sincronizza().then(aggiornaRiquadro, function () {}); }, 3000);
  }

  /* ---------- installazione come app (Chrome / Edge su Android, computer) ---------- */
  var richiestaInstalla = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); richiestaInstalla = e; aggiornaRiquadro(); });
  window.addEventListener("appinstalled", function () { richiestaInstalla = null; aggiornaRiquadro(); });
  function comeApp() {
    return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  }

  /* ---------- riquadro nella pagina principale ---------- */
  var box = document.getElementById("offline");
  var el = {};
  function mb(b) { var m = b / 1e6; return (m < 10 ? m.toFixed(1) : Math.round(m)).toString().replace(".", ",") + " MB"; }
  function data(iso) {
    try { return new Date(iso).toLocaleString("it-IT", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }); }
    catch (e) { return iso; }
  }
  function pulsante(testo, classe, fai) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "offline-btn " + (classe || ""); b.textContent = testo;
    b.addEventListener("click", fai);
    return b;
  }
  var dimensione = "";
  var lavorando = false;

  function aggiornaRiquadro(messaggio) {
    if (!box || lavorando) return;
    var s = stato(), ok = salvato() && s;
    el.stato.className = "offline-stato" + (ok ? " salvato" : "");
    if (typeof messaggio === "string") el.stato.textContent = messaggio;
    else if (ok && s.quando) el.stato.textContent = "✓ Il sito è salvato su questo dispositivo. Ultimo aggiornamento: " + data(s.quando) + ".";
    else if (ok) el.stato.textContent = "Il salvataggio non è finito: tocca «Continua il salvataggio» quando c'è internet.";
    else el.stato.textContent = "Il sito non è ancora salvato su questo dispositivo.";
    el.salva.textContent = ok ? (s.quando ? "⟳ Aggiorna ora" : "📥 Continua il salvataggio") : "📥 Salva il sito sul dispositivo" + (dimensione ? " (" + dimensione + ")" : "");
    el.salva.className = "offline-btn" + (ok && s.quando ? "" : " principale");
    el.salva.disabled = !navigator.onLine;
    el.installa.hidden = !(ok && richiestaInstalla && !comeApp());
    el.togli.hidden = !ok;
    el.comeApp.hidden = !(ok && !richiestaInstalla && !comeApp());
    el.barra.hidden = true;
    if (!navigator.onLine && !ok) el.stato.textContent = "Per salvare il sito serve la connessione a internet.";
  }

  function costruisci() {
    if (!box) return;
    if (!possibile) { box.hidden = true; return; }
    box.hidden = false;
    var corpo = box.querySelector(".offline-box") || box;
    el.stato = document.createElement("p"); el.stato.className = "offline-stato"; el.stato.setAttribute("role", "status");
    el.barra = document.createElement("progress"); el.barra.max = 1; el.barra.value = 0; el.barra.hidden = true;
    var fila = document.createElement("div"); fila.className = "offline-pulsanti";
    el.salva = pulsante("", "principale", function () {
      lavorando = true;
      el.salva.disabled = true; el.togli.hidden = true; el.installa.hidden = true;
      el.barra.hidden = false; el.barra.value = 0;
      el.stato.className = "offline-stato";
      el.stato.textContent = "Sto salvando il sito… Lascia aperta questa pagina.";
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
      sincronizza(function (fatti, tot) {
        el.barra.value = fatti / tot;
        el.stato.textContent = "Sto salvando il sito… " + Math.round(100 * fatti / tot) + "% · Lascia aperta questa pagina.";
      }).then(function (r) {
        lavorando = false;
        aggiornaRiquadro();
        if (!r.completo) el.stato.textContent = "Salvati quasi tutti i file: ne mancano " + r.mancanti + ". Riprova più tardi con «Continua il salvataggio».";
        else if (r.nuovi === 0) el.stato.textContent += " Era già tutto aggiornato.";
      }, function () {
        lavorando = false;
        aggiornaRiquadro("Non sono riuscito a salvare il sito: controlla la connessione e riprova.");
      });
    });
    el.installa = pulsante("📲 Installa come app", "principale", function () {
      if (!richiestaInstalla) return;
      richiestaInstalla.prompt();
      richiestaInstalla.userChoice.then(function () { richiestaInstalla = null; aggiornaRiquadro(); }, function () {});
    });
    el.togli = pulsante("Togli dal dispositivo", "leggero", function () {
      if (!window.confirm("Vuoi togliere il sito salvato da questo dispositivo? Senza internet non si aprirà più.")) return;
      togli().then(function () { aggiornaRiquadro("Il sito salvato è stato tolto da questo dispositivo."); }, function () { aggiornaRiquadro(); });
    });
    fila.appendChild(el.salva); fila.appendChild(el.installa); fila.appendChild(el.togli);
    el.comeApp = document.createElement("p"); el.comeApp.className = "offline-nota";
    el.comeApp.textContent = "Per averlo tra le app del tablet: nel menu ⋮ di Chrome scegli «Aggiungi a schermata Home» o «Installa app».";
    corpo.insertBefore(el.comeApp, corpo.firstChild);
    corpo.insertBefore(el.barra, el.comeApp);
    corpo.insertBefore(fila, el.barra);
    corpo.insertBefore(el.stato, fila);
    window.addEventListener("online", function () { aggiornaRiquadro(); });
    window.addEventListener("offline", function () { aggiornaRiquadro(); });
    aggiornaRiquadro();
    if (!salvato() && navigator.onLine) leggiElenco().then(function (e) { dimensione = "circa " + mb(e.byte); aggiornaRiquadro(); }, function () {});
  }

  if (possibile && salvato()) registra().catch(function () {});
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { costruisci(); controllaDaSolo(); });
  else { costruisci(); controllaDaSolo(); }
})();
