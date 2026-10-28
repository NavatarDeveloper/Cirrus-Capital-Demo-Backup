import { api, LightningElement, track } from 'lwc';
import * as CITADEL from 'c/jpmcCitadelData';
import * as EXODUS from 'c/cirrusExodusPointData';
export default class ContactDeallistPopup extends LightningElement {

    @api recordId;
    @api timeRefname = '';
    headerNameText = 'Deals With Danny Gross';

    connectedCallback(){
        if (this.recordId == EXODUS.EXODUS_ID) {
            // ExodusPoint (CD-230): no deals
            this.headerNameText = 'Deals With ' + decodeURIComponent(this.timeRefname || 'Mark Ellison');
            this.data = [];
            return;
        }
        if (this.recordId == CITADEL.CITADEL_ID && this.timeRefname && CITADEL.contactDealRows(decodeURIComponent(this.timeRefname))) {
            // JPMC v1q: Deals With <contact>; source firm/contact show names, links come from the url fields
            const name = decodeURIComponent(this.timeRefname);
            this.headerNameText = 'Deals With ' + name;
            this.data = CITADEL.contactDealRows(name);
            this.columns = this.columns.map(c => c.fieldName === 'Sourcefirm' || c.fieldName === 'Sourcecontact'
                ? Object.assign({}, c, {typeAttributes: {label: {fieldName: c.fieldName + 'Name'}, tooltip: {fieldName: c.fieldName + 'Name'}}})
                : c);
            return;
        }
        if(this.recordId == '0018c00002q9yZTAAY'){
            this.headingText = 'Fundraisings with Margot Wirth';
            this.data = [
                {dealName: 'Cirrus IR Fund IV - Allianz', compName: 'Cirrus IR Find IV',  stageName: 'Data Room Access', investmentAmount: '$10,000,000', dateName: '05/20/2022'},
                {dealName: 'Cirrus IR Fund III - Allianz', dealUrl: 'www.google.com', compName: 'Cirrus IR Find III',  stageName: 'Committed', investmentAmount: '$15,000,000', dateName: '04/15/2019'},
                
                
            ];
            this.columns = [
                {label: 'Fundraising',  fieldName: 'dealName',  type: 'button',  hideDefaultActions: true, sortable: false,  typeAttributes: {
                label: { fieldName: 'dealName'}, variant: 'base', name:'call', tooltip: { fieldName: 'dealName' }}},
        
                { label: 'Fund', fieldName: 'compName', type: 'text', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'compName', },  variant: 'base',name:'call', tooltip: {fieldName: 'compName'}}},
        
                { label: 'Stage', fieldName: 'stageName', type: 'text', hideDefaultActions: true, sortable: false},
        
                { label: 'Investment Amount', fieldName: 'investmentAmount',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'investmentAmount' }, target: '_blank',variant: 'base',name:'status', tooltip: { fieldName: 'investmentAmount' }, title: { fieldName: 'investmentAmount' }},cellAttributes:{ class: 'text-black detail-text'}},
        
                { label: 'Date', fieldName: 'dateName', type: 'text', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'dateName', },   tooltip: {fieldName: 'dateName'}}},
          
            ];
        }
        if(this.recordId=='0018c00002KHLpBAAX'){
           this.headerNameText = 'Deals With Chris Powers';

           this.data = [
                    {dealName: 'Project Fridays', dealUrl: 'www.google.com', compName: 'Project Fridays', compUrl: 'www.google.com', status: 'Declined', date: '08/08/2022', Sourcefirm: 'Houlihan Lokey',Sourcecontact:'Chris Powers' },
                    {dealName: 'Project Rosario', dealUrl: 'www.google.com', compName: 'Brillio', compUrl: 'www.google.com',  status: 'Declined', date: '08/01/2022' ,Sourcefirm: 'Houlihan Lokey',Sourcecontact:'Chris Powers' },
                    {dealName: 'Project Radial', dealUrl: 'www.google.com', compName: 'Sumo Logic', compUrl: 'www.google.com',  status: 'Declined', date: '05/20/2020', Sourcefirm: 'Houlihan Lokey',Sourcecontact:'Chris Powers' },
                    {dealName: 'Project Lexus', dealUrl: 'www.google.com', compName: 'Armetica', compUrl: 'www.google.com',  status: 'Closed', date: '01/20/2020', Sourcefirm: 'William Blair & Company',Sourcecontact:'Chris Powers' },
                    {dealName: 'Project Steam', dealUrl: 'www.google.com', compName: 'AutoLoco', compUrl: 'www.google.com',  status: 'Declined', date: '08/15/2019', Sourcefirm: 'William Blair & Company',Sourcecontact:'Chris Powers' },
                    
                    
                ];
        }
   } 

    data = [
        {dealName: 'Project Cue', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com', status: 'Closed', date: '04/13/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Nexus', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com',  status: 'NDA', date: '04/02/2022' ,Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Alpha', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com',  status: 'Declined', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Nexus', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com',  status: 'LOI', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Alpha', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com',  status: 'NDA', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Nexus', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com',  status: 'Declined', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Alpha', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com',  status: 'LOI', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Nexus', dealUrl: 'www.google.com', compName: 'Project Cue', compUrl: 'www.google.com',  status: 'NDA', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'Declined', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'LOI', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'NDA', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'Declined', date: '04/02/2022', Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'LOI', date: '04/02/2022',Sourcefirm: 'Project Nexus',Sourcecontact:'Project Nexus' },
        
    ];
    columns = [
        {label: 'Deal',  fieldName: 'dealUrl',  type: 'url',  hideDefaultActions: true, sortable: false,  typeAttributes: {
        label: { fieldName: 'dealName'}, variant: 'base', name:'call', tooltip: { fieldName: 'dealName' }}},

        { label: 'Company', fieldName: 'compUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'compName', },  variant: 'base',name:'call', tooltip: {fieldName: 'compName'}}},

        { label: 'Date Received', fieldName: 'date', initialWidth:145, type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Status', fieldName: 'status',initialWidth: 145,hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base',name:'status', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black detail-text'}},

        { label: 'Source Firm', fieldName: 'Sourcefirm', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'Sourcefirm', },   tooltip: {fieldName: 'Sourcefirm'}}},

        { label: 'Source Contact', fieldName: 'Sourcecontact', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'Sourcecontact', },   tooltip: {fieldName: 'Sourcecontact'}}},

        
    ];

    // @track isModalOpen = false;
    // @api
    // openModal() {
    //     // to open modal set isModalOpen tarck value as true
    //     this.isModalOpen = true;
    //     setTimeout(() => {
    //         let sectmodal = this.template.querySelector(".slds-modal");
    //         let bodyClose = sectmodal.closest('body');
    //         bodyClose.style.overflow = "hidden";
    //         console.log(bodyClose,'bodyClose');
    //     }, 200);
    // }
    
    // closeModal() {
    //     // to close modal set isModalOpen tarck value as false
    //     this.isModalOpen = false;
    //     let sectmodal = this.template.querySelector(".slds-modal");
    //     let bodyClose = sectmodal.closest('body');
    //     bodyClose.style.overflow = "auto";
    //     console.log(bodyClose,'bodyClose');
    // }

    renderedCallback(){
        let DealDataTableBox = document.createElement('style');
        DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{height:40px;}'; 
        this.template.querySelector('lightning-datatable')?.appendChild(DealDataTableBox); 
        const style = document.createElement('style');
        style.innerText = `.contact-deallist .slds-truncate {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            -webkit-line-clamp: 1;
            white-space: pre-line;
            word-wrap: break-word;
            hyphens: auto;
            max-width: 100%;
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
        .contact-deallist .slds-button {
            text-align: left;
            line-height: 18px;
        }
        
        .contact-deallist td {
            height: 41px;
        }
      
        .contact-deallist .slds-button:active{
            border:none;
        }
        .slds-has-focus.slds-is-resizable .slds-th__action,
        .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .slds-is-resizable .slds-th__action:focus,
        .slds-is-resizable .slds-th__action:focus:hover,
        .slds-table th:focus,
        .slds-table th.slds-has-focus,
        .slds-table [role="gridcell"]:focus,
        .slds-table [role="gridcell"].slds-has-focus,
        .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
          box-shadow: none !important;
        } 
        .slds-th__action:focus, .slds-th__action:hover,
        .slds-table tr:hover{
          box-shadow: none !important;
        } 
        .slds-th__action{
            background: #f3f3f3 !important;
        }
        .slds-table:not(.slds-no-row-hover) tbody tr:hover>th{
            background: none !important;
        }
        .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }
        .slds-button:focus{
            box-shadow: none;
        }
        .detail-text button.slds-button{
            cursor:text;
        }
        `;
        this.template.querySelector('.main-Container-contactdeallist').appendChild(style);
        // end----------------
    }
     // jagriti -10nov-17:32
}