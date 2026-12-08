#!/usr/bin/env python3
"""Erzeugt aus bundle/config.example.yaml das Formular-Schema (options_schema.json) und die
Übersetzungen (strings.json, translations/de.json, translations/en.json) der Perihel-Integration."""
import json, re
from pathlib import Path

import yaml

root = Path(__file__).resolve().parent.parent
C = root / 'custom_components/perihel'
src = (C / 'bundle/config.example.yaml').read_text(encoding='utf-8')
V = yaml.safe_load(src)['perihel_config']['variables']

# Kommentare je Schlüssel einsammeln (Zeilenkommentar, sonst Kommentarzeilen direkt darüber)
com, pending, sec = {}, [], None
for line in src.splitlines()[2:]:
    m = re.match(r'^( *)#\s?(.*)$', line)
    if m:
        t = m.group(2).strip()
        if t and not t.startswith('---') and not t.startswith('- ') and not re.match(r'^[a-z_]+:', t):
            pending.append(t)
        continue
    m = re.match(r'^( *)([a-zA-Z0-9_]+):(.*)$', line)
    if not m:
        pending = []
        continue
    ind, key, rest = len(m.group(1)), m.group(2), m.group(3)
    c = re.search(r'\s+#\s+(.*)$', rest)
    txt = c.group(1).strip() if c else ' '.join(pending[-2:])
    if ind == 4:
        sec = key
        com[(None, key)] = txt
    elif ind == 6 and sec:
        com[(sec, key)] = txt
    pending = []

TEXT = {'inverter_name', 'name', 'prefix', 'image', 'subtitle', 'pattern', 'exclude', 'match', 'rack_group', 'timezone',
        'problem_messages', 'level_unit'}
SKIP = {('energy', 'consumer_groups'), ('heating', 'rooms'), ('heating', 'thermostats')}
ENT = re.compile(r'^([a-z_]+)\.[a-z0-9_]+$')


def kind(sec, key, val):
    if key in ('appliance_names',):
        return {'k': 'texts'}
    if isinstance(val, bool):
        return {'k': 'bool'}
    if isinstance(val, (int, float)):
        return {'k': 'number'}
    if isinstance(val, list):
        doms = sorted({ENT.match(x).group(1) for x in val if isinstance(x, str) and ENT.match(x)})
        return {'k': 'entities', 'domain': doms}
    if key in TEXT or (isinstance(val, str) and val and not ENT.match(val)):
        return {'k': 'text'}
    m = ENT.match(val or '')
    return {'k': 'entity', 'domain': [m.group(1)] if m else []}


STEPS = [('energy', 'Energie', 'Energy'), ('prices', 'Preise', 'Prices'), ('ev', 'E-Auto & Wallbox', 'EV & wallbox'),
         ('oil', 'Heizöl', 'Heating oil'), ('cistern', 'Zisterne', 'Cistern'), ('heating', 'Heizung', 'Heating'),
         ('lights', 'Lampen', 'Lights'), ('kitchen', 'Küche', 'Kitchen'), ('media', 'Medien', 'Media'),
         ('vacuum', 'Saugroboter', 'Vacuum'), ('network', 'Netzwerk', 'Network'), ('batteries', 'Batterien', 'Batteries'),
         ('windows', 'Fenster', 'Windows'), ('printer', 'Drucker', 'Printer')]
schema = {'general': [
    {'key': 'lang', 'path': ['lang'], 'k': 'select', 'options': ['auto', 'de', 'en']},
    {'key': 'timezone', 'path': ['timezone'], 'k': 'text'},
    {'key': 'weather', 'path': ['weather'], 'k': 'entity', 'domain': ['weather']},
    {'key': 'weather_warnings', 'path': ['weather_warnings'], 'k': 'entities', 'domain': ['binary_sensor']},
    {'key': 'background_preset', 'path': ['background', 'preset'], 'k': 'select', 'options': ['tag', 'nacht']},
    {'key': 'background_image', 'path': ['background', 'image'], 'k': 'text'},
    {'key': 'background_dim', 'path': ['background', 'dim'], 'k': 'text'},
]}
for s, _, _ in STEPS:
    schema[s] = [dict(key=k, path=[s, k], **kind(s, k, v)) for k, v in V[s].items() if (s, k) not in SKIP]
