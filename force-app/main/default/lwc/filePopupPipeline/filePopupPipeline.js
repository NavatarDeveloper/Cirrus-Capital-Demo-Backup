import { LightningElement,track,api } from 'lwc';

export default class FilePopupPipeline extends LightningElement {
    @track isModalOpen = false;
    headerText='';
    @api
     openModal() {
         // to open modal set isModalOpen tarck value as true
         this.isModalOpen = true;
     }
     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpen = false;
     }

     siteURL;
    @api recordId;

    connectedCallback() {
        
        this.siteURL = '/apex/FileRelatedListPage?recid=a0F8c00000jfUxmEAE';

    }
}