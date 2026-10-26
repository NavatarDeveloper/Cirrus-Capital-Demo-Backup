import { ShowToastEvent } from 'lightning/platformShowToastEvent';

/*this method will get the table column headers as well as data and will return proper Datatable
structure */
export function maptableData(tableData, columns) {
    let columnData = [];
    console.log('tableData===='+JSON.stringify(tableData)+'           Columns======'+JSON.stringify(columns));
    for (const val of columns) {
        var fields = val.displayName.split('.');
        console.log(fields+'fields####');
        for (const index in tableData.ColumnData) {
            if (fields.length > 1) {
                switch (fields.length) {
                    case 2:
                        let firstlevel_1 = tableData.ColumnData[index][fields[0]] || {};
                        if (val.type == 'url') {
                            tableData.ColumnData[index][val.fieldName + '_label'] = firstlevel_1[fields[1]];
                            tableData.ColumnData[index][val.fieldName] = '/' + firstlevel_1.Id;
                        } else {
                            tableData.ColumnData[index][val.fieldName] = firstlevel_1[fields[1]];
                        }
                        break;
                    case 3:
                        let secondlevel_2 = tableData.ColumnData[index][fields[0]] || {};
                        secondlevel_2 = secondlevel_2[fields[1]] || {};
                        if (val.type == 'url') {
                            tableData.ColumnData[index][val.fieldName + '_label'] = secondlevel_2[fields[2]];
                            tableData.ColumnData[index][val.fieldName] = '/' + secondlevel_2.Id;
                        }else{
                        tableData.ColumnData[index][val.fieldName] = secondlevel_2[fields[2]];
                        }
                        break;
                    case 4:
                        let thirdlevel_3 = tableData.ColumnData[index][fields[0]] || {};
                        thirdlevel_3 = thirdlevel_3[fields[1]] || {};
                        thirdlevel_3 = thirdlevel_3[fields[2]] || {};
                        if (val.type == 'url') {
                            tableData.ColumnData[index][val.fieldName + '_label'] = thirdlevel_3[fields[3]];
                            tableData.ColumnData[index][val.fieldName] = '/' + thirdlevel_3.Id;
                        }else{
                        tableData.ColumnData[index][val.fieldName] = thirdlevel_3[fields[3]];
                        }
                        break;
                }
            }
        }
    }
    columnData = tableData.ColumnData;
    return columnData;
}

/* set field type in column structure */
export function createtablestructure(cmp, tableData) {
    var items = [];
    var tableAttributes = new Object();
    tableAttributes.alignment = "left";
    for (const val of tableData.columnStructure) {
        let finalVal = new Object();
        finalVal.cellAttributes = tableAttributes;
        finalVal.label = val.label;
        finalVal.objName = val.objName;
        finalVal.sortable = true;
        finalVal.fieldName = val.fieldName;
        finalVal.displayName = val.displayName;
        finalVal.actualType = val.datatype;
        finalVal.type = val.fieldName == 'Email_Obj_Contact' ? 'email' : val.fieldName == cmp.namespace+'IsPrimary__c' ? 'boolean' : 'text';
        if (finalVal.fieldName.includes('Name_Obj_Contact') ||
            finalVal.fieldName.includes('AccountId_Obj_Contact')) {
            finalVal.type = 'url';
            finalVal.typeAttributes = {
                target: '_blank',
                tooltip: { fieldName: val.fieldName + '_label' },
                label: { fieldName: val.fieldName + '_label' }
            };
        }
        items.push(finalVal);
        //console.log('items====='+JSON.stringify(items));
    }
    return items;
}

/*for showing error on UI*/
export function showNotification(_title, message, variant) {
    const evt = new ShowToastEvent({
        title: _title,
        message: message,
        variant: variant,
        mode: variant == 'error' ? 'sticky' : 'pester'
    });
    return evt;
}