PAGES = list(V['pages'].keys()) + [p for p in ('energy_storage', 'energy_stats', 'energy_costs') if p not in V['pages']]
schema['pages'] = [{'key': p, 'path': ['pages', p], 'k': 'page'} for p in PAGES]
(C / 'options_schema.json').write_text(json.dumps(schema, ensure_ascii=False, indent=1), encoding='utf-8')

GEN_DE = {'lang': 'Sprache', 'timezone': 'Zeitzone', 'weather': 'Wetter-Entität', 'weather_warnings': 'Unwetterwarnungen',
          'background_preset': 'Hintergrund', 'background_image': 'Eigenes Hintergrundbild (/local/…)', 'background_dim': 'Abdunkeln (0 … 0.9, leer = automatisch)',
          'sidebar': 'In der Seitenleiste anzeigen'}
GEN_EN = {'lang': 'Language', 'timezone': 'Time zone', 'weather': 'Weather entity', 'weather_warnings': 'Weather warnings',
          'background_preset': 'Background', 'background_image': 'Own background image (/local/…)', 'background_dim': 'Dim (0 … 0.9, empty = automatic)',
          'sidebar': 'Show in sidebar'}
PAGE_DE = {'heating': 'Heizung', 'sensors': 'Sensoren', 'lights': 'Lampen', 'kitchen': 'Küche', 'media': 'Medien', 'presence': 'Anwesenheit',
           'batteries': 'Batterien', 'network': 'Netzwerk', 'vacuum': 'Saugroboter', 'ev': 'E-Auto', 'oil': 'Heizöl', 'garden': 'Garten',
           'settings': 'Einstellungen', 'energy_pv': 'Energie · PV', 'energy_grid': 'Energie · Netz', 'energy_consumers': 'Energie · Verbraucher',
           'energy_storage': 'Energie · Speicher', 'energy_stats': 'Energie · Statistik', 'energy_costs': 'Energie · Kosten'}
PAGE_EN = {'heating': 'Heating', 'sensors': 'Sensors', 'lights': 'Lights', 'kitchen': 'Kitchen', 'media': 'Media', 'presence': 'Presence',
           'batteries': 'Batteries', 'network': 'Network', 'vacuum': 'Vacuum', 'ev': 'EV', 'oil': 'Heating oil', 'garden': 'Garden',
           'settings': 'Settings', 'energy_pv': 'Energy · Solar', 'energy_grid': 'Energy · Grid', 'energy_consumers': 'Energy · Consumers',
           'energy_storage': 'Energy · Storage', 'energy_stats': 'Energy · Statistics', 'energy_costs': 'Energy · Costs'}


def human(k):
    return k.replace('_', ' ').capitalize()


DE_FIX = {'enabled': 'Bereich anzeigen', 'name': 'Name', 'percent': 'Füllstand %', 'liters': 'Inhalt in L', 'days_left': 'Reicht noch (Tage)',
          'level': 'Füllhöhe', 'battery_charge_power': 'Akku-Ladeleistung', 'battery_discharge_power': 'Akku-Entladeleistung', 'entity': 'Entität',
          'battery': 'Akku', 'status': 'Status', 'area': 'Gereinigte Fläche', 'upload': 'Upload', 'download': 'Download', 'wan': 'Internet',
          'players': 'Player', 'entities': 'Entitäten', 'subtitle': 'Untertitel', 'temperatures': 'Raumtemperaturen', 'valves': 'Ventil-Öffnungen',
          'toner': 'Toner', 'match': 'Suchbegriff Fenster', 'pattern': 'Muster Batterie-Sensoren', 'exclude': 'Ausnahmen'}


def label_de(sec, k):
    if k in DE_FIX:
        return DE_FIX[k] + f' ({k})'
    t = com.get((sec, k), '')
    if t.lower().startswith(('leer', 'optional')):
        t = ''
    t = re.split(r' · | – |\(|;', t)[0].strip().rstrip(':')
    return (t[:60] if 2 < len(t) < 70 else human(k)) + f' ({k})'


