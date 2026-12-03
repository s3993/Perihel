#!/usr/bin/env python3
"""Perihel-Update: holt den aktuellen Stand von GitHub (Branch main).

Liegt in /config/perihel_update.py und wird vom Skript „Perihel aktualisieren“
(packages/perihel_update.yaml) aufgerufen.
Deine eigene /config/perihel/templates/config.yaml wird NICHT überschrieben.
"""
import io, os, re, shutil, sys, urllib.request, zipfile

URL = "https://github.com/s3993/Perihel/archive/refs/heads/main.zip"
CFG = "/config"

ZIELE = {  # Pfad im Repo -> Pfad in Home Assistant
    "www/perihel/": "www/perihel/",
    "perihel/templates/": "perihel/templates/",
    "perihel/dashboards/": "perihel/dashboards/",
    "themes/perihel.yaml": "themes/perihel.yaml",
    "perihel/config.example.yaml": "perihel/config.example.yaml",
}

try:
    data = urllib.request.urlopen(URL, timeout=60).read()
except Exception as e:  # z. B. Repo privat oder keine Internetverbindung
    sys.exit(f"Download von GitHub fehlgeschlagen: {e}")

z = zipfile.ZipFile(io.BytesIO(data))
root = z.namelist()[0].split("/")[0] + "/"
n = 0
for name in z.namelist():
    rel = name[len(root):]
    if not rel or rel.endswith("/") or rel == "perihel/templates/config.yaml":
        continue  # deine config.yaml bleibt unangetastet
    for src, dst in ZIELE.items():
        if rel == src or (src.endswith("/") and rel.startswith(src)):
            ziel = os.path.join(CFG, dst + rel[len(src):] if src.endswith("/") else dst)
            os.makedirs(os.path.dirname(ziel), exist_ok=True)
            with z.open(name) as f, open(ziel, "wb") as out:
                shutil.copyfileobj(f, out)
            n += 1

js = open(os.path.join(CFG, "www/perihel/perihel.js"), encoding="utf-8").read()
m = re.search(r"version: '([\d.]+)'", js)
print(f"Perihel {m.group(1) if m else '?'} installiert ({n} Dateien). Bitte das Dashboard neu laden.")
