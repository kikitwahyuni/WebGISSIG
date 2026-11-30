ol.proj.get("EPSG:4326").setExtent([107.530222, -8.274019, 112.716997, -5.663226]);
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
var format_SMK_0 = new ol.format.GeoJSON();
var features_SMK_0 = format_SMK_0.readFeatures(json_SMK_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SMK_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_SMK_0.addFeatures(features_SMK_0);var lyr_SMK_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_SMK_0, 
                style: style_SMK_0,
    title: 'SMK<br />\
    <img src="styles/legend/SMK_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/SMK_0_1.png" /> Sedang<br />\
    <img src="styles/legend/SMK_0_2.png" /> Banyak<br />'
        });

lyr_SMK_0.setVisible(true);
var layersList = [baseLayer,lyr_SMK_0];
lyr_SMK_0.set('fieldAliases', {'LUASWH': 'LUASWH', 'WADMKK': 'WADMKK', 'SMK': 'SMK', });
lyr_SMK_0.set('fieldImages', {'LUASWH': 'TextEdit', 'WADMKK': 'TextEdit', 'SMK': 'TextEdit', });
lyr_SMK_0.set('fieldLabels', {'LUASWH': 'inline label', 'WADMKK': 'inline label', 'SMK': 'inline label', });
lyr_SMK_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});