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

export default class Account_insight_PERE extends NavigationMixin(LightningElement) {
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
    isShowDealSection = true;
    isAddDealIcon_Company = true;
    isAddDealIcon_firm = true;
    isAddDealIcon_Institution = true;
    isAddDealIcon_Institution_n = true;
    isAddDealIcon_Lender = true;
    isAddDealIcon_Advisor = true;
    isAddDealIcon_PrivateEquity = true;
    isInstitutionRecord = false;
    isMyFunds = true;
    isCoInvestiment = false;
    isFundCoInvestmentBtn = false;
    isFundCoInvestmentBtnCirrusLP = false;
    isFundTabPopup = true;
    isSourcedTabPopup = false;
    isHulian=false;
    NoCenterMsg='No Deals'
    data_company = [];
    Filtervalue = [];
    isAdvisorTable = true;
    isPERETable = false;
    isIntraction = false;
    isIntractionCard = false;
    isPrimerBroker1 = false;
    isAllRecordTypeVisbileTable = true;
    isDealHeadingextra = false;

    // get optionsFilter() {
    //     return [
    //         { label: 'Email', value: 'email' },
    //         { label: 'Meetings', value: 'meetings' },
    //         { label: 'Calls', value: 'calls' },
    //     ];
    // }
// /*phase 2 */
//     clrChange(event){
//         let bgWhite = event.target.closest('.clrChange')
//         bgWhite.classList.add('red');
//     }
//        // notification popup
//        dismissNotification(event){
//         let dismissnoti = event.target.closest('.dismiss_notificationcss')
//         dismissnoti.classList.add('dynamicCSS');
//     }
// /*phase 2 */

/* for utility*/
// handleContactquickClickView(){
//     const objChild = this.template.querySelector('c-all-Interaction-View-pop');
//     objChild.openModal();
// }
//     handlequickClick(){
//         const objChild = this.template.querySelector('c-deal-Quick-Create');
//         objChild.openModal();
//     }
//     handleContactquickClick(){
//         const objChild = this.template.querySelector('c-contact-Quick-Create');
//         objChild.openModal();
//     }
//     handleFirmquickClick(){
//         const objChild = this.template.querySelector('c-firm-Quic-Create');
//         objChild.openModal();
//     }
/* for utility*/
/* for interaction cards subject popup*/
// taskViewpopup(){
//     const objChild = this.template.querySelector('c-view-Tasks-Pop');
//     objChild.openModal();
// }

// callViewpopup(){
//     const objChild = this.template.querySelector('c-view-Call-Popup');
//     objChild.openModal();
// }

// meetingCallEmailViewpopup(){
//     const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
//     objChild.openModal();
// }
/* for interaction cards subject popup end */    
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

      

        /*else if(this.recordId == '0015C00000rUNsxQAG'){
            this.fundsData = true;
        }*/

        /*else if(this.recordId == '0015C00000rUNsxQAG'){
            this.isDealHeading = false;            
        }*/

        // let parentThis = this;
        // this.template.addEventListener('click',function(e){                             
        //     console.log(JSON.parse(JSON.stringify(e.target.getAttribute("class"))),'check');
        //     if(e.target.classList.contains("cls_butonSize1")){
        //         console.log('check2')

        //     }else if(e.target.classList.contains("plus_1")){
        //         console.log('check1')
        //         const objChild = parentThis.template.querySelector('c-all-Interaction-Pop');
        //         objChild.openModal();
                
        //     }
        //     else if(e.target.classList.contains("subject_text")){
        //         console.log('check1')
        //         // window.open("https://www.google.com", '_blank');

        //     }
        //     else{
        //         let ele = e.target.closest(".cur_point_div")
        //         if(ele){
        //             console.log('check3');
        //             window.open("https://www.salesforce.com", '_blank');  
        //         }
        //     }
        // });            

        // this.data_company = [
        //     {entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        //     {entityType: 'Robert W. Baird', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        //     {entityType: 'Raymond James', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}, 
        //     {entityType: 'Lincoln International', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        //     {entityType: 'William Blair', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
        //     {entityType: 'Evergreen Advisors', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
        //     {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
        //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        //     {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', tier: '9', tierUrl: 'www.google.com'},
        //     {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
        //     {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
        //     {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
        //     {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
        //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        // ];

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
               
                { entityType: 'Abridge', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00003zXfFmIAK/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Sterling Solutions', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00003zXfdAIAS/view', tier: '1', tierUrl: 'www.google.com' },
                

