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
  { name: "Altenstadt Army Airfield (ETHA)", lat: 47.8355, lng: 10.8712, type: "Militär" },
  { name: "Büchel Air Base (ETSB)", lat: 50.1738, lng: 7.0633, type: "Militär" },
  { name: "Bückeburg Air Base (ETHB)", lat: 52.2785, lng: 9.0822, type: "Militär" },
  { name: "Celle Army Airfield (ETHC)", lat: 52.5912, lng: 10.0221, type: "Militär" },
  { name: "Diepholz Air Base (ETND)", lat: 52.5856, lng: 8.3422, type: "Militär" },
  { name: "Faßberg Air Base (ETHS)", lat: 52.9194, lng: 10.1858, type: "Militär" },
  { name: "Fritzlar Army Airfield (FRZ)", lat: 51.1146, lng: 9.286, type: "Militär" },
  { name: "Geilenkirchen Air Base (GKE)", lat: 50.9608, lng: 6.0424, type: "Militär" },
  { name: "Grafenwöhr Army Air Field (ETIC)", lat: 49.6987, lng: 11.9402, type: "Militär" },
  { name: "Hohenfels Army Airfield (ETIH)", lat: 49.2165, lng: 11.8361, type: "Militär" },
  { name: "Hohn Air Base (ETNH)", lat: 54.3122, lng: 9.5382, type: "Militär" },
  { name: "Holzdorf Air Base (ETSH)", lat: 51.7678, lng: 13.1677, type: "Militär" },
  { name: "Ingolstadt Manching Airport (IGS)", lat: 48.7157, lng: 11.534, type: "Militär" },
  { name: "Kaufbeuren Air Base", lat: 47.8617, lng: 10.6143, type: "Militär" },
  { name: "Laupheim Air Base (ETHL)", lat: 48.2203, lng: 9.91, type: "Militär" },
  { name: "Lechfeld Air Base (ETSL)", lat: 48.1855, lng: 10.8612, type: "Militär" },
  { name: "Meppen Air Base (ETWM)", lat: 52.7232, lng: 7.3263, type: "Militär" },
  { name: "Neuburg Air Base (ETSN)", lat: 48.711, lng: 11.2115, type: "Militär" },
  { name: "Niederstetten Army Air Base (ETHN)", lat: 49.3916, lng: 9.9567, type: "Militär" },
  { name: "Nörvenich Air Base (ETNN)", lat: 50.8312, lng: 6.6582, type: "Militär" },
  { name: "Ramstein Air Base (RMS)", lat: 49.4369, lng: 7.6003, type: "Militär" },
  { name: "Rheine-Bentlage Airfield (ETHE)", lat: 52.2912, lng: 7.387, type: "Militär" },
  { name: "Rostock-Laage Airport (RLG)", lat: 53.9182, lng: 12.2783, type: "Militär" },
  { name: "Schleswig Air Base (WBG)", lat: 54.4593, lng: 9.5163, type: "Militär" },
  { name: "Sea-Airport Cuxhaven/Nordholz / Nordholz Naval Airbase (FCN)", lat: 53.7677, lng: 8.6592, type: "Militär" },
  { name: "Spangdahlem Air Base (SPM)", lat: 49.9765, lng: 6.6984, type: "Militär" },
  { name: "Vilseck Army Air Field (ETOI)", lat: 49.6341, lng: 11.7675, type: "Militär" },
  { name: "Wiesbaden Army Airfield (WIE)", lat: 50.0498, lng: 8.3254, type: "Militär" },
  { name: "Wittmundhafen Air Base (ETNT)", lat: 53.5478, lng: 7.6673, type: "Militär" },
  { name: "Wunstorf Air Base (ETNW)", lat: 52.4573, lng: 9.4272, type: "Militär" },
  { name: "Aachen-Merzbrück Airport (AAH)", lat: 50.8231, lng: 6.1864, type: "Verkehr" },
  { name: "Adolf Würth Airport", lat: 49.1183, lng: 9.7839, type: "Verkehr" },
  { name: "Augsburg Airport (AGB)", lat: 48.4253, lng: 10.9317, type: "Verkehr" },
  { name: "Baltrum Airport (BMR)", lat: 53.7249, lng: 7.3733, type: "Verkehr" },
  { name: "Bamberg-Breitenau Airfield (EDQA)", lat: 49.9204, lng: 10.9142, type: "Verkehr" },
  { name: "Bayreuth Airport (BYU)", lat: 49.985, lng: 11.64, type: "Verkehr" },
  { name: "Berlin Brandenburg Airport (BER)", lat: 52.3617, lng: 13.5023, type: "Verkehr" },
  { name: "Bielefeld Airport (BFE)", lat: 51.9647, lng: 8.5444, type: "Verkehr" },
  { name: "Bitburg Airport (BBJ)", lat: 49.9453, lng: 6.565, type: "Verkehr" },
  { name: "Bodensee Airport Friedrichshafen (FDH)", lat: 47.6713, lng: 9.5115, type: "Verkehr" },
  { name: "Borkum Airport (BMK)", lat: 53.5964, lng: 6.7092, type: "Verkehr" },
  { name: "Braunschweig-Wolfsburg Airport (BWE)", lat: 52.3192, lng: 10.5561, type: "Verkehr" },
  { name: "Bremen Airport (BRE)", lat: 53.0468, lng: 8.7893, type: "Verkehr" },
  { name: "Burg Feuerstein Airport (URD)", lat: 49.7942, lng: 11.1336, type: "Verkehr" },
  { name: "Cochstedt Airport (CSO)", lat: 51.8564, lng: 11.4203, type: "Verkehr" },
  { name: "Cologne Bonn Airport (CGN)", lat: 50.8659, lng: 7.1427, type: "Verkehr" },
  { name: "Donaueschingen-Villingen Airfield", lat: 47.9733, lng: 8.5222, type: "Verkehr" },
  { name: "Dortmund Airport (DTM)", lat: 51.5183, lng: 7.6122, type: "Verkehr" },
  { name: "Dresden Airport (DRS)", lat: 51.1341, lng: 13.7678, type: "Verkehr" },
  { name: "Düsseldorf Airport (DUS)", lat: 51.2895, lng: 6.7668, type: "Verkehr" },
  { name: "Eisenach-Kindel Airport (EIB)", lat: 50.9916, lng: 10.4797, type: "Verkehr" },
  { name: "Emden Airport (EME)", lat: 53.3911, lng: 7.2275, type: "Verkehr" },
  { name: "Erfurt-Weimar Airport (ERF)", lat: 50.9783, lng: 10.9607, type: "Verkehr" },
  { name: "Essen-Mülheim Airport (ESS)", lat: 51.4023, lng: 6.9373, type: "Verkehr" },
  { name: "Flensburg-Schäferhaus Airport (FLF)", lat: 54.7733, lng: 9.3789, type: "Verkehr" },
  { name: "Frankfurt Main Airport (FRA)", lat: 50.0267, lng: 8.5584, type: "Verkehr" },
  { name: "Frankfurt-Egelsbach Airport (EDFE)", lat: 49.96, lng: 8.643, type: "Verkehr" },
  { name: "Frankfurt-Hahn Airport (HHN)", lat: 49.9464, lng: 7.2617, type: "Verkehr" },
  { name: "Giebelstadt Airport (GHF)", lat: 49.6481, lng: 9.9664, type: "Verkehr" },
  { name: "Hamburg Helmut Schmidt Airport (HAM)", lat: 53.6304, lng: 9.9882, type: "Verkehr" },
  { name: "Hamburg-Finkenwerder Airport (XFW)", lat: 53.5353, lng: 9.8356, type: "Verkehr" },
  { name: "Hannover Airport (HAJ)", lat: 52.4611, lng: 9.6851, type: "Verkehr" },
  { name: "Heide-Büsum Airport (HEI)", lat: 54.1533, lng: 8.9017, type: "Verkehr" },
  { name: "Helgoland-Düne Airport (HGL)", lat: 54.1853, lng: 7.9158, type: "Verkehr" },
  { name: "Heringsdorf Airport (HDF)", lat: 53.8787, lng: 14.1523, type: "Verkehr" },
  { name: "Hof-Plauen Airport (HOQ)", lat: 50.2885, lng: 11.8529, type: "Verkehr" },
  { name: "Husum-Schwesing Airport (QHU)", lat: 54.51, lng: 9.1383, type: "Verkehr" },
  { name: "Itzehoe Hungriger Wolf Airfield (IZE)", lat: 53.992, lng: 9.5764, type: "Verkehr" },
  { name: "JadeWeser Airport (WVN)", lat: 53.5022, lng: 8.0522, type: "Verkehr" },
  { name: "Juist Airport (JUI)", lat: 53.6814, lng: 7.0564, type: "Verkehr" },
  { name: "Karlsruhe Baden-Baden Airport (FKB)", lat: 48.7794, lng: 8.0805, type: "Verkehr" },
  { name: "Kassel Airport (KSF)", lat: 51.4184, lng: 9.3916, type: "Verkehr" },
  { name: "Kiel-Holtenau Airport (KEL)", lat: 54.3796, lng: 10.1453, type: "Verkehr" },
  { name: "Kitzingen Airfield (KZG)", lat: 49.7443, lng: 10.2073, type: "Verkehr" },
  { name: "Köthen Airport (KOQ)", lat: 51.7237, lng: 11.9488, type: "Verkehr" },
  { name: "Lahr Airport (LHA)", lat: 48.3693, lng: 7.8277, type: "Verkehr" },
  { name: "Landshut Airfield (EDML)", lat: 48.512, lng: 12.0349, type: "Verkehr" },
  { name: "Langeoog Airport (LGO)", lat: 53.7424, lng: 7.4963, type: "Verkehr" },
  { name: "Leipzig/Halle Airport (LEJ)", lat: 51.4207, lng: 12.2327, type: "Verkehr" },
  { name: "Leipzig–Altenburg Airport (AOC)", lat: 50.9819, lng: 12.5064, type: "Verkehr" },
  { name: "Lübeck Blankensee Airport (LBC)", lat: 53.8054, lng: 10.7192, type: "Verkehr" },
  { name: "Mainz-Finthen Airfield (EDFZ)", lat: 49.9675, lng: 8.1472, type: "Verkehr" },
  { name: "Mannheim-City Airport (MHG)", lat: 49.4731, lng: 8.5142, type: "Verkehr" },
  { name: "Memmingen Allgau Airport (FMM)", lat: 47.9881, lng: 10.2382, type: "Verkehr" },
  { name: "Mengen-Hohentengen Airfield", lat: 48.0539, lng: 9.3728, type: "Verkehr" },
  { name: "Munich Airport (MUC)", lat: 48.3538, lng: 11.7861, type: "Verkehr" },
  { name: "Mönchengladbach Airport (MGL)", lat: 51.2303, lng: 6.5044, type: "Verkehr" },
  { name: "Münster Osnabrück Airport (FMO)", lat: 52.1338, lng: 7.6885, type: "Verkehr" },
  { name: "Müritz Airpark (REB)", lat: 53.3064, lng: 12.7522, type: "Verkehr" },
  { name: "Neubrandenburg Trollenhagen Airport (FNB)", lat: 53.6022, lng: 13.306, type: "Verkehr" },
  { name: "Neumünster Airport (EUM)", lat: 54.0794, lng: 9.9414, type: "Verkehr" },
  { name: "Norden-Norddeich Airport (NOD)", lat: 53.6331, lng: 7.1903, type: "Verkehr" },
  { name: "Norderney Airport (NRD)", lat: 53.7069, lng: 7.23, type: "Verkehr" },
  { name: "Nuremberg Airport (NUE)", lat: 49.4987, lng: 11.0781, type: "Verkehr" },
  { name: "Oberpfaffenhofen Airport (OBF)", lat: 48.0814, lng: 11.2831, type: "Verkehr" },
  { name: "Paderborn Lippstadt Airport (PAD)", lat: 51.6125, lng: 8.6175, type: "Verkehr" },
  { name: "Peenemünde Airport (PEF)", lat: 54.1578, lng: 13.7744, type: "Verkehr" },
  { name: "Riesa-Göhlis Airport (IES)", lat: 51.2936, lng: 13.3561, type: "Verkehr" },
  { name: "Rothenburg/Görlitz Airfield (EDBR)", lat: 51.3633, lng: 14.95, type: "Verkehr" },
  { name: "Rügen Airport (GTI)", lat: 54.3835, lng: 13.3255, type: "Verkehr" },
  { name: "Saarbrücken Airport (SCN)", lat: 49.2145, lng: 7.1097, type: "Verkehr" },
  { name: "Sankt Peter-Ording Airport (PSH)", lat: 54.3089, lng: 8.6869, type: "Verkehr" },
  { name: "Siegerland Airport (SGE)", lat: 50.7077, lng: 8.083, type: "Verkehr" },
  { name: "Stralsund-Barth Airport (BBH)", lat: 54.3383, lng: 12.7105, type: "Verkehr" },
  { name: "Straubing Airport (RBM)", lat: 48.9008, lng: 12.5167, type: "Verkehr" },
  { name: "Stuttgart Airport (STR)", lat: 48.6899, lng: 9.222, type: "Verkehr" },
  { name: "Varrelbusch Airfield (VAC)", lat: 52.9083, lng: 8.0406, type: "Verkehr" },
  { name: "Wangerooge Airport (AGE)", lat: 53.7825, lng: 7.9196, type: "Verkehr" },
  { name: "Weeze (Niederrhein) Airport (NRN)", lat: 51.6014, lng: 6.1412, type: "Verkehr" },
  { name: "Westerland Sylt Airport (GWT)", lat: 54.9132, lng: 8.3405, type: "Verkehr" },
  { name: "Wyk auf Föhr Airport (OHR)", lat: 54.6844, lng: 8.5283, type: "Verkehr" },
  { name: "Zerbst Airfield (EDUZ)", lat: 52.0008, lng: 12.1486, type: "Verkehr" },
  { name: "Zweibrücken Airport (ZQW)", lat: 49.2094, lng: 7.4006, type: "Verkehr" },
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


