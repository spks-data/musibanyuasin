var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_radius10km_2 = new ol.format.GeoJSON();
var features_radius10km_2 = format_radius10km_2.readFeatures(json_radius10km_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_radius10km_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_radius10km_2.addFeatures(features_radius10km_2);
var lyr_radius10km_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_radius10km_2, 
                style: style_radius10km_2,
                popuplayertitle: 'radius 10 km',
                interactive: true,
                title: '<img src="styles/legend/radius10km_2.png" /> radius 10 km'
            });
var format_petaklahan_3 = new ol.format.GeoJSON();
var features_petaklahan_3 = format_petaklahan_3.readFeatures(json_petaklahan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_petaklahan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_petaklahan_3.addFeatures(features_petaklahan_3);
var lyr_petaklahan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_petaklahan_3, 
                style: style_petaklahan_3,
                popuplayertitle: 'petak lahan',
                interactive: true,
                title: '<img src="styles/legend/petaklahan_3.png" /> petak lahan'
            });
var format_petaklahan_4 = new ol.format.GeoJSON();
var features_petaklahan_4 = format_petaklahan_4.readFeatures(json_petaklahan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_petaklahan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_petaklahan_4.addFeatures(features_petaklahan_4);
var lyr_petaklahan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_petaklahan_4, 
                style: style_petaklahan_4,
                popuplayertitle: 'petak lahan',
                interactive: true,
                title: '<img src="styles/legend/petaklahan_4.png" /> petak lahan'
            });
var format_pabrik_5 = new ol.format.GeoJSON();
var features_pabrik_5 = format_pabrik_5.readFeatures(json_pabrik_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pabrik_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pabrik_5.addFeatures(features_pabrik_5);
var lyr_pabrik_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pabrik_5, 
                style: style_pabrik_5,
                popuplayertitle: 'pabrik',
                interactive: true,
                title: '<img src="styles/legend/pabrik_5.png" /> pabrik'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_radius10km_2.setVisible(true);lyr_petaklahan_3.setVisible(true);lyr_petaklahan_4.setVisible(true);lyr_pabrik_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OpenStreetMap_1,lyr_radius10km_2,lyr_petaklahan_3,lyr_petaklahan_4,lyr_pabrik_5];
lyr_radius10km_2.set('fieldAliases', {'id': 'id', 'kabupaten': 'kabupaten', 'perusahaan': 'perusahaan', });
lyr_petaklahan_3.set('fieldAliases', {'id_rspo': 'id_rspo', 'nama_peta': 'nama_peta', 'bln_tanam': 'bln_tanam', 'thn_tanam': 'thn_tanam', 'luas': 'luas', });
lyr_petaklahan_4.set('fieldAliases', {'id_rspo': 'id_rspo', 'nama_peta': 'nama_peta', 'bln_tanam': 'bln_tanam', 'thn_tanam': 'thn_tanam', 'luas': 'luas', });
lyr_pabrik_5.set('fieldAliases', {'id': 'id', 'kabupaten': 'kabupaten', 'perusahaan': 'perusahaan', });
lyr_radius10km_2.set('fieldImages', {'id': 'TextEdit', 'kabupaten': 'TextEdit', 'perusahaan': 'TextEdit', });
lyr_petaklahan_3.set('fieldImages', {'id_rspo': 'TextEdit', 'nama_peta': 'TextEdit', 'bln_tanam': 'TextEdit', 'thn_tanam': 'TextEdit', 'luas': 'Range', });
lyr_petaklahan_4.set('fieldImages', {'id_rspo': 'TextEdit', 'nama_peta': 'TextEdit', 'bln_tanam': 'TextEdit', 'thn_tanam': 'TextEdit', 'luas': 'Range', });
lyr_pabrik_5.set('fieldImages', {'id': 'TextEdit', 'kabupaten': 'TextEdit', 'perusahaan': 'TextEdit', });
lyr_radius10km_2.set('fieldLabels', {'id': 'no label', 'kabupaten': 'no label', 'perusahaan': 'no label', });
lyr_petaklahan_3.set('fieldLabels', {'id_rspo': 'no label', 'nama_peta': 'hidden field', 'bln_tanam': 'hidden field', 'thn_tanam': 'hidden field', 'luas': 'hidden field', });
lyr_petaklahan_4.set('fieldLabels', {'id_rspo': 'no label', 'nama_peta': 'hidden field', 'bln_tanam': 'hidden field', 'thn_tanam': 'no label', 'luas': 'hidden field', });
lyr_pabrik_5.set('fieldLabels', {'id': 'hidden field', 'kabupaten': 'hidden field', 'perusahaan': 'no label', });
lyr_pabrik_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});