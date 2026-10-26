import { LightningElement,track,api,wire } from 'lwc';
import { NavigationMixin } from "lightning/navigation";
import { publish, MessageContext } from 'lightning/messageService'; //Added by Anshika Ahuja
import messagingChannel from "@salesforce/messageChannel/EditUtilityBarChannel__c"; //Added by Anshika Ahuja

export default class ClipViewClp extends NavigationMixin(LightningElement) {
   @api recordId;
    @track isModalOpenview = false;
    @track mySlideV;
    
    @wire(MessageContext) messageContext;
    @api
     openModal(text) {
         this.isModalOpenview = true;
     }

     @api
     openModal_clips(text){
        this.isModalOpenview = true;
        if(this.recordId=='0018c00002q9yZTAAY' || this.recordId=='0018c00002rOXsnAAG'){
         this.headingTextnew = 'One Equity Partners Meeting Prep';
         this.summaryText = 'Summary of previous Management meeting notes Management Meeting Preparation for Project Screen.';
         this.notes = 'In our longstanding partnership with One Equity Partners, we\'ve had the privilege of working alongside Ms. Margot Wirth on several instrumental deals. The following summaries provide a succinct overview of our collaborative ventures:<br><br> 1. Project Capitol:<br><br> A leveraged buyout fund of a mid-sized software company based in the Northeast. Margot exhibited exemplary negotiation skills, ensuring that the terms were favorable for all parties. Our team was integral in financial modeling and due diligence, which resulted in successful deal closure.<br><br>2. Project Concentration:<br><br> A strategic merger between two e-commerce platforms aiming to consolidate the market share. With Margot\'s keen eye for integration efficiencies, we were able to forecast a 15% increase in EBITDA post-merger. The deal saw seamless execution with minor hitches <br><br> 3. Project Odyssey: <br><br> The acquisition of an emerging fintech player in the European market. Margot’s expertise in the fintech sector was pivotal in navigating regulatory complexities. Our role involved crafting a post-acquisition integration strategy, leading to immediate value creation. <br><br> 4. Project Rosario: <br><br> A divestiture of a non-core manufacturing unit from a large conglomerate. Margot steered the negotiation ensuring minimum operational disruptions. We assisted in identifying the right buyers and positioning the unit to maximize the deal value.'
         this.date = '02/06/2022';
         this.pillsSlide1 = [
            {
                id: '1',
                pillsIcon: 'standard:contact',
                pillsLabel: "One Equity Partners",
            },
            {
                id: '2',
                pillsIcon: 'standard:contact',
                pillsLabel: "Margot Wirth",
            },
            {
                id: '3',
                pillsIcon: 'standard:account',
                pillsLabel: "Project Capitol",
            },
            {
                id: '4',
                pillsIcon: 'standard:account',
                pillsLabel: "Project Concentration",
            },
            {
                id: '5',
                pillsIcon: 'standard:account',
                pillsLabel: "Project Odyssey",
            },
            {
                id: '6',
                pillsIcon: 'standard:account',
                pillsLabel: "Project Rosario",
            }
        ]
        }
        else if(this.recordId=='0018c00002rOTLNAA4'){
            this.headingTextnew = 'Fund Feedback';
         this.summaryText = 'Summar of Cambridge Associates shared insights on select funds from Blackstone, KKR, Carlyle Group, and Apollo Global Management, highlighting their recent performance and investment focus.';
         this.notes = 'Blackstone Group:<br><br>Fund: Blackstone Capital Partners VIII<br><br>Description: The eighth global private equity fund focused on leveraged buyouts, primarily in North America and Europe.<br>Recent Performance: Positive trending growth with strong recent exits in the technology and healthcare sectors.<br>Comments: The fund has maintained consistent performance in line with past Blackstone funds.<br>Fund: Blackstone Real Estate Partners X<br><br>Description: A global real estate fund focusing on a variety of property types including office, hotel, retail, and industrial.<br>Recent Performance: Achieved notable returns through the acquisition and restructuring of distressed properties.<br>Comments: The real estate arm has shown resilience in fluctuating market conditions.<br>KKR (Kohlberg Kravis Roberts):<br><br>Fund: KKR Americas Fund XIII<br><br>Description: The fund primarily targets opportunities in the Americas, ranging from consumer retail to technology.<br>Recent Performance: Strong momentum with recent investments in the tech and e-commerce sector.<br>Comments: A diversified investment approach has led to consistent growth and high returns.<br>Fund: KKR Global Infrastructure Investors IV <br><br>Description: A fund focusing on infrastructure development and improvements globally.<br>Recent Performance: Key investments in renewable energy and telecommunications infrastructure.<br>Comments: This fund is in line with KKR\'s ESG initiatives, positioning it well for future growth.<br><br>Carlyle Group:<br><br>Fund: Carlyle Global Partners V<br><br>Description: A buyout fund targeting opportunities in various sectors globally.<br>Recent Performance: Positive returns driven by investments in pharmaceuticals and manufacturing.<br>Comments: Continues to execute its strategy effectively, outperforming many benchmarks.<br>Fund: Carlyle Europe Technology Partners IV<br><br>Description: Concentrates on tech opportunities across Europe.<br>Recent Performance: High growth attributed to recent technology shifts and digital transformations.<br>Comments: The fund\'s tech focus in the European market sets it apart, providing unique exposure.<br>Apollo Global Management:<br><br>Fund: Apollo Investment Fund X<br><br>Description: A diversified private equity fund focusing on distressed assets, corporate carve-outs, and opportunistic buyouts.<br> Recent Performance: Successful exits in the consumer retail sector have contributed to its robust performance.<br>Comments: The fund\'s opportunistic approach has paid off in the current market landscape.<br>Fund: Apollo Asia Private Credit Fund<br><br>Description: A credit fund targeting the Asian market, focusing on both distressed and performing credit opportunities.<br>Recent Performance: Strong performance driven by the restructuring of distressed assets in South-East Asia.<br>Comments: With the evolving credit landscape in Asia, the fund positions itself as a top performer in the region.'
         
         this.date = '02/06/2022';
         this.pillsSlide1 = [
            {
                id: '1',
                pillsIcon: 'standard:contact',
                pillsLabel: "Cambridge Associates",
            },
            {
                id: '2',
                pillsIcon: 'standard:contact',
                pillsLabel: "Blackstone Group",
            },
            {
                id: '3',
                pillsIcon: 'standard:account',
                pillsLabel: "KKR",
            },
            {
                id: '4',
                pillsIcon: 'standard:account',
                pillsLabel: "Carlyle Group",
            },
            {
                id: '5',
                pillsIcon: 'standard:account',
                pillsLabel: "Apollo Global Management",
            }
        ]
        }
     }

      
     closeModal() {
         // to close modal set isModalOpen tarck value as false
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isClipHomeTheme = false;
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
        this.isModalOpenview = false;
        this.isClipHomeTheme = false;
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
        //Added by Hema
        let recid;
        let message = { message :recid};
        publish(this.messageContext, messagingChannel, message);

        
    }
    
    handlesendEmailClick(event){
         console.log("hello")
        this.isModalOpenview = false;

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
         .pillcross_hide .slds-pill__remove{
            display:none;
         }`;
         this.template.querySelector('.maincont')?.appendChild(style);
        
     }
}