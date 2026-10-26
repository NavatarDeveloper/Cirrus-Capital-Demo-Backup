import { LightningElement,track, api } from 'lwc';
import pdfPipelineDatatable from '@salesforce/resourceUrl/pdfPipelineDatatable';
//import ProjectScreenDealSummaryV2 from '@salesforce/resourceUrl/ProjectScreenDealSummaryV2';
import { NavigationMixin } from 'lightning/navigation';

export default class PipelineDatatableOpportunity_Fundraising extends NavigationMixin(LightningElement) {
    standardClpDoc_file = pdfPipelineDatatable; 
    //standardDealPipeline_file = ProjectScreenDealSummaryV2;
    @track data3 =[];
    redirecttopageDeal(){
        this.baseURL = window.location.origin + this.standardDealPipeline_file; 
        window.open(this.baseURL);
    }
    redirecttopage(){
        this.baseURL = window.location.origin + this.standardClpDoc_file; 
        window.open(this.baseURL);
    }

    @api recordId;

    columns2 = [
        { type: 'button',fixedWidth: 40, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'pdfIcon'}, variant: 'base', name:'pdf', title: 'PDF'}},

        { type: 'button',fixedWidth: 30, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'infoIcon'}, variant: 'base', name:'info', title: 'Information'}},

        { label: 'Fund',initialWidth:160,fieldName: 'CompanyReferencesUrl', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'CompanyReferences', }, variant:'base', target: '_self', tooltip: {fieldName: 'CompanyReferences'}}},

        { label: 'Stage',iconName:'', fieldName: 'stage',initialWidth:150, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},
        { label: 'Amount',iconName:'', fieldName: 'amount',initialWidth:130, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'amount', }, variant: 'base',name:'amount', tooltip: {fieldName: 'amount'}}},
        { label: 'Date',iconName:'', fieldName: 'date',initialWidth:130, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'date', }, variant: 'base',name:'date', tooltip: {fieldName: 'date'}}},

        // { label: 'Source',iconName:'', iconSize:'medium',initialWidth:200, fieldName: 'sourceUrl', type: 'url', cellAttributes: { alignment: 'celeftter'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'source', }, variant: 'base',name:'call', tooltip: {fieldName: 'source'}} },

        { label: 'Last Interaction Note',iconName:'',type:'button',fieldName: 'LastInteractionNote', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'LastInteractionNote', }, variant: 'base',name:'detail', tooltip: {fieldName: 'LastInteractionNote'}, title: { fieldName: 'LastInteractionNote' }},cellAttributes:{ class: 'text-black-clr'} }, 

        { label: 'Edit',iconName:'utility:new_direct_message', fieldName: 'eamilUrl', initialWidth:60, type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'editIcon'},label: {fieldName: 'eamil', }, variant: 'base',name:'edit', tooltip: {fieldName: 'eamil'}} } , 

        { label: 'Meetings',iconName:'utility:event',initialWidth:60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'MeetingsCallsIcon'},disabled: {fieldName: 'taskIconDisabled'},label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'callmeeting', tooltip: {fieldName: 'MeetingsCalls'}} },

        { label: '#Tasks',iconName:'utility:task', initialWidth: 60, iconSize:'medium', fieldName: 'taskUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'task', }, variant: 'base',name:'calls', tooltip: {fieldName: 'task'}} },

        { label: 'Docs',iconName:'utility:attach',initialWidth:60,  fieldName: 'eamil', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'attachmentIcon'},disabled: {fieldName: 'docIconDisabled'},label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} }       
    ];

    connectedCallback(){
        if(this.recordId==='0013t00002dRdeQAAS'){
            this.data3 = [
                { CompanyReferencesUrl: 'https://navatar48.lightning.force.com/lightning/r/navpeII__Fund__c/a0B3t00000eeYQwEAM/view',CompanyReferences:'Cirrus Fund IV',LastInteractionNote: 'We presented the proposed terms and conditions of the investment to the executive team. They are going through their internal due diligence process. We expect that to take another 2-3 weeks.', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Due Diligence',amount: '$25,000,000', date:'05/04/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',id:'blueIcon'},
                { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cirrus Fund III',LastInteractionNote: 'Margot confirmed that her team has received access to the data room. She told us that her team will be reviewing the documents next week and suggested we follow up the week after', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Data Room Access',amount: '$12,500,000', date:'04/25/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com', taskIconDisabled:'',docIconDisabled:''},
                { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cirrus Asia Fund V',LastInteractionNote: '', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Data Room Access',amount: '$20,000,000', date:'07/01/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com', docIconDisabled:'', id:'redIcon'},
                { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cirrus Growth Fund II',LastInteractionNote: 'Call with Margot and Michael where we presented this new strategy with our growth product. They are not opposed to the opportunity though the sense we got was that it will probably be a smaller investment', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Sent PPM',amount: '$7,500,000', date:'09/01/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'', docIconDisabled:'', id:'redIcon'},
            ];

        }

       else if(this.recordId==='0013t00002rzrz8AAA'){
        this.data3 = [
            { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cirrus Growth Fund III',LastInteractionNote: 'We presented the proposed terms and conditions of the investment to the executive team. They are going through their internal due diligence process. We expect that to take another 2-3 weeks.', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Data Room Access',amount: '$19,000,000', date:'06/15/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',id:'blueIcon'},
            { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cirrus Core Fund IV',LastInteractionNote: 'Gracie told us that her team will be reviewing the documents next week and suggested we follow up the week after', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Sent PPM',amount: '$2,500,000', date:'08/25/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',id:'blueIcon',taskIconDisabled:'', docIconDisabled:''},
            
        ];
       }

       else if(this.recordId==='0013t00002dRdeQAAS'){
        this.data3 = [
            { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cirrus Growth Fund III',LastInteractionNote: 'We presented the proposed terms and conditions of the investment to the executive team. They are going through their internal due diligence process. We expect that to take another 2-3 weeks.', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Data Room Access',amount: '$19,000,000', date:'06/15/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',id:'blueIcon'},
            { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cirrus Core Fund IV',LastInteractionNote: 'Gracie told us that her team will be reviewing the documents next week and suggested we follow up the week after', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Sent PPM',amount: '$2,500,000', date:'08/25/2024', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',id:'blueIcon',taskIconDisabled:'', docIconDisabled:''},
            
        ];
       }
       

    }

    
    handleContactRow(event){
        if(event.detail.action.name==='pdf') {
            this.baseURL = window.location.origin + this.standardClpDoc_file; 
            window.open(this.baseURL, '_blank');
        }

        if(event.detail.row.CompanyReferences==='Cirrus Fund III') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0B3t00000eeYQrEAM',
                actionName: 'view',
                },
            });
        }
        if(event.detail.action.name==='detail') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal-New-Pipeline');
            objChild.openModal('fundraising');
        }

        if(event.detail.action.name==='edit') {
            const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-pop-Pipeline');
            objChild.openModal('','opportunity');
        }
        if(event.detail.action.name==='callmeeting'){
            const objChild = this.template.querySelector('c-view-Carousal-New');
            //alert(JSON.stringify(event.detail.row));
             if(event.detail.row.id == 'blueIcon'){
                objChild.openModal("Check-In with Allianz","1/25/2024","Check-In with Allianz","Robert Lozano");
            }
            else if(event.detail.row.id == 'redIcon'){
                objChild.openModal("Meeting with Allianz","12/15/2023","Meeting with Allianz","Christine Wilkinson");
            }
            
        }
        if(event.detail.action.name==='info'){
            const objChild = this.template.querySelector('c-info-Popup');
            objChild.openModalOpportunity();
        }
        if(event.detail.action.name==='email'){
            const objChild = this.template.querySelector('c-file-Popup-Pipeline');
            objChild.openModal();
        }
        if(event.detail.action.name==='calls'){
            
                var compDefinition = {           
                    componentDef: "c:viewAllPopupScreenpipeline",
                    attributes: {
                        propertyValue: "100",
                        recordId:this.recordId,
                        interaction:true,
                    }, 
                    state: {
                        c__opportunity: "5"
                    }          
                    
                };  
                var encodedCompDef = btoa(JSON.stringify(compDefinition));
                this[NavigationMixin.Navigate]({
                    type: 'standard__webPage',
                    attributes: {
                        url: '/one/one.app#' + encodedCompDef
                    }
                });
        }
    }
    

  
    renderedCallback() {
        console.log(this.isRendered);
        const style = document.createElement('style');
        style.innerText = `{
            .tab-ht .slds-table td:last-child{
                color: #585858; 
                height:41px;
        }`;
        let lineClamp = document.createElement('style');
        let SubjectlineClamp = document.createElement('style');
        
        let butnText = document.createElement('style'); 
        let tableHeaderColumnCenterReference = document.createElement('style');
        let showTootil_hide_slds_truncate = document.createElement('style');
        tableHeaderColumnCenterReference.innerText = `.slds-grid_vertical-align-center{display: flex;justify-content: center;}`;
        showTootil_hide_slds_truncate.innerText = '.viewallScreenDatatable table tr th:nth-last-child(-n+4) .slds-th__action span.slds-truncate{display: none}';    
        butnText.innerText = `.viewallScreenDatatable .slds-button {
            text-align: left!important;
            height: 3em important;
            line-height: 1.5em important;
            display: block important;
            overflow: hidden important;
           
        }
        .viewallScreenDatatable .slds-table tr:nth-child(3) td:nth-child(9) .slds-button .slds-button__icon{
            fill: #ff0000;
        }  
        
        .viewallScreenDatatable .slds-table tr th .slds-button .slds-button__icon [fill|="#8E030F"]{
            fill: #f40f02;
        } 
        
        
        .viewallScreenDatatable tbody tr th span.slds-grid.slds-grid_align-spread{
            justify-content: end;
        }
        .viewallScreenDatatable tbody tr th span.slds-grid.slds-grid_align-spread .slds-button__icon.slds-button__icon_left{
            margin:auto;
        }
        .viewallScreenDatatable .slds-scrollable_x{
            overflow-x:hidden !important;
       }
        .viewallScreenDatatable .slds-table_bordered tbody td, .slds-table_bordered tbody th, .slds-table--bordered tbody td, .slds-table--bordered tbody th{
               height: 41px !important;
        }
        .text-black-clr button.slds-button{
            color: inherit !important;
            height: 3em !important;
            line-height: 1.5em !important;
            display: block !important;
            overflow: hidden !important;
            border: none;
        }
        .text_decor:hover{
            text-decoration : underline;
            color:#355d96;
        }
        .detail-text button.slds-button{
            cursor:text;
        }
        .viewallScreenDatatable .slds-has-focus.slds-is-resizable .slds-th__action,
        .viewallScreenDatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .viewallScreenDatatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .viewallScreenDatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreenDatatable .slds-is-resizable .slds-th__action:focus,
        .viewallScreenDatatable .slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreenDatatable .slds-table th:focus,
        .viewallScreenDatatable .slds-table th.slds-has-focus,
        .viewallScreenDatatable .slds-table [role="gridcell"]:focus,
        .viewallScreenDatatable .slds-table [role="gridcell"].slds-has-focus,
        .viewallScreenDatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .viewallScreenDatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
        .viewallScreenDatatable .slds-button:focus, .slds-th__action:focus, .slds-th__action:hover,
        .viewallScreenDatatable .slds-table tr:hover{
              box-shadow: none !important;
        } 
        .viewallScreenDatatable .slds-th__action:focus, .slds-th__action:hover{
                background: #f3f3f3 !important; 
        }
        .viewallScreenDatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td,
        .viewallScreenDatatable .slds-table_header-fixed tbody tr td, .viewallScreenDatatable .slds-table_header-fixed tbody tr th, .viewallScreenDatatable .slds-table--header-fixed tbody tr td, .viewallScreenDatatable .slds-table--header-fixed tbody tr th{
            background: none !important;
        }
        .viewallScreenDatatable tr.slds-hint-parent, .viewallScreenDatatable tr.slds-hint-parent:hover{
            background: #fff !important; 
        }
        .viewallScreenDatatable .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
            box-shadow: none !important;   
        }
        .viewallScreenDatatable td.slds-text-body_regular:hover, .viewallScreenDatatable td.slds-text-body_regular:focus, .viewallScreenDatatable .slds-table tbody tr.slds-is-selected>td:hover, .slds-table tbody tr.slds-is-selected>th:hover{
            box-shadow: none !important;
        }
        .viewallScreenDatatable .slds-table th:focus, .viewallScreenDatatable .slds-table th.slds-has-focus, .viewallScreenDatatable .slds-table [role=gridcell]:focus, .viewallScreenDatatable .slds-table [role=gridcell].slds-has-focus, .viewallScreenDatatable .slds-has-focus .slds-th__action{
            box-shadow:none !important;
            background-color:#f3f3f3;
        }
        .viewallScreenDatatable span.slds-th__action, .viewallScreenDatatable span.slds-th__action:hover,.viewallScreenDatatable span.slds-th__action:focus ,.viewallScreenDatatable slds-th__action:focus, .viewallScreenDatatable .slds-th__action:hover{
            background-color:#f3f3f3;
        }
        .viewallScreenDatatable .slds-button:active{
            border:none;
        }
        `;
            this.template.querySelector('lightning-datatable')?.appendChild(butnText);
            this.template.querySelector('lightning-datatable')?.appendChild(lineClamp);
            this.template.querySelector('lightning-datatable')?.appendChild(SubjectlineClamp);
            this.template.querySelector('.main-Container-alltheme')?.appendChild(style);
            this.template.querySelector('.iconC')?.appendChild(tableHeaderColumnCenterReference);
            this.template.querySelector('lightning-datatable')?.appendChild(showTootil_hide_slds_truncate);
    }
    
}