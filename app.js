const map = L.map('map').setView([51.1, 10.4], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 19
}).addTo(map);

const layers = {
  flood: L.layerGroup(),
  quake: L.layerGroup(),
  nuclear: L.layerGroup(),
  airports: L.layerGroup(),
  rail: L.layerGroup(),
  waldbrand: L.layerGroup(),
  starkregen: L.layerGroup(),
  klimaatlas: L.layerGroup(),
  bergbau: L.layerGroup(),
  approach: L.layerGroup(),
  kraftwerke: L.layerGroup(),
  stoerfall: L.layerGroup(),
  flood_by: L.layerGroup(),
  quake_rlp: L.layerGroup(),
  quake_eu: L.layerGroup()
};

// Hochwasser: vorerst Hinweis (WMS aktuell nicht stabil erreichbar)
// Hochwasser NRW (HQ100)
const floodWms = L.tileLayer.wms('https://www.wms.nrw.de/umwelt/HW_Gefahrenkarte', {
  layers: 'Tiefen_Ueberflutungsgebiet_mw',
  styles: '',
  version: '1.1.1',
  format: 'image/png',
  transparent: true,
  opacity: 0.6,
  attribution: 'Hochwasser HQ100: Land NRW (LANUV)'
});
layers.flood.addLayer(floodWms);
// EU Seismic Hazard (GFZ)
const quakeEu = L.tileLayer.wms('https://sdi.gfz.de/geoserver/geonode/seismic_hazard/ows', {
  layers: 'seismic_hazard',
  styles: '',
  version: '1.1.1',
  format: 'image/png',
  transparent: true,
  opacity: 0.6,
  attribution: 'Seismic Hazard: GFZ / GEM'
});
layers.quake_eu.addLayer(quakeEu);

// Starkregen (BKG Hinweiskarte, außergewöhnliches Ereignis)
const starkregenWms = L.tileLayer.wms('https://sgx.geodatenzentrum.de/wms_starkregen', {
  layers: 'tiefe_agw',
  format: 'image/png',
  transparent: true,
  opacity: 0.65,
  attribution: 'Starkregen: BKG Hinweiskarte'
});
layers.starkregen.addLayer(starkregenWms);
// Klimaatlas NRW – Waldbrandgefahr (Tage mit Index ≥ 4)
const klimaatlasWms = L.tileLayer.wms('https://www.wms.nrw.de/umwelt/klimaanpassung_wald', {
  layers: '79',
  format: 'image/png',
  transparent: true,
  opacity: 0.6,
  attribution: 'Waldbrandgefahr: LANUV Klimaatlas NRW'
});
layers.klimaatlas.addLayer(klimaatlasWms);
// Bergbauberechtigungen NRW
const bergbauWms = L.tileLayer.wms('https://www.wms.nrw.de/wms/bebu', {
  layers: '0,1,2,3,4,5,6',
  format: 'image/png',
  transparent: true,
  opacity: 0.5,
  attribution: 'Bergbauberechtigungen: Bezirksregierung Arnsberg'
});
layers.bergbau.addLayer(bergbauWms);
// Anfluggebiete NRW
const approachLayer = L.geoJSON(APPROACH_AREAS, {
  style: {
    color: '#6366f1',
    weight: 1,
    opacity: 0.5,
    fillColor: '#818cf8',
    fillOpacity: 0.2
  },
  onEachFeature: (f, layer) => {
    layer.bindPopup(`<b>Anfluggebiet</b><br>${f.properties.name}<br>Richtung ca. ${f.properties.bearing}°`);
  }
});
layers.approach.addLayer(approachLayer);
// Kraftwerke (Erneuerbare NRW)
const kraftWms = L.tileLayer.wms('https://www.wms.nrw.de/umwelt/erneuerbare_energien_nrw', {
  layers: 'Freiflaechen_PVinbetrieb,Gebaeudeflaechen_PVinbetrieb',
  styles: '',
  version: '1.3.0',
  format: 'image/png',
  transparent: true,
  opacity: 0.7,
  attribution: 'Kraftwerke: LANUV Energieatlas'
});
layers.kraftwerke.addLayer(kraftWms);
// Konventionelle Großkraftwerke (Auswahl)
const KONV_KRAFT = [
  { name: "Neurath", lat: 51.036, lng: 6.613, type: "Braunkohle" },
  { name: "Niederaußem", lat: 50.997, lng: 6.670, type: "Braunkohle" },
  { name: "Weisweiler", lat: 50.835, lng: 6.320, type: "Braunkohle" },
  { name: "Datteln 4", lat: 51.630, lng: 7.350, type: "Steinkohle" },
  { name: "Lünen", lat: 51.616, lng: 7.520, type: "Steinkohle" },
  { name: "Ibbenbüren", lat: 52.289, lng: 7.735, type: "Steinkohle" }
];
KONV_KRAFT.forEach(k => {
  L.circleMarker([k.lat, k.lng], {
    radius: 7, color: '#dc2626', fillColor: '#f87171', fillOpacity: 0.8, weight: 1
  }).bindPopup(`<b>${k.name}</b><br>${k.type}`).addTo(layers.kraftwerke);
});







