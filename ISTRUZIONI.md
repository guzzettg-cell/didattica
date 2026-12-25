# Come aggiungere materiali

Ogni materia è organizzata in tre livelli:

- **Modulo**: un argomento generale (es. Modulo I – La Terra)
- **Lezione**: una tappa del modulo (es. Meridiani e paralleli)
- **Attività**: schede, esercizi, presentazioni, video… dentro la lezione

Tutto si gestisce dal file `materiali.js`. Le pagine si aggiornano da sole.

## Aggiungere un'attività a una lezione che esiste già

1. Carica il file nella cartella della materia e della classe, es. `geografia/terza/`
   (Add file → Upload files).
2. Apri `materiali.js` → matita. Trova la lezione e, dentro `attivita: [ ]`, aggiungi:

```js
          {
            tipo: "Esercizi",
            titolo: "Esercizi sulle coordinate",
            link: "geografia/terza/esercizi-coordinate.html",
            data: "2026-10-20"
          }
```

   Se c'è già un'altra attività, metti una **virgola** dopo la sua `}`.
3. Commit changes.

## Aggiungere una lezione a un modulo

Dentro `lezioni: [ ]` del modulo:

```js
      {
        titolo: "I moti della Terra",
        descrizione: "Rotazione, rivoluzione, stagioni.",
        attivita: []
      }
```

La lezione appare subito con la scritta "Attività in preparazione".
Se la lezione ha una sua pagina, aggiungi la riga `link: "geografia/terza/moti.html",`.

## Etichette dei libri

In cima a `materiali.js`, in `LIBRI`, ci sono le etichette dei libri
(Vivi la Geografia, GeoAgenda, Paesaggi vicini e lontani), ognuna con una sigla e un colore.
Per indicare da quale libro parte una lezione, aggiungi nella lezione la riga:

```js
        libri: ["geoagenda", "vivi"],
```

Una lezione può avere una sola etichetta o più di una; se non ha la riga `libri`, non ne ha.
Le etichette compaiono sotto il titolo della lezione e, nella pagina della materia,
ci sono i pulsanti «Libro:» per vedere solo le lezioni di un libro
(si può anche condividere il link: per esempio `geografia/?libro=geoagenda`).
Per un nuovo libro, aggiungi una riga in `LIBRI` con sigla, nome e colore.

## Come si usa in classe: alla LIM, in gruppo, da soli

Ogni attività può dire **come si usa in classe**, con la riga `uso` (subito dopo `link`):

```js
            link: "geografia/terza/esercizi-coordinate.html", uso: ["da-soli"],
```

| valore | etichetta | quando |
|---|---|---|
| `"lim"` | 📽 Alla LIM | si proietta e si fa con tutta la classe, guidati dall'insegnante |
| `"gruppo"` | 👥 In gruppo | i ragazzi lavorano in gruppo o a coppie, da soli, senza l'insegnante |
| `"da-soli"` | 👤 Da soli | lavoro individuale, sul dispositivo o sulla scheda stampata |

Se un'attività va bene in più modi se ne mettono due: `uso: ["lim", "da-soli"]` (per esempio le fasi
dei ripassi di letteratura, che si fanno «con la classe» alla LIM oppure «da solo» sul dispositivo).
Una **lezione** che ha una pagina ma nessuna attività (per esempio le lezioni di storia) può avere la
stessa riga `uso`.

Nella pagina della materia le etichette compaiono a destra di ogni attività, e ci sono i pulsanti
**«Si usa: Tutto · 📽 Alla LIM · 👥 In gruppo · 👤 Da soli»**: con uno di questi restano solo le lezioni
e le attività di quel tipo, e i moduli si aprono da soli. Il link si può condividere:
`geografia/?uso=gruppo`, `italiano/?classe=terza&uso=lim`.
Senza la riga `uso` l'attività non ha etichetta e non compare quando si filtra.

## Mettere una lezione in standby

