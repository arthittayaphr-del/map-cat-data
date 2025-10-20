var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_catdata_1 = new ol.format.GeoJSON();
var features_catdata_1 = format_catdata_1.readFeatures(json_catdata_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_catdata_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_catdata_1.addFeatures(features_catdata_1);
var lyr_catdata_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_catdata_1, 
                style: style_catdata_1,
                popuplayertitle: 'catdata',
                interactive: true,
                title: '<img src="styles/legend/catdata_1.png" /> catdata'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_catdata_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_catdata_1];
lyr_catdata_1.set('fieldAliases', {'address1': 'address1', 'address2': 'address2', 'city': 'city', 'country': 'country', 'email': 'email', 'id': 'id', 'latitude': 'latitude', 'longitude': 'longitude', 'name': 'name', 'phone': 'phone', 'state': 'state', 'zip': 'zip', });
lyr_catdata_1.set('fieldImages', {'address1': 'TextEdit', 'address2': 'TextEdit', 'city': 'TextEdit', 'country': 'TextEdit', 'email': 'TextEdit', 'id': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'name': 'TextEdit', 'phone': 'TextEdit', 'state': 'TextEdit', 'zip': 'TextEdit', });
lyr_catdata_1.set('fieldLabels', {'address1': 'no label', 'address2': 'no label', 'city': 'no label', 'country': 'no label', 'email': 'no label', 'id': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'name': 'no label', 'phone': 'no label', 'state': 'no label', 'zip': 'no label', });
lyr_catdata_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});