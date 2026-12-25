/* =============================================================
   QUESTO FILE È GENERATO: non modificarlo a mano.
   Il codice originale è in assets/sito-sorgente.js; questo è lo
   stesso codice riscritto in una forma che funziona anche nei
   browser vecchi (Internet Explorer 11, vecchio Edge, vecchio Chrome).
   ============================================================= */

/* Funzioni mancanti nei browser vecchi */
(function () {
  var AP = Array.prototype, EP = window.Element && Element.prototype;
  if (!Object.entries) Object.entries = function (o) { var r = []; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r.push([k, o[k]]); return r; };
  if (!Object.assign) Object.assign = function (t) { for (var i = 1; i < arguments.length; i++) { var s = arguments[i]; if (s) for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) t[k] = s[k]; } return t; };
  if (!AP.includes) AP.includes = function (x) { return this.indexOf(x) !== -1; };
  if (!AP.find) AP.find = function (f) { for (var i = 0; i < this.length; i++) if (f(this[i], i, this)) return this[i]; };
  if (!AP.flatMap) AP.flatMap = function (f) { var r = []; for (var i = 0; i < this.length; i++) r = r.concat(f(this[i], i, this)); return r; };
  if (!String.prototype.includes) String.prototype.includes = function (s, p) { return this.indexOf(s, p || 0) !== -1; };
  if (!String.prototype.startsWith) String.prototype.startsWith = function (s, p) { return this.substr(p || 0, s.length) === s; };
  if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = AP.forEach;
  function nodo(x) { return (x && x.nodeType) ? x : document.createTextNode(String(x)); }
  if (EP && !EP.append) EP.append = function () { for (var i = 0; i < arguments.length; i++) this.appendChild(nodo(arguments[i])); };
  if (EP && !EP.before) EP.before = function () { for (var i = 0; i < arguments.length; i++) if (this.parentNode) this.parentNode.insertBefore(nodo(arguments[i]), this); };
  if (EP && !EP.after) EP.after = function () { for (var i = arguments.length - 1; i >= 0; i--) if (this.parentNode) this.parentNode.insertBefore(nodo(arguments[i]), this.nextSibling); };
  if (EP && !EP.prepend) EP.prepend = function () { for (var i = arguments.length - 1; i >= 0; i--) this.insertBefore(nodo(arguments[i]), this.firstChild); };
  if (EP && !EP.remove) EP.remove = function () { if (this.parentNode) this.parentNode.removeChild(this); };
  if (EP && !EP.replaceWith) EP.replaceWith = function (n) { if (this.parentNode) this.parentNode.replaceChild(nodo(n), this); };
  if (EP && !EP.matches) EP.matches = EP.msMatchesSelector || EP.webkitMatchesSelector;
  if (EP && !EP.closest) EP.closest = function (s) { var e = this; while (e && e.nodeType === 1) { if (e.matches(s)) return e; e = e.parentNode; } return null; };
  if (typeof window.Set !== "function" || !new window.Set([1]).has(1)) {
    window.Set = function (a) { this._v = []; if (a) for (var i = 0; i < a.length; i++) this.add(a[i]); };
    window.Set.prototype.add = function (x) { if (this._v.indexOf(x) === -1) this._v.push(x); return this; };
    window.Set.prototype.has = function (x) { return this._v.indexOf(x) !== -1; };
    window.Set.prototype["delete"] = function (x) { var i = this._v.indexOf(x); if (i !== -1) this._v.splice(i, 1); return i !== -1; };
  }
  if (typeof window.URLSearchParams !== "function") {
    window.URLSearchParams = function (q) { this._q = String(q || "").replace(/^\?/, ""); };
    window.URLSearchParams.prototype.get = function (k) {
      var p = this._q.split("&");
      for (var i = 0; i < p.length; i++) { var c = p[i].split("="); if (decodeURIComponent(c[0]) === k) return decodeURIComponent((c[1] || "").replace(/\+/g, " ")); }
      return null;
    };
  }
})();

