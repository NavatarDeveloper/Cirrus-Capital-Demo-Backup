import { LightningElement,track,api } from 'lwc';

export default class MeetingStartNotePopup extends LightningElement {
    @track isModalOpen = false;

    headerText='';

    @api

     openModal() {

        this.isModalOpen = true;

      

     }

     closeModal() {

        //this.isModalOpen = false;
        this.dispatchEvent(new CustomEvent('closemodal'))

     }
    // yesModal(){
    //     this.doYesNo = false;
    // }
    // closeModal() {
    //     this.dispatchEvent(new CustomEvent('closemodal'))
    // }
}