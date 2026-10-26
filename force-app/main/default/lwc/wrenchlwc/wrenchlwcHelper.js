import { ShowToastEvent } from 'lightning/platformShowToastEvent'; // To display toast
export const helper = {

    resetButons(cmp) {
        cmp.selectOpt = {
            'disableTop': true, 
            'disableUp': true,
            'disableDown': true,
            'disableBottom': true,
            'disableLeft': true,
            'disableRight': true
        }
    },
    getObjectsList(cmp, pageName) {
        cmp.prefixPageName = 'massemail:';
        let objList = ['Contact:Contact Fields', 'Account:Account Fields'];
        if (pageName == 'AP') {
            cmp.prefixPageName = 'AddProspect:';
            objList = ['Contact:Contact Fields', 'Account:Account Fields'];//, cmp.namespacePrefix + 'Target__c:Target Fields', cmp.namespacePrefix + 'Contact_Role__c:Contact Role Fields'];
        } else if (pageName == 'MEP') {
            cmp.prefixPageName = 'EmailMEP:';
            objList = ['Contact:Contact Fields', cmp.namespacePrefix + 'Marketing_Prospect__c:Marketing Prospect Fields'];
        } else if (pageName == 'MEF') {
            cmp.prefixPageName = 'massemail:';
            objList = ['Contact:Contact Fields'/*, 'Account:Account Fields'*/, cmp.namespacePrefix + 'Target__c:Target Fields', cmp.namespacePrefix + 'Contact_Role__c:Contact Role Fields'];
        } else if (pageName == 'MT') {
            cmp.prefixPageName = 'managetarget:';
            objList = [cmp.namespacePrefix + 'Target__c:Target Fields'];//, cmp.namespacePrefix + 'Contact_Role__c:Contact Role Fields', 'Contact:Contact Fields'];
        } else if (pageName == 'AIT') {
            cmp.prefixPageName = 'AddInviteTarget:';
            objList = ['Contact:Contact Fields', 'Account:Account Fields'];
        }
        return objList;
    },
    filterFields(cmp, allFieldList) {
        return allFieldList.filter(field => {
            let isValid = false;
            if (
                ['MULTIPICKLIST', 'PICKLIST'].includes(field.datatype.toUpperCase()) ||
                (field.length <= 255
                    && !['ID', 'SYSTEMMODSTAMP', cmp.namespacePrefix.toUpperCase() + 'JIGSAW', cmp.namespacePrefix.toUpperCase() + 'IDENTIFIER__C'].includes(field.fieldName.toUpperCase())
                    && !['ENCRYPTEDSTRING', 'ID', 'JIGSAWCOMPANYID'].includes(field.datatype.toUpperCase()
                        && (field.datatype.toUpperCase() != 'REFERENCE' ||
                            ['INDUSTRY__C', 'REGION__C'].includes(field.fieldName.toUpperCase())))
                )) {
                isValid = true;
            }
            return isValid;
        });

    },
    clickOnSelection(event, cmp) {
        cmp.options.forEach(ele => {
            ele.isSelected = false;
        });
        cmp.selectOpt = {};
        cmp.selectOpt.disableRight = true;
        let selValue = event.currentTarget.dataset.value;
        cmp.selected.forEach((ele, index) => {
            if (ele.value.toUpperCase() == selValue.toUpperCase()) {
                if (index == 0) {
                    cmp.selectOpt.disableUp = true;
                    cmp.selectOpt.disableTop = true;
                } else if (index == cmp.selected.length - 1) {
                    cmp.selectOpt.disableDown = true;
                    cmp.selectOpt.disableBottom = true;
                }
                ele.isSelected = true;
                if (ele.isDefault) {
                    cmp.selectOpt.disableLeft = true;
                }
            } else {
                ele.isSelected = false;
            }
        });
    },
    clickOnAvilable(event, cmp) {
        let selValue = event.currentTarget.dataset.value;
        cmp.selected.forEach(ele => {
            ele.isSelected = false;
        });
        cmp.options.forEach(ele => {
            if (selValue.toUpperCase() == ele.value.toUpperCase()) {
                ele.isSelected = true;
            } else {
                ele.isSelected = false;
            }
        });
        cmp.selectOpt = {
            disableTop: true,
            disableUp: true,
            disableDown: true,
            disableBottom: true,
            disableLeft: true
        };
        if (cmp.selected.length >= 20) {
            cmp.selectOpt.disableRight = true;
        }

    },
    handleSearchKeyword(cmp) {
        let options;
        let test = cmp.listOptionsTemp.filter(item => !cmp.selected.some(other => item.value == other.value));
        if (cmp.selectObjectsValue != '' && cmp.selectObjectsValue != 'All') {
            test = test.filter(e => e.value.toUpperCase().indexOf(cmp.selectObjectsValue.toUpperCase() + ':') != -1);
            if (cmp.searchTextValue != '') {
                options = test.filter(e => e.label.toUpperCase().indexOf(cmp.searchTextValue.toUpperCase()) != -1);
            }
            else {
                options = test;
            }
        }
        else if (cmp.searchTextValue == '') {
            var output = cmp.listOptionsTemp.filter(item => !cmp.selected.some(other => item.value.toLowerCase().includes(other.value.toLowerCase())));
            options = output;

        } else {
            options = test.filter(e => e.label.toUpperCase().indexOf(cmp.searchTextValue.toUpperCase()) != -1);
        }
        cmp.options = options.sort(this.compare);


    },
    MoveSelectionUp(cmp) {
        var index = cmp.selected.findIndex(val => val.isSelected == true);
        if (index > 0) {
            cmp.selected = cmp.move(cmp.selected, index, index - 1);
        }
        cmp.selectOpt.disableBottom = false;
        cmp.selectOpt.disableDown = false;
        if (index == 1) {
            cmp.selectOpt.disableTop = true;
            cmp.selectOpt.disableUp = true;
        }

        cmp.isApplyDisabled = false;

    },
    MoveSelectionDown(cmp) {
        var index = cmp.selected.findIndex(val => val.isSelected == true);
        if (cmp.selected.length > 0 && index < (cmp.selected.length - 1)) {
            cmp.selected = cmp.move(cmp.selected, index, index + 1);

            cmp.selectOpt.disableTop = false;
            cmp.selectOpt.disableUp = false;
            if (index == cmp.selected.length - 2) {
                cmp.selectOpt.disableBottom = true;
                cmp.selectOpt.disableDown = true;
            }
        }
        cmp.isApplyDisabled = false;
    },
    MoveSelectionTop(cmp) {
        var index = cmp.selected.findIndex(val => val.isSelected == true);
        if (index > 0) {
            cmp.selected = cmp.move(cmp.selected, index, 0);
            let elem = cmp.template.querySelector(".scrollingContainer");
            elem.scrollTop = 0;
        }
        cmp.selectOpt.disableBottom = false;
        cmp.selectOpt.disableDown = false;
        cmp.selectOpt.disableTop = true;
        cmp.selectOpt.disableUp = true;
        let elem = cmp.template.querySelector(`[data-value="${cmp.selected[cmp.selected.length - 1].value}"]`);
        elem.scrollTop = elem.scrollHeight;
        cmp.isApplyDisabled = false;

    },
    MoveSelectionBottom(cmp) {
        var index = cmp.selected.findIndex(val => val.isSelected == true);
        if (cmp.selected.length > 0 && index < (cmp.selected.length - 1)) {
            cmp.selected = cmp.move(cmp.selected, index, cmp.selected.length - 1);
        }
        cmp.selectOpt.disableTop = false;
        cmp.selectOpt.disableUp = false;
        cmp.selectOpt.disableBottom = true;
        cmp.selectOpt.disableDown = true;

        let elem = cmp.template.querySelector(".scrollingContainer");
        elem.scrollTop = elem.scrollHeight;
        cmp.isApplyDisabled = false;

    },
    moveToSelect(cmp) {
        let curntValue = '';
        cmp.selected.forEach(ele => {
            if (ele.isSelected) {
                ele.isSelected = false;
            }
        });
        cmp.options.forEach(ele => {
            if (ele.isSelected) {
                curntValue = ele.value;
                if (!cmp.selected.includes(ele)) {
                    cmp.selected.push(ele);
                    cmp.selectOpt.disableTop = false;
                    cmp.selectOpt.disableUp = false;
                    cmp.selectOpt.disableRight = true;
                    cmp.selectOpt.disableLeft = false;
                }
            }
            else {
                ele.isSelected = false;
            }
        });
        cmp.options = cmp.options.filter(ele => ele.value != curntValue);
        if (cmp.selected.length > 19) {
            cmp.selectOpt.disableRight = true;
        }
        cmp.isApplyDisabled = false;
        let isrun = true;
        setTimeout(function () {
            if (isrun) {
                isrun = false;
                let elem = cmp.template.querySelector(".scrollingContainer");
                elem.scrollTop = elem.scrollHeight;
            }
        }, 100)

    },
    moveToDeSelect(cmp) {
        this.resetButons(cmp);
        cmp.options.forEach(ele => {
            if (ele.isSelected) {
                ele.isSelected = false;
            }
        });
        let clickIndex = cmp.selected.findIndex(val => val.isSelected == true);
        if (clickIndex > -1) {
            let element = cmp.selected[clickIndex];
            element.isSelected = false;
            cmp.options.push(element);
            cmp.options.sort(this.compare);
            cmp.selected.splice(clickIndex, 1);
        }
        cmp.isApplyDisabled = false;

    },
    showToast(cmp, title, message, variant) {
        const event = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant,
        });
        cmp.dispatchEvent(event);
    },
    getLabel(api, label) {
        let labelNew;
        if (api.toLowerCase() == 'contact:name') {
            labelNew = 'Contact Name';
        } else if (api.toLowerCase() == 'contact:phone') {
            labelNew = 'Phone';
        } else if (api.toLowerCase() == 'contact:accountid') {
            labelNew = 'Account Name';
        } else if (label == 'Record Type ID') {
            labelNew = 'Record Type';
        } else if (label == 'Industry(Do not use)') {
            labelNew = 'Industry';
        } else if (label == 'Billing City Custom') {
            labelNew = 'City';
        } else if (api.toLowerCase() == 'activityhistory:ownerId' || api.toLowerCase() == 'openactivity:ownerId') {
            labelNew = 'Assigned To';
        }
        else {
            labelNew = label;
        }
        return labelNew;
    },
    compare(a, b) {
        if (a.label < b.label) {
            return -1;
        }
        if (a.label > b.label) {
            return 1;
        }
        return 0;
    }
}