Per una lezione da rivedere, aggiungi nella lezione la riga:

```js
        standby: true,
```

Nella pagina della materia la lezione resta al suo posto (con il suo numero) ma appare **in grigio**,
con la scritta «In revisione», e i suoi link non si possono cliccare. Per rimetterla attiva,
cancella la riga. La pagina della lezione resta comunque nel sito: chi ha il link diretto la apre.

## Programma di dipartimento

Le lezioni che corrispondono a un argomento della programmazione di dipartimento hanno la riga
`dipartimento: true,` e mostrano il segno «◆ Programma di dipartimento».
Se l'argomento è nella programmazione di un'altra classe (per esempio l'Europa, che il dipartimento
mette in prima e il sito tratta in seconda) si scrive la classe: `dipartimento: "prima",`.
Nella pagina della materia il pulsante «◆ Solo programma di dipartimento» mostra solo queste lezioni
(link diretto: `geografia/?dipartimento=1`).

## Indice di Storia facile e del Tablet (solo storia)

Le lezioni di storia hanno la riga `indice`, che **non compare nel sito**: dice in quale capitolo
di *Storia facile* 1-3 e in quale pagina del *Tablet degli argomenti di Storia* (Erickson) si trova
lo stesso argomento, per costruire la lezione con la loro organizzazione
(Prima/Dopo, Idea principale, Testo sintetico/essenziale, Perché?, Concetti fondamentali, Come?, Parole chiave, Studiamo le fonti, Ripassiamo). I contenuti
delle lezioni sono nostri; dei due libri si usa solo il modo di organizzare il materiale.

```js
        indice: "Storia facile 3, M1 cap. 3 · Tablet p. 221",
```

## Attività per tutto il modulo

Ripassi e verifiche che riguardano l'intero modulo vanno in `attivita: [ ]`
del modulo (dopo le lezioni), non dentro una lezione.
Compaiono nel riquadro "Per tutto il modulo".

## Aggiungere un modulo

In fondo all'elenco `MODULI`, prima della `];`, con una virgola dopo il modulo precedente:

```js
  {
    materia: "storia",
    classe: "seconda",
    numero: "I",
    titolo: "L'Europa del Cinquecento",
    lezioni: []
  }
```

Un modulo di **introduzione** (senza numero) si scrive con `etichetta: "Introduzione"` al posto di `numero`.
In geografia, con `percorso: "intro"` compare per primo, nella sezione «Per cominciare», prima dei moduli del percorso «Come»
(esempio: «Perché la geografia?» in prima).
Un modulo può anche non avere lezioni ma solo attività (`lezioni: []` e `attivita: [ … ]`): compaiono direttamente sotto
il titolo «Attività». Con `revisione: true` il modulo si apre ma le attività restano grigie e non cliccabili, con la scritta
«In revisione»; per renderle disponibili basta cancellare quella riga.

Materie: `geografia`, `storia`, `italiano`, `educazione-civica`.
Classi: `prima`, `seconda`, `terza`.

## Se qualcosa non compare

- Controlla virgole e parentesi: ogni `{` ha la sua `}`, ogni `[` la sua `]`.
- Il `link` deve corrispondere esattamente al nome del file.
- Ricarica con Cmd+Shift+R (Mac) o Ctrl+F5 (Windows).
- Se sparisce tutto, l'errore è in `materiali.js`: apri il file → History e confronta con la versione precedente.

Per le UDA ci sono istruzioni a parte in `uda/ISTRUZIONI.md`.

## Pulsanti in alto e ingrandimento (tutte le pagine)

Ogni pagina ha, prima di `</body>`, una riga che collega il file comune `assets/barra.js`:

```html
<script src="../../assets/barra.js"></script>
```

