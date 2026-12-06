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
  { name: "Forschungszentrum Jülich", lat: 50.905, lng: 6.410, type: "Forschung" },
  { name: "KKW Doel (BE)", lat: 51.325, lng: 4.259, type: "KKW (Grenzregion)" },
  { name: "KKW Tihange (BE)", lat: 50.535, lng: 5.273, type: "KKW (Grenzregion)" },
  { name: "KKW Borssele (NL)", lat: 51.431, lng: 3.717, type: "KKW (Grenzregion)" },
  { name: "KKW Chooz (FR)", lat: 50.090, lng: 4.789, type: "KKW (Grenzregion)" },
  { name: "KKW Cattenom (FR)", lat: 49.416, lng: 6.218, type: "KKW (Grenzregion)" },
  { name: "KKW Fessenheim (FR, stillgelegt)", lat: 47.903, lng: 7.563, type: "KKW (Grenzregion)" },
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
              6.789949232827313,
              51.272246746776595
            ],
            [
              6.743650767172687,
              51.3067532532234
            ],
            [
              6.522945316070688,
              51.19093566589249
            ],
            [
              6.569243781725314,
              51.156429159445686
            ],
            [
              6.789949232827313,
              51.272246746776595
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
              6.743650767172687,
              51.3067532532234
            ],
            [
              6.789949232827313,
              51.272246746776595
            ],
            [
              7.010654683929312,
              51.388064334107504
            ],
            [
              6.964356218274686,
              51.42257084055431
            ],
            [
              6.743650767172687,
              51.3067532532234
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
              7.170036755360492,
              50.88037719841637
            ],
            [
              7.115363244639507,
              50.85142280158364
            ],
            [
              7.280518726291629,
              50.727199378375154
            ],
            [
              7.335192237012614,
              50.756153775207885
            ],
            [
              7.170036755360492,
              50.88037719841637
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
              7.115363244639507,
              50.85142280158364
            ],
            [
              7.170036755360492,
              50.88037719841637
            ],
            [
              7.00488127370837,
              51.00460062162485
            ],
            [
              6.950207762987385,
              50.97564622479212
            ],
            [
              7.115363244639507,
              50.85142280158364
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
              7.594102778218523,
              51.53780507666182
            ],
            [
              7.630297221781476,
              51.49879492333819
            ],
            [
              7.805830944349094,
              51.56185798640125
            ],
            [
              7.769636500786141,
              51.60086813972488
            ],
            [
              7.594102778218523,
              51.53780507666182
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
              7.630297221781476,
              51.49879492333819
            ],
            [
              7.594102778218523,
              51.53780507666182
            ],
            [
              7.418569055650905,
              51.47474201359876
            ],
            [
              7.4547634992138585,
              51.435731860275126
            ],
            [
              7.630297221781476,
              51.49879492333819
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
              7.672250230053893,
              52.155764248215895
            ],
            [
              7.697349769946107,
              52.1134357517841
            ],
            [
              7.8904389434052655,
              52.15657342751887
            ],
            [
              7.865339403513052,
              52.198901923950665
            ],
            [
              7.672250230053893,
              52.155764248215895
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
              7.697349769946107,
              52.1134357517841
            ],
            [
              7.672250230053893,
              52.155764248215895
            ],
            [
              7.479161056594735,
              52.112626572481126
            ],
            [
              7.504260596486948,
              52.07029807604933
            ],
            [
              7.697349769946107,
              52.1134357517841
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
              8.59816460685162,
              51.633605076661816
            ],
            [
              8.634435393148381,
              51.594594923338185
            ],
            [
              8.810339358298478,
              51.65765798640125
            ],
            [
              8.774068572001717,
              51.69666813972488
            ],
            [
              8.59816460685162,
              51.633605076661816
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
              8.634435393148381,
              51.594594923338185
            ],
            [
              8.59816460685162,
              51.633605076661816
            ],
            [
              8.422260641701524,
              51.570542013598754
            ],
            [
              8.458531427998285,
              51.53153186027512
            ],
            [
              8.634435393148381,
              51.594594923338185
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
              51.624922522522525
            ],
            [
              6.1422,
              51.57987747747748
            ],
            [
              6.345264063466626,
              51.57987747747748
            ],
            [
              6.345264063466626,
              51.624922522522525
            ],
            [
              6.1422,
              51.624922522522525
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
              51.57987747747748
            ],
            [
              6.1422,
              51.624922522522525
            ],
            [
              5.939135936533374,
              51.624922522522525
            ],
            [
              5.939135936533374,
              51.57987747747748
            ],
            [
              6.1422,
              51.57987747747748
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
              6.527519439505493,
              51.2475532532234
            ],
            [
              6.481280560494508,
              51.2130467467766
            ],
            [
              6.591491260852249,
              51.155137953111144
            ],
            [
              6.637730139863234,
              51.18964445955795
            ],
            [
              6.527519439505493,
              51.2475532532234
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
              6.481280560494508,
              51.2130467467766
            ],
            [
              6.527519439505493,
              51.2475532532234
            ],
            [
              6.417308739147752,
              51.305462046888856
            ],
            [
              6.371069860136767,
              51.27095554044205
            ],
            [
              6.481280560494508,
              51.2130467467766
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
              50.98332252252252
            ],
            [
              6.0424,
              50.93827747747748
            ],
            [
              6.271254012055093,
              50.93827747747748
            ],
            [
              6.271254012055093,
              50.98332252252252
            ],
            [
              6.0424,
              50.98332252252252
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
              50.93827747747748
            ],
            [
              6.0424,
              50.98332252252252
            ],
            [
              5.813545987944907,
              50.98332252252252
            ],
            [
              5.813545987944907,
              50.93827747747748
            ],
            [
              6.0424,
              50.93827747747748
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
              6.646003881661841,
              50.8523642482159
            ],
            [
              6.670396118338159,
              50.810035751784106
            ],
            [
              6.858044052877062,
              50.853173427518875
            ],
            [
              6.833651816200744,
              50.89550192395067
            ],
            [
              6.646003881661841,
              50.8523642482159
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
              6.670396118338159,
              50.810035751784106
            ],
            [
              6.646003881661841,
              50.8523642482159
            ],
            [
              6.4583559471229375,
              50.80922657248113
            ],
            [
              6.482748183799256,
              50.76689807604934
            ],
            [
              6.670396118338159,
              50.810035751784106
            ]
          ]
        ]
      }
    }
  ]
};
