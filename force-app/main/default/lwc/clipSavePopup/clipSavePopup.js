import { api, LightningElement, track } from 'lwc';
const columns = [
    { label: 'Name',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];

export default class ClipSavePopup extends LightningElement {
    @track isDiscoverOpen = false;
    @api
    recordId;
    @track isModalOpen = true;
    @track isDiscoverOpen = false;
    @track followuptaskremove = false;
    @track moreTask = false;
    isFollowup=false;
    itemCount='3';
    subject='';
    columns = columns;
    tempOptions = []
    clipSummary='List of open questions that we need help on';
    clipName = 'Renewables Q&A';
    
    data = [
        {
            id:1,
            Deals: 'Houlihan Lokey',
            name: 'Intermediary',
            dynamicIcon: 'standard:account',
        },
        {
            id:2,
            Deals: 'Chris Powers',
            name: 'Contact',
            dynamicIcon: 'standard:contact',
        },
        {
            id:3,
            Deals: 'Senture',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        /*{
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
        },*/
    ];
    selectedRows=[1,2,3];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    
    headerText='';
    @api
    openModal() {
         // to open modal set isModalOpen tarck value as true
        this.isModalOpen = true;
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 200);
    }
    closeModal() {
         // to close modal set isModalOpen tarck value as false
        // this.isModalOpen = false;
        // this.isDiscoverOpen = false;
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
        this.dispatchEvent(new CustomEvent('closemodal'))
    }

    openDiscover(){
        this.isDiscoverOpen = true;
    }

    closeQuickAccountContact(){
        this.isModalOpen = false; 
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');
    }

    handleaAddContactToDealTeam(){
        this.isDiscoverOpen = true;
        this.isModalOpen = false;
    }

    renderedCallback() {
        const style = document.createElement('style');
         style.innerText = `
         .slds-textarea{
            min-height:100px;
         }`;
        try {
            this.template.querySelector('.mainContainer').appendChild(style);
        } catch (err) {
            console.log(err)
        }
    }
 
}