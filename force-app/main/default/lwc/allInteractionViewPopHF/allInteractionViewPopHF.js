import { LightningElement, track, api } from 'lwc';

export default class AllInteractionViewPopHF extends LightningElement {
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;
    @api
    //heading="";
     openModal(recordsID) {
         // to open modal set isModalOpen tarck value as true
         this.isModalOpenview = true;
        //  setTimeout(() => {



       if(recordsID=="0018c000031nka7AAA" || recordsID=="0038c00003WG2n4AAD" || recordsID=="a1Z8c00000K28zmEAB" || recordsID=="a1Y8c00000FfQuOEAV" || recordsID=="a1Y8c00000EcDQSEA3"){
            
        this.headingA="Call with Lindsay McCraken";
        this.notesA="";
        this.userA="Eric Davison";
        this.dateA="05/12/2024";
        this.tag1A="Goldman Sachs";
        this.tag2A="The D.E. Shaw Group";
        this.tag3A="Renewable Revolution";
        this.tag4A="NorthWind Energy Corp.";
        this.tag5A="";
        this.tag6A="";
        this.tag7A="";
        this.tag8A="";
        this.tagIcon1A="standard:contact";
        this.tagIcon2A="standard:contact";
        this.tagIcon3A="standard:account";
        this.tagIcon4A="standard:account";
        this.tagIcon5A="standard:account";
        this.tagIcon6A="standard:account";
        this.tagIcon7A="standard:account";
        this.tagIcon8A="standard:account";
        this.isPills1A=true;
        this.isPills2A=true;
        this.isPills3A=true;
        this.isPills4A=true;
        this.isPills5A=false;
        this.isPills6A=false;
        this.isPills7A=false;
        this.isPills8A=false;            

        this.headingB="Strategic Opportunity in BioFuture Healthcare Convertible Bonds";
        this.notesB="From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture's latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley";
        this.userB="Shawn Travis";
        this.dateB="01/04/2023";
        this.tag1B="Morgan Stanley";
        this.tag2B="Health Innovate";
        this.tag3B="BioFuture Healthcare Convertible Bonds";
        this.tag5B="";
        this.tag6B="";
        this.tag7B="";
        this.tagIcon1B="standard:contact";
        this.tagIcon2B="standard:contact";
        this.tagIcon3B="standard:account";
        this.tagIcon4B="standard:account";
        this.tagIcon5B="standard:account";
        this.tagIcon6B="standard:account";
        this.tagIcon7B="standard:account";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=true;
        this.isPills4B=false;
        this.isPills5B=false;
        this.isPills6B=false;
        this.isPills7B=false;

        this.heading="Tech Frontier: Invest in Quantum Computing Co. Futures";
        this.notes="From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan";
        this.user="Eric Davison";
        this.date="12/05/2022";
        this.tag1="J.P. Morgan";
        this.tag2="Brookfield Oaktree Holdings";
        this.tag3="Tech Frontier";
        this.tag4="Quantum Computing Co. Futures";
        this.tagIcon1="standard:contact";
        this.tagIcon2="standard:contact";
        this.tagIcon3="standard:contact";
        this.tagIcon4="standard:account";
        this.tagIcon5="standard:account";
        this.isPills1=true;
        this.isPills2=true;
        this.isPills3=true;
        this.isPills4=false;
        this.isPills5=false;

        

   }


   else if(recordsID=="0018c0000340jL6AAI"){
            
            this.headingA="Quarterly Catchup with Allianz";
            this.notesA="";
            this.userA="Leonardo Meza";
            this.dateA="03/08/2023";
            this.tag1A="Margot Wirth";
            this.tag2A="Tiffany Black";
            this.tag3A="";
            this.tag4A="";
            this.tag5A="";
            this.tag6A="";
            this.tag7A="";
            this.tag8A="";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:account";
            this.tagIcon4A="standard:account";
            this.tagIcon5A="standard:account";
            this.tagIcon6A="standard:account";
            this.tagIcon7A="standard:account";
            this.tagIcon8A="standard:account";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=false;
            this.isPills4A=false;
            this.isPills5A=false;
            this.isPills6A=false;
            this.isPills7A=false;
            this.isPills8A=false;            

            this.headingB="Allianz India - Discuss Fund IV and Fund III";
            this.notesB="Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n\n• We then discussed their possible commitment to Cirrus IR Fund IV\n\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n\nThe meeting ran over – most likely they will schedule a follow up next month";
            this.userB="Leonardo Meza";
            this.dateB="01/10/2022";
            this.tag1B="Margot Wirth";
            this.tag2B="Cirrus IR Fund III";
            this.tag3B="Cirrus IR Fund IV";
            this.tag5B="Allianz";
            this.tag6B="";
            this.tag7B="";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:account";
            this.tagIcon3B="standard:account";
            this.tagIcon4B="standard:account";
            this.tagIcon5B="standard:account";
            this.tagIcon6B="standard:account";
            this.tagIcon7B="standard:account";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;
            this.isPills4B=false;
            this.isPills5B=true;
            this.isPills6B=false;
            this.isPills7B=false;

            this.heading="Discussion on Portfolio";
            this.notes="Had a meeting with Harry and Ralph. Their focus is on direct real estate investments. Ralph just joined the firm a couple of months back.\n\nHarry mentioned that their plan for this year is to invest about $100 million with us. They want to diversify these investments across multiple real estate types. Based on our conversation we discussed Grove Park Properties as well as the commercial space at 196-206 Union Street. Both these are investments that fit within their criteria. We also discussed how we could help them create a portfolio basket for this year.\nAs a follow up we will be sending them ppms for these investments as well as set up a meeting next month to go over our strategy";
            this.user="Leonardo Meza";
            this.date="09/08/2022";
            this.tag1="Harry Keiley";
            this.tag2="Ralph Smith";
            this.tag3="Grove Park Properties";
            this.tag4="196-206 Union Street";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:contact";
            this.tagIcon3="standard:account";
            this.tagIcon4="standard:account";
            this.tagIcon5="standard:account";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=true;
            this.isPills5=false;

            

        }

        else if(recordsID=="a1Y8c00000EcDQTEA3"){
            
            this.headingA="Quarterly Catchup with Calstrs";
            this.notesA="";
            this.userA="Leonardo Meza";
            this.dateA="03/08/2023";
            this.tag1A="Margot Wirth";
            this.tag2A="Tiffany Black";
            this.tag3A="";
            this.tag4A="";
            this.tag5A="";
            this.tag6A="";
            this.tag7A="";
            this.tag8A="";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:account";
            this.tagIcon4A="standard:account";
            this.tagIcon5A="standard:account";
            this.tagIcon6A="standard:account";
            this.tagIcon7A="standard:account";
            this.tagIcon8A="standard:account";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=false;
            this.isPills4A=false;
            this.isPills5A=false;
            this.isPills6A=false;
            this.isPills7A=false;
            this.isPills8A=false;            

            this.headingB="Discuss Fund IV and Fund III";
            this.notesB="Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n\n• We then discussed their possible commitment to Cirrus IR Fund IV\n\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n\nThe meeting ran over – most likely they will schedule a follow up next month";
            this.userB="Leonardo Meza";
            this.dateB="01/10/2022";
            this.tag1B="Margot Wirth";
            this.tag2B="Cirrus IR Fund III";
            this.tag3B="Cirrus IR Fund IV";
            this.tag5B="California State Teachers' Retirement System";
            this.tag6B="";
            this.tag7B="";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="custom:custom34";
            this.tagIcon3B="custom:custom34";
            this.tagIcon4B="standard:account";
            this.tagIcon5B="standard:account";
            this.tagIcon6B="standard:account";
            this.tagIcon7B="standard:account";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;
            this.isPills4B=false;
            this.isPills5B=true;
            this.isPills6B=false;
            this.isPills7B=false;

            this.heading="Email: RE: Catching Up";
            this.notes="From: rfisher@cirruscapitals.com\nTo: Margot Wirth [mailto:mwirth@calstrs.com]\nGreat. Tomorrow at 1pm ET works well. Will send invite now.\n\nLook forward to connecting.\n\nRichard Fisher\nPartner\n\nCirrus Capitals\n\nO: 310.228.9579 |M: 650.464.0793\n\nrfisher@cirruscapitals.com &#60;mailto:rfisher@cirruscapitals.com&#62; | www.cirruscapitals.com\n\nFrom: Margot Wirth [mailto:mwirth@calstrs.com]\nSent: Tuesday, October 31, 2017 12:55 PM\nTo: Fisher, Richard &#60;rfisher@cirruscapitals.com&#62;\nSubject: RE: Catching Up\n\nHi Margot,\n\nGood to hear from you. I am free tomorrow before 130pm ET or Thursday afternoon ET. Let me know if any of these times work for you. Look forward to catching up.\n\nRegards,\n\nMargot";
            this.user="Leonardo Meza";
            this.date="12/01/2022";
            this.tag1="Margot Wirth";
            this.tag2="California State Teachers' Retirement System";
            this.tag3="";
            this.tag4="";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:account";
            this.tagIcon3="standard:account";
            this.tagIcon4="standard:account";
            this.tagIcon5="standard:account";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=false;
            this.isPills4=false;
            this.isPills5=false;

            
        }

        else if(recordsID=="a0p8c00000Bd6TtAAJ"){
            
            this.headingA="Discuss investment opportunities";
            this.notesA="Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED and VSTQ might be worth looking into";
            this.userA="Leonardo Meza";
            this.dateA="07/05/2024";
            this.tag1A="Margot Wirth";
            this.tag2A="Harry Keiley";
            this.tag3A="Allianz";
            this.tag4A="BRCRED AAA CLO";
            this.tag5A="VSTQ AAA CLO";
            this.tag6A="Renewables Energy";
            this.tag7A="Top AAA Credit Products";
            this.tag8A="";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:account";
            this.tagIcon4A="custom:custom91";
            this.tagIcon5A="custom:custom91";
            this.tagIcon6A="custom:custom20";
            this.tagIcon7A="custom:custom20";
            this.tagIcon8A="standard:account";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=true;
            this.isPills4A=true;
            this.isPills5A=true;
            this.isPills6A=true;
            this.isPills7A=true;
            this.isPills8A=false;            

            this.headingB="Catch up Call";
            this.notesB="Spoke with Suzie as part of our quarterly catchup. She mentioned that there has been an uptick in the energy sector, especially renewables. There is a surge of good AAA products expected in the market later this year. She said she will be sending me information about BRCRED and that I should seriously consider it";
            this.userB="Leonardo Meza";
            this.dateB="06/25/2024";
            this.tag1B="Suzie Patterson";
            this.tag2B="Barclays";
            this.tag3B="Renewables Energy";
            this.tag5B="Renewables Energy";
            this.tag6B="";
            this.tag7B="";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:account";
            this.tagIcon3B="custom:custom91";
            this.tagIcon4B="custom:custom34";
            this.tagIcon5B="custom:custom34";
            this.tagIcon6B="standard:account";
            this.tagIcon7B="standard:account";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;
            this.isPills4B=false;
            this.isPills5B=true;
            this.isPills6B=false;
            this.isPills7B=false;

            this.heading="Opportunity in Renewables";
            this.notes="From: Suzie Patterson To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about BRCRED with you tomorrow but in the meantime you should also look at JPCRED and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options";
            this.user="Leonardo Meza";
            this.date="06/04/2024";
            this.tag1="Suzie Patterson";
            this.tag2="Barclays";
            this.tag3="BCRED AAA CLO";
            this.tag4="ASPN Equity CLO";
            this.tag5="IGPX BBB CLO";
            this.tag6="Renewables Energy";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:account";
            this.tagIcon3="custom:custom91";
            this.tagIcon4="custom:custom91";
            this.tagIcon5="custom:custom91";
            this.tagIcon6="custom:custom20";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=true;
            this.isPills5=true;
            this.isPills6=true;
            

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
        this.prevdisableButton = false;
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