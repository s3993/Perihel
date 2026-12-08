<p align="center"><img src="custom_components/perihel/www/perihel-banner.svg" alt="Perihel" width="720"></p>

<p align="center"><b>Glass Dashboards für Home Assistant</b> · by Let-IT-Worxx</p>

---

**Perihel** ist ein komplettes Dashboard-Paket im dunklen Glas-Look mit Orange-Akzenten:
animierte Energieflüsse, Begrüßung mit Anwesenheit, Hinweis-Chips, Link-Kacheln für jeden
Bereich deines Hauses – auf Deutsch und Englisch.

Perihel ist eine **HACS-Integration**: Sie legt alle Dashboards und das Theme selbst an. Deine Sensoren
trägst du in der Oberfläche ein (**Einstellungen → Geräte & Dienste → Perihel → Konfigurieren**) –
oder wie bisher in einer einzigen Datei, der `config.yaml`. Updates kommen über HACS.

> 🇬🇧 English below.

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

## Was drin ist (v1.0)

| Teil | Inhalt |
|---|---|
| Startseite | Kopfzeile, Hinweis-Chips, Störungsbanner, Energiefluss (PV, Akku, Netz, Haus, E-Auto), 14 Bereichs-Kacheln |
| Energie | Übersicht, Photovoltaik, Speicher, Netz, Verbraucher, Statistik (30 Tage / 12 Monate), Kosten |
| E-Auto | Übersicht (Wallbox live, Fahrzeug-Draufsicht mit Türen/Fenstern/Reifen, Aktionen, Ladelimit, Karte), Laden (Verlauf, letzte Ladung, Gesamt) und Statistik (Kilometer, Laden & Kosten pro Monat mit Vorjahresvergleich) – alles über `ev:` in der Config |
| 13 weitere Dashboards | Heizung, Thermostate & Technik, Lampen, Küche, Medien, Anwesenheit, Batterien, Netzwerk, Saugroboter, Heizöl, Garten, Wetter, Einstellungen |
| Animierte Karten | Akku mit Flüssigkeit und Backup-Reserve, PV-Module mit Sonne und Strings, Strommast mit Phasen, Verbraucher-Haus mit Gruppen, Kosten live/Verlauf/Aufteilung, Monatskalender, Server-Kosten, Öltank und Zisterne, Heizungs-Haus mit Räumen, Heizkessel, Thermostate, Wetter jetzt/Stunden/Tage, Netzwerk-Geräte, Einstellungen – jede Karte blendet sich aus, solange ihre Entitäten fehlen |
| Aufteilung | wie die Let-IT-Worxx-Originale: drei Spalten, animierte Karte links, Abschnitte rechts daneben und darunter, Verlauf unten |
| Kacheln aus der Config | Großgeräte mit Fortschrittsring, Restzeit, Fertig-um, Leistung, Kosten und Tür, Steckdosen mit kWh/€ heute (Schloss, Laufzeit, Temperatur-Alarm), Summen-Kacheln, Räume mit Soll-Temperatur ±, Lampen/Schalter zum Antippen, Player mit Play/Weiter, Steckdosen mit Kosten, Geräte mit Fortschritt, Aktionen, Personen, Server online/offline |
| Perihel-Diagramme | Verläufe direkt aus der HA-Historie und Balken aus der Langzeitstatistik – kein apexcharts nötig |
| Theme „Perihel“ | Glas-Karten, heller Morgenhimmel oder Sternenhimmel als Hintergrund – oder dein eigenes Bild, passende Farben für HA-eigene Seiten |
| `perihel.js` | Sprachen DE/EN, Hilfsfunktionen, **Lite-Modus** für Echo Show & alte Tablets |

## Voraussetzungen

