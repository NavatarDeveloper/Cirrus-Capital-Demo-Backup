import { LightningElement,track,api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
// Theme records built from Theme_Healthcare_Technology_v1 / Global_Macro_v1 / Emerging_Markets_Asia_v1.html
const THEME_RECORD_IDS = {
    'Healthcare Technology': 'a0piw000000TMzdAAG',
    'Global Macro': 'a0piw000000TN4TAAW',
    'Emerging Markets – Asia': 'a0piw000000TN65AAG'
};
export default class AllThemesCLP extends NavigationMixin(LightningElement) {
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
        {
            "nameName": "ESG – Energy",
            "Details": "Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds. This place is to centralize our business development efforts, find investors, and track experts.",
            "datecreated": "03/10/2022",
            "createdby": "Robert Lozano",
            "team": "Christine Wilkinson, Robert Lozano, Michele Chandler"
           },
           {
            "nameName": "Healthcare Technology",
            "Details": "Tracks Cirrus's exposure to healthcare technology across hedge fund managers: digital health, medtech, healthcare IT and life science tools. Used to monitor sector concentration and overlap between managers.",
            "datecreated": "02/09/2025",
            "createdby": "Christine Wilkinson",
            "team": "Christine Wilkinson, Lauren Murphy, Robert Jones"
           },
           {
            "nameName": "Global Macro",
            "Details": "Discretionary and systematic macro managers trading rates, FX, commodities and equity indices. Tracks due diligence, crisis-period performance and how each manager diversifies the Cirrus book.",
            "datecreated": "11/03/2024",
            "createdby": "Mark Stanley",
            "team": "Mark Stanley, Robert Lozano, Lauren Murphy, Robert Jones"
           },
           {
            "nameName": "Emerging Markets – Asia",
            "Details": "Hedge fund managers investing in Asia ex-Japan emerging markets: China, India, Southeast Asia and Korea. Tracks due diligence, country exposure and the LPs we compare notes with.",
            "datecreated": "05/14/2025",
            "createdby": "Robert Lozano",
            "team": "Robert Lozano, Michele Chandler, Lauren Murphy, Robert Jones"
           },
           {
            "nameName": "Long Only Equity",
            "Details": "All Fund managers that have responded to a survey focused on Healthcase",
            "datecreated": "03/10/2022",
            "createdby": "Robert Lozano",
            "team": "Christine Wilkinson, Robert Lozano, Michele Chandler"
           },
           {
            "nameName": "Survey Response – Primary Focus Healthcare",
            "Details": "All Fund managers that have responded to a survey focused on Healthcase",
            "datecreated": "03/10/2025",
            "createdby": "Robert Lozano",
            "team": "Christine Wilkinson, Robert Lozano, Lauren Murphy"
           },
           {
            "nameName": "AI Investments",
            "Details": "Focused on hedge fund and private equity opportunities tied to Artificial Intelligence innovation and market applications, consolidating deal pipelines, expert interactions, and ongoing developments.",
            "datecreated": "05/01/2023",
            "createdby": "Lauren Murphy",
            "team": "Robert Lozano, Lauren Murphy"
           },
           {
            "nameName": "Renewable Energy Funds",
            "Details": "Consolidates intelligence and investor interest in funds focusing on renewable energy projects, including solar, wind, and clean technology investments.",
            "datecreated": "10/11/2023",
            "createdby": "Christine Wilkinson",
            "team": "Christine Wilkinson, Robert Lozano"
           },
           {
            "nameName": "Large Hedge Funds ($5bn+)",
            "Details": "Dedicated to aggregating data and interactions around the largest hedge funds globally. Focuses on fund performance, co-investment opportunities, and alignment with LPs.",
            "datecreated": "06/15/2023",
            "createdby": "Robert Lozano",
            "team": "Robert Lozano, Lauren Murphy"
           },
           {
            "nameName": "ESG – Infrastructure",
            "Details": "Covers infrastructure-related ESG investment opportunities and regulatory shifts, including regional impact analysis.",
            "datecreated": "09/20/2023",
            "createdby": "Lauren Murphy",
            "team": "Robert Lozano, Lauren Murphy"
           },
           {
            "nameName": "Top Performing Funds – 2024",
            "Details": "Tracks hedge funds delivering top-tier performance in 2024, with metrics for ROI, ESG impact, and investor sentiment.",
            "datecreated": "12/31/2024",
            "createdby": "Christine Wilkinson",
            "team": "Christine Wilkinson, Robert Lozano"
           },
           {
            "nameName": "West Region",
            "Details": "Management overview for all activities in the West US, including interactions, deals, intermediaries, and clips. Focus on tech, entertainment, and agriculture industries.",
            "datecreated": "11/29/2022",
            "createdby": "Christine Wilkinson",
            "team": "Christine Wilkinson, Robert Lozano"
           },
           {
            "nameName": "Sustainable Real Estate",
            "Details": "Tracks all investment opportunities, deals, and intelligence in sustainable real estate developments and funds.",
            "datecreated": "12/10/2023",
            "createdby": "Michele Chandler",
            "team": "Christine Wilkinson, Michele Chandler"
           },
           {
            "nameName": "Logistics Hedge Funds",
            "Details": "Aggregates intelligence and opportunities in hedge funds focused on logistics and transportation industries.",
            "datecreated": "11/03/2023",
            "createdby": "Lauren Murphy",
            "team": "Mark Stanley, Lauren Murphy"
           },
           {
            "nameName": "Consumer Tech Innovations",
            "Details": "Focused on hedge fund investments in consumer technology, emphasizing innovation and market expansion.",
            "datecreated": "04/25/2023",
            "createdby": "Christine Wilkinson",
            "team": "Robert Lozano, Christine Wilkinson"
           },
           {
            "nameName": "Large LP Network",
            "Details": "Centralized intelligence on interactions and co-investments with the largest LPs globally.",
            "datecreated": "02/02/2023",
            "createdby": "Robert Lozano",
            "team": "Robert Lozano, Michele Chandler"
           },
           {
            "nameName": "Northeast Region",
            "Details": "Management overview for activities in the Northeast US, consolidating regional interactions, deals, and trends across industries like finance and education.",
            "datecreated": "12/26/2022",
            "createdby": "Christine Wilkinson",
            "team": "Mark Stanley, Lauren Murphy"
           },
           {
            "nameName": "AI-Driven Hedge Funds",
            "Details": "Focused exclusively on hedge funds using AI for predictive analytics, investment decisions, and risk management.",
            "datecreated": "03/01/2023",
            "createdby": "Lauren Murphy",
            "team": "Christine Wilkinson, Robert Lozano"
           },
           {
            "nameName": "Private Equity Co-Investment Pools",
            "Details": "Tracks ongoing efforts and insights into private equity co-investments, with particular emphasis on sector-specific pools.",
            "datecreated": "09/15/2023",
            "createdby": "Robert Lozano",
            "team": "Robert Lozano, Michele Chandler"
           },
           {
            "nameName": "Renewable Energy LPs",
            "Details": "Identifies LPs actively participating in renewable energy-focused hedge funds and private equity investments.",
            "datecreated": "05/06/2023",
            "createdby": "Christine Wilkinson",
            "team": "Lauren Murphy, Robert Lozano"
           },
           {
            "nameName": "ESG – Global Regulations",
            "Details": "Organizes updates and investment strategies related to evolving ESG regulations globally, focusing on compliance and opportunities.",
            "datecreated": "07/20/2023",
            "createdby": "Lauren Murphy",
            "team": "Christine Wilkinson, Lauren Murphy"
           },
           {
            "nameName": "Southeast Asia Hedge Funds",
            "Details": "Covers hedge fund opportunities and investments in Southeast Asia, emphasizing market-specific developments and opportunities.",
            "datecreated": "03/15/2023",
            "createdby": "Michele Chandler",
            "team": "Michele Chandler, Lauren Murphy"
           }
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

        else if (THEME_RECORD_IDS[event.detail.row.nameName]) {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: THEME_RECORD_IDS[event.detail.row.nameName],
                    objectApiName: 'Theme__c',
                    actionName: 'view'
                }
            });
        }

        else if (event.detail.row.nameName === 'Survey Response – Primary Focus Healthcare') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000Bd9oGAAR',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        } 

        else if (event.detail.row.nameName === 'Long Only Equity') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0pKa00000bguEWIAY',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }

        else if (event.detail.row.nameName === 'Emerging Markets') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000BufaWAAR',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }

        else if (event.detail.row.nameName === 'Large PE Funds (over $1bn)') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000BVGeZAAX',
                    objectApiName: 'Theme__c', // objectApiName is optional
                    actionName: 'view'
                },
              
            });
        }

        else if (event.detail.row.nameName === 'Top 100 Private Equity holiday greetings list') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c00000BV0buAAD',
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