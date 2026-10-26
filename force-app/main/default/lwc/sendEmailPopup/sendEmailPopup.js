import { api, LightningElement, track } from 'lwc';

export default class SendEmailPopup extends LightningElement {
    @track isModalOpen = false;
    @track islistvisible = false;
    newThemeNoPopclick(){
        this.newThemeNoPop = true;
    }
    @track options =  [
        {
            value: 'Test1@gmail.com',
            label: 'User',
            isSelected : false,
            // iconName : "standard:account"
        },
        {
            value: 'Devis@gmail.com',
            label: 'Devis',
            isSelected : false,
            // iconName : "standard:account"
        },
        {
            value: 'AdminSmith@gmail.com',
            label: 'Admin Smith',
            isSelected : false,
            // iconName : "standard:account"
        },
        {
            value: 'JimTippett1@gmail.com',
            label: 'Jim Tippett',
            isSelected : false,
            // iconName : "standard:account"
        },
        {
            value: 'chals232@gmail.com',
            label: 'chals',
            isSelected : false,
            // iconName : "standard:account"
        },
        {
            value: 'MadelynPassaquindici@gmail.com',
            label: 'Madelyn Passaquindici',
            isSelected : false,
            // iconName : "standard:account"
        }
    ];

    @api
    openModal(recordsID) {
        // to open modal set isModalOpen tarck value as true
        this.recordId=recordsID;
        this.isModalOpen = true;
      
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
    }
    handleCcAddressChange(event) {
        this.ccAddress = event.detail.selectedValues;
    }
    selectedItems = [];
    isPills = true;
    value = '';
    finalOption = [];
    tempOptions = [];
    isTag = false;
    handleTag() {
        this.isTag = !this.isTag;
    }
    handleKeyUp(event) {        
        this.value = event.target.value;
        let value = event.target.value;
        this.islistvisible = true;
        if (value.length > 1) {
            let arr = this.options.filter(e=> e.value.toLocaleLowerCase().match(value.toLocaleLowerCase()));
            console.log("search item",arr)
            this.finalOption = [...arr]
        }
        else
        {
            this.finalOption = [...this.options]
        }
    }
    handleChange(event){
        setTimeout(()=>{
            this.islistvisible = false;
           this.value ="";
        },200)
        console.log("listvisble@@@@@@@@@@@");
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
    handleRemoveOnly(event){
        console.log("sss")
        console.log(JSON.parse(JSON.stringify(event)))
        let clickedItem = event.target.getAttribute("data-value")
        console.log(clickedItem)
        this.selectedItems = this.selectedItems.filter(item => item !== clickedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == clickedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            this.finalOption =  [...this.tempOptions]
    }
    connectedCallback(){
        this.tempOptions = this.options;
        this.finalOption =  [...this.tempOptions]
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
        }
        else{

        }
    }
    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = `
            .txt_ht .slds-textarea{
                min-height: 100px !important;
            }
            .lbel .slds-form-element__label{
                width: auto;
            }
            .slds-form-element__label:empty{
                display: none;
            }
            .lbel .slds-input{
                width: 340px;
            }
            .slds-pill__remove{
                display: block;
                position: relative;
                top: -4px;
            }`;

        this.template.querySelector('.maincont-sendemail')?.appendChild(style);
    }
}