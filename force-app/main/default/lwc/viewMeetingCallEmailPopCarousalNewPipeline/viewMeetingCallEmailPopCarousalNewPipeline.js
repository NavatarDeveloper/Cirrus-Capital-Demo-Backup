import { LightningElement, track, api } from 'lwc';

export default class ViewMeetingCallEmailPopCarousalNewPipeline extends LightningElement {
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;

    @api
     openModal(text) {
         // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;
        
        if(text=='fundraising') {
            this.headingTextSlide1='Allianz South Korea – Quarterly Catchup';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz South Korea",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discussion with Allianz';
            this.descriptionTextSlide2='We presented the proposed terms and conditions of the investment to the executive team. They are going through their internal due diligence process. We expect that to take another 2-3 weeks.\n\nThey have a large team that is reviewing the materials. We should do a weekly check-in with them to ensure that all their questions are getting answered';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Yager",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus Fund IV",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                }
            ]
            this.dateSlide2='12/10/2023';
            this.iconNameSlide2='Meeting';

        }

        else if(text == 'investment'){
            this.headingTextSlide1='Allianz South Korea – Quarterly Catchup';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz South Korea",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discussion with Allianz';
            this.descriptionTextSlide2='Met with Harry and Ralph to discuss their interest in Grove Park. Ralph has joined the team recently. Harry mentioned that they have presented their recommendations to their investment committee.\n\nThey expect to hear back early next month. In case they decide to move forward they will be engaging with a consultant to conduct Due Diligence';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Harry Keiley",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Ralph Smith",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Grove Park Properties",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                }
            ]
            this.dateSlide2='11/10/2023';
            this.iconNameSlide2='Meeting';
        }

        else if(text == 'FundraisingPipeline'){
            this.headingTextSlide1='Allianz South Korea – Quarterly Catchup';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz South Korea",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discussion with Allianz';
            this.descriptionTextSlide2='Had a productive call with Margot at Allianz\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n\n• We then discussed their possible commitment to Cirrus IR Fund IV\n\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team had finished their diligence and had submitted their recommendations to the executive committee. Unless there are any objections (she does not expect any), they should be able to commit next month.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide2='01/03/2024';
            this.iconNameSlide2='Meeting';
        }

     }
     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpenview = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');

        /* for caousel reset*/
        this.currentindexno = 0; 
        this.i = 0;
        this.getdisabled = false;
        this.prevdisableButton = true;
        this.currentindex = 0;
       
         /* for caousel reset*/  
    }
  
    redirecttopage(){
        window.open("https://www.google.com", '_blank'); 
    }
    
    handleNoteClickTaskview(event){ 
        //  console.log("hello")
        //  const objChild = this.template.querySelector('c-add-Notes-Popup');
        //  objChild.openModal();
        //  this.isModalOpenview = false;
          // to close modal set isModalOpen tarck value as false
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
         //alert(items.length);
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
    filesDisplayclick(event){
        this.filesDisplay = true;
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