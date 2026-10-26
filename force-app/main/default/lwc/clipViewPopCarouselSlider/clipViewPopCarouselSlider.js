import { LightningElement, track, api} from 'lwc';

export default class ClipViewPopCarouselSlider extends LightningElement {
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;
    isModalOpenviewThreeSlider =false;
    iconStandard = "standard:event";
    iconTitle = "Meeting";

    currentSlide = 0;
    firstSlide = false;
    secoundSlide = false;
    thirdSlide = false;
    forthSlide = false;
    fifthSlide = false;

    @track isModalOpenviewTwoSlide = false;
    @track isModalOpenviewTwoSlideID = false;

    setCurrentSlide(slideNumber){
        this.currentSlide=slideNumber;
        this.firstSlide = false;
        this.secoundSlide = false;
        this.thirdSlide = false;
        this.forthSlide = false;
        this.fifthSlide = false;
        if(slideNumber==1){
            this.firstSlide = true;
        }
        if(slideNumber==2){
            this.secoundSlide = true;
        }
        if(slideNumber==3){
            this.thirdSlide = true;
        }
        if(slideNumber==4){
            this.forthSlide = true;
        }
        if(slideNumber==5){
            this.fifthSlide = true;
        }
        const items= this.template.querySelectorAll('.slds-carousel__panel');
        if(items.length == slideNumber){
            this.getdisabled = true;
        }
        if(1 == slideNumber){
            this.prevdisableButton = true;
        }
    }
    
