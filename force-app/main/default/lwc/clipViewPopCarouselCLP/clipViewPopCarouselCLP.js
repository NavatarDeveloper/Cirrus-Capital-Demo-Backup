import { LightningElement, track, api } from 'lwc';

export default class ClipViewPopCarouselCLP extends LightningElement {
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
     openModel_clip(slideNumber){
        this.isModalOpenview = true;
        this.setCurrentSlide(slideNumber);
        this.i=slideNumber;

        if(this.recordId=='a0p8c000007se6OAAQ' || this.recordId =='a0p8c000007rmmsAAA' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c000007sgM2AAI') {
            this.headingTextSlide1='Renewable Energy Investment Trends';
            this.summaryText1='';
            this.descriptionTextSlide1='The JPM Wealth Management Team analyzed the latest investment trends in the renewable energy space, noting increased interest in solar, wind, and battery storage solutions. A particular focus has been placed on the role of private capital in funding emerging clean technologies. Large funds such as Nexa Renewables and GreenTech Ventures have reported significant inflows, signaling strong investor sentiment towards ESG-compliant energy investments.';
            this.pillsSlide1 = [                
                
            ]
            this.dateSlide1='03/20/2024';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='ESG Hedge Fund Benchmarking – Clean Energy';
            this.summaryText2='';
            this.descriptionTextSlide2='In JPM’s latest ESG hedge fund benchmarking survey, Citadel and other leading hedge funds were evaluated based on their clean energy exposure, carbon footprint reductions, and alignment with Sustainable Development Goals (SDGs). Citadel reported a 35% increase in renewable investments, while some competitors lagged in ESG compliance. This data helps JPM refine its list of approved hedge funds that align with LPs seeking ESG-aligned opportunities.';
            this.pillsSlide2 = [
                
            ]
            this.dateSlide2='02/28/2024';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Co-Investment Strategy in Renewable Energy';
            this.summaryText3='';
            this.descriptionTextSlide3='Discussions with key LPs and hedge fund managers highlighted opportunities for co-investment in large-scale renewable projects. Citadel and other firms expressed interest in collaborative investments in offshore wind farms and hydrogen production. LPs like CalPERS are actively looking for co-investment deals that offer stable long-term returns. JPM will be structuring proposals to bring together LPs and hedge funds for joint investment opportunities in the green energy transition.';
            this.pillsSlide3 = [
                
            ]
            this.dateSlide3='02/10/2024';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Policy & Regulation Impact on Renewables';
            this.summaryText4='';
            this.descriptionTextSlide4='Regulatory updates from the latest climate legislation in the US and EU were analyzed to assess their impact on hedge fund allocations. Policies incentivizing clean energy tax credits and carbon reduction mandates are driving hedge funds to increase allocations in sustainable infrastructure and ESG-friendly portfolios. Funds that proactively align with these policies may gain a competitive advantage in attracting institutional capital.';
            this.pillsSlide4 = [
                
            ]
            this.dateSlide4='01/30/2024';
            this.iconNameSlide4='Meeting';

            this.headingTextSlide5='Energy Transition – Key Hedge Fund Moves';
            this.summaryText5='';
            this.descriptionTextSlide5='The shift from fossil fuels to renewable energy is accelerating, with hedge funds adjusting their portfolios accordingly. Citadel has increased its stake in green hydrogen projects and battery technology startups, while other funds are exploring decarbonization investment themes. JPM Wealth Management Team has noted a surge in inquiries from LPs regarding funds that are well-positioned in the energy transition space.';
            this.pillsSlide5 = [
                // {
                //     id: '1',
                //     pillsIcon: 'standard:user',
                //     pillsLabel: "Michele Chandler",
                // }
            ]
            this.dateSlide5='01/15/2024';
            this.iconNameSlide5='Meeting';

        }

        if(this.recordId=='a0p8c00000Bd9oGAAR') {
            this.headingTextSlide1='Energy Transition – Key Hedge Fund Moves';
            this.summaryText1='';
            this.descriptionTextSlide1='The shift from fossil fuels to renewable energy is accelerating, with hedge funds adjusting their portfolios accordingly. Citadel has increased its stake in green hydrogen projects and battery technology startups, while other funds are exploring decarbonization investment themes. JPM Wealth Management Team has noted a surge in inquiries from LPs regarding funds that are well-positioned in the energy transition space.';
            this.pillsSlide1 = [
                // {
                //     id: '1',
                //     pillsIcon: 'standard:user',
                //     pillsLabel: "Michele Chandler",
                // }
            ]
            this.dateSlide1='01/15/2024';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Policy & Regulation Impact on Renewables';
            this.summaryText2='';
            this.descriptionTextSlide2='Regulatory updates from the latest climate legislation in the US and EU were analyzed to assess their impact on hedge fund allocations. Policies incentivizing clean energy tax credits and carbon reduction mandates are driving hedge funds to increase allocations in sustainable infrastructure and ESG-friendly portfolios. Funds that proactively align with these policies may gain a competitive advantage in attracting institutional capital.';
            this.pillsSlide2 = [
                
            ]
            this.dateSlide2='01/30/2024';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Co-Investment Strategy in Renewable Energy';
            this.summaryText3='';
            this.descriptionTextSlide3='Discussions with key LPs and hedge fund managers highlighted opportunities for co-investment in large-scale renewable projects. Citadel and other firms expressed interest in collaborative investments in offshore wind farms and hydrogen production. LPs like CalPERS are actively looking for co-investment deals that offer stable long-term returns. JPM will be structuring proposals to bring together LPs and hedge funds for joint investment opportunities in the green energy transition.';
            this.pillsSlide3 = [
                
            ]
            this.dateSlide3='02/10/2024';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='ESG Hedge Fund Benchmarking – Clean Energy';
            this.summaryText4='';
            this.descriptionTextSlide4='In JPM’s latest ESG hedge fund benchmarking survey, Citadel and other leading hedge funds were evaluated based on their clean energy exposure, carbon footprint reductions, and alignment with Sustainable Development Goals (SDGs). Citadel reported a 35% increase in renewable investments, while some competitors lagged in ESG compliance. This data helps JPM refine its list of approved hedge funds that align with LPs seeking ESG-aligned opportunities.';
            this.pillsSlide4 = [
                
            ]
            this.dateSlide4='02/28/2024';
            this.iconNameSlide4='Meeting';

            this.headingTextSlide5='Renewable Energy Investment Trends';
            this.summaryText5='';
            this.descriptionTextSlide5='The JPM Wealth Management Team analyzed the latest investment trends in the renewable energy space, noting increased interest in solar, wind, and battery storage solutions. A particular focus has been placed on the role of private capital in funding emerging clean technologies. Large funds such as Nexa Renewables and GreenTech Ventures have reported significant inflows, signaling strong investor sentiment towards ESG-compliant energy investments.';
            this.pillsSlide5 = [                
                
            ]
            this.dateSlide5='03/20/2024';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide5='Meeting';

        }

        
        else if(this.recordId=='a0p8c00000BufaWAAR') { 
            this.headingTextSlide1='Notes from Emerging Tech Conference  in Singapore';
            this.summaryText1 = '';
            this.descriptionTextSlide1='Emerging technologies in Asia are driving innovation, economic growth, and regional competitiveness. They are also shaping the way people live, work, and interact with technology in the region.\n1.	Mobile-First Technology: In many emerging markets, mobile devices are the primary means of accessing the internet. This has led to a surge in mobile applications, mobile payment systems, and mobile-focused services. Companies often design their products and services with a mobile-first approach to cater to this user base.\n2.	Fintech: Financial technology (fintech) is booming in emerging markets. Mobile banking, digital wallets, and peer-to-peer lending platforms are becoming increasingly popular, especially in areas with limited access to traditional banking services.\n3.	E-commerce: E-commerce platforms are expanding rapidly in emerging markets. These platforms provide opportunities for small businesses and entrepreneurs to reach a wider customer base and participate in the global economy.\n4.	Agricultural Technology (Agtech): In regions with significant agricultural industries, agtech solutions are gaining traction. These technologies include precision farming, crop monitoring with drones, and digital marketplaces for farmers.\n5.	Healthtech: Healthcare in emerging markets is often under-resourced. Healthtech innovations like telemedicine, wearable health devices, and remote patient monitoring are helping bridge the healthcare gap and improve access to medical services.\n6.	Renewable Energy: Access to reliable and clean energy sources is a challenge in many emerging markets. Renewable energy solutions such as solar power and small-scale hydroelectric projects are becoming more prevalent to address this issue.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide1='03/30/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Investment Opportunities in Africa';
            this.summaryText2='';
            this.descriptionTextSlide2='Investment opportunities in Africa are diverse and dynamic, offering potential for growth in various sectors. Here are some key investment opportunities in Africa:\n1.	Agriculture and Agribusiness: Africa has vast arable land and a growing population. Investment in agriculture, including crop production, agribusiness, and value-added processing, can yield significant returns. Opportunities exist in areas such as food processing, export crops, and sustainable farming practices.\n2.	Renewable Energy: Africa is in need of reliable and clean energy sources. Investments in solar, wind, hydroelectric, and biomass energy projects are on the rise. Governments and international organizations are promoting renewable energy development, making this sector attractive for investors.\n3.	Infrastructure Development: The lack of adequate infrastructure in many African countries presents opportunities in areas like transportation (roads, railways, airports), energy infrastructure, and telecommunications. Public-private partnerships (PPPs) are often used to fund and develop infrastructure projects.\n4.	Real Estate: Rapid urbanization in African cities is driving demand for housing and commercial properties. Investments in real estate, including residential and commercial developments, can be lucrative, especially in growing urban centers.\n5.	Consumer Goods and Retail: Africa\'s middle class is expanding, leading to increased consumer spending. Investment opportunities exist in retail, fast-moving consumer goods (FMCG), e-commerce, and franchising.\n6.	Technology and ICT: Africa\'s tech ecosystem is growing, with a focus on fintech, edtech, healthtech, and agritech. Investments in startups, digital infrastructure, and innovative technology solutions can be highly profitable.\n7.	Mining and Natural Resources: Africa is rich in mineral resources, including gold, diamonds, copper, and oil. Mining and extractive industries offer investment opportunities, but they may involve complex regulatory and environmental considerations.\n8.	Tourism and Hospitality: Africa boasts diverse landscapes and cultural attractions. Investment in hotels, resorts, tour operators, and travel-related services can tap into the growing tourism industry.\n9.	Financial Services: Expanding access to financial services in underserved markets is a priority. Investments in banking, microfinance, insurance, and mobile banking services can be rewarding.\n10.	Healthcare: The demand for quality healthcare services and facilities is increasing. Opportunities exist in healthcare infrastructure development, pharmaceuticals, medical equipment, and telemedicine.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                }
            ]
            this.dateSlide2='02/10/2023';
            this.iconNameSlide2='Clip';            
        }

