#!/usr/bin/env python3
"""Erzeugt die Perihel-Dashboards (perihel/dashboards/*.yaml) und die Energie-Unterseiten.
Die Startseite und die Energie-Übersicht sind von Hand gebaut und bleiben unverändert."""
import pathlib, yaml

root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'custom_components/perihel/bundle/dashboards'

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

def head(de, en, icon):
    return {'type': BC, 'template': 'pl_head', 'icon': icon, 'grid_options': {'columns': 'full'}, 'variables': {'title': {'de': de, 'en': en}}}

def pslice(page, a=0, b=None, cols=2, skip_title=False):
    v = {'page': page, 'from': a, 'cols': cols}
    if b is not None: v['to'] = b
    if skip_title: v['skip_title'] = True
    return card('pl_page', v)

# Aufteilung wie in den Let-IT-Worxx-Originaldashboards (max. 3 Spalten).
#  ('H', Breite, Titel de, Titel en, Icon, [Karten])      Überschrift + Karten (A0/A1 … = animierte Karten der Seite, SPLIT:a:b = Netz-Kacheln)
#  ('P', Breite, von, bis[, Spalten])                     Abschnitte aus pages:<seite> (von/bis = Abschnitts-Nummern)
#  ('HP', Breite, Titel de, Titel en, Icon, A?, von, bis) Überschrift + animierte Karte + erster Abschnitt ohne eigenen Titel
#  ('C', Breite, Titel de, Titel en, Icon)                Diagramme der Seite
LAY = {
 'energy_pv': [('H', 2, 'Solar live', 'Solar live', 'mdi:solar-power-variant', ['A0']), ('P', 1, 0, 1), ('P', 2, 1, None), ('C', 3, 'Verlauf', 'History', 'mdi:chart-line')],
 'energy_storage': [('HP', 1, 'Batterie', 'Battery', 'mdi:home-battery', 'A0', 0, 1), ('P', 1, 1, 2), ('P', 1, 2, None), ('C', 3, 'Verlauf', 'History', 'mdi:chart-line')],
 'energy_grid': [('H', 2, 'Netz live', 'Grid live', 'mdi:transmission-tower', ['A0']), ('P', 1, 0, 1), ('PH', 2, 'Energie', 'Energy', 'mdi:lightning-bolt', 'SPLIT:0:4', 1, 2),
                 ('C', 3, 'Verlauf', 'History', 'mdi:chart-line'), ('H', 3, 'Statistik', 'Statistics', 'mdi:chart-box-outline', ['SPLIT:4:8'])],
 'energy_consumers': [('H', 2, 'Verbraucher live', 'Consumers live', 'mdi:home-lightning-bolt', ['A0']), ('P', 1, 0, 3), ('P', 1, 3, 6), ('P', 2, 6, None), ('C', 3, 'Auswertung', 'Analysis', 'mdi:chart-line')],
 'energy_stats': [('H', 2, 'Monat im Überblick', 'Month overview', 'mdi:calendar-month', ['A0']), ('P', 1, 0, None), ('C', 3, 'Energiebilanz', 'Energy balance', 'mdi:chart-bar'),
                  ('H', 3, 'Serverschrank', 'Server rack', 'mdi:server-network', ['A1'])],
 'energy_costs': [('H', 3, 'Kosten live', 'Costs live', 'mdi:cash-clock', ['A0']), ('H', 3, 'Kosten im Verlauf', 'Costs over time', 'mdi:chart-areaspline', ['A1']),
                  ('H', 3, 'Kosten je Verbraucher', 'Costs per consumer', 'mdi:chart-donut', ['A2']), ('P', 3, 0, None), ('C', 3, 'Abrechnung', 'Billing', 'mdi:receipt-text-outline')],
 'heating': [('H', 2, 'Wärme im Haus', 'Heat in the house', 'mdi:home-thermometer', ['A0']), ('P', 1, 0, 1), ('H', 2, 'Heizkessel', 'Boiler', 'mdi:water-boiler', ['A1']),
             ('P', 1, 1, 2), ('P', 1, 2, 3), ('P', 1, 3, 4), ('P', 1, 4, 5), ('P', 1, 5, None), ('C', 2, 'Verlauf', 'History', 'mdi:chart-line')],
 'sensors': [('H', 3, 'Heizkörper live', 'Radiators live', 'mdi:radiator', ['A0']), ('P', 1, 0, 1), ('P', 1, 1, None), ('C', 2, 'Verlauf', 'History', 'mdi:chart-line')],
 'kitchen': [('P', 1, 0, 1), ('P', 1, 1, None), ('C', 2, 'Auswertung', 'Analysis', 'mdi:chart-line')],
 'lights': [('P', 1, 0, 2), ('P', 1, 2, 6), ('P', 1, 6, None)],
 'media': [('P', 1, 0, 1), ('P', 1, 1, 2), ('P', 1, 2, None)],
 'presence': [('P', 1, 0, 1), ('P', 2, 1, None, 3)],
 'batteries': [('P', 3, 0, None, 4)],
 'network': [('P', 1, 0, 1), ('P', 2, 1, 2, 4), ('P', 1, 2, 3), ('P', 1, 3, 4), ('P', 1, 4, None), ('C', 3, 'Verlauf', 'History', 'mdi:chart-line'),
             ('H', 3, 'Alle Netzwerkteilnehmer', 'All network devices', 'mdi:lan', ['A0'])],
 'vacuum': [('P', 1, 0, 1), ('P', 1, 1, 2), ('P', 1, 2, None), ('C', 3, 'Verlauf', 'History', 'mdi:chart-line')],
 'oil': [('H', 1, 'Öltank', 'Oil tank', 'mdi:oil', ['A0']), ('P', 1, 0, 1), ('P', 1, 1, None), ('C', 3, 'Verlauf', 'History', 'mdi:chart-line')],
 'garden': [('H', 1, 'Zisterne', 'Cistern', 'mdi:water', ['A0']), ('H', 1, 'Wetter', 'Weather', 'mdi:weather-partly-cloudy', ['X0']), ('P', 1, 0, None), ('C', 3, 'Verlauf', 'History', 'mdi:chart-line')],
 'settings': [('H', 3, '', '', '', ['A0']), ('P', 1, 0, 3), ('P', 1, 3, 5), ('P', 1, 5, None)],
}

