import { LightningElement, track, api } from "lwc";
import search from "@salesforce/apex/EmailClass.search";

export default class EmailInput extends LightningElement {
    isDropDownVisible = false;
    itemvisible=[];
    searchTerm = "";
    blurTimeout;
    boxClass = "slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus";

    _selectedValues = [];
    selectedValuesMap = new Map();
    tempOptions = [];
    selectedItems = [];
    isPills = true;
    value = '';
    finalOption = [];


    @track items = [  
    {
        value: 'Test1@gmail.com',
        label: 'User',
        isSelected : false,
        usermail:''
        // iconName : "standard:account"
    },
    {
        value: 'Devis@gmail.com',
        label: 'Devis',
        isSelected : false,
        usermail:''
        // iconName : "standard:account"
    },
    {
        value: 'AdminSmith@gmail.com',
        label: 'Admin Smith',
        isSelected : false,
        usermail:''
        // iconName : "standard:account"
    },
    {
        value: 'JimTippett1@gmail.com',
        label: 'Jim Tippett',
        isSelected : false,
        usermail:''
        // iconName : "standard:account"
    },
    {
        value: 'chals232@gmail.com',
        label: 'chals',
        isSelected : false,
        usermail:''
        // iconName : "standard:account"
    },
    {
        value: 'MadelynPassaquindici@gmail.com',
        label: 'Madelyn Passaquindici',
        isSelected : false,
        usermail:''
        // iconName : "standard:account"
    }];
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

    calculatingData;
    itemSelect(event){
        let val =  event.target.closest('.dropLists').getAttribute('data-value')
        console.log(val,"@valuedroplist")
        this.items.map(item=>{
            if(item.value == val){
                item.isSelected = true;
                item.usermail = item.label+' <'+item.value+'>';
                // alert(this.calculatingData);
            }
        })
        console.log(JSON.stringify(this.items));
        this.isDropDownVisible = false;
    }
    @track islistvisible = false;
    // isTag = false;
    // handleTag() {
    //     this.isTag = !this.isTag;
    // }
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
    statusValue = 'Completed';
    priorityValue = 'Normal';

    get options() {
        return [
            { label: 'Completed', value: 'Completed' },
        ];
    }
    get selectedValues() {
        return this._selectedValues;
    }
    set selectedValues(value) {
        this._selectedValues = value;

        const selectedValuesEvent = new CustomEvent("selection", { detail: { selectedValues: this._selectedValues} });
        this.dispatchEvent(selectedValuesEvent);
    }

    handleInputChange(event) {
        if(event.target.value){

            let email = event.target.value.toLowerCase();
            let temparry = this.items.filter(item => item.value.toLowerCase().match(email));
          
            this.itemvisible = [...temparry]
            console.log(JSON.stringify(this.itemvisible),"@@@@@@@@@@@@@temparry");
            if(this.itemvisible.length>0){
                this.isDropDownVisible = true;
            }
            else{
                this.isDropDownVisible = false;
                alert("no record is available");
            }
        }
        else{
            this.isDropDownVisible = false;
        }  
    }


    handleBlur() {
        console.log("In onBlur");
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this.blurTimeout = setTimeout(() => {
            this.boxClass = "slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus";
            const value = this.template.querySelector('input.input_css').value
            if (value !== undefined && value != null && value !== "") {
                this.selectedValuesMap.set(value, value);
                this.selectedValues = [...this.selectedValuesMap.keys()];
            }

            this.template.querySelector('input.input_css').value = "";
        }, 300);
    }

    get hasItems() {
        return this.items.length;
    }

    // @track emailSelection;
    handleKeyPress(event) {
        console.log(event.target.value , "@@@@@@@@@checkmail")
        if (event.keyCode === 13) {
            event.preventDefault(); // Ensure it is only this code that runs

            const value = this.template.querySelector('input.input_css').value;
            if (value !== undefined && value != null && value !== "") {
                this.selectedValuesMap.set(value, value);
                this.selectedValues = [...this.selectedValuesMap.keys()];
            }
            this.template.querySelector('input.input_css').value = "";
        }
    }

    handleRemove(event) {
        console.log(event.detail.name);
        // const item = event.target.label;
        // this.selectedValuesMap.delete(item);
        // this.selectedValues = [...this.selectedValuesMap.keys()];
        let val =  event.detail.name;
        this.items.map(item=>{
            if(item.value == val){
                item.isSelected = false;
            }
        })
    }

    // onSelect(event) {
    //     this.template.querySelector('input.input').value = "";
    //     let ele = event.currentTarget;
    //     let selectedId = ele.dataset.id;
    //     let selectedValue = this.items.find((record) => record.Id === selectedId);
    //     this.selectedValuesMap.set(selectedValue.Email, selectedValue.Name);
    //     this.selectedValues = [...this.selectedValuesMap.keys()];

        
    //     let key = this.uniqueKey;
    //     const valueSelectedEvent = new CustomEvent("valueselect", {
    //         detail: { selectedId, key }
    //     });
    //     this.dispatchEvent(valueSelectedEvent);

    //     if (this.blurTimeout) {
    //         clearTimeout(this.blurTimeout);
    //     }
    //     this.boxClass = "slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click slds-has-focus";
    // }

    @api reset() {
        this.selectedValuesMap = new Map();
        this.selectedValues = [];
    }

    @api validate() {
        this.template.querySelector('input_css').reportValidity();
        const isValid = this.template.querySelector('input_css').checkValidity();
        return isValid;
    }
    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = ``;
            this.template.querySelector('.main-Container').appendChild(style);
      
    }
   
}