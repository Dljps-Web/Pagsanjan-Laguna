var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_texts_1 = new ol.format.GeoJSON();
var features_texts_1 = format_texts_1.readFeatures(json_texts_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_texts_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_texts_1.addFeatures(features_texts_1);
var lyr_texts_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_texts_1, 
                style: style_texts_1,
                popuplayertitle: 'texts',
                interactive: true,
                title: 'texts'
            });
var format_LOT2209A3_2 = new ol.format.GeoJSON();
var features_LOT2209A3_2 = format_LOT2209A3_2.readFeatures(json_LOT2209A3_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LOT2209A3_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LOT2209A3_2.addFeatures(features_LOT2209A3_2);
var lyr_LOT2209A3_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LOT2209A3_2, 
                style: style_LOT2209A3_2,
                popuplayertitle: 'LOT  2209-A-3',
                interactive: true,
                title: '<img src="styles/legend/LOT2209A3_2.png" /> LOT  2209-A-3'
            });
var format_LOT2212GBDRY_3 = new ol.format.GeoJSON();
var features_LOT2212GBDRY_3 = format_LOT2212GBDRY_3.readFeatures(json_LOT2212GBDRY_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LOT2212GBDRY_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LOT2212GBDRY_3.addFeatures(features_LOT2212GBDRY_3);
var lyr_LOT2212GBDRY_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LOT2212GBDRY_3, 
                style: style_LOT2212GBDRY_3,
                popuplayertitle: 'LOT 2212G-BDRY',
                interactive: true,
                title: '<img src="styles/legend/LOT2212GBDRY_3.png" /> LOT 2212G-BDRY'
            });
var format_BLOCK1_4 = new ol.format.GeoJSON();
var features_BLOCK1_4 = format_BLOCK1_4.readFeatures(json_BLOCK1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK1_4.addFeatures(features_BLOCK1_4);
var lyr_BLOCK1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK1_4, 
                style: style_BLOCK1_4,
                popuplayertitle: 'BLOCK 1',
                interactive: true,
                title: '<img src="styles/legend/BLOCK1_4.png" /> BLOCK 1'
            });
var format_BLOCK2_5 = new ol.format.GeoJSON();
var features_BLOCK2_5 = format_BLOCK2_5.readFeatures(json_BLOCK2_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK2_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK2_5.addFeatures(features_BLOCK2_5);
var lyr_BLOCK2_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK2_5, 
                style: style_BLOCK2_5,
                popuplayertitle: 'BLOCK 2',
                interactive: true,
                title: '<img src="styles/legend/BLOCK2_5.png" /> BLOCK 2'
            });
var format_BLOCK3_6 = new ol.format.GeoJSON();
var features_BLOCK3_6 = format_BLOCK3_6.readFeatures(json_BLOCK3_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK3_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK3_6.addFeatures(features_BLOCK3_6);
var lyr_BLOCK3_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK3_6, 
                style: style_BLOCK3_6,
                popuplayertitle: 'BLOCK 3',
                interactive: true,
                title: '<img src="styles/legend/BLOCK3_6.png" /> BLOCK 3'
            });
var format_BLOCK4_7 = new ol.format.GeoJSON();
var features_BLOCK4_7 = format_BLOCK4_7.readFeatures(json_BLOCK4_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK4_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK4_7.addFeatures(features_BLOCK4_7);
var lyr_BLOCK4_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK4_7, 
                style: style_BLOCK4_7,
                popuplayertitle: 'BLOCK 4',
                interactive: true,
                title: '<img src="styles/legend/BLOCK4_7.png" /> BLOCK 4'
            });
var format_BLOCK5_8 = new ol.format.GeoJSON();
var features_BLOCK5_8 = format_BLOCK5_8.readFeatures(json_BLOCK5_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK5_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK5_8.addFeatures(features_BLOCK5_8);
var lyr_BLOCK5_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK5_8, 
                style: style_BLOCK5_8,
                popuplayertitle: 'BLOCK 5',
                interactive: true,
                title: '<img src="styles/legend/BLOCK5_8.png" /> BLOCK 5'
            });
var format_BLOCK6_9 = new ol.format.GeoJSON();
var features_BLOCK6_9 = format_BLOCK6_9.readFeatures(json_BLOCK6_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK6_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK6_9.addFeatures(features_BLOCK6_9);
var lyr_BLOCK6_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK6_9, 
                style: style_BLOCK6_9,
                popuplayertitle: 'BLOCK 6',
                interactive: true,
                title: '<img src="styles/legend/BLOCK6_9.png" /> BLOCK 6'
            });
