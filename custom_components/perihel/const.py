"""Konstanten für Perihel."""
from __future__ import annotations

DOMAIN = "perihel"
STATIC_URL = "/perihel_static"
THEME_NAME = "Perihel"

# Ordner in Home Assistant (relativ zu /config)
TARGET_DIR = "perihel"
CONFIG_FILE = "perihel/templates/config.yaml"

OPT_SIDEBAR = "sidebar"

# (Adresse, Datei, Titel de, Titel en, Icon, standardmäßig in der Seitenleiste)
DASHBOARDS: list[tuple[str, str, str, str, str, bool]] = [
    ("perihel-start", "start.yaml", "Perihel", "Perihel", "mdi:orbit", True),
    ("perihel-energie", "energie.yaml", "Energie", "Energy", "mdi:solar-power-variant", True),
    ("perihel-eauto", "eauto.yaml", "E-Auto", "EV", "mdi:car-electric", False),
    ("perihel-heizung", "heizung.yaml", "Heizung", "Heating", "mdi:radiator", False),
    ("perihel-sensoren", "sensoren.yaml", "Sensoren", "Sensors", "mdi:thermometer-lines", False),
    ("perihel-lampen", "lampen.yaml", "Lampen", "Lights", "mdi:lightbulb-group", False),
    ("perihel-kueche", "kueche.yaml", "Küche", "Kitchen", "mdi:silverware-fork-knife", False),
    ("perihel-medien", "medien.yaml", "Medien", "Media", "mdi:play-circle", False),
    ("perihel-anwesenheit", "anwesenheit.yaml", "Anwesenheit", "Presence", "mdi:home-account", False),
    ("perihel-batterien", "batterien.yaml", "Batterien", "Batteries", "mdi:battery-heart-variant", False),
    ("perihel-netzwerk", "netzwerk.yaml", "Netzwerk", "Network", "mdi:router-network", False),
    ("perihel-sauger", "sauger.yaml", "Saugroboter", "Vacuum", "mdi:robot-vacuum", False),
    ("perihel-oel", "oel.yaml", "Heizöl", "Heating oil", "mdi:oil", False),
    ("perihel-garten", "garten.yaml", "Garten", "Garden", "mdi:flower", False),
    ("perihel-wetter", "wetter.yaml", "Wetter", "Weather", "mdi:weather-partly-cloudy", False),
    ("perihel-einstellungen", "einstellungen.yaml", "Einstellungen", "Settings", "mdi:cog", False),
]
DEFAULT_SIDEBAR = [d[0] for d in DASHBOARDS if d[5]]
