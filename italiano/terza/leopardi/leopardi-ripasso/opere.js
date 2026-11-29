/* Leopardi · ripasso — componimenti letti dalla classe (singole poesie, non raccolte o prose).
   La scelta si fa nella pagina iniziale (index.html) e vale per tutte le attività.
   Si salva nel browser e si può passare agli studenti con il link ?opere=infinito,silvia,…
   Nei dati delle attività, un contenuto con "opere": [...] compare solo se tutte quelle opere sono selezionate;
   i contenuti senza "opere" (vita, pensiero, Canti) compaiono sempre. */
(function(){
  var KEY = 'leopardi-ripasso-opere';
  var OPERE = [
    {id:'infinito', t:'L\'infinito'},
    {id:'silvia', t:'A Silvia'},
    {id:'passero', t:'Il passero solitario'},
    {id:'sabato', t:'Il sabato del villaggio'},
    {id:'ginestra', t:'La ginestra'}
  ];
  /* Ordine delle fasi; "opere" = opere su cui si basa tutta la pagina (le pagine miste non ne hanno). */
  var FASI = [
    {n:1, f:'fase-1-leopardi-in-dodici-parole.html', t:'Leopardi in dodici parole'},
    {n:2, f:'fase-2-la-vita-di-leopardi-in-ordine.html', t:'La vita in ordine'},
    {n:3, f:'fase-3-opere-persone-e-luoghi.html', t:'Opere, persone e luoghi'},
    {n:4, f:'fase-4-dentro-a-silvia.html', t:'Dentro «A Silvia»', opere:['silvia']},
    {n:5, f:'fase-5-l-infinito.html', t:'«L\'infinito» da completare', opere:['infinito']},
    {n:6, f:'fase-6-cruciverba.html', t:'Il cruciverba di Leopardi'},
    {n:7, f:'fase-7-vero-o-falso.html', t:'Vero o falso?'},
    {n:8, f:'fase-8-rischiatutto-leopardiano.html', t:'Rischiatutto leopardiano'},
    {n:9, f:'fase-9-dentro-il-passero-solitario.html', t:'Dentro «Il passero solitario»', opere:['passero']},
    {n:10, f:'fase-10-il-passero-e-il-poeta.html', t:'Il passero e il poeta', opere:['passero']},
    {n:11, f:'fase-11-dentro-il-sabato-del-villaggio.html', t:'Dentro «Il sabato del villaggio»', opere:['sabato']},
    {n:12, f:'fase-12-il-sabato-e-la-domenica.html', t:'Il sabato e la domenica', opere:['sabato']}
  ];
  var ALL = OPERE.map(function(o){ return o.id; });

  function fromParam(){
    try {
      var p = new URLSearchParams(location.search);
      if (!p.has('opere')) return null;
      return p.get('opere').split(',').map(function(s){ return s.trim(); }).filter(function(s){ return ALL.indexOf(s) >= 0; });
    } catch (e) { return null; }
  }
  function sel(){
    var u = fromParam();
    if (u) { save(u); return u; }
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(s)) return s.filter(function(x){ return ALL.indexOf(x) >= 0; }); } catch (e) {}
    return ALL.slice();
  }
  function save(list){ try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function tutte(){ var s = sel(); return ALL.every(function(id){ return s.indexOf(id) >= 0; }); }
  function query(){ return '?opere=' + sel().join(','); }
  function ok(x, s){ s = s || sel(); return !x || !x.opere || !x.opere.length || x.opere.every(function(o){ return s.indexOf(o) >= 0; }); }
  function titolo(id){ var o = OPERE.filter(function(x){ return x.id === id; })[0]; return o ? o.t : id; }
  function pagina(f){ return FASI.filter(function(x){ return x.f === f; })[0]; }
  function inclusa(f){ var p = pagina(f); return !p || !p.opere || ok(p); }

  /* Filtra i dati di un'attività prima di passarli al motore. */
  var tolti = 0;
  function filtra(D){
    var s = sel(), out = JSON.parse(JSON.stringify(D));
    function keep(list){ var r = (list || []).filter(function(x){ return ok(x, s); }); tolti += (list || []).length - r.length; return r; }
    if (out.items) out.items = keep(out.items);
    if (out.carte) out.carte = keep(out.carte);
    if (out.categorie) {
      out.categorie = out.categorie.map(function(c){ c.domande = keep(c.domande); return c; })
        .filter(function(c){ return c.domande.length; });
    }
    if (out.finale && !ok(out.finale, s)) { out.conFinale = false; tolti++; }
    return out;
  }

  function avviso(html){
    var d = document.createElement('div');
    d.setAttribute('role', 'note');
    d.style.cssText = 'max-width:1100px;margin:16px auto 0;padding:10px 16px;box-sizing:border-box;font-family:"Atkinson Hyperlegible",system-ui,sans-serif;font-size:.92rem;color:var(--muted,#5a6680)';
    d.innerHTML = '<span style="display:block;background:var(--soft,#e5eaf5);border-radius:10px;padding:8px 14px">' + html + '</span>';
    document.body.insertBefore(d, document.body.firstChild);
  }

  function pagineAttivita(){
    var f = location.pathname.split('/').pop(), p = pagina(f);
    if (!p) return;
    var q = new URLSearchParams(location.search).has('opere') ? query() : '';
    if (p.opere && !ok(p)) {
      avviso('Questa attività riguarda ' + p.opere.map(function(o){ return '«' + titolo(o) + '»'; }).join(', ') + ', che non è tra le poesie lette dalla classe. <a href="../index.html' + q + '">Cambia la scelta</a>');
    } else if (tolti) {
      avviso('Ci sono solo i contenuti sulle poesie lette dalla classe (' + (tolti === 1 ? '1 escluso' : tolti + ' esclusi') + '). <a href="../index.html' + q + '">Cambia la scelta</a>');
    }
    /* Navigazione: salta le fasi su opere non lette. */
    var i = FASI.indexOf(p);
    function vicina(dir){ for (var j = i + dir; j >= 0 && j < FASI.length; j += dir) if (inclusa(FASI[j].f)) return FASI[j]; return null; }
    [['prec', -1, '← Fase '], ['succ', 1, 'Fase ']].forEach(function(k){
      var a = document.querySelector('.nav-fasi .' + k[0]), v = vicina(k[1]);
      if (!v) { if (a) a.remove(); return; }
      if (!a) {
        a = document.createElement('a'); a.className = k[0];
        var nav = document.querySelector('.nav-fasi'); if (!nav) return;
        if (k[1] < 0) nav.insertBefore(a, nav.firstChild); else nav.appendChild(a);
      }
      a.href = v.f + q;
      a.innerHTML = '<small>' + (k[1] < 0 ? k[2] + v.n : k[2] + v.n + ' →') + '</small>' + v.t.replace(/[&<>]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]; });
    });
    var t = document.querySelector('.nav-fasi .tutte'); if (t && q) t.href = '../index.html' + q;
  }

  window.LEO = { OPERE:OPERE, FASI:FASI, sel:sel, save:save, tutte:tutte, query:query, ok:ok, filtra:filtra, inclusa:inclusa, titolo:titolo };
  if (!/index\.html$|\/$/.test(location.pathname)) document.addEventListener('DOMContentLoaded', pagineAttivita);
})();
