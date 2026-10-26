import { LightningElement ,track} from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';

export default class Deal_actionButton extends LightningElement {
    columnsdeal = [
        { label: 'Select All',type:'text', fieldName: 'Selectall', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' }},
    ];
    datadeal = [
        {
            id:1,
            Selectall: 'All Interaction  ',
        },
        {
            id:2,
            Selectall: 'All Theme',
        },
        {
            id:3,
            Selectall: 'All Clips',
        }
   
    ];
    selectedRows=[1,2,3];
    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    renderedCallback(){
        console.log(this.isRendered);
        let popupSize = document.createElement('style');
        popupSize.innerText = `.uiModal--medium .modal-container {
                                width: 30rem;!important}
                                .quick-actions-panel{overflow-y:hidden !important}
                            `;
            this.template.querySelector('.listdiv').appendChild(popupSize);              
    }
    
    closeModal() {
        this.dispatchEvent(new CloseActionScreenEvent());   
         
        let sectmodal = this.template.querySelector(".slds-modal");
        let bodyClose = sectmodal.closest('body');
        bodyClose.style.overflow = "auto";
        console.log(bodyClose,'bodyClose');    
    }
    
}