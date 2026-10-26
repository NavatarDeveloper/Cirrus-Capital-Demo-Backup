import { LightningElement } from 'lwc';

export default class firmFund extends LightningElement {
    fundColumns = [
        { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
        { label: 'Company', fieldName: 'company', type: 'text', hideDefaultActions: true, sortable: false},
        { label: 'Status', fieldName: 'status', type: 'text', hideDefaultActions: true, sortable: false},
        { label: 'Date', fieldName: 'date', type: 'text', hideDefaultActions: true, sortable: false},
    ];
    
    fundData = [
        {dealName: 'Project Cue', dealUrl: 'www.google.com',company:'Houlihan Lokey' ,status: 'Closed', investment: '100000', date: '4/13/2022'},
        {dealName: 'Project Cue', dealUrl: 'www.google.com',company:'Houlihan Lokey' ,status: 'Closed', investment: '100000', date: '4/13/2022'},
        {dealName: 'Project Cue', dealUrl: 'www.google.com',company:'Houlihan Lokey' ,status: 'Closed', investment: '100000', date: '4/13/2022'},
        {dealName: 'Project Cue', dealUrl: 'www.google.com',company:'Houlihan Lokey' ,status: 'Closed', investment: '100000', date: '4/13/2022'},
        {dealName: 'Project Cue', dealUrl: 'www.google.com',company:'Houlihan Lokey' ,status: 'Closed', investment: '100000', date: '4/13/2022'},
        {dealName: 'Project Cue', dealUrl: 'www.google.com',company:'Houlihan Lokey' ,status: 'Closed', investment: '100000', date: '4/13/2022'},
        {dealName: 'Project Cue', dealUrl: 'www.google.com',company:'Houlihan Lokey' ,status: 'Closed', investment: '100000', date: '4/13/2022'}
    ];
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
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }
        .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus) {
            -webkit-box-shadow: #dddbda 0 0px 0 inset, #dddbda 0 0px 0 inset;
            box-shadow: #dddbda 0 0px 0 inset, #dddbda 0 0px 0 inset;
        }
        @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
            .slds-table_header-fixed_container.slds-scrollable_x{
                overflow-x: hidden;
            }
        }`;
        try {
            this.template.querySelector('.main-Container').appendChild(style);
        } catch (err) {
            console.log(err)
        }

        let rowBackgrounHover = document.createElement('style');
        let tableBckNone = document.createElement('style');
        let tableHeaderColumnCenter = document.createElement('style');

        tableHeaderColumnCenter.innerText = `.funddatatable .slds-grid_vertical-align-center, .tabDataTable .slds-grid_vertical-align-center{display: flex; align-items: center; justify-content: center;}`;

        rowBackgrounHover.innerText = `.funddatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .funddatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }`;

        tableBckNone.innerText = `.funddatatable .slds-th__action:hover, .dealDataTable .slds-th__action:hover, .companyTable .slds-th__action:hover, .dealTable .slds-th__action:hover, .peopleTable .slds-th__action:hover, .viewallScreen .slds-th__action:hover, .tableHeader .slds-th__action:hover{
            background:none !important;
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }`

        this.template.querySelector('lightning-datatable').appendChild(rowBackgrounHover);
        this.template.querySelector('lightning-datatable').appendChild(tableBckNone);  
        this.template.querySelector('lightning-datatable').appendChild(tableHeaderColumnCenter);
}}
// nikita 10 - 22 - 4:38