"""Dateien abgleichen und die config.yaml lesen/schreiben (läuft im Executor)."""
from __future__ import annotations

import os
import re
import shutil
from pathlib import Path
from typing import Any

import yaml

BUNDLE = Path(__file__).parent / "bundle"
ENTITY_RE = re.compile(r"^[a-z_]+\.[a-z0-9_]+$")


def _write_if_changed(src: Path, dst: Path) -> bool:
    data = src.read_bytes()
    if dst.exists() and dst.read_bytes() == data:
        return False
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_bytes(data)
    return True


def _sync_dir(src: Path, dst: Path, alt: Path, keep: set[str]) -> tuple[int, list[str]]:
    """Kopiert src nach dst; fremde Dateien in dst wandern nach alt (Home Assistant liest
    alle .yaml-Dateien im Vorlagen-Ordner ein, eine alte Kopie würde neue Vorlagen überschreiben)."""
    changed, moved = 0, []
    wanted = {p.relative_to(src).as_posix() for p in src.rglob("*") if p.is_file()}
    for rel in sorted(wanted):
        changed += _write_if_changed(src / rel, dst / rel)
    if dst.exists():
        for p in sorted(dst.rglob("*")):
            rel = p.relative_to(dst).as_posix()
            if p.is_file() and rel not in wanted and rel not in keep:
                target = alt / dst.name / rel
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(p), str(target))
                moved.append(f"{dst.name}/{rel}")
        for d in sorted((p for p in dst.rglob("*") if p.is_dir()), reverse=True):
            if not any(d.iterdir()):
                d.rmdir()
    return changed, moved


def blank_config(cfg: dict[str, Any]) -> dict[str, Any]:
    """Beispiel-Config ohne Beispiel-Entitäten (für Neuinstallationen)."""
    def clean(o: Any, key: str = "") -> Any:
        if isinstance(o, dict):
            return {k: clean(v, k) for k, v in o.items()}
        if isinstance(o, list):
            if key in ("people",) or key == "pages":
                return []
            if all(isinstance(x, str) and ENTITY_RE.match(x) for x in o):
                return []
            return [clean(x) for x in o]
        if isinstance(o, str) and ENTITY_RE.match(o) and not o.startswith("mdi:"):
            return ""
        return o

    out = clean(cfg)
    v = out.get("perihel_config", {}).get("variables", {})
    if isinstance(v.get("pages"), dict):
        v["pages"] = {k: [] for k in v["pages"]}
    return out


def sync(config_dir: str) -> dict[str, Any]:
    """Gleicht /config/perihel mit den mitgelieferten Dateien ab."""
    root = Path(config_dir) / "perihel"
    alt = root / "_alt"
    c1, m1 = _sync_dir(BUNDLE / "templates", root / "templates", alt, {"config.yaml"})
    c2, m2 = _sync_dir(BUNDLE / "dashboards", root / "dashboards", alt, set())
    _write_if_changed(BUNDLE / "config.example.yaml", root / "config.example.yaml")
    created = False
    cfg = root / "templates" / "config.yaml"
    if not cfg.exists():
        data = yaml.safe_load((BUNDLE / "config.example.yaml").read_text(encoding="utf-8"))
        write_config(config_dir, blank_config(data), backup=False)
        created = True
    return {"changed": c1 + c2, "moved": m1 + m2, "created": created}


def read_config(config_dir: str) -> dict[str, Any]:
    p = Path(config_dir) / "perihel" / "templates" / "config.yaml"
    try:
        data = yaml.safe_load(p.read_text(encoding="utf-8")) or {}
    except FileNotFoundError:
        data = {}
    data.setdefault("perihel_config", {}).setdefault("variables", {})
    return data


class _Dumper(yaml.SafeDumper):
    pass


def _str(dumper: yaml.SafeDumper, s: str) -> yaml.Node:
    if "\n" in s:
        return dumper.represent_scalar("tag:yaml.org,2002:str", s, style="|")
    return dumper.represent_scalar("tag:yaml.org,2002:str", s)


_Dumper.add_representer(str, _str)

HEADER = """# ============================================================================
#  PERIHEL – deine Einstellungen · your settings
#  Wird von der Perihel-Integration geschrieben (Einstellungen → Geräte & Dienste
#  → Perihel → Konfigurieren). Du kannst sie weiterhin auch von Hand bearbeiten.
#  Alle Schlüssel mit Erklärung: /config/perihel/config.example.yaml
# ============================================================================
"""


def write_config(config_dir: str, data: dict[str, Any], backup: bool = True) -> None:
    p = Path(config_dir) / "perihel" / "templates" / "config.yaml"
    p.parent.mkdir(parents=True, exist_ok=True)
    if backup and p.exists():  # Sicherung außerhalb des Vorlagen-Ordners
        shutil.copy2(p, Path(config_dir) / "perihel" / "config.yaml.bak")
    text = HEADER + yaml.dump(data, Dumper=_Dumper, sort_keys=False, allow_unicode=True, width=200, default_flow_style=False)
    tmp = Path(config_dir) / "perihel" / "config.yaml.tmp"
    tmp.write_text(text, encoding="utf-8")
    os.replace(tmp, p)


def touch_dashboards(config_dir: str) -> None:
    """Home Assistant lädt YAML-Dashboards neu, sobald die Datei neuer ist als der Zwischenspeicher."""
    for p in (Path(config_dir) / "perihel" / "dashboards").glob("*.yaml"):
        p.touch()


def load_theme() -> dict[str, Any]:
    return yaml.safe_load((BUNDLE / "theme.yaml").read_text(encoding="utf-8")) or {}
