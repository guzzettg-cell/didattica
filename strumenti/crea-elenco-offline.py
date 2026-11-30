#!/usr/bin/env python3
"""Crea elenco-offline.json: l'elenco dei file che un dispositivo salva
quando si sceglie «Salva il sito sul dispositivo» (pagina principale).

Per ogni file: un'impronta del contenuto e la grandezza in byte. Il dispositivo
confronta le impronte e scarica di nuovo solo i file cambiati.
Si aggiorna da solo su GitHub (azione «Indice della ricerca»);
dal computer: python3 strumenti/crea-elenco-offline.py
"""
import hashlib, html, json, os, re, subprocess, sys

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
USCITA = os.path.join(RADICE, "elenco-offline.json")

# che cosa si salva sul dispositivo
ESTENSIONI = {".html", ".htm", ".js", ".css", ".json", ".jpg", ".jpeg", ".png",
              ".gif", ".svg", ".webp", ".kml", ".txt", ".webmanifest"}
# che cosa non si salva: cartelle e file che non servono per consultare il sito
ESCLUSI_CARTELLE = ("privati/", "Claude outputs/", ".github/", "strumenti/")
ESCLUSI_FILE = {"elenco-offline.json", "sw.js"}

# risorse esterne da salvare (caratteri, librerie, immagini): solo da questi siti
ESTERNI_OK = ("fonts.googleapis.com", "cdnjs.cloudflare.com", "upload.wikimedia.org",
              "commons.wikimedia.org", "www.nasa.gov", "science.nasa.gov", "www.esa.int")


def file_del_sito():
    try:
        out = subprocess.run(["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"], cwd=RADICE, capture_output=True, check=True).stdout
        elenco = [p for p in out.decode("utf-8").split("\0") if p]
    except Exception:
        elenco = []
        for cart, sotto, nomi in os.walk(RADICE):
            sotto[:] = [s for s in sotto if not s.startswith(".")]
            for n in nomi:
                elenco.append(os.path.relpath(os.path.join(cart, n), RADICE).replace(os.sep, "/"))
    tieni = []
    for p in elenco:
        if p.startswith(ESCLUSI_CARTELLE) or p in ESCLUSI_FILE:
            continue
        if os.path.splitext(p)[1].lower() not in ESTENSIONI:
            continue
        if os.path.isfile(os.path.join(RADICE, p)):
            tieni.append(p)
    return sorted(tieni)


RE_SRC = re.compile(r"""\bsrc\s*=\s*["'](https?://[^"'\s>]+)""", re.I)
RE_LINK = re.compile(r"""<link\b[^>]*>""", re.I)
RE_HREF = re.compile(r"""\bhref\s*=\s*["'](https?://[^"'\s>]+)""", re.I)
RE_IMPORT = re.compile(r"""@import\s+url\(\s*["']?(https?://[^"')\s]+)""", re.I)


def esterni_di(testo):
    trovati = set(RE_SRC.findall(testo)) | set(RE_IMPORT.findall(testo))
    for tag in RE_LINK.findall(testo):
        if re.search(r"""rel\s*=\s*["']?[^"'>]*stylesheet""", tag, re.I):
            trovati.update(RE_HREF.findall(tag))
    buoni = set()
    for u in trovati:
        u = html.unescape(u)
        if "${" in u or "+" in u.split("?")[0]:
            continue
        host = u.split("/")[2] if u.count("/") >= 2 else ""
        if host in ESTERNI_OK:
            buoni.add(u)
    return buoni


def main():
    file = {}
    esterni = set()
    totale = 0
    for p in file_del_sito():
        with open(os.path.join(RADICE, p), "rb") as f:
            dati = f.read()
        file[p] = [hashlib.sha1(dati).hexdigest()[:10], len(dati)]
        totale += len(dati)
        if p.endswith((".html", ".htm", ".css")):
            esterni |= esterni_di(dati.decode("utf-8", "replace"))
    versione = hashlib.sha1(json.dumps([file, sorted(esterni)], sort_keys=True).encode()).hexdigest()[:12]
    elenco = {"versione": versione, "byte": totale, "file": file, "esterni": sorted(esterni)}
    nuovo = json.dumps(elenco, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
    vecchio = open(USCITA, encoding="utf-8").read() if os.path.exists(USCITA) else ""
    if nuovo != vecchio:
        with open(USCITA, "w", encoding="utf-8") as f:
            f.write(nuovo)
        print("elenco-offline.json aggiornato:", len(file), "file,", round(totale / 1e6, 1), "MB,", len(esterni), "risorse esterne")
    else:
        print("elenco-offline.json invariato")


if __name__ == "__main__":
    sys.exit(main())