// Erdbebenzonen
// Erdbebenzonen NRW (WMS)
const quakeWms = L.tileLayer.wms('https://www.wms.nrw.de/gd/erdbeben', {
  layers: 'Erdbebenzonen',
  format: 'image/png',
  transparent: true,
  opacity: 0.55,
  attribution: 'Erdbebenzonen: Geologischer Dienst NRW'
});
layers.quake.addLayer(quakeWms);

// Nukleare Standorte
NUCLEAR_SITES.forEach(s => {
  const m = L.circleMarker([s.lat, s.lng], {
    radius: 8,
    color: '#b91c1c',
    fillColor: '#ef4444',
    fillOpacity: 0.9,
    weight: 2
  }).bindPopup(`<b>${s.name}</b><br>${s.type}`);
  layers.nuclear.addLayer(m);
});
// Strahlenschutz-Planungszonen
NUCLEAR_SITES.forEach(s => {
  if (s.type.includes('KKW')) {
    // Zentralzone 5 km
    L.circle([s.lat, s.lng], {
      radius: 5000,
      color: '#ef4444',
      weight: 1,
      fillColor: '#ef4444',
      fillOpacity: 0.08
    }).bindPopup(`<b>${s.name}</b><br>Zentralzone (~5 km)<br>Evakuierung vorgeplant`).addTo(layers.nuclear);
    // Mittelzone 20 km
    L.circle([s.lat, s.lng], {
      radius: 20000,
      color: '#f97316',
      weight: 1,
      fillColor: '#f97316',
      fillOpacity: 0.04
    }).bindPopup(`<b>${s.name}</b><br>Mittelzone (~20 km)<br>Evakuierung / Jodblockade vorgeplant`).addTo(layers.nuclear);
  }
});


// Flughäfen
AIRPORTS.forEach(a => {
  const isMil = a.type === "Militär";
  const m = L.circleMarker([a.lat, a.lng], {
    radius: isMil ? 7 : 6,
    color: isMil ? '#7c3aed' : '#1d4ed8',
    fillColor: isMil ? '#a78bfa' : '#3b82f6',
    fillOpacity: 0.85,
    weight: 2
  }).bindPopup(`<b>${a.name}</b><br>${a.type || "Flughafen"}`);
  layers.airports.addLayer(m);
});

// Schienennetz nur über INSPIRE-WMS

// Keine Layer initial aktiv

