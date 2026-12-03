#!/usr/bin/env python3
"""Erzeugt die Perihel-Dashboards (perihel/dashboards/*.yaml) und die Energie-Unterseiten.
Die Startseite und die Energie-Übersicht sind von Hand gebaut und bleiben unverändert."""
import pathlib, yaml

root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'perihel/dashboards'

class Lit(str): pass
yaml.add_representer(Lit, lambda d, s: d.represent_scalar('tag:yaml.org,2002:str', s, style='|'))
def js(s): return Lit(s.strip('\n')) if '\n' in s else s

NAV = [
    ('start', 'mdi:home-variant', 'start'), ('energy', 'mdi:solar-power-variant', 'energy'), ('ev', 'mdi:car-electric', 'ev'),
    ('oil', 'mdi:oil', 'oil'), ('garden', 'mdi:flower', 'garden'), ('network', 'mdi:router-network', 'network'),
    ('heating', 'mdi:radiator', 'heating'), ('sensors', 'mdi:thermometer-lines', 'sensors'), ('lights', 'mdi:lightbulb-group', 'lights'),
    ('kitchen', 'mdi:silverware-fork-knife', 'kitchen'), ('media', 'mdi:play-circle', 'media'), ('presence', 'mdi:home-account', 'presence'),
    ('batteries', 'mdi:battery-heart-variant', 'batteries'), ('vacuum', 'mdi:robot-vacuum', 'vacuum'), ('weather', 'mdi:weather-partly-cloudy', 'weather'),
    ('settings', 'mdi:cog', 'settings'),
]
ENAV = [
    ('start', 'mdi:home-variant', 'start'), ('overview', 'mdi:home-lightning-bolt', 'energy'), ('pv', 'mdi:solar-power-variant', 'energy_pv'),
    ('storage', 'mdi:home-battery', 'energy_storage'), ('grid', 'mdi:transmission-tower', 'energy_grid'), ('consumers', 'mdi:power-plug', 'energy_consumers'),
    ('ev', 'mdi:car-electric', 'ev'), ('statistics', 'mdi:chart-bar', 'energy_stats'), ('costs', 'mdi:cash-multiple', 'energy_costs'), ('settings', 'mdi:cog', 'settings'),
]
BC = 'custom:button-card'

def navbar(cur, items=NAV, compact=True):
    return {'type': BC, 'template': 'pl_navbar', 'grid_options': {'columns': 'full'},
            'variables': {'cur': cur, 'compact': compact, 'items': [{'key': k, 'icon': i, 'link': l} for k, i, l in items]}}

def card(t, v=None, **kw):
    c = {'type': BC, 'template': t, 'grid_options': {'columns': 'full'}}
    c.update(kw)
    if v: c['variables'] = v
    return c

def chart(title_key, series, _span=2, **v):
    d = {'title_key': title_key, 'series': js(series)}; d.update(v)
    c = card('pl_chart', d); c['_span'] = _span
    return c

def bars(title_key, series, _span=2, **v):
    d = {'title_key': title_key, 'series': js(series)}; d.update(v)
    c = card('pl_bars', d); c['_span'] = _span
    return c

def view(title, path, icon, cur, page, charts=(), nav=NAV, extra_top=(), compact=True):
    sec = [{'type': 'grid', 'column_span': 4, 'cards': [navbar(cur, nav, compact), card('pl_problem'), card('pl_hero', {'page': page}), *extra_top]}]
    sec.append({'type': 'grid', 'column_span': 4, 'cards': [card('pl_page', {'page': page})]})
    for c in charts:
        span = c.pop('_span', 2)
        sec.append({'type': 'grid', 'column_span': span, 'cards': [c]})
    v = {'title': title, 'path': path, 'icon': icon, 'type': 'sections', 'max_columns': 4, 'theme': 'Perihel', 'sections': sec}
    if nav is ENAV:  # Energie-Unterseiten: keine doppelten HA-Reiter oben, stattdessen Zurück-Pfeil
        v['subview'] = True
        v['back_path'] = '/perihel-energie/uebersicht'
    return v