def view(title, path, icon, cur, page, charts=(), nav=NAV, extra_top=(), compact=True, anim=(), tiles=()):
    top = {'type': 'grid', 'column_span': 3, 'cards': [navbar(cur, nav, compact), card('pl_problem')]}
    sec = [top]
    def pick(x):
        if isinstance(x, dict): return [x]
        if x.startswith('A'): return [anim[int(x[1:])]] if int(x[1:]) < len(anim) else []
        if x.startswith('X'): return [extra_top[int(x[1:])]]
        if x.startswith('SPLIT:'): a, b = map(int, x.split(':')[1:]); return SPLIT[a:b]
        return []
    for e in LAY.get(page, [('P', 3, 0, None, 4)]):
        k = e[0]
        if k == 'H':
            cs = [c for x in e[5] for c in pick(x)]
            if not cs: continue
            sec.append({'type': 'grid', 'column_span': e[1], 'cards': ([head(e[2], e[3], e[4])] if e[2] else []) + cs})
        elif k in ('HP', 'PH'):
            ps = [pslice(page, e[6], e[7], skip_title=True)]
            sec.append({'type': 'grid', 'column_span': e[1], 'cards': [head(e[2], e[3], e[4]), *(ps + pick(e[5]) if k == 'PH' else pick(e[5]) + ps)]})
        elif k == 'P':
            sec.append({'type': 'grid', 'column_span': e[1], 'cards': [pslice(page, e[2], e[3], e[4] if len(e) > 4 else 2)]})
        elif k == 'C' and charts:
            cs = []
            for c in charts:
                c = dict(c); c.pop('_span', None)
                if e[1] >= 2 and len(charts) > 1: c['grid_options'] = {'columns': 6}
                cs.append(c)
            sec.append({'type': 'grid', 'column_span': e[1], 'cards': [head(e[2], e[3], e[4])] + cs})
    v = {'title': title, 'path': path, 'icon': icon, 'type': 'sections', 'max_columns': 3, 'theme': 'Perihel', 'sections': sec}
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