Il numero di `../` dipende da quanto è profonda la cartella (una pagina in `storia/seconda/stato-governo/`
ne ha tre: `../../../assets/barra.js`). Il file aggiunge da solo:
- in alto a sinistra, su **tutte** le pagine, il **menu del sito**: ⌂ (pagina principale),
  i pulsanti **Storia · Geografia · Italiano · Educazione civica** (quello della materia della pagina è
  colorato pieno). Non cambia grandezza quando si ingrandisce la pagina;
- a destra, subito prima dei pulsanti A− / A+, la casella **Cerca nel sito**. Quando si scorre la
  pagina il menu e la casella scorrono via; restano fermi solo A− / A+. Sui telefoni ricerca e
  A− / A+ stanno sulla prima riga, le materie sotto;
- se la pagina non ha già un «← Torna…» in alto, il pulsante **← Materia: tutti i moduli**;
- i pulsanti **A− / A+** per ingrandire, se la pagina non li ha già.

Ordine e colori dei pulsanti delle materie sono in cima a `assets/barra.js`, nella riga `MENU`.

Quando carichi una pagina nuova, ricordati di aggiungere questa riga.

## Ricerca nel sito

La pagina `cerca.html` cerca in tutto il sito: nei titoli e nelle descrizioni del catalogo
(`materiali.js`, sempre aggiornato) e nel **testo delle pagine**. La casella è in alto in
ogni pagina, accanto ad A− / A+ (la aggiunge `assets/barra.js`).
Si può anche linkare una ricerca già fatta: `cerca.html?q=Leopardi`, `cerca.html?q=clima&classe=terza`.

Il testo delle pagine sta in `assets/indice-ricerca.js`, un file **generato**: non va modificato a mano.

- **Su GitHub si aggiorna da solo**: a ogni caricamento di pagine `.html` l'azione
  *Indice della ricerca* (`.github/workflows/indice-ricerca.yml`) rilegge le pagine e, se qualcosa
  è cambiato, salva il nuovo indice con un commit «Aggiorna l'indice della ricerca».
  Dopo quel commit, prima di caricare altre modifiche dal computer fai **Pull** (o «Fetch origin»
  in GitHub Desktop): il repository online ha un file in più.
- Si può lanciare a mano: su GitHub, **Actions → Indice della ricerca → Run workflow**.
- Oppure dal computer, nella cartella del sito: `python3 strumenti/crea-indice-ricerca.py`.

Una pagina nuova si trova subito per titolo e descrizione (dal catalogo); le parole del suo testo
si trovano dopo l'aggiornamento dell'indice.

## Testi protetti dal diritto d'autore (solo in classe)

Alcuni brani (per esempio un racconto di Borges) non si possono pubblicare online, ma si possono proiettare in classe.
Per questo stanno nella cartella `privati/`, che GitHub ignora (è scritta nel file `.gitignore`): resta solo sul computer
e non compare mai tra le modifiche di GitHub Desktop.

