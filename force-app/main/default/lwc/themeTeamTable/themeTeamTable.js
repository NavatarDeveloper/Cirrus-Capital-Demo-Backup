import { LightningElement, track, wire, api } from 'lwc';
import { publish, MessageContext } from "lightning/messageService";
import { NavigationMixin } from 'lightning/navigation';

import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";

export default class ThemeTeamTable extends NavigationMixin(LightningElement) {

    @api recordId;

    cancelSave = false;
    chckBoxAdvisor = true;
    isaddIconBtn = true;
    isBanIconBtn = true;

    @wire(MessageContext)
    messageContext;

    publishEvent(actionName) {
        const messaage = {
            quickActionName: actionName
          };
        publish(this.messageContext, ICON_CHANNEL, messaage);
    }

    handleNewTeamMember(){
        //this.publishEvent('Theme__c.New_Team_Member'); 
        const objChild = this.template.querySelector('c-new-team-member');
        objChild.openModalPopup();
    }
    
    handleButtonBottom(){
        this.cancelSave = true;
        this.chckBoxAdvisor = false;
        this.isaddIconBtn = false;
        this.selectedColumnextr = this.columnsexternonedit;
    }

    backtoOrignaladv(){
        this.chckBoxAdvisor = true;
        this.isaddIconBtn = true;
        this.cancelSave = false;
        this.selectedColumnextr = this.columnsexter;
    }
    @track selectedColumnextr =  [];
    columnsexter = [

        { label: 'Name', fieldName: 'ContactsReferences', hideDefaultActions: true,type: 'text', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Role', fieldName: 'role', type: 'text', editable: true, hideDefaultActions: true, sortable: false},      
    ];

    columnsexternonedit = [

        { label: 'Name', fieldName: 'ContactsReferences', hideDefaultActions: true,type: 'text', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Role', fieldName: 'role', type: 'text', editable: false, hideDefaultActions: true, sortable: false},      
    ];

    dataexter = [
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert Lozano', role: 'Lead',title:'Principle Partner' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkinson', role: 'Team Member',title:'Senior Partner' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lauren Murphy', role: 'Team Member',title:'Partner' },
        /*{ ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
        { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'}     */
    ];
    connectedCallback(){
        this.selectedColumnextr = this.columnsexter;

        if(this.recordId=='a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000C000GAAR'){
            this.dataexter = [
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert Lozano', role: 'Lead',title:'Principle Partner' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkinson', role: 'Team Member',title:'Senior Partner' },
                //{ ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lauren Murphy', role: 'Team Member',title:'Partner' },
                /*{ ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'},
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer' },
                { ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer'}     */
            ];
        }
    }
    renderedCallback() {
        const style = document.createElement('style');
        style.innerText = ` .themteamdatatable .slds-table td:last-child{
            height: 41px !important;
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
        .themteamdatatable .slds-grid_vertical-align-center, .tabDataTable .slds-grid_vertical-align-center{
            display: flex; align-items: center; justify-content: center;
        }
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, 
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .themteamdatatable  .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }

        .themteamdatatable .slds-table td:last-child{
            height: 41px !important;
        }
        .themteamdatatable .slds-has-focus.slds-is-resizable .slds-th__action,
        .themteamdatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .themteamdatatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .themteamdatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .themteamdatatable .slds-is-resizable .slds-th__action:focus,
        .themteamdatatable .slds-is-resizable .slds-th__action:focus:hover,
        .themteamdatatable .slds-table th:focus,
        .themteamdatatable .slds-table th.slds-has-focus,
        .themteamdatatable .slds-table [role="gridcell"]:focus,
        .themteamdatatable .slds-table [role="gridcell"].slds-has-focus,
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .themteamdatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
          box-shadow: none !important;
        } 
        .slds-th__action:focus, .slds-th__action:hover,
        .slds-table tr:hover,.slds-table th:focus, .slds-table th.slds-has-focus, .slds-table [role=gridcell]:focus, .slds-table [role=gridcell].slds-has-focus{
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }
         .themteamdatatable .button.slds-button:active, .themteamdatatable .button.slds-button{
            border: none;
        }
        .slds-has-focus,.slds-th__action{
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }
        .slds-table .slds-cell-edit.slds-is-edited, .slds-table .slds-cell-edit.slds-is-edited:hover{
            background: none;
        }`;
            
        this.template.querySelector('.main-Container-themeteam')?.appendChild(style);

        let tableBckNone = document.createElement('style');
        tableBckNone.innerText = `.contactnewDataTable span.slds-th__action{
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }`;
    
        this.template.querySelector('lightning-datatable')?.appendChild(tableBckNone);  
}

}