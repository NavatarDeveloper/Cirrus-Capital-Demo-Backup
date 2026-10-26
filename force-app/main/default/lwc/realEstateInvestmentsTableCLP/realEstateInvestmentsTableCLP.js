import { LightningElement, api, track, wire } from 'lwc';
import ESGAllRealEstateInvestments from '@salesforce/resourceUrl/ESGAllRealEstateInvestments';
import {CurrentPageReference} from 'lightning/navigation';
import EMAllRealEstateInvestments from '@salesforce/resourceUrl/EMAllRealEstateInvestments';
import LPFAllRealEstateInvestments from '@salesforce/resourceUrl/LPFAllRealEstateInvestments';


export default class RealEstateInvestmentsTableCLP extends LightningElement {
    @track RealEstateInvestmentsDataMain = [];
    addDisableinter = true;
    @api recordId;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }

    connectedCallback(){

        if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c00000CCjX5AAL' || this.recordId=='a0p8c00000CCjV5AAL'){                    
            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000BV0buAAD'){                    
            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI'){                    
            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000BufaWAAR'){                    
            fetch(EMAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000BufaWAAR'){                    
            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000BVGeZAAX' || this.recordId == 'a0p8c00000CCjV4AAL'){                    
            fetch(LPFAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });
        }
    }

    columns_RealEstateInvestments = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ]

    handleContactRow(event){
        if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

    }

    //Start - Click on Minus Round blue icon all below following method execute
    chckBoxComp = true;
    RIClick(){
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

    RealEstateInvestmentsClick(){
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