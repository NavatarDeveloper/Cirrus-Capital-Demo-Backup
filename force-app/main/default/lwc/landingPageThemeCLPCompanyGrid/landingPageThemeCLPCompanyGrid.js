import { LightningElement, api, track, wire } from 'lwc';
import {CurrentPageReference} from 'lightning/navigation';
import ESGAllCompany from '@salesforce/resourceUrl/ESGAllCompany';
import Top100AllCompany from '@salesforce/resourceUrl/Top100AllCompany';



export default class LandingPageThemeCLPCompanyGrid extends LightningElement {


    @api recordId;
    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }

    @track companyDataMain = [];
    addDisableinter = true;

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

    //Start - Click on  Cancel Button below  method execute
    backtoOrignaladv(){
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
    }
     //End - Click on  Cancel Button below  method execute

    connectedCallback(){

        if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000B7CcYAAV'){
            fetch(ESGAllCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(0));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                // this.CompanyData = this.companyDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI'){
            fetch(ESGAllCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(0));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                // this.CompanyData = this.companyDataMain.slice(0, 5);
            });
        }

        else if(this.recordId == 'a0p8c000007rmmsAAA'){
            fetch(ESGAllCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(0));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                // this.CompanyData = this.companyDataMain.slice(0, 5);
            });
        }
        

        else if(this.recordId=='a0p8c00000BV0buAAD' ){
            fetch(Top100AllCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(0));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                //this.companyCount1 = 0;
                //this.CompanyData = this.companyDataMain.slice(0, 5);                
            });
        }
        
    }

    columns_company = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:180,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button', initialWidth:150, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction Notes', fieldName: 'interactionNotesUrl', type: 'button', initialWidth:663, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        {label: 'Log Notes',type: 'button', hideDefaultActions: true,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    handleContactRow(event){
        if(event.detail.action.name==='interactionnameType') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal();
        }
        else if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

        else if(event.detail.row.entityType==='Renewables Q&A'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Summary of Key Conversations with Investment Banks'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Asia Pacific Petroleum Conference 2022, Singapore'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Meeting Prep Research for CleanChoice CEO'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Challenges in the renewables industry'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

    }

    addThemeRecordPop(event){
        //console.log(event.target.className);
        this.compThemeCls = event.currentTarget.dataset.id;
        //console.log(this.compThemeCls);
        const objChild = this.template.querySelector('c-add-Record-To-Theme');
        objChild.openModal(this.recordId,this.compThemeCls);
    } 

    compClick(){
        // this.onCompanyClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false; 
    }

    companyClick(){
        let ev = new CustomEvent('childmethod');
            this.dispatchEvent(ev);   
    }
    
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