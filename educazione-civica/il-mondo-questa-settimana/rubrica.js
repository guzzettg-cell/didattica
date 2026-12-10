// Il mondo questa settimana: sfogliatore delle prime pagine e apertura dei <details> in stampa.
// Le immagini sono elencate in prime-pagine/elenco.js (generato da prepara-prime-pagine.py).
(function () {
  'use strict';
  var elenco = window.PRIME_PAGINE || {};

  // Finestra a tutto schermo, con frecce per confrontare le testate (utile sulla LIM).
  var finestra = document.createElement('dialog');
  finestra.className = 'pp-finestra';
  finestra.innerHTML =
    '<button type="button" class="pp-chiudi" aria-label="Chiudi">×</button>' +
    '<button type="button" class="pp-freccia pp-prec" aria-label="Giornale precedente">‹</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="pp-freccia pp-succ" aria-label="Giornale successivo">›</button>';
  document.body.appendChild(finestra);
  var grande = finestra.querySelector('img');
  var didascalia = finestra.querySelector('figcaption');
  var corrente = null;

  function mostraGrande() {
    var v = corrente.voci[corrente.i];
    grande.src = v.file;
    grande.alt = 'Prima pagina: ' + v.testata + ', ' + corrente.data;
    didascalia.textContent = v.testata + ' · ' + corrente.data + ' · ' + (corrente.i + 1) + ' di ' + corrente.voci.length;
  }
  function spostaGrande(passo) {
    corrente.i = (corrente.i + passo + corrente.voci.length) % corrente.voci.length;
    corrente.aggiorna(corrente.i);
    mostraGrande();
  }
  finestra.querySelector('.pp-chiudi').addEventListener('click', function () { finestra.close(); });
  finestra.querySelector('.pp-prec').addEventListener('click', function () { spostaGrande(-1); });
  finestra.querySelector('.pp-succ').addEventListener('click', function () { spostaGrande(1); });
  finestra.addEventListener('click', function (e) { if (e.target === finestra) finestra.close(); });
  finestra.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') spostaGrande(-1);
    if (e.key === 'ArrowRight') spostaGrande(1);
  });

  document.querySelectorAll('.pp-sinistra[data-giorno]').forEach(function (colonna) {
    // Immagini scritte nella pagina: <a class="pp-giornale" href="indirizzo">Testata</a>
    var voci = [];
    colonna.querySelectorAll('a.pp-giornale').forEach(function (a) {
      voci.push({ file: a.getAttribute('href'), testata: a.textContent.trim() });
    });
    voci = voci.concat(elenco[colonna.dataset.giorno] || []);
    var miniatura = colonna.querySelector('.pp-miniatura');
    if (!voci.length || !miniatura) return;
    var data = colonna.dataset.etichetta || colonna.dataset.giorno;
    var stato = { voci: voci, i: 0, data: data };

    var sfoglia = document.createElement('div');
    sfoglia.className = 'pp-sfoglia';
    sfoglia.innerHTML =
      '<button type="button" class="pp-ingrandisci"><img alt=""></button>' +
      '<div class="pp-comandi">' +
      '<button type="button" class="pp-freccia-piccola" aria-label="Giornale precedente">‹</button>' +
      '<span class="pp-testata" aria-live="polite"></span>' +
      '<button type="button" class="pp-freccia-piccola" aria-label="Giornale successivo">›</button></div>';
    var img = sfoglia.querySelector('img');
    var etichetta = sfoglia.querySelector('.pp-testata');
    var frecce = sfoglia.querySelectorAll('.pp-freccia-piccola');

    stato.aggiorna = function (i) {
      stato.i = i;
      img.src = voci[i].file;
      img.alt = 'Prima pagina: ' + voci[i].testata + ', ' + data + '. Tocca per ingrandire.';
      etichetta.textContent = voci[i].testata + (voci.length > 1 ? ' · ' + (i + 1) + '/' + voci.length : '');
    };
    frecce[0].addEventListener('click', function () { stato.aggiorna((stato.i - 1 + voci.length) % voci.length); });
    frecce[1].addEventListener('click', function () { stato.aggiorna((stato.i + 1) % voci.length); });
    if (voci.length < 2) { frecce[0].hidden = true; frecce[1].hidden = true; }
    sfoglia.querySelector('.pp-ingrandisci').addEventListener('click', function () {
      corrente = stato;
      mostraGrande();
      finestra.querySelectorAll('.pp-freccia').forEach(function (b) { b.hidden = voci.length < 2; });
      if (finestra.showModal) finestra.showModal(); else window.open(img.src, '_blank');
    });

    stato.aggiorna(0);
    miniatura.replaceWith(sfoglia);
    var lista = colonna.querySelector('.pp-giornali');
    if (lista) lista.hidden = true;
  });

  // In stampa mostra glossario e soluzioni.
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  });
})();
