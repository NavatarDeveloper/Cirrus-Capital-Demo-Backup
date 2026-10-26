import { LightningElement,track,api } from 'lwc';

export default class ClipViewAccount extends LightningElement {
    @track isModalOpenview = false;
    @api recordID;
    @track mySlideV
    isAccount=false;
    isdefault=true;
    @api
     openModal(id) {
        this.recordID=id;
         // to open modal set isModalOpen tarck value as true
         this.isModalOpenview = true;
         setTimeout(() => {
 
             let sectmodal = this.template.querySelector(".slds-modal");
             let bodyClose = sectmodal.closest('body');
             bodyClose.style.overflow = "hidden";
             console.log(bodyClose,'bodyClose');
 
        }, 0);
     }

     @api
     openAccountClip(id) {
        this.isAccount=true;
        this.isdefault=false;
        this.recordID=id;
         // to open modal set isModalOpen tarck value as true
         this.isModalOpenview = true;
         setTimeout(() => {
 
             let sectmodal = this.template.querySelector(".slds-modal");
             let bodyClose = sectmodal.closest('body');
             bodyClose.style.overflow = "hidden";
             console.log(bodyClose,'bodyClose');
 
        }, 0);
     }
     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpenview = false;
         let sectmodal = this.template.querySelector(".slds-modal");
 
        let bodyClose = sectmodal.closest('body');
        bodyClose.style.overflow = "auto";
        console.log(bodyClose,'bodyClose');
        /* for caousel reset*/
        this.currentindexno = 0; 
        this.i = 0;
        this.getdisabled = false;
        this.prevdisableButton = true;
        this.currentindex = 0;
       
         /* for caousel reset*/
      
     }

     
      
     handleNoteClickTaskview(event){
         console.log("hello")
        //  const objChild = this.template.querySelector('c-add-Notes-Popup');
        //  objChild.openModal();
        //  this.isModalOpenview = false;
        this.isModalOpenview = false;
         let sectmodal = this.template.querySelector(".slds-modal");
 
        let bodyClose = sectmodal.closest('body');
        bodyClose.style.overflow = "auto";
        console.log(bodyClose,'bodyClose');
        /* for caousel reset*/
        this.currentindexno = 0; 
        this.i = 0;
        this.getdisabled = false;
        this.prevdisableButton = true;
        this.currentindex = 0;
        let ev = new CustomEvent('childmethod', 
             {detail : this.isModalOpenview}
            );
        this.dispatchEvent(ev);
     }
    /* Carousel*/ 
     currentindexno = 0; 
     i = 0;
     @track getdisabled = false;
     @track prevdisableButton = true;
     @track currentindex = 0;
     
     nextslide(event){  
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i+1);
         console.log("this.i",  this.i);
         console.log("items.length", items.length);
         if (items.length -2 < this.i) {
            //  this.i = 0
             this.getdisabled = true;
         }
         console.log(">>> A N ", this.i);
         if(items.length-1  >= this.i ){
             this.prevdisableButton = false;
         }else{
             this.getdisabled = true;
         }
         items.forEach(item => {
            item.classList.remove('active')
        })
         if(items.length >= this.i ){
             items[this.i].classList.add('active');
             items[this.i-1].classList.add('hideextraslide');
             items[this.i].classList.remove('hideextraslide');
         }
         this.prevdisableButton = false;
         
     }
     prevslide(){
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i-1);
         console.log(">>> A N prev", this.i);
         if (0 >= this.i) {
             this.i = 0;
             this.prevdisableButton = true;
             this.getdisabled = false;
         }
         items.forEach(item => {
            item.classList.remove('active');
         })
         
         if(items.length >= this.i+1 ){
             items[this.i].classList.remove('active');
             items[this.i].classList.remove('hideextraslide');
             items[this.i+1].classList.add('hideextraslide' );
             
         }
         this.getdisabled = false;
     }
    /* Carousel*/ 
    
    
     renderedCallback(){
         const style = document.createElement('style');
         style.innerText = `.arrowBtn .slds-button__icon{
            height: 30px;
            width: 30px;
         }
         .arrowBtn .slds-button:focus{
            box-shadow:none !important;
            border:none !important;
            outline: none!important;
         } 
         .slds-pill__remove{
            display:none;
         }`;
         try {
             this.template.querySelector('.arrowBtn').appendChild(style);
         } catch (err) {
             console.log(err)
         }
     }
}