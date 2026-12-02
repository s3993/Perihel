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
 * Ressource: /local/perihel/perihel.js  (JavaScript-Modul)
 */
(() => {
  if (window.PH && window.PH.version) return;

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
    version: '0.2.0',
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
