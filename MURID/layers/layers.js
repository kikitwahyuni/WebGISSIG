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
var format_Murid_0 = new ol.format.GeoJSON();
var features_Murid_0 = format_Murid_0.readFeatures(json_Murid_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Murid_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Murid_0.addFeatures(features_Murid_0);var lyr_Murid_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Murid_0, 
                style: style_Murid_0,
    title: 'Murid<br />\
    <img src="styles/legend/Murid_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/Murid_0_1.png" /> Sedang<br />\
    <img src="styles/legend/Murid_0_2.png" /> Banyak<br />'
        });

lyr_Murid_0.setVisible(true);
var layersList = [baseLayer,lyr_Murid_0];
lyr_Murid_0.set('fieldAliases', {'LUASWH': 'LUASWH', 'WADMKK': 'WADMKK', 'Murid': 'Murid', });
lyr_Murid_0.set('fieldImages', {'LUASWH': 'TextEdit', 'WADMKK': 'TextEdit', 'Murid': 'TextEdit', });
lyr_Murid_0.set('fieldLabels', {'LUASWH': 'inline label', 'WADMKK': 'inline label', 'Murid': 'inline label', });
lyr_Murid_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});