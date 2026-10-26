import { LightningElement,track } from 'lwc';
import pdfPipelineDatatable from '@salesforce/resourceUrl/pdfPipelineDatatable';
import dealPipelinePdf from '@salesforce/resourceUrl/dealPipelinePdf';
import { NavigationMixin } from 'lightning/navigation';

export default class PipelineDatatable extends NavigationMixin(LightningElement) {
    standardClpDoc_file = pdfPipelineDatatable; 
    standardDealPipeline_file = dealPipelinePdf;
    @track data3 =[];
    redirecttopageDeal(){
        this.baseURL = window.location.origin + this.standardDealPipeline_file; 
        window.open(this.baseURL);
    }
    redirecttopage(){
        this.baseURL = window.location.origin + this.standardClpDoc_file; 
        window.open(this.baseURL);
    }
    today = new Date();

    //dateMeeting = new Date(this.today.setDate(this.today.getDate() + 3));
    

    padTo2Digits(num) {
        return num.toString().padStart(2, '0');
      }
      
      formatDate(date) {
        return [          
          this.padTo2Digits(date.getMonth() + 1),
          this.padTo2Digits(date.getDate() + 3),
          date.getFullYear(),
        ].join('/');
      }

      dateMeeting = this.formatDate(new Date());

    columns3 = [
        { label: 'Company',fixedWidth:160,fieldName: 'CompanyReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'CompanyReferences', }, target: '_self', tooltip: {fieldName: 'CompanyReferences'}}},

        { type: 'button',fixedWidth: 40, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'pdfIcon'}, variant: 'base', name:'pdf', title: 'PDF'}},

