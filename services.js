const WMS_SERVICES = {
  flood: { name: 'Hochwasser HQ100 (NRW)', provider: 'Land NRW', url: 'https://www.wms.nrw.de/umwelt/HW_Gefahrenkarte', layers: 'Tiefen_Ueberflutungsgebiet_mw', version: '1.1.1', test: [50.94, 6.97] },
  quake: { name: 'Erdbebenzonen (NRW)', provider: 'Geologischer Dienst NRW', url: 'https://www.wms.nrw.de/gd/erdbeben', layers: 'Erdbebenzonen', version: '1.1.1', test: [50.80, 6.48] },
  quake_eu: { name: 'Erdbebengefährdung (Europa)', provider: 'GFZ', url: 'https://sdi.gfz.de/geoserver/geonode/seismic_hazard/ows', layers: 'seismic_hazard', version: '1.1.1', test: [51.0, 7.0] },
  rail: { name: 'Schienennetz (NRW)', provider: 'Geobasis NRW', url: 'https://www.wms.nrw.de/geobasis/wms_nw_inspire-verkehrsnetze_atkis-basis-dlm', layers: 'TN.RailTransportNetwork.RailwayLink', version: '1.3.0', test: [50.94, 6.96] },
  starkregen: { name: 'Starkregen (BKG)', provider: 'Bundesamt für Kartographie und Geodäsie', url: 'https://sgx.geodatenzentrum.de/wms_starkregen', layers: 'tiefe_agw', version: '1.1.1', test: [51.23, 6.78] },
  klimaatlas: { name: 'Waldbrandgefahr Klimaatlas (NRW)', provider: 'Land NRW', url: 'https://www.wms.nrw.de/umwelt/klimaanpassung_wald', layers: '79', version: '1.1.1', test: [51.2, 8.1] },
  bergbau: { name: 'Bergbauberechtigungen (NRW)', provider: 'Bezirksregierung Arnsberg', url: 'https://www.wms.nrw.de/wms/bebu', layers: '0,1,2,3,4,5,6', version: '1.1.1', test: [51.5, 7.2] },
  kraftwerke: { name: 'Kraftwerke / PV (NRW)', provider: 'Land NRW', url: 'https://www.wms.nrw.de/umwelt/erneuerbare_energien_nrw', layers: 'Freiflaechen_PVinbetrieb,Gebaeudeflaechen_PVinbetrieb', version: '1.3.0', test: [51.23, 6.78] }
};
