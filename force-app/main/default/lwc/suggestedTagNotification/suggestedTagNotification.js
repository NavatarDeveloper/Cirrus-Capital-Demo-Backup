import { LightningElement ,track,api} from 'lwc';
const columns = [
    { label: 'Name',type:'text', fieldName: 'Deals', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
    { label: 'Type', fieldName: 'name', hideDefaultActions: true, type: 'text',  cellAttributes: { class: ' slds-text-body_regular ', iconName: { fieldName: 'dynamicIcon' } } },
];
export default class SuggestedTagNotification extends LightningElement {
    // @track isDiscoverOpen = true;
    @api
    isDiscoverOpen = false;

    value = 'role';

     /*add deal*/
     selectedItems = [];
     isPills = true;
     value = '';
     finalOption = [];
     /* @ save*/
     @track Item = false;

    @track options =  [
        {
            value: 'Account',
            label: 'Account',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Business',
            label: 'Business',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Counters',
            label: 'Counters',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Development',
            label: 'Development',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Industry',
            label: 'Industry',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Agency',
            label: 'Agency',
            isSelected : false,
            iconName : "standard:account"
        }
    ];
     
    data = [
        {
            id:1,
            Deals: 'Madelyn Passaquindici  ',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:2,
            Deals: 'Madelyn Passaquindici ',
            name: 'Company',
            dynamicIcon: 'standard:account',
        },
        {
            id:3,
            Deals: 'Madelyn Passaquindici ',
            name: 'Contact',
            dynamicIcon: 'standard:user',
        },
        {
            id:4,
            Deals: 'Madelyn Passaquindici ',
            name: 'Company',
            dynamicIcon: 'standard:user',
        },
        {
            id:5,
            Deals: 'Madelyn Passaquindici  ',
            name: 'Contact',
            dynamicIcon: 'standard:account',
        },
        {
            id:6,
            Deals: 'Madelyn Passaquindici ',
            name: 'Contact',
            dynamicIcon: 'standard:user',
        },
    ];
    selectedRows=[1,2,3,4,5,6];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }
    @api
    openModalHandler() {
        alert('called')
        this.isDiscoverOpen =true;
    }
    handleChecked(){
        this.Item = true;
    }
    itemSelect(event){
        let iselectedItem = event.target.innerHTML;
        console.log(iselectedItem);
        if(this.selectedItems.includes(iselectedItem))
        {

            this.selectedItems = this.selectedItems.filter(item => item !== iselectedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            
        }
        else
        {
            this.selectedItems.push(iselectedItem)
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = true;
                }
            })
        }
        console.log("nik_",JSON.parse(JSON.stringify(this.tempOptions)))
        this.finalOption =  [...this.tempOptions]
        this.islistvisible = false
    }

    @api
    recordId;
    @track isModalOpen = false;
   
    @track followuptaskremove = false;
    @track moreTask = false;
    @track isaddContactToFundraising = false;
    isFollowup=false;
    itemCount='6';
    subject='';
    // notesValue='';
    // notesValue='';
    columns = columns;
    tempOptions = []

    @api
    openModal(text) {
    // to open modal set isModalOpen tarck value as true
        this.isDiscoverOpen = true;
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');

        // }, 0);
    }
    closeModal() {
    // to close modal set isModalOpen tarck value as false
       this.isDiscoverOpen = false;
    //    let sectmodal = this.template.querySelector(".slds-modal");
    //    let bodyClose = sectmodal.closest('body');
    //    bodyClose.style.overflow = "auto";
    //    console.log(bodyClose,'bodyClose');
    }

      //This fuction used for styling
   renderedCallback() {
    const style = document.createElement('style');
    style.innerText = `
    .slds-th__action{
        background: #f3f3f3 !important;
        -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;	
        box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
    }
    .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus) {
        -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;	
        box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
    }
    .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
        background-color: #e9e8e83d !important;     
    }
    .sugested-table .slds-has-focus.slds-is-resizable .slds-th__action,
    .sugested-table .slds-has-focus.slds-is-resizable .slds-th__action:focus,
    .sugested-table .slds-has-focus.slds-is-resizable .slds-th__action:hover,
    .sugested-table .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
    .sugested-table .slds-is-resizable .slds-th__action:focus,
    .sugested-table .slds-is-resizable .slds-th__action:focus:hover,
    .sugested-table .slds-table th:focus,
    .sugested-table .slds-table th.slds-has-focus,
    .sugested-table .slds-table [role="gridcell"]:focus,
    .sugested-table .slds-table [role="gridcell"].slds-has-focus,
    .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
    .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
    .sugested-table .slds-button:focus,.sugested-table .slds-th__action:focus, .slds-th__action:hover, .slds-table tr:hover{
        -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;	
        box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        background: #faf9f9 !important;
    } 
    .slds-th__action:focus, .slds-th__action:hover,
    .slds-table tr:hover{
        -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;	
        box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
    } 
    .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .sugested-table .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .sugested-table  .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
        background: none !important;
    }`;
    this.template.querySelector('.main-Container-sugested')?.appendChild(style);
    
} 

}