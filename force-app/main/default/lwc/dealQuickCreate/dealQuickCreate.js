import { api, LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
// const columns = [
//     { label: 'Type',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
// ];
// const columnsContact = [
//     { label: 'Name', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
//     // { label: 'Role', fieldName: 'role', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ' } },
    
// ];


export default class AccountQuickCreate extends LightningElement {
    @track closefirsttask = true;
    @track islistvisible = false;
    
    selectedItems = [];
    isPills = true;
    value = 'Company Working Group';
    finalOption = [];

    @api objName;
    @api iconName;
    @api filter = '';
    @api searchPlaceholder='Search';
    @track selectedName;
    // @track records;
   
    @track blurTimeout;
    searchTerm;
    //css
    @track boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus';
    @track inputClass = '';
    
    handleClick() {
        this.searchTerm = '';
        this.inputClass = 'slds-has-focus';
        this.boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus slds-is-open';
    }

    onBlur() {
        this.blurTimeout = setTimeout(() =>  {this.boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus'}, 100);
    }

    onSelect(event) {
        let selectedId = event.currentTarget.dataset.id;
        let selectedName = event.currentTarget.dataset.name;
        const valueSelectedEvent = new CustomEvent('lookupselected', {detail:  selectedId });
        this.dispatchEvent(valueSelectedEvent);
       
        this.selectedName = selectedName;
        if(this.blurTimeout) {
            clearTimeout(this.blurTimeout);
        }
        this.boxClass = 'slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus';
    }
    alertmsglookup(){
        alert("Take dropdown UI code from phase1, from customlookuplwc,check in Dev Org");
    }
    onChange(event) {
        this.searchTerm = event.target.value;
    }
    value = 'inProgress';

    get options() {
        return [
            { label: 'New', value: 'new' },
            { label: 'In Progress', value: 'inProgress' },
            { label: 'Finished', value: 'finished' },
        ];
    }

    handleChange(event) {
        this.value = event.detail.value;
    }

    rolevalue='Company Working Group';
    
    @track options =  [
            {
                value: 'Legal Counsel',
                label: 'Legal Counsel',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Sell-side Advisor',
                label: 'Sell-side Advisor ',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Buy-side Advisor',
                label: 'Buy-side Advisor',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Company Working Group',
                label: 'Company Working Group',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Other Service Provider',
                label: 'Other Service Provider',
                isSelected : false,
                iconName : "standard:account"
            },
        ];
    
    onchangeCHi(){
        this.template.querySelector('.yourText').disabled = !this.checked;
    }    
   value1 = '';
   get options1() {
        return [
            { label: 'Acquia', value: 'Acquia' },
            { label: 'Ageras', value: 'Ageras' },
            { label: 'Alpha Media', value: 'Alpha Media' },
            { label: 'Sumo Logic Pvt. Ltd.', value: 'Sumo Logic Pvt. Ltd.' },
            { label: '3Gtms', value: '3Gtms' },
        ];
    }

   @track fieldOptions =  [
        { label: 'Acquia', value: 'Acquia' },
        { label: 'Ageras', value: 'Ageras' },
        { label: 'Alpha Media', value: 'Alpha Media' },
        { label: 'Sumo Logic Pvt. Ltd.', value: 'Sumo Logic Pvt. Ltd.' },
        { label: '3Gtms', value: '3Gtms' },
    ];

    showFieldOption(){
        console.log('sldsIsOpenClass==');
        let sldsIsOpenClass = this.template.querySelector(".fieldOption");
        console.log('sldsIsOpenClass=='+sldsIsOpenClass);
        sldsIsOpenClass.classList.add("slds-is-open");
    }
    hideFieldOption(){
        this.blurTimeout = setTimeout(() =>  {

           let sldsIsOpenClass = this.template.querySelector(".fieldOption");
           sldsIsOpenClass.classList.remove("slds-is-open");
       }, 300); 
    }
    selectField(event) {
        this.value1 = event.currentTarget.dataset.id;
    }
    handleChangeField(event){
        this.value1 = event.target.value;
        if(event.target.value == ''){
            this.fieldOptions = this.options1;
        }else{
            let temp = [];
            for(let opt of this.options1){
                if(opt.label.toLowerCase().startsWith(event.target.value.toLowerCase())){
                    temp.push(opt);
                }
            }
            this.fieldOptions = temp;
        }
        if(this.fieldOptions.length == 0){
            this.hideSubjectOption();
        }
        
    }

    // connectedCallback() {
    //     checkAll(){
    //         let inputk =  this.template.querySelector('[value="push_checkAll"]');
    //         inputk.addEventListener('change',checkAll),
    //         let checkboxes = this.template.querySelector('.allCheck').value;
    //         console.log("checkboxes",checkboxes);
    //         if(checkboxes[0].checked == true){
    //             checkboxes[0].checked == false
    //             for(i=0;i<checkboxes.length;i++){
    //                 checkboxes[i].checked = true;
    //             }
    //         }else{
    //             for(i=0;i<checkboxes.length;i++){
    //                 checkboxes[i].checked = false
    //             }
    //         }
    //     }
        
    // }
    
    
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
    @track isModalOpen = true;
    @track isDiscoverOpen = false;
    @track isDiscoverOpen3 = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    @track doYesNo = false;
    @track associateModal =false;
    isFollowup=false;
    itemCount='4';
    itemCount2='4';
    subject='';
    // notesValue='';
    // notesValue='';
    // columns = columns;
    // columnsContact = columnsContact;
    tempOptions = []
    connectedCallback(){
        this.tempOptions = this.options;
        this.finalOption =  [...this.tempOptions]
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
        }
        else{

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
        const event = new ShowToastEvent({
            //title: 'Get Help',
            variant: 'success',
            message:
                "'Deal' and 'Company' is created",
        });
        this.dispatchEvent(event);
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


    closeModal2() {
        const event = new ShowToastEvent({
            //title: 'Get Help',
            variant: 'success',
            message:
                "Deal Team records are created",
        });
        this.dispatchEvent(event);        
        this.dispatchEvent(new CustomEvent('closemodal'))
    }


    closeModalback(){
        this.doYesNo = true;
        this.associateModal = false;
    }
    handleNext() {
        this.isModalOpen = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
        this.doYesNo = true;
        // this.isDiscoverOpen3 = false;
        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
    }
    yesModal(){
        this.associateModal = true;
        this.doYesNo = false;
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 0);
    }
   
    handleSave2() {
        
        this.isModalOpen = false;
        this.isDiscoverOpen = false;
        this.doYesNo = false;
        this.associateModal = false;
        this.isDiscoverOpen3 = true;
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 0);
    }
    handleSave() {
        
        const event = new ShowToastEvent({
            //title: 'Get Help',
            variant: 'success',
            message:
                'Interactions, Themes and Clips records are updated',
        });
        this.dispatchEvent(event);

        this.isModalOpen = false;
        this.isDiscoverOpen = true;
        this.doYesNo = false;
        this.associateModal = false;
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
   
    statusValue = 'Completed';
    priorityValue = 'Normal';

    get options() {
        return [
            { label: 'Completed', value: 'Completed' },
        ];
    }
 
    clrChange(event){
        let bgWhite = event.target.closest('.clrChangeShade')
        bgWhite.classList.toggle('red');
    }
    clrChange2(event){
        let bgWhite = event.target.closest('.clrChangeShade2')
        bgWhite.classList.toggle('red2');
    }


    renderedCallback() {
        const style = document.createElement('style');
         style.innerText = ` .slds-rich-text-editor__toolbar{
            display:none !important;

        }
        .cls_slds_combobox .slds-listbox__option_entity {
                padding: 0.5rem 2rem !important;
            }
        .mainDiv .slds-form-element__label{
            display:none;
        }`;
        try {
            this.template.querySelector('.mainContainer').appendChild(style);
        } catch (err) {
            console.log(err)
        }

}}