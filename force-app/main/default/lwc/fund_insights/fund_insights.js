import { LightningElement, track, api,wire } from 'lwc';
import { publish, MessageContext } from "lightning/messageService";
import { NavigationMixin } from 'lightning/navigation';

import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";

export default class Fund_insights extends NavigationMixin(LightningElement) {
    addfundraisingpop = false;
    chckBoxdel = true;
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

    closeExport(){
        this.addfundraisingpop = false;
        this.addfundraisingpopCo = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');
        
    }
    addfundraisingpopCo = false;
    opencoinv(){
        this.addfundraisingpopCo = true;
    }
 
        // UI-fix to handle scroll on drop down and calendar - jagriti//
    tobottom(){
        window.setTimeout(()=>{
            this.template.querySelector('.slds-modal__content').scrollTop=10000;
        }, 100)       						 
    }

    handleSelectedRecord(){}
    valueinterexter = 'External';
    
    companyData = true;
    value = 'inProgress';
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
    // externalAdd = true;
    // internalAdd = false;

    get optionsFilter() {
        return [
            { label: 'Email', value: 'email' },
            { label: 'Meetings', value: 'meetings' },
            { label: 'Calls', value: 'calls' },
        ];
    }

    get optionsFilter() {
        return [
            { label: 'Email', value: 'email' },
            { label: 'Meetings', value: 'meetings' },
            { label: 'Calls', value: 'calls' },
        ];
    }

    get optionsclosing() {
        return [
            { label: '1st Closing', value: '1st Closing' },
            { label: '2nd Closing', value: '2nd Closing' },
            { label: '3rd Closing', value: '3rd Closing' },
            { label: '4th Closing', value: '4th Closing' },
            { label: '5th Closing', value: '5th Closing' },
            { label: '6th Closing', value: '6th Closing' }
        ];
    }

    handleChange(event) {
        this.value = event.detail.value;
    }
    /*phase 2 */
    clrChange(event){
        const evt = event.currentTarget;
        evt.classList.add('bgWhite');
    }

    clrChange(event){
        let bgWhite = event.target.closest('.clrChange')
        bgWhite.classList.add('red');
    }
    
    handleNewContact(){
        this.addfundraisingpop = true; 
        // to open modal set isModalOpen tarck value as true
        //  setTimeout(() => {
        //      let sectmodal = this.template.querySelector(".slds-modal");
        //      let bodyClose = sectmodal.closest('body');
        //      bodyClose.style.overflow = "hidden";
        //      console.log(bodyClose,'bodyClose');
        //  }, 0);
    }
    handleNewDealTeamMember(){
        this.publishEvent('navpeII__Pipeline__c.New_Team_Member');  
    }
    chckBoxshow(){
        this.chckBoxdel = false;
        this.cancelRemove = true;
        this.addDisableexter = false;
        this.selectedColumnextr = this.columnsexternonedit;
        
    }
    hidechecketr(){
        this.chckBoxdel = true;
        this.cancelRemove = false;
        this.addDisableexter = true;
        this.selectedColumnextr = this.columnsexter;
    }

    value = 'prospect';

    get myOptions() {
        return [
            { label: 'Prospect', value: 'prospect' },
            { label: 'Sent PPM', value: 'sentPPM' },
            { label: 'Interested', value: 'interested' },
            { label: 'Initial Meeting', value: 'initialMeeting' },
            { label: 'Second Meeting', value: 'secondMeeting' },
            { label: 'Follow up Diligence', value: 'followDiligence' },
            { label: 'Soft Circle', value: 'softCircle' },
            { label: 'Verbal Commitment', value: 'verbalCommitment' },
            { label: 'Legal Closed', value: 'legalClosed' },
            { label: 'Declined', value: 'declined' },
        ];
    }

    // viewallPop(){
    //     var compDefinition = {
    //         componentDef: "c:viewAllPopupScreen",
    //         attributes: {
    //             propertyValue: "200",
    //         }
    //     };
    
