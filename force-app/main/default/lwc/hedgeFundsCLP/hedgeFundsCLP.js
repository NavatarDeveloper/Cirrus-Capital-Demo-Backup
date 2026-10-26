import { LightningElement, api, track, wire } from 'lwc';
import {CurrentPageReference} from 'lightning/navigation';
import ESGAllHedgeFunds from '@salesforce/resourceUrl/ESGAllHedgeFunds';
import EMAllHedgeFundsCLP2 from '@salesforce/resourceUrl/EMAllHedgeFundsCLP2';
import LPFAllHedgeFundsCLP2 from '@salesforce/resourceUrl/LPFAllHedgeFundsCLP2';
import SILP from '@salesforce/resourceUrl/SILP';




export default class HedgeFundsCLP extends LightningElement {
   
    @api recordId;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }

    @track HedgeFundsDataMain = [];
    addDisableinter = true;

    connectedCallback(){

        if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c00000CCjX5AAL' || this.recordId=='a0p8c00000CCjV5AAL'){
            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000BV0buAAD'){
            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c000007sgM2AAI'){
            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c000007rmmsAAA'){
            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000BufaWAAR'){
            fetch(EMAllHedgeFundsCLP2) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000BVGeZAAX' || this.recordId=='a0p8c00000CCjV4AAL'){
            fetch(EMAllHedgeFundsCLP2) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000Bd8ZtAAJ'){
            fetch(SILP) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000Bd9oGAAR'){
            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });
        }
    }

    handleContactRow(event){
        if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

    }

    columns_HedgeFunds = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'url',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    HedgeFundsClick(){
        let ev = new CustomEvent('childmethod');
            this.dispatchEvent(ev);   
    }

    //Start - Click on Minus Round blue icon all below following method execute
    chckBoxComp = true;
    HFClick(){
        //this.onHedgeFundClick();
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

    //Start - Shroting values of the All the Tables
    valuesorting = 'Last Interaction Date';
    get optionsforsorting() {
        return [
            { label: 'Last Interaction Date', value: 'Last Interaction Date' },
            { label: 'Add To Theme', value: 'Higheststage' },
            { label: 'Last Modified Date', value: 'Date' },
            { label: 'Firm Name', value: 'firmname' },
            { label: 'Tier', value: 'Tier' },
        ];
    }
    //End - Shroting values of the All the Tables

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