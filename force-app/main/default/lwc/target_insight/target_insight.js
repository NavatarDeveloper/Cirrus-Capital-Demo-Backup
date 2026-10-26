import { LightningElement, track, api,wire } from 'lwc';
import { publish, MessageContext } from "lightning/messageService";
import { NavigationMixin } from 'lightning/navigation';

import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";


export default class Target_insight extends NavigationMixin(LightningElement) {
    chckBoxAdvisorexter = true;
    chckBoxAdvisorinter = true;
    addDisableexter = true;
    addDisableinter = true;
    cancelRemove = false;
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
        this.addDisableexter = false;
    }
    showCheckinter(){
        this.chckBoxAdvisorinter = false;
        this.cancelRemove = true;
        this.addDisableinter = false;
    }
    hidechecketr(){
        this.chckBoxAdvisorexter = true;
        this.addDisableexter = true;
        this.cancelRemove = false;
    }
    hidecheckintr(){
        this.addDisableinter = true;
        this.chckBoxAdvisorinter = true;
        this.cancelRemove = false;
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
        this.publishEvent('navmnaI__Target__c.Change_Owner');  
    }
    handleNewDealTeamMember(){
        this.publishEvent('navmnaI__Deal__c.New_Team_Member');  
    }
    viewallPop(){
        var compDefinition = {
            componentDef: "c:viewAllPopupScreen",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                interaction:true,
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
/*phase 2 */

addThemeRecordPop(){
    const objChild = this.template.querySelector('c-add-Record-To-Theme');
    objChild.openModal();
}
 
    /* for interaction cards subject popup*/
taskViewpopup(){
    const objChild = this.template.querySelector('c-view-Tasks-Pop');
    objChild.openModal();
}

callViewpopup(){
    const objChild = this.template.querySelector('c-view-Call-Popup');
    objChild.openModal();
}

meetingCallEmailViewpopup(){
    const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
    objChild.openModal();
}

// notificaton dismiss-----
clrChange(event){
    let bgWhite = event.target.closest('.clrChange')
    bgWhite.classList.add('red');
}

dismissNotification(event){
    let dismissnoti = event.target.closest('.dismiss_notificationcss')
    dismissnoti.classList.add('dynamicCSS');
}
/* for interaction cards subject popup end */ 
connectedCallback(){

    if(this.recordId =='a0F770000004mMqEAI')
    {
        this.data_company = [
            {entityType: 'Capsteon Partner', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Robert W. Baird & Co', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'232'},
            {entityType: 'Latham & Watkins', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com',name:'23'}, 
            {entityType: 'Senture', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'Senture', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'L.E.K. Consulting', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com',name:'222'},
            {entityType: 'ResultsCX', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'TLK Group', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'USA 800', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        ];

        this.data_people = [
            {entityType: 'Bob Balaban', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
            {entityType: 'Todd Noffke', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Nicholas Sbrocchi', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
            {entityType: 'Julie Scallen', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
            {entityType: 'Brian Wint', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Christopher Deaton', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Michael Nessler', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
            {entityType: 'Peter Walter', entityTypeUrl: 'www.google.com', tier: '6', tierUrl: 'www.google.com'},
            {entityType: 'Chris Powers', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
        ];

        this.datainter = [
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christine Wilkinson', role: 'Partner',title:'Partner', dealUrl: 'www.google.com', deal: '5', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '3',  eamil: '5', },
    
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Olivia Coffey', role: 'Asscoiate',title:'Asscoiate', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '2', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Inna Etinberg', role: 'Analyst',title:'Principle', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
            
        ];

        this.dataexter = [
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Bob Balaban',firmurl:'www.google.com',firm:'Capsteon Partner', role: 'Buy-Side Advisor',title:'Managing Director', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Todd Noffke',firmurl:'www.google.com',firm:'Robert W. Baird & Co', role: 'Sell-Side Advisor',title:'Co-head of Global M&A', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '3', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Nicholas Sbrocchi',firmurl:'www.google.com',firm:'Robert W. Baird & Co', role: 'Sell-Side Advisor',title:'Analyst ', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '4', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Julie Scallen',firmurl:'www.google.com',firm:'Latham & Watkins', role: 'Legal Counsel',title:'Partner', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chief Technology Officer', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Deaton',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chief Executive Officer and President', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Nessler',firmurl:'www.google.com',firm:'Senture', role: 'Company Working Group',title:'Chairman', dealUrl: 'www.google.com', deal: '1', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1',  eamil: '2', },
            {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Peter Walter',firmurl:'www.google.com',firm:'L.E.K. Consulting', role: 'BPO Consultant',title:'Managing Director & Partner', dealUrl: 'www.google.com', deal: '2', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '5', },
            
            
        ];

        this.data_theme = [
            {entityType: 'BPO Sector', entityTypeUrl: 'www.google.com'},
        ];

        this.data_Deal = [
        ];

        this.data_clip = [
            {entityType: 'Call with Tech Expert', entityTypeUrl: 'www.google.com', briefType: 'Call with Peter Walter a BPO Tech Expert about Project Screen'},
        ];
    }
    else
    {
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


    let parentThis = this;
    this.template.addEventListener('click',function(e){                             
        console.log(JSON.parse(JSON.stringify(e.target.getAttribute("class"))),'check');
        if(e.target.classList.contains("cls_butonSize1")){
            console.log('check2')

        }else if(e.target.classList.contains("plus_1")){
            console.log('check1')
            const objChild = parentThis.template.querySelector('c-all-Interaction-Pop');
            objChild.openModal();
            
        }
        else if(e.target.classList.contains("subject_text")){
            console.log('check1')
            // window.open("https://www.google.com", '_blank');

        }
        else{
            let ele = e.target.closest(".cur_point_div")
            if(ele){
                console.log('check3');
                window.open("https://www.salesforce.com", '_blank');  
            }
        }

       
    });             

        
    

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
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
    ];
    column_theme = [
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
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
        { label: 'Clips', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Brief Summary', fieldName: 'briefType', type: 'text', hideDefaultActions: true},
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

    columnbuyer = [       
        { label: 'Target  Name', initialWidth: 100, fieldName: 'targetNameUrl', hideDefaultActions: true, type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'targetName', }, target: '_blank', tooltip: {fieldName: 'targetName'}}},
        { label: 'Buyer', fieldName: 'buyer', type: 'button', editable: true, hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'buyer' }, target: '_blank',variant: 'base',name:'buyer', tooltip: { fieldName: 'buyer' }, title: { fieldName: 'buyer' }},cellAttributes:{ class: 'text-black'}}, 
        { label: 'Priority', fieldName: 'priority', type: 'button', editable: true, hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'priority' }, target: '_blank',variant: 'base',name:'role', tooltip: { fieldName: 'priority' }, title: { fieldName: 'priority' }},cellAttributes:{ class: 'text-black'}}, 
        { label: 'Stage', fieldName: 'stage', editable:true, type: 'button', editable: true, hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'stage' }, target: '_blank',variant: 'base',name:'stage', tooltip: { fieldName: 'stage' }, title: { fieldName: 'stage' }},cellAttributes:{ class: 'text-black'}}, 
        { label: 'Status Notes', fieldName: 'statusNotes', editable:true, type: 'button', editable: true, hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'statusNotes' }, target: '_blank',variant: 'base',name:'statusnotes', tooltip: { fieldName: 'statusNotes' }, title: { fieldName: 'statusNotes' }},cellAttributes:{ class: 'text-black'}}, 
        { label: 'Highest Stage', fieldName: 'highestStage', type: 'button', editable: true, hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'highestStage' }, target: '_blank',variant: 'base',name:'higheststage', tooltip: { fieldName: 'highestStage' }, title: { fieldName: 'highestStage' }},cellAttributes:{ class: 'text-black'}}, 
    ];


    databuyer = [
        {targetNameUrl: 'www.google.com', targetName: 'Bob Balaban', buyer:'Capsteon Partner', priority: 'Buy-Side Advisor', stage:'Managing Director 1',  statusNotes: 'test', highestStage: '2', },
        {targetNameUrl: 'www.google.com', targetName: 'Bob Balaban', buyer:'Capsteon Partner', priority: 'Buy-Side Advisor', stage:'Managing Director 2',  statusNotes: 'test', highestStage: '2', },
        {targetNameUrl: 'www.google.com', targetName: 'Bob Balaban', buyer:'Capsteon Partner', priority: 'Buy-Side Advisor', stage:'Managing Director 3',  statusNotes: 'test', highestStage: '2', },
        {targetNameUrl: 'www.google.com', targetName: 'Bob Balaban', buyer:'Capsteon Partner', priority: 'Buy-Side Advisor', stage:'Managing Director 4',  statusNotes: 'test', highestStage: '2', },
        {targetNameUrl: 'www.google.com', targetName: 'Bob Balaban', buyer:'Capsteon Partner', priority: 'Buy-Side Advisor', stage:'Managing Director 5',  statusNotes: 'test', highestStage: '2', },
        {targetNameUrl: 'www.google.com', targetName: 'Bob Balaban', buyer:'Capsteon Partner', priority: 'Buy-Side Advisor', stage:'Managing Director 6',  statusNotes: 'test', highestStage: '2', },
        {targetNameUrl: 'www.google.com', targetName: 'Bob Balaban', buyer:'Capsteon Partner', priority: 'Buy-Side Advisor', stage:'Managing Director 7',  statusNotes: 'test', highestStage: '2', }
    ];


    columnsexter = [
       
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
        
        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},
        
        { label: 'Title', fieldName: 'title', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Role', fieldName: 'role', type: 'button', editable: true, hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'role', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}}, 

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },    

        { label: 'Emails',iconName:'utility:email', fixedWidth: 62,hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];

    datainter = [
        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },

        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },   
    ];
    columnsinter = [    
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: true, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}}},
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}}},        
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
    }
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
    }
    
    .slds-button:active{
        border:none;
    }
    .tabcont .slds-scrollable_y{
        overflow-y: auto !important;
    }
    .shadowremovedatatable .slds-th__action,
    .shadowremovedatatable .slds-th__action:focus, .slds-th__action:hover{
        background: #f3f3f3 !important;
        box-shadow: none;
    }
    .shadowremovedatatable .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus) {
        box-shadow: none;
    }
    .shadowremovedatatable .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
        background-color: #e9e8e83d !important;     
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
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
    .shadowremovedatatable .slds-button:focus{
      box-shadow: none !important;
    } 
    .shadowremovedatatable .slds-th__action:focus, .slds-th__action:hover,
    .shadowremovedatatable .slds-table tr:hover{
      box-shadow: none !important;
    } 
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .shadowremovedatatable  .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
        background: none !important;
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
    @media (max-width: 64em) {
        .radioBtns .slds-button.slds-radio_button{
            width: initial;
            display: grid;
            grid-auto-columns: auto;
        }
        .radioBtns .slds-radio_faux{
            padding: 0px 6px 0px 6.4px !important;
            font-size: 12px;
        }
    }`;
    try {
        this.template.querySelector('.main-Container').appendChild(style);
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
        .slds-table tbody tr{
            height:40px !important;
        }    
    @media only screen and (max-width:1550px) and (min-width:1480){
        .slds-scrollable_x{
            overflow-x:hidden !important;
       }
    }`;

    rowBackgrounHover.innerText = `.contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .buyerDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .buyerDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th{
        background: none !important;
        box-shadow: none !important;
    }}`;
    buttonGroup.innerText = `.radioBtns .slds-button.slds-radio_button{
        width:33.3%;display:inline-flex;}
        .radioBtns .slds-radio_faux{
            padding: 0px 7px !important;
            width: 100%;
            display: inline-block;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .radioBtns .slds-radio_button-group{
            width:100%;
        }
        .radioBtns .slds-radio_button__label{display: inline-block;
            width: 100%;
        }`;

    removeFocusCell.innerText = `.slds-table .slds-button:active{
        background:none !important;
    }`;   

    showTootil_hide_slds_truncate.innerText = '.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .contactDataTable table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}';
    
    datatableHeader.innerText = `.slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}
    ds-has-focus.slds-is-resizable .slds-th__action, .slds-has-focus.slds-is-resizable .slds-th__action:focus, .slds-has-focus.slds-is-resizable .slds-th__action:hover, .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover, .slds-is-resizable .slds-th__action:focus, .slds-is-resizable .slds-th__action:focus:hover{box-shadow:none !important;background:none !important}`;

    iconColor.innerText = '.contactDataTable td .slds-icon, .tabDataTable .slds-icon{fill: #0070D2}';   

    cardHeadingColor.innerText = '.slds-card__body .slds-text-align_left{fill: #0070D2}';

    DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{font-style: italic; color: #585858; height:41px;}';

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