const APPROACH_AREAS = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "D\u00fcsseldorf (DUS)",
        "bearing": 230
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.78531938626185,
              51.275697397421276
            ],
            [
              6.7482806137381495,
              51.30330260257872
            ],
            [
              6.54964570774635,
              51.1990667739809
            ],
            [
              6.586684480270051,
              51.17146156882346
            ],
            [
              6.78531938626185,
              51.275697397421276
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "D\u00fcsseldorf (DUS)",
        "bearing": 50
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.7482806137381495,
              51.30330260257872
            ],
            [
              6.78531938626185,
              51.275697397421276
            ],
            [
              6.9839542922536495,
              51.37993322601909
            ],
            [
              6.946915519729949,
              51.40753843117653
            ],
            [
              6.7482806137381495,
              51.30330260257872
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "K\u00f6ln/Bonn (CGN)",
        "bearing": 140
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              7.164569404288393,
              50.8774817587331
            ],
            [
              7.120830595711606,
              50.85431824126691
            ],
            [
              7.26763546829127,
              50.74389742063715
            ],
            [
              7.311374276868057,
              50.767060938103334
            ],
            [
              7.164569404288393,
              50.8774817587331
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "K\u00f6ln/Bonn (CGN)",
        "bearing": 320
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              7.120830595711606,
              50.85431824126691
            ],
            [
              7.164569404288393,
              50.8774817587331
            ],
            [
              7.017764531708729,
              50.98790257936286
            ],
            [
              6.974025723131942,
              50.96473906189667
            ],
            [
              7.120830595711606,
              50.85431824126691
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Dortmund (DTM)",
        "bearing": 60
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              7.597722222574818,
              51.53390406132945
            ],
            [
              7.626677777425181,
              51.502695938670556
            ],
            [
              7.777135253911711,
              51.55674999272461
            ],
            [
              7.748179699061348,
              51.58795811538351
            ],
            [
              7.597722222574818,
              51.53390406132945
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Dortmund (DTM)",
        "bearing": 240
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              7.626677777425181,
              51.502695938670556
            ],
            [
              7.597722222574818,
              51.53390406132945
            ],
            [
              7.447264746088289,
              51.479850007275395
            ],
            [
              7.476220300938651,
              51.4486418846165
            ],
            [
              7.626677777425181,
              51.502695938670556
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "M\u00fcnster/Osnabr\u00fcck (FMO)",
        "bearing": 70
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              7.674760184043115,
              52.151531398572715
            ],
            [
              7.694839815956885,
              52.11766860142728
            ],
            [
              7.860344821779021,
              52.15464375205708
            ],
            [
              7.840265189865251,
              52.188506549202515
            ],
            [
              7.674760184043115,
              52.151531398572715
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "M\u00fcnster/Osnabr\u00fcck (FMO)",
        "bearing": 250
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              7.694839815956885,
              52.11766860142728
            ],
            [
              7.674760184043115,
              52.151531398572715
            ],
            [
              7.509255178220979,
              52.114556247942915
            ],
            [
              7.529334810134749,
              52.08069345079748
            ],
            [
              7.694839815956885,
              52.11766860142728
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Paderborn (PAD)",
        "bearing": 60
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              8.601791685481297,
              51.62970406132945
            ],
            [
              8.630808314518704,
              51.59849593867055
            ],
            [
              8.781583141790215,
              51.65254999272461
            ],
            [
              8.752566512752807,
              51.683758115383505
            ],
            [
              8.601791685481297,
              51.62970406132945
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Paderborn (PAD)",
        "bearing": 240
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              8.630808314518704,
              51.59849593867055
            ],
            [
              8.601791685481297,
              51.62970406132945
            ],
            [
              8.451016858209787,
              51.57565000727539
            ],
            [
              8.480033487247194,
              51.5444418846165
            ],
            [
              8.630808314518704,
              51.59849593867055
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Weeze (NRN)",
        "bearing": 90
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.1422,
              51.62041801801802
            ],
            [
              6.1422,
              51.584381981981984
            ],
            [
              6.316254911542822,
              51.584381981981984
            ],
            [
              6.316254911542822,
              51.62041801801802
            ],
            [
              6.1422,
              51.62041801801802
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Weeze (NRN)",
        "bearing": 270
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.1422,
              51.584381981981984
            ],
            [
              6.1422,
              51.62041801801802
            ],
            [
              5.968145088457177,
              51.62041801801802
            ],
            [
              5.968145088457177,
              51.584381981981984
            ],
            [
              6.1422,
              51.584381981981984
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "M\u00f6nchengladbach (MGL)",
        "bearing": 130
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.522895551604394,
              51.24410260257872
            ],
            [
              6.4859044483956065,
              51.21649739742128
            ],
            [
              6.5740730086818,
              51.17017036248892
            ],
            [
              6.611064111890587,
              51.19777556764636
            ],
            [
              6.522895551604394,
              51.24410260257872
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "M\u00f6nchengladbach (MGL)",
        "bearing": 310
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.4859044483956065,
              51.21649739742128
            ],
            [
              6.522895551604394,
              51.24410260257872
            ],
            [
              6.434726991318201,
              51.29042963751108
            ],
            [
              6.3977358881094135,
              51.26282443235364
            ],
            [
              6.4859044483956065,
              51.21649739742128
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Geilenkirchen (MIL)",
        "bearing": 90
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.0424,
              50.97881801801802
            ],
            [
              6.0424,
              50.94278198198198
            ],
            [
              6.242647260548206,
              50.94278198198198
            ],
            [
              6.242647260548206,
              50.97881801801802
            ],
            [
              6.0424,
              50.97881801801802
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Geilenkirchen (MIL)",
        "bearing": 270
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.0424,
              50.94278198198198
            ],
            [
              6.0424,
              50.97881801801802
            ],
            [
              5.842152739451794,
              50.97881801801802
            ],
            [
              5.842152739451794,
              50.94278198198198
            ],
            [
              6.0424,
              50.94278198198198
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "N\u00f6rvenich (MIL)",
        "bearing": 70
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.648443105329473,
              50.84813139857272
            ],
            [
              6.667956894670527,
              50.81426860142729
            ],
            [
              6.828797981418159,
              50.85124375205709
            ],
            [
              6.809284192077104,
              50.88510654920252
            ],
            [
              6.648443105329473,
              50.84813139857272
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "N\u00f6rvenich (MIL)",
        "bearing": 250
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              6.667956894670527,
              50.81426860142729
            ],
            [
              6.648443105329473,
              50.84813139857272
            ],
            [
              6.487602018581841,
              50.81115624794292
            ],
            [
              6.5071158079228955,
              50.77729345079749
            ],
            [
              6.667956894670527,
              50.81426860142729
            ]
          ]
        ]
      }
    }
  ]
};
