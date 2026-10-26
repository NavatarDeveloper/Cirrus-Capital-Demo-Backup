import {api, LightningElement, wire } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';
// import Banker_Summary_v3 from '@salesforce/resourceUrl/Banker_Summary_v3';
// import Bank_Summary_v3	 from '@salesforce/resourceUrl/Bank_Summary_v3'; // changes for new report
import MnAThemeSummary2 from '@salesforce/resourceUrl/MnAThemeSummary2';
import {CurrentPageReference} from 'lightning/navigation';

export default class ExportPop extends LightningElement {
    MnAThemeSummary2_URL = MnAThemeSummary2;
    exportvalue = 'Excel';
    get exportoptions() {
        return [
            { label: 'Excel', value: 'Excel' },
            { label: 'PDF', value: 'PDF' },
        ];
    }

    handleChange(event) {
        this.value = event.detail.value;
    }

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.state.recordId;
        }
    }
    
    @api recordId;

    isCollapse = true;
    isExpand = false;
    isExpandCollapseBox = false;   
    isExpandadvance(){
        if(this.isCollapse === false){
         this.isCollapse = true;
         this.isExpand = false;
         this.isExpandCollapseBox = false;
        }
        else{
         this.isCollapse = false;
         this.isExpand = true;
         this.isExpandCollapseBox = true;
        }
     }
     columnsCatogry = [
        { label: 'Select Targets for the Deal',type:'text', fieldName: 'allCategoriers', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
        
    ];
     
    dataCatogry = [
        {
            id:1,
            allCategoriers: 'All Companies',
            
        },
        {
            id:2,
            allCategoriers: 'All Financial Sponsors',
            
        },
        {
            id:3,
            allCategoriers: 'All Contacts',
            
        },
        {
            id:4,
            allCategoriers: 'All Advisory',
            
        },
        {
            id:5,
            allCategoriers: 'All Capital Raise',
            
        },
        {
            id:6,
            allCategoriers: 'All Sell Side',
            
        },
        {
            id:7,
            allCategoriers: 'All Clips',
            
        },
    ];
    selectedRows=[1,2,3,4,5,6,7]; 

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }

    exportvalue = 'PDF';
    get exportoptions() {
        return [
            { label: 'Excel', value: 'Excel' },
            { label: 'PDF', value: 'PDF' },
        ];
    }

    closeExport(){
        this.dispatchEvent(new CloseActionScreenEvent());
    }

    handleChange(event) {
        this.value = event.detail.value;
    }

    renderedCallback(){

        console.log(this.isRendered);
        let popupSize = document.createElement('style');

        popupSize.innerText = `.uiModal--horizontalForm .modal-container{
                                width: 30rem;!important}`;
            this.template.querySelector('.listdiv').appendChild(popupSize);              
    }


    

    connectedCallback() {
        // alert(this.recordId);
        if(this.recordId=='a0O8a00000iPLI4EAO' )
        {
            this.DataReport=[
                {Id:'1',Report: 'Export',Url:this.MnAThemeSummary2_URL,isUrl:true },
            ];
        }

    }

}