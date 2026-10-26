import { api, LightningElement, track } from 'lwc';

export default class firmFund extends LightningElement {
    isDiscoverOpen = false;
    columns = [
        { label: 'All Firm',type:'text', fieldName: 'allFims', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
        { label: 'Record Type',type:'text', fieldName: 'recordType', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    ];
    data = [
        {
            id:1,
            allFims: 'Houlihan Lokey',
            recordType: 'Intermediary',
        },
        {
            id:2,
            allFims: 'Madelyn Passaquindici',
            recordType: 'Company',   
        },
        {
            id:3,
            allFims: 'Danny Gross',
            recordType: 'Advisor',
        },
        {
            id:4,
            allFims: 'Robert W. Baird',
            recordType: 'Lender',
        },
        {
            id:5,
            allFims: 'Raymond James',
            recordType: 'Company',
        },
        {
            id:6,
            allFims: 'Houlihan Lokey',
            recordType: 'Intermediary',
        },
    ];
    selectedRows=[1,2,3,4,5,6];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    handleImportContacts(){
        this.isDiscoverOpen = true;
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 100);
    }
    closeModal() {
        this.isDiscoverOpen = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');
    }
    calllistColumns = [
        { label: 'Name', fieldName: 'NAMEUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'NAMEName', },  variant: 'base',name:'call', tooltip: {fieldName: 'NAMEName'}}},

        { label: 'Firm', fieldName: 'firmurl',  type: 'url', sortable: false, hideDefaultActions: true ,typeAttributes: {label: { fieldName: 'firm', },  variant: 'base', tooltip: { fieldName: 'firm' }, title: { fieldName: 'firm' }}},

        { label: 'Phone', fieldName: 'Phone', type: 'button', sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left' }, typeAttributes: {label: { fieldName: 'Phone', },  variant: 'base', tooltip: { fieldName: 'Phone' }, title: { fieldName: 'Phone' }}, cellAttributes:{ class: 'text-black'}},

        { label: 'Last Touchpoint', fieldName: 'lastTouchpoint', type: 'button', sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left' }, typeAttributes: {label: { fieldName: 'lastTouchpoint', },  variant: 'base', tooltip: { fieldName: 'lastTouchpoint' }, title: { fieldName: 'lastTouchpoint' }}, cellAttributes:{ class: 'text-black'}},
        
        { label: 'Next Touchpoint', fieldName: 'lastTouchpoint', type: 'button', sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left' }, typeAttributes: {label: { fieldName: 'lastTouchpoint', },  variant: 'base', tooltip: { fieldName: 'lastTouchpoint' }, title: { fieldName: 'lastTouchpoint' }}, cellAttributes:{ class: 'text-black'}},

        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 120,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},
    ];
    
    calllistData = [
        {NAMEName: 'Project Cue', NAMEUrl: 'www.google.com',firm:'Houlihan Lokey' , firmurl: 'www.google.com',Phone: '1234567890', investment: '100000', lastTouchpoint: '10/09/2022',lognoteIcon: 'utility:new_direct_message'},
        {NAMEName: 'Project Cue', NAMEUrl: 'www.google.com',firm:'Houlihan Lokey' , firmurl: 'www.google.com',Phone: '1234567890', investment: '100000', lastTouchpoint: '10/09/2022',lognoteIcon: 'utility:new_direct_message'},
        {NAMEName: 'Project Cue', NAMEUrl: 'www.google.com',firm:'Houlihan Lokey' , firmurl: 'www.google.com',Phone: '1234567890', investment: '100000', lastTouchpoint: '10/09/2022',lognoteIcon: 'utility:new_direct_message'},
        {NAMEName: 'Project Cue', NAMEUrl: 'www.google.com',firm:'Houlihan Lokey' , firmurl: 'www.google.com',Phone: '1234567890', investment: '100000', lastTouchpoint: '10/09/2022',lognoteIcon: 'utility:new_direct_message'},
        {NAMEName: 'Project Cue', NAMEUrl: 'www.google.com',firm:'Houlihan Lokey' , firmurl: 'www.google.com',Phone: '1234567890', investment: '100000', lastTouchpoint: '10/09/2022',lognoteIcon: 'utility:new_direct_message'},
        {NAMEName: 'Project Cue', NAMEUrl: 'www.google.com',firm:'Houlihan Lokey' , firmurl: 'www.google.com',Phone: '1234567890', investment: '100000', lastTouchpoint: '10/09/2022',lognoteIcon: 'utility:new_direct_message'},
        {NAMEName: 'Project Cue', NAMEUrl: 'www.google.com',firm:'Houlihan Lokey' , firmurl: 'www.google.com',Phone: '1234567890', investment: '100000', lastTouchpoint: '10/09/2022',lognoteIcon: 'utility:new_direct_message'}
    ];

    handleContactRow(event){
        event.detail.action.name==='lognote'
        const objChild = this.template.querySelector('c-view-call-popup');
        objChild.openModal();
    }
    
    renderedCallback() {
        const style = document.createElement('style');
        style.innerText = `.tabhead span.slds-truncate {
            display:block !important;
        }
        .tabcont .slds-cell-fixed,
        .tabcont .slds-cell-fixed:active,
        .tabcont .slds-cell-fixed:hover,
        .tabcont .slds-cell-fixed:focus{
               -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
        }
        .slds-button:active{
            border:none;
        }
        .tabcont .slds-scrollable_y{
            overflow-y: auto !important;
        }
        .slds-th__action{
            background: #f3f3f3 !important;
            box-shadow: none;
        }
        
        .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus) {
            box-shadow: none;
        }
        .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
            background-color: #e9e8e83d !important;     
        }
        .calllistdatatable .slds-grid_vertical-align-center, .tabDataTable .slds-grid_vertical-align-center{
            display: flex; align-items: center; justify-content: center;
        }
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .calllistdatatable  .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }

        .calllistdatatable .slds-table td:last-child{
            height: 41px !important;
        }
        .calllistdatatable .slds-has-focus.slds-is-resizable .slds-th__action,
        .calllistdatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .calllistdatatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .calllistdatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .calllistdatatable .slds-is-resizable .slds-th__action:focus,
        .calllistdatatable .slds-is-resizable .slds-th__action:focus:hover,
        .calllistdatatable .slds-table th:focus,
        .calllistdatatable .slds-table th.slds-has-focus,
        .calllistdatatable .slds-table [role="gridcell"]:focus,
        .calllistdatatable .slds-table [role="gridcell"].slds-has-focus,
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .calllistdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
          box-shadow: none !important;
        } 
        .slds-th__action:focus, .slds-th__action:hover,
        .slds-table tr:hover{
          box-shadow: none !important;
        } 
        .text-black button.slds-button{
            color:#000 !important;  
            white-space: nowrap !important;
            text-overflow: ellipsis !important;
            max-width: 100% !important;
            display: block !important;
            overflow: hidden !important; 
            cursor: text;   
        }
        @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
            .slds-table_header-fixed_container.slds-scrollable_x{
                overflow-x: hidden;
            }
        }`;
            
        this.template.querySelector('.main-Container-calllist')?.appendChild(style);
}}