def build(lang):
    de = lang == 'de'
    menu = {'general': 'Allgemein & Hintergrund' if de else 'General & background', 'people': 'Personen' if de else 'People'}
    menu.update({s: (a if de else b) for s, a, b in STEPS})
    menu['pages'] = 'Kacheln je Seite' if de else 'Tiles per page'
    menu['finish'] = '✔ Fertig' if de else '✔ Done'
    steps = {'init': {'title': 'Perihel', 'description': 'Was möchtest du einstellen? Jeder Bereich wird beim Absenden sofort gespeichert, zum Schluss auf „Fertig“. Änderungen werden in /config/perihel/templates/config.yaml gespeichert (Sicherung: /config/perihel/config.yaml.bak).' if de else
                      'What do you want to set up? Each section is saved immediately; finish with “Done”. Changes are saved to /config/perihel/templates/config.yaml (backup: /config/perihel/config.yaml.bak).', 'menu_options': menu}}
    g = {'title': menu['general'], 'data': {f['key']: (GEN_DE if de else GEN_EN)[f['key']] for f in schema['general']}, 'data_description': {}}
    g['data']['sidebar'] = (GEN_DE if de else GEN_EN)['sidebar']
    g['data_description']['background_image'] = 'Datei nach /config/www/ kopieren, z. B. /config/www/haus.jpg → /local/haus.jpg' if de else 'Copy the file to /config/www/, e.g. /config/www/house.jpg → /local/house.jpg'
    steps['general'] = g
    pdata, pdesc = {}, {}
    for i in range(1, 7):
        pdata[f'p{i}_name'] = (f'Person {i} – Name' if de else f'Person {i} – name')
        pdata[f'p{i}_color'] = (f'Person {i} – Farbe (#rrggbb)' if de else f'Person {i} – colour (#rrggbb)')
        pdata[f'p{i}_trackers'] = (f'Person {i} – Tracker' if de else f'Person {i} – trackers')
    steps['people'] = {'title': menu['people'], 'description': 'Mehrere Tracker pro Person sind möglich (App, WLAN/Router, Uhr). Leerer Name = Person entfernen.' if de else
                       'Several trackers per person are possible (app, Wi-Fi/router, watch). Empty name = remove person.', 'data': pdata}
    for s, a, b in STEPS:
        steps[s] = {'title': menu[s], 'description': 'Leere Felder blenden die passende Anzeige aus.' if de else 'Empty fields hide the related display.',
                    'data': {f['key']: (label_de(s, f['key']) if de else human(f['key'])) for f in schema[s]},
                    'data_description': {f['key']: com[(s, f['key'])] for f in schema[s] if com.get((s, f['key']))}}
    steps['pages'] = {'title': menu['pages'], 'description': 'Welche Entitäten auf welcher Seite als Kachel erscheinen. Die Art der Kachel wird automatisch erkannt. '
                      'Bestehende Abschnitte und Kachel-Optionen aus der config.yaml bleiben erhalten; neue Entitäten kommen in den letzten Abschnitt.' if de else
                      'Which entities appear as tiles on which page. The tile kind is detected automatically. Existing sections and tile options are kept; new entities go into the last section.',
                      'data': {p['key']: (PAGE_DE if de else PAGE_EN)[p['key']] for p in schema['pages']}}
    return {
        'config': {'step': {'user': {'title': 'Perihel', 'description':
            'Perihel legt seine Dashboards und das Theme selbst an. Danach unter **Konfigurieren** deine Sensoren eintragen. Voraussetzung: button-card (HACS) ist installiert.' if de else
            'Perihel creates its dashboards and theme by itself. Afterwards enter your sensors under **Configure**. Requires button-card (HACS).'}},
                   'abort': {'single_instance_allowed': 'Perihel ist schon eingerichtet.' if de else 'Perihel is already set up.'}},
        'options': {'step': steps},
    }


(C / 'translations').mkdir(exist_ok=True)
for lang in ('de', 'en'):
    (C / 'translations' / f'{lang}.json').write_text(json.dumps(build(lang), ensure_ascii=False, indent=2), encoding='utf-8')
(C / 'strings.json').write_text(json.dumps(build('en'), ensure_ascii=False, indent=2), encoding='utf-8')
print('Schritte:', {k: len(v) for k, v in schema.items()})
