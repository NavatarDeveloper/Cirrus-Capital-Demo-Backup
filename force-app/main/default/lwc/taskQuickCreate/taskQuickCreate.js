import { api, LightningElement, track } from 'lwc';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';

const columns = [
    { label: 'Name', type: 'text', fieldName: 'Deals', hideDefaultActions: true, cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text', cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];

export default class TaskQuickCreate extends LightningElement {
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
    /* @ save */
    @track isQuickAccountContact = false;
    /* @ save */
    /*add deal*/
    @track isaddContactToDealTeam = false;
    value = 'role';

    get optionsDeal() {
        return [
            { label: 'New', value: 'new' },
            { label: 'Role', value: 'role' },
            { label: 'Finished', value: 'finished' },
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

    closeQuickAccountContact() {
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
            { label: 'Select Value', value: 'select Value' },
            { label: 'Record 1', value: 'record1' },
            { label: 'Record 2', value: 'record2' },
            { label: 'Record 3', value: 'record3' },
        ];
    }

    ShowAccountPiclist(event) {
        this.isAccountPiclist = true;
        this.isContactLookup = false;
        event.target.variant = "brand";
    }

    ShowAccountPiclist2() {
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false;
    }

    ShowAccountPiclist3() {
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false;
    }

    ShowContactLookup() {
        this.isContactLookup = true;
        this.isAccountPiclist = false;
    }

    ShowContactLookup2() {
        this.isContactLookup2 = true;
        this.isAccountPiclist2 = false;
    }

    ShowContactLookup3() {
        this.isContactLookup3 = true;
        this.isAccountPiclist3 = false;
    }

    handleChecked() {
        this.Item = true;
    }

    handleCheck(event) {
        let i;
        let checkboxes = this.template.querySelectorAll('[data-id="checkbox"]')
        for (i = 0; i < checkboxes.length; i++) {
            checkboxes[i].checked = event.target.checked;
            if (event.target.checked) {
                checkboxes[i].closest('.clrChange').classList.add('red');
            } else {
                checkboxes[i].closest('.clrChange').classList.remove('red');

            }
        }

    }

    handleaAddContactToDealTeam() {
        // const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
        // objChild.openModal();
        this.isQuickAccountContact = false;
        this.isDiscoverOpen = true;
    }
    /*add Deal*/
    addDeal() {
        this.isQuickAccountContact = false;
        this.isModalOpen = false;
        this.isDiscoverOpen = true;
    }
    openDiscover() {
        this.isaddContactToDealTeam = false;
        this.isDiscoverOpen = false;
        this.isaddContactToFundraising = true;
    }
    /*add Deal*/

    handleRadioButton1(event) {
        this.value = event.target.value;
        if (this.value == 'radio-1') {
            this.isAccountPiclist = true;
            this.isContactLookup = false;
            this.Item = true;
        }
        else if (this.value == 'radio-2') {
            this.isContactLookup = true;
            this.isAccountPiclist = false;
            this.Item = true;
        }
    }


    handleRadioButton2(event) {
        this.value = event.target.value;
        if (this.value == 'radio-3') {
            this.isAccountPiclist2 = true;
            this.isContactLookup2 = false;
            this.Item2 = true;
        }
        else if (this.value == 'radio-4') {
            this.isContactLookup2 = true;
            this.isAccountPiclist2 = false;
            this.Item2 = true;
        }
    }


    handleRadioButton3(event) {
        this.value = event.target.value;
        if (this.value == 'radio-5') {
            this.isAccountPiclist3 = true;
            this.isContactLookup3 = false;
            this.Item3 = true;
        }
        else if (this.value == 'radio-6') {
            this.isContactLookup3 = true;
            this.isAccountPiclist3 = false;
            this.Item3 = true;
        }
    }
    /* @save */
    @track options = [
        {
            value: 'Account',
            label: 'Account',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Business',
            label: 'Business',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Counters',
            label: 'Counters',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Development',
            label: 'Development',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Industry',
            label: 'Industry',
            isSelected: false,
            iconName: "standard:account"
        },
        {
            value: 'Agency',
            label: 'Agency',
            isSelected: false,
            iconName: "standard:account"
        }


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
            let arr = this.options.filter(e => e.value.toLocaleLowerCase().match(value.toLocaleLowerCase()));
            console.log("search item", arr)
            this.finalOption = [...arr]
        }
        else {
            this.finalOption = [...this.options]
        }
    }

    itemSelect(event) {
        let iselectedItem = event.target.innerHTML;
        console.log(iselectedItem);
        if (this.selectedItems.includes(iselectedItem)) {

            this.selectedItems = this.selectedItems.filter(item => item !== iselectedItem);
            this.tempOptions.forEach((item, i) => {
                if (item.value == iselectedItem) {
                    this.tempOptions[i].isSelected = false;
                }
            })

        }
        else {
            this.selectedItems.push(iselectedItem)
            this.tempOptions.forEach((item, i) => {
                if (item.value == iselectedItem) {
                    this.tempOptions[i].isSelected = true;
                }
            })
        }
        console.log("nik_", JSON.parse(JSON.stringify(this.tempOptions)))
        this.finalOption = [...this.tempOptions]
        this.islistvisible = false
    }
    handleChange(event) {
        setTimeout(() => {
            this.islistvisible = false;
            this.value = "";
        }, 200)
        console.log("listvisble@@@@@@@@@@@");
    }
    handleRemoveOnly(event) {
        console.log("sss")
        console.log(JSON.parse(JSON.stringify(event)))
        let clickedItem = event.target.getAttribute("data-value")
        console.log(clickedItem)
        this.selectedItems = this.selectedItems.filter(item => item !== clickedItem);
        this.tempOptions.forEach((item, i) => {
            if (item.value == clickedItem) {
                this.tempOptions[i].isSelected = false;
            }
        })
        this.finalOption = [...this.tempOptions]
    }


    @api
    recordId;
    @track isModalOpen = false;
    @track isDiscoverOpen = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    @track isaddContactToFundraising = false;
    isFollowup = false;
    itemCount = '6';
    subject = '';
    // notesValue='';
    // notesValue='';
    columns = columns;
    tempOptions = []
    connectedCallback() {
        this.isModalOpen = true;
        this.tempOptions = this.options;
        this.finalOption = [...this.tempOptions]
        // if(this.recordId=='0038V00002VjXgJQAV')
        // {
        //     this.subject='Add Meeting notes with Chin';
        // }
        // else{

        // }
    }
    showmoreTask(event) {
        if (this.moreTask) {
            this.closefirsttask = true;
        }
        this.moreTask = true;
    }
    closeMoreTask() {
        this.moreTask = false;
    }
    closefirstTaskmethod() {
        this.closefirsttask = false;
    }

    // closeModal() {
    //     // to close modal set isModalOpen tarck value as false
    //     // this.isModalOpen = false;
    //     // this.isDiscoverOpen = false;
    //     // this.isDiscoverOpen3 = false;

    //     // let sectmodal = this.template.querySelector(".slds-modal");
    //     //     let bodyClose = sectmodal.closest('body');
    //     //     bodyClose.style.overflow = "auto";
    //     //     console.log(bodyClose,'bodyClose');
    //     this.dispatchEvent(new CustomEvent('closemodal'))
    // }


    data = [
        {
            id: 1,
            Deals: 'Chris Powers',
            name: 'Contact',
            dynamicIcon: 'standard:contact',
        },
        {
            id: 2,
            Deals: 'ResultsCX',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id: 3,
            Deals: 'TLK Group',
            name: 'Company',
            dynamicIcon: 'standard:user',
        },
        {
            id: 4,
            Deals: 'USA 800',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id: 5,
            Deals: 'Senture',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
    ];
    selectedRows = [1, 2, 3, 4, 5, 6];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    @api
    openModal(recordsID) {
        // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = false;
        this.recordId = recordsID;
        this.isModalOpen = true;
        this.subject = 'Add Meeting notes with Chris';
        this.notesValue = 'Good call with Chris Powers. \n\nKnows a company called ResultsCX well, believes it\’s an actionable Customer Support/Experience player. ResultsCX has a gap with TLK Group can full, as it focuses on front end BPO. \n\nAlso mentioned USA 800 as a Healthcare BPO specialist and will connect us with a couple of Houlihan Lokey guys in Europe, re: Senture <br /><br />  Best, <br />  Christine Wilkinson';

        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 0);



        if (this.recordId == '0038V00002VjXgJQAV') {
            // this.subject='Add Meeting notes with Chin';
            // this.notesValue='Good call with Chin. Knows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. He’s clearly pitching some M&A synergies in this space aligned with our own thesis of consolidation in the BPO. He told me that TLK Group focus on front end BPO, which is the gap ResultsCX have in becoming end to end BPO provider. Also mentioned USA 800 as a Healthcare BPO specialist.Will follow up with Chin shortly. Best,Christine Wilkinson ';
        }
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
        this.isDiscoverOpen = false;
        this.isaddContactToDealTeam = false;
        this.isaddContactToFundraising = false;
        this.dispatchEvent(new CustomEvent('closemodal'));
        // let sectmodal = this.template.querySelector(".slds-modal");

        //     let bodyClose = sectmodal.closest('body');

        //     bodyClose.style.overflow = "auto";

        //     console.log(bodyClose,'bodyClose');
    }
    alertmsglookup() {
        // alert("Take dropdown UI code from phase1, customlookuplwc, check in Dev Org");
    }
    handleSave() {
        this.isModalOpen = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
        this.isQuickAccountContact = true;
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


    handleFollowup() {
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
            { label: 'Normal', value: 'Normal' },
        ];
    }

    showDropDown() {
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
        // sldsIsOpenClass.classList.add("slds-is-open");

        const dropDown = this.template.querySelector('[data-id="listbox-id-1"]');
        const inputField = this.template.querySelector('[data-id="combobox-id-1"]');

        document.getElementById('combobox-id-1-730').onclick = function () {
            // alert('div');
        };

    }
    hideDropDown() {
        let sldsIsOpenClass = this.template.querySelector(".slds-dropdown-trigger_click");
        sldsIsOpenClass.classList.remove("slds-is-open");

    }
    /* add contact to deal */
    clrChange(event) {
        let bgWhite = event.target.closest('.clrChange')
        bgWhite.classList.toggle('red');

    }
    handleQuickCreateAccountContact() {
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
    tobottom() {
        window.setTimeout(() => {
            this.template.querySelector('.slds-modal__content').scrollTop = 10000;
        }, 100)
    }
    /*expand logic*/
    expandIcon = true;
    // contarstIcon = false;
    expandPopup(event) {
        let popModal = this.template.querySelector('.customize');
        if (popModal.classList.contains('slds-modal_large')) {
            popModal.classList.remove("slds-modal_large")
            this.expandIcon = true;
        } else {
            popModal.classList.add("slds-modal_large")
            this.expandIcon = false;
        }
    }

    isImportNote = false;

    handleImportNote() {
        this.isImportNote = true;
        this.isModalOpen = false;
    }

    closeImportModal() {
        this.isImportNote = false;
        this.isModalOpen = true;

    }

    notesValue = '';

    handleUploadFinished(event) {
        // Get the list of uploaded files
        const uploadedFiles = event.detail.files;
        let uploadedFileNames = '';
        for (let i = 0; i < uploadedFiles.length; i++) {
            uploadedFileNames += uploadedFiles[i].name + ', ';
        }
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: ' Files Imported Successfully',
                variant: 'success',
            }),
        );
        this.notesValue = 'File Content populated here';
        this.isImportNote = false;
        this.isModalOpen = true;
    }


    renderedCallback() {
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
        }`;
        try {
            this.template.querySelector('.mainContainer').appendChild(style);
        } catch (err) {
            console.log(err)
        }
    }
    // jagriti : 10nov : 9pm
}