        else  if(this.recordId=='a0p8c00000BVGeZAAX') { 
            this.headingTextSlide1='Current Trends for Large PE Funds';
            this.summaryText1 = '';
            this.descriptionTextSlide1='Some of the prominent trends in large private equity funds as of 2022 included:\n1.	Increased Focus on ESG (Environmental, Social, and Governance) Factors: Private equity funds were placing a growing emphasis on integrating ESG criteria into their investment decisions. This trend was driven by investor demand, regulatory pressure, and a recognition of the long-term financial risks and opportunities associated with ESG considerations.\n2.	Tech and Healthcare Investments: Large private equity funds continued to invest heavily in technology and healthcare sectors. The COVID-19 pandemic accelerated digital transformation and innovation in healthcare, making these areas particularly attractive for investors.\n3.	Growth Equity and Late-Stage Venture Capital: Some private equity firms were expanding into growth equity and late-stage venture capital, seeking opportunities in high-growth companies that were not yet ready for traditional IPOs but had substantial potential.\n4.	Increased Competition for Deals: As more capital flowed into private equity, there was intense competition for quality deals. This led to elevated valuations and made it challenging to find attractively priced assets.\n5.	Specialization and Niche Strategies: Many large private equity funds were adopting specialized or niche investment strategies to find unique opportunities. This could involve sector-specific expertise or geographic specialization.\n6.	Co-Investments: Co-investing alongside limited partners (LPs) became more common, allowing LPs to have more direct exposure to specific investments and potentially reduce fees.\n7.	Longer Holding Periods: Some private equity firms were extending their typical holding periods for portfolio companies, recognizing that more extended ownership could yield better returns and allow for more substantial operational improvements.\n8.	Use of Data Analytics and Technology: Private equity funds were increasingly leveraging data analytics, artificial intelligence, and machine learning to identify investment opportunities, enhance due diligence, and improve portfolio company performance.\n9.	Secondary Market Transactions: Secondary transactions, where investors buy and sell existing private equity fund interests on the secondary market, were growing in popularity. This provided liquidity for investors and allowed them to rebalance their portfolios.\n10.	Focus on Value Creation: Large private equity funds were placing a stronger emphasis on actively managing and adding value to their portfolio companies through operational improvements, cost efficiencies, and strategic initiatives.\n11.	Regulatory Scrutiny: Regulatory bodies were paying closer attention to the private equity industry, leading to potential changes in regulations related to fees, disclosures, and investor protections.\n12.	Global Expansion: Some private equity firms were expanding their geographic footprint to tap into emerging markets and diversify their portfolios.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide1='05/25/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Challenges in the PE Industry';
            this.summaryText2='';
            this.descriptionTextSlide2='Some of the key challenges facing large private equity funds:\n1.	Deal Sourcing and Competition: Finding attractive investment opportunities in a competitive landscape can be challenging. As more capital flows into private equity, there\'s increased competition for quality deals, which can drive up valuations and reduce potential returns.\n2.	Valuation Pressures: Elevated valuations for target companies can make it difficult to acquire assets at reasonable prices, potentially leading to lower returns on investment.\n3.	Raising Sufficient Capital: While large private equity funds have significant capital at their disposal, raising and deploying this capital efficiently and in line with their investment strategies can be a complex task, especially as funds continue to grow in size.\n4.	Exit Challenges: Exiting investments at the right time and for the desired return can be challenging, particularly in volatile markets. A lack of suitable exit opportunities can impact fund performance.\n5.	Regulatory and Compliance Risks: Regulatory changes and increased scrutiny from regulators can lead to compliance challenges for large private equity funds. Meeting reporting and regulatory requirements can be resource-intensive.\n6.	Operational Efficiency: Managing a large and diversified portfolio of investments requires effective operational infrastructure and expertise. Ensuring operational efficiency and cost control is crucial.\n7.	Risk Management: Private equity investments inherently involve risks, including market risk, operational risk, and liquidity risk. Funds need to have robust risk management strategies in place to mitigate these risks effectively.\n8.	Portfolio Diversification: Achieving proper diversification within the portfolio to spread risk can be challenging, particularly when funds are heavily invested in specific sectors or geographies.\n9.	Talent Acquisition and Retention: Attracting and retaining top talent, including investment professionals, operational experts, and support staff, is critical for fund success. Competition for skilled professionals is fierce.\n10.	Environmental, Social, and Governance (ESG) Integration: Integrating ESG factors into investment decisions and portfolio management requires dedicated efforts and expertise. Meeting ESG expectations from investors and regulators is increasingly important.\n11.	Liquidity Management: Managing the liquidity needs of investors while maintaining a long-term investment horizon can be a delicate balancing act, especially during market downturns or financial crises.\n12.	Cybersecurity and Data Privacy: Protecting sensitive investment data and maintaining cybersecurity is a growing concern, given the potential risks of data breaches and cyberattacks.\n13.	Geopolitical and Economic Uncertainty: Political instability, trade tensions, and economic uncertainties in various regions can impact the performance of international investments.\n14.	Exit Timing: Timing the exit of portfolio companies to maximize returns can be challenging, and delays or suboptimal exit conditions can affect fund performance.\n15.	Changing Investor Expectations: Meeting the evolving demands and expectations of institutional and individual investors, including those related to transparency, fee structures, and ESG considerations, is an ongoing challenge.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                }
            ]
            this.dateSlide2='04/10/2023';
            this.iconNameSlide2='Clip';            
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
// jagriti 11 -  nov