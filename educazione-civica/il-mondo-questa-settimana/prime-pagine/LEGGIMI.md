# Immagini delle prime pagine

## Il modo più semplice: scrivere i collegamenti nella pagina
Nel file dell’edizione (es. `2026-12-07.html`), in ogni giorno c’è un elenco `pp-giornali` con un esempio fra `<!--` e `-->`. Aggiungi sopra l’esempio una riga per giornale:

    <li><a class="pp-giornale" href="https://indirizzo-dell-immagine">La Stampa</a></li>

L’indirizzo si copia con tasto destro sull’immagine > “Copia indirizzo immagine”. Non serve eseguire nessuno script. Le immagini restano sul sito di origine: se quel sito le sposta o blocca i collegamenti esterni, non compaiono più. Controlla sempre la pagina.

## In alternativa: scaricarle e ridurle con lo script
1. Crea `prime-pagine/da-preparare/AAAA-MM-GG/` per ogni giorno (es. `da-preparare/2026-12-04/`).
2. Salva lì le prime pagine, una per giornale, con il nome della testata: `Corriere della Sera.jpg`, `La Stampa.png`… Per decidere l’ordine metti un numero davanti: `1 La Stampa.jpg`.
3. Dalla cartella della rubrica esegui `python3 prepara-prime-pagine.py`.
4. Lo script crea le versioni ridotte in `prime-pagine/AAAA-MM-GG/` e aggiorna `prime-pagine/elenco.js`. Il sito le mostra da solo nella colonna sinistra: frecce per cambiare giornale, tocco per ingrandire.

Se per un giorno non ci sono immagini, resta la miniatura scritta.

## Diritto d’autore
Le prime pagine sono opere protette degli editori. L’art. 70, comma 1-bis, della legge sul diritto d’autore consente di pubblicare in rete, gratuitamente e senza scopo di lucro, immagini a bassa risoluzione o degradate per uso didattico; i limiti di “bassa risoluzione” non sono però definiti con precisione. Per questo lo script riduce le immagini a 700 pixel sul lato lungo, con JPEG compresso.
- Non pubblicare la cartella `da-preparare/` con gli originali: aggiungi `educazione-civica/il-mondo-questa-settimana/prime-pagine/da-preparare/` al `.gitignore`.
- Per tenere le immagini solo nella copia usata in classe, aggiungi al `.gitignore` anche le cartelle dei giorni (`prime-pagine/20*/`) ed `elenco.js`.
