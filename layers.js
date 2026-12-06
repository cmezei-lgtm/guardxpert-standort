// Statische und konfigurierbare Layer-Daten

const NUCLEAR_SITES = [
  { name: "Zwischenlager Gorleben", lat: 53.048, lng: 11.345, type: "Zwischenlager" },
  { name: "Zwischenlager Ahaus", lat: 52.072, lng: 6.995, type: "Zwischenlager" },
  { name: "Zwischenlager Lubmin", lat: 54.145, lng: 13.648, type: "Zwischenlager" },
  { name: "KKW Brokdorf (stillgelegt)", lat: 53.851, lng: 9.345, type: "KKW" },
  { name: "KKW Grohnde (stillgelegt)", lat: 52.035, lng: 9.413, type: "KKW" },
  { name: "KKW Emsland (stillgelegt)", lat: 52.474, lng: 7.317, type: "KKW" },
  { name: "KKW Isar 2 (stillgelegt)", lat: 48.605, lng: 12.293, type: "KKW" },
  { name: "KKW Neckarwestheim (stillgelegt)", lat: 49.041, lng: 9.175, type: "KKW" },
  { name: "Forschungszentrum Jülich", lat: 50.905, lng: 6.410, type: "Forschung" }
];

const AIRPORTS = [
  { name: "Frankfurt (FRA)", lat: 50.037, lng: 8.562 },
  { name: "München (MUC)", lat: 48.354, lng: 11.786 },
  { name: "Berlin (BER)", lat: 52.366, lng: 13.503 },
  { name: "Düsseldorf (DUS)", lat: 51.289, lng: 6.767 },
  { name: "Hamburg (HAM)", lat: 53.630, lng: 9.988 },
  { name: "Köln/Bonn (CGN)", lat: 50.866, lng: 7.143 },
  { name: "Stuttgart (STR)", lat: 48.690, lng: 9.222 }
];

// Vereinfachte Erdbebenzonen (nur Beispiel-Polygone für Zone 2/3-Gebiete)
const EARTHQUAKE_ZONES = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { zone: 3, name: "Kölner Bucht" },
      geometry: { type: "Polygon", coordinates: [[[6.7,50.7],[7.2,50.9],[7.0,51.1],[6.5,50.9],[6.7,50.7]]] }
    },
    {
      type: "Feature",
      properties: { zone: 3, name: "Schwäbische Alb" },
      geometry: { type: "Polygon", coordinates: [[[8.9,48.1],[9.4,48.3],[9.2,48.5],[8.7,48.3],[8.9,48.1]]] }
    }
  ]
};
