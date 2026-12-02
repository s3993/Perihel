#!/usr/bin/env python3
"""Erzeugt perihel/templates/ph.yaml aus www/perihel/perihel.js (PH-Kern in jede Karte einbetten)."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
js = (root / 'www/perihel/perihel.js').read_text()
ver = re.search(r"version: '([\d.]+)'", js).group(1)
a = js.index('  const I18N = {'); b = js.index('  window.PH = PH;') + len('  window.PH = PH;')
body = js[a:b]
inner = "if (!(window.PH && window.PH.version >= '%s')) {\n  (() => {\n%s\n  })();\n}\nreturn true;" % (ver, body)
ind = '\n'.join(('      ' + l) if l.strip() else '' for l in ('[[[\n' + inner + '\n]]]').split('\n'))
head = """# ============================================================================
#  PERIHEL – Kern-Helfer (PH) direkt in jeder Karte verfügbar machen.
#  Automatisch aus www/perihel/perihel.js erzeugt (tools/gen_ph.py) – nicht von Hand bearbeiten.
#  Sorgt dafür, dass die Karten auch funktionieren, wenn perihel.js
#  (noch) nicht geladen oder eine ältere Version im Browser-Cache ist.
# ============================================================================
pl_ph:
  variables:
    __ph: |-
"""
(root / 'perihel/templates/ph.yaml').write_text(head + ind + '\n')
print('ph.yaml', ver, len(ind.splitlines()), 'Zeilen')
