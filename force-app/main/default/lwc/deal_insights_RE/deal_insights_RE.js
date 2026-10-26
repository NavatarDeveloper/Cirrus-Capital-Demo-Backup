import { LightningElement, track, api,wire } from 'lwc';
import { publish, MessageContext } from "lightning/messageService";
import { NavigationMixin } from 'lightning/navigation';
import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";
import id from '@salesforce/user/Id';

export default class Deal_insights_RE extends NavigationMixin(LightningElement) {
    chckBoxAdvisorexter = true;
    chckBoxAdvisorinter = true;
    addDisableexter = true; 
    cancelRemove = false;
    cancelRemoveinter = false
    interexterbtn = true;
    isAdvisorTable = true;
    isIntraction = false;
    interactionCard = false;


    @track hasRendered = true;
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

    showCheckexter(){
        this.chckBoxAdvisorexter = false;
        this.cancelRemove = true;
        this.interexterbtn = false;
        this.addDisableexter = false;
        this.selectedColumnextr = this.columnsexternonedit;

    }
    showCheckinter(){
        this.chckBoxAdvisorinter = false;
        this.cancelRemoveinter = true;
        this.addDisableinter = false;
        this.interexterbtn = false;
        this.selectedColumninter = this.columnsinternonedit;
    }
    hidechecketr(){
        this.chckBoxAdvisorexter = true;
        this.addDisableexter = true;
        this.cancelRemove = false;
        this.interexterbtn = true;
        this.selectedColumnextr = this.columnsexter;
    }
    hidecheckintr(){
        this.addDisableinter = true;
        this.chckBoxAdvisorinter = true;
        this.cancelRemoveinter = false;
        this.interexterbtn = true;
        this.selectedColumninter = this.columnsinter;
    }
    valueinterexter = 'External';
    value = 'Firms';
    companyData = true;
    peopleData = false;
    dealsData = false;
    themesData = false;
    clipsData = false;
    openModal = false;
    exterTable = true;
    interTable = false;
    isViewAllPopupOpen=false;
    data_company = [];
    Filtervalue = [];
    data_people = [];
    datainter = [];
    dataexter = [];
    externalAdd = true;
    internalAdd = false;

