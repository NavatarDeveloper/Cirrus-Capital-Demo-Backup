import { LightningElement, api, track, } from 'lwc';
//import showWrench from '@salesforce/apex/MergeWrench.showWrench';
//import updateProduct_Setting from '@salesforce/apex/MergeWrench.updateProduct_Setting';
//import getProductSettingData from '@salesforce/apex/MergeWrench.getProductSettingData';
import { helper } from './wrenchlwcHelper.js';

export default class Wrenchlwc extends LightningElement {
    //Boolean tracked variable to indicate if modal is open or not default value is false as modal is closed when page is loaded
    isModalOpen = false;
    seachInput = false;
    errorMessage;
    showInfoModal;
    selectObjectsoptions = [
        {label : 'All', value : 'All'},
        {label : 'Firm', value :'Firm'},
        {label : 'Contact', value : 'Contact'},
        {label : 'Deal', value :'Deal'},
        {label : 'Fund', value : 'Fund'},
        {label : 'Fundraising', value : 'Fundraising'},
        
    ];
    showSearchInput(){
        let searchInputshowhide = this.template.querySelector('.searchshowhide');
        searchInputshowhide.classList.toggle('showHide')
        // this.seachInput = true;
    }
    selectObjectsValue = 'All';
    listOptionsTemp = [];
    isPEOrg = false;
    namespacePrefix;
    searchTextValue = '';
    @api editCheck = false;
    @api cancelCheck = false;
    /*All Dialog notification variables*/
    isDialogVisible = false;
    originalMessage;
    dialogTitle = 'Error';
    displayMessage = 'Error message';


    showOption = true; //Added by Anshika Ahuja to hide objects list in the Modal Popup in case of Manage Target.
    @api defaultFieldList = [];
    @api pageName;
    @api
    fixedSelectedFieldsApiName;

    bufferList = [];
    allmetaData = [];
    updateString = '';
    selectOpt = {
        disableTop: true,
        disableUp: true,
        disableDown: true,
        disableBottom: true,
        disableRight: true,
        disableLeft: true
    };
    prefixPageName;
    @track options = [];
    @track selected = [];
    defaultSelectedItems = [];
    isApplyDisabled = true;
    loaded = true;
    objectList;
    objectListApi;

    get disableReset() {
        let defList = this.bufferList.map(val => {
            return val.split(':')[0] + ':' + val.split(':')[1];
        });
        return JSON.stringify(this.selected.map(val => { return val.fullApi })) === JSON.stringify(defList)
    }
    connectedCallback() {
        this.selectObjectsValue = 'All';
        this.setMockValuesForAllObject();
    }

    setMockValuesForAllObject() {
        var objectArray = ['Contact','Deal','Firm','Fund','Fundraising'];
        var allOptions = [];
        for(var d in objectArray) {
            for(var i = 0; i<5 ; i++) {
                allOptions.push({
                    label : objectArray[d]+ ' Custom Field'+(i+1),
                    value : objectArray[d]+ ' Custom_Field_'+(i+1)+'__c',
                    isSelected : false,
                    icon : ''
                })

            }
        }
        this.options = allOptions;

    }


    renderedCallback() {
        const style = document.createElement('style');
        style.innerText = `c-wrenchlwc .wrenchIconClass .slds-icon{
            fill: #0176d3;`;
        this.template.querySelector('[data-id= "wrenchIcon"]').appendChild(style);
        /*Modified by Anshika Ahuja as there will be no objects list in the 
        Modal Window for the fields slection*/
        if (this.pageName == 'MT') {
            this.selectObjectsoptions = [];
            this.showOption = false;
        }
    }