var format_LOT2209A3copy_10 = new ol.format.GeoJSON();
var features_LOT2209A3copy_10 = format_LOT2209A3copy_10.readFeatures(json_LOT2209A3copy_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LOT2209A3copy_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LOT2209A3copy_10.addFeatures(features_LOT2209A3copy_10);
var lyr_LOT2209A3copy_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LOT2209A3copy_10, 
                style: style_LOT2209A3copy_10,
                popuplayertitle: 'LOT  2209-A-3 copy',
                interactive: true,
                title: '<img src="styles/legend/LOT2209A3copy_10.png" /> LOT  2209-A-3 copy'
            });
var format_textscopy_11 = new ol.format.GeoJSON();
var features_textscopy_11 = format_textscopy_11.readFeatures(json_textscopy_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_textscopy_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_textscopy_11.addFeatures(features_textscopy_11);
var lyr_textscopy_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_textscopy_11, 
                style: style_textscopy_11,
                popuplayertitle: 'texts copy',
                interactive: true,
                title: 'texts copy'
            });
var format_BLOCK6copy_12 = new ol.format.GeoJSON();
var features_BLOCK6copy_12 = format_BLOCK6copy_12.readFeatures(json_BLOCK6copy_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK6copy_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK6copy_12.addFeatures(features_BLOCK6copy_12);
var lyr_BLOCK6copy_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK6copy_12, 
                style: style_BLOCK6copy_12,
                popuplayertitle: 'BLOCK 6 copy',
                interactive: true,
                title: '<img src="styles/legend/BLOCK6copy_12.png" /> BLOCK 6 copy'
            });
var format_BLOCK5copy_13 = new ol.format.GeoJSON();
var features_BLOCK5copy_13 = format_BLOCK5copy_13.readFeatures(json_BLOCK5copy_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK5copy_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK5copy_13.addFeatures(features_BLOCK5copy_13);
var lyr_BLOCK5copy_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK5copy_13, 
                style: style_BLOCK5copy_13,
                popuplayertitle: 'BLOCK 5 copy',
                interactive: true,
                title: '<img src="styles/legend/BLOCK5copy_13.png" /> BLOCK 5 copy'
            });
var format_BLOCK4copy_14 = new ol.format.GeoJSON();
var features_BLOCK4copy_14 = format_BLOCK4copy_14.readFeatures(json_BLOCK4copy_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK4copy_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK4copy_14.addFeatures(features_BLOCK4copy_14);
var lyr_BLOCK4copy_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK4copy_14, 
                style: style_BLOCK4copy_14,
                popuplayertitle: 'BLOCK 4 copy',
                interactive: true,
                title: '<img src="styles/legend/BLOCK4copy_14.png" /> BLOCK 4 copy'
            });
var format_BLOCK3copy_15 = new ol.format.GeoJSON();
var features_BLOCK3copy_15 = format_BLOCK3copy_15.readFeatures(json_BLOCK3copy_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK3copy_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK3copy_15.addFeatures(features_BLOCK3copy_15);
var lyr_BLOCK3copy_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK3copy_15, 
                style: style_BLOCK3copy_15,
                popuplayertitle: 'BLOCK 3 copy',
                interactive: true,
                title: '<img src="styles/legend/BLOCK3copy_15.png" /> BLOCK 3 copy'
            });
var format_BLOCK2copy_16 = new ol.format.GeoJSON();
var features_BLOCK2copy_16 = format_BLOCK2copy_16.readFeatures(json_BLOCK2copy_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK2copy_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK2copy_16.addFeatures(features_BLOCK2copy_16);
var lyr_BLOCK2copy_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK2copy_16, 
                style: style_BLOCK2copy_16,
                popuplayertitle: 'BLOCK 2 copy',
                interactive: true,
                title: '<img src="styles/legend/BLOCK2copy_16.png" /> BLOCK 2 copy'
            });
var format_BLOCK1copy_17 = new ol.format.GeoJSON();
var features_BLOCK1copy_17 = format_BLOCK1copy_17.readFeatures(json_BLOCK1copy_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLOCK1copy_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLOCK1copy_17.addFeatures(features_BLOCK1copy_17);
var lyr_BLOCK1copy_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLOCK1copy_17, 
                style: style_BLOCK1copy_17,
                popuplayertitle: 'BLOCK 1 copy',
                interactive: true,
                title: '<img src="styles/legend/BLOCK1copy_17.png" /> BLOCK 1 copy'
            });
