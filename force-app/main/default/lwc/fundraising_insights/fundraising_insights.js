import { LightningElement, track, api,wire } from 'lwc';
import { publish, MessageContext } from "lightning/messageService";
import { NavigationMixin } from 'lightning/navigation';

import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";

export default class Fundraising_insights extends NavigationMixin(LightningElement) {

    chckBoxAdvisor = true;
    cancelRemove = false;
    addDisableexter = true;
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
    showCheck(){
        this.chckBoxAdvisor = false;
        this.cancelRemove = true;
        this.addDisableexter = false;
        this.selectedColumnextr = this.columnsexternonedit;
    }
    hidechecketr(){
        this.chckBoxAdvisor = true;
        this.cancelRemove = false;
        this.addDisableexter = true;
        this.selectedColumnextr = this.columnsexter;
    }
    valueinterexter = 'External';
    value = 'Firms';
    companyData = true;
    peopleData = false;
    dealsData = false;
    themesData = false;
    clipsData = false;
    openModal = false;
    // exterTable = true;
    // exterTableCross = false;
    // interTable = false;
    isViewAllPopupOpen=false;
    data_company = [];
    Filtervalue = [];
   
    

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
    // handleNewContact(){
    //     this.publishEvent('navpeII__Pipeline__c.New_Deal_Contact');  
    // }

    handleNewContact(){
        this.publishEvent('navpeII__Fundraising__c.New_Fundraising_Contact');  
    }

    handleNewDealTeamMember(){
        this.publishEvent('navpeII__Fundraising__c.New_Fundraising_Contact');  
    }
    // viewallPop(){
    //     var compDefinition = {
    //         componentDef: "c:viewAllPopupScreen",
    //         attributes: {
    //             propertyValue: "200",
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
/*phase 2 */
 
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
    this.selectedColumnextr = this.columnsexter;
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

