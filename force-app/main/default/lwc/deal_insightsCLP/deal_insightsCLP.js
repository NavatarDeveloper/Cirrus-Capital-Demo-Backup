import { LightningElement, track, api,wire } from 'lwc';
import { publish, MessageContext } from "lightning/messageService";
import { NavigationMixin } from 'lightning/navigation';
import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";
import id from '@salesforce/user/Id';

export default class Deal_insightsCLP extends NavigationMixin(LightningElement) {
    chckBoxAdvisorexter = true;
    chckBoxAdvisorinter = true;
    addDisableexter = true; 
    cancelRemove = false;
    cancelRemoveinter = false
    interexterbtn = true;
    isAdvisorTable = true;
    isIntraction = false;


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
        this.isIntraction = false;
        this.isAdvisorTable = false;
        this.isIntractionNew = true;
       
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
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Margot Wirth',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Director of Private Equity',title:'Director of Private Equity', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chairman of the Board & Member of the Investment Committee',title:'Chairman of the Board & Member of the Investment Committee', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chief Investment Officer',title:'Chief Investment Officer', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiffany Black',firmurl:'www.google.com',firm:'Cambridge Associates', role: 'Managing Partner',title:'Managing Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Vic Kotecha',firmurl:'www.google.com',firm:'MVision', role: 'Director',title:'Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '', },
        ];

        this.data_theme = [
            {entityType: 'ESG Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
            {entityType: 'Large PE Funds (over $1bn)', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BVGeZAAX/view'},
        ];

        this.data_Deal = [
        ];

        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }
    if(this.recordId =='a0B8c00001AZWVsEAP'){
        this.isIntraction = false;
        this.isAdvisorTable = false;
        this.isIntractionNew = true;
       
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
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Margot Wirth',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Director of Private Equity',title:'Director of Private Equity', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chairman of the Board & Member of the Investment Committee',title:'Chairman of the Board & Member of the Investment Committee', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chief Investment Officer',title:'Chief Investment Officer', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiffany Black',firmurl:'www.google.com',firm:'Cambridge Associates', role: 'Managing Partner',title:'Managing Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Vic Kotecha',firmurl:'www.google.com',firm:'MVision', role: 'Director',title:'Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '', },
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
    if(this.recordId =='a0F8c00000o4WySEAU'){
        this.isIntraction = false;
        this.isAdvisorTable = false;
        this.isIntractionNew = true;
       
        this.data_company = [
            {entityType: 'MVision', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Vista Equity Partners', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
        ];
        this.data_people = [];
        this.data_theme = [
            {entityType: 'ESG Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
            {entityType: 'Emerging Markets', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BufaWAAR/view'},
        ];
        this.data_Deal = [];        
        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }
    else if(this.recordId =='a0F8c00000o4VZYEA2'){
        this.isIntraction = false;
        this.isAdvisorTable = false;
        this.isIntractionNew = true;
       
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
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Margot Wirth',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Director of Private Equity',title:'Director of Private Equity', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chairman of the Board & Member of the Investment Committee',title:'Chairman of the Board & Member of the Investment Committee', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chief Investment Officer',title:'Chief Investment Officer', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiffany Black',firmurl:'www.google.com',firm:'Cambridge Associates', role: 'Managing Partner',title:'Managing Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Vic Kotecha',firmurl:'www.google.com',firm:'MVision', role: 'Director',title:'Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '', },
        ];
        this.data_theme = [
            {entityType: 'ESG Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
            {entityType: 'Emerging Markets', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BufaWAAR/view'},
        ];
        this.data_Deal = [];
        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }

    else if(this.recordId =='a0F8c00000o4V3eEAE'){
        this.isIntraction = false;
        this.isAdvisorTable = false;
        this.isIntractionNew = true;
       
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
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Margot Wirth',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Director of Private Equity',title:'Director of Private Equity', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chairman of the Board & Member of the Investment Committee',title:'Chairman of the Board & Member of the Investment Committee', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chief Investment Officer',title:'Chief Investment Officer', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiffany Black',firmurl:'www.google.com',firm:'Cambridge Associates', role: 'Managing Partner',title:'Managing Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Vic Kotecha',firmurl:'www.google.com',firm:'MVision', role: 'Director',title:'Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '', },
        ];

        this.data_theme = [
            {entityType: 'ESG Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
            {entityType: 'Emerging Markets', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BufaWAAR/view'},
        ];

        this.data_Deal = [
        ];

        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }


    // Bridgewater alpha fund I_Cloned strts here
    else if(this.recordId =='a0FKa00000KMTd7MAH'){
        this.isIntraction = false;
        this.isAdvisorTable = false;
        this.isIntractionNew = true;
       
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
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Margot Wirth',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Director of Private Equity',title:'Director of Private Equity', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chairman of the Board & Member of the Investment Committee',title:'Chairman of the Board & Member of the Investment Committee', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Ailman',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chief Investment Officer',title:'Chief Investment Officer', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiffany Black',firmurl:'www.google.com',firm:'Cambridge Associates', role: 'Managing Partner',title:'Managing Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Erin Gruber',firmurl:'www.google.com',firm:'Cravath Swaine & Moore', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Vic Kotecha',firmurl:'www.google.com',firm:'MVision', role: 'Director',title:'Director', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '', },
        ];

        this.data_theme = [
            {entityType: 'ESG Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c000007se6OAAQ/view'},
            {entityType: 'Emerging Markets', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000BufaWAAR/view'},
        ];

        this.data_Deal = [
        ];

        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }
    // Bridgewater alpha fund I_Cloned ends  here

    else if(this.recordId =='a0F8c00000o4SAPEA2'){
        this.isIntraction = false;
        this.isAdvisorTable = false;
        this.isIntractionNew = true;
       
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
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Margot Wirth',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Director of Private Equity',title:'Director of Private Equity', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },

            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Harry Keiley',firmurl:'www.google.com',firm:'One Equity Partners', role: 'Chairman of the Board & Member of the Investment Committee',title:'Chairman of the Board & Member of the Investment Committee ', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '4',  eamil: '', },

            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Tiffany Black',firmurl:'www.google.com',firm:'Cambridge Associates', role: 'Managing Partner',title:'Managing Partner', dealUrl: 'www.google.com', deal: '3', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '', },

            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint',firmurl:'www.google.com',firm:'Senture', role: 'CEO/President/Other executive role',title:'CEO/President/Other executive role', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2',  eamil: '', },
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
           
        }

        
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
    column_Deal = [
        { label: 'Deals', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
    ];    
    column_theme = [
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name: 'theme', target: '_blank', tooltip: {fieldName: 'entityType'}}, cellAttributes:{class:'truncate_text_themes'}},
    ];    
    column_clip = [
        { label: 'Clips', fieldName: 'entityType', type: 'button', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name:'clipName', tooltip: {fieldName: 'entityType'}}},
        { label: 'Summary', fieldName: 'briefType',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'briefType' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'briefType' }, title: { fieldName: 'briefType' }},cellAttributes:{ class: 'text-black'}},
    ];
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