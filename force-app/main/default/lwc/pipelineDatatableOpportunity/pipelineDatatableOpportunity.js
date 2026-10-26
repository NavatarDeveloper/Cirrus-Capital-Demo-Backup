import { LightningElement,track } from 'lwc';
import pdfPipelineDatatable from '@salesforce/resourceUrl/pdfPipelineDatatable';
import ProjectScreenDealSummaryV2 from '@salesforce/resourceUrl/ProjectScreenDealSummaryV2';
import { NavigationMixin } from 'lightning/navigation';

export default class PipelineDatatableOpportunity extends NavigationMixin(LightningElement) {
    standardClpDoc_file = pdfPipelineDatatable; 
    standardDealPipeline_file = ProjectScreenDealSummaryV2;
    @track data3 =[];
    redirecttopageDeal(){
        this.baseURL = window.location.origin + this.standardDealPipeline_file; 
        window.open(this.baseURL);
    }
    redirecttopage(){
        this.baseURL = window.location.origin + this.standardClpDoc_file; 
        window.open(this.baseURL);
    }

    columns2 = [
        { type: 'button',fixedWidth: 40, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'pdfIcon'}, variant: 'base', name:'pdf', title: 'PDF'}},

        { type: 'button',fixedWidth: 30, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'infoIcon'}, variant: 'base', name:'info', title: 'Information'}},

        { label: 'Firm',initialWidth:160,fieldName: 'CompanyReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'CompanyReferences', }, target: '_self', tooltip: {fieldName: 'CompanyReferences'}}},

        { label: 'Stage',iconName:'', fieldName: 'stage',initialWidth:200, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        // { label: 'Source',iconName:'', iconSize:'medium',initialWidth:200, fieldName: 'sourceUrl', type: 'url', cellAttributes: { alignment: 'celeftter'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'source', }, variant: 'base',name:'call', tooltip: {fieldName: 'source'}} },

        { label: 'Last Interaction Note',iconName:'',type:'button',fieldName: 'LastInteractionNote', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'LastInteractionNote', }, variant: 'base',name:'detail', tooltip: {fieldName: 'LastInteractionNote'}, title: { fieldName: 'LastInteractionNote' }},cellAttributes:{ class: 'text-black-clr'} }, 

        { label: 'Edit',iconName:'utility:new_direct_message', fieldName: 'eamilUrl', initialWidth:60, type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'editIcon'},label: {fieldName: 'eamil', }, variant: 'base',name:'edit', tooltip: {fieldName: 'eamil'}} } , 

        { label: 'Meetings',iconName:'utility:event',initialWidth:60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'MeetingsCallsIcon'},disabled: {fieldName: 'taskIconDisabled'},label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'callmeeting', tooltip: {fieldName: 'MeetingsCalls'}} },

        { label: '#Tasks',iconName:'utility:task', initialWidth: 60, iconSize:'medium', fieldName: 'taskUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'task', }, variant: 'base',name:'calls', tooltip: {fieldName: 'task'}} },

        { label: 'Docs',iconName:'utility:attach',initialWidth:60,  fieldName: 'eamil', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'attachmentIcon'},disabled: {fieldName: 'docIconDisabled'},label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} }       
    ];

    data3 = [
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'F&M Mafco',LastInteractionNote: 'We presented the proposed terms and conditions of the engagement to the executive team. There was a discussion on specific terms especially the fee structure. We discussed how the fees had been set up to provide the right incentives for both the parties', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Engagement Letter Sent',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Ernest Health',LastInteractionNote: 'Had a call with Jack to check on where things stand. He mentioned that they have a board meeting next week where the proposal will be presented. He is not expecting any pushback since the board has been kept abreast of all the discussions', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Engagement Letter Sent',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',},
        { CompanyReferencesUrl: 'https://navatargroup-ff.lightning.force.com/lightning/r/navmnaI__Deal__c/a0C8a00000vStiYEAS/view',CompanyReferences:'Senture',LastInteractionNote: 'Met with the Senture executive team last week. We presented our approach and past experience in working with similar clients. They had several questions on what our team will be, how we will interact with their teams, the expectations we have from them.\n\nWe mentioned that we will have a follow up meeting to introduce our team. In addition we also told them that we will bring in experts as needed as we get deeper into the process', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Pitched',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com', id:'blueIcon'},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'PGW Auto Glass',LastInteractionNote: 'Margaret presented the proposal, including the fee structure and the go to market strategy. Clarified the timeline for the project and the team that will be working with them. ', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Pitched',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'3',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'',},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Rosboro Company',LastInteractionNote: '', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Preparing Pitch',source: 'Preparing Pitch',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'', id:'redIcon'},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Boral Resources',LastInteractionNote: 'Discussed recent management changes at Boral, and the potential impact on M&A strategy. Jane mentioned that Boral has been approached by potential buyers in the past, but no deal has materialized. Robert expressed interest in exploring a potential acquisition of Boral and requested more information on the company\'s financials and growth prospects.\n\nJane said the next step will be to set up a call with Mafco’s management team and facilitate an introduction for Robert. Robert requested that William Blair provide an initial valuation range for Boral based on current market conditions', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Preparing Pitch',source: 'Preparing Pitch',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'4',attachmentIcon:'utility:attach',sourceUrl:'www.google.com'},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Aason',LastInteractionNote: 'Tim discussed the company\'s core products/services and target market. He also highlighted recent milestones and achievements. James presented the company\'s current financial statements, including revenue, expenses, and cash flow. Discussed revenue growth projections and key financial metrics.', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Preparing Pitch',source: 'Preparing Pitch',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com', docIconDisabled:'',},

       
    ];
    handleContactRow(event){
        if(event.detail.action.name==='pdf') {
            this.baseURL = window.location.origin + this.standardClpDoc_file; 
            window.open(this.baseURL, '_blank');
        }
        if(event.detail.action.name==='detail') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal-New');
            objChild.openModal_opportunity();
        }

        if(event.detail.action.name==='edit') {
            const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-pop-Pipeline');
            objChild.openModal('','opportunity');
        }
        if(event.detail.action.name==='callmeeting'){
            const objChild = this.template.querySelector('c-view-Carousal-New');
            //alert(JSON.stringify(event.detail.row));
             if(event.detail.row.id == 'blueIcon'){
                objChild.openModal("Management Meeting","02/15/2024","Management Meeting","Robert Lozano");
            }
            else if(event.detail.row.id == 'redIcon'){
                objChild.openModal("Management Meeting: Rosboro","09/25/2023","", "Robert Lozano");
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
        .viewallScreenDatatable .slds-table tr:nth-child(5) td:nth-child(7) .slds-button .slds-button__icon{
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