    getProductSettingData() {
        this.loaded = true;//changed by yash
        /*
        getProductSettingData({
            pageName: this.pageName
        }).then(result => {
            console.log(this.pageName+'Page Name');
            console.log('wrench result' + JSON.stringify(result));
            if (result) {
                if (result.split('##')[0] == 'success') {
                    let data = result.split('##')[1];
                    this.namespacePrefix = data.split('--')[0];
                    this.objectList = helper.getObjectsList(this, this.pageName);
                    this.objectListApi=[];
                    this.objectList.forEach(element1 => {
                        this.objectListApi.push(element1.split(':')[0]);
                    });
                    console.log('objectList====='+this.objectListApi);
                    
                    if (this.pageName != 'MT') {
                        this.selectObjectsoptions = [{ label: 'All Fields', value: 'All' }];
                    }
                    this.objectList.forEach(element => {
                        this.selectObjectsoptions.push({ label: element.split(':')[1], value: element.split(':')[0]})
                    });
                    if (data.split('--')[1] != '' && data.split('--')[1] != undefined) {
                        let defaultDataString = data.split('--')[1].replace(this.prefixPageName, '');
                        this.defaultSelectedItems = defaultDataString.split(',');
                    } else {
                        this.defaultSelectedItems = this.bufferList;
                    }
                    if (this.defaultSelectedItems && this.defaultSelectedItems.length > 0) {
                        this.errorMessage = '';
                        this.showInfoModal = false;
                        if (this.objectList.length > 0) {
                            this.checkEligibility();
                        } else {
                            this.loaded = true;
                        }
                    } else {
                        this.errorMessage = 'You do not have sufficient privilege to perform this action.Please contact your System Administrator.';
                        this.showInfoModal = true;
                        this.loaded = true;
                    }
                    //  console.log('defaultDataString =' + JSON.stringify(this.defaultSelectedItems) + this.prefixPageName);
                } else if (result.split('##')[0] == 'fail') {
                    this.errorMessage = result.split('##')[1];
                    this.showInfoModal = true;
                    this.loaded = true;
                }
            }

        }).catch(error => {
            this.loaded = true;
            helper.showToast(this, 'Error!', error.body.message, 'error');
        });*/
    }
    moveToSelect() {
        helper.moveToSelect(this);
    }
    moveToDeSelect() {
        helper.moveToDeSelect(this);
    }
    MoveSelectionUp() {
        helper.MoveSelectionUp(this);
    }
    MoveSelectionDown() {
        helper.MoveSelectionDown(this);
    }
    MoveSelectionTop() {
        helper.MoveSelectionTop(this);
    }
    MoveSelectionBottom() {
        helper.MoveSelectionBottom(this);
    }
    clickOnSelection(event) {
        helper.clickOnSelection(event, this);
    }
    clickOnAvilable(event) {
        helper.clickOnAvilable(event, this);
    }
    handleSearchKeyword(evt) {
        this.searchTextValue = evt.target.value;
        setTimeout(function () {
            helper.handleSearchKeyword(this);
        }.bind(this), 50);

    }
    // to open modal set isModalOpen tarck value as true
    openModal() {
        if(this.editCheck == true){
            this.isDialogVisible = true;
            this.cancelCheck = true;
            this.originalMessage;
            this.dialogTitle = 'Confirm';
            this.displayMessage = 'IMPORTANT: All unsaved data will be lost. Do you still want to continue?';
        }
        else{
            this.isModalOpen = true; 
            this.isApplyDisabled = true;
            if (this.pageName) {
                this.bufferList = this.defaultFieldList;
                this.getProductSettingData();
            }
        }
        
    }
    // to close modal set isModalOpen tarck value as false
    closeModal() {
        this.showInfoModal = false;
        this.errorMessage = '';
        this.isModalOpen = false;
        this.bufferList = this.defaultFieldList;
        this.selectObjectsValue = 'All';
    }

    handleClick1(event) {
        if(event.detail.status === 'confirm') {
            this.isDialogVisible = false;
            this.isModalOpen = true; 
            this.isApplyDisabled = true;
            if (this.pageName) {
                this.bufferList = this.defaultFieldList;
                this.getProductSettingData();
            }    
        }else if(event.detail.status === 'cancel'){
            this.isDialogVisible = false;    
        }
    }
    onSelectObject(event) {
        this.selectObjectsValue = event.detail.value;
        this.setMockAvailableFields(event.detail.value);
        this.searchTextValue = '';
        //this.buidDualListAfterChangeObject();
        
    }

    setMockAvailableFields(objectName) {    
        if(objectName == 'All') {
            this.setMockValuesForAllObject();
            return;
        }
        var availableFieldsOptions = [];
        for(var i=0;i<5;i++) {
            availableFieldsOptions.push({
                label : objectName+ ' Custom Field'+(i+1),
                value : objectName+ ' Custom_Field_'+(i+1)+'__c',
                isSelected : false,
                icon : ''
            })
        }
        this.options = availableFieldsOptions
        console.log('test data '+JSON.stringify(this.options));
        
    }
    
