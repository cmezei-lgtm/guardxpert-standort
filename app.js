const map = L.map('map').setView([51.1, 10.4], 6);

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap &copy; CARTO',
  maxZoom: 19
}).addTo(map);

// Layer Groups
const layers = {
  flood: L.layerGroup(),
  quake: L.layerGroup(),
  nuclear: L.layerGroup(),
  airports: L.layerGroup(),
  rail: L.layerGroup()
};

// Hochwasser WMS (BfG – öffentlich, kann je nach Verfügbarkeit angepasst werden)
const floodWms = L.tileLayer.wms('https://geoportal.bafg.de/arcgis/services/HWRM/HWRM_Aktuell/MapServer/WMSServer', {
  layers: '0',
  format: 'image/png',
  transparent: true,
  opacity: 0.55,
  attribution: 'Hochwasser: BfG'
});
layers.flood.addLayer(floodWms);

// Erdbebenzonen
const quakeLayer = L.geoJSON(EARTHQUAKE_ZONES, {
  style: f => ({
    color: '#f59e0b',
    weight: 1,
    fillColor: '#f59e0b',
    fillOpacity: 0.25
  }),
  onEachFeature: (f, layer) => {
    layer.bindPopup(`<b>Erdbebenzone ${f.properties.zone}</b><br>${f.properties.name}`);
  }
});
layers.quake.addLayer(quakeLayer);

// Nukleare Standorte
NUCLEAR_SITES.forEach(s => {
  const m = L.circleMarker([s.lat, s.lng], {
    radius: 7,
    color: '#ef4444',
    fillColor: '#ef4444',
    fillOpacity: 0.85,
    weight: 1
  }).bindPopup(`<b>${s.name}</b><br>${s.type}`);
  layers.nuclear.addLayer(m);
});

// Flughäfen
AIRPORTS.forEach(a => {
  const m = L.circleMarker([a.lat, a.lng], {
    radius: 6,
    color: '#2563eb',
    fillColor: '#2563eb',
    fillOpacity: 0.8,
    weight: 1
  }).bindPopup(`<b>${a.name}</b><br>Flughafen`);
  layers.airports.addLayer(m);
});

// Schienennetz – vereinfachter Hinweis-Layer
const railExample = L.polyline([
  [53.55, 10.0], [52.5, 9.7], [51.3, 9.5], [50.1, 8.7], [48.1, 11.6]
], { color: '#6b7280', weight: 2, opacity: 0.7 }).bindPopup('Beispiel-Hauptstrecke<br><small>Hinweis: Nähe zu Schienenwegen → potenzielle Gefahrguttransporte möglich</small>');
layers.rail.addLayer(railExample);

// Initiale Sichtbarkeit
layers.flood.addTo(map);
layers.nuclear.addTo(map);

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

// Adresssuche (Nominatim)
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
      map.setView([lat, lon], 14);
      info.innerHTML = `<b>${display_name.split(',')[0]}</b><br><small>${display_name}</small>`;
    } else {
      info.textContent = 'Kein Treffer.';
    }
  } catch (err) {
    info.textContent = 'Suche fehlgeschlagen.';
  }
}

// Klick-Info
map.on('click', e => {
  info.innerHTML = `Position: ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
});
