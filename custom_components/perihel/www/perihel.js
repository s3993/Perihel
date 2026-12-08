/*
 * perihel.js – Kern-Skript für Perihel (Glass Dashboards für Home Assistant)
 * by Let-IT-Worxx · MIT-Lizenz
 *
 * Stellt global window.PH bereit:
 *   PH.t(key, lang)        Übersetzung (de/en), lang = 'auto' | 'de' | 'en'
 *   PH.loc(lang)           Locale für Zahlen/Datum ('de-DE' / 'en-GB')
 *   PH.num(states, id)     Zahl aus Entität oder null
 *   PH.fmt(v, d, lang)     Zahl formatieren
 *   PH.home(states, ids)   Ist eine Person zuhause? (bevorzugt Router-Tracker)
 *   PH.ago(ts, lang)       "seit 5 Min." / "for 5 min"
 *
 * Lite-Modus für schwache Geräte (Echo Show, alte Tablets):
 *   automatisch erkannt oder per URL  ?lite=1 | ?lite=0 | ?lite=auto
 *   schaltet CSS-Animationen, Übergänge und Glas-Unschärfe ab.
 *
 * Ressource: /perihel_static/perihel.js  (JavaScript-Modul)
 */
(() => {
  if (window.PH && window.PH.full) return;

  /* ---------------- Übersetzungen ---------------- */
  const I18N = {
    de: {
      // Begrüßung
      night: 'Gute Nacht', morning: 'Guten Morgen', noon: 'Mahlzeit', day: 'Guten Tag', evening: 'Guten Abend',
      of: 'von', at_home: 'zuhause', nobody_home: 'niemand zuhause', home: 'Zuhause', away: 'Unterwegs', unknown: 'Unbekannt',
      weather_na: 'Wetter n. v.', weather: 'Wetter', offline: 'offline', today: 'heute', since: 'seit',
      just_now: 'gerade eben', min: 'Min.', hrs: 'Std.', days: 'Tagen',
      // Wetterzustände
      'w.sunny': 'Sonnig', 'w.clear-night': 'Klare Nacht', 'w.partlycloudy': 'Leicht bewölkt', 'w.cloudy': 'Bewölkt',
      'w.rainy': 'Regen', 'w.pouring': 'Starkregen', 'w.snowy': 'Schnee', 'w.snowy-rainy': 'Schneeregen', 'w.fog': 'Nebel',
      'w.windy': 'Windig', 'w.windy-variant': 'Windig & bewölkt', 'w.lightning': 'Gewitter', 'w.lightning-rainy': 'Gewitter mit Regen',
      'w.hail': 'Hagel', 'w.exceptional': 'Unwetter',
      wind: 'Wind', humidity: 'Feuchte', outside: 'Außen',
      // Hinweise
      all_ok: 'Alles in Ordnung – keine Hinweise', weather_warning: 'Wetterwarnung aktiv', internet_offline: 'Internet offline',
      internet_online: 'Internet online', window_open: 'Fenster offen', windows_open: 'Fenster offen',
      oil_low: 'Heizöl wird knapp', oil_unusual: 'Ungewöhnlicher Ölverbrauch', cistern_low: 'Zisterne fast leer',
      cistern_offline: 'Zisterne-Sensor offline', freezer_door: 'Gefrierschrank-Tür offen', freezer_warm: 'Gefrierschrank zu warm',
      battery_low_1: 'Batterie fast leer', battery_low_n: 'Batterien fast leer', toner_empty: 'Toner leer',
      solar_error: 'Störung an der Solaranlage', solar_hint: 'Hinweis zur Solaranlage', details: 'Details', see_attributes: 'Details in den Attributen',
      // Bereiche
      energy_supply: 'Energie & Versorgung', living: 'Wohnen', house_family: 'Haus & Familie',
      energy: 'Energie', ev: 'E-Auto', oil: 'Heizöl', garden: 'Garten & Zisterne', network: 'Netzwerk & Server',
      heating: 'Heizung', lights: 'Lampen', kitchen: 'Küche', media: 'Medien', presence: 'Anwesenheit', batteries: 'Batterien',
      vacuum: 'Saugroboter', settings: 'Einstellungen', start: 'Start', sensors: 'Sensoren', cistern: 'Zisterne',
      // Energie
      pv_generation: 'PV-Erzeugung', house_consumption: 'Hausverbrauch', charging: 'lädt', discharging: 'entlädt', ready: 'bereit',
      grid_import: 'Netzbezug', grid_export: 'Einspeisung', grid_neutral: 'Netz neutral', ev_charging: 'E-Auto lädt',
      rest: 'Rest', charged_today: 'heute geladen', import_today: 'Bezug heute', autarky_now: 'Autarkie jetzt',
      pv_delivers: 'PV liefert', bat_charging: 'Akku lädt', bat_supplies: 'Akku versorgt das Haus', all_quiet: 'Alles ruhig',
      battery: 'Akku', house: 'Haus', live: 'LIVE',
      // E-Auto
      ev_locked: 'verriegelt', ev_unlocked: 'nicht verriegelt!', ev_plugged: 'Kabel steckt', ev_driving: 'Unterwegs',
      ev_charging_with: 'Lädt mit', full_in: 'voll in',
      // Heizöl
      lasts_approx: 'reicht ca.', days_n: 'Tage',
      // Heizung / Lampen / Küche / Medien
      inside: 'innen', valve_open: 'Ventil offen', valves_open: 'Ventile offen', window_open_n1: 'Fenster offen', all_valves_closed: 'Alle Ventile zu', light_on: 'Licht an', lights_on: 'Lichter an',
      all_lights_off: 'Alle Lichter aus', running: 'läuft', all_ready: 'Alle Geräte bereit', freezer: 'Gefrierer', kitchen_temp: 'Küche',
      active: 'aktiv', quiet: 'Alles ruhig',
      // Batterien / Sauger / Einstellungen
      almost_empty: 'fast leer', all_n_ok: 'in Ordnung', lowest: 'niedrigste', last: 'zuletzt',
      power_price: 'Strom', prices_etc: 'Preise & Co.',
      // Energie-Dashboard
      overview: 'Übersicht', pv: 'PV', storage: 'Speicher', grid: 'Netz', consumers: 'Verbraucher', statistics: 'Statistik', costs: 'Kosten',
      day_overview: 'Tag im Überblick', today_h: 'Heute', costs_today: 'Kosten heute', right_now: 'Jetzt gerade', flow_solar: 'Energiefluss & Solarstrom',
      history_today: 'Verlauf heute', pv_yield: 'PV-Ertrag', consumption: 'Verbrauch', exported: 'Eingespeist', autarky: 'Autarkie', self_consumption: 'Eigenverbrauch',
      bat_in_out: 'Akku geladen / entladen', co2_saved: 'CO₂ eingespart', total: 'gesamt', feed_in_comp: 'Einspeisevergütung', pv_savings: 'Ersparnis durch PV',
      self_used: 'selbst genutzt', total_benefit: 'Vorteil gesamt', savings_plus_comp: 'Ersparnis + Vergütung', bill_today: 'Stromrechnung heute', credit: 'Gutschrift',
      without_pv: 'ohne PV wären es', would_be: 'gewesen', forecast: 'Prognose', forecast_rest: 'Prognose Rest heute', tomorrow: 'morgen', wallbox: 'Wallbox',
      grid_feed: 'Netzeinspeisung', meter_missing: 'Zähler fehlt', pv_generated: 'PV erzeugt', bat_charged: 'Akku geladen', bat_discharged: 'Akku entladen',
      autarky_caps: 'AUTARKIE', selfcons_caps: 'EIGENVERBRAUCH', of_forecast: 'Prognose', where_solar: 'Wohin geht der Solarstrom?', direct_use: 'Direktverbrauch',
      into_battery: 'In den Akku', pv_today_kwh: 'kWh PV heute', power: 'Leistung', battery_soc: 'Batterie-Ladestand', soc: 'Ladestand', house_short: 'Haus',
      bat_chg_short: 'Akku lädt', bat_dis_short: 'Akku entlädt', now: 'Jetzt', loading: 'Lade Verlauf …', no_data: 'Keine Daten', strings_today: 'Strings heute',
      backup_circuit: 'Backup-Kreis', direct_from_pv: 'Direkt aus PV', house_today: 'Hausverbrauch heute', stored: 'Gespeichert', capacity: 'Kapazität',
      photovoltaics: 'Photovoltaik', battery_storage: 'Batterie-Speicher', power_grid: 'Stromnetz', import_today_s: 'Bezug heute', export_today_s: 'Einspeisung heute',
      // Seiten (v0.3)
      sensors_tech: 'Thermostate & Technik', rooms: 'Räume', avg_inside: 'Ø innen', outside_now: 'Außen', valves_active: 'Ventile offen', windows_open_k: 'Fenster offen',
      target: 'Soll', on: 'an', off: 'aus', open: 'offen', closed: 'zu', motion: 'Bewegung', no_motion: 'ruhig', online: 'online',
      playing: 'spielt', paused: 'pausiert', idle: 'bereit', standby: 'Standby', lights_total: 'Lampen', all_off: 'Alle aus',
      players: 'Player', now_playing: 'Läuft gerade', nothing_playing: 'Nichts läuft', people_home: 'zuhause', devices: 'Geräte',
      sensors_n: 'Sensoren', avg_level: 'Ø Ladestand', below_20: 'unter 20 %', all_batteries: 'Alle Batterien',
      download: 'Download', upload: 'Upload', internet: 'Internet', status: 'Status', start_clean: 'Start', pause: 'Pause', dock: 'Zur Station',
      last_area: 'Letzte Fläche', range: 'Reichweite', charge_power: 'Ladeleistung', plugged: 'Kabel', lock_label: 'Schloss', locked: 'verriegelt', unlocked: 'offen', not_home: 'Unterwegs', location: 'Standort',
      tank: 'Tank', liters: 'Liter', value: 'Wert', refill_cost: 'Volltanken', oil_price: 'Heizölpreis', days_left: 'Reicht noch',
      sunrise: 'Sonnenaufgang', sunset: 'Sonnenuntergang', feels_like: 'Gefühlt', pressure: 'Luftdruck', precip: 'Niederschlag',
      switched_off: 'ausgeschaltet', on_time: 'an', today_l: 'heute', total_l: 'gesamt', month_l: 'Monat',
      next_hours: 'Nächste Stunden', next_days: 'Nächste Tage', version: 'Version', language: 'Sprache', prices: 'Preise & Tarife',
      strings: 'Strings', forecast_tomorrow: 'Prognose morgen', peak: 'Spitze', of_peak: 'der Anlagenleistung', phases: 'Phasen',
      last_30d: 'Letzte 30 Tage', last_12m: 'Letzte 12 Monate', since_start: 'Seit Inbetriebnahme', per_day: 'pro Tag',
      bill: 'Stromkosten', savings: 'Ersparnis', revenue: 'Vergütung', live_consumers: 'Verbraucher jetzt', top_consumers: 'Größte Verbraucher',
      measured: 'gemessen', unmeasured: 'nicht erfasst', kitchen_power: 'Küche jetzt', appliances: 'Geräte', running_n: 'laufen', running_1: 'läuft',
      plugs: 'Steckdosen', soc_48h: 'Ladestand 48 h', temperatures: 'Temperaturen', history: 'Verlauf', fill_level: 'Füllstand',
      cleaning: 'reinigt', docked: 'an der Station', returning: 'fährt zurück', error: 'Fehler', ev_page_charging: 'Laden',
      not_configured: 'Noch nichts eingerichtet – trage die Entitäten in config.yaml unter pages ein.', mo: 'Mo',
    },
    en: {
      night: 'Good night', morning: 'Good morning', noon: 'Lunchtime', day: 'Good afternoon', evening: 'Good evening',
      of: 'of', at_home: 'at home', nobody_home: 'nobody at home', home: 'Home', away: 'Away', unknown: 'Unknown',
      weather_na: 'Weather n/a', weather: 'Weather', offline: 'offline', today: 'today', since: 'for',
      just_now: 'just now', min: 'min', hrs: 'h', days: 'days',
      'w.sunny': 'Sunny', 'w.clear-night': 'Clear night', 'w.partlycloudy': 'Partly cloudy', 'w.cloudy': 'Cloudy',
      'w.rainy': 'Rain', 'w.pouring': 'Heavy rain', 'w.snowy': 'Snow', 'w.snowy-rainy': 'Sleet', 'w.fog': 'Fog',
      'w.windy': 'Windy', 'w.windy-variant': 'Windy & cloudy', 'w.lightning': 'Thunderstorm', 'w.lightning-rainy': 'Thunderstorm with rain',
      'w.hail': 'Hail', 'w.exceptional': 'Severe weather',
      wind: 'Wind', humidity: 'humidity', outside: 'Outside',
      all_ok: 'All good – nothing to report', weather_warning: 'Weather warning active', internet_offline: 'Internet offline',
      internet_online: 'Internet online', window_open: 'Window open', windows_open: 'windows open',
      oil_low: 'Heating oil running low', oil_unusual: 'Unusual oil consumption', cistern_low: 'Cistern almost empty',
      cistern_offline: 'Cistern sensor offline', freezer_door: 'Freezer door open', freezer_warm: 'Freezer too warm',
      battery_low_1: 'battery almost empty', battery_low_n: 'batteries almost empty', toner_empty: 'Toner empty',
      solar_error: 'Solar system fault', solar_hint: 'Solar system notice', details: 'Details', see_attributes: 'See attributes for details',
      energy_supply: 'Energy & supply', living: 'Living', house_family: 'Home & family',
      energy: 'Energy', ev: 'EV', oil: 'Heating oil', garden: 'Garden & cistern', network: 'Network & servers',
      heating: 'Heating', lights: 'Lights', kitchen: 'Kitchen', media: 'Media', presence: 'Presence', batteries: 'Batteries',
      vacuum: 'Robot vacuum', settings: 'Settings', start: 'Home', sensors: 'Sensors', cistern: 'Cistern',
      pv_generation: 'Solar', house_consumption: 'Home usage', charging: 'charging', discharging: 'discharging', ready: 'idle',
      grid_import: 'Grid import', grid_export: 'Grid export', grid_neutral: 'Grid neutral', ev_charging: 'EV charging',
      rest: 'Stored', charged_today: 'charged today', import_today: 'Imported today', autarky_now: 'Self-sufficiency now',
      pv_delivers: 'Solar delivers', bat_charging: 'Battery charging', bat_supplies: 'Battery powers the house', all_quiet: 'All quiet',
      battery: 'Battery', house: 'Home', live: 'LIVE',
      ev_locked: 'locked', ev_unlocked: 'not locked!', ev_plugged: 'Cable plugged in', ev_driving: 'On the road',
      ev_charging_with: 'Charging at', full_in: 'full in',
      lasts_approx: 'lasts approx.', days_n: 'days',
      inside: 'inside', valve_open: 'valve open', valves_open: 'valves open', window_open_n1: 'window open', all_valves_closed: 'All valves closed', light_on: 'light on', lights_on: 'lights on',
      all_lights_off: 'All lights off', running: 'running', all_ready: 'All appliances idle', freezer: 'Freezer', kitchen_temp: 'Kitchen',
      active: 'active', quiet: 'All quiet',
      almost_empty: 'almost empty', all_n_ok: 'OK', lowest: 'lowest', last: 'last',
      power_price: 'Power', prices_etc: 'Prices & more',
      overview: 'Overview', pv: 'Solar', storage: 'Storage', grid: 'Grid', consumers: 'Consumers', statistics: 'Statistics', costs: 'Costs',
      day_overview: 'Day at a glance', today_h: 'Today', costs_today: 'Costs today', right_now: 'Right now', flow_solar: 'Energy flow & solar',
      history_today: 'Today', pv_yield: 'Solar yield', consumption: 'Consumption', exported: 'Exported', autarky: 'Self-sufficiency', self_consumption: 'Self-consumption',
      bat_in_out: 'Battery charged / discharged', co2_saved: 'CO₂ saved', total: 'total', feed_in_comp: 'Feed-in revenue', pv_savings: 'Savings from solar',
      self_used: 'self-used', total_benefit: 'Total benefit', savings_plus_comp: 'Savings + feed-in', bill_today: 'Power bill today', credit: 'credit',
      without_pv: 'without solar it would have been', would_be: '', forecast: 'Forecast', forecast_rest: 'Forecast rest of today', tomorrow: 'tomorrow', wallbox: 'Wallbox',
      grid_feed: 'Grid export', meter_missing: 'meter missing', pv_generated: 'Solar generated', bat_charged: 'Battery charged', bat_discharged: 'Battery discharged',
      autarky_caps: 'SELF-SUFFICIENCY', selfcons_caps: 'SELF-CONSUMPTION', of_forecast: 'forecast', where_solar: 'Where does the solar power go?', direct_use: 'Direct use',
      into_battery: 'Into the battery', pv_today_kwh: 'kWh solar today', power: 'Power', battery_soc: 'Battery level', soc: 'Level', house_short: 'Home',
      bat_chg_short: 'Battery charging', bat_dis_short: 'Battery discharging', now: 'Now', loading: 'Loading history …', no_data: 'No data', strings_today: 'Strings today',
      backup_circuit: 'Backup circuit', direct_from_pv: 'Direct from solar', house_today: 'Home usage today', stored: 'Stored', capacity: 'Capacity',
      photovoltaics: 'Solar', battery_storage: 'Battery storage', power_grid: 'Power grid', import_today_s: 'Imported today', export_today_s: 'Exported today',
      sensors_tech: 'Thermostats & tech', rooms: 'Rooms', avg_inside: 'Avg inside', outside_now: 'Outside', valves_active: 'valves open', windows_open_k: 'windows open',
      target: 'Target', on: 'on', off: 'off', open: 'open', closed: 'closed', motion: 'Motion', no_motion: 'quiet', online: 'online',
      playing: 'playing', paused: 'paused', idle: 'idle', standby: 'standby', lights_total: 'Lights', all_off: 'All off',
      players: 'Players', now_playing: 'Now playing', nothing_playing: 'Nothing playing', people_home: 'at home', devices: 'Devices',
      sensors_n: 'Sensors', avg_level: 'Avg level', below_20: 'below 20 %', all_batteries: 'All batteries',
      download: 'Download', upload: 'Upload', internet: 'Internet', status: 'Status', start_clean: 'Start', pause: 'Pause', dock: 'Dock',
      last_area: 'Last area', range: 'Range', charge_power: 'Charging power', plugged: 'Cable', lock_label: 'Lock', locked: 'locked', unlocked: 'unlocked', not_home: 'Away', location: 'Location',
      tank: 'Tank', liters: 'litres', value: 'Value', refill_cost: 'Fill up', oil_price: 'Oil price', days_left: 'Lasts',
      sunrise: 'Sunrise', sunset: 'Sunset', feels_like: 'Feels like', pressure: 'Pressure', precip: 'Precipitation',
      switched_off: 'switched off', on_time: 'on', today_l: 'today', total_l: 'total', month_l: 'Month',
      next_hours: 'Next hours', next_days: 'Next days', version: 'Version', language: 'Language', prices: 'Prices & tariffs',
      strings: 'Strings', forecast_tomorrow: 'Forecast tomorrow', peak: 'Peak', of_peak: 'of system power', phases: 'Phases',
      last_30d: 'Last 30 days', last_12m: 'Last 12 months', since_start: 'Since commissioning', per_day: 'per day',
      bill: 'Power costs', savings: 'Savings', revenue: 'Feed-in revenue', live_consumers: 'Consumers now', top_consumers: 'Top consumers',
      measured: 'measured', unmeasured: 'not metered', kitchen_power: 'Kitchen now', appliances: 'Appliances', running_n: 'running', running_1: 'running',
      plugs: 'Plugs', soc_48h: 'Level 48 h', temperatures: 'Temperatures', history: 'History', fill_level: 'Fill level',
      cleaning: 'cleaning', docked: 'docked', returning: 'returning', error: 'Error', ev_page_charging: 'Charging',
      not_configured: 'Nothing set up yet – add your entities in config.yaml under pages.', mo: 'Mon',
    },
  };

  const hassLang = () => {
    try { return document.querySelector('home-assistant')?.hass?.language || navigator.language || 'de'; } catch (e) { return 'de'; }
  };
  const pick = (lang) => {
    let l = (!lang || lang === 'auto') ? hassLang() : lang;
    l = String(l).slice(0, 2).toLowerCase();
    return I18N[l] ? l : 'en';
  };

  const PH = {
    version: '1.0.0',
    I18N,
    lang: pick,
    t: (key, lang) => { const l = pick(lang); return (I18N[l] && I18N[l][key]) ?? I18N.de[key] ?? key; },
    loc: (lang) => (pick(lang) === 'de' ? 'de-DE' : 'en-GB'),
    num: (states, id) => { const s = id && states[id]; const v = parseFloat(s?.state); return !s || isNaN(v) ? null : v; },
    fmt: (v, d = 0, lang) => (Number(v) || 0).toLocaleString(PH.loc(lang), { minimumFractionDigits: d, maximumFractionDigits: d }),
    // Anwesenheit: neuester Tracker gewinnt; bei Gleichstand (±60 s) zählt der Router-Tracker
    home: (states, ids) => {
      const s = (ids || []).map((id) => states[id]).filter((x) => x && !['unknown', 'unavailable'].includes(x.state));
      if (!s.length) return false;
      const t = (x) => new Date(x.last_changed || 0).getTime();
      const m = Math.max(...s.map(t));
      const n = s.filter((x) => t(x) >= m - 60000);
      const r = n.filter((x) => x.attributes?.source_type === 'router');
      return (r.length ? r : n).some((x) => x.state === 'home');
    },
    ago: (ts, lang) => {
      const d = (Date.now() - new Date(ts).getTime()) / 60000;
      if (!isFinite(d)) return '';
      if (d < 1) return PH.t('just_now', lang);
      const s = PH.t('since', lang) + ' ';
      if (d < 60) return s + Math.round(d) + ' ' + PH.t('min', lang);
      if (d < 1440) return s + Math.round(d / 60) + ' ' + PH.t('hrs', lang);
      return s + Math.round(d / 1440) + ' ' + PH.t('days', lang);
    },
    // Leistung in kW, egal ob die Entität W oder kW liefert
    kw: (states, id) => { const v = PH.num(states, id); if (v === null) return null; return states[id]?.attributes?.unit_of_measurement === 'kW' ? v : v / 1000; },
    // Preis aus input_number oder Standardwert
    price: (states, P, key, def) => { const v = PH.num(states, (P || {})[key]); return v === null ? def : v; },
    // Hausverbrauch heute (kWh): eigener Zähler, sonst aus Verbrauch − Einspeisung + Bezug
    consToday: (states, E) => {
      const n = (id) => PH.num(states, id) || 0;
      const h = E.house_today && states[E.house_today];
      const v = parseFloat(h?.state);
      if (h && !isNaN(v)) {
        const lr = h.attributes?.last_reset ? new Date(h.attributes.last_reset) : null;
        const plaus = v <= n(E.grid_import_today) + n(E.pv_today) + n(E.battery_discharged_today) + 3;
        if (plaus && (!lr || (lr.toDateString() === new Date().toDateString()))) return v;
      }
      return Math.max(0, n(E.consumption_today) - (E.consumption_includes_export === false ? 0 : n(E.grid_export_today)) + n(E.grid_import_today));
    },
    // Selbst genutzter Solarstrom heute (kWh)
    ownToday: (states, E) => Math.max(0, PH.consToday(states, E) - (PH.num(states, E.grid_import_today) || 0)),
    unit: (u) => `<span class="ph-u" style="font-size:13px;font-weight:600;color:#c9d6e8;margin-left:4px">${u}</span>`,
    off: (lang) => `<span style="color:#6b7a90;font-size:16px">${PH.t('offline', lang)}</span>`,
  };
  /* ---------------- Seiten-Bausteine (v0.3) ----------------
   * PH.tap(ev, key)              Klick-Aktion aus dem Register ausführen
   * PH.items(hass, items, lang)  Kacheln aus der Config als HTML
   * PH.sections(hass, V, page)   alle Abschnitte einer Seite (config → pages.<page>)
   * PH.chart(hass, V, self)      Verlaufsdiagramm (HA-Historie)
   * PH.bars(hass, V, self)       Balken je Tag/Monat (HA-Langzeitstatistik)
   * PH.forecast(hass, id, type, self)  Wettervorhersage (abonniert)
   */
  PH._reg = PH._reg || {};
  const reg = (a) => { const k = 'a' + JSON.stringify(a).split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7).toString(36).replace('-', 'n'); PH._reg[k] = a; return k; };
  PH.reg = reg;
  PH.tap = (ev, k) => {
    try { ev && ev.stopPropagation && ev.stopPropagation(); } catch (e) { /* egal */ }
    const a = PH._reg[k]; if (!a) return;
    const hass = document.querySelector('home-assistant')?.hass;
    if (a.do === 'more') {
      const el = (ev && (ev.currentTarget || ev.target)) || document.querySelector('home-assistant');
      el.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: a.id } }));
    } else if (a.do === 'nav') {
      history.pushState(null, '', a.path); window.dispatchEvent(new CustomEvent('location-changed'));
    } else if (a.do === 'call' && hass) {
      if (a.confirm && !window.confirm(a.confirm)) return;
      const [d, s] = String(a.service).split('.');
      hass.callService(d, s, a.data || {});
    }
  };
  // pointerup statt click: button-card 7 unterdrückt auf Touch-Geräten (Echo Show, Handy) den click.
  const on = (k, more) => `onpointerup="if(event.button===0)PH.tap(event,'${k}')"${more ? ` oncontextmenu="PH.tap(event,'${more}');return false"` : ''}`;
  PH.on = on;
  const BAD = ['unknown', 'unavailable', '', undefined, null];
  const dom = (id) => String(id || '').split('.')[0];
  const ICON = {
    light: 'mdi:lightbulb', switch: 'mdi:toggle-switch-variant', fan: 'mdi:fan', input_boolean: 'mdi:toggle-switch-outline', automation: 'mdi:robot',
    media_player: 'mdi:speaker', climate: 'mdi:thermostat', device_tracker: 'mdi:cellphone', person: 'mdi:account', button: 'mdi:gesture-tap-button',
    script: 'mdi:script-text-play', scene: 'mdi:palette', input_number: 'mdi:tune-variant', number: 'mdi:tune-variant', select: 'mdi:form-dropdown',
    input_select: 'mdi:form-dropdown', vacuum: 'mdi:robot-vacuum', lock: 'mdi:lock', cover: 'mdi:window-shutter', weather: 'mdi:weather-partly-cloudy',
    sun: 'mdi:white-balance-sunny', todo: 'mdi:format-list-checks', update: 'mdi:package-up', siren: 'mdi:alarm-light',
  };
  const DC = {
    temperature: 'mdi:thermometer', humidity: 'mdi:water-percent', battery: 'mdi:battery', power: 'mdi:flash', energy: 'mdi:lightning-bolt',
    illuminance: 'mdi:brightness-5', window: 'mdi:window-open-variant', door: 'mdi:door', motion: 'mdi:motion-sensor', occupancy: 'mdi:motion-sensor',
    moisture: 'mdi:water-alert', connectivity: 'mdi:lan-connect', problem: 'mdi:alert-circle', co2: 'mdi:molecule-co2', pressure: 'mdi:gauge',
    data_rate: 'mdi:speedometer', duration: 'mdi:timer-outline', timestamp: 'mdi:clock-outline', voltage: 'mdi:sine-wave', current: 'mdi:current-ac',
    volume: 'mdi:cup-water', water: 'mdi:water', gas: 'mdi:fire', signal_strength: 'mdi:wifi', plug: 'mdi:power-plug', opening: 'mdi:door-open',
  };
  PH.icon = (st, it) => (it && it.icon) || st?.attributes?.icon || DC[st?.attributes?.device_class] || ICON[dom(st?.entity_id)] || 'mdi:information-outline';
  PH.name = (st, it) => (it && it.name) || st?.attributes?.friendly_name || st?.entity_id || '';
  // Zustand übersetzt: HA-eigene Formatierung, sonst eigene
  PH.state = (hass, st, L) => {
    if (!st) return '—';
    if (BAD.includes(st.state)) return PH.t('offline', L);
    try { if (hass && hass.formatEntityState) return hass.formatEntityState(st); } catch (e) { /* weiter */ }
    const v = parseFloat(st.state), u = st.attributes?.unit_of_measurement;
    if (!isNaN(v) && /^-?[\d.]+$/.test(st.state)) return PH.fmt(v, Math.abs(v) < 10 && v % 1 ? 1 : (v % 1 ? 1 : 0), L) + (u ? ' ' + u : '');
    const dc = st.attributes?.device_class;
    if (dom(st.entity_id) === 'binary_sensor') {
      const m = { window: ['open', 'closed'], door: ['open', 'closed'], opening: ['open', 'closed'], motion: ['motion', 'no_motion'], occupancy: ['motion', 'no_motion'], connectivity: ['online', 'offline'] }[dc] || ['on', 'off'];
      return PH.t(st.state === 'on' ? m[0] : m[1], L);
    }
    return PH.t(st.state, L) === st.state ? st.state.charAt(0).toUpperCase() + st.state.slice(1).replace(/_/g, ' ') : PH.t(st.state, L);
  };
  const ACTIVE_OFF = ['off', 'idle', 'standby', 'unavailable', 'unknown', 'closed', 'not_home', 'docked', 'inactive', 'ready', 'finished', 'paused', 'locked', 'none', '0'];
  const typeOf = (it, st) => {
    if (it.type && it.type !== 'auto') return it.type;
    const d = dom(it.entity);
    if (it.trackers) return 'person';
    if (it.power || it.today) return 'plug';
    if (['light', 'switch', 'fan', 'input_boolean', 'automation', 'siren'].includes(d)) return 'toggle';
    if (d === 'climate') return 'room';
    if (d === 'media_player') return 'media';
    if (['device_tracker', 'person'].includes(d)) return 'tracker';
    if (['button', 'input_button', 'script', 'scene'].includes(d) || it.service) return 'action';
    if (d === 'binary_sensor') return 'binary';
    if (st?.attributes?.device_class === 'battery') return 'battery';
    return 'value';
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  PH.esc = esc;
  const rgb = (st) => { const c = st?.attributes?.rgb_color; return c ? `rgb(${c.join(',')})` : null; };
  // Eine Kachel -> HTML
  PH.item = (hass, it, L, ctx = {}) => {
    const S = hass.states, T = (k) => PH.t(k, L);
    if (typeof it === 'string') it = { entity: it };
    const st = S[it.entity];
    const ty = typeOf(it, st);
    let col = it.color || ctx.color || '#ffb547';
    let name = PH.name(st, it), icon = PH.icon(st, it), val = PH.state(hass, st, L), sub = '', act = !!st && !ACTIVE_OFF.includes(st.state), extra = '', cls = '';
    let click = reg({ do: 'more', id: it.entity });
    const more = click;
    const n = (id) => PH.num(S, id);
    const fmtN = (id, d) => { const v = n(id); return v === null ? '—' : PH.fmt(v, d, L) + (S[id]?.attributes?.unit_of_measurement ? ' ' + S[id].attributes.unit_of_measurement : ''); };
    if (it.sub) sub = S[it.sub] ? PH.state(hass, S[it.sub], L) : esc(it.sub);
    switch (ty) {
      case 'toggle': {
        const d = dom(it.entity);
        click = reg({ do: 'call', service: d === 'automation' ? 'automation.toggle' : 'homeassistant.toggle', data: { entity_id: it.entity } });
        act = st?.state === 'on';
        if (act && d === 'light') { col = it.color || rgb(st) || '#ffd36b'; const b = st.attributes?.brightness; sub = sub || (b ? Math.round(b / 2.55) + ' %' : T('on')); }
        else sub = sub || (st ? (BAD.includes(st.state) ? T('offline') : T(act ? 'on' : 'off')) : '');
        val = '';
        cls = 'tg';
        if (!it.icon && d === 'light' && !act) icon = 'mdi:lightbulb-outline';
        break;
      }
      case 'action': {
        const d = dom(it.entity);
        const svc = it.service || (d === 'button' ? 'button.press' : d === 'input_button' ? 'input_button.press' : d === 'scene' ? 'scene.turn_on' : 'script.turn_on');
        click = reg({ do: 'call', service: svc, data: it.data || (it.entity ? { entity_id: it.entity } : {}), confirm: it.confirm || null });
        val = ''; sub = sub || (it.hint || ''); act = true; cls = 'ac';
        icon = it.icon || (st ? PH.icon(st, {}) : 'mdi:gesture-tap');
        if (!it.entity && !it.name) name = it.service;
        break;
      }
      case 'room': {
        const a = st?.attributes || {};
        const cur = it.temp ? n(it.temp) : a.current_temperature;
        const hum = it.humidity ? n(it.humidity) : a.current_humidity;
        const tgt = a.temperature;
        const vs = (it.valves || []).map(n).filter((v) => v !== null);
        const vmax = vs.length ? Math.max(...vs) : null;
        const wopen = (it.windows || []).some((w) => S[w]?.state === 'on' || S[w]?.state === 'open');
        act = a.hvac_action === 'heating' || (vmax !== null && vmax > 0);
        col = it.color || (wopen ? '#ffaa14' : act ? '#ff7a3d' : '#42cfff');
        icon = it.icon || (wopen ? 'mdi:window-open-variant' : act ? 'mdi:radiator' : 'mdi:radiator-disabled');
        val = cur == null || cur === '' ? T('offline') : PH.fmt(cur, 1, L) + PH.unit('°C');
        sub = [tgt != null ? T('target') + ' ' + PH.fmt(tgt, 1, L) + ' °C' : '', hum != null ? PH.fmt(hum, 0, L) + ' %' : '', vmax !== null ? '<ha-icon icon="mdi:valve"></ha-icon>' + PH.fmt(vmax, 0, L) + ' %' : '', wopen ? T('window_open') : ''].filter(Boolean).join(' · ');
        if (st && tgt != null) {
          const step = it.step || 0.5;
          const k1 = reg({ do: 'call', service: 'climate.set_temperature', data: { entity_id: it.entity, temperature: Math.round((tgt - step) * 10) / 10 } });
          const k2 = reg({ do: 'call', service: 'climate.set_temperature', data: { entity_id: it.entity, temperature: Math.round((tgt + step) * 10) / 10 } });
          extra = `<div class="bt"><span ${on(k1)}><ha-icon icon="mdi:minus"></ha-icon></span><span ${on(k2)}><ha-icon icon="mdi:plus"></ha-icon></span></div>`;
        }
        cls = 'wide';
        break;
      }
      case 'media': {
        const a = st?.attributes || {};
        act = st?.state === 'playing';
        const title = a.media_title || '', art = a.media_artist || a.media_album_name || a.app_name || '';
        val = title ? esc(title) : PH.state(hass, st, L);
        sub = title ? esc(art) || PH.state(hass, st, L) : (a.volume_level != null && st?.state !== 'off' ? '<ha-icon icon="mdi:volume-high"></ha-icon>' + Math.round(a.volume_level * 100) + ' %' : '');
        const pic = a.entity_picture_local || a.entity_picture;
        if (pic && st?.state !== 'off') extra += `<div class="art" style="background-image:url('${esc(pic)}')"></div>`;
        if (st && !BAD.includes(st.state) && st.state !== 'off') {
          const k1 = reg({ do: 'call', service: 'media_player.media_play_pause', data: { entity_id: it.entity } });
          const k2 = reg({ do: 'call', service: 'media_player.media_next_track', data: { entity_id: it.entity } });
          extra += `<div class="bt"><span ${on(k1)}><ha-icon icon="${act ? 'mdi:pause' : 'mdi:play'}"></ha-icon></span><span ${on(k2)}><ha-icon icon="mdi:skip-next"></ha-icon></span></div>`;
        }
        icon = it.icon || (/tv|fire|fernseh/i.test(it.entity) ? 'mdi:television' : 'mdi:speaker');
        cls = 'wide';
        break;
      }
      case 'person': {
        const home = PH.home(S, it.trackers || [it.entity]);
        const ts = (it.trackers || [it.entity]).map((i) => S[i]?.last_changed).filter(Boolean).sort().slice(-1)[0];
        act = home; col = it.color || '#3dffb5';
        val = T(home ? 'home' : 'away'); sub = ts ? PH.ago(ts, L) : '';
        icon = it.icon || 'mdi:account';
        click = reg({ do: 'more', id: (it.trackers || [it.entity])[0] });
        extra = `<div class="ini" style="--c:${col}">${esc(name).charAt(0)}</div>`;
        cls = 'person';
        break;
      }
      case 'online': {
        act = ['home', 'on', 'connected', 'online'].includes(st?.state);
        col = it.color || (act ? '#3dffb5' : '#ff4b3a'); val = T(act ? 'online' : 'offline');
        sub = sub || (st ? PH.ago(st.last_changed, L) : ''); icon = it.icon || (act ? 'mdi:server' : 'mdi:server-off');
        if (!act && st) cls = 'warn';
        break;
      }
      case 'tracker': {
        act = st?.state === 'home'; val = PH.state(hass, st, L); sub = st ? PH.ago(st.last_changed, L) : '';
        break;
      }
      case 'plug': {
        const pid = it.power || it.entity;
        const w = n(pid);
        const sw = it.switch ? S[it.switch] : null;
        const de2 = (v) => PH.fmt(v, 2, L);
        act = sw && sw.state === 'off' ? false : (sw && /^(light|switch)\./.test(it.switch) && it.active === 'switch' ? sw.state === 'on' : w !== null && w > (it.threshold ?? 5));
        val = w === null ? T('offline') : PH.fmt(w, 0, L) + PH.unit(S[pid]?.attributes?.unit_of_measurement || 'W');
        const alarm = (it.alarms || []).find((x) => x && ['on', 'open', 'true', 'problem'].includes(String(S[x.id]?.state).toLowerCase()));
        const td = n(it.today);
        const pr = PH.price(S, ctx.prices, 'power', 0.31);
        const pre = !sw ? '' : sw.state === 'off' ? '⏻ ' + T('switched_off') + ' · ' : (it.locked ? '🔒 ' : '');
        const tv = it.temp ? n(it.temp) : null;
        const rt = it.runtime ? n(it.runtime) : null;
        const rtm = rt === null ? null : Math.round(rt / (it.runtime_unit === 'min' ? 1 : 60));
        if (alarm) { sub = esc(alarm.label); col = '#ff4b3a'; act = true; }
        else if (td === null) sub = pre.replace(/ · $/, '');
        else sub = pre + (tv !== null ? Math.round(tv) + ' °C · ' : '') + de2(td) + ' kWh' + (it.temp ? '' : ' · ' + de2(td * pr) + ' €') +
          (rtm !== null ? ' · ' + (rtm < 60 ? rtm + ' min' : Math.floor(rtm / 60) + ' h ' + (rtm % 60) + ' min') + ' ' + T('on_time') : ' ' + T('today_l'));
        if (it.sub && S[it.sub]) sub = PH.state(hass, S[it.sub], L) + ' · ' + sub;
        icon = it.icon || 'mdi:power-plug';
        click = it.tap === 'toggle' && it.switch ? reg({ do: 'call', service: 'homeassistant.toggle', data: { entity_id: it.switch } }) : reg({ do: 'more', id: it.switch || pid });
        break;
      }
      case 'sum': {
        const ids = it.entities || [];
        const vals = ids.map(n).filter((v) => v !== null);
        const u = it.unit ?? (S[ids[0]]?.attributes?.unit_of_measurement || '');
        val = vals.length ? PH.fmt(vals.reduce((x, y) => x + y, 0) * (it.factor || 1), it.decimals ?? (/kwh|^kw$/i.test(u) ? 2 : 0), L) + (u ? PH.unit(esc(u)) : '') : T('offline');
        act = it.active_if ? (it.active_if || []).some((e) => S[e]?.state === 'on') : vals.some((v) => v > 0);
        const sm = (l) => (l || []).reduce((x, id) => x + (n(id) || 0), 0);
        if (it.month || it.total) {
          const pr = PH.price(S, ctx.prices, 'power', 0.31), m = sm(it.month), g = sm(it.total);
          sub = [it.month ? T('month_l') + ' ' + PH.fmt(m, 2, L) + ' kWh · ' + PH.fmt(m * pr, 2, L) + ' €' : '', it.total ? T('total_l') + ' ' + PH.fmt(g, 2, L) + ' kWh' : ''].filter(Boolean).join(' · ');
        }
        if (it.phases) sub = it.phases.map((id, i) => 'L' + (i + 1) + ' ' + Math.round(n(id) || 0) + ' W').join(' · ');
        icon = it.icon || 'mdi:sigma';
        click = reg({ do: 'more', id: ids[0] });
        break;
      }
      case 'appliance': {
        const de = PH.loc(L) === 'de-DE';
        const sv = (id) => (id ? S[id]?.state : undefined);
        const raw = String(sv(it.entity) ?? 'unknown').toLowerCase().replace(/[_ ]/g, '');
        const M = de ? { inactive: 'Aus', off: 'Aus', ready: 'Bereit', delayedstart: 'Startet später', run: 'Läuft', running: 'Läuft', pause: 'Pausiert', actionrequired: 'Aktion nötig', finished: 'Fertig', error: 'Fehler', aborting: 'Bricht ab', unavailable: 'nicht erreichbar', unknown: 'unbekannt' }
          : { inactive: 'Off', off: 'Off', ready: 'Ready', delayedstart: 'Delayed start', run: 'Running', running: 'Running', pause: 'Paused', actionrequired: 'Action required', finished: 'Finished', error: 'Error', aborting: 'Aborting', unavailable: 'unavailable', unknown: 'unknown' };
        const W = de ? { prog: 'Programm', rem: 'Restzeit', end: 'Fertig um', temp: 'Temperatur', pow: 'Leistung', today: 'Heute', door: 'Tür', plug: 'Steckdose aus', clock: ' Uhr' }
          : { prog: 'Program', rem: 'Remaining', end: 'Done at', temp: 'Temperature', pow: 'Power', today: 'Today', door: 'Door', plug: 'Plug off', clock: '' };
        const plugOff = it.plug && sv(it.plug) === 'off';
        const label = plugOff ? W.plug : (M[raw] || sv(it.entity) || '–');
        const running = ['run', 'running', 'delayedstart', 'pause'].includes(raw), done = raw === 'finished', err = ['error', 'actionrequired'].includes(raw);
        const p = parseFloat(sv(it.progress));
        const pc = running && !isNaN(p) ? Math.max(0, Math.min(100, p)) : done ? 100 : 0;
        const end = new Date(sv(it.end));
        const rem = running && !isNaN(end) ? Math.max(0, (end - Date.now()) / 60000) : null;
        const dur = (m) => m === null ? '–' : (m < 60 ? Math.round(m) + ' min' : Math.floor(m / 60) + ' h ' + String(Math.round(m % 60)).padStart(2, '0') + ' min');
        const doorRaw = String(sv(it.door) ?? '').toLowerCase();
        const door = (de ? { open: 'offen', closed: 'zu', locked: 'verriegelt', on: 'offen', off: 'zu' } : { open: 'open', closed: 'closed', locked: 'locked', on: 'open', off: 'closed' })[doorRaw] || (doorRaw || '–');
        const tv = parseFloat(sv(it.temp));
        const warns = (it.warn || []).filter((x) => x && ['on', 'present', 'true'].includes(String(sv(x.id)).toLowerCase()));
        const c = err ? '#ff4b3a' : done ? '#3dffb5' : (it.color || ctx.color || '#42cfff');
        const R = 46, C = 2 * Math.PI * R, rows = [];
        const prg = sv(it.program);
        if (prg && !BAD.includes(prg)) rows.push([W.prog, esc(String(prg).replace(/^.*_program_/, '').replace(/_/g, ' '))]);
        if (running) rows.push([W.rem, dur(rem)], [W.end, isNaN(end) ? '–' : end.toLocaleTimeString(PH.loc(L), { hour: '2-digit', minute: '2-digit' }) + W.clock]);
        if (it.temp) rows.push([W.temp, isNaN(tv) ? '–' : Math.round(tv) + ' °C']);
        const pw = parseFloat(sv(it.power));
        if (it.power) rows.push([W.pow, isNaN(pw) ? '–' : pw >= 1000 ? PH.fmt(pw / 1000, 2, L) + ' kW' : Math.round(pw) + ' W']);
        const en = parseFloat(sv(it.today));
        if (it.today) rows.push([W.today, isNaN(en) ? '–' : PH.fmt(en, 2, L) + ' kWh · ' + PH.fmt(en * PH.price(S, ctx.prices, 'power', 0.31), 2, L) + ' €']);
        if (it.door) rows.push([W.door, door]);
        const ic = it.icon || PH.icon(st, {});
        return `<div class="it full apx" ${on(reg({ do: 'more', id: it.entity }))}><div class="ap ${running ? 'run' : ''} ${done ? 'done' : ''} ${err ? 'err' : ''} ${doorRaw === 'open' || doorRaw === 'on' ? 'open' : ''}" style="--c:${c}">
          <div class="rg"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${R}" class="tr"/>
            <circle cx="60" cy="60" r="${R}" class="pgr${pc > 0 ? '' : ' z'}" stroke-dasharray="${(C * pc / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/>
            <circle cx="60" cy="60" r="55" class="ob"/></svg>
            <div class="aic"><ha-icon icon="${ic}"></ha-icon><b>${running && !isNaN(p) ? Math.round(pc) + ' %' : done ? '✓' : ''}</b></div></div>
          <div class="atx"><div class="anm">${esc(name)}</div><div class="sl"><i></i>${esc(label)}</div>
            ${rows.map(([k, v]) => `<div class="r"><span>${k}</span><b>${v}</b></div>`).join('')}
            ${warns.map((x) => `<span class="wn"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${esc(x.label)}</span>`).join('')}</div></div></div>`;
      }
      case 'battery': case 'level': {
        const v = n(it.entity);
        col = it.color || (v === null ? '#6b7a90' : v < 20 ? '#ff4b3a' : v < 40 ? '#ffaa14' : '#3dffb5');
        act = v !== null;
        val = v === null ? T('offline') : PH.fmt(v, 0, L) + PH.unit('%');
        if (ty === 'battery') icon = it.icon || (v === null ? 'mdi:battery-unknown' : 'mdi:battery' + (v >= 95 ? '' : v < 10 ? '-outline' : '-' + Math.floor(v / 10) * 10));
        if (v !== null) extra = `<div class="pg"><i style="width:${Math.max(2, Math.min(100, v))}%;background:${col}"></i></div>`;
        if (ty === 'battery') sub = sub || (st ? PH.ago(st.last_changed, L) : '');
        break;
      }
      case 'binary': {
        act = st?.state === 'on';
        const dc = st?.attributes?.device_class;
        if (act && ['window', 'door', 'opening', 'moisture', 'problem', 'smoke', 'gas', 'safety'].includes(dc)) col = it.color || '#ffaa14';
        if (dc === 'connectivity') { act = st?.state === 'on'; col = it.color || (act ? '#3dffb5' : '#ff4b3a'); act = true; }
        sub = sub || (st ? PH.ago(st.last_changed, L) : '');
        break;
      }
      default: {
        // Wert: Zahl mit Einheit, optional Warnschwellen
        const pr = it.price ? PH.price(S, ctx.prices, it.price, null) : null;
        const v = n(it.entity), u = it.price ? '€' : (it.unit ?? st?.attributes?.unit_of_measurement ?? '');
        if (v !== null && /^-?[\d.]+(e[-+]?\d+)?$/i.test(st.state)) {
          const x = v * (it.factor || 1) * (pr ?? 1);
          const sd = ((st.state.split('.')[1] || '').length), ax = Math.abs(x);
          const d = it.decimals ?? (it.price ? 2 : (it.factor ? (ax >= 100 ? 0 : 1) : Math.min(sd, ax >= 100 ? 0 : ax < 1 ? 4 : ax < 10 ? 2 : 1)));
          val = PH.fmt(x, d, L) + (u ? PH.unit(u) : '');
          if ((it.warn_below != null && v < it.warn_below) || (it.warn_above != null && v > it.warn_above)) { col = '#ff4b3a'; cls = 'warn'; }
          act = it.active === false ? false : true;
        } else if (st?.attributes?.device_class === 'timestamp' && !BAD.includes(st.state)) {
          const dt = new Date(st.state); val = isNaN(dt) ? st.state : dt.toLocaleString(PH.loc(L), { weekday: 'short', hour: '2-digit', minute: '2-digit' });
          act = true;
        } else act = !!st && !BAD.includes(st.state) && it.active !== false;
        if (!sub && it.humidity) sub = fmtN(it.humidity, 0);
        if (dom(it.entity) === 'input_number' || dom(it.entity) === 'number' || /select$/.test(dom(it.entity))) cls = 'inp';
      }
    }
    if (!st && ty !== 'action' && ty !== 'person') { act = false; val = T('offline'); }
    if (it.sub_text) sub = esc(it.sub_text);
    if (it.wide || cls === 'wide') cls += ' full';
    return `<div class="it ${cls} ${act ? 'on' : ''}" style="--c:${col}" ${on(click, click !== more ? more : null)}>
      <div class="ic"><ha-icon icon="${icon}"></ha-icon></div>
      <div class="tx"><span class="nm">${esc(name)}</span>${val ? `<span class="vl">${val}</span>` : ''}${sub ? `<span class="sb">${sub}</span>` : ''}</div>${extra}</div>`;
  };
  // automatische Listen
  PH.auto = (hass, kind, V) => {
    const S = hass.states;
    if (kind === 'people') return (V.people || []).map((p) => ({ type: 'person', name: p.name, color: p.color, trackers: p.trackers || [], icon: p.icon }));
    if (kind === 'batteries') {
      const B = V.batteries || {};
      const re = new RegExp(B.pattern || '(_battery|_battery_level|_batterie)$'), ex = B.exclude ? new RegExp(B.exclude) : null;
      return Object.keys(S).filter((id) => id.startsWith('sensor.') && (re.test(id) || S[id].attributes?.device_class === 'battery') && S[id].attributes?.unit_of_measurement === '%' && !(ex && ex.test(id.slice(7))))
        .map((id) => ({ entity: id, type: 'battery', v: PH.num(S, id) })).sort((a, b) => (a.v ?? 999) - (b.v ?? 999));
    }
    if (kind === 'lights') return ((V.lights || {}).entities || []).map((e) => ({ entity: e }));
    if (kind === 'media') return ((V.media || {}).players || []).map((e) => ({ entity: e }));
    if (kind === 'strings') return ((V.energy || {}).strings || []).map((e, i) => ({ entity: e, name: 'String ' + (i + 1), icon: 'mdi:solar-panel', color: ['#ffb547', '#ff9d2e', '#ff7a3d', '#ffd36b', '#ff5e3a', '#ffc070'][i % 6] }));
    if (kind === 'phases') return ((V.energy || {}).phases || []).map((e, i) => ({ entity: e, name: 'L' + (i + 1), color: '#d9c8ff', icon: 'mdi:sine-wave' }));
    if (kind === 'prices') return Object.entries(V.prices || {}).filter(([, e]) => e).map(([k, e]) => ({ entity: e }));
    return [];
  };
  // Abschnitte einer Seite
  PH.sections = (hass, V, page, self) => {
    const L = V.lang;
    const P = (V.pages || {})[page];
    let secs = Array.isArray(P) ? P : (P && P.sections) || [];
    if (V.from != null || V.to != null) secs = secs.slice(Number(V.from) || 0, V.to == null || V.to === '' ? undefined : Number(V.to));
    const out = secs.map((sec, si) => {
      if (!sec) return '';
      const ctx = { color: sec.color, prices: V.prices };
      let body = '';
      if (sec.chart) body = PH.chart(hass, Object.assign({ lang: L }, sec.chart), self);
      else if (sec.bars) body = PH.bars(hass, Object.assign({ lang: L }, sec.bars), self);
      else {
        let items = [...(sec.auto ? PH.auto(hass, sec.auto, V) : []), ...(sec.items || [])];
        if (sec.limit) items = items.slice(0, sec.limit);
        if (!items.length) return '';
        const cols = sec.columns || (sec.compact ? 3 : V.cols || 2);
        body = `<div class="gr" style="--cols:${cols}">${items.map((i) => PH.item(hass, i, L, ctx)).join('')}</div>`;
      }
      const title = V.skip_title && si === 0 ? '' : sec.key ? PH.t(sec.key, L) : (sec.title || '');
      return `<section>${title ? `<div class="hd"><ha-icon icon="${sec.icon || 'mdi:shape-outline'}"></ha-icon><b>${esc(title)}</b><i></i></div>` : ''}${body}</section>`;
    }).filter(Boolean);
    return out.join('');
  };
  PH.CSS_ITEMS = `
    .it, .bt span, [onpointerup], a { pointer-events: auto; }
    .pg0 { font-family: 'Segoe UI', Roboto, Arial, sans-serif; color: #f2f6fb; display: flex; flex-direction: column; gap: 14px; }
    section { display: flex; flex-direction: column; gap: 12px; }
    .pg0 > section + section { margin-top: 4px; }
    .hd { display: flex; align-items: center; gap: 10px; padding: 6px 2px 0; }
    .hd ha-icon { --mdc-icon-size: 22px; color: #ffb547; filter: drop-shadow(0 0 6px rgba(255,138,31,.8)); }
    .hd b { font-size: 17px; font-weight: 600; white-space: nowrap; text-shadow: 0 1px 3px rgba(0,0,0,.8); }
    .hd i { flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,138,31,.85), rgba(255,138,31,0)); box-shadow: 0 0 6px rgba(255,138,31,.6); }
    .gr { display: grid; grid-template-columns: repeat(var(--cols, 2), minmax(0, 1fr)); gap: 12px; }
    .it.full { grid-column: 1 / -1; }
    .it { position: relative; display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 14px; cursor: pointer; overflow: hidden; min-width: 0;
          background: linear-gradient(165deg, rgba(22,30,46,.55), rgba(6,10,20,.72)); -webkit-backdrop-filter: blur(16px) saturate(140%); backdrop-filter: blur(16px) saturate(140%);
          border: 1px solid rgba(255,138,31,.75); box-shadow: 0 0 16px rgba(255,120,20,.32), inset 0 0 18px rgba(255,120,20,.07), inset 0 1px 0 rgba(255,255,255,.06);
          transition: transform .15s, box-shadow .2s; }
    .it:hover { transform: translateY(-1px); box-shadow: 0 0 22px rgba(255,120,20,.45), inset 0 0 18px rgba(255,120,20,.08); }
    .it:active { transform: scale(.98); }
    .it.warn { border-color: rgba(255,75,58,.85); box-shadow: 0 0 16px rgba(255,75,58,.35); }
    .ic { flex: none; width: 46px; height: 46px; box-sizing: border-box; border-radius: 50%; display: grid; place-items: center; position: relative; z-index: 1;
          background: radial-gradient(circle at 35% 28%, rgba(70,95,130,.95), rgba(5,9,18,.95) 68%); border: 2px solid rgba(140,160,190,.35); box-shadow: 0 4px 10px rgba(0,0,0,.5); }
    .ic ha-icon { --mdc-icon-size: 24px; color: #6b7a90; }
    .it.on .ic { border-color: var(--c); box-shadow: 0 0 14px var(--c), 0 4px 10px rgba(0,0,0,.5); }
    .it.on .ic ha-icon { color: var(--c); filter: drop-shadow(0 0 4px var(--c)); }
    .tx { display: flex; flex-direction: column; min-width: 0; flex: 1; position: relative; z-index: 1; }
    .nm { font-size: 13px; color: #c9d6e8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .vl { font-size: 22px; font-weight: 700; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sb { font-size: 12px; font-weight: 600; color: #8fa3bf; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sb ha-icon, .vl ha-icon { --mdc-icon-size: 13px; vertical-align: -2px; margin-right: 2px; }
    .it.on .sb { color: var(--c); }
    .ph-u { font-size: 12px !important; }
    .it.tg .nm { font-size: 14px; color: #f2f6fb; font-weight: 600; }
    .it.tg.on { background: linear-gradient(165deg, rgba(70,52,20,.62), rgba(20,14,6,.72)); }
    .it.ac { border-style: dashed; } .it.ac .nm { font-size: 14px; color: #f2f6fb; font-weight: 600; }
    .it.inp .vl { color: #ffd9a8; }
    .bt { display: flex; gap: 6px; position: relative; z-index: 1; }
    .bt span { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(255,138,31,.6); background: rgba(10,14,24,.6); }
    .bt span:hover { box-shadow: 0 0 12px rgba(255,138,31,.6); }
    .bt span.son { border-color: #3dffb5; box-shadow: 0 0 10px rgba(61,255,181,.5); } .bt span.son ha-icon { color: #3dffb5; }
    .bt ha-icon { --mdc-icon-size: 18px; color: #ffb547; }
    .art { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: .22; filter: blur(2px) saturate(1.2); }
    .pg { position: absolute; left: 12px; right: 12px; bottom: 6px; height: 3px; border-radius: 2px; background: rgba(255,255,255,.07); }
    .pg i { display: block; height: 100%; border-radius: 2px; background: var(--c); box-shadow: 0 0 6px var(--c); }
    .ini { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center;
           font-weight: 800; color: #0b1220; background: var(--c); box-shadow: 0 0 12px var(--c); opacity: .9; }
    .it.person:not(.on) .ini { background: rgba(140,160,190,.25); color: #c9d6e8; box-shadow: none; }
    .none { color: #8fa3bf; padding: 18px 4px; }
    .it.apx { display: block; padding: 14px 16px; }
    .ap { display: flex; align-items: center; gap: 16px; }
    .rg { position: relative; flex: 0 0 112px; width: 112px; height: 112px; }
    .rg svg { width: 100%; height: 100%; overflow: visible; }
    .tr { fill: rgba(8,14,26,.85); stroke: rgba(140,160,190,.18); stroke-width: 9; }
    .pgr { fill: none; stroke: var(--c); stroke-width: 9; stroke-linecap: round; filter: drop-shadow(0 0 6px var(--c)); transition: stroke-dasharray 1s ease; }
    .pgr.z { opacity: 0; }
    .ob { fill: none; stroke: var(--c); stroke-width: 1.5; stroke-dasharray: 4 9; opacity: .25; transform-box: fill-box; transform-origin: center; }
    .ap.run .ob { opacity: .8; animation: apSpin 8s linear infinite; }
    .ap.run .rg { animation: apPulse 2.4s ease-in-out infinite; border-radius: 50%; }
    .aic { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
    .aic ha-icon { --mdc-icon-size: 34px; color: var(--c); filter: drop-shadow(0 0 6px var(--c)); }
    .ap:not(.run):not(.done):not(.err) .aic ha-icon { color: #8fa3bf; filter: none; }
    .aic b { font-size: 14px; font-weight: 700; }
    .ap.run .aic ha-icon { animation: apBob 2s ease-in-out infinite; }
    .ap.done .aic b { color: #3dffb5; font-size: 18px; }
    .atx { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
    .anm { font-size: 13px; color: #c9d6e8; }
    .sl { display: flex; align-items: center; gap: 8px; font-size: 22px; font-weight: 700; }
    .sl i { width: 10px; height: 10px; border-radius: 50%; background: #6b7a90; }
    .ap.run .sl i, .ap.done .sl i, .ap.err .sl i { background: var(--c); box-shadow: 0 0 8px var(--c); animation: apBlink 1.6s ease-in-out infinite; }
    .r { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; border-bottom: 1px dashed rgba(255,255,255,.12); padding-bottom: 3px; }
    .r span { color: #c9d6e8; } .r b { font-weight: 600; white-space: nowrap; }
    .ap.open .r:last-of-type b { color: #ffb547; }
    .wn { display: inline-flex; align-items: center; gap: 5px; align-self: flex-start; padding: 2px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
          color: #ffc65a; border: 1px solid #ffaa14; background: rgba(110,60,5,.55); animation: apBlink 1.8s ease-in-out infinite; }
    .wn ha-icon { --mdc-icon-size: 14px; }
    @keyframes apSpin { to { transform: rotate(360deg); } }
    @keyframes apPulse { 50% { box-shadow: 0 0 22px var(--c); } }
    @keyframes apBob { 50% { transform: translateY(-3px); } }
    @keyframes apBlink { 50% { opacity: .45; } }
    @media (max-width: 600px) { .gr { gap: 8px; } .it { padding: 10px 11px; gap: 10px; } .ic { width: 40px; height: 40px; } .vl { font-size: 18px; } .rg { flex-basis: 90px; width: 90px; height: 90px; } }
  `;

  /* ---------------- Diagramme ---------------- */
  PH.CSS_CHART = `
    .cw { font-family: 'Segoe UI', Roboto, Arial, sans-serif; }
    .chd { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
    .chd b { font-size: 15px; font-weight: 600; color: #f2f6fb; }
    .lv { display: inline-flex; align-items: center; gap: 5px; padding: 0 7px; height: 16px; border-radius: 6px; font-size: 9.5px; font-weight: 700; letter-spacing: .08em;
          color: #ff9d4a; border: 1px solid rgba(255,138,31,.7); background: rgba(255,138,31,.12); }
    .lv i { width: 6px; height: 6px; border-radius: 50%; background: #ff8a1f; box-shadow: 0 0 6px #ff8a1f; animation: chBlink 1.6s ease-in-out infinite; }
    .ch { display: block; width: 100%; overflow: visible; }
    .gl { stroke: rgba(150,175,210,.13); stroke-dasharray: 3 3; vector-effect: non-scaling-stroke; }
    .yl, .xl { fill: #8fa3bf; font-size: 12px; font-family: 'Segoe UI', Roboto, Arial, sans-serif; }
    .ln { fill: none; stroke-width: 2.4; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 3px var(--c)); stroke-linejoin: round; }
    .nw { stroke: #ff8a1f; stroke-width: 1.5; stroke-dasharray: 4 4; vector-effect: non-scaling-stroke; opacity: .8; }
    .br { filter: drop-shadow(0 0 4px var(--c)); }
    .lgs { display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 6px; font-size: 12.5px; color: #c9d6e8; }
    .lg { display: inline-flex; align-items: center; gap: 6px; } .lg i { width: 10px; height: 10px; border-radius: 50%; } .lg b { color: #fff; font-weight: 700; }
    .none { color: #8fa3bf; padding: 18px 0; }
    @keyframes chBlink { 50% { opacity: .3; } }
  `;
  const cache = () => (window._phChart = window._phChart || {});
  const fetchOnce = (key, ttl, fn, self) => {
    const C = cache(), ent = C[key];
    if ((!ent || Date.now() - ent.t > ttl) && !(ent && ent.loading)) {
      C[key] = Object.assign(ent || {}, { loading: true });
      try {
        Promise.resolve(fn()).then((r) => { C[key] = { t: Date.now(), data: r || {}, loading: false }; try { self && self.requestUpdate && self.requestUpdate(); } catch (e) { /* egal */ } })
          .catch((e) => { C[key] = { t: Date.now(), data: {}, err: String(e && e.message || e), loading: false }; });
      } catch (e) { C[key] = { t: Date.now(), data: {}, err: String(e), loading: false }; }
    }
    return C[key] && C[key].data;
  };
  // Anzeigename einer Entität aus der Config (Kachel-Name, auch über temp/valves eines Raums)
  PH.nameOf = (V, id) => {
    const P = (V && V.pages) || {};
    for (const pg of Object.values(P)) for (const sec of (Array.isArray(pg) ? pg : (pg && pg.sections) || [])) for (const it of (sec && sec.items) || []) {
      if (!it || typeof it !== 'object' || !it.name) continue;
      if (it.entity === id || it.temp === id || it.power === id) return it.name;
      const vi = (it.valves || []).indexOf(id); if (vi >= 0) return it.name + ((it.valves || []).length > 1 ? ' ' + (vi + 1) : '');
    }
    return null;
  };
  PH.chart = (hass, V, self) => {
    const L = V.lang, T = (k) => PH.t(k, L), loc = PH.loc(L), states = hass.states;
    const S = (V.series || []).filter((s) => s && s.id);
    const title = V.title_key ? T(V.title_key) : (V.title || '');
    const head = `<style>${PH.CSS_CHART}</style><div class="cw"><div class="chd"><b>${esc(title)}</b>${V.live === false ? '' : `<span class="lv"><i></i>${T('live')}</span>`}</div>`;
    if (!S.length) return head + `<div class="none">${T('no_data')}</div></div>`;
    const now = new Date();
    const today = V.today ?? !V.hours;
    const start = today ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : new Date(now - (V.hours || 24) * 36e5);
    const span = today ? 24 * 36e5 : (V.hours || 24) * 36e5;
    const ids = [...new Set(S.map((s) => s.id))];
    const data = fetchOnce(ids.join(',') + '|' + Math.floor(start.getTime() / 6e4), 110000, () => hass.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), end_time: now.toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false }), self);
    if (!data) return head + `<div class="none">${T('loading')}</div></div>`;
    const unit = V.unit ?? 'kW';
    const g = Math.max(1, Number(V.group) || Math.max(5, Math.round(span / 36e5 * 60 / 144))) * 60000;
    const nB = Math.ceil(span / g), nowB = Math.min(nB - 1, Math.floor((now - start) / g));
    const tf = (s, x) => {
      const u = states[s.id]?.attributes?.unit_of_measurement;
      const m = s.mode || (unit === 'kW' ? 'kw' : 'raw');
      const k = m !== 'raw' && u !== 'kW' && u !== 'kWh' && unit === 'kW' ? x / 1000 : x;
      return (m === 'pos' ? Math.max(0, k) : m === 'neg' ? Math.max(0, -k) : k) * (s.factor || 1);
    };
    const lines = S.map((s) => {
      const raw = (data[s.id] || []).map((p) => [((p.lu || p.lc || 0) * 1000), parseFloat(p.s)]).filter((p) => !isNaN(p[1]));
      const sum = new Array(nB).fill(0), cnt = new Array(nB).fill(0);
      raw.forEach(([t, v]) => { const b = Math.floor((t - start) / g); if (b >= 0 && b < nB) { sum[b] += tf(s, v); cnt[b]++; } });
      let last = raw.length ? tf(s, raw.filter((p) => p[0] < start.getTime()).slice(-1)[0]?.[1] ?? raw[0][1]) : null;
      const vals = [];
      for (let b = 0; b <= nowB; b++) { if (cnt[b]) last = sum[b] / cnt[b]; vals.push(last); }
      const cur = PH.num(states, s.id);
      return { ...s, vals: vals.map((v) => v === null ? null : (s.invert ? -v : v)), cur: cur === null ? null : tf(s, cur) };
    });
    const all = lines.flatMap((l) => l.vals).filter((v) => v !== null);
    if (!all.length) return head + `<div class="none">${T('no_data')}</div></div>`;
    const zero = V.zero !== false;
    let lo = V.min ?? (zero ? Math.min(0, ...all) : Math.min(...all)), hi = V.max ?? (zero ? Math.max(0, ...all) : Math.max(...all));
    if (hi - lo < 1e-6) { hi = lo + 1; }
    const pad = (hi - lo) * .08; if (V.max == null) hi += pad; if (V.min == null && (lo < 0 || !zero)) lo -= pad;
    if (V.min != null || V.max != null) lines.forEach((l) => { l.vals = l.vals.map((v) => v === null ? null : Math.max(lo, Math.min(hi, v))); });
    const W = 1000, H = Math.max(120, Number(V.height) || 240), ml = 46, mr = 10, mt = 8, mb = 22;
    const X = (b) => ml + (b + .5) / nB * (W - ml - mr), Y = (v) => mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb);
    const y0 = Y(Math.max(lo, Math.min(hi, zero ? 0 : lo)));
    const dec = Number(V.decimals ?? 1);
    let grid = '';
    for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, y = Y(v); const vv = Math.abs(v) < 1e-9 ? 0 : v; grid += `<line x1="${ml}" x2="${W - mr}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" class="gl"/><text x="${ml - 6}" y="${(y + 4).toFixed(1)}" class="yl" text-anchor="end">${PH.fmt(vv, Math.abs(hi - lo) < 5 ? dec : 0, L).replace(/^-(0[,.]?0*)$/, '$1')}</text>`; }
    const hstep = span <= 26 * 36e5 ? 3 : span <= 50 * 36e5 ? 6 : span <= 8 * 864e5 ? 24 : 24 * 7;
    for (let h = 0; h * 36e5 <= span; h += hstep) { const x = ml + h * 36e5 / span * (W - ml - mr); const d = new Date(start.getTime() + h * 36e5); grid += `<text x="${x.toFixed(1)}" y="${H - 5}" class="xl" text-anchor="middle">${span > 50 * 36e5 ? d.toLocaleDateString(loc, span > 8 * 864e5 ? { day: '2-digit', month: '2-digit' } : { weekday: 'short' }) : String(d.getHours()).padStart(2, '0') + ':00'}</text>`; }
    const uid = Math.random().toString(36).slice(2, 7);
    const paths = lines.map((l, i) => {
      const pts = l.vals.map((v, b) => v === null ? null : [X(b), Y(v)]).filter(Boolean);
      if (pts.length < 2) return '';
      const d = pts.map((p, k) => (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      const area = d + ` L${pts[pts.length - 1][0].toFixed(1)} ${y0.toFixed(1)} L${pts[0][0].toFixed(1)} ${y0.toFixed(1)} Z`;
      const c = l.color || '#ffb547';
      return `<defs><linearGradient id="g${uid}${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="${l.invert ? .05 : (V.fill === false ? 0 : .42)}"/><stop offset="1" stop-color="${c}" stop-opacity="${l.invert ? .42 : .03}"/></linearGradient></defs>
        ${V.fill === false ? '' : `<path d="${area}" fill="url(#g${uid}${i})"/>`}<path d="${d}" class="ln" style="stroke:${c};--c:${c}"/>`;
    }).join('');
    const nx = X(nowB);
    const legend = lines.map((l) => `<span class="lg"><i style="background:${l.color};box-shadow:0 0 6px ${l.color}"></i>${l.key ? T(l.key) : esc(l.name || PH.nameOf(V, l.id) || states[l.id]?.attributes?.friendly_name || l.id)}${l.cur !== null ? ' <b>' + PH.fmt(unit === 'kW' ? Math.abs(l.cur) : l.cur, dec, L) + ' ' + (unit || states[l.id]?.attributes?.unit_of_measurement || '') + '</b>' : ''}</span>`).join('');
    return head + `<svg class="ch" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px">${grid}${paths}
      <line x1="${nx.toFixed(1)}" x2="${nx.toFixed(1)}" y1="${mt}" y2="${H - mb}" class="nw"/></svg><div class="lgs">${legend}</div></div>`;
  };
  // Balken je Tag/Monat aus der Langzeitstatistik (Änderung = Verbrauch/Ertrag je Zeitraum)
  //   V.series [{ id, key|name, color, factor, price: power|feed_in }], V.days (30) | V.months (12), V.unit ('kWh'), V.stacked
  PH.bars = (hass, V, self) => {
    const L = V.lang, T = (k) => PH.t(k, L), loc = PH.loc(L), states = hass.states;
    const S = (V.series || []).filter((s) => s && s.id);
    const title = V.title_key ? T(V.title_key) : (V.title || '');
    const head = `<style>${PH.CSS_CHART}</style><div class="cw"><div class="chd"><b>${esc(title)}</b></div>`;
    if (!S.length) return head + `<div class="none">${T('no_data')}</div></div>`;
    const months = !!V.months, n = months ? V.months : (V.days || 30);
    const now = new Date();
    const start = months ? new Date(now.getFullYear(), now.getMonth() - n + 1, 1) : new Date(now.getFullYear(), now.getMonth(), now.getDate() - n + 1);
    const ids = [...new Set(S.map((s) => s.id))];
    const data = fetchOnce('bars|' + ids.join(',') + '|' + (months ? 'm' : 'd') + n + '|' + start.toDateString(), 600000, () => hass.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(),
      statistic_ids: ids, period: months ? 'month' : 'day', types: ['change'] }), self);
    if (!data) return head + `<div class="none">${T('loading')}</div></div>`;
    const keyOf = (d) => months ? d.getFullYear() + '-' + d.getMonth() : d.toDateString();
    const slots = Array.from({ length: n }, (_, i) => months ? new Date(start.getFullYear(), start.getMonth() + i, 1) : new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
    const pr = (s) => s.price ? PH.price(states, V.prices, s.price, s.price === 'feed_in' ? 0.08 : 0.30) : 1;
    const rows = S.map((s) => {
      const m = {};
      (data[s.id] || []).forEach((p) => { const d = new Date(typeof p.start === 'number' ? p.start : p.start); m[keyOf(d)] = (m[keyOf(d)] || 0) + Math.max(0, Number(p.change) || 0); });
      return { ...s, vals: slots.map((d) => (m[keyOf(d)] || 0) * (s.factor || 1) * pr(s)) };
    });
    const stacked = !!V.stacked;
    const tot = slots.map((_, i) => rows.reduce((a, r) => a + r.vals[i], 0));
    const hi = Math.max(.1, ...(stacked ? tot : rows.flatMap((r) => r.vals))) * 1.08;
    const W = 1000, H = Math.max(120, Number(V.height) || 220), ml = 46, mr = 10, mt = 8, mb = 22;
    const bw = (W - ml - mr) / n, Y = (v) => mt + (1 - v / hi) * (H - mt - mb);
    const dec = Number(V.decimals ?? (hi < 10 ? 1 : 0));
    let g = '';
    for (let i = 0; i <= 4; i++) { const v = hi * i / 4, y = Y(v); g += `<line x1="${ml}" x2="${W - mr}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" class="gl"/><text x="${ml - 6}" y="${(y + 4).toFixed(1)}" class="yl" text-anchor="end">${PH.fmt(v, hi < 5 ? 1 : 0, L)}</text>`; }
    const lab = Math.ceil(n / 12);
    slots.forEach((d, i) => { if (i % lab === 0) g += `<text x="${(ml + (i + .5) * bw).toFixed(1)}" y="${H - 5}" class="xl" text-anchor="middle">${months ? d.toLocaleDateString(loc, { month: 'short' }) : d.toLocaleDateString(loc, { day: '2-digit', month: '2-digit' })}</text>`; });
    let bars = '';
    slots.forEach((_, i) => {
      let acc = 0;
      rows.forEach((r, k) => {
        const v = r.vals[i]; if (!v) return;
        const w = stacked ? bw * .7 : bw * .78 / rows.length, x = ml + i * bw + bw * (stacked ? .15 : .11) + (stacked ? 0 : k * w);
        const y1 = Y(stacked ? acc + v : v), y2 = Y(stacked ? acc : 0); acc += v;
        bars += `<rect class="br" x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${Math.max(1, w - 1.5).toFixed(1)}" height="${Math.max(0, y2 - y1).toFixed(1)}" rx="2" fill="${r.color}" style="--c:${r.color}"><title>${PH.fmt(v, dec, L)} ${V.unit || 'kWh'}</title></rect>`;
      });
    });
    const unit = V.unit || 'kWh';
    const legend = rows.map((r) => { const sum = r.vals.reduce((a, b) => a + b, 0); const cp = r.cost ? PH.price(states, V.prices, r.cost, 0.30) : 0;
      return `<span class="lg"><i style="background:${r.color};box-shadow:0 0 6px ${r.color}"></i>${r.key ? T(r.key) : esc(r.name || r.id)} <b>${PH.fmt(sum, unit === '€' ? 2 : dec, L)} ${unit}</b>${cp ? ` · ≈ <b>${PH.fmt(sum * cp, 2, L)} €</b>` : ''}</span>`; }).join('');
    return head + `<svg class="ch" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px">${g}${bars}</svg><div class="lgs">${legend}</div></div>`;
  };
  // Wettervorhersage abonnieren (daily | hourly)
  PH.forecast = (hass, id, type, self) => {
    const C = (window._phFc = window._phFc || {}), k = id + '|' + type;
    if (!C[k]) {
      C[k] = { list: null };
      try {
        hass.connection.subscribeMessage((m) => { C[k].list = m.forecast || []; try { self && self.requestUpdate && self.requestUpdate(); } catch (e) { /* egal */ } },
          { type: 'weather/subscribe_forecast', entity_id: id, forecast_type: type }).then((u) => { C[k].unsub = u; }).catch(() => { C[k].list = []; });
      } catch (e) { C[k].list = []; }
    }
    return C[k].list;
  };
  PH.wicon = (c) => ({ sunny: 'mdi:weather-sunny', 'clear-night': 'mdi:weather-night', partlycloudy: 'mdi:weather-partly-cloudy', cloudy: 'mdi:weather-cloudy', rainy: 'mdi:weather-rainy',
    pouring: 'mdi:weather-pouring', snowy: 'mdi:weather-snowy', 'snowy-rainy': 'mdi:weather-snowy-rainy', fog: 'mdi:weather-fog', windy: 'mdi:weather-windy',
    'windy-variant': 'mdi:weather-windy-variant', lightning: 'mdi:weather-lightning', 'lightning-rainy': 'mdi:weather-lightning-rainy', hail: 'mdi:weather-hail', exceptional: 'mdi:alert' }[c] || 'mdi:weather-partly-cloudy');

  /* Hintergrund aus der Config (background: preset | image | dim) – setzt --perihel-bg,
     das Theme nutzt es für lovelace-background. */
  PH.bg = (V) => {
    const B = (V && V.background) || {};
    const own = !!B.image;
    const img = own ? B.image : (String(B.preset || 'tag').startsWith('n') ? '/perihel_static/perihel-bg-nacht.svg' : '/perihel_static/perihel-bg.svg') + '?v=' + PH.version;
    const auto = own ? 0.45 : (img.includes('nacht') ? 0.45 : 0.15);
    const d = Math.max(0, Math.min(0.95, B.dim === '' || B.dim == null || isNaN(Number(B.dim)) ? auto : Number(B.dim)));
    const v = `linear-gradient(180deg, rgba(5,10,18,${(d * 0.75).toFixed(2)}), rgba(5,10,18,${d.toFixed(2)})) fixed, center / cover no-repeat fixed url("${img}"), #0b1220`;
    if (PH._bg === v) return;
    PH._bg = v;
    try { document.documentElement.style.setProperty('--perihel-bg', v); } catch (e) { /* egal */ }
  };
  /* Zustand sicher lesen: fehlt die Entität (nicht konfiguriert), gibt es einen „nicht verfügbar“-Platzhalter. */
  PH.st = (S, id) => (id && S && S[id]) || { entity_id: id || '', state: 'unavailable', attributes: {}, last_changed: new Date(0).toISOString(), last_updated: new Date(0).toISOString() };
  /* Namensanfang der Fahrzeug-Entitäten: aus ev.prefix oder automatisch aus den eingetragenen Entitäten. */
  PH.evPrefix = (E) => {
    E = E || {};
    if (E.prefix) return E.prefix;
    const SUF = /_(hvbattery_charge|extrapolated_battery|battery_level|battery|driving_range|range|odometer|doors_lock|lock|location|ev_charger|charging|precondition|lock_trunk|trunk|time_to_charge_l2|charging_rate|12v_battery|last_status_update_at|last_location_update_at|distance_to_service|days_till_service_needed|charging_level_pref)$/;
    for (const k of ['soc', 'range', 'odometer', 'lock', 'location', 'plugged', 'charging', 'soc_alt']) {
      const id = String(E[k] || ''); const o = id.split('.')[1] || '';
      if (SUF.test(o)) return o.replace(SUF, '');
    }
    return 'ev';
  };
  /* Ist die Entität eingetragen und in HA vorhanden? */
  PH.has = (S, id) => !!(id && S && S[id]);
  /* Symbol-Schlüssel der Verbraucher-Animation aus Name/Icon raten */
  PH.icKey = (g) => {
    const s = ((g && (g.name || g.title)) || '') + ' ' + ((g && g.icon) || '');
    if (/küche|kueche|kitchen|kühl|kuehl|fridge|freez|stove|herd|ofen|kaffee|coffee/i.test(s)) return 'kueche';
    if (/wäsche|waesche|wasch|laundry|wash|trockn|dryer/i.test(s)) return 'waesche';
    if (/wallbox|e-?auto|\bev\b|car|charger|lade/i.test(s)) return 'wallbox';
    if (/heiz|heat|radiator|wärme|waerme/i.test(s)) return 'heizen';
    if (/licht|light|lamp|bulb/i.test(s)) return 'licht';
    if (/server|netz|network|rack|nas|router|pve/i.test(s)) return 'server';
    return 'buero';
  };
  /* Verbraucher-Gruppen: energy.consumer_groups oder automatisch aus pages.energy_consumers */
  PH.cgroups = (v, mode) => {
    v = v || {};
    const E = v.energy || {}, EV = v.ev || {}, PAL = ['#ff8a1f', '#7aa8ff', '#3dffb5', '#ff7a3d', '#ffd36b', '#c38bff', '#ff5e7a', '#42cfff'];
    let G = Array.isArray(E.consumer_groups) && E.consumer_groups.length ? E.consumer_groups : null;
    if (!G) {
      G = [];
      for (const sec of ((v.pages || {}).energy_consumers || [])) {
        const items = sec.items || [];
        const devices = items.filter((it) => it && (it.type === 'plug' || it.today || it.total)).map((it) => ({ name: it.name || it.entity, power: it.entity, today: it.today, total: it.total }));
        const running = items.filter((it) => it && it.type === 'appliance').map((it) => ({ id: it.entity, label: (it.name || '') + ' läuft' }));
        if (devices.length) G.push({ name: sec.title || '', icon: sec.icon, color: (items.find((it) => it && it.color) || {}).color, devices, running });
      }
      if (EV.charger_power && !G.some((g) => PH.icKey(g) === 'wallbox')) G.push({ name: 'Wallbox', icon: 'wallbox', color: '#3dffb5', devices: [{ name: EV.name || 'E-Auto', power: EV.charger_power, today: EV.energy_today, total: EV.wb_energy_total }] });
    }
    return G.map((g, i) => {
      const key = g.key || g.icon && /^[a-z]+$/.test(g.icon) && g.icon || PH.icKey(g);
      const dev = (g.devices || g.dev || []).map((d) => {
        const t = d.today || d.t;
        return { name: d.name || '', p: d.power || d.p, t, e: d.total || d.e || (typeof t === 'string' && /_today$/.test(t) ? t.replace(/_today$/, '_total') : undefined) };
      });
      const col = g.color || g.col || PAL[i % PAL.length];
      if (mode === 'cost') return { name: g.name, col, dev: dev.filter((d) => d.e).map((d) => ({ name: d.name, e: d.e })) };
      return { key, name: g.name, ic: key, col, running: g.running || [], dev: dev.filter((d) => d.p || d.t).map((d) => ({ name: d.name, p: d.p, t: d.t })) };
    }).filter((g) => g.dev.length);
  };
  /* Räume fürs Heizungs-Haus: heating.rooms oder automatisch aus pages.heating */
  PH.rooms = (v) => {
    const H = (v && v.heating) || {};
    if (Array.isArray(H.rooms) && H.rooms.length) return H.rooms;
    const out = [];
    for (const sec of ((v && v.pages) || {}).heating || []) {
      const up = /\bog\b|ober|upper|1\.\s*(og|stock)|dach|attic/i.test(sec.title || '');
      for (const it of sec.items || []) {
        if (!it || !(it.type === 'room' || String(it.entity || '').startsWith('climate.'))) continue;
        out.push({ name: it.name || it.entity, climate: it.entity, temp: it.temp, valves: it.valves || [], windows: it.windows || [], floor: it.floor || (up ? 'og' : null) });
      }
    }
    const half = Math.ceil(out.length / 2);
    if (!out.some((r) => r.floor)) out.forEach((r, i) => { r.floor = i < half ? 'eg' : 'og'; });
    else out.forEach((r) => { r.floor = r.floor || 'eg'; });
    return out;
  };
  /* Heizkörper-Thermostate: heating.thermostats oder automatisch aus heating.valves */
  PH.thermostats = (v) => {
    const H = (v && v.heating) || {};
    if (Array.isArray(H.thermostats) && H.thermostats.length) return H.thermostats;
    return (H.valves || []).map((id, i) => ({ name: 'HK ' + (i + 1), valve: id }));
  };
  window.PH = PH;

  /* ---------------- Lite-Modus + Scrollbalken ---------------- */
  const ua = navigator.userAgent || '';
  let force = null;
  try {
    const p = new URLSearchParams(location.search).get('lite');
    if (p !== null) localStorage.setItem('phLite', p);
    force = localStorage.getItem('phLite');
  } catch (e) { /* ohne Speicher -> automatisch */ }
  const isWeak = /Silk|AEO[A-Z]{2}|Echo Show/i.test(ua) || (/Android/i.test(ua) && screen.width === 1280 && screen.height === 800);
  const lite = force === '1' ? true : force === '0' ? false : isWeak;
  PH.lite = lite;
  PH.full = true;

  const CSS = `
    * { scrollbar-width: none !important; }
    *::-webkit-scrollbar { width: 0 !important; height: 0 !important; display: none !important; }
  ` + (lite ? `
    *, *::before, *::after { animation: none !important; transition: none !important;
      backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
  ` : '');

  let sheet = null;
  try { sheet = new CSSStyleSheet(); sheet.replaceSync(CSS); } catch (e) { sheet = null; }
  const apply = (root) => {
    if (!root) return;
    try {
      if (sheet && 'adoptedStyleSheets' in root) {
        if (!root.adoptedStyleSheets.includes(sheet)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
        return;
      }
    } catch (e) { /* Fallback */ }
    if (root.__phStyle) return;
    const st = document.createElement('style');
    st.textContent = CSS;
    (root === document ? document.head : root).appendChild(st);
    root.__phStyle = true;
  };
  const origAttach = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (init) {
    const root = origAttach.call(this, init);
    queueMicrotask(() => apply(root));
    setTimeout(() => apply(root), 0);
    return root;
  };
  const walk = (node) => {
    apply(node);
    const els = node.querySelectorAll ? node.querySelectorAll('*') : [];
    for (const el of els) if (el.shadowRoot) walk(el.shadowRoot);
  };
  const walkAll = () => { try { walk(document); } catch (e) { /* egal */ } };
  walkAll(); setTimeout(walkAll, 1500); setTimeout(walkAll, 5000);

  if (lite) {
    const prev = window.Apex || {};
    window.Apex = Object.assign({}, prev, { chart: Object.assign({}, prev.chart, { animations: { enabled: false } }) });
  }

  console.info(`%c PERIHEL %c v${PH.version} · ${lite ? 'Lite' : 'Standard'} · by Let-IT-Worxx `,
    'background:#ff8a1f;color:#000;font-weight:700', 'background:#0b1220;color:#fff');
})();