// Checkbox-Steuerung
document.getElementById('ly-flood').addEventListener('change', e => toggle(layers.flood, e.target.checked));
document.getElementById('ly-flood-by').addEventListener('change', e => toggle(layers.flood_by, e.target.checked));
document.getElementById('ly-quake-rlp').addEventListener('change', e => toggle(layers.quake_rlp, e.target.checked));
document.getElementById('ly-quake-eu').addEventListener('change', e => toggle(layers.quake_eu, e.target.checked));

document.getElementById('ly-quake').addEventListener('change', e => toggle(layers.quake, e.target.checked));
document.getElementById('ly-nuclear').addEventListener('change', e => toggle(layers.nuclear, e.target.checked));
document.getElementById('ly-airports').addEventListener('change', e => toggle(layers.airports, e.target.checked));
document.getElementById('ly-rail').addEventListener('change', e => toggle(layers.rail, e.target.checked));
document.getElementById('ly-starkregen').addEventListener('change', e => toggle(layers.starkregen, e.target.checked));
document.getElementById('ly-klimaatlas').addEventListener('change', e => toggle(layers.klimaatlas, e.target.checked));
document.getElementById('ly-bergbau').addEventListener('change', e => toggle(layers.bergbau, e.target.checked));
document.getElementById('ly-approach').addEventListener('change', e => toggle(layers.approach, e.target.checked));
document.getElementById('ly-kraftwerke').addEventListener('change', e => toggle(layers.kraftwerke, e.target.checked));
document.getElementById('ly-stoerfall').addEventListener('change', e => toggle(layers.stoerfall, e.target.checked));
const stoerFilter = document.getElementById('stoer-filter');
if (stoerFilter) {
  stoerFilter.addEventListener('change', e => {
    stoerfallFilter = e.target.value;
    renderStoerfall();
  });
}




function toggle(layer, on) {
  if (on) map.addLayer(layer);
  else map.removeLayer(layer);
  updateLegend();
}

// Adresssuche
const searchInput = document.getElementById('search');
const info = document.getElementById('info');
let searchTimeout;

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  const q = searchInput.value.trim();
  if (q.length < 3) return;
  searchTimeout = setTimeout(() => geocode(q), 400);
});

let searchMarker = null;


const REGION_LAYERS = {
  nrw: ['flood', 'quake', 'rail', 'klimaatlas', 'bergbau', 'approach', 'kraftwerke', 'stoerfall'],
  rlp: ['quake_rlp'],
  base: ['starkregen', 'nuclear', 'airports', 'flood_by', 'quake_eu']
};

function isInNRW(lat, lng) {
  return lat >= 50.3 && lat <= 52.6 && lng >= 5.8 && lng <= 9.5;
}
function isInRLP(lat, lng) {
  return lat >= 49.1 && lat <= 50.5 && lng >= 6.1 && lng <= 8.5;
}

function filterLayersByRegion(lat, lng) {
  const inNRW = isInNRW(lat, lng);
  const inRLP = isInRLP(lat, lng);
  let relevant = [...REGION_LAYERS.base];
  if (inNRW) relevant = [...REGION_LAYERS.nrw, ...REGION_LAYERS.base];
  if (inRLP) relevant = [...relevant, ...REGION_LAYERS.rlp];
  // Always show base layers, hide only region-specific ones that don't match
  document.querySelectorAll('.layer-item').forEach(el => {
    const id = el.querySelector('input')?.id?.replace('ly-', '');
    if (!id) return;
    const isBase = REGION_LAYERS.base.includes(id);
    const isNRW = REGION_LAYERS.nrw.includes(id);
    const isRLP = REGION_LAYERS.rlp.includes(id);
    if (isBase) el.style.display = '';
    else if (isNRW) el.style.display = inNRW ? '' : 'none';
    else if (isRLP) el.style.display = inRLP ? '' : 'none';
    else el.style.display = '';
  });
  // Turn off non-relevant active layers
  for (const [key, layer] of Object.entries(layers)) {
    if (!relevant.includes(key) && map.hasLayer(layer)) {
      map.removeLayer(layer);
      const cb = document.getElementById('ly-' + key.replace('_', '-'));
      if (cb) cb.checked = false;
    }
  }
  updateLegend();
}

