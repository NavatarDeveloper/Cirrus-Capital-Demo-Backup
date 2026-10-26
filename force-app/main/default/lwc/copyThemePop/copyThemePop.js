import { LightningElement } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';

export default class CopyThemePop extends LightningElement {
    renderedCallback(){

        console.log(this.isRendered);
        let popupSize = document.createElement('style');
        popupSize.innerText = `.uiModal--horizontalForm .modal-container {
            width: 30rem !important;
        }
        .quick-actions-panel {
            overflow-y: hidden !important
        }
        .listdiv .slds-modal__content {
            min-height: 200px !important;
        }
        @media only screen and (max-width : 1025px) {
            .listdiv .slds-modal__content {
                min-height: 200px !important;
            }`;
        this.template.querySelector('.listdiv').appendChild(popupSize);              
    }

    errormsg(){
        alert("Dropdown code take from phase 1,Check from dev's org, after implementation remove placeholder text ");
    }

    closeModal() {
        this.dispatchEvent(new CloseActionScreenEvent());        
    }
}