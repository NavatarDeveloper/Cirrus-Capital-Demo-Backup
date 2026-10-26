import { api, LightningElement, track,wire} from 'lwc';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import { NavigationMixin, CurrentPageReference } from 'lightning/navigation';
const columns = [
    { label: 'Name',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];

export default class ViewCallPopup extends LightningElement {
    @api tag1;//Added by LK on 2024-02-26 for M&A Urgent Demo Task
    @api tag2;//Added by LK on 2024-02-26 for M&A Urgent Demo Task
    @api tag3;//Added by LK on 2024-02-28 for M&A Urgent Demo Task
    @api tag4;//Added by LK on 2024-02-28 for M&A Urgent Demo Task
    @api displayPrefilledData;//Added by LK on 2024-02-26 for M&A Urgent Demo Tasks
    @api objectName;
    @track closefirsttask = true;
    @track islistvisible = false;

    @track currentTagString = '';
    @track isStillAt = false;
    @track lstResult = [];
    // @track currentDate;
    selectedItems = [];
    isPills = true;
    value = '';
    commentStr='';
    finalOption = [];
    isAssign='Robert Lozano';
    @track Item = false;
    @track options =  [
        {
            value: 'Polyzen',
            label: 'Company',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Disruptel',
            label: 'Company',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Talkdesk',
            label: 'Company',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Senture',
            label: 'Company',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Spinitar',
            label: 'Company',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Houlihan Lokey',
            label: 'Intermediary',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Piper Sandler',
            label: 'Intermediary',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'William Blair & Company',
            label: 'Intermediary',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'D. A. Davidson',
            label: 'Intermediary',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Deutche Bank',
            label: 'Intermediary',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Peter Walter',
            label: 'Contact',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Mark Fisher',
            label: 'Contact',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'David Kindred',
            label: 'Contact',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Darryl Santos',
            label: 'Contact',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Erin Gruber',
            label: 'Contact',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Steven Malone',
            label: 'Contact',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Project Screens',
            label: 'Deal',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Screens',
            label: 'Deal',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Morada',
            label: 'Deal',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Cue',
            label: 'Deal',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Pearl',
            label: 'Deal',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Radial',
            label: 'Deal',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'BPO Services',
            label: 'Theme',
            isSelected : false,
            iconName : "custom:custom20"
        },
        {
            value: 'Customer Experience (AI)',
            label: 'Theme',
            isSelected : false,
            iconName : "custom:custom20"
        },
        {
            value: 'Legal Process Outsourcing (LPO)',
            label: 'Theme',
            isSelected : false,
            iconName : "custom:custom20"
        },
        {
            value: 'Procurement/Group Purchasing Organizations (GPO)',
            label: 'Theme',
            isSelected : false,
            iconName : "custom:custom20"
        }
          
        ];
   
//    /* file upload*/
//     get acceptedFormats() {
//         return ['.pdf', '.png'];
//     }

    handleUploadFinished(event) {
        // Get the list of uploaded files
        const uploadedFiles = event.detail.files;
    }
     /* file upload*/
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
    @api isModalOpen = false;//Changed From track to api by Harshwardhan Singh karki on 23 jan,2023
    @track isDiscoverOpen = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    @api modalHeader = '';
    @track headerIcon = '';
    @api taskType;//Added by Harshwardhan To pass 'Call' Or 'Task' tasktype from LogACallAura component to change header..
    isFollowup=false;
    itemCount='6';
    subject='';
    // notesValue='';
    // notesValue='';
    columns = columns;
    dateval;
    tempOptions = []
    connectedCallback(){
        //Added by LK on 2024-02-26 for M&A Urgent Demo Task
        if(this.tag1){
            this.allTaggedRecords.push({Name:this.tag1, Id:this.tag1, iconName:'custom:custom47', objectName : 'Deal',isUser:true});
        }
        if(this.tag2){
            this.allTaggedRecords.push({Name:this.tag2, Id:this.tag2, iconName:'standard:account', objectName : 'Account',isUser:true});
        }
        if(this.tag3){
            this.allTaggedRecords.push({Name:this.tag3, Id:this.tag3, iconName:'custom:custom66', objectName : 'Theme',isUser:true});
        }
        if(this.tag4){
            this.allTaggedRecords.push({Name:this.tag4, Id:this.tag4, iconName:'custom:custom62', objectName : 'Target',isUser:true});
        }
        //alert('Inside viewCallPopup: '+this.objectName+this.isUtilityBar);
        if(this.isUtilityBar)
            this.openModal();
        // this.currentDate = new Date().toISOString();
        if(this.objectName == 'Event' || this.objectName == 'Meeting'){
            this.modalHeader = 'Event';
            this.headerIcon = 'utility:event';
            this.objectName = 'Event';
        }
        if(this.objectName == 'Task' ){
            this.modalHeader = 'Task';
            this.headerIcon = 'utility:task';
        }
        if((this.objectName == 'Task' && this.taskType == "Call") || (this.objectName === 'Call')){
            this.modalHeader = 'Call Notes';
            this.headerIcon = 'utility:call';
            this.objectName = 'Task';
        }
        this.tempOptions = this.options;
        this.finalOption =  [...this.tempOptions]
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
        }
        else{

        }

        // this.dateval = new Date().toISOString().substring(0, 10);
        // alert(this.dateval);
    }

    get dateValue(){
        if(this.dateval == undefined)
        {
          this.dateval = new Date().toISOString().substring(0, 10);
        }
        return this.dateval;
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
            Deals: 'Madelyn Passaquindici  ',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:2,
            Deals: 'Madelyn Passaquindici ',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:3,
            Deals: 'Madelyn Passaquindici ',
            name: 'Contact',
            dynamicIcon: 'standard:user',
        },
        {
            id:4,
            Deals: 'Madelyn Passaquindici ',
            name: 'Company',
            dynamicIcon: 'standard:user',
        },
        {
            id:5,
            Deals: 'Madelyn Passaquindici  ',
            name: 'Contact',
            dynamicIcon: 'standard:account',
        },
        {
            id:6,
            Deals: 'Madelyn Passaquindici ',
            name: 'Contact',
            dynamicIcon: 'standard:user',
        },
    ];
    selectedRows=[1,2,3,4,5,6];
    //Commented By Harshwardhan Karki for taskType passing through Aura Component as taskType was getting undefined in this block here whose value should come from LogACallAura component
	/*@wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if(currentPageReference && currentPageReference.state!='undefined'){
            this.taskType=currentPageReference.state.c__taskType;
            this.isUtilityBar=currentPageReference.state.c__isUtilityBar;
        }
    }*/
    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    @api
    openModal(recordsID) {
        // to open modal set isModalOpen tarck value as true
        this.recordId=recordsID;
        this.isModalOpen = true;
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
    }
    closeModal() {
        window.history.back();
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
        this.isDiscoverOpen = false;
        if(this.isUtilityBar){
            window.history.back();
            return;
        }
        // let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
    }
    handleSave() {
        this.isModalOpen = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
        this.isDiscoverOpen = true;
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
    // activeSectionMessage = '';
    // isDVisible = false;
    // handleToggleSection(event) {
    //     this.activeSectionMessage =
    //         'Open section name:  ' + event.detail.openSections;
    // }

    // handleToggleSectionD() {
    //     this.isDVisible = !this.isDVisible;
    //     if(!this.isDVisible)
    //     {
    //         this.isFollowup=false;
    //     }
    // }
    // handleSetActiveSectionC() {
    //     const accordion = this.template.querySelector('.example-accordion');

    //     accordion.activeSectionName = 'C';
        
    // }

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
   
    showDropDown(){
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
       // sldsIsOpenClass.classList.add("slds-is-open");
        
        const dropDown = this.template.querySelector('[data-id="listbox-id-1"]');
        const inputField = this.template.querySelector('[data-id="combobox-id-1"]');

            document.getElementById('combobox-id-1-730').onclick = function() {
                alert('div');
            };

    }
    activeSections = ['Task'];
    hideDropDown(){
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
        sldsIsOpenClass.classList.remove("slds-is-open");
        
    }
    // UI-fix to handle scroll on drop down and calendar - jagriti//
    tobottom(){
        window.setTimeout(()=>{
            this.template.querySelector('.slds-modal__content').scrollTop=10000;
        }, 100)       						 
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

    notesValue='';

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
        //this.notesValue='File Content populated here';//commented by tushant 28-12-2022
        this.notesValue='Meeting with Tiago Brown Christine and I met with Tiago at their office in New York City. This was out first in-person meeting with Tiago – we have been in touch with him for the past couple of years, mainly through email.Taskdesk is an interesting company. It is trying to be a disrupter in an industry that typically has been very conservative about adopting any new technology. Our takeaway was that, in order to make any headway, they will need to get a flagship customer in 2023. Otherwise, they run the risk of running out of cash.Tiago has done quite well taking the company to its current state. While he gave no indication about raising capital, Christine and I felt that we need to figure out a way to stay close to him. I will try to set up another meeting towards the end of Q1. In addition, we should add Taskdesk to our active watchlist and keep tabs on any news / developments';//add by tushant set new notes value 28-12-2022
        this.isImportNote=false;
        this.isModalOpen=true;
    }



    recordData=[
        {"objectName":null,"Name":"Polyzen","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
        {"objectName":null,"Name":"Disruptel","isUser":true,"Id":"001DN000002RwupYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Talkdesk","isUser":true,"Id":"001DN000002RwumYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Senture","isUser":true,"Id":"001DN000002RwulYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Spinitar","isUser":true,"Id":"001DN000002RwukYAC","iconName":"standard:account"},
        {"objectName":null,"Name":"Houlihan Lokey","isUser":true,"Id":"001DN000002RwuQYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"Piper Sandler","isUser":true,"Id":"001DN000002RwuLYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"William Blair & Company","isUser":true,"Id":"001DN000002RwuGYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"D. A. Davidson","isUser":true,"Id":"001DN000002RwuCYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"Deutche Bank","isUser":true,"Id":"001DN000002RwuBYAS","iconName":"standard:account"},
        {"objectName":null,"Name":"Peter Walter","isUser":true,"Id":"001DN000002Rwu7YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Mark Fisher","isUser":true,"Id":"001DN000002Rwu6YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"David Kindred","isUser":true,"Id":"001DN000002RwsAYAS","iconName":"standard:contact"},
        {"objectName":null,"Name":"Darryl Santos","isUser":true,"Id":"001DN000002Rws5YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Erin Gruber","isUser":true,"Id":"001DN000002Rws0YAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Steven Malone","isUser":null,"Id":"001DN000002RunfYAC","iconName":"standard:contact"},
        {"objectName":null,"Name":"Project Screens","isUser":null,"Id":"001DN000002RufqYAC","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Morada","isUser":null,"Id":"003DN000001n6UrYAI","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Cue","isUser":null,"Id":"a0qDN0000004CGuYAM","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Pearl","isUser":null,"Id":"a0qDN0000004CGkYAM","iconName":"custom:custom47"},
        {"objectName":null,"Name":"Project Radial","isUser":null,"Id":"a0qDN0000004CDYYA2","iconName":"custom:custom47"},
        {"objectName":null,"Name":"BPO Services","isUser":null,"Id":"a0qDN0000004CDdYAM","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Customer Experience (AI)","isUser":null,"Id":"a0qDN0000004CCpYAM","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Legal Process Outsourcing (LPO)","isUser":null,"Id":"a0qDN0000004CCkYAM","iconName":"custom:custom20"},
        {"objectName":null,"Name":"Procurement/Group Purchasing Organizations (GPO)","isUser":null,"Id":"a0BDN0000009IoF2AU","iconName":"custom:custom20"},
         ];

    test(event) {
        
        this.key = event.key;
        this.keyCode = event.keyCode;
        this.textIndex = 0;
        if (event.key == "@") {
            this.currentTagString = '';
        }
        if (event.keyCode == 32) {
            this.currentTagString = '';
            this.isStillAt = false;
            this.template.querySelector('.hover').style.display = 'none';
            this.lstResult = [];
        }
        // check pressed key.
        if (event.key == "@" || this.isStillAt) {

            this.currentTagString = typeof this.currentTagString === 'undefined' ? '' : this.currentTagString;
            this.isStillAt = true;


            // allow only char and number values
            if (event.keyCode >= 65 && event.keyCode <= 90 || event.keyCode >= 97 && event.keyCode <= 122 || (event.keyCode >= 48 && event.keyCode <= 57 && event.key != "@")) {  //|| event.keyCode >= 96 && event.keyCode <= 111 || event.keyCode >= 186 && event.keyCode <= 222
                this.currentTagString = this.currentTagString + event.key;
                this.handleSearchRecordAfterAt();
                let val = event.target.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '');
                for (let i = 0; i < val.length; i++) {
                    if (val[i] == '@') {
                        if (this.prevVal.charAt(i) != '@') {
                            this.textIndex = i
                            break
                        }
                    }
                }

                this.update(event.target, this, this.textIndex);
            }
            // remove char on press of backspace
            if (event.keyCode == 8) {
                this.currentTagString = this.currentTagString.length > 0 ? this.currentTagString.substring(0, this.currentTagString.length - 1) : '';
                this.handleSearchRecordAfterAt();
                if (this.currentTagString == '' && !this.commentStr.includes('@')) {
                    this.isStillAt = false;
                    this.lstResult = [];
                    let hover = this.template.querySelector('.hover');
                    hover.style.display = 'none';
                }
            }
        } else {
            this.template.querySelector('.hover').style.display = 'none';
        }


        if (event.keyCode == 8 || event.keyCode == 32) {
            this.template.querySelector('.hover').style.display = 'none'
            this.handleSearchRecordAfterAt();
            if (this.currentTagString == '' && !this.commentStr.includes('@')) {
                this.isStillAt = false;
                this.lstResult = [];
                let hover = this.template.querySelector('.hover');
                hover.style.display = 'none';
            }
        }
        this.prevVal = event.target.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '');
    }
    handleChangeNotes(event) {
        this.commentStr = event.target.value;
    }

     // seach records based on string after @
     handleSearchRecordAfterAt(){
        if(this.currentTagString.length > 1){
            this.lstResult =[
                {"objectName":null,"Name":"Polyzen","isUser":true,"Id":"001DN000002S0GEYA0","iconName":"standard:account"},
                {"objectName":null,"Name":"Disruptel","isUser":true,"Id":"001DN000002RwupYAC","iconName":"standard:account"},
                {"objectName":null,"Name":"Talkdesk","isUser":true,"Id":"001DN000002RwumYAC","iconName":"standard:account"},
                {"objectName":null,"Name":"Senture","isUser":true,"Id":"001DN000002RwulYAC","iconName":"standard:account"},
                {"objectName":null,"Name":"Spinitar","isUser":true,"Id":"001DN000002RwukYAC","iconName":"standard:account"},
                {"objectName":null,"Name":"Houlihan Lokey","isUser":true,"Id":"001DN000002RwuQYAS","iconName":"standard:account"},
                {"objectName":null,"Name":"Piper Sandler","isUser":true,"Id":"001DN000002RwuLYAS","iconName":"standard:account"},
                {"objectName":null,"Name":"William Blair & Company","isUser":true,"Id":"001DN000002RwuGYAS","iconName":"standard:account"},
                {"objectName":null,"Name":"D. A. Davidson","isUser":true,"Id":"001DN000002RwuCYAS","iconName":"standard:account"},
                {"objectName":null,"Name":"Deutche Bank","isUser":true,"Id":"001DN000002RwuBYAS","iconName":"standard:account"},
                {"objectName":null,"Name":"Peter Walter","isUser":true,"Id":"001DN000002Rwu7YAC","iconName":"standard:contact"},
                {"objectName":null,"Name":"Mark Fisher","isUser":true,"Id":"001DN000002Rwu6YAC","iconName":"standard:contact"},
                {"objectName":null,"Name":"David Kindred","isUser":true,"Id":"001DN000002RwsAYAS","iconName":"standard:contact"},
                {"objectName":null,"Name":"Darryl Santos","isUser":true,"Id":"001DN000002Rws5YAC","iconName":"standard:contact"},
                {"objectName":null,"Name":"Erin Gruber","isUser":true,"Id":"001DN000002Rws0YAC","iconName":"standard:contact"},
                {"objectName":null,"Name":"Steven Malone","isUser":null,"Id":"001DN000002RunfYAC","iconName":"standard:contact"},
                {"objectName":null,"Name":"Project Screens","isUser":null,"Id":"001DN000002RufqYAC","iconName":"custom:custom47"},
                {"objectName":null,"Name":"Project Morada","isUser":null,"Id":"003DN000001n6UrYAI","iconName":"custom:custom47"},
                {"objectName":null,"Name":"Project Cue","isUser":null,"Id":"a0qDN0000004CGuYAM","iconName":"custom:custom47"},
                {"objectName":null,"Name":"Project Pearl","isUser":null,"Id":"a0qDN0000004CGkYAM","iconName":"custom:custom47"},
                {"objectName":null,"Name":"Project Radial","isUser":null,"Id":"a0qDN0000004CDYYA2","iconName":"custom:custom47"},
                {"objectName":null,"Name":"BPO Services","isUser":null,"Id":"a0qDN0000004CDdYAM","iconName":"custom:custom20"},
                {"objectName":null,"Name":"Customer Experience (AI)","isUser":null,"Id":"a0qDN0000004CCpYAM","iconName":"custom:custom20"},
                {"objectName":null,"Name":"Legal Process Outsourcing (LPO)","isUser":null,"Id":"a0qDN0000004CCkYAM","iconName":"custom:custom20"},
                {"objectName":null,"Name":"Procurement/Group Purchasing Organizations (GPO)","isUser":null,"Id":"a0BDN0000009IoF2AU","iconName":"custom:custom20"},
                 ];
            let hover = this.template.querySelector('.hover');
            hover.style.display = 'block';
        }else{
            this.lstResult = [];
        }
    }


    @track key;
    @track keyCode;
    test1(event) {
        if (event.key == '@') {
            setTimeout(() => {
                // this.update(event.target,this,this.textIndex)
            }, 100)
        }
        else {
            if (event.target.keyCode) {
                this.template.querySelector('.hover').style.display = 'none';
            } else {
                this.test2(event.target, this, this.textIndex);
            }

        }
    }
    test2(param1, param2, param3) {
        setTimeout(() => {
            if (this.keyCode == 32) {
                this.currentTagString = '';
                this.isStillAt = false;
                this.template.querySelector('.hover').style.display = 'none';
                this.lstResult = [];
            }
            else if (this.key == 2 || this.keyCode == 50) {
                //this.update(param1,param2,param3);
                this.isStillAt = true;
            }

            this.key = '';
            this.keyCode = ''
        }, 500)
    }

    update(element, parentThis, index) {
        (function () {
            var properties = [
                'direction',
                'boxSizing',
                'width',
                'height',
                'overflowX',
                'overflowY',
                'borderTopWidth',
                'borderRightWidth',
                'borderBottomWidth',
                'borderLeftWidth',
                'borderStyle',
                'paddingTop',
                'paddingRight',
                'paddingBottom',
                'paddingLeft',
                'fontStyle',
                'fontVariant',
                'fontWeight',
                'fontStretch',
                'fontSize',
                'fontSizeAdjust',
                'lineHeight',
                'fontFamily',
                'textAlign',
                'textTransform',
                'textIndent',
                'textDecoration',
                'letterSpacing',
                'wordSpacing',
                'tabSize',
                'MozTabSize'
            ];

            var isBrowser = (typeof window !== 'undefined');
            var isFirefox = (isBrowser && window.mozInnerScreenX != null);

            function getCaretCoordinates(element, position, options) {
                if (!isBrowser) {
                    throw new Error('textarea-caret-position#getCaretCoordinates should only be called in a browser');
                }

                var debug = options && options.debug || false;
                if (debug) {
                    var el = parentThis.template.querySelector('#input-textarea-caret-position-mirror-div');
                    if (el) el.parentNode.removeChild(el);
                }
                var div = document.createElement('div');
                div.id = 'input-textarea-caret-position-mirror-div';
                document.body.appendChild(div);

                var style = div.style;
                var computed = window.getComputedStyle ? window.getComputedStyle(element) : element.currentStyle;
                var isInput = element.nodeName === 'INPUT';
                style.whiteSpace = 'pre-wrap';
                if (!isInput)
                    style.wordWrap = 'break-word';
                style.position = 'absolute';
                if (!debug)
                    style.visibility = 'hidden';
                properties.forEach(function (prop) {
                    if (isInput && prop === 'lineHeight') {
                        if (computed.boxSizing === "border-box") {
                            var height = parseInt(computed.height);
                            var outerHeight =
                                parseInt(computed.paddingTop) +
                                parseInt(computed.paddingBottom) +
                                parseInt(computed.borderTopWidth) +
                                parseInt(computed.borderBottomWidth);
                            var targetHeight = outerHeight + parseInt(computed.lineHeight);
                            if (height > targetHeight) {
                                style.lineHeight = height - outerHeight + "px";
                            } else if (height === targetHeight) {
                                style.lineHeight = computed.lineHeight;
                            } else {
                                style.lineHeight = 0;
                            }
                        } else {
                            style.lineHeight = computed.height;
                        }
                    } else {
                        style[prop] = computed[prop];
                    }
                });

                if (isFirefox) {
                    if (element.scrollHeight > parseInt(computed.height))
                        style.overflowY = 'scroll';
                } else {
                    style.overflow = 'hidden';
                }
                div.textContent = element.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '').substring(0, position);
                if (isInput)
                    div.textContent = div.textContent.replace(/\s/g, '\u00a0');
                var span = document.createElement('span');
                span.textContent = element.value.replace(/<p><br><\/p>/g, "\n").replace(/<p>/g, "\n").replace(/<\/p>/g, "").replace(/<br>/g, "\n").replace(/<[^>]*>/g, '').substring(position) || '.';
                div.appendChild(span);

                var coordinates = {
                    top: span.offsetTop + parseInt(computed['borderTopWidth']),
                    left: span.offsetLeft + parseInt(computed['borderLeftWidth']),
                    height: parseInt(computed['lineHeight'])
                };

                if (debug) {
                    span.style.backgroundColor = '#aaa';
                } else {
                    document.body.removeChild(div);
                }

                return coordinates;
            }

            if (typeof module != 'undefined' && typeof module.exports != 'undefined') {
                module.exports = getCaretCoordinates;
            } else if (isBrowser) {
                window.getCaretCoordinates = getCaretCoordinates;
            }

        }());
        var coordinates = getCaretCoordinates(element, index != 0 ? index : undefined, { debug: false });
        let hover = parentThis.template.querySelector('.hover');
        //hover.style.display = 'block'
        if (Number(coordinates.top) > 240) {
            hover.style.top = "265px"
            hover.style.zIndex = 1
        }
        else
            hover.style.top = Number(coordinates.top) + 40 + "px"
        hover.style.left = Number(coordinates.left) + 46 + "px"
        hover.style.zIndex = 1
    }
    selectedRecord=[];
    handelSelectedRecord(event){
        var objId = event.target.getAttribute('data-recid'); // get selected record Id 
        this.selectedRecord = this.lstResult.find(data => data.Id === objId); // find selected record from list 

        // replace name with <a> tag
     //   this.commentStr = this.commentStr.replace(new RegExp('@'+this.currentTagString ,'i'), '<a href="https://' +window.location.host+'/'+this.selectedRecord.Id+'" rel="noopener noreferrer" target="_blank">'+this.selectedRecord.Name + '</a>');
        this.commentStr = this.commentStr.replace(new RegExp('@'+this.currentTagString ,'i'), this.selectedRecord.Name);
        
        //empty suggestion list and string
        this.lstResult = [];
        this.currentTagString = '';

        this.handleAddTaggedRecord(this.selectedRecord);
        this.atTaggedRecords.push({Name:this.selectedRecord.Name, Id:objId, iconName:this.selectedRecord.iconName});

        this.commentStr = this.commentStr + ' ';
        const inputBox = this.template.querySelector('textarea');
        inputBox.value = this.commentStr;
        
        inputBox.focus();
        const index = this.commentStr.indexOf(this.selectedRecord.Name) + this.selectedRecord.Name.length;
        inputBox.setSelectionRange(index, index);
        
        this.isStillAt = false;
        let hover = this.template.querySelector('.hover');
        hover.style.display = 'none';
    }
    atTaggedRecords=[];
    @track allTaggedRecords=[];
    // add selected record to tagged list
    handleAddTaggedRecord(selectedRecord){
        let idAdded = false;
        for(let i = 0; i < this.allTaggedRecords.length; i++){
            if(selectedRecord.Id == this.allTaggedRecords[i].Id){
                idAdded = true; break;
            }
        }
        if(!idAdded){
            this.allTaggedRecords.push({Name:selectedRecord.Name, Id:selectedRecord.Id, iconName:selectedRecord.iconName, objectName : selectedRecord.objectName,isUser:selectedRecord.isUser});
            if(selectedRecord.objectName == 'navpeII__Pipeline__c') {
                this.addNewDeals(selectedRecord);
            }
            if(selectedRecord.objectName == 'navpeII__Fundraising__c') {
                this.addNewFundRaising(selectedRecord);
            }
        }
    }
    getCaretTopPoint() {
        const sel = document.getSelection()
        const r = sel.getRangeAt(0)
        let rect
        let r2
        // supposed to be textNode in most cases
        // but div[contenteditable] when empty
        const node = r.startContainer
        const offset = r.startOffset
        if (offset > 0) {
            // new range, don't influence DOM state
            r2 = document.createRange()
            r2.setStart(node, (offset - 1))
            r2.setEnd(node, offset)
            // https://developer.mozilla.org/en-US/docs/Web/API/range.getBoundingClientRect
            // IE9, Safari?(but look good in Safari 8)
            rect = r2.getBoundingClientRect()
            return { left: rect.right, top: rect.top }
        } else if (offset < node.length) {
            r2 = document.createRange()
            // similar but select next on letter
            r2.setStart(node, offset)
            r2.setEnd(node, (offset + 1))
            rect = r2.getBoundingClientRect()
            return { left: rect.left, top: rect.top }
        } else { // textNode has length
            // https://developer.mozilla.org/en-US/docs/Web/API/Element.getBoundingClientRect
            rect = node.getBoundingClientRect()
            const styles = getComputedStyle(node)
            const lineHeight = parseInt(styles.lineHeight)
            const fontSize = parseInt(styles.fontSize)
            // roughly half the whitespace... but not exactly
            const delta = (lineHeight - fontSize) / 2
            return { left: rect.left, top: (rect.top + delta) }
        }
    }




    renderedCallback() {
        const style = document.createElement('style');
        style.innerText = ` .task-box .slds-accordion__section{
            padding: 10px 5px 0px !important;}
        .slds-rich-text-editor__toolbar.slds-shrink-none{display:none !important;}
        }
        .suggest-css .slds-icon_small{
            width: 20px !important;
            height: 20px !important;
        }
        .suggest-css span.slds-media__figure.slds-listbox__option-icon{
            margin-right: 4px !important;
        }
        .pillsHide .slds-pill__remove{
            display: none !important;
        }
        .slds-rich-text-editor__toolbar.slds-shrink-none{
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
        
        .slds-rich-text-editor__toolbar.slds-shrink-none{
            display:none !important;
    
        }
        .slds-rich-text-editor__toolbar.slds-shrink-none {
            display: none;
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
        .seletedtag-datatable .slds-table_bordered tbody td, .slds-table_bordered tbody th, .slds-table--bordered tbody td, .slds-table--bordered tbody th{
            height: 41px !important;
        }
        .seletedtag-datatable .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
            box-shadow: none !important;   
        }
        .seletedtag-datatable td.slds-text-body_regular:hover, .seletedtag-datatable td.slds-text-body_regular:focus, .seletedtag-datatable .slds-table tbody tr.slds-is-selected>td:hover, .slds-table tbody tr.slds-is-selected>th:hover{
            box-shadow: none !important;
        }
        .seletedtag-datatable .slds-table th:focus, .seletedtag-datatable .slds-table th.slds-has-focus, .seletedtag-datatable .slds-table [role=gridcell]:focus, .seletedtag-datatable .slds-table [role=gridcell].slds-has-focus, .seletedtag-datatable .slds-has-focus .slds-th__action{
            box-shadow:none !important;
        }
        .seletedtag-datatable span.slds-th__action, .seletedtag-datatable span.slds-th__action:hover,.seletedtag-datatable span.slds-th__action:focus ,.seletedtag-datatable slds-th__action:focus, .seletedtag-datatable .slds-th__action:hover{
            background-color:#f3f3f3;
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
        .slds-rich-text-editor__toolbar.slds-shrink-none{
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
        .creatrecord_css .slds-radio .slds-form-element__label{
            display: none !important;
        }
        .creatrecord_css .radio_grp .slds-form-element__control{
            display: flex !important;
            justify-content: center;
            gap: 60px;
            padding-left: 1rem;
        }
        .creatrecord_css .slds-dropdown-trigger .slds-dropdown{
            max-height: 192px;
        }
        .creatrecord_css .slds-form-element__label:empty{
            display:none;
        }
        .lookup_css_h .pillwidth lightning-button-icon.slds-pill__remove {
            position: absolute;
            right: 2px;
            top: 0px;
        }`;

        this.template.querySelector('.main-Container')?.appendChild(style);
}
}