- Home Assistant **2024.11** oder neuer und [HACS](https://hacs.xyz)
- Über HACS → Frontend: [button-card](https://github.com/custom-cards/button-card) (getestet mit 4.x bis 7.x),
  [layout-card](https://github.com/thomasloven/lovelace-layout-card) und [Bubble Card](https://github.com/Clooos/Bubble-Card) (für die Detail-Popups)

## Installation

1. **HACS → ⋮ (oben rechts) → Benutzerdefinierte Repositories** → `https://github.com/s3993/Perihel`, Typ **Integration** → Hinzufügen.
2. In HACS nach **Perihel** suchen → **Herunterladen** → Home Assistant **neu starten**.
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Perihel.**
   Perihel legt jetzt die Dashboards an – „Perihel“ und „Energie“ erscheinen in der Seitenleiste.
4. **Einstellungen → Geräte & Dienste → Perihel → Konfigurieren** und deine Sensoren eintragen
   (Allgemein & Hintergrund, Personen, Energie, Preise, E-Auto, Heizöl, Zisterne, Heizung, Lampen, Küche, Medien,
   Saugroboter, Netzwerk, Batterien, Kacheln je Seite). Jeder Bereich wird beim Absenden sofort gespeichert,
   die Dashboards laden sich von selbst neu. Zum Schluss **„✔ Fertig“**.
5. **Helfer für die Preise anlegen** – siehe nächster Abschnitt.

Die Einstellungen landen in `/config/perihel/templates/config.yaml` (Sicherung der vorherigen Version:
`/config/perihel/config.yaml.bak`). Feinheiten wie mehrere Abschnitte pro Seite, Kachel-Optionen
(Preise, Faktoren, Warnschwellen) oder Verbrauchergruppen kannst du dort weiterhin von Hand eintragen –
die Oberfläche lässt sie beim Speichern stehen. Alle Schlüssel mit Erklärung: `/config/perihel/config.example.yaml`.

### Umstieg von der alten Installation (Dateien + configuration.yaml)

Deine `config.yaml` bleibt, wo sie ist, und wird übernommen. Vor dem Einrichten der Integration aus der
`configuration.yaml` entfernen: die `perihel-…`-Einträge unter `lovelace: dashboards:` und
`/local/perihel/perihel.js` unter `frontend: extra_module_url:`. Löschen kannst du außerdem
`/config/www/perihel/`, `/config/themes/perihel.yaml`, `/config/perihel_update.py` und
`/config/packages/perihel_update.yaml`. Danach Home Assistant neu starten.

## Helfer anlegen

Perihel rechnet Kosten, Ersparnis und Vergütung mit deinen Preisen. Dafür brauchst du ein paar
**Helfer**, die du einmal anlegst und dann jederzeit im Dashboard „Einstellungen“ ändern kannst.

| Helfer | Entitäts-ID (Vorschlag) | Einstellungen | Wofür | Nötig? |
|---|---|---|---|---|
| Strompreis | `input_number.strompreis` | 0 – 1, Schritt 0,001, Einheit `€/kWh` | Stromkosten, Ersparnis durch PV, Steckdosen-Kosten | empfohlen¹ |
| Einspeisevergütung | `input_number.einspeiseverguetung` | 0 – 0,5, Schritt 0,0001, Einheit `€/kWh` | Vergütung, Vorteil gesamt | empfohlen¹ |
| Heizölpreis | `input_number.heizoelpreis` | 0 – 3, Schritt 0,01, Einheit `€/L` | Wert des Tankinhalts, Volltanken | nur mit Öltank |
| Wasserpreis | `input_number.wasserpreis` | 0 – 10, Schritt 0,01, Einheit `€/m³` | Wert des Zisternenvorrats | nur mit Zisterne |

¹ Ohne diese Helfer rechnet Perihel mit 0,30 €/kWh Strompreis und 0,08 €/kWh Vergütung.

Die Entitäts-IDs trägst du in deiner `config.yaml` unter `prices:` ein. Andere Namen sind kein
Problem – Hauptsache, die ID in der Config stimmt.

### So legst du einen Helfer an (in der Oberfläche)

1. **Einstellungen → Geräte & Dienste → Helfer** öffnen.
2. Unten rechts **„Helfer erstellen“** → **„Zahlenwert“** (englisch *Number*) wählen.
3. Name eintragen, z. B. `Strompreis` – daraus wird automatisch `input_number.strompreis`.
4. Minimum, Maximum, Schrittweite und Maßeinheit wie in der Tabelle eintragen.
   Als Anzeigemodus **„Eingabefeld“** wählen (genauer als ein Schieberegler).
5. **Erstellen** – dann den Helfer anklicken und deinen aktuellen Preis eintragen.

### Oder per YAML (in die configuration.yaml)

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

### Tageszähler, falls dein Wechselrichter keine liefert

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

### Optional: Störungsbanner der Solaranlage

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

## Seiten einrichten

Jede Seite zeigt oben einen Kopfbereich mit Kennzahlen – der kommt automatisch aus den Modulen
deiner Config. Darunter stehen **Abschnitte mit Kacheln**, die du in der `config.yaml` unter
`pages:` festlegst:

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
  lights:
    - title: Wohnzimmer
      icon: mdi:sofa
      items: [light.decke, light.stehlampe]   # antippen = an/aus
  presence:
    - { title: Familie, icon: mdi:account-group, auto: people }
```

Die Art der Kachel erkennt Perihel selbst (Licht, Raum, Player, Aktion, Wert …). Alle
Möglichkeiten – Steckdosen mit Kosten, Geräte mit Fortschritt, Server online/offline,
Preisumrechnung – stehen kommentiert in `config.example.yaml`.

### Animierte Karten

Die animierten Karten (Akku, PV, Netz, Verbraucher, Kosten, Statistik, Öltank, Zisterne, Heizung,
Thermostate, Wetter, Netzwerk, Einstellungen) nehmen ihre Werte aus den Blöcken `energy:`, `oil:`,
`cistern:`, `heating:`, `prices:` und `ev:`. Was nicht eingetragen ist, blendet die jeweilige Karte aus.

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

Beispiele für alle Schlüssel stehen kommentiert in `config.example.yaml`.

## Aktualisieren

HACS meldet neue Versionen von selbst (Einstellungen → Aktualisierungen). Aktualisieren → Home Assistant neu starten – fertig.
**Deine `config.yaml` wird dabei nie überschrieben.** Eigene Änderungen an anderen Dateien unter `/config/perihel/`
werden ersetzt; nicht mehr benötigte Dateien wandern nach `/config/perihel/_alt/`.

## Bedienung

- **Sprache:** `lang: auto` nimmt die Sprache deines HA-Profils; `de` oder `en` erzwingt sie.
- **Module abschalten:** `enabled: false` – die Kachel verschwindet.
- **Kachel-Ziele:** unter `dashboards:` – leerer Wert blendet die Kachel aus.
- **Kacheln:** antippen schaltet bzw. öffnet die Details; bei Schaltern öffnet ein langer Druck
  (Rechtsklick) die Details.
- **Lite-Modus:** wird auf Echo Show automatisch aktiv. Erzwingen per URL `?lite=1`, aus mit `?lite=0`.
- **Seitenleiste:** welche Dashboards links erscheinen, stellst du unter Konfigurieren → Allgemein ein.
- **Hintergrund:** unter Konfigurieren → Allgemein oder in der `config.yaml` unter `background:` –
  `preset: tag` (heller Morgenhimmel, Standard) oder `preset: nacht` (Sternenhimmel).
  **Eigenes Bild:** Datei nach `/config/www/` kopieren (z. B. `/config/www/mein_haus.jpg`) und
  `image: /local/mein_haus.jpg` eintragen. Mit `dim: 0 … 0.9` stellst du ein, wie stark es abgedunkelt wird
  (bei hellen Fotos 0.4–0.6, damit die Schrift gut lesbar bleibt). Seite neu laden – fertig.

## Lizenz

MIT © Tobi · Let-IT-Worxx

---

## 🇬🇧 English

**Perihel** is a complete dark-glass dashboard package with orange accents: animated energy flow,
greeting with presence, alert chips and link tiles for every area of your home – in English and German.
Perihel is a **HACS integration**: it creates all dashboards and the theme by itself. Enter your sensors in the UI
(**Settings → Devices & services → Perihel → Configure**) or in a single file, `config.yaml`. Updates come through HACS.

<p align="center"><img src="docs/screenshots/start-en.jpg" alt="Perihel start page" width="100%"></p>
<p align="center"><img src="docs/screenshots/energie-en.jpg" alt="Perihel energy overview" width="100%"></p>

**Included:** home page, energy (overview, solar, storage, grid, consumers, statistics, costs) and
14 more dashboards: heating, thermostats & tech, lights, kitchen, media, presence, batteries,
network, EV, robot vacuum, heating oil, garden, weather, settings. Screenshots of all pages are in the German section above.

**Requirements:** Home Assistant 2024.11+, HACS, and button-card, layout-card and Bubble Card (HACS → Frontend).

**Install:**
1. HACS → ⋮ → Custom repositories → `https://github.com/s3993/Perihel`, type **Integration**.
2. Download **Perihel** in HACS and restart Home Assistant.
3. Settings → Devices & services → Add integration → **Perihel**. "Perihel" and "Energie" appear in the sidebar.
4. Settings → Devices & services → Perihel → **Configure** and enter your sensors. Each section is saved immediately; finish with "✔ Done".

Settings are stored in `/config/perihel/templates/config.yaml` (fine-tuning like several sections per page or tile options can still be done by hand there – the UI keeps them).
Coming from the old file-based installation: remove the `perihel-…` dashboards and `/local/perihel/perihel.js` from `configuration.yaml` first; your `config.yaml` is kept.

**Helpers:** Perihel calculates costs with your prices. Create these under
**Settings → Devices & services → Helpers → Create helper → Number** (display mode *input field*)
and put their IDs under `prices:` in your config:

| Helper | Suggested ID | Settings | Needed? |
|---|---|---|---|
| Power price | `input_number.strompreis` | 0 – 1, step 0.001, `€/kWh` | recommended (default 0.30) |
| Feed-in tariff | `input_number.einspeiseverguetung` | 0 – 0.5, step 0.0001, `€/kWh` | recommended (default 0.08) |
| Heating oil price | `input_number.heizoelpreis` | 0 – 3, step 0.01, `€/L` | only with oil tank |
| Water price | `input_number.wasserpreis` | 0 – 10, step 0.01, `€/m³` | only with cistern |

The YAML version is shown in the German section. If your inverter has no daily kWh counters, create an
**Integral (Riemann sum)** helper (W → kWh total) and a **Utility meter** helper with a **daily** reset cycle.
Bar charts use Home Assistant's long-term statistics (works with any sensor that has a `state_class`).

**Pages:** every page has a header with key figures calculated from your config, followed by sections of tiles you define under
`pages:` in `config.yaml` (rooms, lights, players, plugs, appliances, actions, people, servers …).
All options are documented in `config.example.yaml`.

**Animated cards** (battery, solar, grid, consumers, costs, calendar, oil tank, cistern, heating house, boiler, thermostats, weather, network, settings) read the same config blocks
(`energy:`, `oil:`, `cistern:`, `heating:`, `prices:`, `ev:`) and hide themselves until their entities are set. Consumer groups are built automatically from
`pages → energy_consumers` unless you set `energy.consumer_groups`. Their labels are currently German.

**Updating:** HACS shows new versions; update and restart Home Assistant. Your `config.yaml` is never overwritten.

`lang: auto` follows your HA profile language. Modules switch off with `enabled: false`.
Lite mode (no animations/blur) turns on automatically on Echo Show; force with `?lite=1`.
**Background:** set `background:` in `config.yaml` – `preset: tag` (bright dawn sky, default) or `nacht` (starry night), or your own picture: copy it to `/config/www/` and set `image: /local/your_picture.jpg`, `dim: 0 … 0.9`.

MIT © Tobi · Let-IT-Worxx
