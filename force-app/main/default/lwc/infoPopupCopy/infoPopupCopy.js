import { LightningElement,track,api,wire } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';

export default class InfoPopup extends LightningElement {
    @track isModalOpen = false;
    headerText='';
    recordId;
    @wire(CurrentPageReference)
    getRecordId(currentPageReference){
         if(currentPageReference && currentPageReference.state != null){
             if(currentPageReference.state.c__recordId != null){
                this.recordId = currentPageReference.state.c__recordId;
                console.log(this.recordId +' @Id');
             }
         }
    }

    @api
     openModal() {
         // to open modal set isModalOpen tarck value as true
         this.isModalOpen = true;
     }

     connectedCallback(){
        if(this.recordId != null){
            this.openModal();
        }
     }
     closeModal() {
         // to close modal set isModalOpen tarck value as false
         console.log(window.history.length);
         this.isModalOpen = false;
         window.close();
     }
}