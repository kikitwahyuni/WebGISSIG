var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_RASIO_0 = new ol.format.GeoJSON();
var features_RASIO_0 = format_RASIO_0.readFeatures(json_RASIO_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RASIO_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_RASIO_0.addFeatures(features_RASIO_0);var lyr_RASIO_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_RASIO_0, 
                style: style_RASIO_0,
    title: 'RASIO<br />\
    <img src="styles/legend/RASIO_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/RASIO_0_1.png" /> Sedang <br />\
    <img src="styles/legend/RASIO_0_2.png" /> Banyak<br />'
        });

lyr_RASIO_0.setVisible(true);
var layersList = [baseLayer,lyr_RASIO_0];
lyr_RASIO_0.set('fieldAliases', {'LUASWH': 'LUASWH', 'WADMKK': 'WADMKK', 'RASIO': 'RASIO', });
lyr_RASIO_0.set('fieldImages', {'LUASWH': 'TextEdit', 'WADMKK': 'TextEdit', 'RASIO': 'TextEdit', });
lyr_RASIO_0.set('fieldLabels', {'LUASWH': 'inline label', 'WADMKK': 'inline label', 'RASIO': 'inline label', });
lyr_RASIO_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});