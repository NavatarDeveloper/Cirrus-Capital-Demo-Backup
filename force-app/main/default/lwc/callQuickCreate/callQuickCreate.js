import { api, LightningElement, track } from 'lwc';
const columns = [
    { label: 'Name',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];

export default class CallQuickCreate extends LightningElement {
    expandIcon = true;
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
    @track closefirsttask = true;
    @track islistvisible = false;
    // @track currentDate;
    selectedItems = [];
    isPills = true;
    value = '';
    finalOption = [];
    isAssign='Robert Lozano';
    @track Item = false;
    @track options =  [
        {
            value: 'Completed',
            label: 'Completed',
            isSelected : true,
            iconName : "standard:account"
        },
            {
                value: 'Account',
                label: 'Account',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Business',
                label: 'Business',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Counters',
                label: 'Counters',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Development',
                label: 'Development',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Industry',
                label: 'Industry',
                isSelected : false,
                iconName : "standard:account"
            },
          
        ];
   
   /* file upload*/
    get acceptedFormats() {
        return ['.pdf', '.png'];
    }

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
    @track isModalOpen = false;
    @track isDiscoverOpen = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    isFollowup=false;
    itemCount='6';
    subject='';
    // notesValue='';
    // notesValue='';
    columns = columns;
    dateval;
    tempOptions = []
    
    connectedCallback(){
        this.isModalOpen=true;
        // this.currentDate = new Date().toISOString();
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

    closeModal() {
        // to close modal set isModalOpen tarck value as false
        // this.isModalOpen = false;
        // this.isDiscoverOpen = false;
        // this.isDiscoverOpen3 = false;
      
        // let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
        this.dispatchEvent(new CustomEvent('closemodal'))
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
    // closeModal() {
    //     // to close modal set isModalOpen tarck value as false
    //     this.isModalOpen = false;
    //     this.isDiscoverOpen = false;
    //     // let sectmodal = this.template.querySelector(".slds-modal");
    //     //     let bodyClose = sectmodal.closest('body');
    //     //     bodyClose.style.overflow = "auto";
    //     //     console.log(bodyClose,'bodyClose');
    // }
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
    renderedCallback() {
        const style = document.createElement('style');
        style.innerText = ` .slds-rich-text-editor__toolbar{
            display:none !important;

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
        .advance-font span.slds-accordion__summary-content {
            font-size: 12px;
            padding-top: 5px;
        }
        .advance-font svg.slds-accordion__summary-action-icon.slds-button__icon.slds-button__icon_left.slds-icon.slds-icon-text-default.slds-icon_x-small{
            width: 11px;
            height: 11px;
        }
        `;
        try {
            this.template.querySelector('.mainContainer').appendChild(style);
        } catch (err) {
            console.log(err)
        }
}
}