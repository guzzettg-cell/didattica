/* =============================================================
   SITO SENZA INTERNET · sw.js (deve stare nella cartella principale)
   Lavora solo sui dispositivi dove si è scelto «Salva il sito sul
   dispositivo» nella pagina principale (vedi assets/offline.js).
   - Pagine, programmi e stili: se c'è internet si prende la versione
     aggiornata (e si rinnova la copia salvata); senza internet, o se la
     rete è troppo lenta, si apre la copia salvata.
   - Immagini e caratteri: si usa subito la copia salvata.
   Il salvataggio e gli aggiornamenti li fa assets/offline.js.
   ============================================================= */
"use strict";
var CACHE = "scuolafacile-offline";
var ATTESA_RETE = 4000;   /* millisecondi: poi si apre la copia salvata */
var BASE = self.registration.scope;

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

/* indirizzo «pulito» con cui le copie sono salvate: senza ?… e #…, cartella → index.html */
function chiave(url) {
  var u = new URL(url);
  u.hash = "";
  if (u.origin === self.location.origin) {           /* le pagine del sito: senza ?classe=… ecc. */
    u.search = "";
    if (u.pathname.slice(-1) === "/") u.pathname += "index.html";
  }
  return u.href;
}

function salvata(req) {
  return caches.open(CACHE).then(function (c) { return c.match(chiave(req.url)); });
}

function paginaNonSalvata() {
  return new Response(
    '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Senza internet</title><body style="font:18px/1.5 system-ui,sans-serif;max-width:34em;margin:12vh auto;padding:0 20px;color:#23262a;background:#f3f3ef">' +
    '<h1 style="font:700 26px/1.25 Georgia,serif">Questa pagina non è disponibile senza internet</h1>' +
    '<p>Non fa parte dei materiali salvati su questo dispositivo. Quando torna la connessione si apre normalmente.</p>' +
    '<p><a href="' + BASE + 'index.html">⌂ Torna alla pagina principale</a> · <a href="javascript:history.back()">← Indietro</a></p></body></html>',
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

/* prima la rete (con un tempo massimo), poi la copia salvata */
function primaLaRete(e, req) {
  return caches.open(CACHE).then(function (c) {
    var k = chiave(req.url);
    return c.match(k).then(function (copia) {
      var rete = fetch(req).then(function (r) {
        /* si rinnova solo una copia già salvata (non si salva tutto quello che si visita) */
        if (copia && r && r.ok && r.type === "basic" && !r.redirected) e.waitUntil(c.put(k, r.clone()));
        return r;
      });
      if (!copia) return rete;
      var tempo = new Promise(function (ok) { setTimeout(function () { ok(null); }, ATTESA_RETE); });
      return Promise.race([rete.catch(function () { return null; }), tempo]).then(function (r) {
        return r || copia;
      });
    });
  }).catch(function () {
    return salvata(req).then(function (copia) {
      if (copia) return copia;
      if (req.mode === "navigate") return paginaNonSalvata();
      return Response.error();
    });
  });
}

/* prima la copia salvata, poi la rete */
function primaLaCopia(req) {
  return salvata(req).then(function (copia) {
    return copia || fetch(req).catch(function () { return Response.error(); });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var u = new URL(req.url);
  if (u.protocol !== "http:" && u.protocol !== "https:") return;
  if (req.headers.get("range")) return;                       /* video e audio: sempre dalla rete */
  if (u.search.indexOf("scuolafacile-scarica") > -1) return;  /* download per il salvataggio: direttamente dalla rete */
  if (u.origin === self.location.origin) {
    if (req.url.indexOf(BASE) !== 0) return;
    if (/\/elenco-offline\.json$/.test(u.pathname)) return;   /* l'elenco si legge sempre dalla rete */
    var pagina = req.mode === "navigate" || /\.(html?|js|css|json|webmanifest)$/i.test(u.pathname) || u.pathname.slice(-1) === "/";
    e.respondWith(pagina ? primaLaRete(e, req) : primaLaCopia(req));
    return;
  }
  /* caratteri, librerie e immagini di altri siti: la copia salvata, se c'è */
  e.respondWith(primaLaCopia(req));
});
