import { api, LightningElement, track } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';
export default class ExportThemePop extends LightningElement {
    columns = [
        { label: 'All Categories',type:'text', fieldName: 'allCategoriers', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    ];
    data = [
        {
            id:1,
            allCategoriers: 'All Advisors  ',
            
        },
        {
            id:2,
            allCategoriers: 'All Companies ',
            
        },
        {
            id:3,
            allCategoriers: 'All Institutions ',
            
        },
        {
            id:4,
            allCategoriers: 'All Intermediaries ',
            
        },
        {
            id:5,
            allCategoriers: 'All Limited Partners  ',
            
        },
        {
            id:6,
            allCategoriers: 'All Portfolio Companies ',
            
        },
    ];
    selectedRows=[1,2,3,4,5,6];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    renderedCallback(){

        console.log(this.isRendered);
        let popupSize = document.createElement('style');

        popupSize.innerText = `.uiModal--medium .modal-container {
                                width: 40%;!important}
                                .quick-actions-panel{overflow-y:hidden !important}
                                @media only screen and (max-width : 1025px){
                                    .listdiv .slds-modal__content{
                                        max-height:300px !important;
                                    }`;
            this.template.querySelector('.listdiv').appendChild(popupSize);              
    }
    closeModal() {
        this.dispatchEvent(new CloseActionScreenEvent());        
    }
   
}