def dash(fname, title, views):
    head = f"""# ============================================================================
#  PERIHEL – {title}  ·  by Let-IT-Worxx  ·  MIT
#  Erzeugt mit tools/gen_dashboards.py. Inhalte kommen aus
#  /config/perihel/templates/config.yaml (pages, Module, energy …).
# ============================================================================
button_card_templates: !include_dir_merge_named ../templates

"""
    body = yaml.dump({'views': views}, sort_keys=False, allow_unicode=True, width=1000, default_flow_style=False)
    (out / fname).write_text(head + body)

def S(*rows):
    return '[[[ ' + rows[0] + ' ]]]' if len(rows) == 1 else '[[[\n' + '\n'.join(rows) + '\n]]]'

# --------------------------------------------------------------------------- Seiten
temps = S("const H = variables.heating || {}, C = ['#ff9d2e','#42cfff','#3dffb5','#b89aff','#ff5e7a','#ffd36b','#2ee6e6','#ff7a3d'];",
          "return (H.temperatures || []).slice(0, 8).map((id, i) => ({ id, color: C[i % C.length], mode: 'raw' }));")
valves = S("const H = variables.heating || {};",
           "return (H.valves || []).slice(0, 8).map((id, i) => ({ id, color: ['#ff7a3d','#ff9d2e','#ffb547','#ff5e7a','#ffd36b','#ff8a1f','#ffaa14','#ff4b3a'][i % 8], mode: 'raw' }));")
dash('heizung.yaml', 'Heizung', [view('Heizung', 'heizung', 'mdi:radiator', 'heating', 'heating', [
    chart('temperatures', temps, hours=24, unit='°C', zero=False, fill=False, decimals=1, height=240),
    chart('valves_active', valves, hours=24, unit='%', min=0, max=100, decimals=0, height=240, fill=False)])])
dash('sensoren.yaml', 'Thermostate & Technik', [view('Sensoren', 'sensoren', 'mdi:thermometer-lines', 'sensors', 'sensors')])
dash('lampen.yaml', 'Lampen', [view('Lampen', 'lampen', 'mdi:lightbulb-group', 'lights', 'lights')])
dash('kueche.yaml', 'Küche', [view('Küche', 'kueche', 'mdi:silverware-fork-knife', 'kitchen', 'kitchen', [
    chart('temperatures', S("const K = variables.kitchen || {}; return [{ id: K.freezer_temp, key: 'freezer', color: '#8fdcff', mode: 'raw' }, { id: K.room_temp, key: 'kitchen_temp', color: '#ff9d2e', mode: 'raw' }].filter((s) => s.id);"),
          hours=24, unit='°C', zero=False, fill=False, height=220),
    chart('power', S("const K = variables.kitchen || {}; return K.power ? [{ id: K.power, color: '#42cfff', mode: 'raw' }] : [];"), unit='W', decimals=0, height=220)])])
dash('medien.yaml', 'Medien', [view('Medien', 'medien', 'mdi:play-circle', 'media', 'media')])
dash('anwesenheit.yaml', 'Anwesenheit', [view('Anwesenheit', 'anwesenheit', 'mdi:home-account', 'presence', 'presence')])
dash('batterien.yaml', 'Batterien', [view('Batterien', 'batterien', 'mdi:battery-heart-variant', 'batteries', 'batteries')])
dash('netzwerk.yaml', 'Netzwerk', [view('Netzwerk', 'netzwerk', 'mdi:router-network', 'network', 'network', [
    chart('history', S("const N = variables.network || {}; return [{ id: N.download, key: 'download', color: '#2fa8ff', mode: 'raw' }, { id: N.upload, key: 'upload', color: '#b89aff', mode: 'raw' }].filter((s) => s.id);"),
          hours=24, unit='kB/s', decimals=0, height=220, _span=4)])])
dash('sauger.yaml', 'Saugroboter', [view('Saugroboter', 'sauger', 'mdi:robot-vacuum', 'vacuum', 'vacuum', [
    chart('battery', S("const V = variables.vacuum || {}; return V.battery ? [{ id: V.battery, key: 'battery', color: '#2ee6e6', mode: 'raw' }] : [];"),
          hours=48, unit='%', min=0, max=100, decimals=0, height=200, _span=4)])])
