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
  { name: "Frankfurt (FRA)", lat: 50.037, lng: 8.562, type: "Verkehr" },
  { name: "München (MUC)", lat: 48.354, lng: 11.786, type: "Verkehr" },
  { name: "Berlin (BER)", lat: 52.366, lng: 13.503, type: "Verkehr" },
  { name: "Düsseldorf (DUS)", lat: 51.289, lng: 6.767, type: "Verkehr" },
  { name: "Hamburg (HAM)", lat: 53.630, lng: 9.988, type: "Verkehr" },
  { name: "Köln/Bonn (CGN)", lat: 50.866, lng: 7.143, type: "Verkehr" },
  { name: "Stuttgart (STR)", lat: 48.690, lng: 9.222, type: "Verkehr" },
  { name: "Weeze / Niederrhein (NRN)", lat: 51.602, lng: 6.142, type: "Verkehr" },
  { name: "Paderborn/Lippstadt (PAD)", lat: 51.614, lng: 8.616, type: "Verkehr" },
  { name: "Münster/Osnabrück (FMO)", lat: 52.134, lng: 7.685, type: "Verkehr" },
  { name: "Nürnberg (NUE)", lat: 49.499, lng: 11.078, type: "Verkehr" },
  { name: "Hannover (HAJ)", lat: 52.461, lng: 9.685, type: "Verkehr" },
  { name: "Bremen (BRE)", lat: 53.048, lng: 8.787, type: "Verkehr" },
  { name: "Dresden (DRS)", lat: 51.132, lng: 13.767, type: "Verkehr" },
  { name: "Leipzig/Halle (LEJ)", lat: 51.432, lng: 12.236, type: "Verkehr" },
  { name: "Dortmund (DTM)", lat: 51.518, lng: 7.612, type: "Verkehr" },
  { name: "Karlsruhe/Baden-Baden (FKB)", lat: 48.779, lng: 8.081, type: "Verkehr" },
  { name: "Memmingen (FMM)", lat: 47.989, lng: 10.240, type: "Verkehr" },
  { name: "Friedrichshafen (FDH)", lat: 47.671, lng: 9.511, type: "Verkehr" },
  { name: "Mönchengladbach (MGL)", lat: 51.230, lng: 6.504, type: "Verkehr" },
  { name: "Ramstein Air Base", lat: 49.437, lng: 7.600, type: "Militär" },
  { name: "Spangdahlem Air Base", lat: 49.973, lng: 6.693, type: "Militär" },
  { name: "Büchel (Luftwaffe)", lat: 50.174, lng: 7.063, type: "Militär" },
  { name: "Nörvenich (Luftwaffe)", lat: 50.831, lng: 6.658, type: "Militär" },
  { name: "Laage (Luftwaffe)", lat: 53.918, lng: 12.279, type: "Militär" },
  { name: "Neuburg (Luftwaffe)", lat: 48.711, lng: 11.211, type: "Militär" },
  { name: "Ingolstadt/Manching", lat: 48.716, lng: 11.534, type: "Militär" },
  { name: "Wittmundhafen (Luftwaffe)", lat: 53.548, lng: 7.667, type: "Militär" },
  { name: "Schleswig (Jagel)", lat: 54.459, lng: 9.516, type: "Militär" },
  { name: "Holzdorf (Luftwaffe)", lat: 51.768, lng: 13.168, type: "Militär" },
  { name: "Geilenkirchen (NATO)", lat: 50.961, lng: 6.042, type: "Militär" }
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
