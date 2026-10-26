import { LightningElement, track, api } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';
export default class CreateDealTheme extends LightningElement {
    
    renderedCallback(){

        console.log(this.isRendered);
        let popupSize = document.createElement('style');

        popupSize.innerText = `.uiModal--medium .modal-container {
                                width: 30rem;!important}
                                .quick-actions-panel{overflow-y:hidden !important}
                                .listdiv .slds-modal__content{
                                    min-height:120px !important;
                                }
                                @media only screen and (max-width : 1025px){
                                    .listdiv .slds-modal__content{
                                        min-height:120px !important;
                                    }`;
            this.template.querySelector('.listdiv').appendChild(popupSize);              
    }
    closeModal() {
        this.dispatchEvent(new CloseActionScreenEvent());        
    }
   
}