    @api
     openModal_clipRowIdsss(slideNumber){
        alert("hello");
        this.setCurrentSlide(slideNumber);
        this.i = slideNumber;
        this.isModalOpenviewTwoSlideID = true;
        if(this.recordId=='a0p3t00000gnKcvAAE'){
        this.headingTextSlide1='Investor Committee Talking Points';
        this.summaryText1='Key discussion points for the conference';
        this.descriptionTextSlide1='Here are the focus areas for each investor:\n\nAllianz: Allianz has had some changes in personnel and we also have a couple of investment opportunities\n•	Chris Hammer joined the team a couple of months back and this is our first chance to meet in person\n•	We have two investment opportunities being pursued – one in our growth fund and another directly in one of our properties.\n\nAXA Group: This is a relatively new relationship with good long-term potential.\n•	We need to spend time with them educating them on our portfolio and investment philosophy. We are planning to organize a meeting with key members of our transactions team\n•	There is initial interest in a direct investment in Grove Park Properties. Our objective is to move them forward in their investment process\n\nCalstrs: Calstrs is one of the our largest investors. Samantha and Joel are going to attend the conference this year.\n•	We need to make sure that Samantha and Joel get to meet more members of our team\n•	This is a good opportunity for us to introduce some of the new products that we are planning to launch later this year. Samantha is an advocate and will provide honest opinions';
        this.pillsSlide1 = [                
            {
                id: '1',
                pillsIcon: 'standard:account',
                pillsLabel: "Allianz",
            },
            {
                id: '2',
                pillsIcon: 'standard:account',
                pillsLabel: "AXA Group",
            },
            {
                id: '3',
                pillsIcon: 'standard:account',
                pillsLabel: "Calstrs",
            }
        ]
        this.dateSlide1='02/15/2024';
        //this.assignedto='Robert Lozano';
        this.iconNameSlide1='Meeting';

        this.headingTextSlide2='Allianz Executive Summary';
        this.summaryText2='Summary of our relationship with Allianz';
        this.descriptionTextSlide2='Allianz has been an investor since 2015 and has steadily increased their investments in our products every year. Although the initial investments were in our fund strategy, they started making direct investments from 2019.\n\nMargot is our main point of contact for fund investments while Ralph plays that role for any direct investments. We have been working with both Margot and Ralph for several years and have a very good working relationship. Late last year, Chris Hammer was brought into the team, replacing Alphonso Beck (both Ralph and Margot now report to Chris). A key focus for 2024 will be for us to establish a relationship with Chris.\n\nMargot had mentioned recently that Allianz is looking to diversify their geographical risk and will be looking at investment in markets they are light on. We need to get more information about this strategy and start positioning some of our specialized products focused on Emerging Markets, Asia, as well as Southern Africa\n\nWe currently have multiple investment opportunities being discussed with Allianz:\n•	Cirrus Fund IV is in Due Diligence while Cirrus Asia and Cirrus Growth funds are in early stages\n•	They are considering investing directly in multiple properties this year';
        this.pillsSlide2 = [
            {
                id: '1',
                pillsIcon: 'standard:account',
                pillsLabel: "Allianz",
            },
            {
                id: '2',
                pillsIcon: 'standard:contact',
                pillsLabel: "Margot Wirth",
            },
            {
                id: '3',
                pillsIcon: 'standard:contact',
                pillsLabel: "Ralph Smith",
            }
        ]
        this.dateSlide2='02/01/2024';
        this.iconNameSlide2='Meeting';
        
        /////////// 20Feb2024 starts//////////////
        this.headingTextSlide3='Capitalizing on Urbanization Trends with Cirrus IR Fund IV';
        this.summaryText3='Highlighting Cirrus IR Fund IVs strategy to capitalize on urbanization trends, focusing on investments in high-growth urban areas.';
        this.descriptionTextSlide3='Allianz has been an investor since 2015 and has steadily increased their investments in our products every year. Although the initial investments were in our fund strategy, they started making direct investments from 2019.\n\nMargot is our main point of contact for fund investments while Ralph plays that role for any direct investments. We have been working with both Margot and Ralph for several years and have a very good working relationship. Late last year, Chris Hammer was brought into the team, replacing Alphonso Beck (both Ralph and Margot now report to Chris). A key focus for 2024 will be for us to establish a relationship with Chris.\n\nMargot had mentioned recently that Allianz is looking to diversify their geographical risk and will be looking at investment in markets they are light on. We need to get more information about this strategy and start positioning some of our specialized products focused on Emerging Markets, Asia, as well as Southern Africa\n\nWe currently have multiple investment opportunities being discussed with Allianz:\n•	Cirrus Fund IV is in Due Diligence while Cirrus Asia and Cirrus Growth funds are in early stages\n•	They are considering investing directly in multiple properties this year';
        this.pillsSlide3 = [
            {
                id: '1',
                pillsIcon: 'standard:account',
                pillsLabel: "Allianz",
            },
            {
                id: '2',
                pillsIcon: 'standard:contact',
                pillsLabel: "Margot Wirth",
            },
            {
                id: '3',
                pillsIcon: 'standard:contact',
                pillsLabel: "Ralph Smith",
            }
        ]
        this.dateSlide3='1/15/2024';
        this.iconNameSlide3='Meeting';

        this.headingTextSlide4='Central Europe\s Urban Transformation';
        this.summaryText4='Focusing on Central Europe\s urban transformation and its impact on the real estate investment landscape.';
        this.descriptionTextSlide4='Central Europe\s urban centre is undergoing a transformation, driven by economic growth, technological advancements, and a shift towards more liveable, sustainable cities.\n This urban evolution is creating diverse investment opportunities in mixed-use developments, smart city projects, and urban regeneration initiatives. \n Recent market information underscores the region\s appeal to investors seeking exposure to a mix of traditional and innovative real estate ventures. \n Central Europe\s strategic location, combined with its growing tech sector, is particularly attractive to investors aiming to diversify their portfolios with assets positioned to benefit from long-term urbanization and digitalization trends. \n For LPs, the region offers a compelling mix of stability and growth potential, underpinned by an improving economic climate and increasing integration with the broader European market.';
        this.pillsSlide4 = [
            {
                id: '1',
                pillsIcon: 'standard:account',
                pillsLabel: "Allianz",
            },
            {
                id: '2',
                pillsIcon: 'standard:contact',
                pillsLabel: "Margot Wirth",
            },
            {
                id: '3',
                pillsIcon: 'standard:contact',
                pillsLabel: "Ralph Smith",
            }
        ]
        this.dateSlide4='1/15/2024';
        this.iconNameSlide4='Meeting';
        ////////////20 Feb 2024 ends//////////////
        }
     }

     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpenview = false;
         this.isModalOpenviewTwoSlide = false;
         this.isModalOpenviewThreeSlider = false;
         this.isModalOpenviewTwoSlideID = false;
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
}