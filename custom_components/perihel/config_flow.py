"""Einrichtung und Einstellungen (Oberfläche) für Perihel."""
from __future__ import annotations

import copy
import json
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers import selector as sel

from . import files
from .const import DASHBOARDS, DEFAULT_SIDEBAR, DOMAIN, OPT_SIDEBAR

SCHEMA: dict[str, list[dict[str, Any]]] = json.loads((Path(__file__).parent / "options_schema.json").read_text(encoding="utf-8"))
MENU = ["general", "people", "energy", "prices", "ev", "oil", "cistern", "heating", "lights", "kitchen", "media",
        "vacuum", "network", "batteries", "windows", "printer", "pages", "finish"]


class PerihelConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title="Perihel", data={}, options={OPT_SIDEBAR: DEFAULT_SIDEBAR})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return PerihelOptionsFlow()


# ------------------------------------------------------------------ Hilfen
def _get(v: dict, path: list[str]) -> Any:
    for p in path:
        if not isinstance(v, dict):
            return None
        v = v.get(p)
    return v


def _set(v: dict, path: list[str], value: Any) -> None:
    for p in path[:-1]:
        if not isinstance(v.get(p), dict):
            v[p] = {}
        v = v[p]
    v[path[-1]] = value


def _selector(f: dict[str, Any]) -> Any:
    k = f["k"]
    dom = f.get("domain") or None
    if k == "entity":
        return sel.EntitySelector(sel.EntitySelectorConfig(domain=dom) if dom else sel.EntitySelectorConfig())
    if k in ("entities", "page"):
        return sel.EntitySelector(sel.EntitySelectorConfig(multiple=True, **({"domain": dom} if dom else {})))
    if k == "bool":
        return sel.BooleanSelector()
    if k == "number":
        return sel.NumberSelector(sel.NumberSelectorConfig(mode=sel.NumberSelectorMode.BOX, step="any"))
    if k == "select":
        return sel.SelectSelector(sel.SelectSelectorConfig(options=f["options"], mode=sel.SelectSelectorMode.DROPDOWN))
    if k == "texts":
        return sel.TextSelector(sel.TextSelectorConfig(multiple=True))
    return sel.TextSelector()


def _page_entities(sections: Any) -> list[str]:
    out: list[str] = []
    for sec in sections if isinstance(sections, list) else (sections or {}).get("sections", []) if isinstance(sections, dict) else []:
        for it in (sec or {}).get("items", []) or []:
            e = it if isinstance(it, str) else (it or {}).get("entity")
            if isinstance(e, str) and "." in e and e not in out:
                out.append(e)
    return out


def _page_update(sections: Any, new: list[str], title: str) -> list[dict[str, Any]]:
    """Behält Abschnitte und Kachel-Optionen, entfernt abgewählte Entitäten, hängt neue an den letzten Abschnitt."""
    secs = copy.deepcopy(sections if isinstance(sections, list) else (sections or {}).get("sections", []) if isinstance(sections, dict) else [])
    keep = set(new)
    have: set[str] = set()
    for sec in secs:
        items = []
        for it in sec.get("items", []) or []:
            e = it if isinstance(it, str) else (it or {}).get("entity")
            if not isinstance(e, str) or "." not in e or e in keep:  # Aktionen ohne Entität bleiben stehen
                items.append(it)
                if isinstance(e, str):
                    have.add(e)
        sec["items"] = items
    add = [e for e in new if e not in have]
    if add:
        if not secs:
            secs.append({"title": title, "items": []})
        secs[-1].setdefault("items", []).extend(add)
    return [s for s in secs if s.get("items") or s.get("auto") or s.get("chart") or s.get("bars")]


