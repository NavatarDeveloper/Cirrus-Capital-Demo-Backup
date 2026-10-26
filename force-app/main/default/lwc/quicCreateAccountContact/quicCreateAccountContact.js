import { api, LightningElement, track } from 'lwc';

export default class QuicCreateAccountContact extends LightningElement {

    @track Item = false;

    isQuickAccountContact = false;

    @api
    openModal(){
       this.isQuickAccountContact = true;
       setTimeout(() => {
        let sectmodal = this.template.querySelector(".slds-modal");
        let bodyClose = sectmodal.closest('body');
        bodyClose.style.overflow = "hidden";
        console.log(bodyClose,'bodyClose');
    }, 0); 
    }

    closeQuickAccountContact(){
        this.isQuickAccountContact = false; 
        let sectmodal = this.template.querySelector(".slds-modal");
        let bodyClose = sectmodal.closest('body');
        bodyClose.style.overflow = "auto";
        console.log(bodyClose,'bodyClose');
    }

    isAccountPiclist = false;
    isAccountPiclist2 = false;
    isAccountPiclist3 = false;
    isContactLookup = false;
    isContactLookup2 = false;
    isContactLookup3 = false;
    value = 'selectValue';
    get options() {
        return [
            {label: 'Select Value', value: 'selectValue'},
            { label: 'Record 1', value: 'record1' },
            { label: 'Record 2', value: 'record2' },
            { label: 'Record 3', value: 'record3' },
        ];
    }

    ShowAccountPiclist(event){
        this.isAccountPiclist = true;
        this.isContactLookup = false; 
        event.target.variant="brand";
        // var test = event.target.variant;
        // console.log(test);
        // if(test === 'neutral'){
        //     alert("testing");
        //     this.test = "brand";
        // }
    }

    ShowAccountPiclist2(){
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false; 
    }
    
    ShowAccountPiclist3(){
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false; 
    }

    ShowContactLookup(){
        this.isContactLookup = true; 
        this.isAccountPiclist = false; 
    }

    ShowContactLookup2(){
        this.isContactLookup2 = true; 
        this.isAccountPiclist2 = false; 
    }

    ShowContactLookup3(){
        this.isContactLookup3 = true; 
        this.isAccountPiclist3 = false; 
    }

    handleChecked(){
        this.Item = true;
    }

    handleaAddContactToDealTeam(){
        const objChild = this.template.querySelector('c-add-Contact-To-Deal-Team');
        objChild.openModal();
        this.isQuickAccountContact = false;
    }

    //First Row
    value = '';
    // get options1() {
    //     return [
    //         { label: 'Account', value: 'account1' },
    //         { label: 'Contact', value: 'contact1' },
    //     ];        

    // }    
    handleRadioButton1(event){
      this.value = event.target.value;
      if(this.value == 'radio-1'){
        this.isAccountPiclist = true;
        this.isContactLookup = false;
        this.Item = true;
      }
      else if(this.value == 'radio-2'){
        this.isContactLookup = true;
        this.isAccountPiclist = false;
        this.Item = true;
      }
    }

    //Secound Row
    value = '';
    get options2() {
        return [
            { label: 'Account', value: 'account2' },
            { label: 'Contact', value: 'contact2' },
        ];        

    }    
    handleRadioButton2(event){
      this.value = event.target.value;
      if(this.value == 'radio-3'){
        this.isAccountPiclist2 = true;
        this.isContactLookup2 = false;
        this.Item2 = true;        
      }
      else if(this.value == 'radio-4'){
        this.isContactLookup2 = true;
        this.isAccountPiclist2 = false;
        this.Item2 = true; 
      }
    }

    //Third Row
    value = '';
    get options3() {
        return [
            { label: 'Account', value: 'account3' },
            { label: 'Contact', value: 'contact3' },
        ];        

    }    
    handleRadioButton3(event){
      this.value = event.target.value;
      if(this.value == 'radio-5'){
        this.isAccountPiclist3 = true;
        this.isContactLookup3 = false;
        this.Item3 = true; 
      }
      else if(this.value == 'radio-6'){
        this.isContactLookup3 = true;
        this.isAccountPiclist3 = false;
        this.Item3 = true;
      }
    }

}