# Animierte Karten (perihel/templates/anim.yaml)
def tank(sec, c1, c2):
    g = lambda k: "[[[ return (variables.%s || {}).%s ]]]" % (sec, k)
    return card('pa_tank', {'pct': g('percent'), 'liter': g('liters'), 'level': g('level'), 'warn': g('low'),
                            'level_factor': "[[[ return Number((variables.%s || {}).level_factor) || 1 ]]]" % sec,
                            'level_unit': "[[[ return (variables.%s || {}).level_unit || 'cm' ]]]" % sec, 'c1': c1, 'c2': c2})
TANK_OIL = tank('oil', '#ffb547', '#8a3a05')
TANK_CIS = tank('cistern', '#42cfff', '#0b3a7a')
SPLIT_N = {'month': ('Monat', 'month', 'mdi:calendar-month'), 'year': ('Jahr', 'year', 'mdi:calendar'), 'd30': ('30 Tage', '30 days', 'mdi:calendar-range'), 'd365': ('365 Tage', '365 days', 'mdi:calendar-clock')}
def split(m, p):
    de, en, ic = SPLIT_N[p]
    a, b = ('Bezug', 'Import') if m == 'bezug' else ('Einspeisung', 'Export')
    c = card('pa_bezug_split', {'mode': m, 'period': p})
    c.update(name="[[[ return PH.loc(variables.lang) === 'de-DE' ? '%s %s' : '%s %s' ]]]" % (a, de, b, en), icon=ic,
             tap_action={'action': 'none'}, grid_options={'columns': 6})
    return c
SPLIT = [split(m, p) for p in ('month', 'year', 'd30', 'd365') for m in ('bezug', 'einsp')]

# --------------------------------------------------------------------------- Seiten
temps = S("const H = variables.heating || {}, C = ['#ff9d2e','#42cfff','#3dffb5','#b89aff','#ff5e7a','#ffd36b','#2ee6e6','#ff7a3d'];",
          "return (H.temperatures || []).slice(0, 8).map((id, i) => ({ id, color: C[i % C.length], mode: 'raw' }));")
valves = S("const H = variables.heating || {};",
           "return (H.valves || []).slice(0, 8).map((id, i) => ({ id, color: ['#ff7a3d','#ff9d2e','#ffb547','#ff5e7a','#ffd36b','#ff8a1f','#ffaa14','#ff4b3a'][i % 8], mode: 'raw' }));")
dash('heizung.yaml', 'Heizung', [view('Heizung', 'heizung', 'mdi:radiator', 'heating', 'heating', anim=[card('pa_heat_house'), card('pa_boiler')], charts=[
    chart('temperatures', temps, hours=24, unit='°C', zero=False, fill=False, decimals=1, height=240),
    chart('valves_active', valves, hours=24, unit='%', min=0, max=100, decimals=0, height=240, fill=False)])])
dash('sensoren.yaml', 'Thermostate & Technik', [view('Sensoren', 'sensoren', 'mdi:thermometer-lines', 'sensors', 'sensors', anim=[card('pa_valves')])])
dash('lampen.yaml', 'Lampen', [view('Lampen', 'lampen', 'mdi:lightbulb-group', 'lights', 'lights')])
dash('kueche.yaml', 'Küche', [view('Küche', 'kueche', 'mdi:silverware-fork-knife', 'kitchen', 'kitchen', [
    chart('temperatures', S("const K = variables.kitchen || {}; return [{ id: K.freezer_temp, key: 'freezer', color: '#8fdcff', mode: 'raw' }, { id: K.room_temp, key: 'kitchen_temp', color: '#ff9d2e', mode: 'raw' }].filter((s) => s.id);"),
          hours=24, unit='°C', zero=False, fill=False, height=220),
    chart('power', S("const K = variables.kitchen || {}; return K.power ? [{ id: K.power, color: '#42cfff', mode: 'raw' }] : [];"), unit='W', decimals=0, height=220)])])
