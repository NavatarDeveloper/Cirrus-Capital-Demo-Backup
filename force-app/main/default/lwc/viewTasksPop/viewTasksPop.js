import { LightningElement, track, api } from 'lwc';

export default class ViewTasksPop extends LightningElement {
    @track isModalOpenview = false;
    @track filesDisplay = false;
   @api
    openModal(text) {
        // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;
        // setTimeout(() => {

        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpenview = false;
        // let sectmodal = this.template.querySelector(".slds-modal");

        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
    }
    filesDisplayclick(event){
        this.filesDisplay = true;
     }
     redirecttopage(){
        window.open("https://www.google.com", '_blank'); 
     }
     
    handleNoteClickTaskview(){
        // this.isModalOpenview = false;
        // const objChild = this.template.querySelector('c-add-Notes-Popup');
        // objChild.openModal();  
        this.isModalOpenview = false;
        // let sectmodal = this.template.querySelector(".slds-modal");

        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');

        let ev = new CustomEvent('childmethod', 
             {detail : this.isModalOpenview}
            );
        this.dispatchEvent(ev);
        // this.isModalOpenview = false;
     }
     
      renderedCallback(){
          const style = document.createElement('style');
          style.innerText = `.slds-pill{
            background: #f3f3f3;
          }
          .slds-pill__remove{display:none}`;
          try {
             this.template.querySelector('.main-Container').appendChild(style);
         } catch (err) {
             console.log(err)
         }
      }
}