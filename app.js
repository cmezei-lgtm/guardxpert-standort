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
  rail: L.layerGroup()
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

// Erdbebenzonen
const quakeLayer = L.geoJSON(EARTHQUAKE_ZONES, {
  style: f => ({
    color: '#d97706',
    weight: 2,
    fillColor: '#f59e0b',
    fillOpacity: 0.35
  }),
  onEachFeature: (f, layer) => {
    layer.bindPopup(`<b>Erdbebenzone ${f.properties.zone}</b><br>${f.properties.name}<br><small>Beispiel-Darstellung</small>`);
  }
});
layers.quake.addLayer(quakeLayer);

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

// Schienennetz (Beispiel-Hauptstrecken)
RAIL_LINES.forEach(line => {
  const pl = L.polyline(line, {
    color: '#374151',
    weight: 3,
    opacity: 0.8
  }).bindPopup('Hauptstrecke (Beispiel)<br><small>Nähe zu Schienenwegen → potenzielle Gefahrguttransporte möglich</small>');
  layers.rail.addLayer(pl);
});

// Initiale Sichtbarkeit
layers.nuclear.addTo(map);
layers.quake.addTo(map);
layers.rail.addTo(map);

// Checkbox-Steuerung
document.getElementById('ly-flood').addEventListener('change', e => toggle(layers.flood, e.target.checked));
document.getElementById('ly-quake').addEventListener('change', e => toggle(layers.quake, e.target.checked));
document.getElementById('ly-nuclear').addEventListener('change', e => toggle(layers.nuclear, e.target.checked));
document.getElementById('ly-airports').addEventListener('change', e => toggle(layers.airports, e.target.checked));
document.getElementById('ly-rail').addEventListener('change', e => toggle(layers.rail, e.target.checked));

function toggle(layer, on) {
  if (on) map.addLayer(layer);
  else map.removeLayer(layer);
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

async function geocode(q) {
  info.textContent = 'Suche…';
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&countrycodes=de,at,ch&limit=1`);
    const data = await res.json();
    if (data && data[0]) {
      const { lat, lon, display_name } = data[0];
      map.setView([+lat, +lon], 13);
      info.innerHTML = `<b>${display_name.split(',')[0]}</b><br><small>${display_name}</small>`;
    } else {
      info.textContent = 'Kein Treffer.';
    }
  } catch (err) {
    info.textContent = 'Suche fehlgeschlagen.';
  }
}

map.on('click', e => {
  info.innerHTML = `Position: ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
});
