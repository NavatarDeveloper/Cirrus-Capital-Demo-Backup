import { api, LightningElement, track } from 'lwc';

export default class ContactQuickCreate extends LightningElement {   
    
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
        // alert("Take dropdown UI code from phase1, from customlookuplwc,check in Dev Org");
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

    

    onChange(event) {
        this.searchTerm = event.target.value;
    }


    // @track options =  [
    //         {
    //             value: 'Account',
    //             label: 'Account',
    //             isSelected : false,
    //             iconName : "standard:account"
    //         },
    //         {
    //             value: 'Business',
    //             label: 'Business',
    //             isSelected : false,
    //             iconName : "standard:account"
    //         },
    //         {
    //             value: 'Counters',
    //             label: 'Counters',
    //             isSelected : false,
    //             iconName : "standard:account"
    //         },
    //         {
    //             value: 'Development',
    //             label: 'Development',
    //             isSelected : false,
    //             iconName : "standard:account"
    //         },
    //         {
    //             value: 'Industry',
    //             label: 'Industry',
    //             isSelected : false,
    //             iconName : "standard:account"
    //         },
    //         {
    //             value: 'Agency',
    //             label: 'Agency',
    //             isSelected : false,
    //             iconName : "standard:account"
    //         }
    //     ];

    @api
    recordId;
    @track isModalOpen = true;
    subject='';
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
        // to close modal set isModalOpen tarck value as false
        /*
        this.isModalOpen = false;
        let sectmodal = this.template.querySelector(".slds-modal");
            let bodyClose = sectmodal.closest('body');
            bodyClose.style.overflow = "auto";
            console.log(bodyClose,'bodyClose');*/
        this.dispatchEvent(new CustomEvent('closemodal'))
    }
   
    // statusValue = 'Completed';
    priorityValue = 'Normal';

    get options() {
        return [
            { label: 'Completed', value: 'Completed' },
        ];
    }
  
   
/*
    renderedCallback() {
        const style = document.createElement('style');
         style.innerText = ` .slds-rich-text-editor__toolbar{
            display:none !important;

        }`;
        try {
            this.template.querySelector('.mainContainer').appendChild(style);
        } catch (err) {
            console.log(err)
        }


}*/}