    //     }
    //     else{
    //         let ele = e.target.closest(".cur_point_div")
    //         if(ele){
    //             console.log('check3');
    //             window.open("https://www.salesforce.com", '_blank');  
    //         }
    //     }
    // });             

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
    }

    redirectToGo(event){
        console.log(JSON.parse(JSON.stringify(event.target)))
        window.open("https://www.salesforce.com", '_blank');
    }

    viewallinteractionsPop(){
        const objChild = this.template.querySelector('c-all-Interaction-Pop');
        objChild.openModal();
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
            //{ label: 'Deals', value: 'Deals' }, commented by raju 19-10-2022
            { label: 'Themes', value: 'Themes' },
            { label: 'Clips', value: 'Clips' },
        ];
    }
    /*Commented by raju 19-10-2022
    get optionsInterExter() {
        return [
            { label: 'External', value: 'External'},
            { label: 'Internal', value: 'Internal'},
        ];
    }
    */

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
        /*else if(this.value=='Deals'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = true;
            this.themesData = false;
            this.clipsData = false;
        }*/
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
    // handleReferencedinterexter(event){
    //     this.valueinterexter = event.detail.value;
    //     if(this.valueinterexter=='External')
    //     {
    //         this.exterTable = true;
    //         this.interTable = false;
    //         this.externalAdd = true;
    //         this.internalAdd = false;
    //     }
    //     else if(this.valueinterexter=='Internal'){
    //         this.exterTable = false;
    //         this.interTable = true;
    //         this.externalAdd = false;
    //         this.internalAdd = true;
    //     }
    // }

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
            // const objChild = this.template.querySelector('c-view-All-Popup-Screen');
            // objChild.openModal('All Interactions With Name of Company');
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.GenerateUrl]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            }).then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });  
        }
        else if(event.detail.action.name==='people') {
            // const objChild = this.template.querySelector('c-view-All-Popup-Screen');
            // objChild.openModal('All Interactions With Names of People');
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.GenerateUrl]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            }).then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });  
        }
        else if(event.detail.action.name==='deal') {
            // const objChild = this.template.querySelector('c-view-All-Popup-Screen');
            // objChild.openModal('All Interactions With Name of Deal');
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.GenerateUrl]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            }).then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });  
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

    // handlePillsClick(){
    //     const objChild = this.template.querySelector('c-all-Interaction-Pop');
    //     objChild.openModal2('All Interactions With Name of Company');
    // }

    //data table : People
    data_people = [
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
    column_people = [
        { label: 'People', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100, fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'people', tooltip: {fieldName: 'tier'}} },
        
    ];

    //data table : Deal
    /*Commented by Raju 19-10-2022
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
    */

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
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}, cellAttributes:{class:'truncate_text_themes'}},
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
        { label: 'Brief Summary', fieldName: 'briefType',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'briefType' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'briefType' }, title: { fieldName: 'briefType' }},cellAttributes:{ class: 'text-black'}},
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
    dataexter = [
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'Account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'Account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'Account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'Account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross',firmurl:'www.google.com',firm:'Account dummy', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },
        {dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett',firmurl:'www.google.com',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
        
        
        
    ];
    // dataexterCross = [
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
    //     {ContactsReferences: 'Jim Tippett',firm:'Account dummy', role: 'Owner and President',title:'Chief Executive Officer', deal: '4', MeetingsCalls: '1', eamil: '9', },
        
        
    // ];
    // columnsexterCross = [
       
    //     // { type: 'button', hideDefaultActions: true, fixedWidth: 30,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', title: 'Connections'}},
        
    //     { label: 'Name', fieldName: 'ContactsReferences', type: 'text', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
    //     { label: 'Firm', fieldName: 'firm', type: 'text', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},

    //     // { label: 'Firm', fieldName: 'firm', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

    //     { label: 'Title', fieldName: 'title', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

    //     { label: 'Role', fieldName: 'role', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

    //     { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'deal', type: 'text', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

    //     { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCalls', type: 'text', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
    //     { label: 'Emails',iconName:'utility:email', fixedWidth: 60, fieldName: 'eamil', type: 'text', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    // ];
    @track selectedColumnextr =  [];
    columnsexter = [
       
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
        
        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},

        { label: 'Title', fieldName: 'title', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Role', fieldName: 'role', type: 'text', editable: true, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 62,hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];
    columnsexternonedit =[
        
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
        
        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},

        { label: 'Title', fieldName: 'title', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Role', fieldName: 'role', type: 'text', editable: false, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 62,hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },  
    ];
    /*Commented by raju 19-10-2022
    datainter = [
        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', role: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },

        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
        
    ];
    columnsinter = [    
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
        { label: 'Title', fieldName: 'title', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'title' }, target: '_blank',variant: 'base',name:'title', tooltip: { fieldName: 'title' }, title: { fieldName: 'title' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Role', fieldName: 'role', type: 'text',editable: true, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];
    */

    handleContactRow(event){
    if(event.detail.action.name==='deal') {
        // const objChild = this.template.querySelector('c-contact-Deallist-Popup');
        // objChild.openModal();
         // objChild.openModal();
         var compDefinition = {
            componentDef: "c:contactDeallistPopup",
            attributes: {
                propertyValue: "100",
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        }).then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });  
    }
    else if(event.detail.action.name==='call'){
        // const objChild = this.template.querySelector('c-view-All-Popup-Screen');
        // objChild.openModal('Meetings and Calls With Madelyn Passaquindici');
        var compDefinition = {
            componentDef: "c:viewMeetingPopUp",
            attributes: {
                propertyValue: "100",
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        }).then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });  
    }
    else if(event.detail.action.name==='email'){
        // const objChild = this.template.querySelector('c-view-All');
        // objChild.openModal('Emails With Madelyn Passaquindici');
        var compDefinition = {
            componentDef: "c:viewAll",
            attributes: {
                propertyValue: "100",
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        }).then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });  
    }
    else if(event.detail.action.name==='download'){
        const objChild = this.template.querySelector('c-new-Contact-Popup');
        objChild.openModal();
    } 
    else if(event.detail.action.name==='connections'){
        // const objChild = this.template.querySelector('c-connections-Popup');
        // objChild.openModal();
        var compDefinition = {
            componentDef: "c:connectionsPopup",
            attributes: {
                propertyValue: "100",
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        }).then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        }); 
    }
   }

   handleNewFundraisingContact(){
    // this[NavigationMixin.Navigate]({             
    //     type: 'standard__objectPage',            
    //     attributes: {                
    //         objectApiName: 'Contact',                
    //         actionName: 'new'}
    //     });    
    this.publishEvent('Account.New_Contact');  
    };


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
        cursor: text;
    }
    .tabcont .slds-scrollable_y{
        overflow-y: auto !important;
    }
    .shadowremovedatatable .slds-button:active{
        border:none;
    }
    .tabcont .slds-scrollable_y{
        overflow-y: auto !important;
    }
    .shadowremovedatatable .slds-th__action{
        background: #f3f3f3 !important;
        box-shadow: none;
    }
    .shadowremovedatatable .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus) {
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
    .addMinus .slds-icon{
        fill: #0176d3;
    }
    .bg-color-blue .slds-icon{
        fill:#fff;
    }
    .truncate_text_themes .slds-truncate{
        padding-right: 14px;
    }`;

    this.template.querySelector('.main-Container-fundraising')?.appendChild(style);
   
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
           display: inline-block; width: 100%;
        }`;

    tableBckNone.innerText = `.contactDataTable .slds-th__action:hover, .dealDataTable .slds-th__action:hover, .companyTable .slds-th__action:hover, .dealTable .slds-th__action:hover, .peopleTable .slds-th__action:hover, .viewallScreen .slds-th__action:hover, .tableHeader .slds-th__action:hover{
            background:none !important;
        }
        .contactDataTable .slds-th__action:hover{
            background: #f3f3f3 !important;
        }
        .companyTable .slds-table, .dealTable .slds-table, .peopleTable .slds-table{
           background: #f3f3f3;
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
    }`;

    rowBackgrounHover.innerText = `.contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
        background: none !important;
    } }`;
    
    buttonGroup.innerText = `.radioBtns .slds-button.slds-radio_button{
        width:25%;display:inline-flex;}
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
        background:none !important;}`;   

    showTootil_hide_slds_truncate.innerText = '.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .contactDataTable table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}';
    
    datatableHeader.innerText = `.slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}
    ds-has-focus.slds-is-resizable .slds-th__action, .slds-has-focus.slds-is-resizable .slds-th__action:focus, .slds-has-focus.slds-is-resizable .slds-th__action:hover, .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover, .slds-is-resizable .slds-th__action:focus, .slds-is-resizable .slds-th__action:focus:hover{box-shadow:none !important;background:none !important}
    .slds-button:focus {box-shadow:none !important;}`;

    iconColor.innerText = '.contactDataTable td .slds-icon, .tabDataTable .slds-icon{fill: #0070D2}';   

    cardHeadingColor.innerText = '.slds-card__body .slds-text-align_left{fill: #0070D2}';

    DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{color: inherit; height:41px;}';

    // tableRowHeight.innerText = '.dealDataTable .slds-table td{padding: 0.75rem}';
    // cardFooter.innerText = '.slds-card__footer p{font-size: 14px; color: #006DCC}';

    //rowLineRemove.innerText = '.slds-table_bordered tbody td, .slds-table_bordered tbody th{border-top: none !important}';
    //rowLineRemove.innerText = '.slds-table_bordered tbody tr:nth-child(even){background: rgb(243, 243, 243)}';
   

    // tableHeaderColumnCenter.innerText = '.contactDataTable .slds-grid_vertical-align-center, .tabDataTable .slds-grid_vertical-align-center{display: flex; align-items: center; justify-content: center;}';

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
// jagriti 11 -  nov