async function geocode(q) {
  info.textContent = 'Suche…';
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&countrycodes=de,at,ch&limit=1`);
    const data = await res.json();
    if (data && data[0]) {
      const { lat, lon, display_name } = data[0];
      map.setView([+lat, +lon], 13);
      filterLayersByRegion(+lat, +lon);
      if (searchMarker) map.removeLayer(searchMarker);
      searchMarker = L.marker([+lat, +lon]).addTo(map)
        .bindPopup(`<b>${display_name.split(',')[0]}</b><br><small>${display_name}</small>`)
        .openPopup();
      info.innerHTML = `<b>${display_name.split(',')[0]}</b>`;
    } else {
      info.textContent = 'Kein Treffer.';
      if (searchMarker) { map.removeLayer(searchMarker); searchMarker = null; }
    }
  } catch (err) {
    info.textContent = 'Suche fehlgeschlagen.';
  }
}

map.on('click', e => {
  info.innerHTML = `Position: ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
});

// Schienennetz NRW
const railWms = L.tileLayer.wms('https://www.wms.nrw.de/geobasis/wms_nw_inspire-verkehrsnetze_atkis-basis-dlm', {
  layers: 'TN.RailTransportNetwork.RailwayLink',
  styles: '',
  version: '1.3.0',
  format: 'image/png',
  transparent: true,
  opacity: 0.4,
  attribution: 'Schienennetz: Geobasis NRW (INSPIRE)'
});
layers.rail.addLayer(railWms);


const LEGENDS = {
  flood: '<span style="color:#3b82f6">■</span> HQ100-Überflutungsgebiete',
  flood_by: '<span style="color:#3b82f6">■</span> HQ100 Bayern',
  quake_rlp: '<span style="color:#f59e0b">■</span> Erdbebenzonen RLP',
  quake_eu: '<span style="color:#ef4444">■</span> Erdbebengefährdung Europa',
  quake: '<span style="color:#9ca3af">■</span> Zone 0 &nbsp; <span style="color:#facc15">■</span> Zone 1 &nbsp; <span style="color:#f97316">■</span> Zone 2 &nbsp; <span style="color:#ef4444">■</span> Zone 3',
  nuclear: '<span style="color:#ef4444">●</span> Standort &nbsp; <span style="color:#ef4444">○</span> 5 km &nbsp; <span style="color:#f97316">○</span> 20 km',
  airports: '<span style="color:#3b82f6">●</span> Verkehr &nbsp; <span style="color:#a78bfa">●</span> Militär',
  rail: 'Schienennetz NRW',
  starkregen: 'Überflutungstiefen (dunkler = tiefer)',
  klimaatlas: '<span style="color:#facc15">■</span> erhöht &nbsp; <span style="color:#f97316">■</span> hoch',
  bergbau: '<span style="color:#22c55e">■</span> gültig &nbsp; <span style="color:#f97316">■</span> erloschen',
  approach: '<span style="color:#818cf8">■</span> Anflugsektoren',
  kraftwerke: '<span style="color:#f87171">●</span> Konventionell &nbsp; PV-Freifläche/Gebäude',
  stoerfall: '<span style="color:#fbbf24">●</span> Störfallbetriebe'
};

function updateLegend() {
  const el = document.getElementById('dynamic-legend');
  if (!el) return;
  const active = [];
  for (const [key, layer] of Object.entries(layers)) {
    if (map.hasLayer(layer) && LEGENDS[key]) active.push(LEGENDS[key]);
  }
  if (active.length) {
    el.innerHTML = active.map(t => `<div style="margin:0.2rem 0">${t}</div>`).join('');
    el.style.display = 'block';
  } else {
    el.style.display = 'none';
  }
}

