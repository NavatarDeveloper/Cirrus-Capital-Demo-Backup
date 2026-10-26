import { api, LightningElement, track } from 'lwc';

export default class ReferencesList extends LightningElement {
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
}