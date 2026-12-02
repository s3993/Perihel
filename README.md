<p align="center"><img src="www/perihel/perihel-banner.svg" alt="Perihel" width="720"></p>

<p align="center"><b>Glass Dashboards für Home Assistant</b> · by Let-IT-Worxx</p>

---

**Perihel** ist ein komplettes Dashboard-Paket im dunklen Glas-Look mit Orange-Akzenten:
animierte Energieflüsse, Begrüßung mit Anwesenheit, Hinweis-Chips, Link-Kacheln für jeden
Bereich deines Hauses – auf Deutsch und Englisch.

Alles, was zu **deinem** Haus gehört, steht in **einer einzigen Datei**: `config.yaml`.
Kein Suchen in hunderten Zeilen YAML.

> 🇬🇧 English below.

## Vorschau

> Beispieldaten an einem Wintertag um 14:20 Uhr. Mit deinen Entitäten sieht es genauso aus – nur mit deinen Werten.

### Startseite
<p align="center"><img src="docs/screenshots/start-de.jpg" alt="Perihel Startseite" width="100%"></p>

### Energie · Übersicht
<p align="center"><img src="docs/screenshots/energie-de.jpg" alt="Perihel Energie-Übersicht" width="100%"></p>

### Auf dem Handy
<p align="center">
  <img src="docs/screenshots/start-mobile.jpg" alt="Startseite mobil" width="300">
  &nbsp;
  <img src="docs/screenshots/energie-mobile.jpg" alt="Energie mobil" width="300">
</p>

Weitere Dashboards bekommen ihre Vorschau, sobald sie fertig portiert sind.

## Was drin ist (v0.2)

| Teil | Inhalt |
|---|---|
| Startseite | Kopfzeile, Hinweis-Chips, Störungsbanner, Energiefluss (PV, Akku, Netz, Haus, E-Auto), 14 Bereichs-Kacheln |
| Energie · Übersicht | Tag im Überblick (Autarkie, Eigenverbrauch, Sonnenbogen), Heute, Kosten heute, Jetzt gerade, Energiefluss, „Wohin geht der Solarstrom?“, Verlaufsdiagramme, Detail-Popups |
| Perihel-Diagramme | eigene Glas-Diagramme direkt aus der HA-Historie – kein apexcharts nötig |
| Theme „Perihel“ | Glas-Karten, Sternenhimmel-Hintergrund, passende Farben für HA-eigene Seiten |
| `perihel.js` | Sprachen DE/EN, Hilfsfunktionen, **Lite-Modus** für Echo Show & alte Tablets |
| Module | E-Auto, Heizöltank, Zisterne, Saugroboter, Netzwerk, Heizung, Lampen, Küche, Medien – einzeln abschaltbar |

Weitere Ansichten (Energie: PV, Speicher, Netz, Verbraucher, Statistik, Kosten) und Dashboards (Heizung, Sensoren, Medien, Küche, Anwesenheit, Batterien, Netzwerk,
Lampen, E-Auto, Öl, Garten, Wetter, Saugroboter, Einstellungen) folgen.

## Voraussetzungen

Über HACS → Frontend installieren:
- [button-card](https://github.com/custom-cards/button-card)
- [layout-card](https://github.com/thomasloven/lovelace-layout-card)
- [Bubble Card](https://github.com/Clooos/Bubble-Card) (für die Detail-Popups)

## Installation

1. **Dateien kopieren** (z. B. mit dem File-Editor oder Samba):
   - `www/perihel/` → `/config/www/perihel/`
   - `perihel/` → `/config/perihel/`
   - `themes/perihel.yaml` → `/config/themes/perihel.yaml`
2. **Config anlegen:** `perihel/config.example.yaml` kopieren nach
   `/config/perihel/templates/config.yaml` und deine Entitäten eintragen.
   Tipp: Entwicklerwerkzeuge → Zustände zeigt alle Entitäts-IDs.
3. **configuration.yaml ergänzen** – siehe `install/configuration.yaml.snippet`.
   Hast du schon einen `frontend:`- oder `lovelace:`-Block, nur die fehlenden Zeilen ergänzen.
4. **Home Assistant neu starten.** In der Seitenleiste erscheint „Perihel“.

## Bedienung

- **Sprache:** `lang: auto` nimmt die Sprache deines HA-Profils; `de` oder `en` erzwingt sie.
- **Module abschalten:** `enabled: false` – die Kachel verschwindet.
- **Kachel-Ziele:** unter `dashboards:` – leerer Wert blendet die Kachel aus.
- **Lite-Modus:** wird auf Echo Show automatisch aktiv. Erzwingen per URL `?lite=1`, aus mit `?lite=0`.
- **Eigenes Hintergrundbild:** im Theme `lovelace-background` anpassen.

## Lizenz

MIT © Tobi · Let-IT-Worxx

---

## 🇬🇧 English

**Perihel** is a complete dark-glass dashboard package with orange accents: animated energy flow,
greeting with presence, alert chips and link tiles for every area of your home – in English and German.
Everything about **your** home lives in **one file**: `config.yaml`.

**Preview** (sample data):

<p align="center"><img src="docs/screenshots/start-en.jpg" alt="Perihel start page" width="100%"></p>
<p align="center"><img src="docs/screenshots/energie-en.jpg" alt="Perihel energy overview" width="100%"></p>

**Requirements:** button-card, layout-card and Bubble Card (HACS → Frontend).

**Install:**
1. Copy `www/perihel/` → `/config/www/perihel/`, `perihel/` → `/config/perihel/`, `themes/perihel.yaml` → `/config/themes/`.
2. Copy `perihel/config.example.yaml` to `/config/perihel/templates/config.yaml` and enter your entities.
3. Add `install/configuration.yaml.snippet` to your `configuration.yaml` (merge with existing `frontend:`/`lovelace:` blocks).
4. Restart Home Assistant – "Perihel" appears in the sidebar.

`lang: auto` follows your HA profile language. Modules switch off with `enabled: false`.
Lite mode (no animations/blur) turns on automatically on Echo Show; force with `?lite=1`.

MIT © Tobi · Let-IT-Worxx