- **Dove si incolla il testo:** nel file `privati/testi.js`. Ogni testo ha un nome (per esempio `borges-rigore-della-scienza`);
  il testo va tra i due accenti gravi `` ` ``, al posto di «INCOLLA QUI IL TESTO». Una riga vuota separa i paragrafi.
- **Nella pagina** il posto del testo è `<div data-testo-privato="nome-del-testo"></div>`, e in fondo alla pagina c'è
  `<script src="…/assets/testi-privati.js"></script>` (con i `../` giusti, come per `barra.js`).
- **Che cosa si vede:** sul computer, con il testo incollato, compare il brano con la scritta «Solo in classe · non pubblicato online».
  Online il file non esiste e compare un riquadro: «Il testo lo legge l'insegnante in classe».
- **Chiavetta per la LIM:** copiare tutta la cartella del sito, compresa `privati/`.

Testi già previsti: `borges-rigore-della-scienza` (geografia, prima, «Che cos'è una carta?»).

## Pulsante «Salva in Word»

Accanto a «Stampa la scheda» si può mettere un pulsante che scarica la pagina come documento Word (.doc), da modificare:

```html
<button class="btn" type="button" data-salva-word>Salva in Word</button>
```

e in fondo alla pagina `<script src="…/assets/salva-word.js"></script>` (con i `../` giusti, come per `barra.js`).
Si salva il contenuto di `<main>`, senza pulsanti e parti con classe `no-stampa`; le caselle da spuntare diventano ☐ / ☑
e le risposte scritte nei campi restano. Per salvare solo una parte: `data-salva-word="#id-della-parte"`.
Già presente in: geografia, prima, «Come si studia la geografia».

## Giochi da valutare (solo sul computer dell'insegnante)

Le proposte di giochi (dal documento «Didattica ludica Geografia», da *101 idee per la didattica ludica*, Erickson)
stanno in `privati/giochi.js`, che come i testi privati **non va su GitHub**. Si vedono:
- nella pagina di Geografia, sotto le lezioni a cui sono collegate (riquadro giallo «🎲 Giochi da valutare») e in fondo ai moduli;
- nella pagina di «Esploriamo Roma» (il modulo nel catalogo è in standby);
- tutte insieme in `privati/giochi-da-valutare.html`.

In `privati/giochi.js`, per ogni proposta: `stato` («da valutare», «sì», «forse», «no»), `nota` (appunti),
`idea` (come si collega alla lezione), `modulo` e `lezione` scritti come in `materiali.js` (`lezione: null` = tutto il modulo).
Lo script è `assets/giochi-da-valutare.js`: online non trova il file e non mostra nulla.
Per mostrarle in un'altra pagina: `<div data-giochi="Titolo del modulo"></div>` e lo script in fondo alla pagina.

## Sito delle classi: parti scelte e pulsanti «＋ classe»

Il sito delle classi (repository `classi`) prende lezioni e attività da questo sito e le mostra a ogni classe
man mano che le attivi. Qui ci sono due aggiunte in `assets/barra.js`:

- **Parti scelte** (sezione 3): una pagina aperta con `?parti=idea,parole` mostra solo quelle parti;
  con `&torna=…` nasconde il menu del sito e mostra «← Torna alla classe». Le parti di ogni pagina sono
  in `assets/indice-parti.js`, che si aggiorna da solo con l'azione *Indice della ricerca*
  (a mano: `python3 strumenti/crea-indice-parti.py`).
- **Modalità docente** (sezione 4): si accende **una volta** aprendo una pagina del sito con `?docente=1`
  alla fine dell'indirizzo (per esempio `https://didattica.amnesiacreativa.it/?docente=1`, oppure dal link
  «＋ Pulsanti nell'archivio» nella pagina docente). Vale solo per quel browser; si spegne con «esci»
  in basso a sinistra. Quando è accesa:
  - nelle pagine delle materie, accanto a ogni modulo, lezione e attività c'è **＋ classe**;
  - in tutte le altre pagine c'è il pulsante **＋ Aggiungi a una classe** in basso a destra.
  - nella linguetta del browser la pagina principale si chiama **Docente - SF**; le altre pagine hanno
    «Docente - SF · » davanti al loro titolo.
  Il pulsante apre la pagina docente del sito delle classi, dove si scelgono le classi, l'unità e le parti.
  L'indirizzo del sito delle classi è nella riga `var CLASSI` della sezione 4.

## Usare il sito senza internet (tablet e computer)

Nella pagina principale c'è il riquadro **«Usare il sito senza internet»** con il pulsante
**📥 Salva il sito sul dispositivo**: scarica sul tablet (o sul computer) tutte le pagine, le immagini,
gli stili e i programmi del sito (circa 40 MB). Da quel momento il sito si apre anche senza connessione.
Dopo il salvataggio compare **📲 Installa come app** (Chrome su Android): il sito va tra le app del tablet,
con la sua icona. Se il pulsante non compare: menu ⋮ di Chrome → «Aggiungi a schermata Home» / «Installa app».

