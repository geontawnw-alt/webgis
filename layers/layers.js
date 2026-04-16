var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SECTEURDECOLLECTE_1 = new ol.format.GeoJSON();
var features_SECTEURDECOLLECTE_1 = format_SECTEURDECOLLECTE_1.readFeatures(json_SECTEURDECOLLECTE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SECTEURDECOLLECTE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SECTEURDECOLLECTE_1.addFeatures(features_SECTEURDECOLLECTE_1);
var lyr_SECTEURDECOLLECTE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SECTEURDECOLLECTE_1, 
                style: style_SECTEURDECOLLECTE_1,
                popuplayertitle: 'SECTEUR DE COLLECTE',
                interactive: true,
                title: '<img src="styles/legend/SECTEURDECOLLECTE_1.png" /> SECTEUR DE COLLECTE'
            });
var format_cite_2 = new ol.format.GeoJSON();
var features_cite_2 = format_cite_2.readFeatures(json_cite_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cite_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cite_2.addFeatures(features_cite_2);
var lyr_cite_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cite_2, 
                style: style_cite_2,
                popuplayertitle: 'cite',
                interactive: true,
                title: '<img src="styles/legend/cite_2.png" /> cite'
            });
var format_CircuitDeCollecte_3 = new ol.format.GeoJSON();
var features_CircuitDeCollecte_3 = format_CircuitDeCollecte_3.readFeatures(json_CircuitDeCollecte_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CircuitDeCollecte_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CircuitDeCollecte_3.addFeatures(features_CircuitDeCollecte_3);
var lyr_CircuitDeCollecte_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CircuitDeCollecte_3, 
                style: style_CircuitDeCollecte_3,
                popuplayertitle: 'Circuit De Collecte ',
                interactive: true,
                title: '<img src="styles/legend/CircuitDeCollecte_3.png" /> Circuit De Collecte '
            });
var format_BacRoulant_4 = new ol.format.GeoJSON();
var features_BacRoulant_4 = format_BacRoulant_4.readFeatures(json_BacRoulant_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BacRoulant_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BacRoulant_4.addFeatures(features_BacRoulant_4);
var lyr_BacRoulant_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BacRoulant_4, 
                style: style_BacRoulant_4,
                popuplayertitle: 'Bac Roulant ',
                interactive: true,
    title: 'Bac Roulant <br />\
    <img src="styles/legend/BacRoulant_4_0.png" /> 240l<br />\
    <img src="styles/legend/BacRoulant_4_1.png" /> 770l<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_SECTEURDECOLLECTE_1.setVisible(true);lyr_cite_2.setVisible(true);lyr_CircuitDeCollecte_3.setVisible(true);lyr_BacRoulant_4.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_SECTEURDECOLLECTE_1,lyr_cite_2,lyr_CircuitDeCollecte_3,lyr_BacRoulant_4];
lyr_SECTEURDECOLLECTE_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SS_GROUP': 'SS_GROUP', 'SUM_Shape_': 'SUM_Shape_', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'dechet': 'dechet', 'namesect': 'namesect', });
lyr_cite_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'id': 'id', 'name': 'name', 'name_fran': 'name_fran', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'class': 'class', 'ndistract': 'ndistract', 'population': 'population', 'dechetT': 'dechetT', });
lyr_CircuitDeCollecte_3.set('fieldAliases', {'ObjectID': 'ObjectID', 'Name': 'Name', 'FirstStopI': 'FirstStopI', 'LastStopID': 'LastStopID', 'StopCount': 'StopCount', 'Total_Leng': 'Total_Leng', });
lyr_BacRoulant_4.set('fieldAliases', {'id': 'id', 'volume': 'volume', });
lyr_SECTEURDECOLLECTE_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'SS_GROUP': 'TextEdit', 'SUM_Shape_': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'dechet': 'TextEdit', 'namesect': 'TextEdit', });
lyr_cite_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'name_fran': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'class': 'TextEdit', 'ndistract': 'TextEdit', 'population': 'TextEdit', 'dechetT': 'TextEdit', });
lyr_CircuitDeCollecte_3.set('fieldImages', {'ObjectID': 'TextEdit', 'Name': 'TextEdit', 'FirstStopI': 'TextEdit', 'LastStopID': 'TextEdit', 'StopCount': 'TextEdit', 'Total_Leng': 'TextEdit', });
lyr_BacRoulant_4.set('fieldImages', {'id': 'TextEdit', 'volume': 'TextEdit', });
lyr_SECTEURDECOLLECTE_1.set('fieldLabels', {'OBJECTID': 'no label', 'SS_GROUP': 'no label', 'SUM_Shape_': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'dechet': 'no label', 'namesect': 'no label', });
lyr_cite_2.set('fieldLabels', {'OBJECTID': 'no label', 'id': 'no label', 'name': 'no label', 'name_fran': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'class': 'no label', 'ndistract': 'no label', 'population': 'no label', 'dechetT': 'no label', });
lyr_CircuitDeCollecte_3.set('fieldLabels', {'ObjectID': 'no label', 'Name': 'no label', 'FirstStopI': 'no label', 'LastStopID': 'no label', 'StopCount': 'no label', 'Total_Leng': 'no label', });
lyr_BacRoulant_4.set('fieldLabels', {'id': 'no label', 'volume': 'no label', });
lyr_BacRoulant_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});