    //     var encodedCompDef = btoa(JSON.stringify(compDefinition));
    //     this[NavigationMixin.GenerateUrl]({
    //         type: 'standard__webPage',
    //         attributes: {
    //             url: '/one/one.app#' + encodedCompDef
    //         }
    //     }).then(generatedUrl => {
    //         window.open(generatedUrl,  "_blank");
    //     }); 
    // }
/*phase 2 */
 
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
lookalert(){
    alert("Take dropdown UI code from phase1, from customlookuplwc,check in Dev Org");
}
/* for interaction cards subject popup end */ 
connectedCallback(){
    this.selectedColumnextr = this.columnsexter;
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
    value = 'Firms';
    get options() {
        return [
            { label: 'Firms', value: 'Firms'},
            { label: 'People', value: 'People' },
            { label: 'Deals', value: 'Deals' }, 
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
    alertmsglookup(){
        alert("Take dropdown UI code from phase1, from customlookuplwc,check in Dev Org");
    }
    handleNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal();
        this.isNotification = false;
    }
    handleNoteClickTask(){
        const objChild = this.template.querySelector('c-add-Notes-Popup');
        objChild.openModal();
        this.isNotification = false;
    }

    handlePillsClick(){
        const objChild = this.template.querySelector('c-all-Interaction-Pop');
        objChild.openModal2('All Interactions With Name of Company');
    }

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
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
        {entityType: 'JustinCulhanedfjdkfhdsfjdfjsdhfdsjfjdfhdsfhdsfdslfhsdjfhsdfhsdlkfhsdfhsdkjfhsdjfhsdkjfsdkjfdsfhdskfgsdkfsdkfdskfhfdskjfhdksfhsdkfhsdfjds**&^%%$%^^^%%', entityTypeUrl: 'www.google.com'},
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
        { label: 'Clip', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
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
    /*Commented by Raju 19-10-2022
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
   */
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

    //     // { label: 'Firm', fieldName: 'firm', type: 'text', hideDefaultActions: true, sortable: false},

    //     { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

    //     { label: 'Role', fieldName: 'role', type: 'text', hideDefaultActions: true, sortable: false},

    //     { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'deal', type: 'text', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

    //     { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCalls', type: 'text', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
    //     { label: 'Emails',iconName:'utility:email', fixedWidth: 60, fieldName: 'eamil', type: 'text', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    // ];
    /*Commented by raju 19-10-2022
    columnsexter = [
       
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
        
        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},

        // { label: 'Firm', fieldName: 'firm', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text', editable: true, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 60,hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' },  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];*/
    @track selectedColumnextr =  [];
    dataexter = [      
        {titleType: 'Danny Gross', titleUrl:'www.google.com',investorUrl:'www.google.com',investor:'Account dummy', status: 'Chief Executive Officer',likelyamount:'100000',  expectedDate: '19/10/2022' },
        {titleType: 'Danny Gross', titleUrl:'www.google.com',investorUrl:'www.google.com',investor:'Account dummy', status: 'Chief Executive Officer',likelyamount:'100000',  expectedDate: '19/10/2022' },
        {titleType: 'Danny Gross', titleUrl:'www.google.com',investorUrl:'www.google.com',investor:'Account dummy', status: 'Chief Executive Officer',likelyamount:'100000',  expectedDate: '19/10/2022' },
        {titleType: 'Danny Gross', titleUrl:'www.google.com',investorUrl:'www.google.com',investor:'Account dummy', status: 'Chief Executive Officer',likelyamount:'100000',  expectedDate: '19/10/2022' },
        {titleType: 'Danny Gross', titleUrl:'www.google.com',investorUrl:'www.google.com',investor:'Account dummy', status: 'Chief Executive Officer',likelyamount:'100000',  expectedDate: '19/10/2022' }
   ];

    columnsexter = [
        {label:'', hideDefaultActions: true, fixedWidth:32},

        { label: 'Fundraising  Name', initialWidth:140, fieldName: 'titleUrl', type: 'url', typeAttributes:{label: {fieldName: 'titleType', }, target: '_blank', tooltip: {fieldName: 'titleType'}}, hideDefaultActions: true,  sortable: false},

        { label: 'Investor', fieldName: 'investorUrl', type: 'url', typeAttributes:{label: {fieldName: 'investor', }, target: '_blank', tooltip: {fieldName: 'investor'}}, hideDefaultActions: true,  sortable: false},

        { label: 'Stage', fieldName: 'status', initialWidth:150, type: 'text', hideDefaultActions: true, editable: true, sortable: false},
        
        { label: 'Likely Amount', fieldName: 'likelyamount', type: 'text', hideDefaultActions: true, editable: true, sortable: false},

        { label: 'Expected Date',initialWidth:130, fieldName: 'expectedDate', type: 'text', hideDefaultActions: true, editable: true, sortable: false},

        { label: 'Status Notes', fieldName: 'status', type: 'text', hideDefaultActions: true, editable: true, sortable: false},

        { label: 'Next Steps', fieldName: 'status', type: 'text', hideDefaultActions: true, editable: true, sortable: false,}     
    ];

    columnsexternonedit = [

        { label: 'Fundraising  Name', initialWidth:140, fieldName: 'titleUrl', type: 'url', typeAttributes:{label: {fieldName: 'titleType', }, target: '_blank', tooltip: {fieldName: 'titleType'}}, hideDefaultActions: true,  sortable: false},

        { label: 'Investor', fieldName: 'investorUrl', type: 'url', typeAttributes:{label: {fieldName: 'investor', }, target: '_blank', tooltip: {fieldName: 'investor'}}, hideDefaultActions: true,  sortable: false},
        
        { label: 'Stage', fieldName: 'status', initialWidth:150, type: 'text', hideDefaultActions: true, editable: false, sortable: false},
        
        { label: 'Likely Amount', fieldName: 'likelyamount', type: 'text', hideDefaultActions: true, editable: false, sortable: false},

        { label: 'Expected Date',initialWidth:135, fieldName: 'expectedDate', type: 'text', hideDefaultActions: true, editable: false, sortable: false},

        { label: 'Status Notes', fieldName: 'status', type: 'text', hideDefaultActions: true, editable: false, sortable: false},

        { label: 'Next Steps', fieldName: 'status', type: 'text', hideDefaultActions: true, editable: false, sortable: false},  
    ];

    /*Commented by raju 19-10-2022
    datainter = [
        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Danny Gross', investor: 'Chief Executive Officer',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '16', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '7',  eamil: '6', },

        {ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Jim Tippett', role: 'Owner and President',title:'Chief Executive Officer', dealUrl: 'www.google.com', deal: '4', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '1', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '9', },
        
    ];
    columnsinter = [    
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: true, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role', initialWidth: 80, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 80, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 80, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];
    */
//    handleContactRow(event){
//     if(event.detail.action.name==='deal') {
//         var compDefinition = {
//             componentDef: "c:contactDeallistPopup",
//             attributes: {
//                 propertyValue: "100",
//             }
//         };
    
//         var encodedCompDef = btoa(JSON.stringify(compDefinition));
//         this[NavigationMixin.GenerateUrl]({
//             type: 'standard__webPage',
//             attributes: {
//                 url: '/one/one.app#' + encodedCompDef
//             }
//         }).then(generatedUrl => {
//             window.open(generatedUrl,  "_blank");
//         }); 
//     }
//     else if(event.detail.action.name==='call'){
//         var compDefinition = {
//             componentDef: "c:viewAllPopupScreen",
//             attributes: {
//                 propertyValue: "100",
//             }
//         };
    
//         var encodedCompDef = btoa(JSON.stringify(compDefinition));
//         this[NavigationMixin.GenerateUrl]({
//             type: 'standard__webPage',
//             attributes: {
//                 url: '/one/one.app#' + encodedCompDef
//             }
//         }).then(generatedUrl => {
//             window.open(generatedUrl,  "_blank");
//         }); 
//     }
//     else if(event.detail.action.name==='email'){
//         var compDefinition = {
//             componentDef: "c:viewAll",
//             attributes: {
//                 propertyValue: "100",
//             }
//         };
    
//         var encodedCompDef = btoa(JSON.stringify(compDefinition));
//         this[NavigationMixin.GenerateUrl]({
//             type: 'standard__webPage',
//             attributes: {
//                 url: '/one/one.app#' + encodedCompDef
//             }
//         }).then(generatedUrl => {
//             window.open(generatedUrl,  "_blank");
//         }); 
//     }
//     else if(event.detail.action.name==='download'){
//         const objChild = this.template.querySelector('c-new-Contact-Popup');
//         objChild.openModal();
//     }else if(event.detail.action.name==='connections'){
//         const objChild = this.template.querySelector('c-connections-Popup');
//         objChild.openModal();
//     }
//    }

   //This fuction used for styling
//    j
valuesorting = 'Stage';
get optionsforsorting() {
    return [
        { label: 'Stage', value: 'Stage' },
        { label: 'Date', value: 'Date' },
    ];
}
handleChangesorting(event) {
    this.value = event.detail.value;
}
   renderedCallback() {
    const style = document.createElement('style');
    style.innerText = `.tabhead span.slds-truncate {
        display:block !important;
    }
    .dealTable .slds-truncate{
        padding-right: 0.5rem !important;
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
    .text_trucate_css lightning-base-formatted-text{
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
    .bg-color-blue .slds-icon {
        fill: #fff;
    }
    .addMinus .slds-icon{
        fill: #0176d3;
    }
    .truncate_text_themes .slds-truncate{
        padding-right: 14px;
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
    .sortedbycss .slds-listbox__option-icon{
        display:none;
    }
    .fund_name .slds-input[readonly]:focus{
        box-shadow:none;
    }
    // .shadowremovedatatable span.slds-row-number.slds-text-body_small.slds-text-color_weak {
    //     display: none;
    // }
    /* // .fund_column tr th:first-child{
    //     display:none;
    // }
    // .fund_column tr td:first-child{
    //     display:none;
    // } */
   
    @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
        .slds-table_header-fixed_container.slds-scrollable_x{
            overflow-x: hidden;
        }
        
    }`;
    this.template.querySelector('.main-Container-fund')?.appendChild(style);
    
    
    let datatableHeader = document.createElement('style');
    let iconColor = document.createElement('style');
    let cardHeadingColor = document.createElement('style');
    let DealDataTableBox = document.createElement('style');
    // let cardFooter = document.createElement('style');
    let tableRowHeight = document.createElement('style');
    // let tableHeaderColumnCenter = document.createElement('style');
    let tableHeaderColumnCenterReference = document.createElement('style');
    let buttonGroup = document.createElement('style');
    let buttonGroupz = document.createElement('style');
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
    // }`;

    showUnderlineTableCell.innerText = '.dealDataTable table tr th .slds-button:hover {text-decoration: underline !important}';
    // addBtn.innerText = `.cls_butonSize1 .slds-button{white-space: nowrap !important; padding: 0px 10px 2px !important;}
    //     .cls_butonSize1 lightning-primitive-icon{
    //         display:flex;
    //     }`;

    // borderNone.innerText = `.cur_point_div .slds-card{    
    //         -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
    //         box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
    //     }`;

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

    tableBckNone.innerText = `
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

    rowBackgrounHover.innerText = `.contactDataTableA .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .contactDataTableA .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
        background: none !important;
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
            background: #787878;
            color: #fff;
        }`;

    removeFocusCell.innerText = `.slds-table .slds-button:active{
            background:none !important;}`;   
    
    showTootil_hide_slds_truncate.innerText = '.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate {display: none}';
    
    datatableHeader.innerText = `.slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}
    ds-has-focus.slds-is-resizable .slds-th__action, .slds-has-focus.slds-is-resizable .slds-th__action:focus, .slds-has-focus.slds-is-resizable .slds-th__action:hover, .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover, .slds-is-resizable .slds-th__action:focus, .slds-is-resizable .slds-th__action:focus:hover{box-shadow:none !important;background:none !important}
    .slds-button:focus {box-shadow:none !important;}`;

    iconColor.innerText = '.contactDataTableA td .slds-icon, .tabDataTable .slds-icon{fill: #0070D2}';   

    cardHeadingColor.innerText = '.slds-card__body .slds-text-align_left{fill: #0070D2}';

    DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{ height:41px;}';

    // cardFooter.innerText = '.slds-card__footer p{font-size: 14px; color: #006DCC}';

    // tableHeaderColumnCenter.innerText = '.contactDataTableA .slds-grid_vertical-align-center, .tabDataTable .slds-grid_vertical-align-center{display: flex; align-items: center; justify-content: center;}';

    tableHeaderColumnCenterReference.innerText = `.slds-grid_vertical-align-center{display: flex;justify-content: center;}`;

    // this.template.querySelector('.addMinus').appendChild(addMinusBtns);
    // this.template.querySelector('lightning-button').appendChild(addBtn);
    this.template.querySelector('lightning-datatable').appendChild(showUnderlineTableCell);
    this.template.querySelector('lightning-datatable').appendChild(tableBckNone);     
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroup);
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroupz);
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
// nikita
}