        { type: 'button',initialWidth: 30, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'infoIcon'}, variant: 'base', name:'info', title: 'Information'}},

        { label: 'Stage',iconName:'', fieldName: 'stage',initialWidth:200, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Source',iconName:'', iconSize:'medium',initialWidth:200, fieldName: 'sourceUrl', type: 'url', cellAttributes: { alignment: 'celeftter'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'source', }, variant: 'base',name:'call', tooltip: {fieldName: 'source'}} },

        { label: 'Last Interaction Note',iconName:'',type:'button',fieldName: 'LastInteractionNote', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'LastInteractionNote', }, variant: 'base',name:'detail', tooltip: {fieldName: 'LastInteractionNote'}, title: { fieldName: 'LastInteractionNote' }},cellAttributes:{ class: 'text-black-clr'} }, 

        { label: 'Edit',iconName:'utility:new_direct_message', fieldName: 'eamilUrl', initialWidth:60, type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'editIcon'},label: {fieldName: 'eamil', }, variant: 'base',name:'edit', tooltip: {fieldName: 'eamil'}} } , 

        { label: 'Meetings',iconName:'utility:event',initialWidth:60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'MeetingsCallsIcon'},disabled: {fieldName: 'taskIconDisabled'},label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'callmeeting', tooltip: {fieldName: 'MeetingsCalls'}} },

        { label: '#Tasks',iconName:'utility:task', initialWidth: 60, iconSize:'medium', fieldName: 'taskUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'task', }, variant: 'base',name:'calls', tooltip: {fieldName: 'task'}} },

        { label: 'Docs',iconName:'utility:attach',initialWidth:60,  fieldName: 'eamil', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'attachmentIcon'},disabled: {fieldName: 'docIconDisabled'},label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} }       
    ];

    columns2 = [
        { type: 'button',fixedWidth: 40, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'pdfIcon'}, variant: 'base', name:'pdf', title: 'PDF'}},

        { type: 'button',fixedWidth: 30, hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'infoIcon'}, variant: 'base', name:'info', title: 'Information'}},

        { label: 'Company',initialWidth:100,fieldName: 'CompanyReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'CompanyReferences', }, target: '_self', tooltip: {fieldName: 'CompanyReferences'}}},

        { label: 'Stage',iconName:'', fieldName: 'stage',initialWidth:100, type: 'text', cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Source',iconName:'', iconSize:'medium',initialWidth:100, fieldName: 'sourceUrl', type: 'url', cellAttributes: { alignment: 'celeftter'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'source', }, variant: 'base',name:'call', tooltip: {fieldName: 'source'}} },

        { label: 'Last Interaction Note',iconName:'',type:'button',fieldName: 'LastInteractionNote',  cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'LastInteractionNote', }, variant: 'base',name:'detail', tooltip: {fieldName: 'LastInteractionNote'}, title: { fieldName: 'LastInteractionNote' }},cellAttributes:{ class: 'text-black-clr'} }, 

        // { label: 'NTM',iconName:'', fieldName: 'ntm',type: 'text',initialWidth:80, cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'ntm', }, variant: 'base',name:'ntm', tooltip: {fieldName: 'ntm'}}},
        // { label: 'Priority',iconName:'', fieldName: 'priority',type: 'text', initialWidth:80,  cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'priority', }, variant: 'base',name:'priority', tooltip: {fieldName: 'priority'}}},
        // { label: 'Tier',iconName:'', fieldName: 'tier',type: 'text', initialWidth:80,  cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'detieral', }, variant: 'base',name:'tier', tooltip: {fieldName: 'tier'}}},
        // { label: 'Segment',iconName:'', fieldName: 'segment', type: 'text', initialWidth:80,  cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'segment', }, variant: 'base',name:'segment', tooltip: {fieldName: 'segment'}}},
        // { label: 'Revenue',iconName:'', fieldName: 'revenue',type: 'text', initialWidth:80,  cellAttributes: { alignment: 'left' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'revenue', }, variant: 'base',name:'revenue', tooltip: {fieldName: 'revenue'}}},

        { label: 'Edit',iconName:'utility:new_direct_message', fieldName: 'eamilUrl', initialWidth:60, type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'editIcon'},label: {fieldName: 'eamil', }, variant: 'base',name:'edit', tooltip: {fieldName: 'eamil'}} } , 

        { label: 'Meetings',iconName:'utility:event',initialWidth:60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'MeetingsCallsIcon'},disabled: {fieldName: 'taskIconDisabled'},label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'callmeeting', tooltip: {fieldName: 'MeetingsCalls'}} },

        { label: '#Tasks',iconName:'utility:task', initialWidth: 60, iconSize:'medium', fieldName: 'taskUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'task', }, variant: 'base',name:'calls', tooltip: {fieldName: 'task'}} },

        //{ label: 'Docs',iconName:'utility:attach',initialWidth:60,  fieldName: 'eamil', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {iconName: { fieldName: 'attachmentIcon'},disabled: {fieldName: 'docIconDisabled'},label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} }       
    ];

    data3 = [
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Adapt Ideations',LastInteractionNote: 'Julian presented the proposed terms and conditions of the investment, including equity ownership, board representation, and exit strategies.\n There was a discussion on specific terms negotiated between the investors and the company. Considered the exit strategy, such as potential exit scenarios (e.g., acquisition, IPO) and investor rights in those scenarios', ntm:'M', priority:'L', tier:'3', segment:'HVAC',revenue:'8.9', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Closing',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:''},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Dataiku',pdfIcon: 'doctype:pdf',stage:'Due Diligence',source: 'Robert W. Baird & Co',LastInteractionNote: 'Had a meeting with the banking team to go over the due diligence process that will be followed. We mentioned conducting background checks on the management team and assessing market risks in addition to the review of the company\'s legal documents, contracts, and intellectual property. Adam mentioned they will follow up with us with a specific timeline for the due diligence process. Considered the exit strategy, such as potential exit scenarios (e.g., acquisition, IPO) and investor rights in those scenarios', ntm:'M',priority:'L', tier:'1', segment:'HVAC',revenue:'60', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info', id:'blueIcon',taskIconDisabled:''},

        { CompanyReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/navpeII__Pipeline__c/a0F8c00000jfUxmEAE/view',CompanyReferences:'Senture',pdfIcon: 'doctype:pdf',stage:'LOI',source: 'Houlihan Lokey',sourceUrl:'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view',LastInteractionNote: 'Met with the HL team to discuss the Senture deal. We had several points as a follow up to our meeting with the Senture management team. \n Management Team: Chris mentioned that he discussed our concerns about the lack of relevant experience with Stacey. She acknowledged the issue but also mentioned that the board is actively looking to hire some senior executives. They expect to close on some of these positions next month. For us this is still an issue that we will need to keep an eye on \n Competition: Chris said that although Senture\n ’s flagship product has not yet had market success, the reason has more to do with a lack of sales and marketing prowess. This is the main area where they need help.\n Costs: They will follow up on this one next week. ', ntm:'M', priority:'L', tier:'1', segment:'HVAC',revenue:'228.9', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'3',attachmentIcon:'utility:attach',infoIcon:'utility:info',id:'blueIcon'},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'IntelAgree',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Guggenheim Partners',LastInteractionNote: 'Margaret presented the investment proposal, including the amount of funding sought and the intended use of funds. Discussed the company\'s valuation and the equity offered to investors in return for the investment. Clarified the timeline for the investment round, including the opening and closing dates. Mark agreed to compile a list of specific diligence questions and share them with the company by the end of the month',editIcon:'utility:new_direct_message',ntm:'M', priority:'L', tier:'1', segment:'HVAC',revenue:'32.81', MeetingsCallsIcon:'utility:event',task:'3',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'',infoIcon:'utility:info',},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Luminoso',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Lazard',LastInteractionNote: '', ntm:'M', priority:'L', tier:'3', segment:'HVAC',revenue:'148', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info', id:'redIcon'},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Aporia',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'William Blair & Co',LastInteractionNote: 'Discussed recent management changes at Boral, and the potential impact on M&A strategy. Jane mentioned that Boral has been approached by potential buyers in the past, but no deal has materialized. Robert expressed interest in exploring a potential acquisition of Boral and requested more information on the company\'s financials and growth prospects.\n Jane said the next step will be to set up a call with Mafco\’s management team and facilitate an introduction for Robert. Robert requested that William Blair provide an initial valuation range for Boral based on current market conditions ',ntm:'M', priority:'M', tier:'2', segment:'HVAC',revenue:'13.58',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'4',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',infoIcon:'utility:info',id:'blueIcon'},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Sunnova Energy Corporation',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Houlihan Lokey',LastInteractionNote: 'Tim discussed the company\'s core products/services and target market. He also highlighted recent milestones and achievements. James presented the company\'s current financial statements, including revenue, expenses, and cash flow. Discussed revenue growth projections and key financial metrics.', ntm:'M', priority:'M', tier:'3', segment:'HVAC',revenue:'16.38', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info',id:'blueIcon', taskIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Avangrid Renewables, LLC',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Houlihan Lokey',LastInteractionNote: 'Tim discussed the company\'s core products/services and target market. He also highlighted recent milestones and achievements. James presented the company\'s current financial statements, including revenue, expenses, and cash flow. Discussed revenue growth projections and key financial metrics.', ntm:'M', priority:'M', tier:'2', segment:'HVAC',revenue:'367', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info',id:'blueIcon', taskIconDisabled:''},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Cypress Creek Renewables',LastInteractionNote: 'Julian presented the proposed terms and conditions of the investment, including equity ownership, board representation, and exit strategies.\n There was a discussion on specific terms negotiated between the investors and the company. Considered the exit strategy, such as potential exit scenarios (e.g., acquisition, IPO) and investor rights in those scenarios', ntm:'M', priority:'L', tier:'3', segment:'HVAC',revenue:'8.9', pdfIcon: 'doctype:pdf',infoIcon:'utility:info',stage:'Closing',source: 'William Blair & Co',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:''},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'SunPower Corporation',pdfIcon: 'doctype:pdf',stage:'Due Diligence',source: 'Robert W. Baird & Co',LastInteractionNote: 'Had a meeting with the banking team to go over the due diligence process that will be followed. We mentioned conducting background checks on the management team and assessing market risks in addition to the review of the company\'s legal documents, contracts, and intellectual property. Adam mentioned they will follow up with us with a specific timeline for the due diligence process. Considered the exit strategy, such as potential exit scenarios (e.g., acquisition, IPO) and investor rights in those scenarios', ntm:'M',priority:'L', tier:'1', segment:'HVAC',revenue:'60', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'0',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info', id:'blueIcon',taskIconDisabled:''},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'ORSNN',pdfIcon: 'doctype:pdf',stage:'LOI',source: 'Houlihan Lokey',sourceUrl:'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view',LastInteractionNote: 'Met with the HL team to discuss the Senture deal. We had several points as a follow up to our meeting with the Senture management team. \n Management Team: Chris mentioned that he discussed our concerns about the lack of relevant experience with Stacey. She acknowledged the issue but also mentioned that the board is actively looking to hire some senior executives. They expect to close on some of these positions next month. For us this is still an issue that we will need to keep an eye on \n Competition: Chris said that although Senture\n ’s flagship product has not yet had market success, the reason has more to do with a lack of sales and marketing prowess. This is the main area where they need help.\n Costs: They will follow up on this one next week. ', ntm:'M', priority:'L', tier:'1', segment:'HVAC',revenue:'228.9', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'3',attachmentIcon:'utility:attach',infoIcon:'utility:info',id:'blueIcon'},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Enel Green Power North America, Inc.',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Guggenheim Partners',LastInteractionNote: 'Margaret presented the investment proposal, including the amount of funding sought and the intended use of funds. Discussed the company\'s valuation and the equity offered to investors in return for the investment. Clarified the timeline for the investment round, including the opening and closing dates. Mark agreed to compile a list of specific diligence questions and share them with the company by the end of the month',editIcon:'utility:new_direct_message',ntm:'M', priority:'L', tier:'1', segment:'HVAC',revenue:'32.81', MeetingsCallsIcon:'utility:event',task:'3',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',taskIconDisabled:'',infoIcon:'utility:info',},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'EDP Renewables North America LLC',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Lazard',LastInteractionNote: '', ntm:'M', priority:'L', tier:'3', segment:'HVAC',revenue:'148', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'2',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info', id:'redIcon'},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Clearway Energy Group',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'William Blair & Co',LastInteractionNote: 'Discussed recent management changes at Boral, and the potential impact on M&A strategy. Jane mentioned that Boral has been approached by potential buyers in the past, but no deal has materialized. Robert expressed interest in exploring a potential acquisition of Boral and requested more information on the company\'s financials and growth prospects.\n Jane said the next step will be to set up a call with Mafco\’s management team and facilitate an introduction for Robert. Robert requested that William Blair provide an initial valuation range for Boral based on current market conditions ',ntm:'M', priority:'M', tier:'2', segment:'HVAC',revenue:'13.58',editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'4',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',infoIcon:'utility:info',id:'blueIcon'},

        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Mosaic',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Houlihan Lokey',LastInteractionNote: 'Tim discussed the company\'s core products/services and target market. He also highlighted recent milestones and achievements. James presented the company\'s current financial statements, including revenue, expenses, and cash flow. Discussed revenue growth projections and key financial metrics.', ntm:'M', priority:'M', tier:'3', segment:'HVAC',revenue:'16.38', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info',id:'blueIcon', taskIconDisabled:''},
        { CompanyReferencesUrl: 'www.google.com',CompanyReferences:'Pattern Energy Group Inc.',pdfIcon: 'doctype:pdf',stage:'IOI',source: 'Houlihan Lokey',LastInteractionNote: 'Tim discussed the company\'s core products/services and target market. He also highlighted recent milestones and achievements. James presented the company\'s current financial statements, including revenue, expenses, and cash flow. Discussed revenue growth projections and key financial metrics.', ntm:'M', priority:'M', tier:'2', segment:'HVAC',revenue:'367', editIcon:'utility:new_direct_message',MeetingsCallsIcon:'utility:event',task:'1',attachmentIcon:'utility:attach',sourceUrl:'www.google.com',docIconDisabled:'',infoIcon:'utility:info',id:'blueIcon', taskIconDisabled:''}

    ];
    handleContactRow(event){
        if(event.detail.action.name==='pdf') {
            this.baseURL = window.location.origin + this.standardClpDoc_file; 
            window.open(this.baseURL, '_blank');
        }
        if(event.detail.action.name==='detail') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal-New');
            objChild.openModal();
        }
        if(event.detail.action.name==='edit') {
            const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-pop-Pipeline');
            objChild.openModal();
        }
        if(event.detail.action.name==='callmeeting'){
            const objChild = this.template.querySelector('c-view-Carousal-New');
            if(event.detail.row.id=='blueIcon'){
                objChild.openModal("Meeting with Houlihan Lokey",this.dateMeeting,"Meeting with Houlihan Lokey");
            }
            else if(event.detail.row.id=='redIcon'){
                objChild.openModal("Management Meeting: Rosboro","09/25/2023","");
            }
           
        }
        if(event.detail.action.name==='info'){
            const objChild = this.template.querySelector('c-info-Popup');
            objChild.openModal();
        }
        if(event.detail.action.name==='email'){
            const objChild = this.template.querySelector('c-file-Popup-Pipeline');
            objChild.openModal();
        }
        if(event.detail.action.name==='calls'){
                
                // var compDefinition = {           
                //     componentDef: "c:viewAllPopupScreenpipeline",
                //     attributes: {
                //         propertyValue: "100",
                //         recordId:this.recordId,
                //         interaction:true,
                //     }            
                    
                // };  
                // var encodedCompDef = btoa(JSON.stringify(compDefinition));
                // this[NavigationMixin.Navigate]({
                //     type: 'standard__webPage',
                //     attributes: {
                //         url: '/one/one.app#' + encodedCompDef
                //     }
                // });

                this[NavigationMixin.Navigate]({
                    type: 'standard__recordPage',
                    attributes: {
                        recordId: '00O8c00000DRTDJEA5',
                        objectApiName: 'Report',
                        actionName: 'view'
                    },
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
        showTootil_hide_slds_truncate.innerText = '.viewallScreenDatatable table tr th:nth-last-child(-n+3) .slds-th__action span.slds-truncate{display: none}';    
        butnText.innerText = `.viewallScreenDatatable .slds-button {
            text-align: left;
            height: 3em;
            line-height: 1.5em;
            display: block;
            overflow: hidden;
           
        }
        .viewallScreenDatatable tbody tr th span.slds-grid.slds-grid_align-spread{
            justify-content: end;
        }
        .viewallScreenDatatable .slds-table tr th .slds-button .slds-button__icon [fill|="#8E030F"]{
            fill: #f40f02;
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
            height: 3em;
            line-height: 1.5em;
            display: block;
            overflow: hidden;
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
        .viewallScreenDatatable .slds-table tr:nth-child(5) td:nth-child(8) .slds-button .slds-button__icon{
            fill: #ff0000;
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