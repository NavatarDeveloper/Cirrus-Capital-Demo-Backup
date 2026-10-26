import { LightningElement, api, track, wire } from 'lwc';
import {CurrentPageReference} from 'lightning/navigation';
import ESGAllExternalFund from '@salesforce/resourceUrl/ESGAllExternalFund';
import EMAllExternalFund from '@salesforce/resourceUrl/EMAllExternalFund';


export default class ExternalFundTableCLP extends LightningElement {
    @api recordId;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }
    
    @track ExternalFundDataMain = [];
    addDisableinter = true;

    connectedCallback(){

        if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c00000CCjX5AAL' || this.recordId=='a0p8c00000CCjV5AAL'){
            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            }); 
        }

        else if(this.recordId == 'a0p8c00000BV0buAAD'){
            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(0));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            }); 
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI'){
            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            }); 
        }

        else if(this.recordId == 'a0p8c000007rmmsAAA'){
            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            }); 
        }

        else if(this.recordId == 'a0p8c00000BufaWAAR'){
            fetch(EMAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            }); 
        }

        else if(this.recordId == 'a0p8c00000BVGeZAAX' || this.recordId == 'a0p8c00000CCjV4AAL'){
            fetch(EMAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            }); 
        }

    }

    columns_ExternalFund = [
        { label: 'Fund Name', fieldName: 'FundNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'FundNameType', }, target: '_self', tooltip: {fieldName: 'FundNameType'}}},
        { label: 'General Partner', fieldName: 'GeneralPartnerUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'GeneralPartnerType', }, target: '_blank', tooltip: {fieldName: 'GeneralPartnerType'}}},
        { label: 'Status', fieldName: 'status',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Vintage Year', fieldName: 'vintageYear', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'vintageYear',},variant:'base' , tooltip: {fieldName: 'vintageYear'}}},
        { label: 'Fund Description', fieldName: 'description', type: 'button', initialWidth: 400, hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' ,tooltip: {fieldName: 'description'}}},
        { label: 'Date received', fieldName: 'datereceived', type: 'button', hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'datereceived',},variant:'base' ,tooltip: {fieldName: 'datereceived'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ]

    handleContactRow(event){
        if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

    }

    //Start - Click on Minus Round blue icon all below following method execute
    EFClick(){
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    //End - Click on Minus Round blue icon all below following method execute

    addThemeRecordPop(event){
        //console.log(event.target.className);
        this.compThemeCls = event.currentTarget.dataset.id;
        //console.log(this.compThemeCls);
        const objChild = this.template.querySelector('c-add-Record-To-Theme');
        objChild.openModal(this.recordId,this.compThemeCls);
    }

    ExternalFundClick(){
        let ev = new CustomEvent('childmethod');
            this.dispatchEvent(ev);   
    }

    //Start - Shroting values of the All the Main Tables
    valuesortingCompany = 'Last Interaction Date';
    get optionsforsortingCompany() {
        return [
            { label: 'Last Interaction Date', value: 'Last Interaction Date' },
            { label: 'Add To Theme', value: 'Higheststage' },
            { label: 'Last Modified Date', value: 'Date' },     
            { label: 'Revenue', value: 'Revenue' },
            { label: 'Firm Name', value: 'firmname' },
            { label: 'Tier', value: 'Tier' },
            { label: 'Employees', value: 'Employees' },
        ];
    }
    //End - Shroting values of the All the Tables
    
    handleChangesorting(event) {
        this.value = event.detail.value;
    } 

}