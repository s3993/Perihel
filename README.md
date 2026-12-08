<p align="center"><img src="custom_components/perihel/www/perihel-banner.svg" alt="Perihel" width="720"></p>

<p align="center"><b>Glass Dashboards für Home Assistant</b> · by <a href="https://www.let-it-worxx.de">Let-IT-Worxx</a></p>

<p align="center">
  <img src="https://img.shields.io/badge/HACS-Integration-41BDF5" alt="HACS Integration">
  <img src="https://img.shields.io/badge/Home%20Assistant-2024.11%2B-blue" alt="Home Assistant 2024.11+">
  <img src="https://img.shields.io/badge/Sprachen-DE%20%C2%B7%20EN-orange" alt="Deutsch und Englisch">
</p>

---

**Perihel** ist ein komplettes Dashboard-Paket für Home Assistant im dunklen Glas-Look mit Orange-Akzenten:
animierter Energiefluss, Akku, PV, Netz, Verbraucher, Kosten, E-Auto, Heizung, Heizöl, Wetter und mehr –
auf Deutsch und Englisch.

Perihel ist eine **HACS-Integration**. Sie richtet alle 16 Dashboards, das Theme und alles Nötige
selbst ein. Deine Sensoren wählst du bequem in der Oberfläche aus – YAML ist nicht nötig.

> 🇬🇧 English version below.

## Inhalt