dash('eauto.yaml', 'E-Auto', [view('E-Auto', 'eauto', 'mdi:car-electric', 'ev', 'ev', [
    chart('soc_48h', S("const E = variables.ev || {}; return [{ id: E.soc_alt || E.soc, key: 'soc', color: '#2ee6e6', mode: 'raw' }].filter((s) => s.id);"),
          hours=48, unit='%', min=0, max=100, decimals=0, height=220),
    chart('charge_power', S("const E = variables.ev || {}; return E.charger_power ? [{ id: E.charger_power, key: 'wallbox', color: '#3dffb5' }] : [];"), height=220),
    bars('last_30d', S("const E = variables.ev || {}; return E.energy_today ? [{ id: E.energy_today, key: 'charged_today', color: '#2ee6e6' }] : [];"), days=30, _span=4)])])
dash('oel.yaml', 'Heizöl', [view('Heizöl', 'oel', 'mdi:oil', 'oil', 'oil', [
    chart('fill_level', S("const O = variables.oil || {}; return O.liters ? [{ id: O.liters, key: 'fill_level', color: '#ff9d2e', mode: 'raw' }] : [];"),
          hours=720, group=360, unit='L', zero=False, decimals=0, height=220, live=False, _span=4)])])
dash('garten.yaml', 'Garten & Zisterne', [view('Garten', 'garten', 'mdi:flower', 'garden', 'garden', [
    chart('fill_level', S("const C = variables.cistern || {}; return C.liters || C.percent ? [{ id: C.liters || C.percent, key: 'fill_level', color: '#42cfff', mode: 'raw' }] : [];"),
          hours=168, group=60, unit='', zero=False, decimals=0, height=220, live=False, _span=4)],
    extra_top=[card('pl_weather', {'mode': 'days'})])])
dash('wetter.yaml', 'Wetter', [{'title': 'Wetter', 'path': 'wetter', 'icon': 'mdi:weather-partly-cloudy', 'type': 'sections', 'max_columns': 4, 'theme': 'Perihel',
    'sections': [{'type': 'grid', 'column_span': 4, 'cards': [navbar('weather'), card('pl_problem'), card('pl_weather', {'mode': 'all'})]},
                 {'type': 'grid', 'column_span': 4, 'cards': [card('pl_page', {'page': 'weather'})]}]}])
dash('einstellungen.yaml', 'Einstellungen', [view('Einstellungen', 'einstellungen', 'mdi:cog', 'settings', 'settings')])

