import { api, LightningElement, track } from 'lwc';

export default class AllInteractionPop extends LightningElement {
    @track isModalOpen = false;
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
        this.isModalOpen = false;
            // let sectmodal = this.template.querySelector(".slds-modal");
            // let bodyClose = sectmodal.closest('body');
            // bodyClose.style.overflow = "auto";
            // console.log(bodyClose,'bodyClose');
     }
 // jagriti 11 -  nov
}