var format_LOT2212GBDRYcopy_18 = new ol.format.GeoJSON();
var features_LOT2212GBDRYcopy_18 = format_LOT2212GBDRYcopy_18.readFeatures(json_LOT2212GBDRYcopy_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LOT2212GBDRYcopy_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LOT2212GBDRYcopy_18.addFeatures(features_LOT2212GBDRYcopy_18);
var lyr_LOT2212GBDRYcopy_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LOT2212GBDRYcopy_18, 
                style: style_LOT2212GBDRYcopy_18,
                popuplayertitle: 'LOT 2212G-BDRY copy',
                interactive: true,
                title: '<img src="styles/legend/LOT2212GBDRYcopy_18.png" /> LOT 2212G-BDRY copy'
            });
var group_GMAPSLAYER = new ol.layer.Group({
                                layers: [lyr_LOT2209A3copy_10,lyr_textscopy_11,lyr_BLOCK6copy_12,lyr_BLOCK5copy_13,lyr_BLOCK4copy_14,lyr_BLOCK3copy_15,lyr_BLOCK2copy_16,lyr_BLOCK1copy_17,lyr_LOT2212GBDRYcopy_18,],
                                fold: 'open',
                                title: 'G-MAPS LAYER'});
var group_GEARTHLAYER = new ol.layer.Group({
                                layers: [lyr_texts_1,lyr_LOT2209A3_2,lyr_LOT2212GBDRY_3,lyr_BLOCK1_4,lyr_BLOCK2_5,lyr_BLOCK3_6,lyr_BLOCK4_7,lyr_BLOCK5_8,lyr_BLOCK6_9,],
                                fold: 'open',
                                title: 'G-EARTH LAYER'});

