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
  approach: L.layerGroup()
};

// Hochwasser: vorerst Hinweis (WMS aktuell nicht stabil erreichbar)
// Hochwasser NRW (HQ100)
const floodWms = L.tileLayer.wms('https://www.wms.nrw.de/umwelt/HW_Gefahrenkarte', {
  layers: 'Tiefen_Ueberflutungsgebiet_mw',
  format: 'image/png',
  transparent: true,
  opacity: 0.6,
  attribution: 'Hochwasser HQ100: Land NRW (LANUV)'
});
layers.flood.addLayer(floodWms);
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
document.getElementById('ly-quake').addEventListener('change', e => toggle(layers.quake, e.target.checked));
document.getElementById('ly-nuclear').addEventListener('change', e => toggle(layers.nuclear, e.target.checked));
document.getElementById('ly-airports').addEventListener('change', e => toggle(layers.airports, e.target.checked));
document.getElementById('ly-rail').addEventListener('change', e => toggle(layers.rail, e.target.checked));
document.getElementById('ly-waldbrand').addEventListener('change', e => toggle(layers.waldbrand, e.target.checked));
document.getElementById('ly-starkregen').addEventListener('change', e => toggle(layers.starkregen, e.target.checked));
document.getElementById('ly-klimaatlas').addEventListener('change', e => toggle(layers.klimaatlas, e.target.checked));
document.getElementById('ly-bergbau').addEventListener('change', e => toggle(layers.bergbau, e.target.checked));
document.getElementById('ly-approach').addEventListener('change', e => toggle(layers.approach, e.target.checked));


const LEGENDS = {
  flood: '<span style="color:#3b82f6">■</span> HQ100-Überflutungsgebiete',
  quake: '<span style="color:#f59e0b">■</span> Erdbebenzone ≥ 1',
  nuclear: '<span style="color:#ef4444">●</span> Nukleare Standorte',
  airports: '<span style="color:#3b82f6">●</span> Verkehr &nbsp; <span style="color:#a78bfa">●</span> Militär',
  rail: 'Schienennetz NRW',
  starkregen: 'Überflutungstiefen (100-j.)',
  klimaatlas: 'Tage mit hoher Waldbrandgefahr',
  bergbau: 'Bergbauberechtigungen',
  approach: '<span style="color:#818cf8">■</span> Anflugsektoren'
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

const origToggle = toggle;
toggle = function(layer, on) {
  origToggle(layer, on);
  updateLegend();
};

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

async function geocode(q) {
  info.textContent = 'Suche…';
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&countrycodes=de,at,ch&limit=1`);
    const data = await res.json();
    if (data && data[0]) {
      const { lat, lon, display_name } = data[0];
      map.setView([+lat, +lon], 13);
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
  quake: '<span style="color:#f59e0b">■</span> Erdbebenzone ≥ 1',
  nuclear: '<span style="color:#ef4444">●</span> Nukleare Standorte',
  airports: '<span style="color:#3b82f6">●</span> Verkehr &nbsp; <span style="color:#a78bfa">●</span> Militär',
  rail: 'Schienennetz NRW',
  starkregen: 'Überflutungstiefen (100-j.)',
  klimaatlas: 'Tage mit hoher Waldbrandgefahr',
  bergbau: 'Bergbauberechtigungen',
  approach: '<span style="color:#818cf8">■</span> Anflugsektoren'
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

const origToggle = toggle;
toggle = function(layer, on) {
  origToggle(layer, on);
  updateLegend();
};
