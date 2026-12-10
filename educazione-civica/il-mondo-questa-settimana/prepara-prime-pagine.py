#!/usr/bin/env python3
"""Prepara le immagini delle prime pagine per "Il mondo questa settimana".

Uso:
  1. Salva le immagini originali in  prime-pagine/da-preparare/AAAA-MM-GG/
     dando a ogni file il nome della testata, es. "Corriere della Sera.jpg",
     "La Stampa.png". L'ordine alfabetico è l'ordine di visualizzazione:
     per scegliere tu l'ordine, metti un numero davanti ("1 La Stampa.jpg").
  2. Dalla cartella della rubrica esegui:  python3 prepara-prime-pagine.py
  3. Le immagini ridotte (bassa risoluzione, JPEG compresso) finiscono in
     prime-pagine/AAAA-MM-GG/ e l'elenco per il sito in prime-pagine/elenco.js.

In alternativa, per COLLEGARE le immagini senza scaricarle, scrivi in
prime-pagine/collegamenti.txt una riga per giornale:
  2026-12-04 | La Stampa | https://indirizzo-dell-immagine.jpg
(per ottenere l'indirizzo: tasto destro sull'immagine > "Copia indirizzo immagine").
Lo script le aggiunge all'elenco; le righe che iniziano con # sono ignorate.

La cartella da-preparare/ contiene gli originali: non va pubblicata.
Funziona con Pillow (pip install Pillow) oppure, su Mac, con il comando sips.
"""
import json
import re
import shutil
import subprocess
import sys
import unicodedata
from pathlib import Path

LATO_LUNGO = 700      # pixel: bassa risoluzione, leggibile per i titoli principali
QUALITA = 65          # qualità JPEG
ESTENSIONI = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".tif", ".tiff"}

base = Path(__file__).resolve().parent / "prime-pagine"
sorgente = base / "da-preparare"


def nome_file(testata: str) -> str:
    s = unicodedata.normalize("NFKD", testata).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return (s or "prima-pagina") + ".jpg"


def testata_da(nome: str) -> str:
    return re.sub(r"^\d+[\s._-]*", "", nome).replace("_", " ").strip()


def riduci(origine: Path, destinazione: Path) -> None:
    try:
        from PIL import Image
        with Image.open(origine) as im:
            im = im.convert("RGB")
            im.thumbnail((LATO_LUNGO, LATO_LUNGO))
            im.save(destinazione, "JPEG", quality=QUALITA, optimize=True, progressive=True)
        return
    except ImportError:
        pass
    if shutil.which("sips"):
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", str(QUALITA),
                        "-Z", str(LATO_LUNGO), str(origine), "--out", str(destinazione)],
                       check=True, stdout=subprocess.DEVNULL)
        return
    sys.exit("Serve Pillow (pip install Pillow) oppure il comando sips del Mac.")


def main() -> None:
    if not sorgente.is_dir():
        sorgente.mkdir(parents=True)
        print(f"Ho creato {sorgente}. Mettici una cartella per giorno (AAAA-MM-GG) con le immagini.")
        return
    elenco_path = base / "elenco.js"
    elenco = {}
    if elenco_path.exists():
        testo = elenco_path.read_text(encoding="utf-8")
        m = re.search(r"=\s*(\{.*\});?\s*$", testo, re.S)
        if m:
            elenco = json.loads(m.group(1))
    for giorno in sorted(p for p in sorgente.iterdir() if p.is_dir()):
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", giorno.name):
            print(f"Salto {giorno.name}: il nome deve essere una data AAAA-MM-GG.")
            continue
        immagini = sorted(p for p in giorno.iterdir() if p.suffix.lower() in ESTENSIONI)
        if not immagini:
            continue
        uscita = base / giorno.name
        uscita.mkdir(exist_ok=True)
        voci = []
        for img in immagini:
            testata = testata_da(img.stem)
            nome = nome_file(testata)
            riduci(img, uscita / nome)
            voci.append({"file": f"prime-pagine/{giorno.name}/{nome}", "testata": testata})
            print(f"{giorno.name}  {testata}")
        elenco[giorno.name] = voci
    collegamenti = base / "collegamenti.txt"
    if collegamenti.exists():
        nuovi = {}
        for n, riga in enumerate(collegamenti.read_text(encoding="utf-8").splitlines(), 1):
            riga = riga.strip()
            if not riga or riga.startswith("#"):
                continue
            parti = [x.strip() for x in riga.split("|")]
            if len(parti) != 3 or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", parti[0]) or not parti[2].startswith("https://"):
                print(f"collegamenti.txt, riga {n}: formato atteso  AAAA-MM-GG | Testata | https://...")
                continue
            nuovi.setdefault(parti[0], []).append({"file": parti[2], "testata": parti[1]})
        for giorno, voci in nuovi.items():
            locali = [v for v in elenco.get(giorno, []) if not v["file"].startswith("https://")]
            elenco[giorno] = locali + voci
            print(f"{giorno}  {len(voci)} collegamenti")
    elenco_path.write_text(
        "// Generato da prepara-prime-pagine.py: non modificare a mano.\n"
        "window.PRIME_PAGINE = " + json.dumps(dict(sorted(elenco.items())), ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8")
    print(f"Aggiornato {elenco_path.name}: {sum(len(v) for v in elenco.values())} prime pagine.")


if __name__ == "__main__":
    main()
