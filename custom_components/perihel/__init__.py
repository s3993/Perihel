"""Perihel – Home-Assistant-Dashboards von Let-IT-Worxx.

Die Integration
  * gleicht /config/perihel (Vorlagen + Dashboards) mit der installierten Version ab,
  * stellt perihel.js und die Bilder unter /perihel_static bereit und lädt perihel.js in jede Seite,
  * registriert das Theme „Perihel“ und alle Perihel-Dashboards,
  * schreibt die Einstellungen aus der Oberfläche in /config/perihel/templates/config.yaml.
"""
from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.persistent_notification import async_create as notify
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.loader import async_get_integration

from . import files
from .const import DASHBOARDS, DEFAULT_SIDEBAR, DOMAIN, OPT_SIDEBAR, STATIC_URL, THEME_NAME

_LOGGER = logging.getLogger(__name__)

THEMES_KEY = "frontend_themes"          # frontend.helpers.DATA_THEMES
EVENT_THEMES_UPDATED = "themes_updated"


def _lovelace_dashboards(hass: HomeAssistant) -> dict | None:
    data = hass.data.get("lovelace")
    if data is None:
        return None
    return data.dashboards if hasattr(data, "dashboards") else data.get("dashboards")


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    integration = await async_get_integration(hass, DOMAIN)
    version = str(integration.version)
    store = hass.data.setdefault(DOMAIN, {})

    # 1. Dateien abgleichen
    res = await hass.async_add_executor_job(files.sync, hass.config.config_dir)
    if res["moved"]:
        notify(hass, "Perihel: Alte Dateien wurden nach /config/perihel/_alt/ verschoben: " + ", ".join(res["moved"]),
               title="Perihel", notification_id="perihel_alt")
    if res["created"]:
        notify(hass, "Perihel ist eingerichtet. Trage jetzt deine Sensoren ein: Einstellungen → Geräte & Dienste → "
               "Perihel → **Konfigurieren**. Alternativ /config/perihel/templates/config.yaml von Hand bearbeiten.",
               title="Perihel", notification_id="perihel_start")

    if not await hass.async_add_executor_job(
            lambda: any((Path(hass.config.config_dir) / "www" / "community" / d).is_dir() for d in ("button-card", "button-card-7"))):
        notify(hass, "Perihel braucht die **button-card** (HACS → Frontend → „button-card“ installieren). "
               "Falls du sie schon anders eingebunden hast, kannst du diese Meldung schließen.",
               title="Perihel", notification_id="perihel_buttoncard")

    # 2. Statische Dateien + perihel.js (die Route lässt sich zur Laufzeit nicht entfernen → nur einmal)
    if not store.get("static"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(Path(__file__).parent / "www"), False)])
        store["static"] = True
    js = f"{STATIC_URL}/perihel.js?v={version}"
    frontend.add_extra_js_url(hass, js)
    store["js"] = js

    # 3. Theme
    theme = (await hass.async_add_executor_job(files.load_theme)).get(THEME_NAME)
    if theme:
        store["theme"] = theme
        _add_theme(hass)
        store["unsub_theme"] = hass.bus.async_listen(EVENT_THEMES_UPDATED, _theme_listener(hass))

    # 4. Dashboards
    _register_dashboards(hass, entry)

    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


def _add_theme(hass: HomeAssistant) -> bool:
    themes = hass.data.get(THEMES_KEY)
    theme = hass.data.get(DOMAIN, {}).get("theme")
    if themes is None or not theme or themes.get(THEME_NAME) == theme:
        return False
    themes[THEME_NAME] = theme
    hass.bus.async_fire(EVENT_THEMES_UPDATED)
    return True


def _theme_listener(hass: HomeAssistant):
    @callback
    def _listener(_event: Event) -> None:
        # „Themes neu laden“ ersetzt die Theme-Liste – Perihel wieder ergänzen
        if THEME_NAME not in hass.data.get(THEMES_KEY, {}):
            _add_theme(hass)
    return _listener


def _register_dashboards(hass: HomeAssistant, entry: ConfigEntry) -> None:
    from homeassistant.components.lovelace.dashboard import LovelaceYAML

    dashboards = _lovelace_dashboards(hass)
    if dashboards is None:
        _LOGGER.error("Lovelace ist nicht geladen – Perihel-Dashboards können nicht angelegt werden")
        return
    de = (hass.config.language or "de").startswith("de")
    sidebar = entry.options.get(OPT_SIDEBAR, DEFAULT_SIDEBAR)
    mine, skipped = [], []
    for url, fname, t_de, t_en, icon, _ in DASHBOARDS:
        if url in dashboards:
            skipped.append(url)
            continue
        conf: dict[str, Any] = {
            "mode": "yaml", "filename": f"perihel/dashboards/{fname}", "title": t_de if de else t_en,
            "icon": icon, "show_in_sidebar": url in sidebar, "require_admin": False,
        }
        dashboards[url] = LovelaceYAML(hass, url, conf)
        try:
            frontend.async_register_built_in_panel(
                hass, "lovelace", frontend_url_path=url, require_admin=False, show_in_sidebar=url in sidebar,
                sidebar_title=conf["title"], sidebar_icon=icon, config={"mode": "yaml"}, update=False)
        except ValueError:
            dashboards.pop(url, None)
            skipped.append(url)
            continue
        mine.append(url)
    hass.data[DOMAIN]["dashboards"] = mine
    if skipped:
        notify(hass, "Diese Dashboard-Adressen gibt es schon (z. B. noch aus der alten Perihel-Installation in der "
               "configuration.yaml): " + ", ".join(skipped) + ". Bitte die alten Einträge unter `lovelace: dashboards:` "
               "entfernen und Home Assistant neu starten, damit die Integration sie übernimmt.",
               title="Perihel", notification_id="perihel_dupe")


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    store = hass.data.get(DOMAIN, {})
    dashboards = _lovelace_dashboards(hass) or {}
    for url in store.pop("dashboards", []):
        frontend.async_remove_panel(hass, url)
        dashboards.pop(url, None)
    if js := store.pop("js", None):
        frontend.remove_extra_js_url(hass, js)
    if unsub := store.pop("unsub_theme", None):
        unsub()
    themes = hass.data.get(THEMES_KEY)
    if themes is not None and themes.pop(THEME_NAME, None) is not None:
        hass.bus.async_fire(EVENT_THEMES_UPDATED)
    store.pop("theme", None)
    return True