# --------------------------------------------------------------------------- Energie-Unterseiten
E = "const E = variables.energy || {};"
sub = [
    view('Photovoltaik', 'pv', 'mdi:solar-power-variant', 'pv', 'energy_pv', [
        chart('pv_generation', S(E, "return [{ id: E.pv_power, key: 'pv_generation', color: '#ffb547' }, E.forecast_power_now ? { id: E.forecast_power_now, key: 'forecast', color: '#ffd36b' } : null].filter((s) => s && s.id);"), height=260),
        chart('strings_today', S(E, "const C = ['#ffb547','#ff9d2e','#ff7a3d','#ffd36b','#ff5e3a','#ffc070']; return (E.strings || []).map((id, i) => ({ id, name: 'String ' + (i + 1), color: C[i % 6] }));"), unit='W', decimals=0, height=260),
        bars('last_30d', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ffb547' }].filter((s) => s.id);"), days=30),
        bars('last_12m', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ff9d2e' }].filter((s) => s.id);"), months=12),
    ], nav=ENAV, compact=False),
    view('Speicher', 'speicher', 'mdi:home-battery', 'storage', 'energy_storage', [
        chart('soc_48h', S(E, "return [{ id: E.battery_soc, key: 'soc', color: '#3dffb5', mode: 'raw' }].filter((s) => s.id);"), hours=48, unit='%', min=0, max=100, decimals=0, height=240),
        chart('power', S(E, "return E.battery_power ? [{ id: E.battery_power, key: 'bat_chg_short', color: '#3dffb5', mode: 'neg' }, { id: E.battery_power, key: 'bat_dis_short', color: '#ffaa14', mode: 'pos', invert: true }]",
                          "  : [{ id: E.battery_charge_power, key: 'bat_chg_short', color: '#3dffb5' }, { id: E.battery_discharge_power, key: 'bat_dis_short', color: '#ffaa14', invert: true }].filter((s) => s.id);"), height=240),
        bars('last_30d', S(E, "return [{ id: E.battery_charged_today, key: 'bat_charged', color: '#3dffb5' }, { id: E.battery_discharged_today, key: 'bat_discharged', color: '#ffaa14' }].filter((s) => s.id);"), days=30, _span=4),
    ], nav=ENAV, compact=False),
    view('Netz', 'netz', 'mdi:transmission-tower', 'grid', 'energy_grid', [
        chart('power', S(E, "return [E.import_power ? { id: E.import_power, key: 'grid_import', color: '#b46bff' } : { id: E.grid_power, key: 'grid_import', color: '#b46bff', mode: 'pos' },",
                         "  E.export_power ? { id: E.export_power, key: 'grid_export', color: '#b89aff', invert: true } : { id: E.grid_power, key: 'grid_export', color: '#b89aff', mode: 'neg', invert: true }].filter((s) => s.id);"), height=240),
        chart('phases', S(E, "return (E.phases || []).map((id, i) => ({ id, name: 'L' + (i + 1), color: ['#d9c8ff','#b46bff','#42cfff'][i % 3], mode: 'raw' }));"), unit='W', decimals=0, height=240),
        bars('last_30d', S(E, "return [{ id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), days=30),
        bars('last_12m', S(E, "return [{ id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), months=12),
    ], nav=ENAV, compact=False),
    view('Verbraucher', 'verbraucher', 'mdi:power-plug', 'consumers', 'energy_consumers', [
        chart('house_consumption', S(E, "return [{ id: E.house_power, key: 'house_short', color: '#42cfff' }].filter((s) => s.id);"), height=240, _span=4),
    ], nav=ENAV, compact=False),
    view('Statistik', 'statistik', 'mdi:chart-bar', 'statistics', 'energy_stats', [
        bars('last_30d', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ffb547' }, { id: E.house_today || E.consumption_today, key: 'consumption', color: '#42cfff' },",
                            "  { id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), days=30, height=260, _span=4),
        bars('last_12m', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ffb547' }, { id: E.house_today || E.consumption_today, key: 'consumption', color: '#42cfff' },",
                            "  { id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), months=12, height=260, _span=4),
    ], nav=ENAV, compact=False),
    view('Kosten', 'kosten', 'mdi:cash-multiple', 'costs', 'energy_costs', [
        bars('last_30d', S(E, "return [{ id: E.grid_import_today, key: 'bill', color: '#b46bff', price: 'power' }, { id: E.grid_export_today, key: 'revenue', color: '#3dffb5', price: 'feed_in' }].filter((s) => s.id);"), days=30, unit='€', decimals=2),
        bars('last_12m', S(E, "return [{ id: E.grid_import_today, key: 'bill', color: '#b46bff', price: 'power' }, { id: E.grid_export_today, key: 'revenue', color: '#3dffb5', price: 'feed_in' }].filter((s) => s.id);"), months=12, unit='€', decimals=0),
    ], nav=ENAV, compact=False),
]
en = out / 'energie.yaml'
txt = en.read_text()
MARK = '  # === Unterseiten (erzeugt mit tools/gen_dashboards.py) ==='
if MARK in txt: txt = txt[:txt.index(MARK)].rstrip() + '\n'
body = yaml.dump(sub, sort_keys=False, allow_unicode=True, width=1000, default_flow_style=False)
body = '\n'.join(('  ' + l) if l else l for l in body.splitlines())
en.write_text(txt.rstrip() + '\n\n' + MARK + '\n' + body + '\n')
print('ok')
