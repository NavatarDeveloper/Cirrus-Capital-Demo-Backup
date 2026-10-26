import { api, LightningElement, track } from 'lwc';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';

const columns = [
    { label: 'Name',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];

export default class AddNoteMeetingCallEmailPops extends LightningElement {
    @track closefirsttask = true;
    @track islistvisible = false;
    /* @ save */
    @track isQuickAccountContact = false;
    /* @ save */
    /*add deal*/
    @track isaddContactToDealTeam = false;
    value = 'role';

    get optionsDeal() {
        return [
            { label: 'Legal Counsel', value: 'legalCounsel' },
            { label: 'Sell-side Advisor', value: 'sellsideAdvisor' },
            { label: 'Buy-side Advisor', value: 'buysideAdvisor' },
            { label: 'Company Working Group', value: 'companyWorkingGroup' },
            { label: 'Other Service Provider', value: 'otherServiceProvider' },
        ];
    }
    /*add deal*/
    selectedItems = [];
    isPills = true;
    value = '';
    finalOption = [];
    /* @ save*/
    @track Item = false;

    isQuickAccountContact = false;
    closeQuickAccountContact(){
        this.isQuickAccountContact = false; 
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');
    }

    isAccountPiclist = false;
    isAccountPiclist2 = false;
    isAccountPiclist3 = false;
    isContactLookup = false;
    isContactLookup2 = false;
    isContactLookup3 = false;
    value = '';
    get options() {
        return [
            {label: 'Select Value', value: 'selectValue'},
            { label: 'Record 1', value: 'record1' },
            { label: 'Record 2', value: 'record2' },
            { label: 'Record 3', value: 'record3' },
        ];
    }

    ShowAccountPiclist(event){
        this.isAccountPiclist = true;
        this.isContactLookup = false; 
        event.target.variant="brand";
    }

    value = '';
    get interactionTypeOption() {
        return [
            { label: 'Business Development', value: 'BusinessDevelopment' },
            { label: 'Mandate-Client', value: 'MandateClient' },
            { label: 'Mandate-Buyer', value: 'MandateBuyer' },
            { label: 'Other', value: 'Other' },
        ];
    }

    ShowAccountPiclist2(){
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false; 
    }
    
    ShowAccountPiclist3(){
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false; 
    }

    ShowContactLookup(){
        this.isContactLookup = true; 
        this.isAccountPiclist = false; 
    }

    ShowContactLookup2(){
        this.isContactLookup2 = true; 
        this.isAccountPiclist2 = false; 
    }

    ShowContactLookup3(){
        this.isContactLookup3 = true; 
        this.isAccountPiclist3 = false; 
    }

    handleChecked(){
        this.Item = true;
    }

    handleaAddContactToDealTeam(){
        // const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
        // objChild.openModal();
        this.isQuickAccountContact = false;
        this.isDiscoverOpen = true;
    }
    /*add Deal*/
    addDeal(){
        this.isQuickAccountContact = false;
        this.isModalOpen = false;
        this.isDiscoverOpen = true;
        
    }
    openDiscover(){
        this.isaddContactToDealTeam = false;
        this.isDiscoverOpen = false;
        this.isaddContactToFundraising = true;
        const event = new ShowToastEvent({
            //title: 'Get Help',
            variant: 'success',
            message: 'Interaction successfully saved',
        });
        this.dispatchEvent(event);
    }
    /*add Deal*/
   
     
    handleRadioButton1(event){
      this.value = event.target.value;
      if(this.value == 'radio-1'){
        this.isAccountPiclist = true;
        this.isContactLookup = false;
        this.Item = true;
      }
      else if(this.value == 'radio-2'){
        this.isContactLookup = true;
        this.isAccountPiclist = false;
        this.Item = true;
      }
    } 
       
    handleRadioButton2(event){
      this.value = event.target.value;
      if(this.value == 'radio-3'){
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false;
        this.Item2 = true;        
      }
      else if(this.value == 'radio-4'){
        this.isContactLookup2 = true;
        this.isAccountPiclist2 = false;
        this.Item2 = true; 
      }
    }

    handleRadioButton3(event){
      this.value = event.target.value;
      if(this.value == 'radio-5'){
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false;
        this.Item3 = true; 
      }
      else if(this.value == 'radio-6'){
        this.isContactLookup3 = true;
        this.isAccountPiclist3 = false;
        this.Item3 = true;
      }
    }
    /* @save */
    @track options =  [
            {
                value: 'Polyzen',
                label: 'Polyzen',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Disruptel',
                label: 'Disruptel',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Talkdesk',
                label: 'Talkdesk',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Senture',
                label: 'Senture',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Spinitar',
                label: 'Spinitar',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Houlihan Lokey',
                label: 'Houlihan Lokey',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Piper Sandler',
                label: 'Piper Sandler',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'William Blair & Company',
                label: 'William Blair & Company',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'D. A. Davidson',
                label: 'D. A. Davidson',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Deutche Bank',
                label: 'Deutche Bank',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Peter Walter',
                label: 'Peter Walter',
                isSelected : false,
                iconName : "standard:contact"
            },
            {
                value: 'Mark Fisher',
                label: 'Mark Fisher',
                isSelected : false,
                iconName : "standard:contact"
            },
            {
                value: 'David Kindred',
                label: 'David Kindred',
                isSelected : false,
                iconName : "standard:contact"
            },
            {
                value: 'Darryl Santos',
                label: 'Darryl Santos',
                isSelected : false,
                iconName : "standard:contact"
            },
            {
                value: 'Erin Gruber',
                label: 'Erin Gruber',
                isSelected : false,
                iconName : "standard:contact"
            },
            {
                value: 'Steven Malone',
                label: 'Steven Malone',
                isSelected : false,
                iconName : "standard:contact"
            },
            {
                value: 'Project Screens',
                label: 'Project Screens',
                isSelected : false,
                iconName : "custom:custom47"
            },
            {
                value: 'Project Morada',
                label: 'Project Morada',
                isSelected : false,
                iconName : "custom:custom47"
            },
            {
                value: 'Project Cue',
                label: 'Project Cue',
                isSelected : false,
                iconName : "custom:custom47"
            },
            {
                value: 'Project Pearl',
                label: 'Project Pearl',
                isSelected : false,
                iconName : "custom:custom47"
            },
            {
                value: 'Project Radial',
                label: 'Project Radial',
                isSelected : false,
                iconName : "custom:custom47"
            },
            {
                value: 'ESG – Energy',
                label: 'ESG – Energy',
                isSelected: false,
                iconName: "custom:custom20"
            },
            {
                value: 'Payroll & Benefits Deals - $25 to $100mn',
                label: 'Payroll & Benefits Deals - $25 to $100mn',
                isSelected: false,
                iconName: "custom:custom20"
            },
            {
                value: 'Senture - Early Look',
                label: 'Senture - Early Look',
                isSelected: false,
                iconName: "custom:custom20"
            },
            {
                value: 'Customer Experience (AI)',
                label: 'Customer Experience (AI)',
                isSelected : false,
                iconName : "custom:custom20"
            },
            {
                value: 'Legal Process Outsourcing (LPO)',
                label: 'Legal Process Outsourcing (LPO)',
                isSelected : false,
                iconName : "custom:custom20"
            },
            {
                value: 'Procurement/Group Purchasing Organizations (GPO)',
                label: 'Procurement/Group Purchasing Organizations (GPO)',
                isSelected : false,
                iconName : "custom:custom20"
            },

        ];

    handleKeyUp(event) {        
        this.value = event.target.value;
        let value = event.target.value;
        this.islistvisible = true;
        if (value.length > 1) {
            let arr = this.options.filter(e=> e.value.toLocaleLowerCase().match(value.toLocaleLowerCase()));
            console.log("search item",arr)
            this.finalOption = [...arr]
        }
        else
        {
            this.finalOption = [...this.options]
        }
    }

    itemSelect(event){
        let iselectedItem = event.target.innerHTML;
        console.log(iselectedItem);
        if(this.selectedItems.includes(iselectedItem))
        {

            this.selectedItems = this.selectedItems.filter(item => item !== iselectedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            
        }
        else
        {
            this.selectedItems.push(iselectedItem)
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = true;
                }
            })
        }
        console.log("nik_",JSON.parse(JSON.stringify(this.tempOptions)))
        this.finalOption =  [...this.tempOptions]
        this.islistvisible = false
    }
    handleChange(event){
        setTimeout(()=>{
            this.islistvisible = false;
           this.value ="";
        },200)
        console.log("listvisble@@@@@@@@@@@");
    }
    handleRemoveOnly(event){
        console.log("sss")
        console.log(JSON.parse(JSON.stringify(event)))
        let clickedItem = event.target.getAttribute("data-value")
        console.log(clickedItem)
        this.selectedItems = this.selectedItems.filter(item => item !== clickedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == clickedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            this.finalOption =  [...this.tempOptions]
    }


    @api
    recordId;
    @track isModalOpen = false;
    @track isDiscoverOpen = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    @track isaddContactToFundraising = false;
    isFollowup=false;
    itemCount='6';
    subject='';
    // notesValue='';
    // notesValue='';
    columns = columns;
    tempOptions = []
    connectedCallback(){
        this.tempOptions = this.options;
        this.finalOption =  [...this.tempOptions]
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';        
            
        }
        
        
    }
    showmoreTask(event){
        if(this.moreTask){
            this.closefirsttask = true;
        }
        this.moreTask = true;
    }
    closeMoreTask(){
        this.moreTask = false;
    }
    closefirstTaskmethod(){
        this.closefirsttask = false;
    }

    
    data = [
        {
            id:1,
            Deals: 'Chris Powers',
            name: 'Contact',
            dynamicIcon: 'standard:contact',
        },
        {
            id:2,
            Deals: 'ResultsCX',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:3,
            Deals: 'TLK Group',
            name: 'Company',
            dynamicIcon: 'standard:user',
        },
        {
            id:4,
            Deals: 'USA 800',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:5,
            Deals: 'Senture',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:6,
            Deals: 'Project Screen',
            name: 'Deal',
            dynamicIcon: 'standard:account',
        },
    ];
    selectedRows=[1,2,3,4,5,6];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    datevalAssignTo;
    @api
    openModal(recordsID) {
        // to open modal set isModalOpen tarck value as true

        this.datevalAssignTo='Apr 1, 2023';
        this.recordId=recordsID;
        this.isModalOpen = true;
        this.subject='Discuss BPO Opportunities';
        this.notesValue='Eric Siegert; Chris Powers; Todd Carter';
        
        
        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
        
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
        else if(this.recordId=='0018c00002KHLpBAAX')
        {
            this.datevalAssignTo='2022-08-08';
            
        }
        else if(this.recordId=='0018c00002TNXjcAAH')
        {

        }
        else if(this.recordId=='0038c00002noffhAAA'){
            this.datevalAssignTo='2022-08-08';
        }

        else if(this.recordId=='a0F8c00000jfUxmEAE')
        {
            this.subject='BPO Tech Expert';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
       
    }

    @api
    openModel_CirrusCapital(recordsID){
        this.datevalAssignTo='Apr 1, 2023';
        this.recordId=recordsID;
        this.isModalOpen = true;
        this.subject='Cirrus Capital / TalkDesk Introduction';
        this.notesValue='';
    }

    @api
    openModel_IODraft(recordsID){        
        this.datevalAssignTo='Jan 4, 2023';
        this.recordId=recordsID;
        this.isModalOpen = true;
        this.subject='Review IOI Draft – Project Screen';
        this.myPlaceHolder='Search';
        this.notesValue='';
        this.iconTag1= 'standard:contact';
        this.tag='Erin Gruber';
        this.tag2='Daniel Bitton'
    }
    
    
    @api
    openAddNoteModal(recordsID) {
        // to open modal set isModalOpen tarck value as true

        // this.datevalAssignTo='';
        this.recordId=recordsID;
        this.isModalOpen = true;
        this.subject='EMAIL: Senture';
        this.notesValue='';
        if(this.recordId=='a0F8c00000jfUxmEAE')
        {
            this.subject='';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }

        else if(this.recordId=='0018c00002KHLpBAAX')
        {
            this.datevalAssignTo='Apr 1, 2023';
            this.recordId=recordsID;
            this.isModalOpen = true;
            this.subject='Discuss BPO Opportunities';
            this.notesValue='';
        }
        
        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
        
        
       
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
        this.isDiscoverOpen = false;
        this.isaddContactToDealTeam = false;
        this.isaddContactToFundraising = false;
        this.isaddContactToFundraising = false;
            // let sectmodal = this.template.querySelector(".slds-modal");
            // let bodyClose = sectmodal.closest('body');
            // bodyClose.style.overflow = "auto";
            // console.log(bodyClose,'bodyClose');
    }
    
    handleSave() {
        this.isModalOpen = false;
        this.isaddContactToDealTeam = true;
        // let sectmodal = this.template.querySelector(".slds-modal");

        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
        //     this.isQuickAccountContact = true;  

        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
    }
    isTag = false;
    handleTag() {
        this.isTag = !this.isTag;
    }


    handleCheck(event){
        let i;
        let checkboxes = this.template.querySelectorAll('[data-id="checkbox"]')
        for(i=0; i<checkboxes.length; i++) {
            checkboxes[i].checked = event.target.checked;
            if(event.target.checked){
                checkboxes[i].closest('.clrChange').classList.add('red');
            }else{
                checkboxes[i].closest('.clrChange').classList.remove('red');
            
            }
            
        }
        /*let bgWhite1 = this.template.querySelectorAll('clrChange')
        console.log("bgWhite1",bgWhite1)
        bgWhite1.classList.toggle('red1');
        bgWhite1.forEach((arrayElement, index) => {
            setTimeout(function(){
              console.log(lineItem[index]);
              bgWhite1.classList.toggle('red1');
           }, 0);
          });
       */
    }
   

    handleFollowup(){
        this.isFollowup = !this.isFollowup;
        this.followuptaskremove = true;
    }
    statusValue = 'Completed';
    priorityValue = 'Normal';

    get options() {
        return [
            { label: 'Completed', value: 'Completed' },
        ];
    }

    get priority() {
        return [
            { label: 'High', value: 'High' },
            { label: 'Normal', value: 'Normal' },
            { label: 'Low', value: 'Low' },
        ];
    }
    isAssign='Robert Lozano';
    dateval;
    get dateValue(){
        if(this.dateval == undefined)
        {
          this.dateval = new Date().toISOString().substring(0, 10);
        }
        
        return this.dateval;
    }
    activeSections = ['Task'];
    handleAdvance(){
        // const accordion = this.template.querySelector('.example-accordion2');

        // accordion.activeSectionName = 'Task';
    }
   

    
    showDropDown(){
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
       // sldsIsOpenClass.classList.add("slds-is-open");
        
        const dropDown = this.template.querySelector('[data-id="listbox-id-1"]');
        const inputField = this.template.querySelector('[data-id="combobox-id-1"]');

            document.getElementById('combobox-id-1-730').onclick = function() {
                alert('div');
            };

    }
    alertmsglookup(){
        // alert("Take dropdown UI code from phase1, customlookuplwc, check in Dev Org");
    }
    hideDropDown(){
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
        sldsIsOpenClass.classList.remove("slds-is-open");
        
    }
/* add contact to deal */
clrChange(event){
    let bgWhite = event.target.closest('.clrChange')
    bgWhite.classList.toggle('red');
    
}
handleQuickCreateAccountContact(){
    // const objChild = this.template.querySelector('c-quic-Create-Account-Contact');
    // objChild.openModal();
    this.isModalOpen = false;
    this.isaddContactToDealTeam = true;
    this.isDiscoverOpen = false;
}
// handleaAddContactToDealTeam(){
//     const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
//     objChild.openModal();
//     this.isModalOpen = false;
// }

// UI-fix to handle scroll on drop down and calendar - jagriti//
tobottom(){
    window.setTimeout(()=>{
        this.template.querySelector('.slds-modal__content').scrollTop=10000;
    }, 100)       						 
}

@track inputFiles;

fileSelected(event) {
    this.inputFiles = event.target;
}

get disableImport() {
    return !this.inputFiles || this.inputFiles.files.length === 0;
} 

isImportNote=false;

handleImportNote(){
    this.isImportNote=true;
    this.isModalOpen=false;
}

closeImportModal(){
    this.isImportNote=false;
    this.isModalOpen=true;
    
}


/*expand logic*/
expandIcon = true;
// contarstIcon = false;
expandPopup(event){
    let popModal = this.template.querySelector('.customize');
    if(popModal.classList.contains('slds-modal_large')){
        popModal.classList.remove("slds-modal_large")
        this.expandIcon = true;
    }else{
        popModal.classList.add("slds-modal_large")
        this.expandIcon = false;
    }
    // popModal.classList.toggle("slds-modal_large");
    // if(popModal == "slds-modal_large"){
       
    //     this.expandIcon = false;
    //     console.log("510")
    // }else{
        
    //     this.expandIcon = false;
    //     console.log("5100")
    // }
    // console.log("popModal",popModal);
}


handleUploadFinished(event) {
    // Get the list of uploaded files
    const uploadedFiles = event.detail.files;
    let uploadedFileNames = '';
    for(let i = 0; i < uploadedFiles.length; i++) {
        uploadedFileNames += uploadedFiles[i].name + ', ';
    }
    this.dispatchEvent(
        new ShowToastEvent({
            title: 'Success',
            message: ' Files Imported Successfully',
            variant: 'success',
        }),
    );
    this.notesValue='File Content populated here';
    this.isImportNote=false;
    this.isModalOpen=true;
}


renderedCallback(){
    const style = document.createElement('style');
    style.innerText = `.slds-rich-text-editor__toolbar.slds-shrink-none{
        display:none;
    }
    .slds-file-selector__dropzone{
        padding: 0;
    }
    .slds-file-selector__body{
       max-width: 36px;
       overflow-x: hidden;
       white-space: nowrap;
       max-height: 28px;
       overflow: hidden;
       justify-content: start;
       gap: 15px;
       border: 1px solid #ddd;
    }
    .slds-file-selector__button{
       padding-left:10px;
    }
    .slds-pill__remove{display:none}
    .slds-rich-text-editor__toolbar{
        display:none !important;
    }
    .advance-font span.slds-accordion__summary-content {
        font-size: 12px;
        padding-top: 5px;
    }
    .advance-font svg.slds-accordion__summary-action-icon.slds-button__icon.slds-button__icon_left.slds-icon.slds-icon-text-default.slds-icon_x-small{
        width: 11px;
        height: 11px;
    }
    .detailsAccor .slds-accordion__summary-action{
        padding-left:0px;
    }
    .detailsAccor .slds-accordion__section.slds-is-open{
        background:#f3f3f3;
    }
    .detailsAccor .slds-accordion__summary{
        background:#fff;
    }
    .detailsAccor .slds-pill{
        background: #f3f3f3;
    }
    .seletedtag-datatable .slds-th__action {
        background: #f3f3f3 !important;
        box-shadow: none;
    }
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action,
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
    .seletedtag-datatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
    .seletedtag-datatable .slds-is-resizable .slds-th__action:focus,
    .seletedtag-datatable .slds-is-resizable .slds-th__action:focus:hover,
    .seletedtag-datatable .slds-table th:focus,
    .seletedtag-datatable .slds-table th.slds-has-focus,
    .seletedtag-datatable .slds-table [role="gridcell"]:focus,
    .seletedtag-datatable .slds-table [role="gridcell"].slds-has-focus,
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th,
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        box-shadow: none !important;
    }
    .seletedtag-datatable .slds-th__action:focus,
    .slds-th__action:hover,
    .seletedtag-datatable .slds-table tr:hover {
        box-shadow: none !important;
    }
    .seletedtag-datatable .slds-th__action {
        background: #f3f3f3 !important;
    }
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th {
        background: none !important;
    }
    .seletedtag-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        background: none !important;
    }
    .seletedtag-datatable .slds-button:focus {
        box-shadow: none;
    }
    .seletedtag-datatable .slds-button:active {
        border: none;
    }
    .slds-table tbody tr {
        height: 40px !important;
    }
    .label_empty .slds-form-element__label:empty{
        display: none;
    }
    @media only screen and (min-width: 91em) and (max-width: 120em) { 
        .picklist-ht .slds-dropdown-trigger_click.slds-is-open .slds-dropdown, .slds-dropdown-trigger--click.slds-is-open .slds-dropdown{
            max-height: 228px !important;
            overflow-y: auto;
    }}
    .picklist-ht:last-child .slds-dropdown-trigger_click.slds-is-open:last-child .slds-dropdown:last-child, .slds-dropdown-trigger--click.slds-is-open:last-child .slds-dropdown:last-child{
        max-height: 152px;
        overflow-y: auto;
    }
    .picklist-ht .slds-dropdown-trigger_click.slds-is-open .slds-dropdown, .slds-dropdown-trigger--click.slds-is-open .slds-dropdown{
        max-height: 152px;
        overflow-y: auto;
    }
    `;
        this.template.querySelector('.main-Container-addnotemeetingemailcall')?.appendChild(style);
}
// jagriti : 10nov : 9pm
}