lyr_OpenStreetMap_0.setVisible(true);lyr_texts_1.setVisible(true);lyr_LOT2209A3_2.setVisible(true);lyr_LOT2212GBDRY_3.setVisible(true);lyr_BLOCK1_4.setVisible(true);lyr_BLOCK2_5.setVisible(true);lyr_BLOCK3_6.setVisible(true);lyr_BLOCK4_7.setVisible(true);lyr_BLOCK5_8.setVisible(true);lyr_BLOCK6_9.setVisible(true);lyr_LOT2209A3copy_10.setVisible(true);lyr_textscopy_11.setVisible(true);lyr_BLOCK6copy_12.setVisible(true);lyr_BLOCK5copy_13.setVisible(true);lyr_BLOCK4copy_14.setVisible(true);lyr_BLOCK3copy_15.setVisible(true);lyr_BLOCK2copy_16.setVisible(true);lyr_BLOCK1copy_17.setVisible(true);lyr_LOT2212GBDRYcopy_18.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_GEARTHLAYER,group_GMAPSLAYER];
lyr_texts_1.set('fieldAliases', {'fid': 'fid', 'handle': 'handle', 'block': 'block', 'etype': 'etype', 'space': 'space', 'layer': 'layer', 'olinetype': 'olinetype', 'linetype': 'linetype', 'color': 'color', 'ocolor': 'ocolor', 'color24': 'color24', 'transparency': 'transparency', 'lweight': 'lweight', 'linewidth': 'linewidth', 'ltscale': 'ltscale', 'visible': 'visible', 'thickness': 'thickness', 'ext': 'ext', 'height': 'height', 'text': 'text', 'angle': 'angle', 'widthscale': 'widthscale', 'oblique': 'oblique', 'style': 'style', 'textgen': 'textgen', 'alignh': 'alignh', 'alignv': 'alignv', 'interlin': 'interlin', });
lyr_LOT2209A3_2.set('fieldAliases', {'LOT  2209-': 'LOT  2209-', });
lyr_LOT2212GBDRY_3.set('fieldAliases', {'BOUNDARY-L': 'BOUNDARY-L', });
lyr_BLOCK1_4.set('fieldAliases', {'BLOCK 1': 'BLOCK 1', });
lyr_BLOCK2_5.set('fieldAliases', {'BLOCK 2': 'BLOCK 2', });
lyr_BLOCK3_6.set('fieldAliases', {'BLOCK 3': 'BLOCK 3', });
lyr_BLOCK4_7.set('fieldAliases', {'BLOCK 4': 'BLOCK 4', });
lyr_BLOCK5_8.set('fieldAliases', {'BLOCK 5': 'BLOCK 5', });
lyr_BLOCK6_9.set('fieldAliases', {'BLOCK 6': 'BLOCK 6', });
lyr_LOT2209A3copy_10.set('fieldAliases', {'LOT  2209-': 'LOT  2209-', });
lyr_textscopy_11.set('fieldAliases', {'fid': 'fid', 'handle': 'handle', 'block': 'block', 'etype': 'etype', 'space': 'space', 'layer': 'layer', 'olinetype': 'olinetype', 'linetype': 'linetype', 'color': 'color', 'ocolor': 'ocolor', 'color24': 'color24', 'transparency': 'transparency', 'lweight': 'lweight', 'linewidth': 'linewidth', 'ltscale': 'ltscale', 'visible': 'visible', 'thickness': 'thickness', 'ext': 'ext', 'height': 'height', 'text': 'text', 'angle': 'angle', 'widthscale': 'widthscale', 'oblique': 'oblique', 'style': 'style', 'textgen': 'textgen', 'alignh': 'alignh', 'alignv': 'alignv', 'interlin': 'interlin', });
lyr_BLOCK6copy_12.set('fieldAliases', {'BLOCK 6': 'BLOCK 6', });
lyr_BLOCK5copy_13.set('fieldAliases', {'BLOCK 5': 'BLOCK 5', });
lyr_BLOCK4copy_14.set('fieldAliases', {'BLOCK 4': 'BLOCK 4', });
lyr_BLOCK3copy_15.set('fieldAliases', {'BLOCK 3': 'BLOCK 3', });
lyr_BLOCK2copy_16.set('fieldAliases', {'BLOCK 2': 'BLOCK 2', });
lyr_BLOCK1copy_17.set('fieldAliases', {'BLOCK 1': 'BLOCK 1', });
lyr_LOT2212GBDRYcopy_18.set('fieldAliases', {'BOUNDARY-L': 'BOUNDARY-L', });
lyr_texts_1.set('fieldImages', {'fid': '', 'handle': '', 'block': '', 'etype': '', 'space': '', 'layer': '', 'olinetype': '', 'linetype': '', 'color': '', 'ocolor': '', 'color24': '', 'transparency': '', 'lweight': '', 'linewidth': '', 'ltscale': '', 'visible': '', 'thickness': '', 'ext': '', 'height': '', 'text': '', 'angle': '', 'widthscale': '', 'oblique': '', 'style': '', 'textgen': '', 'alignh': '', 'alignv': '', 'interlin': '', });
lyr_LOT2209A3_2.set('fieldImages', {'LOT  2209-': 'TextEdit', });
lyr_LOT2212GBDRY_3.set('fieldImages', {'BOUNDARY-L': 'TextEdit', });
lyr_BLOCK1_4.set('fieldImages', {'BLOCK 1': 'TextEdit', });
lyr_BLOCK2_5.set('fieldImages', {'BLOCK 2': 'TextEdit', });
lyr_BLOCK3_6.set('fieldImages', {'BLOCK 3': 'TextEdit', });
lyr_BLOCK4_7.set('fieldImages', {'BLOCK 4': 'TextEdit', });
lyr_BLOCK5_8.set('fieldImages', {'BLOCK 5': 'TextEdit', });
lyr_BLOCK6_9.set('fieldImages', {'BLOCK 6': 'TextEdit', });
lyr_LOT2209A3copy_10.set('fieldImages', {'LOT  2209-': 'TextEdit', });
lyr_textscopy_11.set('fieldImages', {'fid': '', 'handle': '', 'block': '', 'etype': '', 'space': '', 'layer': '', 'olinetype': '', 'linetype': '', 'color': '', 'ocolor': '', 'color24': '', 'transparency': '', 'lweight': '', 'linewidth': '', 'ltscale': '', 'visible': '', 'thickness': '', 'ext': '', 'height': '', 'text': '', 'angle': '', 'widthscale': '', 'oblique': '', 'style': '', 'textgen': '', 'alignh': '', 'alignv': '', 'interlin': '', });
lyr_BLOCK6copy_12.set('fieldImages', {'BLOCK 6': 'TextEdit', });
lyr_BLOCK5copy_13.set('fieldImages', {'BLOCK 5': 'TextEdit', });
lyr_BLOCK4copy_14.set('fieldImages', {'BLOCK 4': 'TextEdit', });
lyr_BLOCK3copy_15.set('fieldImages', {'BLOCK 3': 'TextEdit', });
lyr_BLOCK2copy_16.set('fieldImages', {'BLOCK 2': 'TextEdit', });
lyr_BLOCK1copy_17.set('fieldImages', {'BLOCK 1': 'TextEdit', });
lyr_LOT2212GBDRYcopy_18.set('fieldImages', {'BOUNDARY-L': 'TextEdit', });
lyr_texts_1.set('fieldLabels', {'fid': 'inline label - visible with data', 'handle': 'inline label - visible with data', 'block': 'inline label - visible with data', 'etype': 'inline label - visible with data', 'space': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'olinetype': 'inline label - visible with data', 'linetype': 'inline label - visible with data', 'color': 'inline label - visible with data', 'ocolor': 'inline label - visible with data', 'color24': 'inline label - visible with data', 'transparency': 'inline label - visible with data', 'lweight': 'inline label - visible with data', 'linewidth': 'inline label - visible with data', 'ltscale': 'inline label - visible with data', 'visible': 'inline label - visible with data', 'thickness': 'inline label - visible with data', 'ext': 'inline label - visible with data', 'height': 'inline label - visible with data', 'text': 'inline label - visible with data', 'angle': 'inline label - visible with data', 'widthscale': 'inline label - visible with data', 'oblique': 'inline label - visible with data', 'style': 'inline label - visible with data', 'textgen': 'inline label - visible with data', 'alignh': 'inline label - visible with data', 'alignv': 'inline label - visible with data', 'interlin': 'inline label - visible with data', });
lyr_LOT2209A3_2.set('fieldLabels', {'LOT  2209-': 'inline label - visible with data', });
lyr_LOT2212GBDRY_3.set('fieldLabels', {'BOUNDARY-L': 'inline label - visible with data', });
lyr_BLOCK1_4.set('fieldLabels', {'BLOCK 1': 'inline label - visible with data', });
lyr_BLOCK2_5.set('fieldLabels', {'BLOCK 2': 'inline label - visible with data', });
lyr_BLOCK3_6.set('fieldLabels', {'BLOCK 3': 'inline label - visible with data', });
lyr_BLOCK4_7.set('fieldLabels', {'BLOCK 4': 'inline label - visible with data', });
lyr_BLOCK5_8.set('fieldLabels', {'BLOCK 5': 'inline label - visible with data', });
lyr_BLOCK6_9.set('fieldLabels', {'BLOCK 6': 'inline label - visible with data', });
lyr_LOT2209A3copy_10.set('fieldLabels', {'LOT  2209-': 'inline label - visible with data', });
lyr_textscopy_11.set('fieldLabels', {'fid': 'inline label - visible with data', 'handle': 'inline label - visible with data', 'block': 'inline label - visible with data', 'etype': 'inline label - visible with data', 'space': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'olinetype': 'inline label - visible with data', 'linetype': 'inline label - visible with data', 'color': 'inline label - visible with data', 'ocolor': 'inline label - visible with data', 'color24': 'inline label - visible with data', 'transparency': 'inline label - visible with data', 'lweight': 'inline label - visible with data', 'linewidth': 'inline label - visible with data', 'ltscale': 'inline label - visible with data', 'visible': 'inline label - visible with data', 'thickness': 'inline label - visible with data', 'ext': 'inline label - visible with data', 'height': 'inline label - visible with data', 'text': 'inline label - visible with data', 'angle': 'inline label - visible with data', 'widthscale': 'inline label - visible with data', 'oblique': 'inline label - visible with data', 'style': 'inline label - visible with data', 'textgen': 'inline label - visible with data', 'alignh': 'inline label - visible with data', 'alignv': 'inline label - visible with data', 'interlin': 'inline label - visible with data', });
lyr_BLOCK6copy_12.set('fieldLabels', {'BLOCK 6': 'inline label - visible with data', });
lyr_BLOCK5copy_13.set('fieldLabels', {'BLOCK 5': 'inline label - visible with data', });
lyr_BLOCK4copy_14.set('fieldLabels', {'BLOCK 4': 'inline label - visible with data', });
lyr_BLOCK3copy_15.set('fieldLabels', {'BLOCK 3': 'inline label - visible with data', });
lyr_BLOCK2copy_16.set('fieldLabels', {'BLOCK 2': 'inline label - visible with data', });
lyr_BLOCK1copy_17.set('fieldLabels', {'BLOCK 1': 'inline label - visible with data', });
lyr_LOT2212GBDRYcopy_18.set('fieldLabels', {'BOUNDARY-L': 'inline label - visible with data', });
lyr_LOT2212GBDRYcopy_18.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});