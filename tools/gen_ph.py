#!/usr/bin/env python3
"""Erzeugt perihel/templates/ph.yaml aus custom_components/perihel/www/perihel.js (PH-Kern in jede Karte einbetten)."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
js = (root / 'custom_components/perihel/www/perihel.js').read_text()
ver = re.search(r"version: '([\d.]+)'", js).group(1)
a = js.index('  const I18N = {'); b = js.index('  window.PH = PH;') + len('  window.PH = PH;')
body = js[a:b]
guard = ("(() => { const P = window.PH; if (!P || !P.version) return false; "
         "const a = String(P.version).split('.').map(Number), b = '%s'.split('.').map(Number); "
         "for (let i = 0; i < 3; i++) if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0); return true; })()") % ver
inner = "if (!%s) {\n  (() => {\n%s\n  })();\n}\ntry { window.PH.bg(variables); } catch (e) { /* egal */ }\nreturn true;" % (guard, body)
ind = '\n'.join(('        ' + l) if l.strip() else '' for l in ('[[[\n' + inner + '\n]]]').split('\n'))
head = """# ============================================================================
#  PERIHEL – Kern-Helfer (PH) direkt in jeder Karte verfügbar machen.
#  Automatisch aus custom_components/perihel/www/perihel.js erzeugt (tools/gen_ph.py) – nicht von Hand bearbeiten.
#  Sorgt dafür, dass die Karten auch funktionieren, wenn perihel.js
#  (noch) nicht geladen oder eine ältere Version im Browser-Cache ist.
# ============================================================================
pl_ph:
  variables:
    __ph:
      force_eval: true   # button-card 7+: sonst würde dieser Code nie ausgeführt
      value: |-
"""
(root / 'custom_components/perihel/bundle/templates/ph.yaml').write_text(head + ind + '\n')
print('ph.yaml', ver, len(ind.splitlines()), 'Zeilen')
