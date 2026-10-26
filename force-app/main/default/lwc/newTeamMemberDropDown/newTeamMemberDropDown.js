import { api, LightningElement, track, wire } from 'lwc';
import searchRecord from '@salesforce/apex/CustomLookUpSearch.searchRecords';
export default class NewTeamMemberDropDown extends LightningElement {

@api objName;
@api triggerComponent = '';
@api iconName;
@api filter = '';
@api searchPlaceholder='Search';
@track selectedName;
@track records;
@track isValueSelected;
@track blurTimeout;
@api newCreatedRecordId = ''
searchTerm;
//css
@track boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus';
@track inputClass = '';
@track records = [
    {
        Name: 'Robert Lozano',
        iconName: 'standard:user'
    },
    {
        Name: 'Michele Chandler',
        iconName: 'standard:user'
    },
    {
        Name: 'Christine Wilkinson',
        iconName: 'standard:user'
    }
]
/*
@wire(searchRecord, {searchTerm : '$searchTerm', myObject : '$objName', filter : '$filter'})
wiredRecords({ error, data }) {
    if (data) {
        this.error = undefined;
        this.records = data;
    } else if (error) {
        this.error = error;
        this.records = undefined;
    }
}*/
handleClick() {
    this.searchTerm = '';
    this.inputClass = 'slds-has-focus';
    this.boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus slds-is-open';
}

onBlur() {
    this.blurTimeout = setTimeout(() =>  {this.boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus'}, 300);
}
 
onSelect(event) {
    let selectedId = event.currentTarget.dataset.id;
    let selectedName = event.currentTarget.dataset.name;
    // const valueSelectedEvent = new CustomEvent('lookupselected', {detail:  selectedId });
    // this.dispatchEvent(valueSelectedEvent);
    let selectedRecord = this.records.find(e => e.Id == event.currentTarget.dataset.id);
    //let selectedRecord = this.firms.find(e => e.Id == event.currentTarget.dataset.id);
    this.sendSelectedDataToParentComponent(selectedRecord);
    this.isValueSelected = true;
    this.selectedName = selectedName;
    if(this.blurTimeout) {
        clearTimeout(this.blurTimeout);
    }
    this.boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus';
}

sendSelectedDataToParentComponent(record) {
    let returnedObj = {id : this.newCreatedRecordId, data : record, searchKey : this.searchTerm};
    this.dispatchEvent(new CustomEvent('lookupselected', {detail:  JSON.stringify(returnedObj) }));
}

handleRemovePill() {
    this.isValueSelected = false;
    this.resetData();
    let emptyObj ={};
    this.sendSelectedDataToParentComponent(emptyObj);
}

onChange(event) {
    this.searchTerm = event.target.value;
    if(this.searchTerm.length<3) {
        return;
    }
    if(this.triggerComponent == 'quickCreateComponent') {
        let emptyObj = {};
        this.sendSelectedDataToParentComponent(emptyObj);
    }
    this.handleRecordsSearch();
}

@api
handleRecordsSearch() {
    searchRecord({
        searchTerm : this.searchTerm,
        myObject : this.objName,
        filter : this.filter
    })
    .then(res=>{
        console.log('rer '+res.length)
        this.error = undefined;
        this.records = res;
        this.firms=res;
    })
    .catch(err=>{
        this.error = err;
        this.records = undefined;
    })
}
 
resetData() {
    this.searchTerm = '';
    this.selectedName = '';
    this.records = [];
}
}