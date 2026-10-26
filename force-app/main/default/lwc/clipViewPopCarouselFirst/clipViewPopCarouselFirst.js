import { LightningElement, track, api } from 'lwc';

export default class ClipViewPopCarouselFirst extends LightningElement {

    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;
    iconStandard = "standard:event";
    iconTitle = "Meeting";

    currentSlide = 0;
    firstSlide = false;
    secoundSlide = false;
    thirdSlide = false;
    forthSlide = false;
    fifthSlide = false;
    isModalOpenviewTwooSlide=false;

    @track isModalOpenviewTwoSlide = false;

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
     openModal_clip(text, text2) {
        this.setCurrentSlide(text2);
         // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;
        this.recordId = text;
        if(this.recordId=='a0p3t00000VlvRnAAJ' || this.recordId=='a0p3t00000ZztLVAAZ' || this.recordId=='a0p3t00000ZztLaAAJ') {
            this.headingTextSlide1='Challenges in the renewables industry';
            this.summaryText1='The renewables industry, which includes solar, wind, hydro, geothermal, and biomass energy, is facing several challenges that are hindering its growth and development.';
            this.descriptionTextSlide1='1. Cost: While the cost of renewable energy technologies has decreased significantly over the years, it still remains a challenge for the industry to compete with conventional energy sources like coal and natural gas. This is especially true for large-scale renewable energy projects.\n2. Intermittency: Renewable energy sources like wind and solar are intermittent, meaning they can only generate electricity when the wind is blowing or the sun is shining. This makes it difficult to rely solely on renewable energy sources for electricity.\n3. Storage: Energy storage technologies like batteries are still expensive and not yet efficient enough to store large amounts of renewable energy for long periods of time. This limits the ability of renewables to provide electricity during periods of high demand or when the wind isn\'t blowing or the sun isn\'t shining.\n4. Grid infrastructure: The existing electricity grid infrastructure was not designed to accommodate large amounts of intermittent renewable energy sources. Upgrades to the grid are needed to accommodate the integration of renewable energy sources into the grid.\n5. Policy and regulatory barriers: Policy and regulatory barriers can create obstacles for the development and deployment of renewable energy technologies. This includes policies that favor conventional energy sources over renewables, as well as regulations that make it difficult for renewable energy projects to obtain financing or permits.\n6. Public perception: Finally, there are still some misconceptions and negative perceptions about renewable energy technologies among the public. This can create resistance to the development of renewable energy projects in certain communities';
            this.pillsSlide1 = [                
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide1='03/30/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Meeting Prep CalSTRS meeting';
            this.summaryText2='Collated intelligence about hydro from past meeting intel with Rick Rozman, John Harper and KPMG';
            this.descriptionTextSlide2='From the meeting with Rick Rozman: Long-sizzling interest in green hydrogen ignited with the IRA’s enactment in August 2022. The law’s $3 per kilogram tax credit for eligible “clean” hydrogen could make it price-competitive with higher carbon “gray” hydrogen in much of the country. While challenges such as lack of infrastructure still make hydrogen uneconomic for some uses, new IRA-driven economics could open avenues for renewable energy developers and producers to benefit in 2023. From our Cyber expert, John Harper: One sign that the renewable energy industry is maturing is that it’s increasingly the target of cyberattacks. Cyber threats are expected to rise in 2023 and beyond as the clean energy transition progresses, focusing on both utility-scale and distributed renewable energy resources. Utilities and renewable developers are also expected to continue staffing up cybersecurity departments amid a growing gap in qualified cybersecurity talent. From KPMG: By mid-2022, the US offshore wind project development pipeline had grown to more than 40 gigawatts (GW) of potential generating capacity across 12 states. Currently, just 42 megawatts (MW) of capacity is operational, about 1 GW is under construction, and almost 19 GW is in the permitting phase. A further 20 GW is in the siting and planning phases and will likely take many more years to develop. So, the next few years could be critical for addressing challenges to unlock that growth.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG - Energy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide2='02/10/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Asia Pacific Petroleum Conference 2022, Singapore';
            this.summaryText3='Internal Notes From Asia Pacific Petroleum Conference 2022';
            this.descriptionTextSlide3='Saudi Aramco raised its multi-billion dollar investment in China by finalizing and upgrading a planned joint venture in northeast China and acquiring an expanded stake in a privately controlled petrochemical group. Aramco agreed to acquire a 10% stake in privately controlled Rongsheng Petrochemical Co Ltd for about $3.6 billion. From Deloitte report: By practicing capital discipline and focusing on cash flow generation and payout, the global upstream industry is projected to generate its highest-ever free cash flows of $1.4 trillion by the end of 2022 (at an assumed annual Brent oil price of $106 per barrel). Now all eyes are on upstream companies to see if they will continue to prioritize shareholder payouts or increase their hydrocarbon reinvestment rate, driven by the urgency to provide affordable energy to the world. Supportive policies, in combination with higher O&G cash flows in 2022, have enabled O&G companies to increase investment in clean energy. While this investment is expected to continue increasing, several factors could influence the pace of investment or shift the clean energy focus over the next 12 months.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG – Energy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide3='11/15/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Summary of Key Conversations with Investors';
            this.summaryText4='Sector intel from various Investment banks';
            this.descriptionTextSlide4='Houlihan Lokey – Jonathan talked to them last week, he is taking point on two opportunities they are working on. Mizuho – No one in our team seems to have talked to them in 12 months. Who should be covering? Raymond James – We have a meeting coming up with them next month. Team researching items for the meetingStephens – We have a lot going on with them that we need to coordinate. Rick, Scott, and Lisa and engaged with different bankers. Will consolidate notes from all conversations.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG – Energy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Houlihan Lokey",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Raymond James",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Stephens",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mizuho",
                }
            ]
            this.dateSlide4='04/10/2022';
            this.iconNameSlide4='Meeting';

            this.headingTextSlide5='Renewables Q&A';
            this.summaryText5='List of open questions that we need help on';
            this.descriptionTextSlide5='1. Does anyone have knowledge about the regulation that congress passed last year about privacy in the CX industry? 2. What are some conferences / events our team should attend? 3. Besides Peter Walter, are there any other experts we know in this sector? 4. Is there any application of AI technology (or something like ChatGPT) in this sector?';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG – Energy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide5='01/04/2023';
            this.iconNameSlide5='Meeting';

        } 

