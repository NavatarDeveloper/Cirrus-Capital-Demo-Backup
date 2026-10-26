import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export const helper = {
    //Sets the final data to be displayed onto the component
    dataprocessor(cmp, result) {
        if (result.recordsCount > 0) {
            try {
                let maxLength = 0;
                //cmp.typeVsIds = result.typeVsIds;
                let rows = cmp.fullRelatedList;
                let duplicatedIds = rows.map(function (obj) {
                    return obj.id;
                });
                for (let resultWrapper of cmp.dataWrapper) {
                    let configuration = cmp.configObject || {};
                    let hightlightCriteriaSet = configuration.highlight_Color_Criteria.split(',');
                    let defaultExist = hightlightCriteriaSet.findIndex(val => val.split(':')[0].toLowerCase() == 'default');
                    let defaultColorMapping = cmp.defaultColorMapping;
                    if (defaultExist > 0) {
                        defaultColorMapping = hightlightCriteriaSet[defaultExist].split(':')[1] + ':' + hightlightCriteriaSet[defaultExist].split(':')[2];
                    }
                    let fdata = cmp.resultData;
                    if (fdata.length > 0) {
                        let imageFieldApiName = configuration.imageField != undefined && configuration.imageField != '' ? configuration.imageField : ''; //'Image_URL_new__c';
                        let touchpointList = [];

                        if (cmp.touchpointIdMap) {
                            let touchpointData = cmp.touchpointIdMap;
                            for (const key of Object.keys(touchpointData)) {
                                let touchpointValSize = touchpointData[key].length;
                                touchpointList.push({ 'id': key, 'count': touchpointValSize, 'touchpoints': touchpointData[key] });
                            }
                            //console.log('touchpointList ' + JSON.stringify(touchpointList));
                        }
                        for (let index in fdata) {
                            let imageUrl;
                            let highlightcolorMapping = defaultColorMapping;
                            let highlightValue = '';
                            let sortFieldVal = '';
                            let fieldList = [];
                            for (let field of resultWrapper.fStruct) {
                                let isImage = false;
                                let rowdata = JSON.parse(JSON.stringify(field));
                                let fields = field.apiName.split('.');
                                if (fields.length >= 1) {
                                    switch (fields.length) {
                                        case 1:
                                            var rowDataVal = (fdata[index] || {})[fields];
                                            rowDataVal = rowDataVal != undefined ? rowDataVal : '';
                                            if (imageFieldApiName != '' && field.apiName.toLowerCase().includes(imageFieldApiName.toLowerCase())) {
                                                imageUrl = rowDataVal;
                                                isImage = true;
                                            } else {
                                                rowdata.value = rowDataVal;
                                            }
                                            break;
                                        case 2:
                                            var rowDataVal = (fdata[index][fields[0]] || {})[fields[1]];
                                            rowDataVal = rowDataVal != undefined ? rowDataVal : '';
                                            if (imageFieldApiName != '' && field.apiName.toLowerCase().includes(imageFieldApiName.toLowerCase())) {
                                                imageUrl = rowDataVal;
                                                isImage = true;
                                            } else {
                                                if (fields[1].toLowerCase() == 'name') {
                                                    rowdata.id = (fdata[index][fields[0]] || {}).Id;
                                                }
                                                rowdata.value = rowDataVal;
                                            }
                                            break;
                                        case 3:
                                            var rowDataVal = (fdata[index][fields[0]] || {})[fields[1]];
                                            rowDataVal = (rowDataVal || {})[fields[2]];
                                            rowDataVal = rowDataVal != undefined ? rowDataVal : '';
                                            if (imageFieldApiName != '' && field.apiName.toLowerCase().includes(imageFieldApiName.toLowerCase())) {
                                                imageUrl = rowDataVal;
                                                isImage = true;
                                            } else {
                                                if (fields[2].toLowerCase() == 'name') {
                                                    rowdata.id = (fdata[index][fields[0]] || {})[fields[1]].Id;
                                                }
                                                rowdata.value = rowDataVal;
                                            }
                                            break;
                                        case 4:
                                            var rowDataVal = (fdata[index][fields[0]] || {})[fields[1]];
                                            rowDataVal = (rowDataVal || {})[fields[2]];
                                            rowDataVal = (rowDataVal || {})[fields[3]];
                                            rowDataVal = rowDataVal != undefined ? rowDataVal : '';
                                            if (imageFieldApiName != '' && field.apiName.toLowerCase().includes(imageFieldApiName.toLowerCase())) {
                                                imageUrl = rowDataVal;
                                                isImage = true;
                                            } else {
                                                if (fields[3].toLowerCase() == 'name') {
                                                    rowdata.id = (fdata[index][fields[0]][fields[1]] || {})[fields[2]].Id;
                                                }
                                                rowdata.value = rowDataVal;
                                            }
                                            break;
                                    }
                                    if (rowdata.value != '' && field.fieldType.includes('DATE')) {
                                        rowdata.value = new Date(rowdata.value).toLocaleDateString();
                                    }
                                }
                                if (isImage == false && rowdata.apiName.toLowerCase() != configuration.highlightField.toLowerCase()) {
                                    fieldList.push(rowdata);
                                }
                                if (rowdata.apiName.toLowerCase() == configuration.highlightField.toLowerCase()
                                    && rowdata.fieldType == 'PICKLIST') {
                                    highlightValue = rowdata.value ? String(rowdata.value) : '';
                                    //console.log('highlightValue' + highlightValue);
                                    let valueMatchIndex = hightlightCriteriaSet.findIndex(val => val.split(':')[0].toLowerCase() == highlightValue.toLowerCase());
                                    if (valueMatchIndex > -1) {
                                        highlightcolorMapping = hightlightCriteriaSet[valueMatchIndex].split(':')[1] + ':' + hightlightCriteriaSet[valueMatchIndex].split(':')[2];
                                    }
                                }
                            }
                            // console.log('fieldList-> '+JSON.stringify(fieldList));
                            if (fieldList.length >= 2 && fieldList[0].value != '' && fieldList[1].value != '') {
                                if (!duplicatedIds.includes(fieldList[0].value)) {
                                    duplicatedIds.push(fieldList[0].value);
                                    maxLength = Math.max(fieldList.length - 2, maxLength);
                                    let touchpoints = (touchpointList.filter(val => val.id == fieldList[0].value)[0] || {}).touchpoints;
                                    rows.push({
                                        id: fieldList[0].value,
                                        name: fieldList[1].value,
                                        rows: fieldList.slice(2, fieldList.length),
                                        objName: resultWrapper.sobjectName,
                                        parentObjName: resultWrapper.parentObjName,
                                        imageUrl: imageUrl,
                                        touchpoints: touchpoints,
                                        touchpointsCount: touchpoints != undefined ? touchpoints.length : 0,
                                        connections: configuration.onClickConnections,
                                        highlightcolorMapping: highlightcolorMapping,
                                        iconUrl: resultWrapper.objectIcon,
                                        rank: highlightValue,
                                        popupTitle: configuration.popupTitle,
                                        connectionLabel: cmp.connectionConfig.touchpoint_Label,
                                        hyperlinks: configuration.hyperlinks,
                                        Link_Label: configuration.additional_Links != undefined && configuration.additional_Links != '' ? JSON.parse(configuration.additional_Links) : []
                                    });

                                }
                            }
                        }
                    }
                }
                if (rows.length > 0) {
                    cmp.showComponent = true;
                    cmp.maxRowLength = maxLength;
                    console.log('rows' + JSON.stringify(rows));
                    if (!cmp.configuration['Sort By']) {
                        rows.sort(this.compareValues(cmp, 'touchpointsCount', 'INTEGER', cmp.sortOrder));
                    }
                    cmp.fullRelatedList = rows;
                    var offset = cmp.listOffset != undefined ? cmp.listOffset : 12;
                    rows = rows.slice(0, offset);
                    cmp.RelatedList = rows;
                }
            } catch (err) {
                console.log('exception--> ' + err.message + '--> ' + err.stack);
                helper.showToast(cmp, err.message, 'Error!', 'error');
            }
        }
        else {
            cmp.showComponent = true;
            cmp.enableViewMore = false;
        }
    },
    //Sorts the data based of the field type
    compareValues(cmp, key, sortfieldType, order) {
        if (order == undefined || order == '') {
            order = 'desc';
        }
        //console.log('ordering - ' + key + ' - ' + sortfieldType + ' - ' + order);
        return function innerSort(a, b) {
            if (!a.hasOwnProperty(key) || !b.hasOwnProperty(key) || sortfieldType == undefined || sortfieldType == '') {
                // property doesn't exist on either object
                return 0;
            }
            if (sortfieldType.toUpperCase().includes('DATE')) {
                var dateA = new Date(a[key]), dateB = new Date(b[key]);
                return order.toLowerCase() == 'asc' ? dateA - dateB : dateB - dateA;
            } else if (['INTEGER', 'PERCENT', 'DOUBLE', 'LONG'].includes(sortfieldType.toUpperCase())) {
                return order.toLowerCase() == 'asc' ? a[key] - b[key] : b[key] - a[key];
            } else {
                const varA = a[key] != '' ? a[key].toUpperCase() : '', varB = b[key] != '' ? b[key].toUpperCase() : '';
                let comparison = 0;
                if (varA > varB) {
                    comparison = 1;
                } else if (varA < varB) {
                    comparison = -1;
                }
                return (
                    (order === 'desc') ? (comparison * -1) : comparison
                );
            }
        };
    },
    //Displays a significant message based on the toast type at the top of the view
    showToast(cmp, message, title, variant) {
        const event = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        });
        cmp.dispatchEvent(event);
    }
}