    get optionsFilter() {
        return [
            { label: 'Email', value: 'email' },
            { label: 'Meetings', value: 'meetings' },
            { label: 'Calls', value: 'calls' },
        ];
    }
    /*phase 2 */
    clrChange(event){
        const evt = event.currentTarget;
        evt.classList.add('bgWhite');
    }
    handleNewContact(){
        this.publishEvent('navpeII__Pipeline__c.New_Deal_Contact');  
    }
    handleNewDealTeamMember(){
        this.publishEvent('navpeII__Pipeline__c.New_Team_Member'); 
    }

connectedCallback(){

    if(this.recordId =='a0F8c00000o4SAKEA2'){
        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Margot Wirth',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Director of Private Equity',title:'Director of Private Equity', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chairman of the Board & Member of the Investment Committee',title:'Chairman of the Board & Member of the Investment Committee', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chief Investment Officer',title:'Chief Investment Officer', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiffany Black',firmurl:'www.google.com',firm:'Cambridge Associates', role: 'Managing Partner',title:'Managing Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Vic Kotecha',firmurl:'www.google.com',firm:'MVision', role: 'Director',title:'Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            
        ];
    }
    if(this.recordId =='a0F8c00000jfUxmEAE' || this.recordId == 'a0FKa00000EqhWkMAJ' || this.recordId == 'a0FKa00000L57XfMAJ'){

        this.isAdvisorTable = false;
        this.isIntraction = false;
        this.interactionCard = true;

        this.data_company = [
            
            {entityType: 'Robert W. Baird & Co', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'L.E.K. Consulting', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Capsteon Partner', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Latham & Watkins', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Senture', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '3', tierUrl: 'www.google.com',name:'222'},
        ];

        this.data_people = [
            {entityType: 'Bob Balaban', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Todd Noffke', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Nicholas Sbrocchi', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
            {entityType: 'Erin Gruber', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
            {entityType: 'Brian Wint', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Christopher Deaton', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            
            
        ];

        this.datainter = [
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkinson', role: 'Partner',title:'Partner', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
    
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Olivia Coffey', role: 'Asscoiate',title:'Asscoiate', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Inna Etinberg', role: 'Analyst',title:'Principle', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
            
        ];

        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chief Technology Officer', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Deaton',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chief Executive Officer and President', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Nessler',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chairman', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Peter Walter',firmurl:'www.google.com',firm:'L.E.K. Consulting', role: 'Consultant',title:'Managing Director & Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '5', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Terry Shaw',firmurl:'www.google.com',firm:'The Planet Group', role: 'Consultant',title:'Managing Director & Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Nicholas Sbrocchi',firmurl:'www.google.com',firm:'Robert W. Baird & Co', role: 'Sell-Side Advisor',title:'Analyst ', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '4', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Noffke',firmurl:'www.google.com',firm:'Robert W. Baird & Co', role: 'Sell-Side Advisor',title:'Co-head of Global M&A', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Bob Balaban',firmurl:'www.google.com',firm:'Capsteon Partner', role: 'Buy-Side Advisor',title:'Managing Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            
        ];

        this.data_theme = [
            {entityType: 'ESG – Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rmmsAAA/view'},
            {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rkt5AAA/view'},
            {entityType: 'Senture – Early Look', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rl23AAA/view'},
        ];

        this.data_Deal = [
        ];

        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }
    else if(this.recordId =='a0FKa00000Et3SYMAZ')
    {
        this.isAdvisorTable = true;
        this.datainter = [
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Santos', role: 'Deal Lead',title:'Managing Partner', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Richard Fisher', role: 'IC Member',title:'Managing Partner', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkinson', role: 'Coverage',title:'Partner', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert Lozano', role: 'Execution',title:'Investment Professional', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Lauren Murphy', role: 'Deal Support',title:'Vice President', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
            
        ];

        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/003Ka000040FPRvIAO/view', ContactsReferences: 'Darcy Stacom',firmurl:'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00004Z53PFIAZ/view',firm:'CBRE', role: 'Lead Sell-Side Advisor',title:'Vice Chairman', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '6', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Eric Siebert',firmurl:'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00004Z53PFIAZ/view',firm:'CBRE', role: 'Sell-Side Advisor',title:'Senior Managing Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '4', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Carter',firmurl:'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00004Z53PFIAZ/view',firm:'CBRE', role: 'Capital Markets Support',title:'Managing Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Andrew Levy',firmurl:'www.google.com',firm:'Newmark', role: 'Market Color / Office Coverage',title:'Managing Director', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '1', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Goodwin Procter', role: 'Local Real Estate Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
        ];

        this.data_company = [
            
            {entityType: 'Southeast Logistics Holdings', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'CBRE', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00004Z53PFIAZ/view', tier: '5', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'CorePlus Office Holdings', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/001Ka00004Z52zRIAR/view', tier: '1', tierUrl: 'www.google.com',name:'222'},
        ];
    }



    if(this.recordId =='a0F8c00000ldVWcEAM'){

        this.isAdvisorTable = false;
        this.isIntraction = false;
        this.interactionCard = true;

        this.data_company = [
            
            {entityType: 'Evercore', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Vista Equity Partners', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'One Equity Partners', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Blackston Group', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Allianz', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com',name:'222'},
        ];

        this.data_people = [
            {entityType: 'Bob Balaban', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Todd Noffke', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Nicholas Sbrocchi', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
            {entityType: 'Erin Gruber', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
            {entityType: 'Brian Wint', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Christopher Deaton', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            
           
        ];

        this.datainter = [
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkinson', role: 'Partner',title:'Partner', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
    
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Olivia Coffey', role: 'Asscoiate',title:'Asscoiate', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Inna Etinberg', role: 'Analyst',title:'Principle', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
            
        ];

        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint',firmurl:'www.google.com',firm:'Vista Equity Partners', role: 'GP Working Group',title:'Senior Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Deaton',firmurl:'www.google.com',firm:'One Equity Partners', role: 'GP Working Group',title:'Managing Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Nessler',firmurl:'www.google.com',firm:'Blackstone Group', role: 'GP Working Group',title:'Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            //{dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Peter Walter',firmurl:'www.google.com',firm:'L.E.K. Consulting', role: 'Consultant',title:'Managing Director & Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '5', },
            //{dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Terry Shaw',firmurl:'www.google.com',firm:'The Planet Group', role: 'Consultant',title:'Managing Director & Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Nicholas Sbrocchi',firmurl:'www.google.com',firm:'Evercore', role: 'Sell-Side Advisor',title:'Analyst ', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '4', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Noffke',firmurl:'www.google.com',firm:'Evercore', role: 'Sell-Side Advisor',title:'Co-head of Global M&A', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            //{dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Bob Balaban',firmurl:'www.google.com',firm:'Capsteon Partner', role: 'Buy-Side Advisor',title:'Managing Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            
        ];

        this.data_theme = [
            {entityType: 'ESG – Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rmmsAAA/view'},
            {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rkt5AAA/view'},
            {entityType: 'Senture – Early Look', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rl23AAA/view'},
        ];

        this.data_Deal = [
        ];

        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }

    if(this.recordId =='a0F8c00000jfUxlEAE'){
        this.data_company = [           
            {entityType: 'L.E.K. Consulting', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Latham & Watkins', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'TalkDesk', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Axiom', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com',name:'222'},
            //{entityType: 'Senture', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com',name:'222'},
        ];

        this.data_people = [
            {entityType: 'Linda Dejoy', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
            {entityType: 'Peter Walter', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Nick Dolles', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'}, 
            {entityType: 'Matthew Kearney', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'Brian Wint', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            
        ];

        this.data_Deal = [
        ];

        this.data_theme = [
            {entityType: 'CX Technology Automations', entityTypeUrl: 'www.google.com'},
        ];

        this.data_clip = [
            //{entityType: 'HL Meeting', entityTypeUrl: 'www.google.com', briefType: 'Summary notes for HL Meeting'},
            {entityType: 'Evaluation Highlights', briefType: 'Key areas that need to be evaluated for deals in this sector'},
        ];
        
        this.datainter = [
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkerson', role: 'Team Lead',title:'Partner', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
    
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Paul Taylor', role: 'Team Member',title:'Analyst', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
            
        ];

        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Peter Walter',firmurl:'www.google.com',firm:'L.E.K. Consulting', role: 'Consultant',title:'Managing Director & Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '5', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Nicholas Sbrocchi',firmurl:'www.google.com',firm:'Robert W. Baird & Co', role: 'Sell-Side Advisor',title:'Analyst', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '4', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine', role: 'Legal Counsel',title:'Managing Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '3', },
            
            
            
        ];
    }

    else if(this.recordId == 'a0F8c00000jfUxkEAE'){
        this.isAdvisorTable = false;
        this.isIntraction = true;

        this.data_clip = [
            {entityType: 'Finance Review', entityTypeUrl: 'www.google.com', briefType: 'Financial Performance: This would involve an analysis of the company\'s historical financial data, including revenue, profit margins, cash flows, and EBITDA (earnings before interest, taxes, depreciation, and amortization). They would also look at financial trends and growth rates. Financial Position: This would involve an analysis of the company\'s balance sheet, including its assets, liabilities, and equity. The finance department would look at the company\'s capital structure, liquidity ratios (like the current ratio or quick ratio), and solvency ratios (like the debt to equity ratio). Valuation: The finance department would typically conduct a valuation of the company using methods such as Discounted Cash Flow (DCF), Price to Earnings (P/E) ratio, or other valuation methods as applicable. Capital Investment Analysis: If the company is considering an acquisition or a significant investment in another company, the finance department would typically conduct a capital budgeting analysis. This could include a Net Present Value (NPV) or Internal Rate of Return (IRR) analysis to estimate the potential return on the investment. Risk Analysis: The finance department would typically conduct a risk analysis, which could include a sensitivity analysis or scenario analysis. This would involve assessing the potential impact of different risks on the company\'s financial performance. Synergies and Cost Savings: In case of a potential acquisition, the finance team would also try to quantify the potential financial synergies and cost savings. This could include operational efficiencies, cost savings due to economies of scale, or increased revenues due to cross-selling opportunities. Integration Costs: In case of a potential acquisition, they would also estimate the costs of integrating the two companies, including any necessary restructuring costs, IT integration costs, or other related expenses. Impact on Mediq\'s Financials: They would also assess the impact of the potential investment on Mediq\'s own financials. This could include the impact on earnings per share, return on investment, debt levels, and other key financial metrics.'},
            {entityType: 'Legal feedback', entityTypeUrl: 'www.google.com', briefType: 'Contractual Obligations and Liabilities: The legal team would review the target company\'s existing contracts with suppliers, customers, employees, and other third parties to understand any obligations, restrictions, or liabilities that may affect the investment or acquisition. Regulatory Compliance: The legal department would review the target company\'s compliance with relevant laws and regulations. This could include things like data protection and privacy laws, environmental regulations, labor laws, and industry-specific regulations. Any non-compliance could pose a legal and financial risk. Intellectual Property: The legal team would assess the target company\'s intellectual property assets (patents, trademarks, copyrights, etc.), their validity, and any potential disputes or infringements. Intellectual property could be a significant part of the company\'s value, especially for tech or pharmaceutical companies. Legal Disputes: The legal department would look into any ongoing or potential legal disputes involving the target company. This could include things like litigation, arbitration, or regulatory investigations. Corporate Structure and Governance: The legal team would review the target company\'s corporate structure and governance. This could include things like the company\'s articles of incorporation, bylaws, and shareholder agreements. Due Diligence Process: The legal team would oversee the legal due diligence process, ensuring that all relevant legal documents and records are reviewed and any potential legal issues are identified. Transaction Structure and Documents: In case of an acquisition, the legal department would also be involved in structuring the transaction and drafting or reviewing the transaction documents. This could include things like the letter of intent, the purchase agreement, and any related documents. Legal Risks: Finally, the legal team would assess any potential legal risks associated with the investment or acquisition and provide advice on how to mitigate these risks.'},
            {entityType: 'Operations', entityTypeUrl: 'www.google.com', briefType: 'Supply Chain and Logistics: They would assess how efficient and reliable the company\'s supply chain is. Any supply chain vulnerabilities can have significant impacts on the company\'s ability to deliver its products or services. Product/Service Delivery: They would evaluate how well the company can deliver its products or services. This includes looking at the quality of the products or services, as well as the company\'s capacity to meet demand. Operational Efficiency: They would examine how efficient the company\'s operations are. This includes looking at things like the company\'s operational costs, productivity levels, and use of technology. Facilities and Equipment: They would look at the condition and suitability of the company\'s facilities and equipment. If the company\'s facilities or equipment are outdated or in poor condition, it could require significant investment to upgrade or replace them. Operational Risks: They would assess any operational risks that could affect the company\'s ability to operate smoothly. This could include things like the risk of equipment failure, supply chain disruptions, or labor shortages.'},
            {entityType: 'IT', entityTypeUrl: 'www.google.com', briefType: 'Technology Stack: The IT team would evaluate the technology stack used by the target companies. This includes the platforms, tools, and programming languages they use, and whether these are up-to-date, secure, and efficient. Infrastructure: They would review the company\'s IT infrastructure, including hardware, networks, databases, and servers. A robust, scalable, and reliable IT infrastructure is important for most modern businesses. Cybersecurity: The IT department would assess the company\'s cybersecurity measures. This includes how they protect their data and systems from cyber threats, and whether they are in compliance with relevant data protection laws and regulations. Data Management: The IT team would look at how the company manages its data. This includes how they collect, store, process, and use data, and whether they do this in a way that is secure, efficient, and compliant with laws and regulations. Software and Applications: The IT department would review the software and applications used by the company, and whether they are up-to-date, secure, and efficient. They would also look at how well these integrate with other systems. Digital Capabilities: The IT team would assess the company\'s digital capabilities, such as e-commerce, digital marketing, and other digital services. This is particularly important for tech-focused companies or those in digital-intensive industries. IT Strategy: The IT department would assess whether the company has a clear and effective IT strategy, and whether this aligns with their overall business strategy.'},
            {entityType: 'HR', entityTypeUrl: 'www.google.com', briefType: 'Culture Compatibility: The HR team would evaluate the culture of the target company. Culture compatibility can greatly influence the success of an investment or acquisition, as significant cultural differences can lead to misunderstandings, reduced morale, and higher employee turnover. Talent Assessment: The HR department would evaluate the quality and depth of talent in the target company. This includes assessing the skills, experiences, and capabilities of the leadership team and key employees. Employee Engagement and Satisfaction: HR would review data on employee engagement and satisfaction, if available. High levels of engagement and satisfaction can be indicators of a positive work environment and effective management. Compensation and Benefits: The HR team would review the target company\'s compensation and benefits programs. Differences in compensation and benefits can lead to issues during the integration process, and it\'s important to understand these up front. Labor Relations: If the target company has a unionized workforce, HR would review the company\'s labor relations, including any existing or potential labor disputes. Training and Development: HR would evaluate the training and development programs of the target company. This includes assessing the quality of onboarding programs, continuous learning opportunities, and career development programs. Succession Planning: HR would also look at the target company\'s succession planning for key roles. Effective succession planning can be an indicator of a well-run company and can also help to reduce risk. Workforce Planning: HR would consider the company\'s workforce planning strategy, including how it aligns with the company\'s business strategy, and how effectively the company has been able to fill key roles.'},
        ];

        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Peter Walter',firmurl:'www.google.com',firm:'L.E.K. Consulting', role: 'BPO Consultant',title:'Managing Director & Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '5', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Nicholas Sbrocchi',firmurl:'www.google.com',firm:'Robert W. Baird & Co', role: 'Sell-Side Advisor',title:'Analyst ', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '4', },
            //{dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Noffke',firmurl:'www.google.com',firm:'Robert W. Baird & Co', role: 'Sell-Side Advisor',title:'Co-head of Global M&A', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Bob Balaban',firmurl:'www.google.com',firm:'Capsteon Partner', role: 'Buy-Side Advisor',title:'Managing Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            //{dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            //{dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chief Technology Officer', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Deaton',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chief Executive Officer and President', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Nessler',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chairman', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
        ];
		
		
		 this.datainter = [
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkinson', role: 'Chief Operating Officer',title:'Chief Operating Officer', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Olivia Coffey', role: 'Chief Technology Officer',title:'Chief Technology Officer', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Inna Etinberg', role: 'Chief Fiancial Officer',title:'Chief Fiancial Officer', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert Lozano', role: 'Chief Revenue Officer',title:'Chief Revenue Officer', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michele Chandler', role: 'Corporate Development Manager',title:'Corporate Development Manager', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
            
        ];

        this.data_company = [
             {entityType: 'Robert W. Baird & Co', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'L.E.K. Consulting', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Capsteon Partner', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Latham & Watkins', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Senture', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002TNXjcAAH/view', tier: '3', tierUrl: 'www.google.com',name:'222'},
        ];

        this.data_people = [
            {entityType: 'Bob Balaban', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Todd Noffke', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Nicholas Sbrocchi', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
            {entityType: 'Erin Gruber', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
            {entityType: 'Brian Wint', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Christopher Deaton', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            
        ];
		
		this.data_theme = [
            {entityType: 'ESG – Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rmmsAAA/view'},
            {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rkt5AAA/view'},
            {entityType: 'Senture – Early Look', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007rl23AAA/view'},
        ];

        this.data_Deal = [
        ];

    }

    else if(!this.recordId){
       

        this.data_company = [
            {entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Robert W. Baird', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Raymond James', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'}, 
            {entityType: 'Lincoln International', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'William Blair', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Evergreen Advisors', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
            {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
            {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
            {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', tier: '9', tierUrl: 'www.google.com'},
            {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
            {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
            {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
            {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '8', tierUrl: 'www.google.com'},
            {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
            {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        ];

        this.data_people = [
            {entityType: 'Chin Pandya', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Alex Sevilla', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Eval Schultz', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
            {entityType: 'Griffin Bealle', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Robert Abbe', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Eric Clarke', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
            {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
            {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
            {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        ];
        this.datainter = [
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
    
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
            
        ];

        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
            
            
            
        ];
    }


         
 	this.selectedColumnextr = this.columnsexter;
    this.selectedColumninter = this.columnsinter;
        
    

    }
    redirectToGo(event){
        console.log(JSON.parse(JSON.stringify(event.target)))
        window.open("https://www.salesforce.com", '_blank');
    }
    viewallinteractionsPop(){
        const objChild = this.template.querySelector('c-all-Interaction-Pop');
        objChild.openModal();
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
    
    get optionsInterExter() {
        return [
            
            { label: 'Internal', value: 'Internal'},
            { label: 'External', value: 'External'},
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
    handleReferencedinterexter(event){
        this.valueinterexter = event.detail.value;
        if(this.valueinterexter=='External'){
            this.exterTable = true;
            this.interTable = false;
            this.externalAdd = true;
            this.internalAdd = false;
        }
        else if(this.valueinterexter=='Internal'){
            this.exterTable = false;
            this.interTable = true;
            this.externalAdd = false;
            this.internalAdd = true;
        }
    }

    handleConnection(){
        const objChild = this.template.querySelector('c-connections-Popup');
        objChild.openModal();
    }
 
    column_company = [
        { label: 'Firms', fieldName: 'entityTypeUrl', type: 'url',  hideDefaultActions: true, 
        typeAttributes: {
            label: {
                fieldName: 'entityType', 
            }, 
            target: '_blank', 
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
        if(event.detail.row.entityType==='ESG – Energy'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rmmsAAA',
                    objectApiName: 'Theme__c',
                    actionName: 'view'
                },
            });
        }
        else if(event.detail.row.entityType==='Payroll & Benefits Deals - $25 to $100mn'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rkt5AAA',
                    objectApiName: 'Theme__c',
                    actionName: 'view'
                },
            });
        }
        else if(event.detail.row.entityType==='Senture – Early Look'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rl23AAA',
                    objectApiName: 'Theme__c',
                    actionName: 'view'
                },
            });
        }
    }    

    handleRowActions(event) {
        if(event.detail.action.name==='tier') {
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
        else if(event.detail.action.name==='people') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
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

        // else if(event.detail.action.name==='clipName') {
        //     const objChild = this.template.querySelector('c-clip-View-Pop');
        //     objChild.openModal_ProjectMozartclips();
        // }

        else if(event.detail.row.entityType==='Finance Review' || event.detail.row.entityType==='Legal feedback' || event.detail.row.entityType==='Operations' || event.detail.row.entityType==='IT' || event.detail.row.entityType==='HR'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        

        
        
    }
    
    //data table : People
    
    column_people = [
        { label: 'People', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100, fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'people', tooltip: {fieldName: 'tier'}} },
        
    ];

    //data table : Deal
    data_Deal = [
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
    column_Deal = [
        { label: 'Deals', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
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
        {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com'},
        {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com'},
        {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com'},
        {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com'},
        {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com'},
        {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com'},
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
        {entityType: 'JJustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
    ];
    column_theme = [
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'button', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name: 'theme', target: '_blank', tooltip: {fieldName: 'entityType'}}, cellAttributes:{class:'truncate_text_themes'}},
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
        { label: 'Clips', fieldName: 'entityType', type: 'button', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name:'clipName', tooltip: {fieldName: 'entityType'}}},
        { label: 'Summary', fieldName: 'briefType',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'briefType' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'briefType' }, title: { fieldName: 'briefType' }},cellAttributes:{ class: 'text-black'}},
    ];

    // crossClick(event){
    //     this.exterTable = false;
    //     this.exterTableCross = true;

    //  }
    //  handleClickDone(event){
    //     this.exterTable = true;
    //     this.exterTableCross = false;
    //  }
    //data table : Contacts (33)
    
    // dataexterCross = [
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
        
        
    // ];
    // columnsexterCross = [
       
    //     // { type: 'button', hideDefaultActions: true, fixedWidth: 30,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', title: 'Connections'}},
        
    //     { label: 'Name', fieldName: 'ContactsReferences', type: 'text', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
    //     { label: 'Firm', fieldName: 'firm', type: 'text', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},

    //     // { label: 'Firm', fieldName: 'firm', type: 'text', hideDefaultActions: true, sortable: false},

    //     { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

    //     { label: 'Role', fieldName: 'role', type: 'text', hideDefaultActions: true, sortable: false},

    //     { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'deal', type: 'text', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

    //     { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCalls', type: 'text', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
    //     { label: 'Emails',iconName:'utility:email', fixedWidth: 60, fieldName: 'eamil', type: 'text', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    // ];
    columnsexter = [   
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}}, 

        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},
        
        { label: 'Role', fieldName: 'role', type: 'text',editable: true, hideDefaultActions: true, sortable: false},

        { label: 'Title', fieldName: 'title', type: 'text',  hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' ,class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },    

        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];

    @track selectedColumnextr =  [];

    columnsexternonedit = [   
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}}, 

        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},
        
        { label: 'Title', fieldName: 'title', type: 'text',  hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: false, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' ,class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },    

        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];

    datainter = [
        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },

        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },   
    ];
    columnsinter = [    
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: true, hideDefaultActions: true, sortable: false},

        // { label: 'Deals',iconName:'utility:user_role', initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        // { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}}},
        
        // { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}}},        
    ];

    columnsinternonedit = [    
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: {fieldName: 'ContactsReferences', }, tooltip: {fieldName: 'ContactsReferences'},variant: 'base', }, cellAttributes:{ class: 'text-black cusor_text'}},
        
        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: false, hideDefaultActions: true, sortable: false},

        // { label: 'Deals',iconName:'utility:user_role', initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        // { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}}},
        
        // { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}}},        
    ];

    handleContactRow(event){
    if(event.detail.action.name==='deal') {
        var compDefinition = {
            componentDef: "c:contactDeallistPopup",
            attributes: {
                propertyValue: "100",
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
    else if(event.detail.action.name==='call'){
        var compDefinition = {
            componentDef: "c:viewMeetingPopUp",
            attributes: {
                propertyValue: "100",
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
        var compDefinition = {
            componentDef: "c:viewAll",
            attributes: {
                propertyValue: "100",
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
        const objChild = this.template.querySelector('c-new-Contact-Popup');
        objChild.openModal();
    } 
    else if(event.detail.action.name==='connections'){
        var compDefinition = {
            componentDef: "c:connectionsPopup",
            attributes: {
                propertyValue: "100",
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
// j
   //This fuction used for styling
   renderedCallback() {
    const style = document.createElement('style');
    style.innerText = `.tabhead span.slds-truncate {
        display:block !important;
    }
    .text-black-btn, .text-black-btn .slds-text-link:hover,.text-black-btn .slds-text-link:focus{
        text-decoration: none !important;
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
    .cusor_text{
        cursor: text;
    }
    .slds-button:active{
        border:none;
    }
    .tabcont .slds-scrollable_y{
        overflow-y: auto !important;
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
    @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
        .slds-table_header-fixed_container.slds-scrollable_x{
            overflow-x: hidden;
        }
    }
    .radioBtnsInterExter .slds-form-element__label{
        display:none;
    }
    .radioBtns .slds-form-element__label{
        display:none;
       
    }
    .radioBtns .slds-radio_button__label{
        background: #787878;
        color: #fff;
    }
    .logcallbtn .slds-icon{ 
        fill:#0176d3;
    }
    .bg-color-blue .slds-icon{
        fill:#fff;
    }
    .addMinus .slds-icon{
        fill: #0176d3;
    }
    .truncate_text_themes .slds-truncate{
        padding-right: 14px;
    }
    .rt_3 .slds-table_header-fixed_container {
        position: relative;
        right: -2px;
    }
    @media (max-width: 64em) {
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
    try {
        this.template.querySelector('.main-Container-deal').appendChild(style);
    } catch (err) {
        console.log(err)
    }
    console.log(this.isRendered);
    
    let datatableHeader = document.createElement('style');
    let iconColor = document.createElement('style');
    let cardHeadingColor = document.createElement('style');
    let DealDataTableBox = document.createElement('style');
    let tableHeaderColumnCenterReference = document.createElement('style');
    let buttonGroup = document.createElement('style');
    let buttonGroupz = document.createElement('style');
    let tableBckNone = document.createElement('style');
    let rowBackgrounHover = document.createElement('style');
    let removeFocusCell = document.createElement('style');
    let showUnderlineTableCell = document.createElement('style');
    let showTootil_hide_slds_truncate = document.createElement('style');
    
    showUnderlineTableCell.innerText = '.dealDataTable table tr th .slds-button:hover {text-decoration: underline !important}';

    buttonGroupz.innerText = `.radioBtnsInterExter .slds-button.slds-radio_button{width:100%;display:inline-flex;}
        .radioBtnsInterExter .slds-radio_faux{
            padding: 0px 35px !important;
            width: 100%;
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .radioBtnsInterExter .slds-radio_button__label{
           display: inline-block; width: 100%; background: #787878;
           color: #fff;
        }`;
    tableBckNone.innerText = `.companyTable .slds-table, .dealTable .slds-table, .dealTable1 .slds-table, .peopleTable .slds-table{
           background: #f3f3f3 !important;
        } 
        .slds-table_header-fixed_container{
            background:#fff !important;
        }
        
        .contactDataTable .slds-th__action:hover{
            background: #f3f3f3 !important;
        }
        .slds-table tbody tr{
            height:40px !important;
        }    
    @media only screen and (max-width:1550px) and (min-width:1480){
        .slds-scrollable_x{
            overflow-x:hidden !important;
       }
    }`;

    rowBackgrounHover.innerText = `.contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
        background: none !important;
        box-shadow: none !important;
    }}`;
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
        @media (max-width: 64em) {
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

    removeFocusCell.innerText = `.slds-table .slds-button:active{
        background:none !important;
    }`;   

    showTootil_hide_slds_truncate.innerText = '.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .contactDataTable table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}';
    
    datatableHeader.innerText = `.slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}
    ds-has-focus.slds-is-resizable .slds-th__action, .slds-has-focus.slds-is-resizable .slds-th__action:focus, .slds-has-focus.slds-is-resizable .slds-th__action:hover, .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover, .slds-is-resizable .slds-th__action:focus, .slds-is-resizable .slds-th__action:focus:hover{box-shadow:none !important;background:none !important}`;

    iconColor.innerText = '.contactDataTable td .slds-icon, .tabDataTable .slds-icon{fill: #0070D2}';   

    cardHeadingColor.innerText = '.slds-card__body .slds-text-align_left{fill: #0070D2}';

    DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{color: inherit; height:41px;}';

    tableHeaderColumnCenterReference.innerText = `.slds-grid_vertical-align-center{display: flex;justify-content: center;}`;

    this.template.querySelector('lightning-datatable').appendChild(showUnderlineTableCell);
    this.template.querySelector('lightning-datatable').appendChild(tableBckNone);         
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroup);
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroupz);
    this.template.querySelector('lightning-datatable').appendChild(datatableHeader);
    this.template.querySelector('lightning-datatable').appendChild(iconColor);
    this.template.querySelector('lightning-datatable').appendChild(cardHeadingColor);
    this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox);
    this.template.querySelector('.iconC').appendChild(tableHeaderColumnCenterReference);
    this.template.querySelector('lightning-datatable').appendChild(rowBackgrounHover);
    this.template.querySelector('lightning-datatable').appendChild(removeFocusCell);
    this.template.querySelector('lightning-datatable').appendChild(showTootil_hide_slds_truncate);
} 
}
// nikita 10 - 22 - 4:38