// Störfallbetriebe (Auswahl NRW)
const STOERFALL = [
  { name: "3M Deutschland", lat: 51.168, lng: 6.930, ort: "Hilden", klasse: "obere" },
  { name: "Currenta / Bayer Leverkusen", lat: 51.016, lng: 6.987, ort: "Leverkusen", klasse: "obere" },
  { name: "Evonik Marl", lat: 51.690, lng: 7.100, ort: "Marl", klasse: "obere" },
  { name: "INOVYN Rheinberg", lat: 51.547, lng: 6.600, ort: "Rheinberg", klasse: "obere" },
  { name: "LyondellBasell Wesseling", lat: 50.825, lng: 6.980, ort: "Wesseling", klasse: "obere" },
  { name: "Brenntag Duisburg", lat: 51.400, lng: 6.750, ort: "Duisburg", klasse: "obere" },
  { name: "BYK-Chemie Wesel", lat: 51.658, lng: 6.620, ort: "Wesel", klasse: "obere" },
  { name: "Henkel Düsseldorf", lat: 51.230, lng: 6.800, ort: "Düsseldorf", klasse: "obere" },
  { name: "Axalta Wuppertal", lat: 51.250, lng: 7.150, ort: "Wuppertal", klasse: "obere" },
  { name: "Evonik Krefeld", lat: 51.333, lng: 6.560, ort: "Krefeld", klasse: "obere" },
  { name: "Currenta Dormagen", lat: 51.100, lng: 6.830, ort: "Dormagen", klasse: "obere" },
  { name: "Currenta Krefeld-Uerdingen", lat: 51.350, lng: 6.650, ort: "Krefeld", klasse: "obere" },
  { name: "Raffinerie Gelsenkirchen", lat: 51.520, lng: 7.050, ort: "Gelsenkirchen", klasse: "obere" },
  { name: "Raffinerie Köln", lat: 50.980, lng: 6.980, ort: "Köln", klasse: "obere" },
  { name: "Shell Rheinland Godorf", lat: 50.850, lng: 6.970, ort: "Köln", klasse: "obere" },
  { name: "Brenntag Mülheim", lat: 51.430, lng: 6.880, ort: "Mülheim", klasse: "untere" },
  { name: "Biogasanlage Weeze", lat: 51.630, lng: 6.200, ort: "Weeze", klasse: "untere" },
  { name: "ASK Chemicals Wülfrath", lat: 51.280, lng: 7.030, ort: "Wülfrath", klasse: "untere" },
  { name: "BIA Solingen", lat: 51.170, lng: 7.080, ort: "Solingen", klasse: "untere" },
  { name: "Bioenergie Straelen", lat: 51.440, lng: 6.270, ort: "Straelen", klasse: "untere" },
  { name: "Westfalen Münster", lat: 51.960, lng: 7.630, ort: "Münster", klasse: "untere" }
];
let stoerfallFilter = 'alle';
function renderStoerfall() {
  layers.stoerfall.clearLayers();
  STOERFALL.filter(s => stoerfallFilter === 'alle' || s.klasse === 'obere').forEach(s => {
    L.circleMarker([s.lat, s.lng], {
      radius: 8, color: '#b45309', fillColor: '#fbbf24', fillOpacity: 0.85, weight: 2
    }).bindPopup(`<b>${s.name}</b><br>${s.ort}<br>Störfall: ${s.klasse} Klasse`).addTo(layers.stoerfall);
  });
}
renderStoerfall();



// Erdbebenzonen RLP
const quakeRlp = L.tileLayer.wms('https://mapserver.lgb-rlp.de/cgi-bin/mc_erdbeben', {
  layers: 'Erdbebenzonen',
  styles: '',
  version: '1.1.1',
  format: 'image/png',
  transparent: true,
  opacity: 0.5,
  attribution: 'Erdbeben: LGB RLP'
});
layers.quake_rlp.addLayer(quakeRlp);
