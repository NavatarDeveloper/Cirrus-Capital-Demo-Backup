import { LightningElement,track,api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
export default class AllThemes_HF extends NavigationMixin(LightningElement) {
    newThemePop = false;
    newThemeNoPop = false;
    newThemeYesPop = false;
    @track isModalOpenuser = false;
    headerText='';
    @api
     openModal() {
         // to open modal set isModalOpenuser tarck value as true
        this.isModalOpenuser = true;
     }
     closeModal() {
         // to close modal set isModalOpenuser tarck value as false
        this.isModalOpenuser = false;
     }
     erroemsg(){
        //alert("dropdown code take from phase 1, after implementation remove placeholder text");
     }
    data = [
        {  nameName: 'Renewables Energy', Details: 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds. This place is to centralize our business development efforts, find investors, and track experts.', datecreated: '30/12/2023', createdby:'Robert Lozano',team: 'Christine Wilkinson, Robert Lozano, Lauren Murphy'},
        {  nameName: 'Top AAA Credit Products', Details: 'This theme was created for us to have a single view of all the AAA credit products and all the parties involved in them', datecreated: '30/12/2023', createdby:'Robert Lozano',team: 'Eric Davidson, Timothy Strange, Lauren Walker'},
        
        {  nameName: 'ESG – Energy', Details: 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds. This place is to centralize our business development efforts, find investors, and track experts.', datecreated: '10/03/2022', createdby:'Robert Lozano',team: 'Christine Wilkinson, Robert Lozano, Michele Chandler'},
        {  nameName: 'Payroll & Benefits Deals - $25 to $100mn', Details: 'The Payroll & Benefits sector is responsible for overseeing and managing a company’s compensation procedures, ensuring accuracy and timeliness.\n\nTheme that contains all early stage opportunities, all deals, companies, intermediaries, and clips involved in deal size $250 to $500mn', datecreated: '20/01/2023', createdby:'Michele Chandler',team: 'Christine Wilkinson, Robert Lozano, Michele Chandler'},
        {  nameName: 'Northeast Region', Details: 'Mangement overview for all activities in the Northeast US.\n\nHas all the interactions, companies, intermediaries, bankers, experts, deals, and clips needed by the management team when assessing the current state of activities.\n\nNortheast Region: This region includes 11 states and the District of Columbia, including Maine, Vermont, New Hampshire, Massachusetts, Rhode Island, Connecticut, New York, New Jersey, Pennsylvania, Maryland, and Delaware. The Northeast Region has a diverse economy that includes finance, education, healthcare, biotechnology, and manufacturing.', datecreated: '26/12/2022', createdby:'Christine Wilkinson',team: 'Mark Stanley, Lauren Murphy, Leonardo Meza, Richard Fisher'},
        {  nameName: 'Senture - Early Look', Details: 'Senture is making waves in the tech market with ground breaking technology and we\'re hearing that they\'re preparing to be on the market soon.\n\nWe need to organise ourselves to ensure that we\'re in the best possible position to buy the company by collating our market intelligcen by collecting all their major vendor and suppliers, competitors, investment banks and bankers, experts and clips.', datecreated: '14/10/2022', createdby:'Richard Fisher',team: 'Mark Stanley, Lauren Murphy'},
        {  nameName: 'Top 100 investment banks holiday greetings list', Details: 'Top 100 investment banks firms for holiday greetings.', datecreated: '14/10/2022', createdby:'Michele Chandler',team: ''},
        {  nameName: 'OTC Event', Details: 'This Theme is to keep track of anyone who may be interested in the OTC event', datecreated: '04/05/2023', createdby:'Michele Chandler',team: 'Robert Lozano, Christine Wilkinson'},
        {  nameName: 'Region Insights – Asia', Details: 'Overview of all our relationships, conversations, deal activity, and intelligence in the Asian market', datecreated: '05/15/2023', createdby:'Robert Lozano',team: 'Christine Wilkinson'},
        {  nameName: 'Midwest Region', Details: 'Mangement overview for all activities in the Midwest US.\n\nHas all the interactions, companies, intermediaries, bankers, experts, deals, and clips needed by the management team when assessing the current state of activities.\n\nMidwest Region: This region includes 12 states, including Ohio, Indiana, Illinois, Michigan, Wisconsin, Minnesota, Iowa, Missouri, North Dakota, South Dakota, Nebraska, and Kansas. The Midwest Region has a strong agricultural sector, as well as manufacturing, transportation, and healthcare industries.', datecreated: '26/08/2022', createdby:'Christine Wilkinson',team: 'Christine Wilkinson '},
        {  nameName: 'Tech-Enabled Services Co-Investment Opportunities', Details: 'Overview of all activities related to co-investment opportunities for the Tech-Enabled Services market. This includes all investors, consultants, companies, products and opportunities being pursued', datecreated: '08/08/2022', createdby:'Christine Wilkinson',team: 'Robert Lorenzo, Christine Wilkinson '},
        {  nameName: 'TMJ – Early Look', Details: 'TMJ is making waves in the tech market with ground breaking technology and we\'re hearing that they\'re preparing to be on the market soon.\n\nWe need to organise ourselves to ensure that we\'re in the best possible position to buy the company by collating our market intelligcen by collecting all their major vendor and suppliers, competitors, investment banks and bankers, experts and clips.', datecreated: '21/07/2022', createdby:'Christine Wilkinson',team: 'Christine Wilkinson, Richard Fisher'},
        {  nameName: 'West Region', Details: 'Mangement overview for all activities in the West US.\n\nHas all the interactions, companies, intermediaries, bankers, experts, deals, and clips needed by the management team when assessing the current state of activities.\n\nWest Region: This region includes 13 states, including Montana, Wyoming, Colorado, New Mexico, Idaho, Utah, Nevada, Arizona, Washington, Oregon, California, Alaska, and Hawaii. The West Region has a diverse economy that includes technology, entertainment, tourism, agriculture, and natural resource extraction.', datecreated: '29/11/2022', createdby:'Christine Wilkinson',team: 'Robert Lorenzo, Christine Wilkinson'},
        {  nameName: 'TSD Global – Early Look', Details: 'TSD Global is making waves in the tech market with ground breaking technology and we\'re hearing that they\'re preparing to be on the market soon.\n\nWe need to organise ourselves to ensure that we\'re in the best possible position to buy the company by collating our market intelligcen by collecting all their major vendor and suppliers, competitors, investment banks and bankers, experts and clips.', datecreated: '22/11/2022', createdby:'Michele Chandler',team: 'Michele Chandler '},
        {  nameName: 'South Region', Details: 'Mangement overview for all activities in the South US.\n\nHas all the interactions, companies, intermediaries, bankers, experts, deals, and clips needed by the management team when assessing the current state of activities.\n\nSouth Region: This region includes 16 states, including Virginia, West Virginia, Kentucky, Tennessee, North Carolina, South Carolina, Georgia, Florida, Alabama, Mississippi, Arkansas, Louisiana, Oklahoma, Texas, and the two southernmost tips of Missouri and Kansas. The South Region has a diverse economy that includes healthcare, education, finance, manufacturing, and the energy sector.', datecreated: '08/09/2021', createdby:'Michele Chandler',team: 'Christine Wilkinson, Robert Lozano, Michele Chandler'},
        {  nameName: 'Payroll & Benefits Deals - $25 to $100mn', Details: 'The Payroll & Benefits sector is responsible for overseeing and managing a company’s compensation procedures, ensuring accuracy and timeliness.\n\nTheme that contains all early stage opportunities, all deals, companies, intermediaries, and clips involved in deal size $250 to $500mn', datecreated: '04/10/2021', createdby:'Robert Lorenzo',team: 'Robert Lorenzo'},
        {  nameName: 'Logistics Deals - $25 to $100mn', Details: 'Transportation sector consists of several industries including air freight and logistics, airlines, marine, road and rail, and transportation infrastructure\n\nTheme that contains all early stage opportunities, all deals, companies, intermediaries, and clips involved in deal size $500+mn', datecreated: '03/11/2021', createdby:'Michele Chandler',team: 'Mark Stanley, Lauren Murphy, Leonardo Meza, Richard Fisher'},
        {  nameName: 'Pacific Region', Details: 'Mangement overview for all activities in the Pacific US.\n\nHas all the interactions, companies, intermediaries, bankers, experts, deals, and clips needed by the management team when assessing the current state of activities.\n\nPacific Region: This region includes California, Oregon, Washington, Alaska, and Hawaii. The Pacific Region has a diverse economy that includes technology, manufacturing, healthcare, agriculture, and tourism.', datecreated: '03/02/2021', createdby:'Robert Lorenzo',team: 'Mark Stanley, Lauren Murphy'},
        {  nameName: 'Customer Experience (AI)', Details: 'After call with BPO expert and market opportunity, created space to collect CX AI focused companies.', datecreated: '24/11/2022', createdby:'Christine Wilkinson',team: 'Christine Wilkinson'},        
        {  nameName: 'Accounts Receivable Management (ARM)', Details: 'Created to consolidate all our origination efforts for ARM', datecreated: '10/03/2022', createdby:'Christine Wilkinson',team: 'Robert Lorenzo; Christine Wilkinson'},
        {  nameName: 'Legal Process Outsourcing (LPO)', Details: 'Legal Process Outsourcing sector is experiencing disruption with new entrances causing existing providers to adapt', datecreated: '20/05/2021', createdby:'Michele Chandler',team: 'Michele Chandler'},
        {  nameName: 'Procurement/Group Purchasing Organizations (GPO)', Details: 'GPO sector has been hit hard by Covid with their clients’ cutting budgets, consolidation in the market is expected within the next 9 months', datecreated: '20/05/2021', createdby:'Michele Chandler',team: 'Michele Chandler'},
        {  nameName: 'Customer Experience Management (CX)', Details: 'CX space is heating up within the Business Service Industry.', datecreated: '01/07/2019', createdby:'Robert Lorenzo',team: 'Robert Lorenzo'},
        
    ];
    columns = [
        // { label: 'Date', fieldName: 'date', type: 'text', initialWidth: 110, sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left' }},
        { label: 'Name', fieldName: 'name',initialWidth: 250,  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' }}},

        { label: 'Description', fieldName: 'Details',  type: 'text', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'Details' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Date Created', fieldName: 'datecreated',  type: 'button', initialWidth: 110,hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'datecreated' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'datecreated' }, title: { fieldName: 'datecreated' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Created By', fieldName: 'createdby',  type: 'button', hideDefaultActions: true,initialWidth: 160, sortable: false, typeAttributes: { label: { fieldName: 'createdby' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'createdby' }, title: { fieldName: 'createdby' }},cellAttributes:{ class: 'text-black'}},

        // { label: 'Team', fieldName: 'team',  type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'team' }, target: '_blank',name:'teamtag', variant: 'base', tooltip: { fieldName: 'team' }, title: { fieldName: 'team' }},cellAttributes:{ class: 'text-decor-tags text-truncate text-decor'}},
        
        { label: 'Team', fieldName: 'team', type: 'button',hideDefaultActions: true,initialWidth: 260,variant: 'base',typeAttributes: {label: {fieldName: 'team', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'team'}},cellAttributes:{ class: 'text-black'}}
    ];

    addNewTheme(){
        this.newThemePop = true;
    }
    newThemeNoPopclick(){
        this.newThemeNoPop = true;
        this.newThemePop = false;
    }
    newThemeYesPopclick(){
        this.newThemeYesPop = true;
        this.newThemePop = false;
    }
    newThemeNextPopclick(){
        // this.newThemeNoPop = true;
        this.newThemeYesPop = false;
    }
    closeNewtheme(){
        this.newThemeNoPop = false;
        this.newThemeYesPop = false;
        this.newThemePop = false;
    }
    handleRowActions(event) {
        if (event.detail.row.nameName === 'ESG – Energy') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007se6OAAQ',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        } 

        else if(event.detail.row.nameName === 'Renewables Energy') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000C01yMAAR',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }

        else if(event.detail.row.nameName === 'Top AAA Credit Products') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000Bd6TtAAJ',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }
        else if(event.detail.row.nameName === 'Tech-Enabled Services Co-Investment Opportunities') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007szbXAAQ',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }
        else if(event.detail.row.nameName === 'Top 100 investment banks holiday greetings list') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000006xKvJAAU',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }
        else if (event.detail.row.nameName === 'Payroll & Benefits Deals - $25 to $100mn') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rkt5AAA',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }
        else if (event.detail.row.nameName === 'Senture - Early Look') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rl23AAA',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }
        else if (event.detail.row.nameName === 'OTC Event') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000BnQ2LAAV',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }
        else if (event.detail.row.nameName === 'Region Insights – Asia') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000BnT8oAAF',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }
        else if(event.detail.action.name === 'teamtag') {
            this.isModalOpenuser = true;
        }
  
    }
    renderedCallback() {
        console.log(this.isRendered);
        const style = document.createElement('style');
        style.innerText = `
        .tab-ht .slds-button:active{
            border:none;
        }
        .text-black button.slds-button{
            color:#000 !important;
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
            cursor : text;
            border: none;
        }
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen .slds-is-resizable .slds-th__action:focus,
        .viewallScreen .slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen .slds-table th:focus,
        .viewallScreen .slds-table th.slds-has-focus,
        .viewallScreen .slds-table [role="gridcell"]:focus,
        .viewallScreen .slds-table [role="gridcell"].slds-has-focus,
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
          box-shadow: none !important;
        } 
        .viewallScreen .slds-th__action:focus, .slds-th__action:hover,
        .viewallScreen .slds-table tr:hover{
          box-shadow: none !important;
        } 
        .viewallScreen .slds-th__action{
            background: #f3f3f3 !important;
        }
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th{
            background: none !important;
        }
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }
        .viewallScreen .slds-button:focus{
            box-shadow: none;
        }
        .viewallScreen .button.slds-button:active, .viewallScreen .button.slds-button{
            border: none;
        }
        .text_underline button.slds-button:hover{
            text-decoration : underline;
        }
        td.text-black{
            height: 41px;
        }
        .power-btn button.slds-button{
            white-space: nowrap !important;
            text-overflow: ellipsis !important;
            max-width: 100% !important;
            display: block !important;
            overflow: hidden !important;
        }`;
        // let SubjectlineClamp = document.createElement('style');
        // SubjectlineClamp.innerText = '.slds-truncate {display: -webkit-box;-webkit-box-orient: vertical;overflow: hidden;text-overflow: ellipsis;-webkit-line-clamp: 2;white-space: pre-line;word-wrap: break-word;hyphens: auto; max-width: 100%;}';

        let butnText = document.createElement('style');     
        butnText.innerText = `.viewallScreen .slds-button {
             text-align: left;
             line-height: 18px;
        }
        .flexipageHeader {
            display: none !important;
        }`;
        this.template.querySelector('lightning-datatable').appendChild(butnText);
        // this.template.querySelector('lightning-datatable').appendChild(SubjectlineClamp);
        this.template.querySelector('.main-Container-alltheme')?.appendChild(style);
    }
}