import { LightningElement,api, track, wire} from 'lwc';
import ESGAllFundInvestment from '@salesforce/resourceUrl/ESGAllFundInvestment';
import ESGAllPrivateEquity from '@salesforce/resourceUrl/ESGAllPrivateEquity';

import {CurrentPageReference} from 'lightning/navigation';

export default class FundInvestmentCLP extends LightningElement {
    @track FundInvestmentDataMain = [];
    addDisableinter = true;

    @api recordId;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }

    connectedCallback(){

        if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0buAAD' || this.recordId=='a0p8c00000BV0rnAAD' ){
            // fetch(ESGAllFundInvestment) 
            // .then((res) => res.json())
            // .then((data) => {
            //     this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
            //     this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
            //     this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            // });

            fetch(ESGAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI'){
            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007rmmsAAA'){
            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });
        }
    }

    columns_FundInvestment = [
        // { label: 'Deal Name', fieldName: 'dealNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'dealNameType', }, target: '_blank', tooltip: {fieldName: 'dealNameType'}}},
        // { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        // { label: 'Stage', fieldName: 'stageUrl', type: 'button',hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'stageType',},variant:'base' , tooltip: {fieldName: 'stageType'}}},
        // { label: 'Comments', fieldName: 'comments', type: 'button',hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'commentsType',},variant:'base' ,name:'commentsType', tooltip: {fieldName: 'commentsType'}}},
        // { label: 'Date Received', fieldName: 'dateReceived', type: 'button',hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'dateReceivedType',},variant:'base' ,name:'dateReceivedType', tooltip: {fieldName: 'dateReceivedType'}}},
        // {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                

        { label: 'Firm Name', fieldName: 'entityType',hideDefaultActions: true, type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'url',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},   
    ];

    handleContactRow(event){
        if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

    }

    //Start - Click on Minus Round blue icon all below following method execute
    chckBoxComp = true;
    FIClick(){
        //this.onFundInvestmentsClick();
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

    FundInvestmentClick(){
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