class PerihelOptionsFlow(OptionsFlow):
    def __init__(self) -> None:
        self._cfg: dict[str, Any] | None = None
        self._sidebar: list[str] | None = None

    async def _load(self) -> dict[str, Any]:
        if self._cfg is None:
            self._cfg = await self.hass.async_add_executor_job(files.read_config, self.hass.config.config_dir)
        return self._cfg["perihel_config"]["variables"]

    async def _save(self) -> None:
        await self.hass.async_add_executor_job(files.write_config, self.hass.config.config_dir, self._cfg)
        await self.hass.async_add_executor_job(files.touch_dashboards, self.hass.config.config_dir)

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        await self._load()
        return self.async_show_menu(step_id="init", menu_options=MENU)

    async def async_step_finish(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        data = dict(self.config_entry.options)
        if self._sidebar is not None:
            data[OPT_SIDEBAR] = self._sidebar
        return self.async_create_entry(data=data)

    # --- generische Schritte -------------------------------------------------
    async def _generic(self, step: str, user_input: dict[str, Any] | None) -> ConfigFlowResult:
        V = await self._load()
        fields = SCHEMA[step]
        if user_input is not None:
            for f in fields:
                if f["k"] == "page":
                    old = _get(V, f["path"])
                    new = list(user_input.get(f["key"]) or [])
                    if new != _page_entities(old):
                        _set(V, f["path"], _page_update(old, new, self._page_title(f["key"])))
                    continue
                val = user_input.get(f["key"])
                if f["k"] in ("entities", "texts"):
                    val = list(val or [])
                elif f["k"] == "number":
                    val = None if val is None else (int(val) if float(val).is_integer() else float(val))
                elif f["k"] == "bool":
                    val = bool(val)
                else:
                    val = "" if val is None else val
                if val is None:
                    continue
                _set(V, f["path"], val)
            if step == "general":
                self._sidebar = list(user_input.get(OPT_SIDEBAR) or [])
            await self._save()
            return await self.async_step_init()

        schema: dict[Any, Any] = {}
        for f in fields:
            cur = _get(V, f["path"])
            if f["k"] == "page":
                cur = _page_entities(cur)
            elif f["k"] in ("entities", "texts"):
                cur = [x for x in (cur or []) if isinstance(x, str)]
            elif f["k"] in ("entity", "text") and not isinstance(cur, str):
                cur = "" if cur is None else str(cur)
            if f["k"] == "select" and cur not in f["options"]:
                cur = f["options"][0]
            opt = {"description": {"suggested_value": cur}} if cur not in (None, "", []) else {}
            schema[vol.Optional(f["key"], **opt)] = _selector(f)
        if step == "general":
            de = (self.hass.config.language or "de").startswith("de")
            schema[vol.Optional(OPT_SIDEBAR, default=self._sidebar if self._sidebar is not None else self.config_entry.options.get(OPT_SIDEBAR, DEFAULT_SIDEBAR))] = sel.SelectSelector(
                sel.SelectSelectorConfig(options=[sel.SelectOptionDict(value=d[0], label=d[2] if de else d[3]) for d in DASHBOARDS], multiple=True))
        return self.async_show_form(step_id=step, data_schema=vol.Schema(schema))

    def _page_title(self, key: str) -> str:
        return {"heating": "Räume", "lights": "Lampen", "kitchen": "Geräte", "media": "Player", "presence": "Personen"}.get(key, "Kacheln")

    # --- Personen ------------------------------------------------------------
    async def async_step_people(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        V = await self._load()
        people = [p for p in (V.get("people") or []) if isinstance(p, dict)]
        if user_input is not None:
            out = []
            for i in range(1, 7):
                name = (user_input.get(f"p{i}_name") or "").strip()
                if not name:
                    continue
                old = people[i - 1] if i - 1 < len(people) else {}
                p = {**old, "name": name, "trackers": list(user_input.get(f"p{i}_trackers") or [])}
                if user_input.get(f"p{i}_color"):
                    p["color"] = user_input[f"p{i}_color"]
                out.append(p)
            V["people"] = out
            await self._save()
            return await self.async_step_init()
        schema: dict[Any, Any] = {}
        for i in range(1, 7):
            p = people[i - 1] if i - 1 < len(people) else {}
            tr = p.get("trackers") or ([p["entity"]] if p.get("entity") else [])
            for key, val, s in ((f"p{i}_name", p.get("name"), sel.TextSelector()),
                                (f"p{i}_color", p.get("color"), sel.TextSelector()),
                                (f"p{i}_trackers", tr, sel.EntitySelector(sel.EntitySelectorConfig(domain=["device_tracker", "person", "binary_sensor"], multiple=True)))):
                schema[vol.Optional(key, **({"description": {"suggested_value": val}} if val else {}))] = s
        return self.async_show_form(step_id="people", data_schema=vol.Schema(schema))


def _make(step: str):
    async def _step(self: PerihelOptionsFlow, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._generic(step, user_input)
    _step.__name__ = f"async_step_{step}"
    return _step


for _s in MENU:
    if _s not in ("people", "finish"):
        setattr(PerihelOptionsFlow, f"async_step_{_s}", _make(_s))