    buidDualListAfterChangeObject() {
        let test = this.listOptionsTemp.filter(item => !this.selected.some(other => item.value == other.value));
        test.sort(helper.compare);
        if (this.selectObjectsValue != '' && this.selectObjectsValue != 'All') {
            this.options = test.filter(e => e.value.toUpperCase().indexOf(this.selectObjectsValue.toUpperCase()) != -1);
        }
        else {
            try {
                var output = this.listOptionsTemp.filter(item => !this.selected.some(other => item.value == other.value));
                this.options = output;
            } catch (error) {
                console.log(error);
            }

        }
    }
    move(arr, old_index, new_index) {
        while (old_index < 0) {
            old_index += arr.length;
        }
        while (new_index < 0) {
            new_index += arr.length;
        }
        if (new_index >= arr.length) {
            var k = new_index - arr.length;
            while ((k--) + 1) {
                arr.push(undefined);
            }
        }
        arr.splice(new_index, 0, arr.splice(old_index, 1)[0]);
        return arr;
    }
    /****************************************************************************************** */
    // to close modal set isModalOpen tarck value as false
    //Add your code to call apex method or do some processing
    submitDetails() {
        let result = this.selected.map(a => a.value);
        this.updateString = JSON.stringify(result);
        if (result.length > 0) {
            this.updateString = this.prefixPageName + result.join();
        } else {
            this.updateString = '';
        }

        console.log('updateString' + JSON.stringify(this.updateString));
        this.defaultSelectedItems = result;
        this.updateRecord();
    }
    submitResetDefault() {
        this.loaded = false;
        console.log('updateString' + JSON.stringify(this.updateString) + 'defaultFieldList' + JSON.stringify(this.bufferList));
        this.defaultSelectedItems = this.bufferList;
        if (this.bufferList.length > 0) {
            this.updateString = this.prefixPageName + this.bufferList.join();
        } else {
            this.updateString = '';
        }
        this.searchTextValue = '';
        this.selectObjectsValue = 'All';
        this.processResults();
        this.selectOpt.disableLeft = true;
        this.selectOpt.disableRight = true;
        helper.resetButons(this);
        this.isApplyDisabled = false;
        this.loaded = true;
    }
    checkEligibility() {
        this.loaded = false;
        /*
        showWrench({
            isPEOrg: this.isPEOrg,
            pageName: this.pageName,
            objects: this.objectListApi
        }).then(result => {
            if (result.status == 'success') {
                   console.log(' getObjectFieldsData Schema Result ->' + JSON.stringify(result));
                this.allmetaData = result.allFields;
                if(this.pageName == 'MT'){ //Modified by Anshika Ahuja as per the Manage Target Wrench requirement.
                    this.listOptionsTemp = helper.filterFields(this, this.allmetaData).map(item => {
                        return {
                            label: helper.getLabel(item.objName + ':' + item.fieldName, item.label),
                            value: item.objName + ':' + item.fieldName + ':' + item.label + ':' + item.datatype.toLowerCase(),
                            icon: (item.iconUrl != null && item.iconUrl != '') ? item.iconUrl : (item.objName == 'navmnaI__Contact_Role__c') ? 'custom:custom3' : (item.objName == 'Contact') ? 'standard:contact' : 'custom:custom16',
                            isSelected: false,
                            isDefault: false,
                            fullApi: item.objName + ':' + item.fieldName
                        }
                    });
                }else{
                    this.listOptionsTemp = helper.filterFields(this, this.allmetaData).map(item => {
                        return {
                            label: helper.getLabel(item.objName + ':' + item.fieldName, item.label),
                            value: item.objName + ':' + item.fieldName + ':' + item.label + ':' + item.datatype.toLowerCase(),
                            icon: (item.iconUrl != null && item.iconUrl != '') ? item.iconUrl : 'custom:custom7',
                            isSelected: false,
                            isDefault: false,
                            fullApi: item.objName + ':' + item.fieldName
                        }
                    });
                }
                console.log('listOptionsTemp == ' + JSON.stringify(this.listOptionsTemp));
                  //console.log('this.fixedSelectedFieldsApiName' + JSON.stringify(this.fixedSelectedFieldsApiName));
                this.processResults();
                this.loaded = true;
            } else {
                if (result.status == 'Insufficient Access') {
                    this.errorMessage = 'You do not have sufficient privilege to perform this action.Please contact your System Administrator.';
                    this.showInfoModal = true;
                } else {
                    helper.showToast(this, 'Error!', result.status, 'error');
                }
                this.loaded = true;
            }
        }).catch(error => {
            this.loaded = true;
            helper.showToast(this, 'Error!', error.body.message, 'error');
            console.error(error);

        });*/
    }
    processResults() {
        this.selected = [];
        this.options = [];
        this.defaultSelectedItems.forEach(val => {
            let fullApi = val.split(':')[0] + ':' + val.split(':')[1];
            let filterItem = this.listOptionsTemp.filter(item => item.fullApi.toLowerCase() == fullApi.toLowerCase())[0];
            if (filterItem) {
                filterItem.isSelected = false;
                if (this.fixedSelectedFieldsApiName.findIndex(defaultF => (defaultF.split(':')[0] + ':' + defaultF.split(':')[1]).toLowerCase() == fullApi.toLowerCase()) > -1) {
                    filterItem.isDefault = true;
                }
                this.selected.push(filterItem);
            }
        });
        this.options = this.listOptionsTemp.filter(val => this.selected.findIndex(item => item.fullApi.toLowerCase() == val.fullApi.toLowerCase()) == -1);
        this.options.sort(helper.compare).filter(val => val.isSelected == true).forEach(val => { val.isSelected = false });
        console.log('selected' + JSON.stringify(this.selected));
    }
    // and set some values to be able to successfully update the record
    updateRecord() {
        this.loaded = false;      //let cont = JSON.parse(this.contactRecord);
        /*
        updateProduct_Setting({
            updateString: this.updateString,
            pageName: this.pageName,
        }).then(result => {
            const selectedEvent = new CustomEvent("progressvaluechange", {
                detail: ''
            });
            this.dispatchEvent(selectedEvent);
            this.isModalOpen = false;
            this.loaded = true;
        }).catch(error => {
            console.log(error);
            helper.showToast(this, 'Error!', error.body.message, 'error');
            this.loaded = true;
        });*/
    }

}