dash('medien.yaml', 'Medien', [view('Medien', 'medien', 'mdi:play-circle', 'media', 'media')])
dash('anwesenheit.yaml', 'Anwesenheit', [view('Anwesenheit', 'anwesenheit', 'mdi:home-account', 'presence', 'presence')])
dash('batterien.yaml', 'Batterien', [view('Batterien', 'batterien', 'mdi:battery-heart-variant', 'batteries', 'batteries')])
dash('netzwerk.yaml', 'Netzwerk', [view('Netzwerk', 'netzwerk', 'mdi:router-network', 'network', 'network', anim=[card('pa_netz_geraete')], charts=[
    chart('history', S("const N = variables.network || {}; return [{ id: N.download, key: 'download', color: '#2fa8ff', mode: 'raw' }, { id: N.upload, key: 'upload', color: '#b89aff', mode: 'raw' }].filter((s) => s.id);"),
          hours=24, unit='kB/s', decimals=0, height=220, _span=4)])])
dash('sauger.yaml', 'Saugroboter', [view('Saugroboter', 'sauger', 'mdi:robot-vacuum', 'vacuum', 'vacuum', [
    chart('battery', S("const V = variables.vacuum || {}; return V.battery ? [{ id: V.battery, key: 'battery', color: '#2ee6e6', mode: 'raw' }] : [];"),
          hours=48, unit='%', min=0, max=100, decimals=0, height=200, _span=4)])])
# eauto.yaml ist ein eigenes Dashboard (aus dem Let-IT-Worxx-Original): perihel/templates/eauto.yaml
dash('oel.yaml', 'Heizöl', [view('Heizöl', 'oel', 'mdi:oil', 'oil', 'oil', anim=[TANK_OIL], charts=[
    chart('fill_level', S("const O = variables.oil || {}; return O.liters ? [{ id: O.liters, key: 'fill_level', color: '#ff9d2e', mode: 'raw' }] : [];"),
          hours=720, group=360, unit='L', zero=False, decimals=0, height=220, live=False, _span=4)])])
dash('garten.yaml', 'Garten & Zisterne', [view('Garten', 'garten', 'mdi:flower', 'garden', 'garden', anim=[TANK_CIS], charts=[
    chart('fill_level', S("const C = variables.cistern || {}; return C.liters || C.percent ? [{ id: C.liters || C.percent, key: 'fill_level', color: '#42cfff', mode: 'raw' }] : [];"),
          hours=168, group=60, unit='', zero=False, decimals=0, height=220, live=False, _span=4)],
    extra_top=[card('pl_weather', {'mode': 'days'})])])
dash('wetter.yaml', 'Wetter', [{'title': 'Wetter', 'path': 'wetter', 'icon': 'mdi:weather-partly-cloudy', 'type': 'sections', 'max_columns': 3, 'theme': 'Perihel',
    'sections': [{'type': 'grid', 'column_span': 3, 'cards': [navbar('weather'), card('pl_problem')]},
                 {'type': 'grid', 'column_span': 3, 'cards': [head('Jetzt', 'Now', 'mdi:weather-partly-cloudy'), card('pa_wx_now')]},
                 {'type': 'grid', 'column_span': 3, 'cards': [head('Nächste 24 Stunden', 'Next 24 hours', 'mdi:clock-outline'), card('pa_wx_hours')]},
                 {'type': 'grid', 'column_span': 3, 'cards': [head('Nächste Tage', 'Next days', 'mdi:calendar-week'), card('pa_wx_days')]},
                 {'type': 'grid', 'column_span': 3, 'cards': [pslice('weather', 0, None, 4)]}]}])
dash('einstellungen.yaml', 'Einstellungen', [view('Einstellungen', 'einstellungen', 'mdi:cog', 'settings', 'settings', anim=[card('pa_cfg_hero')])])

