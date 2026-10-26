import { LightningElement,track } from 'lwc';
import pdfPipelineDatatable from '@salesforce/resourceUrl/MnAFortunetV2';
//import ProjectScreenDealSummaryV2 from '@salesforce/resourceUrl/ProjectScreenDealSummaryV2';
import { NavigationMixin } from 'lightning/navigation';

export default class PipelineDatatableLeads extends NavigationMixin(LightningElement) {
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

    columns2 = [
        { type: 'button',fixedWidth: 40, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'pdfIcon'}, variant: 'base', name:'pdf', title: 'PDF'}},

        { type: 'button',fixedWidth: 30, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'infoIcon'}, variant: 'base', name:'info', title: 'Information'}},

        { label: 'Firm',initialWidth:160,fieldName: 'CompanyReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'CompanyReferences', }, target: '_self', tooltip: {fieldName: 'CompanyReferences'}}},
        { label: 'Tier',iconName:'', fieldName: 'tier',initialWidth:60, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'tier', tooltip: {fieldName: 'tier'}}},
        { label: 'Industry',iconName:'', fieldName: 'industry',initialWidth:150, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'industry', }, variant: 'base',name:'industry', tooltip: {fieldName: 'industry'}}},

        //{ label: 'Stage',iconName:'', fieldName: 'stage',initialWidth:200, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        // { label: 'Source',iconName:'', iconSize:'medium',initialWidth:200, fieldName: 'sourceUrl', type: 'url', cellAttributes: { alignment: 'celeftter'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'source', }, variant: 'base',name:'call', tooltip: {fieldName: 'source'}} },

        { label: 'Last Interaction Note',iconName:'',type:'button',fieldName: 'LastInteractionNote', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'LastInteractionNote', }, variant: 'base',name:'detail', tooltip: {fieldName: 'LastInteractionNote'}, title: { fieldName: 'LastInteractionNote' }},cellAttributes:{ class: 'text-black-clr'} }, 

        { label: 'Edit',iconName:'utility:new_direct_message', fieldName: 'eamilUrl', initialWidth:60, type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'editIcon'},label: {fieldName: 'eamil', }, variant: 'base',name:'edit', tooltip: {fieldName: 'eamil'}} } , 

        { label: 'Meetings',iconName:'utility:event',initialWidth:60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'MeetingsCallsIcon'},disabled: {fieldName: 'taskIconDisabled'},label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'callmeeting', tooltip: {fieldName: 'MeetingsCalls'}} },

        { label: '#Tasks',iconName:'utility:task', initialWidth: 60, iconSize:'medium', fieldName: 'taskUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'task', }, variant: 'base',name:'calls', tooltip: {fieldName: 'task'}} },

        { label: 'Docs',iconName:'utility:attach',initialWidth:60,  fieldName: 'eamil', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'attachmentIcon'},disabled: {fieldName: 'docIconDisabled'},label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} }       
    ];

    data3 = [
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Globo', tier:'1', industry:'Technology', LastInteractionNote: 'Met with their senior executive team at Globo’s offices in Chicago. Stacey told us that they will be looking for external investors to capitalize on the company’s strong growth the past couple of years. Interestingly they had thought about a sale in 2017 and also had spoken with a couple of banks (she declined to share their names)', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Fortunet', tier:'1', industry:'Technology', LastInteractionNote: 'Had a call with Kevin, their CEO. We have been in conversation with Fortunet for several years now and Kevin was open to this discussion.\n\nHe mentioned that they may look to raise some capital next year. Historically the company had focused on growing organically. However, that strategy has now changed and this push is coming from their board. They want to acquire complementary companies that allow them to expand their service offerings. Kevin agreed to share more details after their next board meeting ', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',id:'blueIcon'},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'InMed Group', tier:'1', industry:'Healthcare', LastInteractionNote: 'Call with Andrew, their CRO. I pressed him on getting a meeting with John, their CEO, but Andrew felt that the timing is still not right. We need to figure out another connection to InMed as I don’t think Andrew is our best bet. He agreed to connect again next quarter', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com'},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Mibetec', tier:'2', industry:'Healthcare', LastInteractionNote: 'Presented our background and credentials to the management team. They were obviously keen to understand our knowledge and relationships in the Healthcare sector. We had a detailed discussion on our strategy to manage the financial sponsor relationships, especially with the portfolio companies', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Pixi', tier:'2', industry:'Consumer & Retail', LastInteractionNote: '', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',id:'redIcon'},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Fleishman Hillard', tier:'2', industry:'Media & Telecom', LastInteractionNote: 'Met with Julian, their CFO. He had responded to my end of year market view email and mentioned that he’d like to have an introductory chat. Julian has recently joined Fleishman Hillard and one of his mandates is to restructure their financial situation. He was keen to understand our expertise in debt raise and trends we have been seeing in the market. This was our first conversation and a relationships we will need to keep warm', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'PGW Auto Glass', tier:'2', industry:'Industrials', LastInteractionNote: 'Had a call with Lisa, the executive assistant for Jenny. Lisa mentioned that Jenny is on vacation next week and then will be busy with board meetings. She suggested we try for something next quarter. Looks like a dead end going through Lisa', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'',docIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Ormco', tier:'2', industry:'Technology', LastInteractionNote: 'Met with Tim as a follow up to our last introductory call. He had James Black, his CTO, also join the meeting. I went over the services we provide and how we typically engage with firms like Ormco. We spoke about the Senture sale and they had questions on how we ran the process. It was more of a getting-to-know-each-other session. They have done an equity raise last year so I anticipate that the next one will be in another 1-2 years', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'',docIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Kearney Company', tier:'2', industry:'Industrials', LastInteractionNote: '', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com'},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Avon Bearings', tier:'3', industry:'Industrials', LastInteractionNote: 'Phone conversation with Jeremy Stahl, VP Marketing at Avon. We were introduced via email by Erin Gruber. Jeremy is a veteran at Avon and has played multiple roles before taking up this position in 2021. Jeremy had heard about us from Erin before. We exchanged basic backgrounds about our respective firms. Most of the information we shared was not news to us. However, he did mention that there is a lot of board activism going on and to expect some management changes in the next 6 months', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'',docIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Careport', tier:'3', industry:'Healthcare', LastInteractionNote: 'Had a call scheduled with Martha Walsh. We had just started our discussion when she got pulled into some urgent internal meeting. We agreed to reschedule for next month', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'',docIconDisabled:''},
              
    ];

    handleContactRow(event){
        if(event.detail.action.name==='pdf') {
            this.baseURL = window.location.origin + this.standardClpDoc_file; 
            window.open(this.baseURL, '_blank');
        }
        if(event.detail.action.name==='detail') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal-New');
            objChild.openModal_leads();
        }

        if(event.detail.action.name==='edit') {
            const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-pop-Pipeline');
            objChild.openModal('','leads');
        }
        if(event.detail.action.name==='callmeeting'){
            const objChild = this.template.querySelector('c-view-Carousal-New');
            //alert(JSON.stringify(event.detail.row));
             if(event.detail.row.id == 'blueIcon'){
                objChild.openModal("Follow Up Meeting","03/01/2024","Follow Up Meeting","Robert Lozano");
            }
            else if(event.detail.row.id == 'redIcon'){
                objChild.openModal("Catch Up Call","01/04/2024","Catch Up Call","Christine Wilkinson");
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
        .viewallScreenDatatable .slds-table tr:nth-child(5) td:nth-child(8) .slds-button .slds-button__icon, .viewallScreenDatatable .slds-table tr:nth-child(9) td:nth-child(8) .slds-button .slds-button__icon{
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