- **Aggiornamenti:** quando c'è internet, il dispositivo controlla da solo (al massimo ogni mezz'ora)
  e scarica solo i file cambiati. Si può anche toccare «⟳ Aggiorna ora».
- **Che cosa non funziona senza internet:** video di YouTube, mappe interattive (le «tessere» della mappa
  vengono dalla rete), link a siti esterni.
- **Non serve fare niente quando si caricano materiali nuovi**: l'elenco dei file da salvare,
  `elenco-offline.json`, si aggiorna da solo con l'azione *Indice della ricerca*
  (a mano: `python3 strumenti/crea-elenco-offline.py`). Non va modificato a mano.
- Non si salvano: `privati/`, i video `.mp4`, i file Word e ZIP, `strumenti/`.
- I file sono `sw.js` (nella cartella principale: deve stare lì), `assets/offline.js`, `manifest.webmanifest`
  e le icone in `assets/icone/`. Nelle altre pagine non c'è niente da aggiungere: se il sito è salvato,
  `assets/barra.js` carica da solo `assets/offline.js`.
- Sul computer o sulla chiavetta per la LIM (pagine aperte come file) il riquadro non compare: lì non serve.

## Pulsante «↺ Ricomincia» (nel menu in alto)

In ogni pagina, accanto alle materie, c'è **↺ Ricomincia**: cancella tutto ciò che il sito ha salvato in quel
browser (risposte, testi scritti, punteggi, dizionari scritti dai ragazzi, ingrandimento) e riapre la pagina
dall'inizio, così un nuovo studente trova le attività pulite. Il primo tocco chiede conferma, il secondo cancella.
Restano solo il sito salvato per l'uso senza internet, la modalità docente (tasto «Classi»), lo sfondo chiaro o
scuro e il brano incollato dal docente nelle lezioni sul *Barone rampante*. Il pulsante è in `assets/barra.js`.

## Pulsante «⏱ Timer» (nei giochi)

Nei giochi, in basso a destra, c'è **⏱ Timer**: si sceglie il tempo (valori pronti, oppure minuti e secondi a scelta)
e un grande conto alla rovescia copre il gioco. Comincia con **PARTI**, che poi diventa **RICOMINCIA**; ci sono anche
**FERMA / RIPRENDI** e **NUOVO** (un altro tempo). Allo scadere suona e compare **VAI AL GIOCO**.
Per averlo in un'altra pagina, aggiungi sotto la riga di `barra.js` (con gli stessi `../`):

```html
<script src="../../assets/timer.js"></script>
```

I tempi pronti sono nella riga `TEMPI` di `assets/timer.js`, in secondi.

## Storia, classe prima: «Seguiamo il filo della storia»

La pagina iniziale di storia per la classe prima è `storia/prima/filo-della-storia.html`: una linea del tempo
con le idee principali dei capitoli (frase essenziale + testo completo che si apre con il **+**) e, a destra,
i link alle lezioni. I testi sono nostri: dei libri Erickson si usa solo l'organizzazione per capitoli.

- **Testi e link** si modificano nell'elenco `IDEE`, in fondo alla pagina. Un link senza indirizzo
  (`["lez", "I Longobardi", ""]`) compare grigio con la scritta «in preparazione»: quando la lezione
  è pronta, si scrive il suo indirizzo (relativo alla cartella `storia/prima/`).
- **Come si arriva:** in `storia/index.html`, quando si sceglie la classe prima, si apre questa pagina
  al posto dei moduli (blocco «FILO DELLA STORIA» in cima al file). I moduli della prima restano su
  `storia/index.html?classe=prima&vista=moduli` (link «Tutti i moduli e le lezioni della prima»).
- **Per tornare alla versione di prima:** in `storia/index.html` scrivi `var FILO_DELLA_STORIA = false;`
  (oppure cancella il blocco). La pagina della linea del tempo resta nel sito ma non si apre più da sola.