# --------------------------------------------------------------------------- Energie-Unterseiten
E = "const E = variables.energy || {};"
sub = [
    view('Photovoltaik', 'pv', 'mdi:solar-power-variant', 'pv', 'energy_pv', anim=[card('pa_pv_anim')], charts=[
        chart('pv_generation', S(E, "return [{ id: E.pv_power, key: 'pv_generation', color: '#ffb547' }, E.forecast_power_now ? { id: E.forecast_power_now, key: 'forecast', color: '#ffd36b' } : null].filter((s) => s && s.id);"), height=260),
        chart('strings_today', S(E, "const C = ['#ffb547','#ff9d2e','#ff7a3d','#ffd36b','#ff5e3a','#ffc070']; return (E.strings || []).map((id, i) => ({ id, name: 'String ' + (i + 1), color: C[i % 6] }));"), unit='W', decimals=0, height=260),
        bars('last_30d', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ffb547' }].filter((s) => s.id);"), days=30),
        bars('last_12m', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ff9d2e' }].filter((s) => s.id);"), months=12),
    ], nav=ENAV, compact=False),
    view('Speicher', 'speicher', 'mdi:home-battery', 'storage', 'energy_storage', anim=[card('pa_battery')], charts=[
        chart('soc_48h', S(E, "return [{ id: E.battery_soc, key: 'soc', color: '#3dffb5', mode: 'raw' }].filter((s) => s.id);"), hours=48, unit='%', min=0, max=100, decimals=0, height=240),
        chart('power', S(E, "return E.battery_power ? [{ id: E.battery_power, key: 'bat_chg_short', color: '#3dffb5', mode: 'neg' }, { id: E.battery_power, key: 'bat_dis_short', color: '#ffaa14', mode: 'pos', invert: true }]",
                          "  : [{ id: E.battery_charge_power, key: 'bat_chg_short', color: '#3dffb5' }, { id: E.battery_discharge_power, key: 'bat_dis_short', color: '#ffaa14', invert: true }].filter((s) => s.id);"), height=240),
        bars('last_30d', S(E, "return [{ id: E.battery_charged_today, key: 'bat_charged', color: '#3dffb5' }, { id: E.battery_discharged_today, key: 'bat_discharged', color: '#ffaa14' }].filter((s) => s.id);"), days=30, _span=4),
    ], nav=ENAV, compact=False),
    view('Netz', 'netz', 'mdi:transmission-tower', 'grid', 'energy_grid', anim=[card('pa_grid_anim')], tiles=SPLIT, charts=[
        chart('power', S(E, "return [E.import_power ? { id: E.import_power, key: 'grid_import', color: '#b46bff' } : { id: E.grid_power, key: 'grid_import', color: '#b46bff', mode: 'pos' },",
                         "  E.export_power ? { id: E.export_power, key: 'grid_export', color: '#b89aff', invert: true } : { id: E.grid_power, key: 'grid_export', color: '#b89aff', mode: 'neg', invert: true }].filter((s) => s.id);"), height=240),
        chart('phases', S(E, "return (E.phases || []).map((id, i) => ({ id, name: 'L' + (i + 1), color: ['#d9c8ff','#b46bff','#42cfff'][i % 3], mode: 'raw' }));"), unit='W', decimals=0, height=240),
        bars('last_30d', S(E, "return [{ id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), days=30),
        bars('last_12m', S(E, "return [{ id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), months=12),
    ], nav=ENAV, compact=False),
    view('Verbraucher', 'verbraucher', 'mdi:power-plug', 'consumers', 'energy_consumers', anim=[card('pa_cons_anim')], charts=[
        chart('house_consumption', S(E, "return [{ id: E.house_power, key: 'house_short', color: '#42cfff' }].filter((s) => s.id);"), height=240, _span=4),
    ], nav=ENAV, compact=False),
    view('Statistik', 'statistik', 'mdi:chart-bar', 'statistics', 'energy_stats', anim=[card('pa_month_cal'), card('pa_rack_cost')], charts=[
        bars('last_30d', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ffb547' }, { id: E.house_today || E.consumption_today, key: 'consumption', color: '#42cfff' },",
                            "  { id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), days=30, height=260, _span=4),
        bars('last_12m', S(E, "return [{ id: E.pv_today, key: 'pv_yield', color: '#ffb547' }, { id: E.house_today || E.consumption_today, key: 'consumption', color: '#42cfff' },",
                            "  { id: E.grid_import_today, key: 'grid_import', color: '#b46bff' }, { id: E.grid_export_today, key: 'grid_export', color: '#b89aff' }].filter((s) => s.id);"), months=12, height=260, _span=4),
    ], nav=ENAV, compact=False),
    view('Kosten', 'kosten', 'mdi:cash-multiple', 'costs', 'energy_costs', anim=[card('pa_cost_live'), card('pa_cost_chart'), card('pa_cost_split')], charts=[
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
