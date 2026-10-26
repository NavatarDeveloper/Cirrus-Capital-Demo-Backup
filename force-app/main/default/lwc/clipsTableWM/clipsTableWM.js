import { LightningElement, api, track, wire } from 'lwc';
import {CurrentPageReference} from 'lightning/navigation';
import ESGAllClips from '@salesforce/resourceUrl/ESGAllClips';
import EMAllClipsCLP from '@salesforce/resourceUrl/EMAllClipsCLP';
import LPFAllClipsCLP from '@salesforce/resourceUrl/LPFAllClipsCLP';
import SI2025AllClipsCLP from '@salesforce/resourceUrl/SI2025AllClipsCLP';
import SRPFHAllClipsCLP from '@salesforce/resourceUrl/SRPFHAllClipsCLP';
import ESGAllClipsCLP from '@salesforce/resourceUrl/ESGAllClipsCLP';



export default class ClipsTableWM extends LightningElement {
    @api recordId;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.attributes.recordId;
        }
    }
    @track clipDataMain = [];
    addDisableinter = true;

    connectedCallback(){

        if(this.recordId=='a0p8c00000BV0rnAAD'  || this.recordId == 'a0p8c00000CCjX5AAL' || this.recordId == 'a0p8c00000CCjV5AAL'){
            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });
        }

        if(this.recordId=='a0p8c00000BV0buAAD'){
            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(0));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI' || this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000B7CcYAAV'){
            fetch(ESGAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });
        }

        else if(this.recordId == 'a0p8c00000Bd9oGAAR'){
            fetch(SRPFHAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });
        }

        else if(this.recordId == 'a0p8c00000Bd8ZtAAJ'){
            fetch(SI2025AllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Created By', fieldName: 'createdBy ',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'createdBy' }, tooltip: { fieldName: 'createdBy' }, variant:'base', tooltip: { fieldName: 'createdBy' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                ];
        }

        else if(this.recordId == 'a0p8c000007rmmsAAA'){
            fetch(ESGAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });
        }

        else if(this.recordId == 'a0p8c00000BufaWAAR'){
            fetch(EMAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Created By', fieldName: 'createdBy ',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'createdBy' }, tooltip: { fieldName: 'createdBy' }, variant:'base', tooltip: { fieldName: 'createdBy' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    
                ];
        }

        else if(this.recordId == 'a0p8c00000BVGeZAAX' || this.recordId == 'a0p8c00000CCjV4AAL'){
            fetch(LPFAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Created By', fieldName: 'createdBy ',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'createdBy' }, tooltip: { fieldName: 'createdBy' }, variant:'base', tooltip: { fieldName: 'createdBy' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    
                ]; 
        }
    }

    columns_Clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        
    ];

    //Start - Click on  Cancel Button below  method execute
    ClipsClick(){
        let ev = new CustomEvent('childmethod');
        this.dispatchEvent(ev);         
    }
     //End - Click on  Cancel Button below  method execute

     //Start - Click on Minus Round blue icon all below following method execute
    chckBoxComp = true;
    delClips(){
        //this.onClipsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    //End - Click on Minus Round blue icon all below following method execute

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

    handleContactRow(event){

        if(event.detail.row.entityType==='Renewable Energy Investment Trends'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-W-M');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='ESG Hedge Fund Benchmarking – Clean Energy'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-W-M');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Co-Investment Strategy in Renewable Energy'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-W-M');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Policy & Regulation Impact on Renewables'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-W-M');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Energy Transition – Key Hedge Fund Moves'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-W-M');
            objChild.openModel_clip(event.detail.row.rowID);
        }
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