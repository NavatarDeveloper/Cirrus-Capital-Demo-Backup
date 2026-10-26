import { api, LightningElement, track } from 'lwc';
const columns = [
    { label: 'Select All',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
];
const columnsContact = [
    { label: 'Name', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
    // { label: 'Role', fieldName: 'role', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ' } },
    
];

export default class DealQuickCreateCmp extends LightningElement {
    @track closefirsttask = true;
    @track islistvisible = false;
    
    selectedItems = [];
    isPills = true;
    value = '';
    finalOption = [];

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
    @track options =  [
            {
                value: 'Sell-Side',
                label: 'Sell-Side',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Capital Raise',
                label: 'Capital Raise',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Advisory',
                label: 'Advisory',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Buy-Side',
                label: 'Buy-Side',
                isSelected : false,
                iconName : "standard:account"
            },
            {
                value: 'Opportunity',
                label: 'Opportunity',
                isSelected : false,
                iconName : "standard:account"
            },
        ];
   
   
    // connectedCallback() {
    //     this.tempOptions = this.options;
    //     this.finalOption =  [...this.tempOptions]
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
    @track isModalOpen = false;
    @track isDiscoverOpen = false;
    @track isDiscoverOpen3 = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    isFollowup=false;
    itemCount='4';
    itemCount2='4';
    subject='';
    // notesValue='';
    // notesValue='';
    columns = columns;
    columnsContact = columnsContact;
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

    
    data = [
        {
            id:11,
            Deals: 'All Interactions',
        },
        {
            id:22,
            Deals: 'All Tagged Firms',
        },
        {
            id:33,
            Deals: 'All Tagged People',
        },
        {
            id:44,
            Deals: 'All Tagged Deals',
        },
        
    ];
    selectedRows=[11,22,33,44];
    dataContact = [
        {
            id:1,
            name: 'Contact',
            dynamicIcon: 'standard:user',
            // role:'Contact',
        },
        {
            id:2,
            name: 'Contact',
            dynamicIcon: 'standard:user',
            // role:'Contact',
        },
        {
            id:3,
            name: 'Contact',
            dynamicIcon: 'standard:user',
            // role:'Contact',
        },
        {
            id:4,
            name: 'Contact',
            dynamicIcon: 'standard:user',
            // role:'Contact',
        },
        
    ];
    selectedRows3=[1,2,3,4];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    getSelectedRec2() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount2 = selectedRecords.length;
    }
    @api
    openModal(recordsID) {
        // to open modal set isModalOpen tarck value as true
        this.recordId=recordsID;
        this.isModalOpen = true;
        setTimeout(() => {

            let sectmodal = this.template.querySelector(".slds-modal");

            let bodyClose = sectmodal.closest('body');

            bodyClose.style.overflow = "hidden";

            console.log(bodyClose,'bodyClose');

        }, 0);


        
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
        this.isDiscoverOpen = false;
        this.isDiscoverOpen3 = false;
        let sectmodal = this.template.querySelector(".slds-modal");

            let bodyClose = sectmodal.closest('body');

            bodyClose.style.overflow = "auto";

            console.log(bodyClose,'bodyClose');
    }
    handleSave() {
        this.isModalOpen = false;
        let sectmodal = this.template.querySelector(".slds-modal");

            let bodyClose = sectmodal.closest('body');

            bodyClose.style.overflow = "auto";

            console.log(bodyClose,'bodyClose');
        this.isDiscoverOpen = true;
        this.isDiscoverOpen3 = false;
        setTimeout(() => {

            let sectmodal = this.template.querySelector(".slds-modal");

            let bodyClose = sectmodal.closest('body');

            bodyClose.style.overflow = "hidden";

            console.log(bodyClose,'bodyClose');

        }, 0);
    }
    handleSave2() {
        this.isModalOpen = false;
        let sectmodal = this.template.querySelector(".slds-modal");

            let bodyClose = sectmodal.closest('body');

            bodyClose.style.overflow = "auto";

            console.log(bodyClose,'bodyClose');
        this.isDiscoverOpen = false;
        this.isDiscoverOpen3 = true;
        setTimeout(() => {

            let sectmodal = this.template.querySelector(".slds-modal");

            let bodyClose = sectmodal.closest('body');

            bodyClose.style.overflow = "hidden";

            console.log(bodyClose,'bodyClose');

        }, 0);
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

    
   

    renderedCallback() {
        const style = document.createElement('style');
         style.innerText = ` .slds-rich-text-editor__toolbar{
            display:none !important;

        }
        .mainDiv .slds-form-element__label{
            display:none;
        }`;
        try {
            this.template.querySelector('.mainContainer').appendChild(style);
        } catch (err) {
            console.log(err)
        }


}
}