// Statische Layer-Daten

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

const EARTHQUAKE_ZONES = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { zone: 3, name: "Kölner Bucht" },
      geometry: { type: "Polygon", coordinates: [[[6.4,50.6],[7.4,50.6],[7.4,51.2],[6.4,51.2],[6.4,50.6]]] }
    },
    {
      type: "Feature",
      properties: { zone: 3, name: "Schwäbische Alb / Albstadt" },
      geometry: { type: "Polygon", coordinates: [[[8.7,48.0],[9.6,48.0],[9.6,48.6],[8.7,48.6],[8.7,48.0]]] }
    },
    {
      type: "Feature",
      properties: { zone: 2, name: "Oberrheingraben (Süd)" },
      geometry: { type: "Polygon", coordinates: [[[7.4,47.6],[8.2,47.6],[8.2,48.4],[7.4,48.4],[7.4,47.6]]] }
    }
  ]
};

const RAIL_LINES = [
  [[53.55,10.0],[52.52,9.99],[51.34,9.49],[50.11,8.68],[49.0,8.4],[48.14,11.58]],
  [[51.23,6.77],[50.94,6.96],[50.11,8.68],[49.87,8.65],[49.0,8.4]],
  [[52.52,13.41],[52.39,13.07],[51.34,12.37],[50.98,11.03],[50.11,8.68]]
];
