import { LightningElement, track, api } from 'lwc';

export default class ClipViewPopCarousel2Slide extends LightningElement {
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;
    iconStandard = "standard:event";
    iconTitle = "Meeting";
    i = 0;

    firstSlide = false;
    secoundSlide = false;
    currentSlide = 0;

    setCurrentSlide(slideNumber){
        this.currentSlide=slideNumber;
        this.firstSlide = false;
        this.secoundSlide = false;

        if(slideNumber==1){
            this.firstSlide = true;
        }
        if(slideNumber==2){
            this.secoundSlide = true;
        }

        const items= this.template.querySelectorAll('.slds-carousel__panel');
        
        if(items.length == slideNumber){
            this.getdisabled = true;
        }
        if(1 == slideNumber){
            this.prevdisableButton = true;
        }
        if(2 == slideNumber){
            this.getdisabled = true; 
        }
    }

    @api
     openModal_clip(slideNumber) {
        this.setCurrentSlide(slideNumber);
        this.i = slideNumber;
         //alert(text)
        this.isModalOpenview = true;

        // if(this.recordId=='a0C8a00000vSu8fEAC' ) {
        //     this.headingTextSlide1='Project Screens <> Questions';
        //     this.summaryText1='Project Screens buyer questions';
        //     this.descriptionTextSlide1='1. Can you provide a historical breakdown of revenue and gross margin by service/division?\n2. Do you have a longer-term revenue by client, including lost clients?\n3. Are any material contracts won via a women owned business designation or other similar designation?\n4. What are the transaction aims in terms of management ownership pre/post deal and their desired role change after a transaction?\n5. What rollover level / range are they comfortable with given the right partner?\n6. Are there any valuation expectations from the seller?';
        //     this.pillsSlide1 = [
        //         {
        //             id: '1',
        //             pillsIcon: 'standard:contact',
        //             pillsLabel: "Mr. Brown",
        //         },
        //         {
        //             id: '2',
        //             pillsIcon: 'standard:account',
        //             pillsLabel: "One Equity Partners",
        //         },
        //         {
        //             id: '3',
        //             pillsIcon: 'custom:custom47',
        //             pillsLabel: "Project Elgar",
        //         },
        //         {
        //             id: '4',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Mindful",
        //         },
        //         {
        //             id: '5',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Monetate",
        //         },
        //         {
        //             id: '6',
        //             pillsIcon: 'custom:custom47',
        //             pillsLabel: "Project Scorpio",
        //         },
        //         {
        //             id: '7',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Nutshell",
        //         },
        //         {
        //             id: '8',
        //             pillsIcon: 'custom:custom47',
        //             pillsLabel: "Project Zeus",
        //         },
        //         {
        //             id: '9',
        //             pillsIcon: 'custom:custom47',
        //             pillsLabel: "Ticket Spicket",
        //         }
        //     ]
        //     this.dateSlide1='11/11/2022';
        //     //this.assignedto='Robert Lozano';
        //     this.iconNameSlide1='Meeting';

        //     this.headingTextSlide2='EXL <> Project Screens';
        //     this.summaryText2='Important feedback from EXL, large BPO player on future acquisition strategy. We need to stay close to EXL over the coming months.';
        //     this.descriptionTextSlide2='Phillip Kaputa 12/2\nPhillip informed us they were running off a number of non-core assets during the next 6-12 months.\nProject Screens very interesting to EXL given their long-term strategy in the Customer Experience Management space.\nEXL have a Technology gap and want to address it via M&A.\nLast acquisition was Corridor Platforms in 2018.';
        //     this.pillsSlide2 = [
        //         {
        //             id: '1',
        //             pillsIcon: 'standard:account',
        //             pillsLabel: "Phillip Kaputa",
        //         },
        //         {
        //             id: '2',
        //             pillsIcon: 'standard:account',
        //             pillsLabel: "EXL",
        //         },
        //         {
        //             id: '3',
        //             pillsIcon: 'custom:custom47',
        //             pillsLabel: "Project Screens",
        //         },
        //         {
        //             id: '4',
        //             pillsIcon: 'custom:custom20',
        //             pillsLabel: "Customer Experience Management",
        //         }
        //     ]
        //     this.dateSlide2='11/11/2022';
        //     this.iconNameSlide2='Meeting';

        // }

     if(this.recordId=='a0p8c00000Bd96UAAR' ) {
            this.headingTextSlide1='Key Players to Meet at HealthTech Investor Forum';
            this.summaryText1='';
            this.descriptionTextSlide1='This clip outlines the key players identified for potential partnerships at the HealthTech Investor Forum, including companies with strong alignment in gene therapy and digital health. Lauren will focus on building connections with high-potential targets and strategic bankers to drive upcoming investment initiatives.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Akouos",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "GenSight Biologics",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Nightstar Therapeutics",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Vivet Therapeutics",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:user',
                    pillsLabel: "MeiraGTx",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                }
            ]
            this.dateSlide1='12/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Regulatory Insights for HealthTech Investments';
            this.summaryText2='';
            this.descriptionTextSlide2='As the regulatory landscape in healthtech evolves, this clip provides a summary of recent compliance requirements relevant to cross-border biotech investments. Lauren plans to address these considerations during the forum to ensure alignment in Purespring’s upcoming acquisitions.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Regulatory Compliance",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Cross-border Investments",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                }
            ]
            this.dateSlide2='09/02/2024';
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
     i = 0;
     @track getdisabled = false;
     @track prevdisableButton = true;
     @track currentindex = 0;
     
     nextslide(event){  
        let items= this.template.querySelectorAll('.slds-carousel__panel');
        this.i = (this.i+1);
        console.log("this.i",  this.i);
        console.log("items.length", items.length);
        //alert(items.length);
       //  if (items.length -2 < this.i) {
       //     //  this.i = 0
       //      this.getdisabled = true;
           
       //  }
        console.log(">>> A N ", this.i);
        if(items.length == this.i){ // value is true 
           this.getdisabled = true;
        }else{
           this.getdisabled = false;
        }
        items.forEach(item => {
           item.classList.remove('active')
       })
        if(items.length >= this.i ){
           //  items[this.i].classList.add('active');
           //  items[this.i-1].classList.add('hideextraslide');
           //  items[this.i].classList.remove('hideextraslide');            
        }this.setCurrentSlide(++this.currentSlide);
        this.prevdisableButton = false;
         
     }
     prevslide(){
        let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i-1);
         console.log('Previous Slide',this.i);
         console.log(">>> A N prev", this.i);
         if(1 == this.i){ // value is true 
            this.prevdisableButton = true;
         }else{
            this.prevdisableButton = false;
         }
        //  items.forEach(item => {
        //     item.classList.remove('active');
        //  })
         
         if(items.length >= this.i+1 ){
            //  items[this.i].classList.remove('active');
            //  items[this.i].classList.remove('hideextraslide');
            //  items[this.i+1].classList.add('hideextraslide' );
             
         }this.setCurrentSlide(--this.currentSlide);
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