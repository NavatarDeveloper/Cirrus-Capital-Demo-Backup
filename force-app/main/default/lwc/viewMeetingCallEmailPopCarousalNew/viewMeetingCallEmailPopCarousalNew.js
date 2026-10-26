import { LightningElement, track, api } from 'lwc';
import standardClpDoc from '@salesforce/resourceUrl/standardClpDoc';

export default class ViewMeetingCallEmailPopCarousalNew extends LightningElement {
    standardClpDoc_file = standardClpDoc; 
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;

    @api
     openModal(text) {
         // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;

            this.headingTextSlide1='Management Meeting Feedback';
            this.descriptionTextSlide1='Met with the HL team to discuss feedback from the management meeting with Senture on August 12, 2023. Overall takeaway was positive. We told them that we understood the new product strategy and the growth plan. However, we also expressed our concerns about the experience of the executive team as well as with some of the financials. Chris said he will follow up with Senture and get back to us later in the week.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Eric Siegert",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Screens",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                }
            ]
            this.dateSlide1='08/15/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';
       
            this.headingTextSlide2='Discussion with Houlihan Lokey';
            this.descriptionTextSlide2='Met with the HL team to discuss the Senture deal. We had several points as a follow up to our meeting with the Senture management team.\n Management Team: Chris mentioned that he discussed our concerns about the lack of relevant experience with Stacey. She acknowledged the issue but also mentioned that the board is actively looking to hire some senior executives. They expect to close on some of these positions next month. For us this is still an issue that we will need to keep an eye on\nCompetition: Chris said that although Senture’s flagship product has not yet had market success, the reason has more to do with a lack of sales and marketing prowess. This is the main area where they need help.\nCosts: They will follow up on this one next week.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Eric Siegert",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Project Screens",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Houlihan Lokey",
                },
            ]
            this.dateSlide2='09/01/2023';
            this.assignedto2='Robert Lozano';
            this.iconNameSlide2='Meeting';

            // this.headingTextSlide2='';
            // this.descriptionTextSlide2='';
            // this.pillsSlide2 = []
            // this.dateSlide2='';
            // this.iconNameSlide2='';

            // this.headingTextSlide3='';
            // this.descriptionTextSlide3='';
            // this.pillsSlide3 = []
            // this.dateSlide3='';
            // this.iconNameSlide3='';

            // this.headingTextSlide4='';
            // this.descriptionTextSlide4='';
            // this.pillsSlide4 = []
            // this.dateSlide4='';
            // this.iconNameSlide4='';
        

     }

     closeModal() {
         this.isModalOpenview = false;

        /* for caousel reset*/
        this.currentindexno = 0; 
        this.i = 0;
        this.getdisabled = false;
        this.prevdisableButton = false;
        this.currentindex = 0;
       
         /* for caousel reset*/  
    }
    @track baseURL;

    redirecttopage(){
        this.baseURL = window.location.origin + this.standardClpDoc_file; 
        window.open(this.baseURL, '_blank');
    }
    
    handleNoteClickTaskview(event){ 
          this.isModalOpenview = false;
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
     i = 1;
     @track getdisabled = false;
     @track prevdisableButton = false;
     @track currentindex = 0;
     
     nextslide(event){  
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i+1);
         console.log("this.i",  this.i);
         console.log("items.length", items.length);
         if (items.length -2 < this.i) {
             this.getdisabled = true;
            
         }
         console.log(">>> A N ", this.i);
         if(items.length-1  >= this.i){ // value is true 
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
         console.log('Previous Slide',this.i);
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
    filesDisplayclick(event){
        this.filesDisplay = !this.filesDisplay;
     }
    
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
// jagriti 11 -  nov