        else if(this.recordId=='a0p3t00000ZKlH7AAL'){
            this.headingTextSlide1='Buyout Update';
            this.summaryText1='';
            this.descriptionTextSlide1='RM’s are seeing positive interest from investors based in the US and Asia, while EU investors are mixed.\n\nSeems most of the money will come from the US and Asia with weak investment from EU.\n\nWill communicate with the RM in EU to dig deeper on the reasons why interest is low and report back.';
            this.pillsSlide1 = [                
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mihir Kothari",
                }
            ]
            this.dateSlide1='03/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Emerging Tech Fund';
            this.summaryText2='';
            this.descriptionTextSlide2='Investor community is sending mixed signals.\n\nInvestors with technical backgrounds express lots of interest and want to learn more about our strategy. There is a strong pipeline of investors, but the movement of the pipeline is slower than expected. While some of it can be attributable to the market turbulence, the RMs are running into more risk and governance related compliance issues with some of the larger pension funds. It is a time consuming process, with lots of internal approvals needed before the response can be submitted back to the investors\n\nInvestors that don’t invest in technology or technology expertise think the fund is too risky due to recent Crypto news, exposure to money-laundering, and other funds closing.\n\nI think we need to enable the RM’s with additional materials to educate non-technical investors on the strategy and bring in an expert they can use to educate themselves and the investors. In addition, a larger support team is needed that can take over the administrative tasks from the RMs. This will allow an RM to focus their time more on selling related activities';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mihir Kothari",
                }
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Investor Insights';
            this.summaryText3='';
            this.descriptionTextSlide3='Hey Christine,\n\nFound some interesting insights from recent meetings with Investors.\n\nCalSTRS\n\nMargot indicate that their appetite for Co-Investments has increased, they\'re main interest is in manufacturing, retail, real estate and transportation.\n\nHandrymon\n\nJermone indicated that they\'re starting to look for additional returns by doing Co-Investments in Tech companies.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Scott Goldchain",
                }
            ]
            this.dateSlide3='12/22/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='US Report';
            this.summaryText4='';
            this.descriptionTextSlide4='The US RM team have been interacting with 70% of our US investor base. We’re currently pitching 15 different products with 12 products moving through the fundraising process with low declines and overwhelmingly positive feedback from meetings and calls.\nThree of the 15 products that are getting little interest seems to stem from the strategy, Pre-IPO and Asian / Chinese Investment focus. We need to evaluate internally what we would expect from offering these types of funds to our US based Investor, since the winds seem to be blowing in the opposite direction.\nWe are also seeing a marked shift overall across the investors as they are looking to put more money into the alternative market. That is reflecting in larger ticket sizes especially from the public pension funds.\nAnother trend we are seeing is the reliance on investment consultants, especially the larger institutional investors. These investors use consultants for both strategic as well as execution services. This has provided a bit of a challenge for us since we have traditionally maintained relationships directly with investors. RMs currently do not have any outreach or communication strategy for consultants. While the strong market has mitigated that risk, we will need to invest in these consulting relationships seriously to be able to manage this in the long run';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mihir Kothari",
                }
            ]
            this.dateSlide4='03/20/2022';
            this.iconNameSlide4='Meeting';

            this.headingTextSlide5='Blockchain Fund';
            this.summaryText5='';
            this.descriptionTextSlide5='Market response has been mixed after speaking to multiple existing investors about our new Blockchain product.\n\nMajority of investors are confused about the technology and how it\'s different from bitcoin. People who have good technical background seem bullish and want to learn more.\n\nThe firms that are confused on the technology need some educating on the fund\'s strategy, the underlying technology, and the capaiblities beyond crypto.';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Scott Goldchain",
                }
            ]
            this.dateSlide5='03/15/2021';
            this.iconNameSlide5='Meeting';
        }

        else if(this.recordId=='a0p3t00000e9yQxAAI'){
            this.headingTextSlide1='Buyout Update';
            this.summaryText1='Blackstone and Goldman Sachs make significant global real estate capital raises.';
            this.descriptionTextSlide1='Recent global real estate private capital raises have been significant, with Blackstone Inc raising $30.4 billion for its latest fund, marking it as the largest real estate or private equity drawdown fund ever raised. The global capital raising for non-listed real estate investment in 2021 reached €254 billion, a 107% increase from 2020, and surpassed the pre-pandemic record of €196 billion in 2019. Goldman Sachs Group’s asset-management arm also raised $3.5 billion for its West Street Real Estate Investment Partners fund, indicating a strong investor interest in global real estate.';
            this.pillsSlide1 = [                
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide1='08/25/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Emerging Tech Fund';
            this.summaryText2='CDC Group likely to invest in South African real estate, expanding its African portfolio.';
            this.descriptionTextSlide2='CDC Group Plc, the development finance wing of the UK government, is considering expanding its investments in the African housing and construction sector, focusing on South Africa. This move signifies CDC\'s commitment to the region, as it has already backed more than three dozen companies and funds there. The investment is a strategic decision aligning with the group\'s broader investment objectives in emerging markets.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "CDC Group",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide2='09/09/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Investor Insights';
            this.summaryText3='Diverse set of investors committed to Cirrus IR Real Estate III.';
            this.descriptionTextSlide3='Investors in Cirrus IR Real Estate III included RAAY Global Investments, CDC Group, Premji Invest, Partners Group, Burman Family Holding, University of Chicago Endowment, Teachers Retirement System of the State of Illinois, Utah School and Institutional Trust Funds, Wyoming State Loan and Investment Board. Each investor\'s commitment demonstrates a diverse interest in real estate investment strategies, highlighting their confidence in the fund\'s potential.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate III",
                }
            ]
            this.dateSlide3='07/14/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='US Report';
            this.summaryText4='Savills Investment Management expands European real estate portfolio with a new acquisition.';
            this.descriptionTextSlide4='Savills Investment Management recently acquired a business park in Germany for its European Urban Logistics & Industrial Fund, marking its first asset for this fund. The fund focuses on high-quality urban logistics and light industrial properties in Europe. Savills IM’s approach involves acquiring and improving existing assets and developing new ones, indicating a strategic expansion in European real estate.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Savill Investment Management",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide4='09/18/2023';
            this.iconNameSlide4='Meeting';

            this.headingTextSlide5='Blockchain Fund';
            this.summaryText5='APAC region sees varied investor interest with a focus on Japan and Australia, amid capital-raising challenges.';
            this.descriptionTextSlide5='In the APAC region, Japan and Australia are expected to be the most attractive markets for institutional investors. However, capital-raising in APAC is currently under pressure due to global market dynamics. There is a growing interest in private credit and bespoke investment products, reflecting a shift in investment strategies. Environmental, Social, and Governance (ESG) considerations have also become increasingly important in investment decisions within the APAC real estate market.';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Asian Private Equity LPs",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide5='08/24/2023';
            this.iconNameSlide5='Meeting';
        }
        
    

     }

     @api 
     openModal_clip2(text){
        
        this.isModalOpenviewTwoSlide = true;
        this.recordId = text;
        if(this.recordId=='0013t00002dRdeQAAS') {
            this.headingTextSlide1='Allianz Meeting Prep';
            this.summaryText1='Management Meeting Preperationg for Project Screen. Summary of previous Management meeting notes';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [                
                /*{
                    
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                    
                }*/
            ]
            this.dateSlide1='';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Project Radial Meeting';
            this.summaryText2='Deal and Relationship summary for Management Meeting';
            this.descriptionTextSlide2='';
            this.pillsSlide2 = [
                /*{
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG - Energy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }*/
            ]
            this.dateSlide2='';
            this.iconNameSlide2='Meeting';

        }
     }

     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpenview = false;
         this.isModalOpenviewTwoSlide = false;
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
     @track prevdisableButton = false;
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
    prevslide(event){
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