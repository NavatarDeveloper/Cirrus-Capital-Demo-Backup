import { LightningElement, api, track, wire } from 'lwc';
import {CurrentPageReference} from 'lightning/navigation';
import ESGAllHedgeFundInvestments from '@salesforce/resourceUrl/ESGAllHedgeFundInvestments';
import LPFAllHedgeFundInvestments from '@salesforce/resourceUrl/LPFAllHedgeFundInvestments';
import EMAllHedgeFundInvestments from '@salesforce/resourceUrl/EMAllHedgeFundInvestments';


export default class HedgeFundInvestmentsCLP extends LightningElement {

    @api recordId;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }

    @track HedgeFundsInvestmentsDataMain = [];
    addDisableinter = true;

    connectedCallback(){

        if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c00000CCjX5AAL' || this.recordId=='a0p8c00000CCjV5AAL'){
            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000BV0buAAD'){
            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI'){
            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007rmmsAAA'){
            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000BufaWAAR'){
            fetch(EMAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000BVGeZAAX' || this.recordId == 'a0p8c00000CCjV4AAL'){
            fetch(LPFAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });
        }
    }

    columns_HedgeFundsInvestments = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    handleContactRow(event){
        if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

    }

    //End - Click on Minus Round blue icon all below following method execute
    HFIClick(){
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }    
    //End - Click on Minus Round blue icon all below following method execute

    HedgeFundsInvestmentsClick(){
        let ev = new CustomEvent('childmethod');
            this.dispatchEvent(ev);   
    }

    addThemeRecordPop(event){
        //console.log(event.target.className);
        this.compThemeCls = event.currentTarget.dataset.id;
        //console.log(this.compThemeCls);
        const objChild = this.template.querySelector('c-add-Record-To-Theme');
        objChild.openModal(this.recordId,this.compThemeCls);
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