- [Vorschau](#vorschau)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Einrichten](#einrichten)
- [Die Einstellungen im Überblick](#die-einstellungen-im-überblick)
- [Preise und Helfer](#preise-und-helfer)
- [Für Fortgeschrittene: die config.yaml](#für-fortgeschrittene-die-configyaml)
- [Bedienung](#bedienung)
- [Aktualisieren](#aktualisieren)
- [Umstieg von der alten Installation](#umstieg-von-der-alten-installation)
- [Entfernen](#entfernen)
- [Fehlersuche](#fehlersuche)
- [English](#-english)

## Vorschau

> Beispieldaten an einem Wintertag um 14:20 Uhr.

### Startseite
<p align="center"><img src="docs/screenshots/start-de.jpg" alt="Perihel Startseite" width="100%"></p>

### Energie
<p align="center"><img src="docs/screenshots/energie-de.jpg" alt="Energie – Übersicht" width="100%"></p>

<table>
<tr>
<td width="50%"><b>Photovoltaik</b><br><img src="docs/screenshots/energie-pv.jpg" alt="Energie – Photovoltaik"></td>
<td width="50%"><b>Speicher</b><br><img src="docs/screenshots/energie-speicher.jpg" alt="Energie – Speicher"></td>
</tr>
<tr>
<td><b>Netz</b><br><img src="docs/screenshots/energie-netz.jpg" alt="Energie – Netz"></td>
<td><b>Verbraucher</b><br><img src="docs/screenshots/energie-verbraucher.jpg" alt="Energie – Verbraucher"></td>
</tr>
<tr>
<td><b>Statistik</b><br><img src="docs/screenshots/energie-statistik.jpg" alt="Energie – Statistik"></td>
<td><b>Kosten</b><br><img src="docs/screenshots/energie-kosten.jpg" alt="Energie – Kosten"></td>
</tr>
</table>

### Alle weiteren Dashboards

<table>
<tr>
<td width="50%"><b>Heizung</b><br><img src="docs/screenshots/heizung.jpg" alt="Heizung"></td>
<td width="50%"><b>Thermostate &amp; Technik</b><br><img src="docs/screenshots/sensoren.jpg" alt="Sensoren"></td>
</tr>
<tr>
<td><b>Lampen</b><br><img src="docs/screenshots/lampen.jpg" alt="Lampen"></td>
<td><b>Küche</b><br><img src="docs/screenshots/kueche.jpg" alt="Küche"></td>
</tr>
<tr>
<td><b>Medien</b><br><img src="docs/screenshots/medien.jpg" alt="Medien"></td>
<td><b>Anwesenheit</b><br><img src="docs/screenshots/anwesenheit.jpg" alt="Anwesenheit"></td>
</tr>
<tr>
<td><b>Batterien</b><br><img src="docs/screenshots/batterien.jpg" alt="Batterien"></td>
<td><b>Netzwerk &amp; Server</b><br><img src="docs/screenshots/netzwerk.jpg" alt="Netzwerk"></td>
</tr>
<tr>
<td><b>E-Auto</b> (Übersicht · Laden · Statistik)<br><img src="docs/screenshots/eauto.jpg" alt="E-Auto"></td>
<td><b>Saugroboter</b><br><img src="docs/screenshots/sauger.jpg" alt="Saugroboter"></td>
</tr>
<tr>
<td><b>Heizöl</b><br><img src="docs/screenshots/oel.jpg" alt="Heizöl"></td>
<td><b>Garten &amp; Zisterne</b><br><img src="docs/screenshots/garten.jpg" alt="Garten"></td>
</tr>
<tr>
<td><b>Wetter</b><br><img src="docs/screenshots/wetter.jpg" alt="Wetter"></td>
<td><b>Einstellungen</b><br><img src="docs/screenshots/einstellungen.jpg" alt="Einstellungen"></td>
</tr>
</table>

### Auf dem Handy
<p align="center">
  <img src="docs/screenshots/start-mobile.jpg" alt="Startseite mobil" width="260">
  &nbsp;
  <img src="docs/screenshots/energie-mobile.jpg" alt="Energie mobil" width="260">
  &nbsp;
  <img src="docs/screenshots/heizung-mobile.jpg" alt="Heizung mobil" width="260">
</p>

## Voraussetzungen

| Was | Wofür |
|---|---|
| **Home Assistant 2024.11** oder neuer | |
| **[HACS](https://hacs.xyz)** | Installation und Updates |
| **[button-card](https://github.com/custom-cards/button-card)** (HACS → Frontend) | alle Perihel-Karten – **Pflicht** (getestet mit 4.x bis 7.x) |
| [layout-card](https://github.com/thomasloven/lovelace-layout-card) (HACS → Frontend) | einige Seitenlayouts |
| [Bubble Card](https://github.com/Clooos/Bubble-Card) (HACS → Frontend) | Detail-Popups |

Fehlt die button-card, zeigt Perihel nach dem Start eine Benachrichtigung.

## Installation

1. **HACS** öffnen → oben rechts **⋮ → Benutzerdefinierte Repositories**.
2. Repository: `https://github.com/s3993/Perihel` · Typ: **Integration** → **Hinzufügen**.
3. In HACS nach **Perihel** suchen → **Herunterladen**.
4. **Home Assistant neu starten** (Einstellungen → System → ⋮ → Neu starten).
5. **Einstellungen → Geräte & Dienste → Integration hinzufügen** → **Perihel** suchen → **Absenden**.

Fertig: In der Seitenleiste erscheinen **„Perihel“** und **„Energie“**. Alle anderen Seiten erreichst du über
die Kacheln und die Navigationsleiste – welche Dashboards zusätzlich links stehen sollen, stellst du in den
Einstellungen ein.

> Direkt nach der Installation sind die Dashboards noch leer, weil Perihel deine Sensoren noch nicht kennt.
> Das erledigst du im nächsten Schritt.

## Einrichten

**Einstellungen → Geräte & Dienste → Perihel → Konfigurieren**

Es öffnet sich ein Menü mit allen Bereichen. Du wählst einen Bereich, trägst deine Sensoren ein und klickst
**Absenden** – der Bereich ist sofort gespeichert, du landest wieder im Menü und die Dashboards laden sich von
selbst neu. Wenn du durch bist: **„✔ Fertig“**.

Tipps:
- In jedem Feld kannst du tippen, um zu suchen – z. B. „pv“ oder „akku“.
- **Leere Felder blenden die passende Anzeige aus.** Du musst also nicht alles ausfüllen – fang mit Energie an
  und ergänze den Rest nach und nach.
- Jedes Feld hat eine kurze Erklärung darunter. Welche Entität die richtige ist, siehst du unter
  **Entwicklerwerkzeuge → Zustände**.
- Ganze Bereiche (Heizöl, Zisterne, Heizung, Lampen …) schaltest du mit **„Bereich anzeigen“** ein oder aus.

## Die Einstellungen im Überblick

| Bereich | Was du dort einstellst |
|---|---|
| **Allgemein & Hintergrund** | Sprache (automatisch / Deutsch / Englisch), Wetter-Entität, Unwetterwarnungen, Hintergrund (heller Morgenhimmel, Sternenhimmel oder eigenes Foto), Abdunkeln, **welche Dashboards in der Seitenleiste stehen** |
| **Personen** | bis zu 6 Personen mit Name, Farbe und einem oder mehreren Trackern (Handy-App, WLAN/Router, Uhr). Perihel nimmt den zuletzt aktualisierten Tracker, Router-Tracker haben Vorrang. Leerer Name = Person entfernen |
| **Energie** | PV-Leistung, Hausverbrauch, Netz, Akku (Leistung, Ladestand, Kapazität, Backup-Reserve), Tages- und Gesamtzähler, Phasen L1–L3, PV-Strings, Solarprognose, Störungsmelder |
| **Preise** | Strompreis, Einspeisevergütung, Heizöl- und Wasserpreis (siehe [Preise und Helfer](#preise-und-helfer)) |
| **E-Auto & Wallbox** | Ladestand, Reichweite, Ladeleistung, Stecker, Schloss, Standort, Ladelimit, Wallbox-Zähler, Phasen, Knöpfe (Aktualisieren, Orten, Laden starten …) |
| **Heizöl** | Füllstand %, Inhalt, Tankgröße, Füllhöhe, Verbrauch 24 h / 7 / 30 Tage, Warnung „knapp“ |
| **Zisterne** | Füllstand, Füllhöhe, Inhalt, Warnung |
| **Heizung** | Raumtemperaturen und Ventil-Öffnungen für Heizungs-Haus, Heizkessel und Thermostate |
| **Lampen · Küche · Medien** | Lampen, Großgeräte (Spülmaschine, Backofen …), Gefrierschrank, Media-Player |
| **Saugroboter · Netzwerk · Batterien · Fenster · Drucker** | Roboter, Internet-Status und Bandbreite, Erkennung von Gerätebatterien und Fenstern, Toner |
| **Kacheln je Seite** | welche Entitäten auf welcher Seite als Kachel erscheinen (Heizung, Lampen, Küche, Medien, Anwesenheit, Netzwerk, Energie-Unterseiten …). Die Art der Kachel erkennt Perihel selbst: Licht und Schalter zum Antippen, Räume mit Soll-Temperatur, Player mit Play/Weiter, Steckdosen mit kWh und €, Geräte mit Fortschrittsring, Server online/offline |

### Animierte Karten

Die animierten Karten erscheinen von selbst, sobald ihre Sensoren eingetragen sind:

| Karte | Braucht | Optional |
|---|---|---|
| Akku | `energy.battery_soc` | `battery_energy`, `battery_capacity`, `battery_reserve`, `battery_min_soc`, `battery_backup_mode` |
| PV | `energy.pv_power` | `strings` (bis 3), `forecast_power_now`, `forecast_today`, `inverter_name` |
| Netz | `energy.grid_power` | `phases`, Monats-/Jahreskacheln über `grid_import_total` / `grid_export_total` und `ev.wb_energy_total` |
| Verbraucher, Kosten, Server-Kosten | `energy.house_power` bzw. `consumption_total` | `consumer_groups` – leer = automatisch aus `pages → energy_consumers` (jeder Abschnitt eine Gruppe, jede Steckdose ein Gerät) |
| Öltank / Zisterne | `oil.percent` / `cistern.percent` | `liters`, `level`, `level_factor`, `low` |
| Heizkessel | `oil.use_24h` oder `oil.percent` | `use_7d`, `use_30d`, `use_day`, `heating.valves` |
| Heizungs-Haus | Räume mit `climate`-Entität unter `pages → heating` | `heating.rooms` mit `floor: eg` / `og` |
| Thermostate | `heating.valves` | `heating.thermostats` mit Namen und Temperatur |
| Wetter | `weather` | Solarprognose aus `energy.forecast_today` / `forecast_tomorrow` |

## Preise und Helfer

Perihel rechnet Kosten, Ersparnis und Vergütung mit deinen Preisen. Dafür legst du einmal ein paar **Helfer** an
und wählst sie unter **Konfigurieren → Preise** aus. Ändern kannst du die Preise danach jederzeit im Dashboard
„Einstellungen“.

| Helfer | Vorschlag für den Namen | Einstellungen | Nötig? |
|---|---|---|---|
| Strompreis | `Strompreis` | 0 – 1, Schritt 0,001, Einheit `€/kWh` | empfohlen¹ |
| Einspeisevergütung | `Einspeiseverguetung` | 0 – 0,5, Schritt 0,0001, Einheit `€/kWh` | empfohlen¹ |
| Heizölpreis | `Heizoelpreis` | 0 – 3, Schritt 0,01, Einheit `€/L` | nur mit Öltank |
| Wasserpreis | `Wasserpreis` | 0 – 10, Schritt 0,01, Einheit `€/m³` | nur mit Zisterne |

¹ Ohne diese Helfer rechnet Perihel mit 0,30 €/kWh Strompreis und 0,08 €/kWh Vergütung.

#### So legst du einen Helfer an (in der Oberfläche)

1. **Einstellungen → Geräte & Dienste → Helfer** öffnen.
2. Unten rechts **„Helfer erstellen“** → **„Zahlenwert“** (englisch *Number*) wählen.
3. Name eintragen, z. B. `Strompreis` – daraus wird automatisch `input_number.strompreis`.
4. Minimum, Maximum, Schrittweite und Maßeinheit wie in der Tabelle eintragen.
   Als Anzeigemodus **„Eingabefeld“** wählen (genauer als ein Schieberegler).
5. **Erstellen** – dann den Helfer anklicken und deinen aktuellen Preis eintragen.

#### Oder per YAML (in die configuration.yaml)

```yaml
input_number:
  strompreis:
    name: Strompreis
    min: 0
    max: 1
    step: 0.001
    unit_of_measurement: "€/kWh"
    mode: box
    icon: mdi:currency-eur
  einspeiseverguetung:
    name: Einspeisevergütung
    min: 0
    max: 0.5
    step: 0.0001
    unit_of_measurement: "€/kWh"
    mode: box
    icon: mdi:cash-plus
  heizoelpreis:          # nur mit Öltank
    name: Heizölpreis
    min: 0
    max: 3
    step: 0.01
    unit_of_measurement: "€/L"
    mode: box
  wasserpreis:           # nur mit Zisterne
    name: Wasserpreis
    min: 0
    max: 10
    step: 0.01
    unit_of_measurement: "€/m³"
    mode: box
```

Danach **Entwicklerwerkzeuge → YAML → Eingabe-Zahlen neu laden** (oder HA neu starten).

#### Tageszähler, falls dein Wechselrichter keine liefert

Die Energie-Seiten brauchen Tageswerte in kWh (PV heute, Netzbezug heute, Einspeisung heute …).
Die meisten Wechselrichter-Integrationen bringen diese mit. Fehlen sie, legst du sie als Helfer an:

1. **Nur Leistung in W vorhanden?** → Helfer **„Integral (Riemann-Summe)“** anlegen:
   Eingangssensor = dein Leistungssensor, Methode *Links*, metrisches Präfix *k (Kilo)*,
   Zeiteinheit *Stunden*. Ergebnis: ein Gesamtzähler in kWh.
2. **Gesamtzähler in kWh vorhanden?** → Helfer **„Verbrauchszähler“** (*Utility Meter*) anlegen:
   Eingangssensor = der Gesamtzähler, Zurücksetzungszyklus **täglich**.
   Diesen Tageszähler trägst du dann in der Config ein (z. B. `grid_import_today`).

Für die Balkendiagramme (Statistik, Kosten, letzte 30 Tage) nutzt Perihel die
**Langzeitstatistik** von Home Assistant. Das klappt mit allen Zählern, die eine
`state_class` haben – Verbrauchszähler und Wechselrichter-Zähler haben sie automatisch.

#### Optional: Störungsbanner der Solaranlage

Das Banner erscheint, wenn der in `energy.problem` eingetragene `binary_sensor` an ist.
Er kann die Attribute `stufe` (`hinweis` oder `fehler`) und `meldungen` (Liste) haben.
Ein einfaches Beispiel als Template-Sensor:

```yaml
template:
  - binary_sensor:
      - name: Solaranlage Problem
        unique_id: solaranlage_problem
        state: "{{ states('sensor.wechselrichter_status') not in ['Run', 'Standby'] }}"
        attributes:
          stufe: "fehler"
          meldungen: "{{ [states('sensor.wechselrichter_status')] }}"
```

## Für Fortgeschrittene: die config.yaml

Alles, was du in der Oberfläche einstellst, speichert Perihel in **`/config/perihel/templates/config.yaml`**.
Du kannst diese Datei auch direkt bearbeiten (z. B. mit dem File Editor oder Studio Code Server) – beide Wege
funktionieren nebeneinander.

Nur in der Datei gehen:
- **mehrere Abschnitte pro Seite** mit eigener Überschrift und eigenem Symbol,
- **Kachel-Optionen** wie Name, Symbol, Farbe, Preisumrechnung (`price: power`), Faktor, Einheit, Warnschwellen,
  Steckdosen mit Schloss/Laufzeit/Temperatur-Alarm, Summen-Kacheln (`type: sum`), breite Kacheln (`wide: true`),
- **Verbrauchergruppen** (`energy.consumer_groups`), **Räume fürs Heizungs-Haus** (`heating.rooms`) und
  **Thermostate mit Namen** (`heating.thermostats`).

Die Oberfläche lässt all das beim Speichern stehen. Neu ausgewählte Kacheln kommen in den letzten Abschnitt der Seite.

Beispiel:

```yaml
pages:
  heating:
    - title: Wohnbereich
      icon: mdi:sofa
      items:
        - entity: climate.wohnzimmer       # Raum mit Soll-Temperatur − / +
          name: Wohnzimmer
          temp: sensor.wohnzimmer_temperatur
          valves: [sensor.wohnzimmer_ventil]
          windows: [binary_sensor.wohnzimmer_fenster]
  energy_consumers:
    - title: Küche
      icon: mdi:silverware-fork-knife
      items:
        - { entity: sensor.spuelmaschine_status, type: appliance, name: Geschirrspüler,
            progress: sensor.spuelmaschine_fortschritt, end: sensor.spuelmaschine_ende,
            power: sensor.steckdose_spueler_leistung, today: sensor.steckdose_spueler_heute, door: binary_sensor.spuelmaschine_tuer }
        - { entity: sensor.kaffee_leistung, type: plug, name: Kaffeemaschine, today: sensor.kaffee_heute, switch: switch.kaffee }
```

Alle Schlüssel mit Erklärung stehen in **`/config/perihel/config.example.yaml`**.

Gut zu wissen:
- Beim Speichern über die Oberfläche wird die Datei neu geschrieben – **Kommentare darin gehen verloren**.
  Die vorherige Fassung liegt jeweils als `/config/perihel/config.yaml.bak`.
- Nach einer Änderung von Hand im Dashboard **⋮ → Aktualisieren** wählen (Home Assistant merkt sich die
  Dashboards sonst eine Weile).

## Bedienung

- **Kacheln antippen** schaltet bzw. öffnet die Details. Bei Schaltern öffnet langes Drücken (Rechtsklick) die Details.
- **Navigationsleiste** oben auf jeder Seite – das Perihel-Logo führt zur Startseite.
- **Sprache:** „automatisch“ nimmt die Sprache deines HA-Profils.
- **Hintergrund:** unter Konfigurieren → Allgemein. Eigenes Foto: Datei nach `/config/www/` kopieren
  (z. B. `/config/www/mein_haus.jpg`) und als `/local/mein_haus.jpg` eintragen. „Abdunkeln“ 0 … 0.9 –
  bei hellen Fotos 0.4–0.6, damit die Schrift gut lesbar bleibt.
- **Lite-Modus** für Echo Show und ältere Tablets (ohne Animationen und Unschärfe): schaltet sich auf dem Echo Show
  selbst ein. Erzwingen mit `?lite=1` am Ende der Adresse, ausschalten mit `?lite=0`.
- **Theme:** Die Dashboards nutzen automatisch das Theme „Perihel“. Wer es auch für die übrigen HA-Seiten möchte:
  Profil → Design → „Perihel“.

## Aktualisieren

HACS meldet neue Versionen von selbst unter **Einstellungen → Aktualisierungen**.
**Aktualisieren → Home Assistant neu starten** – fertig.

- **Deine Einstellungen (`config.yaml`) werden nie überschrieben.**
- Die übrigen Dateien unter `/config/perihel/` gehören Perihel und werden bei jedem Start auf den neuen Stand gebracht.
  Nicht mehr benötigte Dateien wandern nach `/config/perihel/_alt/` und können gelöscht werden.

## Umstieg von der alten Installation

Wer Perihel früher von Hand (Dateien + `configuration.yaml`) installiert hat:

1. In der **`configuration.yaml`** entfernen:
   - unter `lovelace: dashboards:` alle Einträge `perihel-…`,
   - unter `frontend: extra_module_url:` die Zeile `/local/perihel/perihel.js`.
2. Löschen: `/config/www/perihel/`, `/config/themes/perihel.yaml`, `/config/perihel_update.py`,
   `/config/packages/perihel_update.yaml`.
3. **Deine `/config/perihel/templates/config.yaml` bleibt** – die Integration übernimmt sie.
4. Perihel über HACS installieren wie oben beschrieben.

Sind die alten Dashboard-Einträge noch da, meldet Perihel das per Benachrichtigung und überspringt diese Seiten.

## Entfernen

1. **Einstellungen → Geräte & Dienste → Perihel → ⋮ → Löschen** – Dashboards und Theme verschwinden.
2. In **HACS → Perihel → ⋮ → Entfernen**.
3. Optional den Ordner `/config/perihel/` löschen (enthält deine Einstellungen).
4. Home Assistant neu starten.

## Fehlersuche

| Problem | Lösung |
|---|---|
| Karten zeigen „Custom element doesn't exist: button-card“ | button-card über HACS → Frontend installieren und die Seite neu laden (Strg+F5) |
| Benachrichtigung „Diese Dashboard-Adressen gibt es schon“ | alte `perihel-…`-Einträge aus der `configuration.yaml` entfernen (siehe [Umstieg](#umstieg-von-der-alten-installation)) und neu starten |
| Eine Karte fehlt | ihre Sensoren sind noch nicht eingetragen oder der Bereich ist ausgeschaltet – Konfigurieren öffnen |
| Werte sind „nicht verfügbar“ | Entität unter Entwicklerwerkzeuge → Zustände prüfen; falsche Entität in der Oberfläche neu auswählen |
| Änderung erscheint nicht | im Dashboard ⋮ → Aktualisieren, im Browser Strg+F5; auf dem Echo Show die Seite neu öffnen |
| Kosten stimmen nicht | Preise unter Konfigurieren → Preise prüfen; Tageszähler müssen kWh liefern |
| Balkendiagramme bleiben leer | der Sensor braucht eine `state_class` (Langzeitstatistik) – siehe [Tageszähler](#tageszähler-falls-dein-wechselrichter-keine-liefert) |

Fehler und Wünsche gern als [Issue auf GitHub](https://github.com/s3993/Perihel/issues).

## Lizenz

MIT © Tobi · [Let-IT-Worxx](https://www.let-it-worxx.de)

---

## 🇬🇧 English

**Perihel** is a complete dark-glass dashboard package for Home Assistant with orange accents: animated energy flow,
battery, solar, grid, consumers, costs, EV, heating, heating oil, weather and more – in English and German.
It is a **HACS integration** that sets up all 16 dashboards, the theme and everything else by itself. You pick your
sensors in the UI – no YAML needed.

<p align="center"><img src="docs/screenshots/start-en.jpg" alt="Perihel start page" width="100%"></p>
<p align="center"><img src="docs/screenshots/energie-en.jpg" alt="Perihel energy overview" width="100%"></p>

### Requirements
Home Assistant 2024.11+, [HACS](https://hacs.xyz), and from HACS → Frontend: **button-card** (required),
layout-card and Bubble Card.

### Installation
1. HACS → **⋮ → Custom repositories** → `https://github.com/s3993/Perihel`, type **Integration** → Add.
2. Search for **Perihel** in HACS → **Download**.
3. **Restart** Home Assistant.
4. **Settings → Devices & services → Add integration → Perihel.** "Perihel" and "Energie" appear in the sidebar.

### Setup
**Settings → Devices & services → Perihel → Configure.** A menu lists all sections (General & background, People,
Energy, Prices, EV & wallbox, Heating oil, Cistern, Heating, Lights, Kitchen, Media, Vacuum, Network, Batteries,
Windows, Printer, Tiles per page). Pick your entities and press **Submit** – each section is saved immediately and the
dashboards reload by themselves. Finish with **"✔ Done"**. Empty fields simply hide the related display.

**Prices:** create number helpers (Settings → Devices & services → Helpers → Create helper → Number, display mode
*input field*) for power price (€/kWh), feed-in tariff (€/kWh) and optionally heating oil (€/L) and water (€/m³),
then select them under Configure → Prices. Without them Perihel uses 0.30 €/kWh and 0.08 €/kWh.

### Advanced
Everything is stored in `/config/perihel/templates/config.yaml`, which you can also edit by hand – for several
sections per page, tile options (name, icon, price conversion, factor, warnings, `type: sum`, `wide: true`), consumer
groups, heating rooms and named thermostats. The UI keeps these when saving (comments are lost; a backup is written
to `/config/perihel/config.yaml.bak`). All keys are documented in `/config/perihel/config.example.yaml`.

### Updating
HACS shows new versions under Settings → Updates. Update and restart Home Assistant. Your `config.yaml` is never overwritten.

### Coming from the old manual installation
Remove the `perihel-…` dashboards and `/local/perihel/perihel.js` from `configuration.yaml`, delete `/config/www/perihel/`,
`/config/themes/perihel.yaml`, `/config/perihel_update.py` and `/config/packages/perihel_update.yaml`, keep your
`config.yaml`, then install via HACS.

### Removing
Settings → Devices & services → Perihel → ⋮ → Delete, then remove it in HACS, optionally delete `/config/perihel/`, restart.

MIT © Tobi · [Let-IT-Worxx](https://www.let-it-worxx.de)