"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
/* Costruisce le pagine a partire dal catalogo in materiali.js.
   Di solito non c'è bisogno di modificare questo file. */
var MATERIE = {
    "geografia": { nome: "Geografia", descr: "Come sono fatti i luoghi in cui viviamo? Come li trasformiamo e come ci influenzano?" },
    "storia": { nome: "Storia", descr: "Come vivevano le persone nel passato? Come è cambiato il mondo e perché?" },
    "italiano": { nome: "Italiano", descr: "Come possiamo capire e raccontare storie, idee ed emozioni? Come scegliamo le parole per farci capire?" },
    "educazione-civica": { nome: "Educazione civica", descr: "Come possiamo vivere bene insieme? Quali diritti e responsabilità abbiamo?" }
};
var CLASSI = ["prima", "seconda", "terza"];
var corpo = document.body;
var BASE = corpo.dataset.base || "";
function el(tag, attrs) {
    var e_1, _a;
    var figli = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        figli[_i - 2] = arguments[_i];
    }
    var n = document.createElement(tag);
    for (var k in attrs || {}) {
        if (k === "class")
            n.className = attrs[k];
        else if (k === "style")
            n.setAttribute("style", attrs[k]);
        else
            n.setAttribute(k, attrs[k]);
    }
    try {
        for (var figli_1 = __values(figli), figli_1_1 = figli_1.next(); !figli_1_1.done; figli_1_1 = figli_1.next()) {
            var f = figli_1_1.value;
            if (f != null)
                n.append(f);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (figli_1_1 && !figli_1_1.done && (_a = figli_1.return)) _a.call(figli_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
    return n;
}
var maiuscola = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
var ELENCO_MODULI = typeof MODULI !== "undefined" ? MODULI.filter(function (m) { return m.attivo !== false; }) : [];
var nomeModulo = function (mod) { return (mod.etichetta ? mod.etichetta + " – " : mod.numero ? "Modulo " + mod.numero + " – " : "") + mod.titolo; };
/* ---------- segno delle lezioni nella programmazione di dipartimento ---------- */
function segnoDipartimento(lez) {
    if (!lez.dipartimento)
        return null;
    var altra = typeof lez.dipartimento === "string";
    return el("span", {
        class: "dip",
        title: altra ? "Argomento della programmazione di dipartimento di " + lez.dipartimento
            : "Argomento della programmazione di dipartimento"
    }, "◆ Programma di dipartimento" + (altra ? " (" + lez.dipartimento + ")" : ""));
}
/* ---------- etichette dei libri (definite in materiali.js, in LIBRI) ---------- */
var ELENCO_LIBRI = typeof LIBRI !== "undefined" ? LIBRI : {};
var libriDi = function (x) { return ((x && x.libri) || []).filter(function (id) { return ELENCO_LIBRI[id]; }); };
function etichetteLibri(ids) {
    if (!ids.length)
        return null;
    var p = el("p", { class: "libri" });
    ids.forEach(function (id) { return p.append(el("span", {
        class: "libro",
        style: "--lc: ".concat(ELENCO_LIBRI[id].colore || "#555"),
        title: "Lezione che parte dal libro " + ELENCO_LIBRI[id].nome
    }, ELENCO_LIBRI[id].nome)); });
    return p;
}
/* tutte le attività, con l'indicazione di dove si trovano */
function tutteLeAttivita(moduli) {
    var e_2, _a;
    var elenco = [];
    var _loop_1 = function (mod) {
        (mod.lezioni || []).forEach(function (lez) {
            return (lez.attivita || []).forEach(function (a) { return elenco.push(__assign(__assign({}, a), { mod: mod, lez: lez })); });
        });
        (mod.attivita || []).forEach(function (a) { return elenco.push(__assign(__assign({}, a), { mod: mod, lez: null })); });
    };
    try {
        for (var moduli_1 = __values(moduli), moduli_1_1 = moduli_1.next(); !moduli_1_1.done; moduli_1_1 = moduli_1.next()) {
            var mod = moduli_1_1.value;
            _loop_1(mod);
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (moduli_1_1 && !moduli_1_1.done && (_a = moduli_1.return)) _a.call(moduli_1);
        }
        finally { if (e_2) throw e_2.error; }
    }
    return elenco;
}
/* ---------- come si usa un'attività in classe (campo «uso» in materiali.js) ---------- */
var USI = {
    "lim": { nome: "Alla LIM", icona: "📽", spiega: "Da proiettare alla LIM, con tutta la classe" },
    "gruppo": { nome: "In gruppo", icona: "👥", spiega: "Per lavorare in gruppo o a coppie, senza l'insegnante" },
    "da-soli": { nome: "Da soli", icona: "👤", spiega: "Per il lavoro individuale, sul dispositivo o sulla scheda" }
};
var usiDi = function (x) { return [].concat((x && x.uso) || []).filter(function (u) { return USI[u]; }); };
function etichetteUso(x) {
    var usi = usiDi(x);
    if (!usi.length)
        return null;
    var s = el("span", { class: "usi" });
    usi.forEach(function (u) { s.append(el("span", { class: "uso uso-" + u, title: USI[u].spiega }, el("span", { "aria-hidden": "true" }, USI[u].icona + " "), USI[u].nome)); });
    return s;
}
/* scheda di un'attività per "Aggiunti di recente" */
function voceRecente(a) {
    var _a;
    var dove = [(_a = MATERIE[a.mod.materia]) === null || _a === void 0 ? void 0 : _a.nome, maiuscola(a.mod.classe || ""), nomeModulo(a.mod)];
    if (a.lez)
        dove.push(a.lez.titolo);
    return el("li", { class: "voce", style: "--c: var(--".concat(a.mod.materia, ")") }, el("a", { href: BASE + a.link }, el("h3", null, a.titolo), a.descrizione ? el("p", null, a.descrizione) : null, el("p", { class: "dettagli" }, el("span", { class: "tipo" }, a.tipo || "Attività"), dove.filter(Boolean).join(", "), etichetteUso(a)), etichetteLibri(libriDi(a.lez || a))));
}
/* riga di un'attività dentro una lezione */
function rigaAttivita(a) {
    return el("li", { class: "attivita" }, el("a", { href: BASE + a.link }, el("span", { class: "tipo" }, a.tipo || "Attività"), el("span", { class: "titolo-attivita" }, a.titolo), etichetteUso(a)), a.descrizione ? el("p", null, a.descrizione) : null);
}
/* ---------- UDA interdisciplinari ---------- */
var ELENCO_UDA = typeof UDA !== "undefined" ? UDA : [];
function schedaUda(u) {
    var materie = (u.materie || []).filter(function (id) { return MATERIE[id]; });
    var n = materie.length || 1;
    var striscia = materie.length
        ? materie.map(function (id, i) { return "var(--".concat(id, ") ").concat(i * 100 / n, "% ").concat((i + 1) * 100 / n, "%"); }).join(", ")
        : "var(--inchiostro) 0 100%";
    var etichette = el("p", { class: "dettagli" });
    materie.forEach(function (id) { return etichette.append(el("span", { class: "tipo", style: "--c: var(--".concat(id, ")") }, MATERIE[id].nome)); });
    var extra = [u.classe ? "Classe " + u.classe : null, u.periodo].filter(Boolean).join(", ");
    if (extra)
        etichette.append(extra);
    if (u.standby)
        etichette.append(el("span", { class: "segno-standby" }, "In revisione"));
    return el("li", u.standby
        ? { class: "voce uda in-standby", title: "UDA in revisione: per ora non è disponibile" }
        : { class: "voce uda" }, el("span", { class: "striscia", style: "background: linear-gradient(to bottom, ".concat(striscia, ")"), "aria-hidden": "true" }), el("a", { href: BASE + u.link }, el("h3", null, u.titolo), u.descrizione ? el("p", null, u.descrizione) : null, etichette));
}
function elencoUda(contenitore, filtro, vuoto) {
    if (!contenitore)
        return;
    var scelte = ELENCO_UDA.filter(filtro);
    if (!scelte.length) {
        contenitore.replaceWith(el("p", { class: "vuoto" }, vuoto));
        return;
    }
    scelte.forEach(function (u) { return contenitore.append(schedaUda(u)); });
}
/* ---------- home ---------- */
function home() {
    var e_3, _a;
    var griglia = document.getElementById("materie");
    griglia.innerHTML = "";
    Object.entries(MATERIE).forEach(function (entry) {
        var id = entry[0], info = entry[1];
        var anni = el("nav", { class: "materia-classi", "aria-label": "Anni di " + info.nome });
        CLASSI.forEach(function (classe) {
            anni.append(el("a", {
                href: id + "/index.html?classe=" + classe,
                "aria-label": info.nome + ": classe " + classe
            }, maiuscola(classe)));
        });
        griglia.append(el("article", { class: "materia", style: "--c: var(--" + id + ")" },
            el("h3", null, info.nome), el("p", null, info.descr), anni));
    });
    elencoUda(document.getElementById("uda"), function () { return true; }, "Le UDA interdisciplinari arriveranno presto.");
    var recenti = document.getElementById("recenti");
    var lezioniConPagina = ELENCO_MODULI.filter(function (m) { return !m.standby; }).flatMap(function (mod) {
        return (mod.lezioni || []).filter(function (l) { return l.link; }).map(function (l) { return (__assign(__assign({}, l), { tipo: "Lezione", mod: mod, lez: null })); });
    });
    var ordinati = __spreadArray(__spreadArray([], __read(lezioniConPagina), false), __read(tutteLeAttivita(ELENCO_MODULI.filter(function (m) { return !m.standby; }))), false).filter(function (a) { return a.data; })
        .sort(function (a, b) { return b.data.localeCompare(a.data); })
        .slice(0, 6);
    if (!ordinati.length)
        recenti.replaceWith(el("p", { class: "vuoto" }, "Non ci sono ancora materiali."));
    else
        ordinati.forEach(function (a) { return recenti.append(voceRecente(a)); });
}
/* ---------- pagina di una materia ---------- */
function paginaMateria(id) {
    var tutti = ELENCO_MODULI.filter(function (m) { return m.materia === id; });
    var area = document.getElementById("materiali");
    var campo = document.getElementById("cerca");
    var pulsanti = document.querySelectorAll(".classi button");
    /* il filtro di classe si ricorda durante la visita: tornando da una lezione all'indice resta quello scelto */
    var leggiClasse = function () { try { return sessionStorage.getItem("filtro-classe"); } catch (e) { return null; } };
    var salvaClasse = function (c) { try { sessionStorage.setItem("filtro-classe", c); } catch (e) { } };
    var classe = new URLSearchParams(location.search).get("classe") || leggiClasse() || "tutte";
    if (classe !== "tutte" && !new URLSearchParams(location.search).get("classe")) {
        try { var u0 = new URL(location); u0.searchParams.set("classe", classe); history.replaceState(null, "", u0); } catch (e) { }
    }
    var libro = new URLSearchParams(location.search).get("libro") || "tutti";
    var uso = new URLSearchParams(location.search).get("uso") || "tutti";
    if (!USI[uso])
        uso = "tutti";
    /* numero originale di ogni lezione, che resta uguale anche quando si filtra */
    tutti.forEach(function (m) { return (m.lezioni || []).forEach(function (l, i) { l._posizione = i + 1; }); });
    /* pulsanti dei libri: solo quelli usati in questa materia */
    var libriUsati = Object.keys(ELENCO_LIBRI).filter(function (idL) {
        return tutti.some(function (m) { return (m.lezioni || []).some(function (l) { return libriDi(l).includes(idL); }); });
    });
    if (!libriUsati.includes(libro))
        libro = "tutti";
    var pulsantiLibro = [];
    if (libriUsati.length) {
        var gruppoLibri_1 = el("div", { class: "classi libri-filtro", role: "group", "aria-label": "Filtra per libro" }, el("span", { class: "etichetta-filtro" }, "Libro:"), el("button", { type: "button", "data-libro": "tutti" }, "Tutti"));
        libriUsati.forEach(function (idL) { return gruppoLibri_1.append(el("button", { type: "button", "data-libro": idL, style: "--lc: ".concat(ELENCO_LIBRI[idL].colore || "#555") }, ELENCO_LIBRI[idL].nome)); });
        campo.before(gruppoLibri_1);
        pulsantiLibro = gruppoLibri_1.querySelectorAll("button");
        pulsantiLibro.forEach(function (b) { return b.addEventListener("click", function () {
            libro = b.dataset.libro;
            var url = new URL(location);
            libro === "tutti" ? url.searchParams.delete("libro") : url.searchParams.set("libro", libro);
            history.replaceState(null, "", url);
            disegna();
        }); });
    }
    /* pulsanti «Si usa»: alla LIM, in gruppo, da soli */
    var gruppoUso = el("div", { class: "classi usi-filtro", role: "group", "aria-label": "Filtra per modo d'uso in classe" }, el("span", { class: "etichetta-filtro" }, "Si usa:"), el("button", { type: "button", "data-uso": "tutti" }, "Tutto"));
    Object.keys(USI).forEach(function (u) { gruppoUso.append(el("button", { type: "button", "data-uso": u, title: USI[u].spiega }, USI[u].icona + " " + USI[u].nome)); });
    campo.before(gruppoUso);
    var pulsantiUso = gruppoUso.querySelectorAll("button");
    pulsantiUso.forEach(function (b) { b.addEventListener("click", function () {
        uso = b.dataset.uso;
        var url = new URL(location);
        uso === "tutti" ? url.searchParams.delete("uso") : url.searchParams.set("uso", uso);
        history.replaceState(null, "", url);
        disegna();
    }); });
    /* Tiene solo le lezioni e le attività che si usano nel modo scelto. */
    function perUso(mod) {
        if (uso === "tutti")
            return mod;
        var va = function (x) { return usiDi(x).includes(uso); };
        var lezioni = (mod.lezioni || []).map(function (l) { return __assign(__assign({}, l), { attivita: (l.attivita || []).filter(va) }); })
            .filter(function (l) { return va(l) || l.attivita.length; });
        var attivita = (mod.attivita || []).filter(va);
        return lezioni.length || attivita.length ? __assign(__assign({}, mod), { lezioni: lezioni, attivita: attivita }) : null;
    }
    /* Il programma di dipartimento resta un'indicazione delle singole lezioni. */
  function aggiornaFiltri() {
    var libroUnico = id === "geografia" && (classe === "prima" || classe === "seconda");
    var gruppoLibri = document.querySelector(".libri-filtro");
    if (gruppoLibri) gruppoLibri.style.display = libroUnico ? "none" : "";
    var url = new URL(location);
    var daAggiornare = url.searchParams.has("dipartimento");
    url.searchParams.delete("dipartimento");
    if (libroUnico) {
      libro = "tutti";
      daAggiornare = daAggiornare || url.searchParams.has("libro");
      url.searchParams.delete("libro");
    }
    if (daAggiornare) history.replaceState(null, "", url);
  }
  /* Tiene solo le lezioni del libro scelto. */
    function perLibro(mod) {
        if (libro === "tutti")
            return mod;
        var lezioni = (mod.lezioni || []).filter(function (l) {
            return (libro === "tutti" || libriDi(l).includes(libro));
        });
        /* un modulo senza lezioni (solo attività, come l'introduzione) resta se il libro è del modulo */
        if (!(mod.lezioni || []).length)
            return libriDi(mod).includes(libro) ? mod : null;
        return lezioni.length ? __assign(__assign({}, mod), { lezioni: lezioni }) : null;
    }
    var aperti = new Set(); // moduli aperti dall'utente
    var idModulo = function (m) { return ["modulo", m.classe, m.numero || m.titolo].join("-").toLowerCase().replace(/[^a-z0-9-]+/g, "-"); };
    if (location.hash)
        aperti.add(location.hash.slice(1));
    var contiene = function (q) {
        var testi = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            testi[_i - 1] = arguments[_i];
        }
        return testi.join(" ").toLowerCase().includes(q);
    };
    /* restituisce il modulo ridotto alle sole parti che corrispondono alla ricerca */
    function filtra(mod, q) {
        if (!q || contiene(q, mod.titolo, mod.descrizione || "", mod.numero || ""))
            return mod;
        var att = function (a) { return contiene(q, a.titolo, a.descrizione || "", a.tipo || ""); };
        var lezioni = (mod.lezioni || []).map(function (l) {
            return contiene(q, l.titolo, l.descrizione || "") ? l : __assign(__assign({}, l), { attivita: (l.attivita || []).filter(att) });
        }).filter(function (l) { return contiene(q, l.titolo, l.descrizione || "") || l.attivita.length; });
        var attivita = (mod.attivita || []).filter(att);
        return lezioni.length || attivita.length ? __assign(__assign({}, mod), { lezioni: lezioni, attivita: attivita }) : null;
    }
    function disegnaModulo(mod, cercando) {
    if (mod.standby) {
      return el("div", { class: "modulo modulo-in-standby", "aria-disabled": "true" },
        el("div", { class: "modulo-sospeso" },
          el("span", { class: "numero-modulo" }, mod.etichetta || (mod.numero ? "Modulo " + mod.numero : "Modulo")),
          el("span", { class: "titolo-modulo" }, mod.titolo),
          el("span", { class: "segno-standby" }, "In revisione")));
    }

        var lezioni = mod.lezioni || [];

        var chiave = idModulo(mod);

        var box = el("details", { class: "modulo", id: chiave });
        if (cercando || aperti.has(chiave))
            box.open = true;
        box.addEventListener("toggle", function () {
            if (cercando)
                return;
            box.open ? aperti.add(chiave) : aperti.delete(chiave);
        });
        box.append(el("summary", null, el("span", { class: "numero-modulo" }, mod.etichetta || (mod.numero ? "Modulo " + mod.numero : "Modulo")), mod.link && !mod.revisione
            ? el("a", { class: "titolo-modulo", href: BASE + mod.link, title: "Apri la pagina del modulo" }, mod.titolo)
            : el("span", { class: "titolo-modulo" }, mod.titolo), mod.revisione ? el("span", { class: "segno-standby" }, "In revisione") : null));
        var dentro = el("div", { class: "contenuto-modulo" });
        if (mod.descrizione)
            dentro.append(el("p", { class: "descr-modulo" }, mod.descrizione));
        if (lezioni.length) {
            var ol_1 = el("ol", { class: "lezioni" });
            lezioni.forEach(function (lez, i) {
                if (lez.titoletto)
                    ol_1.append(el("li", { class: "titoletto-lezioni" }, lez.titoletto));
                var titolo = lez.link
                    ? el("a", { href: BASE + lez.link }, lez.titolo)
                    : lez.titolo;
                var li = el("li", lez.standby
                    ? { class: "lezione in-standby", title: "Lezione in revisione: per ora non è disponibile" }
                    : { class: "lezione" }, el("p", { class: "numero-lezione" }, "Lezione " + (lez._posizione || i + 1) + (lez.pagine ? ", " + (/[–-]/.test(lez.pagine) ? "pp. " : "p. ") + lez.pagine : ""), segnoDipartimento(lez), lez.standby ? el("span", { class: "segno-standby" }, "In revisione") : null), el("h4", null, titolo), etichetteLibri(libriDi(lez)), usiDi(lez).length ? el("p", { class: "usi-lezione" }, etichetteUso(lez)) : null, lez.descrizione ? el("p", { class: "descr-lezione" }, lez.descrizione) : null);
                var att = lez.attivita || [];
                if (att.length) {
                    var ul_1 = el("ul", { class: "attivita-elenco" });
                    att.forEach(function (a) { return ul_1.append(rigaAttivita(a)); });
                    li.append(ul_1);
                }
                else if (!lez.link) {
                    li.append(el("p", { class: "attesa" }, "Attività in preparazione"));
                }
                ol_1.append(li);
            });
            if (mod.titolettoFinale)
                ol_1.append(el("li", { class: "titoletto-lezioni" }, mod.titolettoFinale), el("li", { class: "lezione" }, el("p", { class: "attesa" }, "In preparazione")));
            dentro.append(ol_1);
        }
        else if (!(mod.attivita || []).length) {
            dentro.append(el("p", { class: "attesa" }, "Le lezioni di questo modulo sono in preparazione."));
        }
        if ((mod.attivita || []).length) {
            var ul_2 = el("ul", { class: "attivita-elenco" });
            mod.attivita.forEach(function (a) { return ul_2.append(rigaAttivita(a)); });
            var conTitoletti = mod.titolettoFinale || (mod.lezioni || []).some(function (l) { return l.titoletto; });
            if (conTitoletti)
                dentro.append(el("p", { class: "titoletto-lezioni" }, "Per tutto il modulo"));
            dentro.append(el("div", { class: "fine-modulo" + (mod.revisione ? " in-standby" : "") }, conTitoletti ? null : el("h4", null, (mod.lezioni || []).length ? "Per tutto il modulo" : "Attività"), ul_2));
        }
        box.append(dentro);
        return box;
    }
  function aggiungiPercorsi(gruppo, moduli, cercando) {
    if (id !== "geografia") {
      moduli.forEach(function (m) { gruppo.append(disegnaModulo(m, cercando)); });
      return;
    }
    var anno = moduli[0].classe;
    /* se nella classe qualche modulo sta dentro una sezione (livello: 1 in materiali.js), i moduli si vedono
       nell'ordine del catalogo, quelli interni rientrati, senza i titoli Come / Cosa */
    if (tutti.some(function (m) { return m.classe === anno && m.livello; })) {
      moduli.forEach(function (m) {
        var box = disegnaModulo(m, cercando);
        if (m.livello) box.className += " modulo-dentro";
        gruppo.append(box);
      });
      return;
    }
    var territori = {
      prima: "L’Italia e le sue regioni",
      seconda: "L’Europa e i suoi Stati",
      terza: "I continenti e gli Stati del mondo"
    };
    var percorsi = [
      { id: "come", titolo: "Come", sottotitolo: "Gli strumenti per capire", descrizione: "Strumenti e concetti per leggere paesaggi e territori." },
      { id: "cosa", titolo: "Cosa", sottotitolo: territori[anno], descrizione: "Mettiamo in pratica quello che abbiamo imparato per conoscere i territori." },
      { id: "roma", titolo: "Esploriamo il mondo che ci circonda", sottotitolo: "La geografia sul campo" }
    ];
    /* i moduli di introduzione (percorso: "intro") stanno in cima, da soli, senza titolo di sezione */
    moduli.filter(function (m) { return m.percorso === "intro"; }).forEach(function (m) { gruppo.append(disegnaModulo(m, cercando)); });
    percorsi.forEach(function (percorso) {
      var scelti = moduli.filter(function (m) { return (m.percorso || "come") === percorso.id; });
      if (!scelti.length) return;
      var titoloId = "percorso-" + anno + "-" + percorso.id;
      var sezione = el("section", { class: "percorso-geografia" + (scelti.every(function (m) { return m.standby; }) ? " percorso-in-standby" : ""), "aria-labelledby": titoloId },
        el("h3", { id: titoloId }, percorso.titolo),
        el("p", { class: "percorso-sottotitolo" }, percorso.sottotitolo),
        percorso.descrizione ? el("p", { class: "percorso-descrizione" }, percorso.descrizione) : null);
      scelti.forEach(function (m) { sezione.append(disegnaModulo(m, cercando)); });
      gruppo.append(sezione);
    });
  }

    function disegna() {
    aggiornaFiltri();
        var e_4, _a;
        pulsanti.forEach(function (b) { return b.setAttribute("aria-pressed", b.dataset.classe === classe); });
        pulsantiLibro.forEach(function (b) { return b.setAttribute("aria-pressed", b.dataset.libro === libro); });
        pulsantiUso.forEach(function (b) { return b.setAttribute("aria-pressed", b.dataset.uso === uso); });
        var q = campo.value.trim().toLowerCase();
        var scelti = tutti
            .filter(function (m) { return classe === "tutte" || m.classe === classe; })
            .map(perLibro)
            .filter(Boolean)
            .map(perUso)
            .filter(Boolean)
            .map(function (m) { return filtra(m, q); })
            .filter(Boolean);
        area.replaceChildren();
        if (!scelti.length) {
            area.append(el("p", { class: "vuoto" }, tutti.length ? "Nessun materiale corrisponde ai filtri scelti." : "I materiali di questa materia arriveranno presto."));
            return;
        }
        var _loop_3 = function (c) {
            var diClasse = scelti.filter(function (m) { return m.classe === c; });
            if (!diClasse.length)
                return "continue";
            var gruppo = el("section", { class: "gruppo" }, el("h2", null, "Classe " + c));
            aggiungiPercorsi(gruppo, diClasse, !!q || libro !== "tutti" || uso !== "tutti");
            area.append(gruppo);
        };
        try {
            for (var CLASSI_1 = __values(CLASSI), CLASSI_1_1 = CLASSI_1.next(); !CLASSI_1_1.done; CLASSI_1_1 = CLASSI_1.next()) {
                var c = CLASSI_1_1.value;
                _loop_3(c);
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (CLASSI_1_1 && !CLASSI_1_1.done && (_a = CLASSI_1.return)) _a.call(CLASSI_1);
            }
            finally { if (e_4) throw e_4.error; }
        }
    }
    pulsanti.forEach(function (b) { return b.addEventListener("click", function () {
        classe = b.dataset.classe;
        salvaClasse(classe);
        var url = new URL(location);
        classe === "tutte" ? url.searchParams.delete("classe") : url.searchParams.set("classe", classe);
        history.replaceState(null, "", url);
        disegna();
    }); });
    campo.addEventListener("input", disegna);
    disegna();
    /* il #modulo-... serve solo ad aprire il modulo all'arrivo: si scorre fin lì e poi si toglie dall'indirizzo */
    if (location.hash) {
        var arrivo = document.getElementById(location.hash.slice(1));
        if (arrivo)
            arrivo.scrollIntoView();
        try { var u = new URL(location); u.hash = ""; history.replaceState(null, "", u.href.replace(/#$/, "")); } catch (e) { }
    }
    var conUda = ELENCO_UDA.filter(function (u) { return (u.materie || []).includes(id); });
    if (conUda.length && id !== "educazione-civica") {
        var lista_1 = el("ul", { class: "elenco" });
        area.after(el("section", { class: "gruppo sezione-uda" }, el("h2", null, "UDA interdisciplinari"), lista_1));
        conUda.forEach(function (u) { return lista_1.append(schedaUda(u)); });
    }
}
if (corpo.dataset.materia)
    paginaMateria(corpo.dataset.materia);
else
    home();