                { entityType: 'Rivian', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'CloudLeap Solutions', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Palantir Technologies', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Snowflake', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Intel', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'ServiceTitan', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'GreenTech Innovations', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'FleetCor Technologies', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Datadog', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Nvidia', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },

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
                { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', highestStage:'Deal Received', date: '08/08/2022' },
                { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting',highestStage:'Management Meeting', date: '08/01/2022' },
                { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/25/2022' },
                { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '07/22/2022' },
                { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '07/20/2022' },
                { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Management Meeting', date: '07/19/2022' },
                { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/10/2022' },
                { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/05/2022' },
                { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/25/2022' },
                { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/17/2022' },
                { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '06/10/2022' },
                { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '06/04/2022' },
                { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/01/2022' },
                { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
                { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
            ];

            this.columns = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
        
                { label: 'Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Highest Stage', fieldName: 'highestStage',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'highestStage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'highestStage' }, title: { fieldName: 'highestStage' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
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
                // {entityType: 'Midwest Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Tech-Enabled Services Co-Investment Opportunities', entityTypeUrl: 'www.google.com'},
                // {entityType: 'TMJ – Early Look', entityTypeUrl: 'www.google.com'},
                // {entityType: 'West Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'TSD Global – Early Look', entityTypeUrl: 'www.google.com'},
                // {entityType: 'South Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Logistics Deals - $25 to $100mn', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Pacific Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Europe Tech', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Tier 1 Banks', entityTypeUrl: 'www.google.com'}, 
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


        // Mutual Funds LPL Financial starts here
        if (this.recordId == '001Ka00004WHPrTIAX') {
            this.isHulian = false;
            this.isShowDealSection = false;
            this.isInstitutionRecord = true;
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
               
                { entityType: 'Abridge', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00003zXfFmIAK/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Sterling Solutions', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00003zXfdAIAS/view', tier: '1', tierUrl: 'www.google.com' },
                

                { entityType: 'Rivian', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'CloudLeap Solutions', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Palantir Technologies', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Snowflake', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Intel', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'ServiceTitan', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'GreenTech Innovations', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'FleetCor Technologies', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Datadog', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Nvidia', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },

            ];

            //data table : Contacts (33)
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/003Ka00003xx1QxIAI/view', ContactsReferences: 'Jerald Gilbert', role: 'Sales Rep', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'd.gross@tlkgroup.com', eamil: '6', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Eric Siegert', role: 'Sales Director', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lawrence Deangelo', role: 'Sales Manager', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Carter', role: 'Sales Rep', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'e.petersen@tlkgroup.com', eamil: '2', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Mark Fisher', role: 'Sales Rep', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'c.mcclain@tlkgroup.com', eamil: '1', },
                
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
                // {entityType: 'Midwest Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Tech-Enabled Services Co-Investment Opportunities', entityTypeUrl: 'www.google.com'},
                // {entityType: 'TMJ – Early Look', entityTypeUrl: 'www.google.com'},
                // {entityType: 'West Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'TSD Global – Early Look', entityTypeUrl: 'www.google.com'},
                // {entityType: 'South Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Logistics Deals - $25 to $100mn', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Pacific Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Europe Tech', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Tier 1 Banks', entityTypeUrl: 'www.google.com'}, 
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
        //  Mutual Funds LPL Financial ends here
        if(this.recordId == '001Ka00004Z53PFIAZ'){
            this.isAdvisorTable = false;
            this.isPERETable  = true;
            this.data_company = [
                
                { entityType: 'Southeast Logistics Holdings', entityTypeUrl: 'www.google.com', tier: '16', tierUrl: 'www.google.com',},
                { entityType: 'CorePlus Office Holdings', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00004Z52zRIAR/view', tier: '7', tierUrl: 'www.google.com' },
                { entityType: 'Texas Industrial Partners', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Atlantic Distribution Group', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Sunbelt Industrial Ventures', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'MidSouth Logistics Platform', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'HarborPoint Office Partners', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'BlueRock Real Estate Holdings', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'IronGate Property Group', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Crescent Capital Properties', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                
            ];
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/003Ka000040FPRvIAO/view', ContactsReferences: 'Darcy Stacom', role: 'Vice Chairman, Capital Markets', dealUrl: 'www.google.com', deal: '7', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '6', eamilUrl: 'd.gross@tlkgroup.com', eamil: '9', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Doug Harmon', role: 'Vice Chairman, Capital Markets', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '5', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '8', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Adam Spies', role: 'Vice Chairman, Capital Markets', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '6', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Bob Knakal', role: 'Chairman, Capital Markets', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Mary Ann Tighe', role: 'CEO, Tri-State Region', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '4', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Chris Ludeman', role: 'Global President, Capital Markets', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lawrence DeAngelo', role: 'Managing Director, Capital Markets', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Eric Siebert', role: 'Senior Managing Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'e.petersen@tlkgroup.com', eamil: '3', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Carter', role: 'Managing Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'c.mcclain@tlkgroup.com', eamil: '2', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Mark Fisher', role: 'Managing Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'c.mcclain@tlkgroup.com', eamil: '1', },
            ];

            this.data = [
                { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', highestStage:'Deal Received', date: '08/08/2024' },
                { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting', highestStage:'Management Meeting', date: '08/01/2024' },
                { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Declined', highestStage:'Deal Received', date: '07/25/2024' },
                { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Closed', highestStage:'Closed', date: '07/22/2024' },
                { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'Declined', highestStage:'IOI Submitted', date: '07/20/2024' },
                { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Declined', highestStage:'Management Meeting', date: '07/19/2024' },
                { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Declined', highestStage:'Deal Received', date: '07/10/2024' },
                { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Declined', highestStage:'Deal Received', date: '07/05/2024' },
                { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed', highestStage:'Closed', date: '06/25/2024' },
                { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'Closed', highestStage:'Closed', date: '06/17/2024' },

            ];
        }
        if(this.recordId == '001Ka00004Z52zRIAR'){
            this.isAdvisorTable = false;
            this.isPERETable  = true;
            this.data_company = [
                
                { entityType: 'CBRE', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00004Z53PFIAZ/view', tier: '7', tierUrl: 'www.google.com' },
                { entityType: 'Newmark', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                
            ];
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Sarah Whitman', role: 'Vice Chairman, Capital Markets', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '0', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Daniel Brooks', role: 'Vice Chairman, Capital Markets', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '0', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Reynolds', role: 'Chairman, Capital Markets', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '0', },
                
            ];

            
        }

        if (this.recordId == '001Ka00003zXfFmIAK') {
            this.isAddDealIcon_Company = false;
            this.isHulian = false;
            this.isIntractionCard = true;
            this.isAdvisorTable = false;
            this.data_company = [
                
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view', tier: '1', tierUrl: 'www.google.com',},
                { entityType: 'Jefferies Financial Group', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com',},
                { entityType: 'Lazard Middle Market', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com',},
                
            ];

            //data table : Contacts (33)
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Shiv Rao', role: 'CEO, Founder', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Julia Chou', role: 'Chief Operating Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Zack Lipton', role: 'Chief Technology/Science Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', }
                
            ];

            this.data = [
                // { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', highestStage:'Deal Received', date: '08/08/2022' },
                // { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting',highestStage:'Management Meeting', date: '08/01/2022' },
                // { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/25/2022' },
                // { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '07/22/2022' },
                // { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '07/20/2022' },
                // { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Management Meeting', date: '07/19/2022' },
                // { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/10/2022' },
                // { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/05/2022' },
                // { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/25/2022' },
                // { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/17/2022' },
                // { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '06/10/2022' },
                // { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '06/04/2022' },
                // { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/01/2022' },
                // { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
                // { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
            ];

            this.columns = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
        
                { label: 'Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Highest Stage', fieldName: 'highestStage',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'highestStage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'highestStage' }, title: { fieldName: 'highestStage' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
           ];

            this.data_Deal = [
                // { entityType: 'Project Castellar', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com' },
                // { entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com' },
                // { entityType: 'Project Blackwell', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                // { entityType: 'Project Razor', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                // { entityType: 'Project Nitro', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Concentration', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Ikarus', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Photon', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_people = [
                { entityType: 'Chris Powers', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            this.data_theme = [
                // {entityType: 'ESG – Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rmmsAAA/view'},
                // {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rkt5AAA/view'},
                // {entityType: 'Northeast Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Senture – Early Look', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rl23AAA/view'},
                
            ];

            this.data_clip = [
                // {entityType: 'Senture - Advisor Intelligence', entityTypeUrl: 'www.google.com', briefType: 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.'},
                // {entityType: 'Senture - Competitor Summary', entityTypeUrl: 'www.google.com', briefType: 'Details notes about Senture\'s competitors'},
                // {entityType: 'Senture - M&A Synergies', entityTypeUrl: 'www.google.com', briefType: 'M&A Market analysis covering opperational, market, talent, and cost synergies.'},
                // {entityType: 'PortCo Intel - Senture', entityTypeUrl: 'www.google.com', briefType: 'PortCo insights about Senture'},
                // {entityType: 'Expert & Consultants - Senture', entityTypeUrl: 'www.google.com', briefType: 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting'},
                // {entityType: 'HL Meeting', entityTypeUrl: 'www.google.com', briefType: 'Summary notes for HL Meeting'},
                // {entityType: 'Houlihan Lokey Summary Prep', entityTypeUrl: 'www.google.com', briefType: 'Preparation for a meeting to discuss the relationship and cover activity in BPO and CX sectors'},
            ];
        }


        // Bridgewater Associates Firm strts here
         if (this.recordId == '001Dc00000xDSFYIA4') {
            this.isAddDealIcon_Company = false;
            this.isHulian = false;
            this.isIntractionCard = true;
            this.isAdvisorTable = false;
            this.data_company = [
                
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view', tier: '1', tierUrl: 'www.google.com',},
                { entityType: 'Jefferies Financial Group', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com',},
                { entityType: 'Lazard Middle Market', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com',},
                
            ];

            //data table : Contacts (33)
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Shiv Rao', role: 'CEO, Founder', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Julia Chou', role: 'Chief Operating Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Zack Lipton', role: 'Chief Technology/Science Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', }
                
            ];

            this.data = [
                // { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', highestStage:'Deal Received', date: '08/08/2022' },
                // { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting',highestStage:'Management Meeting', date: '08/01/2022' },
                // { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/25/2022' },
                // { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '07/22/2022' },
                // { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '07/20/2022' },
                // { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Management Meeting', date: '07/19/2022' },
                // { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/10/2022' },
                // { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/05/2022' },
                // { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/25/2022' },
                // { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/17/2022' },
                // { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '06/10/2022' },
                // { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '06/04/2022' },
                // { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/01/2022' },
                // { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
                // { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
            ];

            this.columns = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
        
                { label: 'Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Highest Stage', fieldName: 'highestStage',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'highestStage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'highestStage' }, title: { fieldName: 'highestStage' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
           ];

            this.data_Deal = [
                // { entityType: 'Project Castellar', entityTypeUrl: 'www.google.com', tier: '10', tierUrl: 'www.google.com' },
                // { entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com' },
                // { entityType: 'Project Blackwell', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                // { entityType: 'Project Razor', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                // { entityType: 'Project Nitro', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Concentration', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Ikarus', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                // { entityType: 'Project Photon', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_people = [
                { entityType: 'Chris Powers', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            this.data_theme = [
                // {entityType: 'ESG – Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rmmsAAA/view'},
                // {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rkt5AAA/view'},
                // {entityType: 'Northeast Region', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Senture – Early Look', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rl23AAA/view'},
                
            ];

            this.data_clip = [
                // {entityType: 'Senture - Advisor Intelligence', entityTypeUrl: 'www.google.com', briefType: 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.'},
                // {entityType: 'Senture - Competitor Summary', entityTypeUrl: 'www.google.com', briefType: 'Details notes about Senture\'s competitors'},
                // {entityType: 'Senture - M&A Synergies', entityTypeUrl: 'www.google.com', briefType: 'M&A Market analysis covering opperational, market, talent, and cost synergies.'},
                // {entityType: 'PortCo Intel - Senture', entityTypeUrl: 'www.google.com', briefType: 'PortCo insights about Senture'},
                // {entityType: 'Expert & Consultants - Senture', entityTypeUrl: 'www.google.com', briefType: 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting'},
                // {entityType: 'HL Meeting', entityTypeUrl: 'www.google.com', briefType: 'Summary notes for HL Meeting'},
                // {entityType: 'Houlihan Lokey Summary Prep', entityTypeUrl: 'www.google.com', briefType: 'Preparation for a meeting to discuss the relationship and cover activity in BPO and CX sectors'},
            ];
        }
        // Bridgewater Associates Firm ends here


        if (this.recordId == '001Ka00003zXfdAIAS') {
            this.isHulian = false;
            this.isAddDealIcon_Company = false;
            this.isIntractionCard = true;
            this.isAdvisorTable = false;

            this.data_company = [                
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view', tier: '1', tierUrl: 'www.google.com',},                
            ];

            //data table : Contacts (33)
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Ryan Cooper', role: 'Co-Founder & CEO', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brittany Jordan', role: 'Co-Founder & CTO', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', },
                //{ dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Zack Lipton', role: 'Chief Technology/Science Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'd.gross@tlkgroup.com', eamil: '1', }
                
            ];

            this.data = [
                // { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', highestStage:'Deal Received', date: '08/08/2022' },
                // { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting',highestStage:'Management Meeting', date: '08/01/2022' },
                // { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/25/2022' },
                // { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '07/22/2022' },
                // { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '07/20/2022' },
                // { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Management Meeting', date: '07/19/2022' },
                // { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/10/2022' },
                // { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/05/2022' },
                // { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/25/2022' },
                // { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/17/2022' },
                // { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '06/10/2022' },
                // { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '06/04/2022' },
                // { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/01/2022' },
                // { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
                // { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
            ];

            this.columns = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
        
                { label: 'Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Highest Stage', fieldName: 'highestStage',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'highestStage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'highestStage' }, title: { fieldName: 'highestStage' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
           ];

            this.data_Deal = [
                
            ];
            this.data_people = [
                { entityType: 'Chris Powers', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            this.data_theme = [
                
            ];

            this.data_clip = [
                {entityType: 'Meeting Prep – Positioning for Vikram', entityTypeUrl: 'www.google.com', briefType: 'Vikram Bhaskaran is the Co-Founder & CEO of Roon, previously Head of Marketing at Pinterest. He is known for blending brand, community, and product instincts. Roon is co-founded with Arun Ranganathan, a former Mozilla engineer and privacy advocate. The company is building a next-gen social platform focused on small, intentional, high-trust digital spaces. The team has kept a low profile but recently began speaking to investors. Notable early traction in closed beta has drawn inbound interest. The company has been mentioned in several early-stage investor circles as a potential breakout in consumer social.'},
                {entityType: 'Company Overview – Roon', entityTypeUrl: 'www.google.com', briefType: 'Roon is a next-generation social platform founded by Vikram Bhaskaran and Arun Ranganathan. The company focuses on creating a more meaningful and private online experience for communities. With an emphasis on design and trust, Roon aims to build consumer-first technology that addresses fatigue from traditional, engagement-maximizing platforms. The team is early but highly regarded, and initial traction has generated investor interest.'},
                {entityType: 'Founding Team Background', entityTypeUrl: 'www.google.com', briefType: 'Vikram Bhaskaran (CEO) previously led marketing at Pinterest, and Arun Ranganathan (CTO) is a former Mozilla engineer and privacy advocate. Together, they bring a unique blend of product intuition, technical depth, and trust-building credibility to Roon.'},
                {entityType: 'Product Vision & Differentiation', entityTypeUrl: 'www.google.com', briefType: 'Roon differentiates itself by creating intentional digital spaces for groups to connect without algorithmic interference. Unlike traditional platforms, it prioritizes safety, context, and design, fostering smaller, high-trust communities.'},
                {entityType: 'Early Traction & Interest', entityTypeUrl: 'www.google.com', briefType: 'Though still early, Roon has seen strong user engagement in closed beta and has attracted inbound interest from both early-stage VCs and strategic angels. The company is evaluating capital needs and timing.'},
            ];
        }
        

        else if (this.recordId == '0018c0000340jL6AAI') {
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
                /*{ entityType: 'Brian Cole', entityTypeUrl: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Contact/0038c00002x8KlsAAE/view', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Chris Powers', entityTypeUrl: 'https://cirruscapital--poc3.sandbox.lightning.force.com/lightning/r/Contact/0038c00002noffhAAA/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Brian Lucas', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Steve West', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Thomas Burgett', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },*/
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

        else if(this.recordId == '0018c00002fv1h2AAA' || this.recordId=='0018c000031ZvqeAAC') {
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

            this.data = [
                        {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'Closed', date: '04/05/2024'},
                    ];
        }

        //Cirrus LP - OEP
        else if (this.recordId == '0018c00002q9yZTAAY') {
            this.isHulian=true;
            this.isInstitutionRecord = true;
            this.isIntraction = false;
            this.isAdvisorTable = true;
            this.isIntractionCard = false;
            this.isDealHeading = false;
            this.isDealHeadingextra = true;
            this.isFundCoInvestmentBtnCirrusLP = false;
            this.NoCenterMsg = "";
            this.columns_myFund = [
                { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
        
                { label: 'Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Highest Stage', fieldName: 'highestStage',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'highestStage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'highestStage' }, title: { fieldName: 'highestStage' }},cellAttributes:{ class: 'text-black'}},
        
                { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
           ];
            this.data_company = [
                { entityType: 'Cambridge Associates', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002clcS4AAI/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Mercer Consulting', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Polyzen', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Senture', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Aksia', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: '360Training', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Blue Ridge Solutions', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Groundworks', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Cisive', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Brillio Technologies', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002e5HhWAAU/view', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Senture', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '1', tierUrl: 'www.google.com' },
                
            ];

            //data table : Contacts (33)0
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00003M3Cy9AAF/view', ContactsReferences: 'Margot Wirth', role: 'Director of Private Equity', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'd.gross@tlkgroup.com', eamil: '12', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley', role: 'Chairman of the Board & Member of the Investment Committee', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '10', },
                { downloadIcon :'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman', role: 'Chief Investment Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '5', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Yager', role: 'Investment Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Ralph Smith', role: 'Investment Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
            ];

            this.data = [
            ];

            this.data_fund = [
                {entityType: 'Fund IV', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Fund III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Fund II', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}, 
                {entityType: 'Fund I', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}
            ];

            // this.data_myFund = [
            //     // {dealName: 'Cirrus IR Fund IV - Allianz', dealUrl: 'https://navatar48.lightning.force.com/lightning/r/navpeII__Fundraising__c/a0D3t000016j1R4EAI/view', status: 'Data Room Access', investment: '$10,000,000', date: '05/20/2022'},
            //     // {dealName: 'Cirrus IR Fund III – Allianz', dealUrl: 'www.google.com', status: 'Committed', investment: '$15,000,000', date: '04/15/2019'},
            //     // {dealName: 'Cirrus IR Fund II – Allianz', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '10/02/2017'},
            //     // {dealName: 'Cirrus IR Fund I – Allianz', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2012'},
            
            // ];

             this.data_myFund = [
                 { dealName: 'Project Rosario', dealUrl: 'www.google.com', status: 'Deal Received', highestStage:'Deal Received', date: '08/08/2022' },
                { dealName: 'Project Friday', dealUrl: 'www.google.com', status: 'Management Meeting',highestStage:'Management Meeting', date: '08/01/2022' },
                { dealName: 'Project Odyssey', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/25/2022' },
                { dealName: 'Project Concentration', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '07/22/2022' },
                { dealName: 'Project Nitro', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '07/20/2022' },
                { dealName: 'Project Jade', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Management Meeting', date: '07/19/2022' },
                { dealName: 'Project Capitol', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/10/2022' },
                { dealName: 'Project Blackwell', dealUrl: 'www.google.com', status: 'Declined',highestStage:'Deal Received', date: '07/05/2022' },
                { dealName: 'Project Castellar', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/25/2022' },
                { dealName: 'Project Buccaneer', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/17/2022' },
                { dealName: 'Project Photon', dealUrl: 'www.google.com', status: 'Declined',highestStage:'LOI', date: '06/10/2022' },
                { dealName: 'Project Razor', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '06/04/2022' },
                { dealName: 'Project Laguna', dealUrl: 'www.google.com', status: 'Closed',highestStage:'Closed', date: '06/01/2022' },
                { dealName: 'Project Rhythm', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
                { dealName: 'Project Ikarus', dealUrl: 'www.google.com', status: 'Deal Received',highestStage:'Deal Received', date: '05/25/2022' },
            ];

            this.data_coinsvestment = [
                // {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', investment: '100000', date: '4/13/2022'},
                {dealName: 'Senture', dealUrl: 'www.google.com', status: 'Soft Close', investment: '$7,500,000', date: '12/05/2022'},
                {dealName: 'Cisive', dealUrl: 'www.google.com', status: 'Declined', investment: '$10,000,000', date: '10/22/2022'},
                {dealName: 'Polyzen', dealUrl: 'www.google.com', status: 'Declined', investment: '$4,500,000', date: '07/02/2022'},
                {dealName: 'Aksia', dealUrl: 'www.google.com', status: 'Declined', investment: '$5,000,000', date: '02/25/2022'},
                {dealName: '360Training', dealUrl: 'www.google.com', status: 'Closed', investment: '$6,500,000', date: '10/10/2021'},
                {dealName: 'TalkDesk', dealUrl: 'www.google.com', status: 'Declined', investment: '$3,750,000', date: '05/30/2021'},
            ];

            this.data_Deal = [
                // {entityType: 'Fund IV', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                // {entityType: 'Fund III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                // {entityType: 'Fund II', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                // {entityType: 'Fund I', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            ];
            this.data_people = [
                { entityType: 'Tiffany Black', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t00004A7Kc8AAF/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'John Stone', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Maggie Smalls', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Pat King', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Ismail Khan', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];
            this.data_theme = [
                // {entityType: 'BioTech', entityTypeUrl: 'www.google.com'}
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
                { label: 'Deal Name', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},
            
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
                // {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', investment: '100000', date: '4/13/2022'},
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
                // {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', investment: '100000', date: '4/13/2022'},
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
    // redirectToGo(event){
    //     console.log(JSON.parse(JSON.stringify(event.target)))
    //     window.open("https://www.salesforce.com", '_blank');
    // }
    // viewallinteractionsPop(){
    //     const objChild = this.template.querySelector('c-all-Interaction-Pop');
    //     objChild.openModal();
    // }

   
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
            { label: 'Deals', value: 'Deals' },
            { label: 'Themes', value: 'Themes' },
            { label: 'Clips', value: 'Clips' },
        ];        
    }

    get options_ins() {
        return [
            { label: 'Firms', value: 'Firms'},
            { label: 'People', value: 'People' },
            { label: 'Funds', value: 'Funds' },
            { label: 'Themes', value: 'Themes' },
            { label: 'Clips', value: 'Clips' },
        ];        
    }
    

    handleReferenced(event){

        this.value = event.detail.value;
        if(this.value=='Firms')
        {
            this.companyData = true;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='People'){
            this.companyData = false;
            this.peopleData = true;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='Deals'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = true;
            this.themesData = false;
            this.clipsData = false;
        }
    
        else if(this.value=='Themes'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = true;
            this.clipsData = false;
        }
        else if(this.value=='Clips'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = true;
        }

    }

    handleReferenced_ins(event){

        this.value = event.detail.value;
        if(this.value=='Firms')
        {
            this.companyData = true;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='People'){
            this.companyData = false;
            this.peopleData = true;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='Funds'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = true;
            this.themesData = false;
            this.clipsData = false;
        }
    
        else if(this.value=='Themes'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = true;
            this.clipsData = false;
        }
        else if(this.value=='Clips'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = true;
        }

    }

    // handleConnection(){
    //     const objChild = this.template.querySelector('c-connections-Popup');
    //     objChild.openModal();
    // }

    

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

 

    handleRowActions(event) {
        // console.log('event.detail.action.tier', event.detail.action.tier)
        if(event.detail.action.name === 'tier') {
           
            var compDefinition = {
                componentDef: "c:viewAllPopupScreenRE",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
                    timeRefname:event.detail.row.entityType,
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            });
            /*.then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });*/ 
        }
        else if(event.detail.action.name==='people') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
                    timeRefname:event.detail.row.entityType,
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            });
            /*.then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });*/ 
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
            /*.then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });*/
        }

        if(event.detail.action.name==='clipName') {
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_clips(this.recordId);
        }
        
    }
    
    // handleNoteClick(){
    //     const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
    //     objChild.openModal();
    //     this.isNotification = false;
    // }
    // handleNoteClickTask(){
    //     const objChild = this.template.querySelector('c-add-Notes-Popup');
    //     objChild.openModal();
    //     this.isNotification = false;
    // }
    // handleClipClick(){
    //     const objChild = this.template.querySelector('c-clip-Save-Popup');
    //     objChild.openModal();
    //     this.isNotification = false;
    // }
 /* change phase 2*/
    // viewallPop(){
    //     var compDefinition = {
    //         componentDef: "c:viewAllPopupScreen",
    //         attributes: {
    //             propertyValue: "100",
    //         }
    //     };
    
    //     var encodedCompDef = btoa(JSON.stringify(compDefinition));
    //     this[NavigationMixin.Navigate]({
    //         type: 'standard__webPage',
    //         attributes: {
    //             url: '/one/one.app#' + encodedCompDef
    //         }
    //     });
    // }
    /* change phase 2*/
    handlePillsClick(){
        const objChild = this.template.querySelector('c-all-Interaction-Pop');
        objChild.openModal2('All Interactions With Name of Company');
    }

    


    //data table : People
    // data_people = [
    //     {entityType: 'Chin Pandya', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Alex Sevilla', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Eval Schultz', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
    //     {entityType: 'Griffin Bealle', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Robert Abbe', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Eric Clarke', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
    //     {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
    //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
    //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
    //     {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
    //     {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    // ];
    column_people = [
        { label: 'People', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100, fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'people', tooltip: {fieldName: 'tier'}} },
        
    ];

    //data table : Deal
    // data_Deal = [
    //     {entityType: 'Project Cue', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
    //     {entityType: 'Project Barca', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    //     {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    // ];
    column_Deal = [
        { label: 'Deals', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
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
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'button', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'theme', target: '_blank', tooltip: {fieldName: 'entityType'}}},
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
        { label: 'Clips', fieldName: 'entityTypeUrl', type: 'button', initialWidth:200, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, name: 'clipName', target: '_blank', variant: 'base', tooltip: {fieldName: 'entityType'}}, cellAttributes:{ class: 'slds-text-align_left'}},
        { label: 'Summary', fieldName: 'briefType',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'briefType' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'briefType' }, title: { fieldName: 'briefType' }},cellAttributes:{ class: 'text-black'}},
    ];

    // data3 = [
    //     {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
    //      {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
    //     // {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brandon Steele ', role: 'Chief Revenue Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'b.steele@tlkgroup.com', eamil: '10', },
    //     // {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Evan Petersen', role: 'Chief Strategy Officer', dealUrl: 'www.google.com', deal: '7', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'e.petersen@tlkgroup.com', eamil: '9', },
    //     // {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Cameron McClain', role: 'Chief Operating Officer', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'c.mcclain@tlkgroup.com', eamil: '4', },
    //     // {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', },
    //     // {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Madelyn Passaquindici ', role: 'Manager director', dealUrl: 'www.google.com', deal: '10', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '8', eamilUrl: 'www.google.com', eamil: '4', }
    // ];
    columns3 = [
        {type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'downloadIcon'}, variant: 'base',name:'download', title: 'Add Contact'}},

        { type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
        // { label: 'Name', fieldName: 'ContactsReferences', type: 'button',hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', },variant: 'base',name:'connections',iconName: { fieldName: 'dynamicIcon'}, tooltip: {fieldName: 'ContactsReferences'}}},
        
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_self', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Title', fieldName: 'roleUrl', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];
    // data = [
    //     {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', date: '4/13/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'NDA', date: '4/2/2022'},
    //     // {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'Declined', date: '4/2/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'LOI', date: '4/2/2022'},
    //     // {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'NDA', date: '4/2/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'Declined', date: '4/2/2022'},
    //     // {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'LOI', date: '4/2/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'NDA', date: '4/2/2022'},
    //     // {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'Declined', date: '4/2/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'LOI', date: '4/2/2022'},
    //     // {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'NDA', date: '4/2/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'Declined', date: '4/2/2022'},
    //     // {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'LOI', date: '4/2/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'NDA', date: '4/2/2022'},
    //     // {dealName: 'Project Alpha', dealUrl: 'www.google.com', status: 'Declined', date: '4/2/2022'},
    //     // {dealName: 'Project Nexus', dealUrl: 'www.google.com', status: 'LOI', date: '4/2/2022'}
    // ];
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
        // const objChild = this.template.querySelector('c-contact-Deallist-Popup');
        // objChild.openModal();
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
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        }); */



    }
    else if(event.detail.action.name==='call'){
        // const objChild = this.template.querySelector('c-view-All-Popup-Screen');
        // objChild.openModal('Meetings and Calls With Madelyn Passaquindici');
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
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/ 
    }
    else if(event.detail.action.name==='email'){
        // const objChild = this.template.querySelector('c-view-All');
        // objChild.openModal('Emails With Madelyn Passaquindici');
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
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/
    }
    else if(event.detail.action.name==='download'){
        // const objChild = this.template.querySelector('c-new-Contact-Popup');
        // objChild.openModal();
        this.publishEvent('Account.New_Contact');  
    }
    else if(event.detail.action.name==='connections'){
        // const objChild = this.template.querySelector('c-connections-Popup');
        // objChild.openModal();
        var compDefinition = {
            componentDef: "c:connectionsPopupES",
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
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/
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
        // this[NavigationMixin.Navigate]({             
        //     type: 'standard__objectPage',            
        //     attributes: {                
        //         objectApiName: 'Contact',                
        //         actionName: 'new'}
        //     });    
        this.publishEvent('Account.New_Contact');  
        };   
    
        handleNewDeal_comp(){
        // this[NavigationMixin.Navigate]({            
        //     type: 'standard__objectPage',            
        //     attributes: {                
        //         objectApiName: 'navpeII__Pipeline__c',                
        //         actionName: 'new'}
        //     });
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

    .clsClipsData .slds-button{
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        max-width: 100%;
        display: inline;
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
    .slds-button:focus {box-shadow:none !important;}`;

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