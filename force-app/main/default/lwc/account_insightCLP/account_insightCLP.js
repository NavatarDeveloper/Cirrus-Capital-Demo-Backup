import { LightningElement, track, api, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { publish, MessageContext } from "lightning/messageService";
import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";
import deals_houlihanLokeyEurope from '@salesforce/resourceUrl/deals_houlihanLokeyEurope';
import contact_houlihanLokeyEurope from '@salesforce/resourceUrl/contact_houlihanLokeyEurope';
import firm_houlihanLokeyEurope from '@salesforce/resourceUrl/firm_houlihanLokeyEurope';
import people_houlihanLokeyEurope from '@salesforce/resourceUrl/people_houlihanLokeyEurope';
import taggedDeal_houlihanLokeyEurope from '@salesforce/resourceUrl/taggedDeal_houlihanLokeyEurope';
import theme_houlihanLokeyEurope from '@salesforce/resourceUrl/theme_houlihanLokeyEurope';
import clip_houlihanLokeyEurope from '@salesforce/resourceUrl/clip_houlihanLokeyEurope';
import firm_houlihanLokeyNorthAmerica from '@salesforce/resourceUrl/firm_houlihanLokeyNorthAmerica';
import people_houlihanLokeyNorthAmerica from '@salesforce/resourceUrl/people_houlihanLokeyNorthAmerica';
import taggedDeal_houlihanLokeyNorthAmerica from '@salesforce/resourceUrl/taggedDeal_houlihanLokeyNorthAmerica';
import theme_houlihanLokeyNorthAmerica from '@salesforce/resourceUrl/theme_houlihanLokeyNorthAmerica';
import clip_houlihanLokeyNorthAmerica from '@salesforce/resourceUrl/clip_houlihanLokeyNorthAmerica';
import contact_houlihanLokeyNorthAmerica from '@salesforce/resourceUrl/contact_houlihanLokeyNorthAmerica';
import deal_houlihanLokeyNorthAmerica from '@salesforce/resourceUrl/deal_houlihanLokeyNorthAmerica';

export default class Account_insightCLP extends NavigationMixin(LightningElement) {
    @track hasRendered = true;

    @track data = [];
    @track data3 = [];
    @track data_company = [];
    @track data_people = [];
    @track data_Deal = [];
    @track data_theme = [];
    @track data_clip = [];

    @api recordId;
    @wire(MessageContext)
    messageContext;
    publishEvent(actionName) {
        const messaage = {
            quickActionName: actionName
          };
          //4. Publishing the message 

          publish(this.messageContext, ICON_CHANNEL, messaage);

    }

    valueinterexter = 'funds_PrivateEquity';
    valueInstitution = 'myFunds';
    valueInstitution2 = 'primaryDeal';
    value = 'Firms';
    companyData = true;
    peopleData = false;
    dealsData = false;
    themesData = false;
    clipsData = false;
    openModal = false;
    isViewAllPopupOpen=false;    
    fundsData = false;
    isDealHeading = true;
    isFundSourceTab = false;
    isWithoutTab = false;
    isAddDealIcon_Company = true;
    isAddDealIcon_firm = true;
    isAddDealIcon_Institution = true;
    isAddDealIcon_Institution_n = true;
    isAddDealIcon_Lender = true;
    isAddDealIcon_Advisor = true;
    isAddDealIcon_PrivateEquity = true;
    isInstitutionRecord = false;
    isMyFunds = true;
    isPrimaryDeals = true;
    isSecondaryDeals = false;
    isCoInvestiment = false;
    isFundCoInvestmentBtn = false;
    isFundCoInvestmentBtnCirrusLP = false;
    isFundCoInvestmentBtnCirrusLPBridge = false;
    isFundTabPopup = true;
    isSourcedTabPopup = false;
    isHulian=false;
    NoCenterMsg='No Deals'
    data_company = [];
    Filtervalue = [];
    isAdvisorTable = true;
    isIntraction = false;
    isIntractionCard = false;
    isIntractionCardCLP = false;
    isPrimerBroker1 = false;
    isAllRecordTypeVisbileTable = true;
    isDealHeadingextra = false; 
    isDealSectionHide=true; 
    connectedCallback(){
        if(this.recordId == '0018c00002TNXjcAAH'){
            this.isAddDealIcon_Company = false;
        }
        else if(this.recordId == '0018c00002KHLpBAAX'){
            this.isAddDealIcon_firm = true;
            this.isAddDealIcon_Company = false;
            this.NoCenterMsg = '';
        }
        else if(this.recordId == '0018c00002j9AfxAAE'){
            this.isAdvisorTable = false;
            this.isIntraction = true;
        }
        else if(this.recordId == '0018c00002j9AfwAAE'){
            this.isAdvisorTable = false;
            this.isIntraction = true;
        }
        else if(this.recordId == '0018c00002j9AfwAAE'){
            this.isAddDealIcon_firm = true;
            this.isAddDealIcon_Company = false;
            this.NoCenterMsg = '';
        }
        else if(this.recordId == '0018c00002j9AfxAAE'){
            this.isAddDealIcon_firm = true;
            this.isAddDealIcon_Company = false;
            this.NoCenterMsg = '';
        }
        else if(this.recordId == '0015C00000rUBE8QAO'){
            this.isAddDealIcon_Institution = false;
            this.isAddDealIcon_Institution_n = true;
            this.isDealHeading = false;
            this.isInstitutionRecord = true;
            this.isFundCoInvestmentBtn = true;
        }
        else if(this.recordId == '0018c00002rOTLNAA4') {
            this.isAddDealIcon_Institution = false;
            this.isAddDealIcon_Institution_n = true;
            this.isDealHeading = false;
            this.isInstitutionRecord = true;
        }
        else if(this.recordId == '0015C00000rUNsxQAG'){
            this.isAddDealIcon_Lender = false;
        }
        else if(this.recordId == '0015C00000rTRqYQAW'){
            this.isAddDealIcon_firm = false;
        }
        else if(this.recordId == '0015C00000rUNt2QAG'){
            this.isAddDealIcon_Advisor = false;
        }
        else if (this.recordId == '0015C00000rUOdYQAW'){
            this.isAddDealIcon_PrivateEquity = false;
            this.isFundSourceTab = true;
            this.isWithoutTab = true;
        }
        if (this.recordId == '0018c00002rOXsnAAG') {
            this.isIntractionCard = true;
            this.isHulian=true;
            this.isInstitutionRecord = true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = true;
            this.NoCenterMsg = "No Data";.3
            this.data_myFund = [];
            this.data_coinsvestment=[];
            this.data_primarydeal = [];
            this.data_secondarydeal =[];
            this.columns_myFund = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label:{fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
                { label: 'Type', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
                { label: 'Status', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Steve Fuller', role: 'Sr. Investment Professional', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '5', eamilUrl: 'd.gross@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Monca Childs', role: 'Portfolio Analyst', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Rhoda Stephens', role: 'Senior Analyst', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Barry Stearnsr', role: 'Senior Analyst', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'e.petersen@tlkgroup.com', eamil: '5', },
            ];
            this.data_clip = [
                {entityType: 'CalSTRS Meeting Prep ', entityTypeUrl: 'www.google.com', briefType: 'Summary of previous Management meeting notes Management Meeting Preparation for Project Screen. '},
            ];
            this.data_company = [
                
                { entityType: 'Vista Equity Partners', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com',},
                { entityType: 'One Equity Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Blackstone Group', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Catalyst Partners', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Cambridge Associates', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'State Teachers Retirement System of Ohio', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
            ];
            this.data_fund = [
                {entityType: 'OEP – Global Buyout IX', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Vista Equity Buyout III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'OEP Growth Fund VII', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}, 
                {entityType: 'OEP Tech Ventures II', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'GreenRock Growth Equity IV', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}
            ];
        }
        if (this.recordId == '0018c00002KHLpBAAX') {
            this.isHulian = false;
            this.data_company = [
                
                { entityType: 'Stadion Money Management', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com',},
                //{ entityType: 'Bill Gosling Outsourcing', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Owner Resource Group', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Marrone Bio Innovations', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'TLK Group', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002UcyT5AAJ/view', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'ResultsCX', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Greenbacker Group', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Bill Gosling Outsourcing', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Mother Lode Holding', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Convene', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Motive Capital', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Senture', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '2', tierUrl: 'www.google.com' },
                

            ];

            //data table : Contacts (33)
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00002noffhAAA/view', ContactsReferences: 'Chris Powers', role: 'Director', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'd.gross@tlkgroup.com', eamil: '6', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Eric Siegert', role: 'Senior Managing Director & Global Co-Head of Financial Restructuring', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lawrence Deangelo', role: 'Managing Director & Head of Business Services', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Carter', role: 'Managing Director, Chairman of Global Technology', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'e.petersen@tlkgroup.com', eamil: '2', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Mark Fisher', role: 'Managing Director, Technology Group & Member of the Data & Analytics Team', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'c.mcclain@tlkgroup.com', eamil: '1', },
               
            ];

            this.data = [
                { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', date: '08/08/2022' },
                { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting', date: '08/01/2022' },
                { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/25/2022' },
                { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/22/2022' },
                { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'LOI', date: '07/20/2022' },
                { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Management Meeting', date: '07/19/2022' },
                { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/10/2022' },
                { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/05/2022' },
                { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed', date: '06/25/2022' },
                { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'NDA Signed', date: '06/17/2022' },
                { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'LOI', date: '06/10/2022' },
                { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received', date: '06/04/2022' },
                { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed', date: '06/01/2022' },
                { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received', date: '05/25/2022' },
                { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received', date: '05/25/2022' },
            ];

            this.data_Deal = [
                { entityType: 'Project Castellar', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com' },
                { entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com' },
                { entityType: 'Project Blackwell', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Project Razor', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Project Nitro', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Concentration', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Ikarus', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Photon', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_people = [
                { entityType: 'Dave Rae', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                //{ entityType: 'James Boyd JD', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'David Porter', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Kevin Helash', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Eric Gerratt', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Jeffrey Feeler', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Meghan Davis', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Larry Matney JD', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Mark Mills', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'David Philipp', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Randy Bradley', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Michael Larocco', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                
            ];

            this.data_theme = [
                {entityType: 'ESG – Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rmmsAAA/view'},
                {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rkt5AAA/view'},
                {entityType: 'Northeast Region', entityTypeUrl: 'www.google.com'},
                {entityType: 'Senture – Early Look', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rl23AAA/view'},
            ];

            this.data_clip = [
                {entityType: 'Senture - Advisor Intelligence', entityTypeUrl: 'www.google.com', briefType: 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.'},
                {entityType: 'Senture - Competitor Summary', entityTypeUrl: 'www.google.com', briefType: 'Details notes about Senture\'s competitors'},
                {entityType: 'Senture - M&A Synergies', entityTypeUrl: 'www.google.com', briefType: 'M&A Market analysis covering opperational, market, talent, and cost synergies.'},
                {entityType: 'PortCo Intel - Senture', entityTypeUrl: 'www.google.com', briefType: 'PortCo insights about Senture'},
                {entityType: 'Expert & Consultants - Senture', entityTypeUrl: 'www.google.com', briefType: 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting'},
                {entityType: 'HL Meeting', entityTypeUrl: 'www.google.com', briefType: 'Summary notes for HL Meeting'},
                {entityType: 'Houlihan Lokey Summary Prep', entityTypeUrl: 'www.google.com', briefType: 'Preparation for a meeting to discuss the relationship and cover activity in BPO and CX sectors'},
            ];
        }

        if (this.recordId == '0018c00002rOVLBAA4') {
            this.isHulian = false;
            this.isAdvisorTable = false;
            this.isIntractionCardCLP = true;
            this.isInstitutionRecord = false;
            this.isDealSectionHide = false;
            this.data_company = [
                
                {
                    "entityType": "CalPERS",
                    "entityTypeUrl": "https://cirruscapital.lightning.force.com/lightning/r/Account/0018c0000341ax8AAA/view",
                    "tier": '6',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Allianz",
                    "entityTypeUrl": "www.google.com",
                    "tier": '5',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "GIC (Singapore)",
                    "entityTypeUrl": "www.google.com",
                    "tier": '5',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Teacher Retirement System of Texas",
                    "entityTypeUrl": "www.google.com",
                    "tier": '4',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Norway Government Pension Fund Global",
                    "entityTypeUrl": "www.google.com",
                    "tier": '4',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Ontario Teachers’ Pension Plan",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "APG Asset Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Bridgewater Associates",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Two Sigma",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Renaissance Technologies",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Millennium Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "DE Shaw & Co.",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "AQR Capital Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Viking Global Investors",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Baupost Group",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Third Point LLC",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Coatue Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Pershing Square Capital",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Anchorage Capital Group",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "BlackRock Alternatives",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                   }

            ];

            //data table : Contacts (33)
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jonathan Carter', role: 'Senior Partner', lastInteractionDate:'02/15/2025', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '5', eamilUrl: 'd.gross@tlkgroup.com', eamil: '14', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Sophia Bennett', role: 'HR Director', lastInteractionDate:'02/10/2025', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '8', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Anna Müller', role: 'European Director', lastInteractionDate:'01/25/2025', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Sanderson', role: 'Investment Manager', lastInteractionDate:'01/10/2025', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'e.petersen@tlkgroup.com', eamil: '6', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Richard Hamilton', lastInteractionDate:'12/20/2024', role: 'Energy Specialist', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'c.mcclain@tlkgroup.com', eamil: '2', },
                
                
                
               
            ];

            this.data = [
                { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', date: '08/08/2022' },
                { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting', date: '08/01/2022' },
                { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/25/2022' },
                { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/22/2022' },
                { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'LOI', date: '07/20/2022' },
                { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Management Meeting', date: '07/19/2022' },
                { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/10/2022' },
                { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/05/2022' },
                { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed', date: '06/25/2022' },
                { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'NDA Signed', date: '06/17/2022' },
                { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'LOI', date: '06/10/2022' },
                { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received', date: '06/04/2022' },
                { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed', date: '06/01/2022' },
                { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received', date: '05/25/2022' },
                { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received', date: '05/25/2022' },
            ];

            this.data_Deal = [
                { entityType: 'Citadel Quant Trading Strategy', entityTypeUrl: 'www.google.com', tier: '12', tierUrl: 'www.google.com' },
                { entityType: 'Citadel Fixed Income Portfolio', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com' },
                { entityType: 'Citadel Structured Credit Fund', entityTypeUrl: 'www.google.com', tier: '9', tierUrl: 'www.google.com' },
                { entityType: 'Citadel BCRED AAA CLO', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Citadel Global Macro Fund', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'SPCRED AA CLO', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Citadel JPCRED AAA CLO', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Citadel ASPN BBB CLO', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Citadel VSTQ AAA CLO', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Citadel VSTQ AA CLO', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_people = [
                {
                    "entityType": "Marcie Frost",
                    "entityTypeUrl": "www.google.com",
                    "tier": 6,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Tobias Pross",
                    "entityTypeUrl": "www.google.com",
                    "tier": 5,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Lim Chow Kiat",
                    "entityTypeUrl": "www.google.com",
                    "tier": 5,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Britt Harris",
                    "entityTypeUrl": "www.google.com",
                    "tier": 4,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Nicolai Tangen",
                    "entityTypeUrl": "www.google.com",
                    "tier": 4,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Jo Taylor",
                    "entityTypeUrl": "www.google.com",
                    "tier": 3,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Ronald Wuijster",
                    "entityTypeUrl": "www.google.com",
                    "tier": 3,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Ray Dalio",
                    "entityTypeUrl": "www.google.com",
                    "tier": 3,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "David Siegel",
                    "entityTypeUrl": "www.google.com",
                    "tier": 2,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Jim Simons",
                    "entityTypeUrl": "www.google.com",
                    "tier": 2,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Israel Englander",
                    "entityTypeUrl": "www.google.com",
                    "tier": 2,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "David Shaw",
                    "entityTypeUrl": "www.google.com",
                    "tier": 2,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Cliff Asness",
                    "entityTypeUrl": "www.google.com",
                    "tier": 2,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Andreas Halvorsen",
                    "entityTypeUrl": "www.google.com",
                    "tier": 1,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Seth Klarman",
                    "entityTypeUrl": "www.google.com",
                    "tier": 1,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Dan Loeb",
                    "entityTypeUrl": "www.google.com",
                    "tier": 1,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Philippe Laffont",
                    "entityTypeUrl": "www.google.com",
                    "tier": 1,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Bill Ackman",
                    "entityTypeUrl": "www.google.com",
                    "tier": 1,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Kevin Ulrich",
                    "entityTypeUrl": "www.google.com",
                    "tier": 1,
                    "tierUrl": "www.google.com"
                   },
                   {
                    "entityType": "Larry Fink",
                    "entityTypeUrl": "www.google.com",
                    "tier": 1,
                    "tierUrl": "www.google.com"
                   }
            ];

            this.data_theme = [
                {entityType: 'ESG - Energy', entityTypeUrl: 'www.google.com'},
                {entityType: 'Technology and Healthcare', entityTypeUrl: 'www.google.com'},
                {entityType: 'AI-driven Investment', entityTypeUrl: 'www.google.com'},
                {entityType: 'Energy Transition and Renewables', entityTypeUrl: 'www.google.com'},
                {entityType: 'Equity Long-Short Strategies', entityTypeUrl: 'www.google.com'},
                {entityType: 'Reduced Focus on High-Yield Debt', entityTypeUrl: 'www.google.com'},
            ];

            this.data_clip = [
                {
                    "entityType": "Survey Highlights: Citadel 2024 Performance",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Overview of Citadel’s 2024 performance metrics and key focus areas derived from survey data."
                   },
                   {
                    "entityType": "Meeting Summary: Technology Sector Insights",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Recap of key takeaways from the strategy call with Michael Sanderson and Anna Müller."
                   },
                   {
                    "entityType": "Collaboration Opportunities with Bridgewater Associates",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Summary of private equity collaboration discussions between Citadel and Bridgewater Associates."
                   },
                   {
                    "entityType": "Renewable Energy Strategy Meeting",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Discussion focused on Citadel’s renewable energy pipeline and opportunities in Asian markets."
                   },
                   {
                    "entityType": "Quarterly Performance Call with Citadel",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Summary of quarterly performance discussions with Citadel’s HR and investments team."
                   },
                   {
                    "entityType": "AI Investment Workshop Highlights",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Insights from a collaborative workshop on AI-driven healthcare innovations hosted by Citadel."
                   },
                   {
                    "entityType": "European Expansion Planning Session",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Planning session for Citadel’s Paris office expansion and talent acquisition strategy."
                   },
                   {
                    "entityType": "Hedge Fund Roundtable Discussion",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Key takeaways from Citadel’s participation in an industry-wide hedge fund roundtable."
                   }
            ];

            this.columns3 = [
                {type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'downloadIcon'}, variant: 'base',name:'download', title: 'Add Contact'}},
        
                { type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
                
                { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_self', tooltip: {fieldName: 'ContactsReferences'}}},
        
                { label: 'Title', fieldName: 'roleUrl', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Last Interaction Date', fieldName: 'lastInteractionDate', type: 'text', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'lastInteractionDate' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'lastInteractionDate' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},

                { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},
        
                { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
                
                { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
            ];
        }


        if (this.recordId == '0018c0000341ax8AAA') {
            this.isDealSectionHide = false;
            this.isHulian = false;
            this.isAdvisorTable = false;
            this.isIntractionCardCLP = true;
            this.data_company = [
                
                {
                    "entityType": "Citadel",
                    "entityTypeUrl": "https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOVLBAA4/view",
                    "tier": '6',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Two Sigma",
                    "entityTypeUrl": "www.google.com",
                    "tier": '5',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Renaissance Technologies",
                    "entityTypeUrl": "www.google.com",
                    "tier": '4',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Bridgewater Associates",
                    "entityTypeUrl": "www.google.com",
                    "tier": '4',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Millennium Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "DE Shaw & Co.",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "AQR Capital Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Viking Global Investors",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Baupost Group",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Third Point LLC",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Coatue Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Pershing Square Capital",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Anchorage Capital Group",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Man Group",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Elliott Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "BlueMountain Capital",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "TCI Fund Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Tiger Global Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Soros Fund Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Point72 Asset Management",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  }
            ];

            //data table : Contacts (33)
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Marcie Frost', role: 'CEO', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '6', eamilUrl: 'd.gross@tlkgroup.com', eamil: '10', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jacob Henderson', role: 'Senior Portfolio Manager', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '5', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '8', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Sarah Lee', role: 'Head of ESG Investments', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'b.steele@tlkgroup.com', eamil: '6', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'James Carter', role: 'Deputy CIO', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Emily Nguyen', role: 'Director of Hedge Fund Allocations', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'e.petersen@tlkgroup.com', eamil: '4', },    
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Blake', role: 'Research Analyst', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'c.mcclain@tlkgroup.com', eamil: '5', },
                
                
               
            ];

            this.data = [
                { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', date: '08/08/2022' },
                { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting', date: '08/01/2022' },
                { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/25/2022' },
                { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/22/2022' },
                { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'LOI', date: '07/20/2022' },
                { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Management Meeting', date: '07/19/2022' },
                { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/10/2022' },
                { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Deal Received', date: '07/05/2022' },
                { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed', date: '06/25/2022' },
                { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'NDA Signed', date: '06/17/2022' },
                { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'LOI', date: '06/10/2022' },
                { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received', date: '06/04/2022' },
                { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed', date: '06/01/2022' },
                { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received', date: '05/25/2022' },
                { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received', date: '05/25/2022' },
            ];

            this.data_Deal = [
                { entityType: 'Project Castellar', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com' },
                { entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com' },
                { entityType: 'Project Blackwell', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Project Razor', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Project Nitro', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Concentration', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Ikarus', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Project Photon', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_people = [
                {
                    "entityType": "Marcie Frost",
                    "entityTypeUrl": "www.google.com",
                    "tier": '6',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Jacob Henderson",
                    "entityTypeUrl": "www.google.com",
                    "tier": '5',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Sarah Lee",
                    "entityTypeUrl": "www.google.com",
                    "tier": '4',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "James Carter",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Emily Nguyen",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Michael Blake",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Jonathan Carter",
                    "entityTypeUrl": "www.google.com",
                    "tier":'4',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Sophia Bennett",
                    "entityTypeUrl": "www.google.com",
                    "tier": '3',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Ray Dalio",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "Nicolai Tangen",
                    "entityTypeUrl": "www.google.com",
                    "tier": '2',
                    "tierUrl": "www.google.com"
                  },
                  {
                    "entityType": "David Siegel",
                    "entityTypeUrl": "www.google.com",
                    "tier": '1',
                    "tierUrl": "www.google.com"
                  }
            ];

            this.data_theme = [
                {entityType: 'ESG - Energy', entityTypeUrl: 'www.google.com'},
                {entityType: 'Technology and Healthcare', entityTypeUrl: 'www.google.com'},
                {entityType: 'AI-driven Investment', entityTypeUrl: 'www.google.com'},
                {entityType: 'Energy Transition and Renewables', entityTypeUrl: 'www.google.com'},
                {entityType: 'Equity Long-Short Strategies', entityTypeUrl: 'www.google.com'},
                {entityType: 'Reduced Focus on High-Yield Debt', entityTypeUrl: 'www.google.com'},
            ];

            this.data_clip = [
                {
                    "entityType": "Survey Highlights: Citadel 2024 Performance",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Overview of Citadel’s 2024 performance metrics and key focus areas derived from survey data."
                   },
                   {
                    "entityType": "Meeting Summary: Technology Sector Insights",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Recap of key takeaways from the strategy call with Michael Sanderson and Anna Müller."
                   },
                   {
                    "entityType": "Collaboration Opportunities with Bridgewater Associates",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Summary of private equity collaboration discussions between Citadel and Bridgewater Associates."
                   },
                   {
                    "entityType": "Renewable Energy Strategy Meeting",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Discussion focused on Citadel’s renewable energy pipeline and opportunities in Asian markets."
                   },
                   {
                    "entityType": "Quarterly Performance Call with Citadel",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Summary of quarterly performance discussions with Citadel’s HR and investments team."
                   },
                   {
                    "entityType": "AI Investment Workshop Highlights",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Insights from a collaborative workshop on AI-driven healthcare innovations hosted by Citadel."
                   },
                   {
                    "entityType": "European Expansion Planning Session",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Planning session for Citadel’s Paris office expansion and talent acquisition strategy."
                   },
                   {
                    "entityType": "Hedge Fund Roundtable Discussion",
                    "entityTypeUrl": "www.google.com",
                    "briefType": "Key takeaways from Citadel’s participation in an industry-wide hedge fund roundtable."
                   }
            ];
        }

        else if(this.recordId=='0018c00002rOTLNAA4') {
            this.isHulian=true;
            this.isInstitutionRecord = true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = true;
            this.isFundCoInvestmentBtn = false;
            this.NoCenterMsg = "";
            this.columns_myFund = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
                { label: 'Type', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Status', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];
            
            this.data_company = [
                { entityType: 'One Equity Partners', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002dRdeQAAS/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Blackstone Group', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Vista Equity Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Arrowmark Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Catalyst Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Calstrs', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'State Teachers Retirement System of Ohio', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Senture', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Groundworks', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Alaska Retirement Management Fund', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ]
            this.data_people = [
                { entityType: 'Margot Wirth', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00003M3Cy9AAF/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Robert Sinclair', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Ruby Diaz', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Michael Yager', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Tim Delay', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
            ]
            this.data_theme = [
                {entityType: 'ESG - Energy', entityTypeUrl: 'www.google.com'}
            ];
            this.data_clip = [
                {entityType: 'Fund Feedback', entityTypeUrl: 'www.google.com', briefType: 'Summar of Cambridge Associates shared insights on select funds from Blackstone, KKR, Carlyle Group, and Apollo Global Management, highlighting their recent performance and investment focus.'},
            ];
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t00004A7Kc8AAF/view', ContactsReferences: 'Tiffany Black', role: 'Managing Partner', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '10', eamilUrl: 'b.steele@tlkgroup.com', eamil: '15', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert Sinclair', role: 'Senior Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'b.steele@tlkgroup.com', eamil: '8', },
                { downloadIcon :'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Paul Carey', role: 'Managing Partner', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
            ]

            this.data_fund = [
                {entityType: 'OEP – Global Buyout IX', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Vista Equity Buyout III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'OEP Growth Fund VII', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}, 
                {entityType: 'OEP Tech Ventures II', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'GreenRock Growth Equity IV', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}
            ];

            this.data_myFund = [
                {dealName: 'OEP Growth VII', dealUrl: 'https://navatar48.lightning.force.com/lightning/r/navpeII__Fundraising__c/a0D3t000016j1R4EAI/view', status: 'Private Equity', investment: 'IC Review', date: '7/29/2023'},
                {dealName: 'Vista Equity Buyout III', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Declined', date: '5/5/2023'},
                {dealName: 'OEP Real Assets II', dealUrl: 'www.google.com', status: 'Real Estate', investment: 'Declined', date: '7/22/2022'},
                {dealName: 'Vista Global Growth', dealUrl: 'www.google.com', status: 'Credit', investment: 'Declined', date: '3/3/2022'},
            ];
            this.data_coinsvestment = [
                {dealName: 'Senture', dealUrl: 'www.google.com', status: 'Soft Close', investment: '$7,500,000', date: '12/05/2022'},
                {dealName: 'Cisive', dealUrl: 'www.google.com', status: 'Declined', investment: '$10,000,000', date: '10/22/2022'},
                {dealName: 'Polyzen', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '07/02/2022'},
                {dealName: 'Aksia', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2022'},
                {dealName: '360Training', dealUrl: 'www.google.com', status: 'Closed', investment: '$6,500,000', date: '10/10/2021'},
                {dealName: 'TalkDesk', dealUrl: 'www.google.com', status: 'Declined', investment: '$3,750,000', date: '05/30/2021'},
            ];
        }

        else if (this.recordId == '0018c00002j9AfwAAE') {
            //this.isHulian = false;

            //Tagged - Frim
            fetch(firm_houlihanLokeyNorthAmerica)
            .then((res) => res.json())
            .then((data) => {
                this.data_company = JSON.parse(JSON.stringify(data));
            });

            //Tagged - People
            fetch(people_houlihanLokeyNorthAmerica)
            .then((res) => res.json())
            .then((data) => {
                this.data_people = JSON.parse(JSON.stringify(data));
            });

            //Tagged - Deal
            fetch(taggedDeal_houlihanLokeyNorthAmerica)
            .then((res) => res.json())
            .then((data) => {
                this.data_Deal = JSON.parse(JSON.stringify(data));
            });

             //Tagged - Theme
             fetch(theme_houlihanLokeyNorthAmerica)
             .then((res) => res.json())
             .then((data) => {
                 this.data_theme = JSON.parse(JSON.stringify(data));
             });

             //Tagged - Clip
             fetch(clip_houlihanLokeyNorthAmerica)
             .then((res) => res.json())
             .then((data) => {
                 this.data_clip = JSON.parse(JSON.stringify(data));
             });

             //Contact
             fetch(contact_houlihanLokeyNorthAmerica)
             .then((res) => res.json())
             .then((data) => {
                 this.data3 = JSON.parse(JSON.stringify(data));
             });

             //Deal
             fetch(deal_houlihanLokeyNorthAmerica)
             .then((res) => res.json())
             .then((data) => {
                 this.data = JSON.parse(JSON.stringify(data));
             });

        

        }


        else if (this.recordId == '0018c00002j9AfxAAE') {
            this.isHulian = false;
            
            //Tagged - Frim
            fetch(firm_houlihanLokeyEurope)
            .then((res) => res.json())
            .then((data) => {
                this.data_company = JSON.parse(JSON.stringify(data));
            });

            //Tagged - Peoples
            fetch(people_houlihanLokeyEurope)
            .then((res) => res.json())
            .then((data) => {
                this.data_people = JSON.parse(JSON.stringify(data));
            });

            //Tagged - Deals
            fetch(taggedDeal_houlihanLokeyEurope)
            .then((res) => res.json())
            .then((data) => {
                this.data_Deal = JSON.parse(JSON.stringify(data));
            });

            //Contact Table
            fetch(contact_houlihanLokeyEurope)
            .then((res) => res.json())
            .then((data) => {
                this.data3 = JSON.parse(JSON.stringify(data));
            });

            //Deal Table
            fetch(deals_houlihanLokeyEurope)
            .then((res) => res.json())
            .then((data) => {
                this.data = JSON.parse(JSON.stringify(data));
            });

            //Tagged Theme
            fetch(theme_houlihanLokeyEurope)
            .then((res) => res.json())
            .then((data) => {
                this.data_theme = JSON.parse(JSON.stringify(data));
            });

            //Tagged Clip
            fetch(clip_houlihanLokeyEurope)
            .then((res) => res.json())
            .then((data) => {
                this.data_clip = JSON.parse(JSON.stringify(data));
            });
            
        }

        else if (this.recordId == '0018c00002TNXjcAAH') {
            this.isHulian=true;
            this.data_company = [                
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'William Blair & Company', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KH2zhAAD/view', tier: '1', tierUrl: 'www.google.com' },
            ];

            //data table : Contacts (33)0
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint', role: 'Chief Financial Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'd.gross@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Deaton', role: 'Chief Executive Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Nessler', role: 'Chairman', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert King', role: 'Head of Product Engineering', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
            ];

            this.data = [
            ];

            this.data_Deal = [
            ];
            this.data_people = [
                { entityType: 'Chris Powers', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00002noffhAAA/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Maggie Almeda', entityTypeUrl: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Contact/0038c00002x8KlsAAE/view', tier: '1', tierUrl: 'www.google.com' },
            ];

            this.data_theme = [
                {entityType: 'ESG – Energy', entityTypeUrl: 'www.google.com'},
                {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'www.google.com'},
                {entityType: 'Senture – Early Look', entityTypeUrl: 'www.google.com'}
            ];

            this.data_clip = [
                {entityType: 'Senture - Advisor Intelligence', entityTypeUrl: 'www.google.com', briefType: 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.'},
                {entityType: 'Senture - Competitor Summary', entityTypeUrl: 'www.google.com', briefType: 'Details notes about Senture\'s competitors'},
                {entityType: 'Senture - M&A Synergies', entityTypeUrl: 'www.google.com', briefType: 'M&A Market analysis covering opperational, market, talent, and cost synergies.'},
                {entityType: 'PortCo Intel - Senture', entityTypeUrl: 'www.google.com', briefType: 'PortCo insights about Senture'},
                {entityType: 'Expert & Consultants - Senture', entityTypeUrl: 'www.google.com', briefType: 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting'},
            ];
        }

        else if(this.recordId == '0018c00002fv1h2AAA') {
            this.data_company = [
                { entityType: 'SJ Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'One Equity Partners', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002IjX2BAAV/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Catalyst Partners', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_people = [
                { entityType: 'Emma Covington', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Greg Brown', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_theme = [
                {entityType: 'ESG – Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000006CTNtAAO/view'},
            ];
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Caleb Marsh', role: 'Chief Executive Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '2', },
                { downloadIcon: 'utility:download',dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Kristy Price', role: 'Chief Revenue Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', }
            ];
            this.data_clip = [
            ];
        }


        //Cirrus LP - OEP
        else if (this.recordId == '0018c00002rOVGEAA4') {
            this.isHulian=true;
            this.isInstitutionRecord = true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = false;
            this.isIntractionCardCLP = true; //restore old code dated 09-10-2024 (This change made on dated 17-10-2024)
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = true;
            this.isDealSectionHide = false;
            this.NoCenterMsg = "";
            this.columns_myFund = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
                { label: 'Type', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Status', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];
            this.data_company = [
                { entityType: 'Cambridge Associates', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOTLNAA4/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Mercer Consulting', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Vista Equity Partners', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOSRTAA4/view', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Evercore', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Catalyst Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Allianz', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                //{ entityType: 'Calstrs', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOXsnAAG/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'State Teachers Retirement System of Ohio', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Senture', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Blackstone', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Alaska Retirement Management Fund', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            //data table : Contacts (33)0
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00003WH4CIAA1/view', ContactsReferences: 'John Anderson', role: 'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '10', eamilUrl: 'd.gross@tlkgroup.com', eamil: '16', },
                // { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley', role: 'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '10', },
                // { downloadIcon :'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman', role: 'Partner', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                // { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Yager', role: 'Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
                // { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Ralph Smith', role: 'Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
            ];

            this.data = [
            ];

            this.data_fund = [
                {entityType: 'Project Screens', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com'},
                {entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
                {entityType: 'Project Blackwell', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'}, 
                {entityType: 'Project Razor', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Project Nitro', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Concentration', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Ikarus', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Photon', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            ];

            this.data_myFund = [
                {dealName: 'OEP Growth VII', dealUrl: 'https://cirruscapital.lightning.force.com/lightning/r/navpeII__Pipeline__c/a0F8c00000o4SAKEA2/view', status: 'Private Equity', investment: 'IC Review', date: '07/29/2023'},
                {dealName: 'OEP Tech Ventures II', dealUrl: 'www.google.com', status: 'Credit', investment: 'Declined', date: '12/20/2022'},
                {dealName: 'OEP Buyout VIII', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Invested', date: '08/10/2022'},
                {dealName: 'OEP Real Assets II', dealUrl: 'www.google.com', status: 'Real Estate', investment: 'Declined', date: '07/22/2022'},
                {dealName: 'OEP Buyout V', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Declined', date: '03/03/2022'},
                {dealName: 'OEP Growth IV', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Invested ', date: '01/15/2022'},
                {dealName: 'OEP Buyout III', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Declined ', date: '09/23/2022'},
            ];

            this.data_coinsvestment = [
                {dealName: 'Senture', dealUrl: 'www.google.com', status: 'Soft Close', investment: '$7,500,000', date: '12/05/2022'},
                {dealName: 'Cisive', dealUrl: 'www.google.com', status: 'Declined', investment: '$10,000,000', date: '10/22/2022'},
                {dealName: 'Polyzen', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '07/02/2022'},
                {dealName: 'Aksia', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2022'},
                {dealName: '360Training', dealUrl: 'www.google.com', status: 'Closed', investment: '$6,500,000', date: '10/10/2021'},
                {dealName: 'TalkDesk', dealUrl: 'www.google.com', status: 'Declined', investment: '$3,750,000', date: '05/30/2021'},
            ];

            this.data_Deal = [];
            this.data_people = [
                { entityType: 'Tiffany Black', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t00004A7Kc8AAF/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'John Stone', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Maggie Smalls', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Pat King', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Ismail Khan', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_theme = [
                {entityType: 'ESG Energy ', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
                {entityType: 'Emerging Markets', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BufaWAAR/view'},
                {entityType: 'Large PE Funds (over $1bn)', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BVGeZAAX/view'}
            ];
            this.data_clip = [
                {entityType: 'Assessment - Harry Keiley', entityTypeUrl: 'www.google.com', briefType: 'Harry Keiley, a key member of the investment committee at One Equity Partners, has played a pivotal role in steering the firm’s strategic direction and enhancing its investment portfolio. This internal analysis highlights Keiley\'s significant contributions, emphasizing his keen market insights, strategic decision-making abilities, and effective leadership within the committee.\n\nUnder his guidance, One Equity Partners has successfully navigated market volatilities, identifying and capitalizing on high-value investment opportunities that align with the firm\'s long-term vision and risk management criteria. Keiley\'s expertise in sector-specific trends, particularly in technology and healthcare, has been instrumental in shaping the firm\'s investment approach, resulting in robust fund performance and superior returns for investors.\n\nHis commitment to fostering a culture of excellence and innovation within the team has further solidified One Equity Partners\' position in the market, promising continued growth and success in the competitive private equity landscape.\n\nHarry will be launching his next fund in 2025. Harry has already shared early thoughts about the fund after successfully out performing the market and other funds.'},
                {entityType: 'One Equity Partners Meeting Prep', entityTypeUrl: 'www.google.com', briefType: 'Summary of previous Management meeting notes Management Meeting Preparation for Project Screen'},
                {entityType: 'Project Radial Meeting', entityTypeUrl: 'www.google.com', briefType: 'Deal and Relationship summary for Management Meeting'},
            ];

            this.column_fund = [
                { label: 'Deals', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
                { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
            ];

            
        }

        //Cirrus LP - OEP
        else if (this.recordId == '0018c00002q9yZTAAY') {
            this.isHulian=true;
            this.isInstitutionRecord = true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isIntractionCardCLP = false; //restore old code dated 09-10-2024 (This change made on dated 17-10-2024)
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = true;
            this.NoCenterMsg = "";
            this.columns_myFund = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
                { label: 'Type', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Status', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];
            this.data_company = [
                { entityType: 'Cambridge Associates', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOTLNAA4/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Mercer Consulting', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Vista Equity Partners', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOSRTAA4/view', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Evercore', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Catalyst Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Allianz', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                //{ entityType: 'Calstrs', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOXsnAAG/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'State Teachers Retirement System of Ohio', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Senture', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Blackstone', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Alaska Retirement Management Fund', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            //data table : Contacts (33)0
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00003M3Cy9AAF/view', ContactsReferences: 'Margot Wirth', role: 'Senior Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'd.gross@tlkgroup.com', eamil: '12', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley', role: 'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '10', },
                { downloadIcon :'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lawrence Deangelo', role: 'Partner', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Yager', role: 'Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Ralph Smith', role: 'Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
            ];

            this.data = [
            ];

            this.data_fund = [
                {entityType: 'Project Screens', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com'},
                {entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
                {entityType: 'Project Blackwell', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'}, 
                {entityType: 'Project Razor', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Project Nitro', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Concentration', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Ikarus', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Photon', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            ];

            this.data_myFund = [
                {dealName: 'OEP Growth VII', dealUrl: 'https://cirruscapital.lightning.force.com/lightning/r/navpeII__Pipeline__c/a0F8c00000o4SAKEA2/view', status: 'Private Equity', investment: 'IC Review', date: '07/29/2023'},
                {dealName: 'OEP Tech Ventures II', dealUrl: 'www.google.com', status: 'Credit', investment: 'Declined', date: '12/20/2022'},
                {dealName: 'OEP Buyout VIII', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Invested', date: '08/10/2022'},
                {dealName: 'OEP Real Assets II', dealUrl: 'www.google.com', status: 'Real Estate', investment: 'Declined', date: '07/22/2022'},
                {dealName: 'OEP Buyout V', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Declined', date: '03/03/2022'},
                {dealName: 'OEP Growth IV', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Invested ', date: '01/15/2022'},
                {dealName: 'OEP Buyout III', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Declined ', date: '09/23/2022'},
            ];

            this.data_coinsvestment = [
                {dealName: 'Senture', dealUrl: 'www.google.com', status: 'Soft Close', investment: '$7,500,000', date: '12/05/2022'},
                {dealName: 'Cisive', dealUrl: 'www.google.com', status: 'Declined', investment: '$10,000,000', date: '10/22/2022'},
                {dealName: 'Polyzen', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '07/02/2022'},
                {dealName: 'Aksia', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2022'},
                {dealName: '360Training', dealUrl: 'www.google.com', status: 'Closed', investment: '$6,500,000', date: '10/10/2021'},
                {dealName: 'TalkDesk', dealUrl: 'www.google.com', status: 'Declined', investment: '$3,750,000', date: '05/30/2021'},
            ];

            this.data_Deal = [];
            this.data_people = [
                { entityType: 'Tiffany Black', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t00004A7Kc8AAF/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'John Stone', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Maggie Smalls', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Pat King', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Ismail Khan', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_theme = [
                {entityType: 'ESG Energy ', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
                {entityType: 'Emerging Markets', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BufaWAAR/view'},
                {entityType: 'Large PE Funds (over $1bn)', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BVGeZAAX/view'}
            ];
            this.data_clip = [
                {entityType: 'Assessment - Harry Keiley', entityTypeUrl: 'www.google.com', briefType: 'Harry Keiley, a key member of the investment committee at One Equity Partners, has played a pivotal role in steering the firm’s strategic direction and enhancing its investment portfolio. This internal analysis highlights Keiley\'s significant contributions, emphasizing his keen market insights, strategic decision-making abilities, and effective leadership within the committee.\n\nUnder his guidance, One Equity Partners has successfully navigated market volatilities, identifying and capitalizing on high-value investment opportunities that align with the firm\'s long-term vision and risk management criteria. Keiley\'s expertise in sector-specific trends, particularly in technology and healthcare, has been instrumental in shaping the firm\'s investment approach, resulting in robust fund performance and superior returns for investors.\n\nHis commitment to fostering a culture of excellence and innovation within the team has further solidified One Equity Partners\' position in the market, promising continued growth and success in the competitive private equity landscape.\n\nHarry will be launching his next fund in 2025. Harry has already shared early thoughts about the fund after successfully out performing the market and other funds.'},
                {entityType: 'One Equity Partners Meeting Prep', entityTypeUrl: 'www.google.com', briefType: 'Summary of previous Management meeting notes Management Meeting Preparation for Project Screen'},
                {entityType: 'Project Radial Meeting', entityTypeUrl: 'www.google.com', briefType: 'Deal and Relationship summary for Management Meeting'},
            ];

            this.column_fund = [
                { label: 'Deals', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
                { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
            ];

            
        }

        // BridgeWater Associates strts here
        
        else if (this.recordId == '0018c00002rOVKUAA4') {
            this.isMyFunds = false;
            this.isHulian=true;
            this.isInstitutionRecord = true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isPrimaryDeals = true;
            this.isIntractionCardCLP = false; //restore old code dated 09-10-2024 (This change made on dated 17-10-2024)
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = false;
            this.isFundCoInvestmentBtnCirrusLPBridge = true;
            this.NoCenterMsg = "";
            this.columns_primarydeal = [
                { label: 'Deal Name', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
                // { label: 'Type', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Stage', fieldName: 'stage', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'stage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'stage' }, title: { fieldName: 'stage' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];

             this.columns_secondarydeal = [
                { label: 'Deal Name', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
                // { label: 'Type', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Stage', fieldName: 'stage', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'stage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'stage' }, title: { fieldName: 'stage' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];

            
            this.data_company = [
                { entityType: 'CalSTRS', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com' },
                { entityType: 'Mercer', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com' },
                { entityType: 'Allianz Capital Partners', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Ontario Teachers’ Pension Plan', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Makena Capital', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'GIC', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                //{ entityType: 'Calstrs', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOXsnAAG/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'APG Asset Management', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Norges Bank', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Canadian Pension Plan', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'NZ Super Fund', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'ABP', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                 { entityType: 'PGGM', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'PSP Investments', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'ATP', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            //data table : Contacts (33)0
            this.data3 = [
               { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Priya Nair', role: 'Head of Quant Research', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '6', eamilUrl: 'd.gross@tlkgroup.com', eamil: '5', },
                { downloadIcon: 'utility:download',dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lawrence Deangelo', role: 'Head of ESG Strategy', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '5', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '4', },
                { downloadIcon :'', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Elaine Wu', role: 'Secondaries Lead', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'b.steele@tlkgroup.com', eamil: '3', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Richard Klein', role: 'Client Strategy Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'b.steele@tlkgroup.com', eamil: '2', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Daniel Chen', role: 'Senior Macro Strategist', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'b.steele@tlkgroup.com', eamil: '2', },

              
            
            ];

            this.data = [
            ];

            this.data_fund = [
               {entityType: 'Project Screens', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com'},
                {entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
                {entityType: 'Project Blackwell', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'}, 
                {entityType: 'Project Razor', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                 {entityType: 'Project Nitro', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Concentration', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Ikarus', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Project Photon', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            ];

            this.data_primarydeal = [
                {dealName: 'Bridgewater Alpha Expansion', dealUrl: 'https://cirruscapital.lightning.force.com/lightning/r/navpeII__Pipeline__c/a0F8c00000o4SAKEA2/view', stage: 'In Review', investment: 'IC Review', date: '05/20/2025'},
                {dealName: 'ESG Integration Pilot', dealUrl: 'www.google.com', stage: 'Ongoing Collaboration', date: '05/14/2025'},
                {dealName: 'AI Risk Early Warning Model', dealUrl: 'www.google.com', stage: 'Pilot Analysis', date: '05/10/2025'},
                {dealName: 'Consultant Ratings Project', dealUrl: 'www.google.com', stage: 'Research Phase', date: '04/28/2025'},

];

            this.data_secondarydeal = [
                {dealName: 'Bridgewater Strategic Fund II Secondary', dealUrl: 'www.google.com', stage: 'Evaluating Terms', investment: '$7,500,000', date: '05/18/2025'},
                
            ];

            this.data_Deal = [];
            this.data_people = [
                { entityType: 'Tiffany Black', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t00004A7Kc8AAF/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'John Stone', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Maggie Smalls', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Pat King', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Ismail Khan', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_theme = [
                {entityType: 'ESG Energy ', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
                {entityType: 'Emerging Markets', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BufaWAAR/view'},
                {entityType: 'Large PE Funds (over $1bn)', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BVGeZAAX/view'}
            ];
            this.data_clip = [
                {entityType: 'Assessment - Harry Keiley', entityTypeUrl: 'www.google.com', briefType: 'Harry Keiley, a key member of the investment committee at One Equity Partners, has played a pivotal role in steering the firm’s strategic direction and enhancing its investment portfolio. This internal analysis highlights Keiley\'s significant contributions, emphasizing his keen market insights, strategic decision-making abilities, and effective leadership within the committee.\n\nUnder his guidance, One Equity Partners has successfully navigated market volatilities, identifying and capitalizing on high-value investment opportunities that align with the firm\'s long-term vision and risk management criteria. Keiley\'s expertise in sector-specific trends, particularly in technology and healthcare, has been instrumental in shaping the firm\'s investment approach, resulting in robust fund performance and superior returns for investors.\n\nHis commitment to fostering a culture of excellence and innovation within the team has further solidified One Equity Partners\' position in the market, promising continued growth and success in the competitive private equity landscape.\n\nHarry will be launching his next fund in 2025. Harry has already shared early thoughts about the fund after successfully out performing the market and other funds.'},
                {entityType: 'One Equity Partners Meeting Prep', entityTypeUrl: 'www.google.com', briefType: 'Summary of previous Management meeting notes Management Meeting Preparation for Project Screen'},
                {entityType: 'Project Radial Meeting', entityTypeUrl: 'www.google.com', briefType: 'Deal and Relationship summary for Management Meeting'},
            ];

            this.column_fund = [
                { label: 'Deals', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
                { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
            ];

            
        }
        // BridgeWater Associates ends here
        //Vista OEP
        else if (this.recordId == '0018c00002rOSRTAA4') {
            this.isHulian=true;
            this.isInstitutionRecord = true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = true;
            this.NoCenterMsg = "";
            this.columns_myFund = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
                { label: 'Type', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Status', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];
            this.data_company = [
                { entityType: 'Mercer Consulting', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002clcS4AAI/view', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'One Equity Partners', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: '360Training', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002rOSRTAA4/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Catalyst Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Blue Ridge Solutions', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Chicago Teachers Pension Fund', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Carlyle Group', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Groundworks', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Cisive', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002e5HhWAAU/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Alaska Retirement Management Fund', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Cambridge Associates', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            //data table : Contacts (33)0
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00003M3Cy9AAF/view', ContactsReferences: 'Jack Armstrong', role: 'Sr. Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '5', eamilUrl: 'd.gross@tlkgroup.com', eamil: '14', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Domnique Fuller', role: 'Sr. Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
                { downloadIcon :'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Liz Strong', role: 'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '5', eamilUrl: 'b.steele@tlkgroup.com', eamil: '10', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Marsha Knowles', role: 'Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
            ];

            this.data = [
            ];

            this.data_fund = [
                {entityType: 'Vista Equity Buyout III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'OEP Growth Fund VII', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'Vista Equity Buyout V', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/navpeII__Pipeline__c/a0F8c00000o4SAKEA2/view', tier: '1', tierUrl: 'www.google.com'}, 
            ];

            this.data_myFund = [
                {dealName: 'Vista Equity Buyout III', dealUrl: 'https://cirruscapital.lightning.force.com/lightning/r/navpeII__Pipeline__c/a0F8c00000o4SAKEA2/view', status: 'Private Equity', investment: 'IC Review', date: '07/29/2023'},
                {dealName: 'Vista Global Growth II', dealUrl: 'www.google.com', status: 'Credit', investment: 'Declined', date: '12/20/2022'},
                {dealName: 'Vista Tech EM IV', dealUrl: 'www.google.com', status: 'Hedge Fund', investment: 'Invested', date: '08/10/2022'},
                {dealName: 'Vista Emerging Markets II', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Declined', date: '03/03/2022'},
                {dealName: 'Vista Growth IV', dealUrl: 'www.google.com', status: 'Private Equity', investment: 'Invested', date: '01/15/2022'},
                {dealName: 'Vista Global Growth', dealUrl: 'www.google.com', status: 'Credit', investment: 'Declined ', date: '09/23/2021'},
            ];

            this.data_coinsvestment = [
                {dealName: 'Cisive', dealUrl: 'www.google.com', status: 'Management Meeting', investment: '$8,000,000', date: '07/29/2023'},
                {dealName: '360Training', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '01/14/2023'},
                {dealName: 'Blue Ridge Solution', dealUrl: 'www.google.com', status: 'Closed', investment: '$10,000,000', date: '6/10/2022'},
            ];

            this.data_Deal = [];
            this.data_people = [
                { entityType: 'Marco Smith', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Amanda Stewart', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Paula Hayes', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Tim Courtney', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Raj Singh', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
            ];
            this.data_theme = [
                {entityType: 'ESG - Energy', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Theme__c/a0p3t00000VlvRnAAJ/view'},
                {entityType: 'Tier 1 Investors', entityTypeUrl: 'www.google.com'},
                {entityType: 'FinTech', entityTypeUrl: 'www.google.com'}
            ];
            this.data_clip = [
                {entityType: 'Allianz Meeting Prep', entityTypeUrl: 'www.google.com', briefType: 'Management Meeting Preperationg for Project Screen. Summary of previous Management meeting notes'},
                {entityType: 'Project Radial Meeting', entityTypeUrl: 'www.google.com', briefType: 'Deal and Relationship summary for Management Meeting'},
            ];
        }

        else if (this.recordId == '0018c00002eJMnmAAG') {
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Emily Cooper', role: 'Vice President, Customer Success', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'd.gross@tlkgroup.com', eamil: '3', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiago Brown', role: 'Chief Executive Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Dustin Huang', role: 'Vice President, Products', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Melissa Doyle', role: 'Chief Marketing Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '0', },
            ];

            this.data_people = [
                
                { entityType: 'Erin Gruber', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00002noffhAAA/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Chris Powers', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00002noffhAAA/view', tier: '1', tierUrl: 'www.google.com' },
            ];

            this.data_theme = [
            ];

            this.data_clip = [
            ];
        }
        
        else if(this.recordId=='0018c00002q9yYMAAY') {
            this.isHulian=true;
            this.isInstitutionRecord=true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = true;
            this.NoCenterMsg = "";
            this.columns_myFund = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
                { label: 'Status', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Investment Amount', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},
            
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
            ];
            this.data_company = [
                { entityType: 'Sofinnova Investments', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Southern Methodist University Endowment', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'EQT', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'New York City Public Pension Funds', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'NewVest', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Haines Family Trust', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Landmark Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'State Teachers Retirement System of Ohio', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Creador', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Jerome P. Greene & Associates', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Landmark Partners', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ]
            this.data_people = [
                { entityType: 'Margot Wirth', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/0033t000048tdppAAA/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Robert Sinclair', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Ruby Diaz', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Michael Yager', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Tim Delay', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
            ]
            this.data_theme = [
                {entityType: 'ESG - Energy', entityTypeUrl: 'www.google.com'}
            ];
            this.data_clip = [
                
            ];

            this.data_myFund = [
                {dealName: 'Cirrus IR Fund IV - Allianz', dealUrl: 'https://navatar48.lightning.force.com/lightning/r/navpeII__Fundraising__c/a0D3t000016j1R4EAI/view', status: 'Data Room Access', investment: '$10,000,000', date: '05/20/2022'},
                {dealName: 'Cirrus IR Fund III – Allianz', dealUrl: 'www.google.com', status: 'Committed', investment: '$15,000,000', date: '04/15/2019'},
                {dealName: 'Cirrus IR Fund II – Allianz', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '10/02/2017'},
                {dealName: 'Cirrus IR Fund I – Allianz', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2012'},
            ];

            this.data_coinsvestment = [
                {dealName: 'Senture', dealUrl: 'www.google.com', status: 'Soft Close', investment: '$7,500,000', date: '12/05/2022'},
                {dealName: 'Cisive', dealUrl: 'www.google.com', status: 'Declined', investment: '$10,000,000', date: '10/22/2022'},
                {dealName: 'Polyzen', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '07/02/2022'},
                {dealName: 'Aksia', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2022'},
                {dealName: '360Training', dealUrl: 'www.google.com', status: 'Closed', investment: '$6,500,000', date: '10/10/2021'},
                {dealName: 'TalkDesk', dealUrl: 'www.google.com', status: 'Declined', investment: '$3,750,000', date: '05/30/2021'},
            ];

            this.data_fund = [
                {entityType: 'Fund IV', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Fund III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Fund II', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}, 
                {entityType: 'Fund I', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}
            ];

            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Mounir Guen', role: 'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '10', eamilUrl: 'b.steele@tlkgroup.com', eamil: '15', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Svein Høgset', role: 'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'b.steele@tlkgroup.com', eamil: '8', },
                { downloadIcon :'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Anne-Gael Carlton', role: 'Partner', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michaela Neeb', role: 'Partner', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Steve Mack', role: 'Partner', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', }
            ]
        }


        else if(this.recordId=='0018c00002q9ybyAAA') {
            this.isHulian=true;
            this.isInstitutionRecord=true;
            this.isIntraction = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isDealHeading = false;
            this.isFundCoInvestmentBtnCirrusLP = true;
            this.isPrimerBroker1 = true;
            this.isAllRecordTypeVisbileTable = false;
            this.NoCenterMsg = "";
            this.data_company = [
                { entityType: 'Allianz', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002dRdeQAAS/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Southern Methodist University Endowment', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'New York City Public Pension Funds', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Haines Family Trust', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'State Teachers Retirement System of Ohio', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Jerome P. Greene & Associates', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ]
            this.data_people = [
                { entityType: 'Margot Wirth', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/0033t000048tdppAAA/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Robert Sinclair', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Ruby Diaz', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Michael Yager', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Tim Delay', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
            ]
            this.data_theme = [
                {entityType: 'ESG - Energy', entityTypeUrl: 'www.google.com'}
            ];
            this.data_clip = [
                
            ];

            this.data_myFund = [
                {dealName: 'Cirrus IR Fund IV - Allianz', dealUrl: 'https://navatar48.lightning.force.com/lightning/r/navpeII__Fundraising__c/a0D3t000016j1R4EAI/view', status: 'Data Room Access', investment: '$10,000,000', date: '05/20/2022'},
                {dealName: 'Cirrus IR Fund III – Allianz', dealUrl: 'www.google.com', status: 'Committed', investment: '$15,000,000', date: '04/15/2019'},
                {dealName: 'Cirrus IR Fund II – Allianz', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '10/02/2017'},
                {dealName: 'Cirrus IR Fund I – Allianz', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2012'},
            ];

            this.data_coinsvestment = [
                {dealName: 'Senture', dealUrl: 'www.google.com', status: 'Soft Close', investment: '$7,500,000', date: '12/05/2022'},
                {dealName: 'Cisive', dealUrl: 'www.google.com', status: 'Declined', investment: '$10,000,000', date: '10/22/2022'},
                {dealName: 'Polyzen', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '07/02/2022'},
                {dealName: 'Aksia', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2022'},
                {dealName: '360Training', dealUrl: 'www.google.com', status: 'Closed', investment: '$6,500,000', date: '10/10/2021'},
                {dealName: 'TalkDesk', dealUrl: 'www.google.com', status: 'Declined', investment: '$3,750,000', date: '05/30/2021'},
            ];

            this.data_fund = [
                {entityType: 'Fund IV', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Fund III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Fund II', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}, 
                {entityType: 'Fund I', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}
            ];

            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t00004A7Kc8AAF/view', ContactsReferences: 'James Rodriguez', role: 'Executive Director, Equity Sales', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '10', eamilUrl: 'b.steele@tlkgroup.com', eamil: '15', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Amanda Foster', role: 'Vice President, Fixed Income Trading', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'b.steele@tlkgroup.com', eamil: '8', },
                { downloadIcon :'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Richard Blake', role: 'Managing Director, M&A Advisory', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'b.steele@tlkgroup.com', eamil: '4', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Caroline Smith', role: 'Associate, Structured Products', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Chang', role: 'Executive Director, FX Trading', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
            ]
        }
    }
    //Quick Note
    open_quickNoteModal() {
        this.openModal = true;
    }
    close_quickNoteModal() {
        this.openModal = false;
    }

    showHideNotification(event){
        const element = this.template.querySelector('[data-id="showHideToggle_Id"]');
        element.classList.toggle('slds-hide');
    }

    openFilterDiv(event){
        this.template.querySelector(".filterDiv").classList.toggle('show_hide');
    }
    closeFilter(event){
        this.template.querySelector(".filterDiv").classList.remove('show_hide');
    }
    
    get options() {
        return [
            { label: 'Firms', value: 'Firms'},
            { label: 'People', value: 'People' },
            { label: 'Products', value: 'Deals' },
            { label: 'Themes', value: 'Themes' },
            { label: 'Clips', value: 'Clips' },
        ];        
    }

    get options_ins() {
        return [
            { label: 'Firms', value: 'Firms'},
            { label: 'People', value: 'People' },
            { label: 'Deals', value: 'Deals' },
            { label: 'Themes', value: 'Themes' },
            { label: 'Clips', value: 'Clips' },
        ];  
            
    }
    
    handleReferenced(event){
        this.value = event.detail.value;
        if(this.value=='Firms'){
            this.companyData = true;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = false;
        }else if(this.value=='People'){
            this.companyData = false;
            this.peopleData = true;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = false;
        }else if(this.value=='Deals'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = true;
            this.themesData = false;
            this.clipsData = false;
        }else if(this.value=='Themes'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = true;
            this.clipsData = false;
        }else if(this.value=='Clips'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = true;
        }
    }

    handleReferenced_ins(event){
        this.value = event.detail.value;
        if(this.value=='Firms'){
            this.companyData = true;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = false;
        }else if(this.value=='People'){
            this.companyData = false;
            this.peopleData = true;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = false;
        }else if(this.value=='Deals'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = true;
            this.themesData = false;
            this.clipsData = false;
        }else if(this.value=='Themes'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = true;
            this.clipsData = false;
        }else if(this.value=='Clips'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = true;
        }
    }
    column_company = [
        { label: 'Firms', fieldName: 'entityTypeUrl', type: 'url',  hideDefaultActions: true, 
        typeAttributes: {
            label: {
                fieldName: 'entityType', 
            }, 
            target: '_self', 
            tooltip: {
                fieldName: 'entityType'
            }}
        },

        {
            label: 'Times Referenced',iconName:'utility:number_input',
            type: 'button',
            initialWidth: 100,
            typeAttributes: {
                label: {fieldName: 'tier'},
                variant: 'base',
                name:'tier',
                tooltip: {fieldName: 'tier'}
            },
            cellAttributes: { alignment: 'center'}
        }
    ];

    handleRowActionsRedirect(event){
        console.log('Row Name', event.detail.row.entityType)
        if (event.detail.row.entityType == 'ESG – Energy'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rmmsAAA',
                    actionName: 'view'
                }
            });
        } else if (event.detail.row.entityType == 'Payroll & Benefits Deals - $25 to $100mn'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rkt5AAA',
                    actionName: 'view'
                }
            });
        } else if (event.detail.row.entityType == 'Senture – Early Look'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rl23AAA',
                    actionName: 'view'
                }
            });
        }
    }

    handleRowActions1(event) {
        if(event.detail.row.tier==='5'){
            alert(event.detail.row.tier)
        }   

        else if(event.detail.row.tier==='3'){
            alert(event.detail.row.tier)
        }
    }

    handleRowActions(event) {
        if(event.detail.row.tier==='5') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
                    timeRefname:event.detail.row.tier,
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
        else if(event.detail.row.tier==='3'){
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    tier:true,
                    timeRef:true,
                    timeRefname:event.detail.row.tier,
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

        else if(event.detail.row.tier==='6'){
            
            var compDefinition = {
                componentDef: "c:viewAllPopupScreenCLP",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    tier:true,
                    timeRef:true,
                    timeRefname:event.detail.row.tier,
                    //interaction:true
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

        else if(event.detail.row.tier==='8'){
            var compDefinition = {
                componentDef: "c:viewAllPopupScreenCLP",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    tier:true,
                    timeRef:true,
                    timeRefname:event.detail.row.tier,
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

        else if(event.detail.row.tier==='12'){
            
            var compDefinition = {
                componentDef: "c:viewAllPopupScreenCLP",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    tier:true,
                    timeRef:true,
                    timeRefname:event.detail.row.tier,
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

        else if(event.detail.action.name==='people') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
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
        else if(event.detail.action.name==='deal') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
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

        else if(event.detail.row.entityType==='entityType'){
            alert("testing");
        }

        else if(event.detail.row.entityType==='Assessment - Harry Keiley') {
            const objChild = this.template.querySelector('c-clip-View-Pop-C-L-P');
            objChild.openModal_clips(this.recordId);
        }

        else if(event.detail.row.entityType==='Survey Highlights: Citadel 2024 Performance') {
            const objChild = this.template.querySelector('c-clip-View-Pop-C-L-P');
            objChild.openModal_clips(this.recordId);
        }

        if(event.detail.action.name==='clipName') {
            const objChild = this.template.querySelector('c-clip-View-Pop-C-L-P');
            objChild.openModal_clips(this.recordId);
        }
        
    }
    
    /* change phase 2*/
    handlePillsClick(){
        const objChild = this.template.querySelector('c-all-Interaction-Pop');
        objChild.openModal2('All Interactions With Name of Company');
    }
    column_people = [
        { label: 'People', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100, fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'people', tooltip: {fieldName: 'tier'}} },
        
    ];
    column_Deal = [
        { label: 'Product/Investment',fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
    // { label: 'Times Mentioned in Interactions', initialWidth: 5,fieldName: '', type: 'url', cellAttributes: {class: '', alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: '', }, variant: 'base',name:'deal', tooltip: {fieldName: ''}} },
        { label: 'Times Mentioned in Interactions',initialWidth: 100,fieldName: 'tierUrl',type: 'button',cellAttributes:{ class: 'text-black-icon-removed',alignment: 'center'},target: '_blank', hideDefaultActions: true, typeAttributes: { label: { fieldName: 'tier' },variant: 'base',name:'deal', tooltip: { fieldName: 'tier' }}},
        
    ];
    
    //data table : Fund
    data_fund = [
        {entityType: 'Project Cue', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
        {entityType: 'Project Barca', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    ];
    column_fund = [
        { label: 'Funds', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
    ];

    data_theme = [
        {entityType: 'Project Cue', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com'}, 
        {entityType: 'Project Barca', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com'},
        {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com'},
        {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com'},
        {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com'},
        {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com'},
        {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
    ];
    column_theme = [
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'theme', target: '_blank', tooltip: {fieldName: 'entityType'}}},
    ];

    data_clip = [
        {entityType: 'Project Cue', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'}, 
        {entityType: 'Project Barca', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
    ];
    column_clip = [
        { label: 'Clips', fieldName: 'entityTypeUrl', type: 'button', initialWidth:200, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, name: 'clipName', target: '_blank', variant: 'base', tooltip: {fieldName: 'entityType'}},cellAttributes:{ class: 'text-blackTruncate'}},

        { label: 'Summary', fieldName: 'briefType',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'briefType' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'briefType' }, title: { fieldName: 'briefType' }},cellAttributes:{ class: 'text-black'}},
    ];
    columns3 = [
        {type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'downloadIcon'}, variant: 'base',name:'download', title: 'Add Contact'}},

        { type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
        
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_self', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Role', fieldName: 'roleUrl', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];
    columns = [
        { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},

        { label: 'Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Highest Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
   ];
   
   data_myFund = [
    {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', investment: '100000', date: '4/13/2022'},
];

columns_myFund = [
    { label: 'Fundraisings Name', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},

    { label: 'Status', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Investment Amount', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
];

data_coinsvestment = [
    {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', investment: '100000', date: '4/13/2022'},
];

columns_coinsvestment = [
    { label: 'Company', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},

    { label: 'Status', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Investment Amount', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
];

   handleContactRow(event){
    if(event.detail.action.name==='deal') {
        var compDefinition = {
            componentDef: "c:contactDeallistPopup",
            attributes: {
                propertyValue: "100",
                recordId: this.recordId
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
    else if(event.detail.action.name==='call'){
        var compDefinition = {
            componentDef: "c:viewMeetingPopUp",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                interaction:false,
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
    else if(event.detail.action.name==='email'){
        var compDefinition = {
            componentDef: "c:viewAll",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                timeRefname: event.detail.row.ContactsReferences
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
    else if(event.detail.action.name==='download'){
        this.publishEvent('Account.New_Contact');  
    }
    else if(event.detail.action.name==='connections'){
        var compDefinition = {
            componentDef: "c:connectionsPopupCLP",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                timeRefname: event.detail.row.ContactsReferences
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

   handleRedirect(){
    this[NavigationMixin.Navigate]({
        type: 'standard__recordPage',
        attributes: {
            recordId: recordId, // pass the record id here.
            actionName: 'edit',
        },
    });    
    }

    handleNewContact(){
        this.publishEvent('Account.New_Contact');  
        };   
    
        handleNewDeal_comp(){
        this.publishEvent('Account.New_Sourced_Deal');     
        }

        handleNewDeal_firm(){ 
            this.publishEvent('Account.New_Sourced_Deal');   
         }

         handleNewDeal_Lender(){    
            this.publishEvent('Account.New_Financing1');   
         }

         handleNewDeal_Institution(){    
            this.publishEvent('Account.New_Fundraising');   
         }

         handleNewDeal_Advisor(){
            this.publishEvent('Account.New_Affiliation');
         }

         handleNewDeal_PrivateEquity(){
            this.publishEvent('Account.New_Deal');
         }
         
         handleNewDeal_PrivateEquity_SourcedFirm(){
            this.publishEvent('Account.New_Sourced_Deal');
         }

         get optionsInterExter() {
            return [
                { label: 'Funds', value: 'funds_PrivateEquity'},
                { label: 'Sourced', value: 'sourced_PrivateEquity'},
            ];
        }

        get optionsInstitution() {
            return [
                { label: 'Funds', value: 'myFunds'},
                { label: 'Co-Investments', value: 'coInsvestments'},
            ];
        }

        get optionsInstitution1() {
            return [
                { label: 'Funds', value: 'myFunds'},
                { label: 'Direct', value: 'direct'},
            ];
        }

        get optionsInstitution2() {
            return [
                { label: 'Primary', value: 'primaryDeal'},
                { label: 'Secondary', value: 'secondaryDeal'},
            ];
        }

        handleReferencedinterexter(event){
            this.valueinterexter = event.detail.value;
            if(this.valueinterexter == 'funds_PrivateEquity'){
                this.isFundTabPopup = true;
                this.isSourcedTabPopup = false;
            }
            else{
                this.isFundTabPopup = false;
                this.isSourcedTabPopup = true;
            }           
        }

        handleReferencedInstituion(event){
            this.valueInstitution = event.detail.value; 
            if(this.valueInstitution == 'myFunds'){
                this.isMyFunds = true;
                this.isCoInvestiment = false;
                this.isAddDealIcon_Institution = false;
                this.isAddDealIcon_Institution_n = true;
            }
            else{
                this.isMyFunds = false;
                this.isCoInvestiment = true;
                this.isAddDealIcon_Institution_n = false;
                this.isAddDealIcon_Institution = true;
            }
        }


        // for BridgeWater Associates strts here
        handleReferencedInstituion2(event){
            this.valueInstitution2 = event.detail.value; 
            if(this.valueInstitution2 == 'primaryDeal'){
                this.isPrimaryDeals = true;
                this.isSecondaryDeals = false;
                this.isAddDealIcon_Institution = false;
                this.isAddDealIcon_Institution_n = true;
            }
            else{
                this.isPrimaryDeals = false;
                this.isSecondaryDeals = true;
                this.isAddDealIcon_Institution_n = false;
                this.isAddDealIcon_Institution = true;
            }
        }
        // For BridgeWater Associates ends here
        addfundraisingpop = false;
        handleNecwDeal_Institution_lwc(){
            this.addfundraisingpop = true;
        }
        addfundraisingpopCo = false;
        handleNecwDeal_Institution_lwc_co(){
            this.addfundraisingpopCo = true;
        }
        closeExport(){
            this.addfundraisingpop = false;
            this.addfundraisingpopCo = false;
        }

        valuesorting = 'Date';
        get optionsforsorting() {
            return [
                { label: 'Date', value: 'Date' },
                { label: 'Stage', value: 'Stage' },
         
            ];
        }
        get optionsforsortingDeal() {
            return [
                { label: 'Date', value: 'Date' },
                { label: 'Stage', value: 'Stage' },
                { label: 'Highest Stage', value: 'Highest Stage' },
            ];
        }
        get optionsforsortingInstitution() {
            return [
                { label: 'Date', value: 'Date' },
                { label: 'Status', value: 'Status' },
            
            ];
        }
        handleChangesorting(event) {
            this.value = event.detail.value;
        }
        lookalert(){
            alert("Take dropdown UI code from phase1, from customlookuplwc,check in Dev Org");
        }
   //This fuction used for styling
   renderedCallback() {
   

    const style = document.createElement('style');
    style.innerText = `.tabhead span.slds-truncate {
        display:block !important;
    }
    .text-black button.slds-button{
        color:#000 !important;
        white-space: nowrap;
        text-overflow: ellipsis;
        max-width: 100%;
        display: block;
        overflow: hidden;
        cursor : text;
    }

    .text-black-icon-removed{
        color:#000 !important;
        white-space: nowrap;
        text-overflow: ellipsis;
        max-width: 100%;
        display: block;
        overflow: hidden;
        cursor : text;
    }

    .hiddenn button.slds-button{
    display:none;

    }

    
    .text-blackTruncate button.slds-button{
        white-space: nowrap;
        text-overflow: ellipsis;
        max-width: 100%;
        display: block;
        overflow: hidden;
        cursor : pointer;
    }
    
    .slds-button:active{
        border:none;
    }
    .tabcont .slds-scrollable_y{
        overflow-y: auto !important;
    }
    .slds-th__action{
        background: #f3f3f3 !important;
    }
    .radioBtnsInterExter span.slds-radio_faux{
        white-space: nowrap;
    }
    @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
        .slds-table_header-fixed_container.slds-scrollable_x{
            overflow-x: hidden;
        }
    }
    .radioBtnsInterExter .slds-form-element__label{
        display:none;
    }
    .radioBtnsInterExter .slds-radio_button__label{
        background: #787878;
        color: #fff;
    }
    .radioBtns .slds-form-element__label{
        display:none;
    }
    .logcallbtn .slds-icon{
        fill:#0176d3;
    }
    .addMinus .slds-icon{
        fill: #0176d3;
    }
   
    .bg-color-blue .slds-icon{
        fill:#fff;
    }
    .bg-blu-icon svg.slds-icon.slds-icon_xx-small{
        position: relative;
        bottom: 5px;
        right: 3px;
        width: 14px;
        height: 14px;
    }
    .shadowremovedatatable .slds-th__action {
        background: #f3f3f3 !important;
        box-shadow: none;
    }
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action,
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
    .shadowremovedatatable .slds-is-resizable .slds-th__action:focus,
    .shadowremovedatatable .slds-is-resizable .slds-th__action:focus:hover,
    .shadowremovedatatable .slds-table th:focus,
    .shadowremovedatatable .slds-table th.slds-has-focus,
    .shadowremovedatatable .slds-table [role="gridcell"]:focus,
    .shadowremovedatatable .slds-table [role="gridcell"].slds-has-focus,
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th,
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        box-shadow: none !important;
    }
    .shadowremovedatatable .slds-th__action:focus,
    .slds-th__action:hover,
    .shadowremovedatatable .slds-table tr:hover {
        box-shadow: none !important;
    }
    .shadowremovedatatable .slds-th__action {
        background: #f3f3f3 !important;
    }
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th {
        background: none !important;
    }
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        background: none !important;
    }
    .shadowremovedatatable .slds-button:focus {
        box-shadow: none;
    }
    .shadowremovedatatable .slds-button:active {
        border: none;
    }
    .shadowremovedatatable .slds-text-link:hover button.slds-button:hover,
    .shadowremovedatatable .slds-text-link:focus button.slds-button:focus {
        text-decoration: none !important;
    }
    .truncate_text_themes .slds-truncate {
        padding-right: 14px;
    }
    .sortedbycss .slds-combobox__input{
        border: none;
        background: none;
        padding-top: 1px;
        color:#0176d3;
    }
    .sortedbycss .slds-combobox__input:focus, .slds-combobox__input.slds-has-focus{
        box-shadow: none;
    }
    .sortedbycss label.slds-form-element__label{
        display: none;
    }
    .sortedbycss .slds-icon-utility-down .slds-icon{
        fill:#0176d3;
    }
    .sortedbycss .slds-combobox__input-value{
        color:#0176d3;
        padding-left:5px;
        padding-right:25px;
    }
    .info .slds-icon:hover {
        fill: #355d96;
    }
    .sortedbycss span.slds-truncate{
        font-size:12px;
    }
    .sortedbycss .slds-dropdown_fluid{
        min-width: 7rem !important;
        max-width: 100% !important;
        width: 100% !important;
        z-index:9;
    }
    .sortedbycss .slds-listbox__option{
        padding: 0.5px 10px;
    }
    .slds-popover.slds-popover_tooltip.slds-nubbin_bottom-left{background-color: #16325c !important;}
    .sortedbycss .slds-listbox__option-icon{
        display:none;
    }
    @media (max-width: 1512px) {
        .sortedbycss .slds-combobox__input{
            border: none;
            background: none;
            padding-top: 1px;
            color:#0176d3;
            padding-left: 3px;
            padding-right: 25px;
        }
    }
    @media (max-width: 64em) {
    .slds-radio_button .slds-radio_faux, .slds-radio_button .slds-radio--faux, .slds-radio--button .slds-radio_faux, .slds-radio--button .slds-radio--faux{
        padding-left: 8px;
        padding-right: 8px;
        }
    }
       `;
    this.template.querySelector('.main-Container')?.appendChild(style);
    
    console.log(this.isRendered);
    
    let datatableHeader = document.createElement('style');
    let iconColor = document.createElement('style');
    let cardHeadingColor = document.createElement('style');
    let DealDataTableBox = document.createElement('style');
    let cardFooter = document.createElement('style');
    let tableRowHeight = document.createElement('style');
    // let tableHeaderColumnCenter = document.createElement('style');
    let tableHeaderColumnCenterReference = document.createElement('style');
    let buttonGroup = document.createElement('style');
    let tableBckNone = document.createElement('style');
    // let borderNone = document.createElement('style');
    let rowBackgrounHover = document.createElement('style');
    // let addBtn = document.createElement('style');
    let removeFocusCell = document.createElement('style');
    let showUnderlineTableCell = document.createElement('style');
    let showTootil_hide_slds_truncate = document.createElement('style');
    // let addMinusBtns = document.createElement('style');
    
    // addMinusBtns.innerText = `.addMinus .slds-button{
    //     height:30px;
    //     width:30px;
    //     border: none;
        
    // }`
    showUnderlineTableCell.innerText = '.dealDataTable table tr th .slds-button:hover {text-decoration: underline !important}';
    // addBtn.innerText = `.cls_butonSize1 .slds-button{white-space: nowrap !important; padding: 0px 10px 2px !important;}
    //     .cls_butonSize1 lightning-primitive-icon{
    //         display:flex;
    //     }`;

    // borderNone.innerText = `.cur_point_div .slds-card{    
    //         -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
    //         box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
    //     }`;

    tableBckNone.innerText = `.contactDataTable .slds-th__action:hover, .dealDataTable .slds-th__action:hover, .companyTable .slds-th__action:hover, .dealTable .slds-th__action:hover, .peopleTable .slds-th__action:hover, .viewallScreen .slds-th__action:hover, .tableHeader .slds-th__action:hover{
            background:none !important;
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }
        .companyTable .slds-table, .dealTable .slds-table, .dealTable1 .slds-table, .peopleTable .slds-table{
           background: #f3f3f3;
        }
    .slds-table_header-fixed_container{
            background:#fff !important;
        }
    .slds-table tbody tr{
        height:40px !important;
    }    
    @media only screen and (max-width:1550px) and (min-width:1480){
        .slds-scrollable_x{
            overflow-x:hidden !important;
       }
   }
   `;

    rowBackgrounHover.innerText = `.contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
        background: none !important;
    }`;
    
    buttonGroup.innerText = `.radioBtns .slds-button.slds-radio_button{
        width:20%;
        display:inline-flex;
        }
        .radioBtns .slds-radio_faux{
            padding: 0px 7px !important;
            width: 100%;
            display: inline-block;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .radioBtns .slds-radio_button-group{
            width:100%;
            border:none !important;
        }
        .radioBtns .slds-radio_button__label{
            display: inline-block;
            width: 100%;
            background: #787878;
            color: #fff;
        }
        @media (max-width: 72em) {
            .radioBtns .slds-button.slds-radio_button{
                width: initial;
                display: grid;
                grid-auto-columns: auto;
            }
            .radioBtns .slds-radio_faux{
                padding: 0px 0.51em 0px 0.51em !important;
                font-size: 12px;
            }
            .radioBtnsInterExter .slds-radio_faux{
                padding: 0px 14px !important;
            }
            
        }`;

    removeFocusCell.innerText = `
    .slds-table .slds-button:active{
        box-shadow:none !important;
        background:none !important;}`;   

    showTootil_hide_slds_truncate.innerText = '.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .contactDataTable table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}';
    
    datatableHeader.innerText = `.slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}
    ds-has-focus.slds-is-resizable .slds-th__action, .slds-has-focus.slds-is-resizable .slds-th__action:focus, .slds-has-focus.slds-is-resizable .slds-th__action:hover, .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover, .slds-is-resizable .slds-th__action:focus, .slds-is-resizable .slds-th__action:focus:hover{box-shadow:none !important;background:none !important}
    .slds-button:focus {box-shadow:none !important;}
    .productTagCls table tr th:nth-child(2) .slds-th__action .slds-truncate {display: block !important}
    `;

    iconColor.innerText = '.contactDataTable td .slds-icon, .tabDataTable .slds-icon{fill: #0070D2}';   

    cardHeadingColor.innerText = '.slds-card__body .slds-text-align_left{fill: #0070D2}';

    DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{ height:41px;}';

    // cardFooter.innerText = '.slds-card__footer p{font-size: 14px; color: #006DCC}';

    // tableHeaderColumnCenter.innerText = '.contactDataTable .slds-grid_vertical-align-center, .tabDataTable .slds-grid_vertical-align-center{display: flex; align-items: center; justify-content: center;}';

    tableHeaderColumnCenterReference.innerText = `.slds-grid_vertical-align-center{display: flex;justify-content: center;}`;
    
    // this.template.querySelector('.addMinus').appendChild(addMinusBtns); 
    // this.template.querySelector('lightning-button').appendChild(addBtn);
    this.template.querySelector('lightning-datatable').appendChild(showUnderlineTableCell);
    this.template.querySelector('lightning-datatable').appendChild(tableBckNone);       
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroup);
    this.template.querySelector('lightning-datatable').appendChild(datatableHeader);
    this.template.querySelector('lightning-datatable').appendChild(iconColor);
    this.template.querySelector('lightning-datatable').appendChild(cardHeadingColor);
    this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox);
    // this.template.querySelector('lightning-card').appendChild(cardFooter);
    // this.template.querySelector('lightning-card').appendChild(tableHeaderColumnCenter);
    // this.template.querySelector('lightning-card').appendChild(borderNone);
    this.template.querySelector('.iconC').appendChild(tableHeaderColumnCenterReference);
    this.template.querySelector('lightning-datatable').appendChild(rowBackgrounHover);
    this.template.querySelector('lightning-datatable').appendChild(removeFocusCell);
    this.template.querySelector('lightning-datatable').appendChild(showTootil_hide_slds_truncate);
    
    
} 
}
//nikita 10 - 22 - 4:38