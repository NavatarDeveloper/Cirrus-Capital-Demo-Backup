import { LightningElement, api, track, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import {CurrentPageReference} from 'lightning/navigation';
import ESGAllPrivateEquity from '@salesforce/resourceUrl/ESGAllPrivateEquity';
import Top100AllPrivateEquity from '@salesforce/resourceUrl/Top100AllPrivateEquity';
import EMAllPrivateEquity from '@salesforce/resourceUrl/EMAllPrivateEquity';
import LPFAllPrivateEquity from '@salesforce/resourceUrl/LPFAllPrivateEquity';
import ESGAllPrivateEquity2 from '@salesforce/resourceUrl/ESGAllPrivateEquity2';
import SRPFHAllPrivateEquity from '@salesforce/resourceUrl/SRPFHAllPrivateEquity';



export default class PrivateEquityTableNewCLP extends NavigationMixin(LightningElement) {
    @api recordId;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }

    @track PrivateEquityDataMain = [];
    addDisableinter = true;

    //Start - Click on  Cancel Button below  method execute
    backtoOrignaladv(){
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
    }
     //End - Click on  Cancel Button below  method execute

     addThemeRecordPop(event){
        //console.log(event.target.className);
        this.compThemeCls = event.currentTarget.dataset.id;
        //console.log(this.compThemeCls);
        const objChild = this.template.querySelector('c-add-Record-To-Theme');
        objChild.openModal(this.recordId,this.compThemeCls);
    }

    columns_PrivateEquity = [
        { label: 'Firm Name', fieldName: 'entityType',hideDefaultActions: true, type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'url',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    connectedCallback(){
        if(this.recordId=='a0p8c00000BV0rnAAD'  || this.recordId=='a0p8c00000CCjX5AAL' || this.recordId=='a0p8c00000CCjV5AAL'){
            
            fetch(ESGAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId == 'a0p8c000007rmmsAAA' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c000007sgM2AAI'){
            
            fetch(ESGAllPrivateEquity2) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI2'){
            
            fetch(ESGAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c00000Bd9oGAAR'){
            
            fetch(SRPFHAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }

       

        

        // else if(this.recordId == 'a0p8c000007rmmsAAA'){
            
        //     fetch(ESGAllPrivateEquity) 
        //     .then((res) => res.json())
        //     .then((data) => {
        //         this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
        //         this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
        //         this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
        //     });
        // }

        else if(this.recordId=='a0p8c00000BV0buAAD'){
            fetch(Top100AllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000BufaWAAR'){
            fetch(EMAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000BVGeZAAX' || this.recordId=='a0p8c00000CCjV4AAL' || this.recordId=='a0p8c00000Bd8ZtAAJ'){
            fetch(LPFAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });
        }


    }

    handleContactRow(event){        
        if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

        else if(event.detail.row.entityType==='One Equity Partners'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002q9yZTAAY',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='Vista Equity Partners'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002rOSRTAA4',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='Citadel'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002rOVLBAA4',
                    actionName: 'view'
                }
            });
        }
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

    PrivateEquityNewClick(){
        let ev = new CustomEvent('childmethod');
            this.dispatchEvent(ev);   
    }

    //Start - Click on Minus Round blue icon all below following method execute
    chckBoxComp = true;
    PEClick(){
        //this.onPrivateEquityClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }    
    //End - Click on Minus Round blue icon all below following method execute

    //This fuction used for styling
    renderedCallback() {
        console.log(this.isRendered);
        this.isRendered = true;
        const style = document.createElement('style');
        style.innerText = `.tabhead span.slds-truncate {
            display:block !important;
            }
            .text_des button.slds-button{
                color: #181818;
                cursor: text;
                text-decoration: none;
            }
            .text-black button.slds-button{
                color: inherit !important;
                white-space: nowrap;
                text-overflow: ellipsis;
                max-width: 100%;
                display: block;
                overflow: hidden;
                border: none;
            }
            .text-black{
                height: 41px;
            }
            .text_des:hover{
                text-decoration: none;
            }
            .power-btn button.slds-button{
                white-space: nowrap !important;
                text-overflow: ellipsis !important;
                max-width: 100% !important;
                display: block !important;
                overflow: hidden !important;
            }
            .slds-button:active,
            .slds-button:focus {
                border: none !important;
                box-shadow: none !important;
            }
            .sortedbycss .slds-listbox__option-icon{
                display:none;
            }
            .sortedbycss .slds-listbox__option {
                padding: 10px 10px;
            }
            .sortedbycss .slds-listbox{
                z-index: 9;
            }
            @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
            .slds-table_header-fixed_container.slds-scrollable_x{
                overflow-x: hidden;
            }}
            
            .addMinus .slds-button{
                height:30px;
                width:30px;
                border: none;
            }
               
            .slds-grid_vertical-align-center{
                justify-content:center;
            }
            .addMinus .slds-icon{
                fill: #0176d3 !important;
            }
            .heightDataTable .slds-th__action{
                background: #f3f3f3 !important;
                box-shadow: none;
            }
            .heightDataTable .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus) {
                box-shadow: none;
            }
            .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action,
            .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
            .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
            .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
            .heightDataTable .slds-is-resizable .slds-th__action:focus,
            .heightDataTable .slds-is-resizable .slds-th__action:focus:hover,
            .heightDataTable .slds-table th:focus,
            .heightDataTable .slds-table th.slds-has-focus,
            .heightDataTable .slds-table [role="gridcell"]:focus,
            .heightDataTable .slds-table [role="gridcell"].slds-has-focus,
            .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
            .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
            .heightDataTable .slds-button:focus{
              box-shadow: none !important;
            } 
            .heightDataTable .slds-th__action:focus, .slds-th__action:hover,
            .heightDataTable .slds-table tr:hover{
              box-shadow: none !important;
            } 
            .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable  .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
                background: none !important;
            }
            .sortedbycss .slds-combobox__input{
                border: none;
                background: none;
                padding-top: 1px;
                padding-left: 5px;
            }
            .sortedbycss .slds-dropdown_fluid{
                min-width: 7rem !important;
                max-width: 100% !important;
                width: 100% !important;
                z-index:9;
            }
            .sortedbycss .slds-combobox__input:focus, .slds-combobox__input.slds-has-focus{
                box-shadow: none;
            }
            .sortedbycss label.slds-form-element__label{
                display: none;
            }
            .sortedbycss .slds-icon-utility-down .slds-icon{
                fill:#0176d3;
            }
            .sortedbycss .slds-combobox__input-value{
                color:#0176d3;
                padding-left: 5px;
                padding-right: 25px;
            }`;
            this.template.querySelector('.main-Container')?.appendChild(style);
        }

}