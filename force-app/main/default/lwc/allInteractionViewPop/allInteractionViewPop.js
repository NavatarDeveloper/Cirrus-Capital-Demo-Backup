import { LightningElement, track, api } from 'lwc';

export default class AllInteractionViewPop extends LightningElement {
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;
    interactionType = '';
    summaryText = '';
    @api
    //heading="";
     openModal(recordsID) {
         // to open modal set isModalOpen tarck value as true
         this.isModalOpenview = true;
        //  setTimeout(() => {
 
        //      let sectmodal = this.template.querySelector(".slds-modal");
        //      let bodyClose = sectmodal.closest('body');
        //      bodyClose.style.overflow = "hidden";
        //      console.log(bodyClose,'bodyClose');
 
        //  }, 0);

        
        
       if(recordsID=="a0p8c000007rmmsAAA" || recordsID == 'a0p8c000007sgM2AAI'){
            
            this.headingA="Updates from Elon Musk";
            this.notesA="Elon said he meet with Donal CEO of CleanBay Renewables. Elon shared the following intel about CleanBay:<br> - CleanBay created utility-scale bioconversion facilities intended to fully recycle litter waste and produce clean power.<br> - CleanBay looking to expand the offering to new parts of the state then expand to other states with the goal to head internationally.<br> - CleanBay management team have indicated that they’re busy for the next 6 month then considering strategic investment interests Elon said he will share more information as he continues to engage with CleanBay management team Elon said he had a meeting last week with Waterford Services, they making waves in the Energy Storage space with new technology and offerings. Waterford’s strategic plan will be to expand their offerings through inorganic growth over the next 2 years.<br><br>Nothing will happen here for a while but will keep us posted. Elon also mentioned few other companies that he’ll be engaging with soon, Inprova Group and Cloudity. Elon said he will share more information in our next meeting.";
            this.userA="Robert Lozano";
            this.dateA="01/05/2023";
            this.tag1A="Lauren Murphy";
            this.tag2A="Elon Musk";
            this.tag3A="ESG -Energy";
            this.tag4A="CleanBay Renewables";
            this.tag5A="Houlihan Lokey";
            this.tag6A="Waterford Services";
            this.tag7A="Inprova Group";
            this.tag8A="Cloudity";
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
            this.isPills5A=true;
            this.isPills6A=true;
            this.isPills7A=true;
            this.isPills8A=true;

            this.heading="Meeting with Houlihan Lokey regarding potential merger";
            this.notes="•The purpose of the meeting was to discuss the potential purchase of Senture.<br>•	Robert Lozano expressed interest in exploring the possibility of a pruchase and asked for more information about Senture’s financials, market position, and growth prospects.<br>•	Chris Powers provided an overview of Senture’s financials, highlighting its strong revenue growth and profitability.<br>•	Christine asked about the potential synergies between the two other companies and whether the merger would create value for shareholders.<br>•	Bob Johnson explained that there were several areas where the companies could achieve synergies, including cost savings and cross-selling opportunities.<br>•	The parties agreed to continue discussions and exchange more detailed financial information before making any final decisions.<br>•	Chris Powers thanked Roberto and Christine for their time and reiterated his firm's commitment to working towards a successful merger.";
            this.user="Robert Lozano";
            this.date="03/30/2023";
            this.tag1="Chris Powers";
            this.tag2="Robert Lozano";
            this.tag3="Christine Wilkinson";
            this.tag4="Senture";
            this.tag5="Houlihan Lokey";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:contact";
            this.tagIcon3="standard:contact";
            this.tagIcon4="standard:account";
            this.tagIcon5="standard:account";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=true;
            this.isPills5=true;

            this.headingB="Lisa Update";
            this.notesB="Lisa said she's now focusing on AI and no longer focusing on Energy sector.\n\nLisa said she has a few AI opportunities which she would love to share. Lisa named the following: Nvidia, OpenAI, ARM Holdings";
            this.userB="Robert Lozano";
            this.dateB="03/30/2023";
            this.tag1B="Lauren Murphy";
            this.tag2B="Lisa Lippe";
            this.tag3B="ESG -Energy";
            this.tag4B="William Blair & Company";
            this.tag5B="Nvidia";
            this.tag6B="OpenAI";
            this.tag7B="ARM Holdings";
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
            this.isPills4B=true;
            this.isPills5B=true;
            this.isPills6B=true;
            this.isPills7B=true;

       }
       else if(recordsID=='a0F8c00000o4SAKEA2') {
        this.headingA="Meeting with Cambridge";
        this.notesA="Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio";
        this.userA="";
        this.dateA="09/15/2023";
        

        this.headingB="Due Diligence Support";
        this.notesB="The purpose of the call was to discuss observations from the due diligence work that was going on. Met with the project team from Cambridge. They shared their draft document with us. Preliminary findings highlighted a couple of high risk areas with relation to geo-political issues";
        this.userB="Margot Wirth, Harry Keiley, Vic Kotecha";
        this.dateB="06/08/2023";
        this.tag1B="Chris Powers";

        this.heading="Investment Terms Review";
        this.notes="Met with Margot from OEP to discuss the investment terms. We had red-lined their standard terms and sent it over to them a few weeks back. Margot highlighted areas that they were fine with and also some where there was pushback. She said that their lawyers would be reaching out to our separately to discuss the details";
        this.user="Christine Wilkinson, Mark Stanley, Harry Keiley";
        this.date="05/01/2023";
        }
       else if(recordsID=='a0B8c00001AZWVsEAP') {
        this.headingA="Meeting with Cambridge";
        this.notesA="Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio";
        this.userA="";
        this.dateA="09/15/2023";
        

        this.headingB="Due Diligence Support with MVision";
        this.notesB="MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.";
        this.userB="Margot Wirth, Harry Keiley, Vic Kotecha";
        this.dateB="06/08/2023";
        this.tag1B="Chris Powers";

        this.heading="Strategic Insights by Cambridge Associates";
        this.notes="Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners' investment strategies.";
        this.user="Christine Wilkinson, Mark Stanley, Harry Keiley";
        this.date="06/15/2023";
        }

        else if(recordsID=='a0F8c00000o4V3eEAE') {
            this.headingA="Fund Introduction with One Equity Partners";
            this.notesA="Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.";
            this.userA="Margot Wirth, Robert Lozano, Harry Keiley";
            this.dateA="06/04/2023";
            
    
            this.headingB="Due Diligence Support with MVision";
            this.notesB="MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.";
            this.userB="Margot Wirth, Harry Keiley, Vic Kotecha";
            this.dateB="06/08/2023";
            this.tag1B="Chris Powers";
    
            this.heading="Strategic Insights by Cambridge Associates";
            this.notes="Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners' investment strategies.";
            this.user="Christine Wilkinson, Mark Stanley, Harry Keiley";
            this.date="06/15/2023";
            }

            else if(recordsID=='a0F8c00000o4VZYEA2') {
                this.headingA="Fund Introduction with One Equity Partners";
                this.notesA="Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.";
                this.userA="Margot Wirth, Robert Lozano, Harry Keiley";
                this.dateA="06/04/2023";
                
        
                this.headingB="Due Diligence Support with MVision";
                this.notesB="MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.";
                this.userB="Margot Wirth, Harry Keiley, Vic Kotecha";
                this.dateB="06/08/2023";
                this.tag1B="Chris Powers";
        
                this.heading="Strategic Insights by Cambridge Associates";
                this.notes="Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners' investment strategies.";
                this.user="Christine Wilkinson, Mark Stanley, Harry Keiley";
                this.date="06/15/2023";
                }
        else if(recordsID=='a0F8c00000o4SAPEA2') {
            this.headingA="Introductory Meeting on Senture Co-Investment";
            this.notesA="Margot Wirth and Robert Lozano had an initial discussion with One Equity Partners to explore the potential of co-investing in Senture.";
            this.userA="Margot Wirth, Robert Lozano, Harry Keiley";
            this.dateA="07/01/2023";
            
    
            this.headingB="Senture's Business Model and Value Proposition";
            this.notesB="Christine Wilkinson and Harry Keiley delved deeper into Senture's unique selling points and its place in the market.";
            this.userB="Christine Wilkinson, Harry Keiley";
            this.dateB="07/05/2023";
    
            this.heading="Due Diligence with Cambridge Associates";
            this.notes="Cambridge Associates shared their insights and findings on the due diligence conducted on Senture.";
            this.user="Mark Stanley, Margot Wirth, Harry Keiley";
            this.date="07/10/2023";
            }
       else if(recordsID=='a0p8c000007se6OAAQ' || recordsID=='a0p8c000007sgM2AAI' || recordsID=='a0p8c000007rmmsAAA' || recordsID=='a0p8c00000BV0rnAAD' || recordsID=='a0p8c00000BV0buAAD' || recordsID=='a0p8c00000B7CcYAAV' || recordsID == 'a0p8c00000COVh8AAH') {
            this.headingA="Renewables Discussion with OEP";
            this.notesA="Detailed conversation about the rising interest in renewables and upcoming fund strategies related to the green sector.";
            this.userA="Alice Jonas";
            this.dateA="01/30/2023";
            this.tag1A="Alice Williams";
            this.tag2A="One Equity Partners";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:account";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=false;
            this.isPills4A=false;
            this.isPills5A=false;
            this.isPills6A=false;
            this.isPills7A=false;

            this.headingB="MVision's Perspective on Renewables Funds";
            this.notesB="MVision shared insights on the fundraising landscape for renewables, and potential collaborations.";
            this.userB="Alice Jonas";
            this.dateB="01/30/2023";
            this.tag1B="James Thompson";
            this.tag2B="MVision";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:account";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=false;
            this.isPills4B=false;
            this.isPills5B=false;

            this.heading="European Market Trends";
            this.notes="Understanding the major shifts in the European private equity landscape post-pandemic.";
            this.user="Alice Jonas";
            this.date="03/30/2023";
            this.tag1="Benjamin Clarke";
            this.tag2="Advent International";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:account";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=false;
            this.isPills4=false;
            this.isPills5=false;
            this.isPills6=false;
            this.isPills7=false;
            this.isPills8=false;
       }

       else if(recordsID == 'a0p8c00000Bd96VAAR' || recordsID == 'a0p8c00000Bd96eAAB') {
        this.headingA="Renewables Discussion with OEP";
        this.notesA="The team engaged in detailed discussions on digital health, focusing on synergy opportunities across several key players, including Akouos, GenSight Biologics, @Orchard Therapeutics, and @Freeline Therapeutics.\n\n Opportunities were identified for collaboration on data-driven healthcare solutions and patient-centric approaches, particularly in the areas of remote patient monitoring and advanced diagnostics.\n\n Each company’s unique platform was evaluated for alignment with Purespring's strategy to enhance genetic therapies targeting rare diseases. The discussions underscored potential for deeper partnerships, with each firm bringing a complementary technology focus that could advance joint therapeutic goals.";
        this.userA="Alice Jonas";
        this.dateA="01/30/2023";
        this.tag1A="Alice Williams";
        this.tag2A="One Equity Partners";
        this.tag3A="Sarah Thompson";
        this.tagIcon1A="standard:contact";
        this.tagIcon2A="standard:account";
        this.tagIcon3A="standard:contact";
        this.isPills1A=true;
        this.isPills2A=true;
        this.isPills3A=true;
        this.isPills4A=false;
        this.isPills5A=false;
        this.isPills6A=false;
        this.isPills7A=false;

        this.headingB="MVision's Perspective on Renewables Funds";
        this.notesB="The gene therapy alignment meeting reviewed potential for joint development. Insights on overlapping research areas and complementary capabilities were discussed to advance therapeutic options for genetic diseases.";
        this.userB="Alice Jonas";
        this.dateB="01/30/2023";
        this.tag1B="James Thompson";
        this.tag2B="MVision";
        this.tag3B="Dr. Mark Elliot";
        this.tagIcon1B="standard:contact";
        this.tagIcon2B="standard:account";
        this.tagIcon3B="standard:contact";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=true;
        this.isPills4B=false;
        this.isPills5B=false;

        this.heading="European Market Trends";
        this.notes="Expansion strategies for healthtech were discussed with a focus on regulatory landscapes and market entry in Europe. This session emphasized partnerships with local healthcare providers to ensure smoother integration.";
        this.user="Alice Jonas";
        this.date="03/30/2023";
        this.tag1="Benjamin Clarke";
        this.tag2="Advent International";
        this.tag3="Emma Rogers";
        this.tagIcon1="standard:contact";
        this.tagIcon2="standard:account";
        this.tagIcon3="standard:contact";
        this.isPills1=true;
        this.isPills2=true;
        this.isPills3=true;
        this.isPills4=false;
        this.isPills5=false;
        this.isPills6=false;
        this.isPills7=false;
        this.isPills8=false;
   }


       else if(recordsID=='a0p8c00000Bd96UAAR') {
        this.headingA="Exploring synergies with key digital health players";
        this.notesA="";
        this.userA="Alice Jonas";
        this.dateA="10/08/2024";
        this.tag1A="Lauren Murphy";
        this.tag2A="Adam Pritchard";
        this.tag3A="Akouos";
        this.tagIcon1A="standard:user";
        this.tagIcon2A="standard:user";
        this.tagIcon3A="standard:user";
        this.isPills1A=true;
        this.isPills2A=true;
        this.isPills3A=true;
        this.isPills4A=false;
        this.isPills5A=false;
        this.isPills6A=false;
        this.isPills7A=false;

        this.headingB="Gene therapy alignment discussion";
        this.notesB="";
        this.userB="Alice Jonas";
        this.dateB="10/14/2024";
        this.tag1B="Lauren Murphy";
        this.tag2B="Daniel O'Day";
        this.tag3B="Vivet Therapeutics";
        this.tagIcon1B="standard:user";
        this.tagIcon2B="standard:user";
        this.tagIcon3B="standard:user";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=true;
        this.isPills4B=false;
        this.isPills5B=false;

        this.heading="Market expansion opportunities in healthtech";
        this.notes="";
        this.user="Alice Jonas";
        this.date="09/02/2024";
        this.tag1="Lauren Murphy";
        this.tag2="Tom Lydon";
        this.tag3="Vivet Therapeutics";
        this.tagIcon1="standard:user";
        this.tagIcon2="standard:user";
        this.tagIcon3="standard:user";
        this.isPills1=true;
        this.isPills2=true;
        this.isPills3=true;
        this.isPills4=false;
        this.isPills5=false;
        this.isPills6=false;
        this.isPills7=false;
        this.isPills8=false;
   }

       else if(recordsID == 'a0p8c00000Bd96ZAAR') {
        this.headingA="Therapeutic focus areas";
        this.notesA="Purespring consulted with Navigant to ensure regulatory compliance for our acquisitions, a key aspect as we grow.";
        this.userA="Alice Jonas";
        this.dateA="09/01/2024";
        this.tag1A="Michelle Chandler";
        this.tag2A="Oliver Walker";
        this.tag3A="Healthcare";
        this.tag4A="Due Diligence";
        this.tagIcon1A="standard:user";
        this.tagIcon2A="standard:user";
        this.tagIcon3A="standard:account";
        this.tagIcon4A="standard:account";
        this.isPills1A=true;
        this.isPills2A=true;
        this.isPills3A=true;
        this.isPills4A=true;
        this.isPills5A=false;
        this.isPills6A=false;
        this.isPills7A=false;

        this.headingB="Competitive landscape overview";
        this.notesB="Engaging with MeiraGTx, Purespring sees potential in aligning our efforts toward genetic disease treatments.";
        this.userB="Alice Jonas";
        this.dateB="05/22/2024";
        this.tag1B="Lauren Murphy";
        this.tag2B="Daniel O'Day";
        this.tag3B="Hogan Lovells";
        this.tag4B="Medtech";
        this.tagIcon1B="standard:user";
        this.tagIcon2B="standard:user";
        this.tagIcon3B="standard:account";
        this.tagIcon4B="standard:account";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=true;
        this.isPills4B=true;
        this.isPills5B=false;

        this.heading="Portfolio assessmen";
        this.notes="Purespring consulted with Hogan Lovells to ensure regulatory compliance for our acquisitions, a key aspect as we grow.";
        this.user="Alice Jonas";
        this.date="04/02/2024";
        this.tag1="Michelle Chandler";
        this.tag2="Nicolas Weiss";
        this.tag3="Gene Therapy";
        this.tag4="Regulatory Compliance";
        this.tagIcon1="standard:user";
        this.tagIcon2="standard:user";
        this.tagIcon3="standard:account";
        this.tagIcon4="standard:account";
        this.isPills1=true;
        this.isPills2=true;
        this.isPills3=true;
        this.isPills4=true;
        this.isPills5=false;
        this.isPills6=false;
        this.isPills7=false;
        this.isPills8=false;
   }

       else if(recordsID=='a0p8c00000BufaWAAR') {
        this.headingA="Meeting with OEP Global";
        this.notesA="Met with Margot and Alice from OEP to discuss their upcoming OEP Growth VII Fund. The primary focus for the fund is to focus on investing in south-east asia and latam. This is part of their strategy to diversify into emerging markets. They have been expanding their team and recently opened offices in Singapore and Caracas";
        this.userA="Alice Jonas";
        this.dateA="09/11/2023";
        this.tag1A="Alice Williams";
        this.tag2A="Margot Wirth";
        this.tag3A="One Equity Partners";
        this.tag4A="OEP Growth VII";
        this.tagIcon1A="standard:contact";
        this.tagIcon2A="standard:account";
        this.tagIcon3A="standard:account";
        this.tagIcon4A="standard:account";
        this.isPills1A=true;
        this.isPills2A=true;
        this.isPills3A=true;
        this.isPills4A=true;

        this.headingB="Discussion on Renewables Funds";
        this.notesB="MVision shared insights on the fundraising landscape for renewables, and potential collaborations. There is increased interest within GPs for investments in latam and other emerging markets. The recent decade has seen a lot of new startups focused on green technology";
        this.userB="Alice Jonas";
        this.dateB="01/30/2023";
        this.tag1B="James Thompson";
        this.tag2B="MVision";
        this.tagIcon1B="standard:contact";
        this.tagIcon2B="standard:account";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=false;
        this.isPills4B=false;
        this.isPills5B=false;

        this.heading="Tech Investments Update";
        this.notes="Explored the latest tech-driven opportunities and funds targeting the sector. Silver Lake and Vista Equity are both expanding their investments in technology. They are creating core platforms as well as add-on investments to their portfolio. The scope if global but there are lost of attractive deals in the emerging markets regions";
        this.user="Alice Jonas";
        this.date="04/22/2023";
        this.tag1="Rachel Gray";
        this.tag2="Silver Lake";
        this.tag3="Vista Equity Partners";
        this.tagIcon1="standard:contact";
        this.tagIcon2="standard:account";
        this.tagIcon3="standard:account";
        this.isPills1=true;
        this.isPills2=true;
        this.isPills3=true;
        this.isPills4=false;
        this.isPills5=false;
        this.isPills6=false;
        this.isPills7=false;
        this.isPills8=false;
   }

   else if(recordsID=='a0p8c00000BVGeZAAX' || recordsID=='a0p8c00000Bd8ZtAAJ') {
    this.headingA="Meeting with Cambridge";
    this.notesA="Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio";
    this.userA="Alice Jonas";
    this.dateA="09/11/2023";
    this.tag1A="Alice Williams";
    this.tag2A="Tiffany Black";
    this.tag3A="Chris Powers";
    this.tag4A="One Equity Partners";
    this.tag5A="Catalyst Partners";
    this.tag6A="Brillio Technologies";
    this.tag7A="Cambridge Associates";
    this.tag8A="OEP Growth Fund VII";
    this.tag9A="Vista Equity Buyout III";
    this.tagIcon1A="standard:contact";
    this.tagIcon2A="standard:contact";
    this.tagIcon3A="standard:account";
    this.tagIcon4A="standard:account";
    this.tagIcon5A="standard:account";
    this.tagIcon6A="standard:account";
    this.tagIcon7A="standard:account";
    this.tagIcon8A="standard:account";
    this.tagIcon9A="standard:account";
    this.isPills1A=true;
    this.isPills2A=true;
    this.isPills3A=true;
    this.isPills4A=true;
    this.isPills5A=true;
    this.isPills6A=true;
    this.isPills7A=true;
    this.isPills8A=true;
    this.isPills9A=true;

    this.headingB="Discuss Market Trends";
    this.notesB="Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.";
    this.userB="Alice Jonas";
    this.dateB="06/24/2023";
    this.tag1B="John Powers";
    this.tag2B="Raj Singh";
    this.tag3B="Mercer Consulting";
    this.tag4B="Vista Equity Partners";
    this.tag5B="Catalyst Partners";
    this.tag6B="One Equity Partners";

    this.tagIcon1B="standard:contact";
    this.tagIcon2B="standard:contact";
    this.tagIcon3B="standard:account";
    this.tagIcon4B="standard:account";
    this.tagIcon5B="standard:account";
    this.tagIcon6B="standard:account";
    this.isPills1B=true;
    this.isPills2B=true;
    this.isPills3B=true;
    this.isPills4B=true;
    this.isPills5B=true;
    this.isPills6B=true;

    this.heading="Performance Review";
    this.notes="Meeting with OEP to discuss the performance of their portfolio. They are seeing mixed returns so far as the economy struggles to come out of the pandemic. We had a side bar on how some of the other funds like Vista seem to be doing much better";
    this.user="Alice Jonas";
    this.date="11/8/2022";
    this.tag1="Margot Wirth";
    this.tag2="Harry Keiley";
    this.tag3="One Equity Partners";
    this.tag4="Vista Equity Partners";
    this.tagIcon1="standard:contact";
    this.tagIcon2="standard:account";
    this.tagIcon3="standard:account";
    this.tagIcon4="standard:account";
    this.isPills1=true;
    this.isPills2=true;
    this.isPills3=true;
    this.isPills4=true;
    this.isPills5=false;
    this.isPills6=false;
    this.isPills7=false;
    this.isPills8=false;
}

       else if(recordsID=='a0p8c00000BSToxAAH') {
        this.headingA="Due Diligence and Legal Compliance Review for Potential Investment";
        this.notesA="In this meeting, you'd be discussing with your legal team the potential legal implications and considerations of investing in Cerner Corporation. This would involve a thorough review of Cerner's legal standing, ongoing lawsuits, compliance with industry regulations, intellectual property rights, and the legal aspects of the deal structure.\n\nThe main goal of this meeting would be to ensure that the proposed investment doesn't expose your firm to unacceptable legal risks. Your contact for this meeting would be the head of the Legal department - typically the General Counsel or Chief Legal Officer. They would be responsible for overseeing this legal due diligence and advising you on any potential legal issues.";
        this.userA="Robert Lozano";
        this.dateA="01/05/2023";
        this.tag1A="Lisa Lippe";
        this.tag2A="Robert Lozano";
        this.tagIcon1A="standard:contact";
        this.tagIcon2A="standard:user";
        this.isPills1A=true;
        this.isPills2A=true;

        this.headingB="Financial Analysis and Valuation";
        this.notesB="The main goal of this meeting would be to understand the potential financial return on this acquisition and to ensure it aligns with your firm's financial objectives. Your contact for this meeting would be the head of the Finance department - typically the Chief Financial Officer or the Director of Corporate Finance. They would be responsible for overseeing this financial analysis and advising you on the potential financial implications of the deal.";
        this.userB="Robert Lozano";
        this.dateB="01/20/2023";
        this.tag1B="Robert Smith";
        this.tag2B="Sarah Robertson";
        this.tag3B="Tom lee";
        this.tag4B="Lisa Chen";
        this.tagIcon1B="standard:contact";
        this.tagIcon2B="standard:contact";
        this.tagIcon3B="standard:contact";
        this.tagIcon4B="standard:contact";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=true;
        this.isPills4B=true;

        this.heading="IT Systems Integration and Cybersecurity Assessment";
        this.notes="Implications of integrating Intuitive Surgical's IT systems with your own, if applicable. This includes an assessment of the technology and software used, data management systems, and how these can be harmonized with your existing IT infrastructure. Also, the team would assess the cybersecurity measures in place at Intuitive Surgical to understand any potential risks.\n\nYour main contact for this meeting would likely be the head of the IT department - possibly the Chief Information Officer or Director of Information Technology. They would oversee this IT due diligence process and guide you on how the integration process might look and what resources would be required.";
        this.user="Robert Lozano";
        this.date="12/05/2022";
        this.tag1="Chris Powers";
        this.tagIcon1="standard:contact";
        this.isPills1=true;
   }

   else if(recordsID=='0018c00002rOTLNAA4') {
    this.headingA="Meeting with Cambridge";
    this.notesA="Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\n\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\n\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio";
    this.userA="";
    this.dateA="09/15/2023";

    this.headingB="Project Review";
    this.notesB="Met with Steve to go over the status of their project. Steve mentioned that they expect to share an interim report by middle of the month. He will set up time for us to review their results. The final report is likely to be provide by end of August. They have finished their initial evaluation of all the funds we had provided to them.";
    this.userB="";
    this.dateB="06/01/2023";

    this.heading="Quarterly Catchup";
    this.notes="Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.";
    this.user="";
    this.date="04/24/2023";
}

       else if(recordsID=="a0p8c000007rl23AAA"){

            this.headingA="Market Update";
            this.notesA="Attendees:<br />• Robert Smith (CEO, Acme Corp)<br />• Sarah Robertson<br />Discussion:<br />• Sarah introduced herself and provided background on her firm's interest in the cybersecurity space, particularly in the BPO sector.<br />• Robert noted that Acme Corp had previously evaluated acquiring Senture and was impressed with their strong reputation in the outsourcing and data management services sector.<br />• Sarah asked about Robert's overall view of the cybersecurity space and potential future trends. Robert noted that he expected increased demand for cloud-based solutions and increased focus on data privacy and protection.<br />• Sarah asked for Robert's opinion on Senture's current market positioning and potential for growth. Robert noted that Senture had a strong track record of providing high-quality services to clients and that he believed there were opportunities for the company to expand its offerings and customer base.<br />• The group discussed potential areas for collaboration and agreed to stay in touch.<br />Next Steps:<br />• Sarah will follow up with Robert to discuss potential collaboration opportunities further.<br />• Robert will provide additional information on Acme Corp's cybersecurity initiatives and potential areas for partnership";
            this.userA="Robert Lozano";
            this.dateA="12/05/2022";
            this.tag1A="Chris Powers";
            this.tagIcon1A="standard:contact";
            this.isPills1A=true;
            this.isPills2A=false;
            this.isPills3A=false;

            this.heading="Industry Expert";
            this.notes="• Robert introduced his firm's interest in cybersecurity, specifically in the BPO sector.<br />• Tom provided an overview of Convergys Corporation's business and recent cybersecurity initiatives.<br />• Lisa shared financial information on Convergys Corporation, including revenue and EBITDA margins, and expressed interest in exploring potential partnerships and joint ventures in cybersecurity.<br />• Tom discussed expected industry consolidation and a greater focus on cloud-based solutions.<br />• Robert inquired about potential synergies between Convergys Corporation and Senture.<br />• The group discussed potential areas for collaboration and agreed to stay in touch.";
            this.user="Robert Lozano";
            this.date="01/20/2023";
            this.tag1="Senture";
            this.tag2="Robert Smith";
            this.tag3="Sarah Robertson";
            this.tag4="Tom lee";
            this.tag5="Lisa Chen";
            this.tagIcon1="standard:account";
            this.tagIcon2="standard:contact";
            this.tagIcon3="standard:contact";
            this.tagIcon4="standard:contact";
            this.tagIcon5="standard:contact";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=true;
            this.isPills5=true;

            this.headingB="William Blair / Cirrus Capital Connect";
            this.notesB="• Discussed recent management changes at Senture, potential impact on M&A strategy<br />• Jane mentioned that Senture has been approached by potential buyers in the past, but no deal has materialized<br />• Robert expressed interest in exploring a potential acquisition of Senture and requested more information on the company's financials and growth prospects<br />• Jane agreed to set up a call with Senture's management team and facilitate an introduction for Robert<br />• Robert requested that William Blair provide an initial valuation range for Senture based on current market conditions<br />Next steps:<br />• William Blair to schedule an introductory call with Senture's management team<br />• William Blair to provide an initial valuation range for Senture within the next week<br />• Robert to review initial valuation range and determine next steps for pursuing a potential acquisition of Senture.<br />";
            this.userB="Robert Lozano";
            this.dateB="01/05/2023";
            this.tag1B="William Blair";
            this.tag2B="Senture";
            this.tag3B="Robert Lozano";
            this.tag4B="Lisa Lippe";
            this.tagIcon1B="standard:account";
            this.tagIcon2B="standard:account";
            this.tagIcon3B="custom:custom20";
            this.tagIcon4B="custom:custom20";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;
            this.isPills4B=true;
            this.isPills5B=false;
            this.isPills6B=false;
            this.isPills7B=false;
            this.isPills8B=false;

       }
       else if(recordsID=="a0p8c000007rkt5AAA"){
       
        this.headingA="Deloitte / Cirrus Capital Payroll discussions";
        this.notesA="Attendees:<br />• Robert Smith (CEO, Acme Corp)<br />• Sarah Robertson<br />Discussion:<br />• Sarah introduced herself and provided background on her firm's interest in the cybersecurity space, particularly in the BPO sector.<br />• Robert noted that Acme Corp had previously evaluated acquiring Senture and was impressed with their strong reputation in the outsourcing and data management services sector.<br />• Sarah asked about Robert's overall view of the cybersecurity space and potential future trends. Robert noted that he expected increased demand for cloud-based solutions and increased focus on data privacy and protection.<br />• Sarah asked for Robert's opinion on Senture's current market positioning and potential for growth. Robert noted that Senture had a strong track record of providing high-quality services to clients and that he believed there were opportunities for the company to expand its offerings and customer base.<br />• The group discussed potential areas for collaboration and agreed to stay in touch.<br />Next Steps:<br />• Sarah will follow up with Robert to discuss potential collaboration opportunities further.<br />• Robert will provide additional information on Acme Corp's cybersecurity initiatives and potential areas for partnership";
        this.userA="Robert Lozano";
        this.dateA="12/26/2022";
        this.tag1A="Payroll & Benefits Deals";
        this.tag2A="Jane Smith";
        this.tag3A="Robert Lozano";
        this.tagIcon1A="custom:custom20";
        this.tagIcon2A="standard:user";
        this.tagIcon3A="standard:user";
        this.isPills1A=true;
        this.isPills2A=true;
        this.isPills3A=true;
        

        this.heading="Peter Walker Consultant Briefing Project Rhythm";
        this.notes="The meeting commenced with Peter Walter painting a comprehensive picture of the target company's market stance, underscoring its impressive CAGR of 18% over the past five years. However, attention was quickly drawn to the firm's critical bottleneck: operational inefficiencies and high labour costs compared to its competitors. This system's inefficiencies are not just operational but also have broader implications, contributing to a staggering employee turnover rate that eclipses industry standards by 30%.\nMoving to industry-wide trends, the Peter Walker illustrated through data-rich presentations how contemporaries are gaining competitive edges by adopting advanced, flexible operating models. These adaptations, as observed in case studies, have led to reductions in overhead costs by up to 25% and notable upticks in employee satisfaction metrics. An opportunity was identified by the deal team: modernizing the operational systems could offer dual advantages of cost optimization and value proposition enhancement in employee retention. The consultant concluded with a strategic call to action, suggesting that revamping the payroll and benefits systems could ultimately bolster EBITDA margins, thereby elevating the company's market position post-acquisition. The team, now energized, brainstormed preliminary strategies, keenly aware of the potential for significant operational improvements and the ripple effect on the firm's market valuation.";
        this.user="Robert Lozano";
        this.date="01/20/2023";
        this.tag1="Payroll & Benefits Deals";
        this.tag2="Robert Lozano";
        this.tag3="Peter Walter";
        this.tag4="Project Rhythm";
        this.tagIcon1="custom:custom20";
        this.tagIcon2="standard:user";
        this.tagIcon3="standard:contact";
        this.tagIcon4="custom:custom47";
        this.isPills1=true;
        this.isPills2=true;
        this.isPills3=true;
        this.isPills4=true;
        this.isPills5=false;

        this.headingB="Project Capitol - Stifel / Cirrus Capital";
        this.notesB="Meeting with Stifel discussing Bryant Business Solutions. Company evaluated but decided to decline due to limited growth potential and misaligned investment criteria.<br />Agreed to stay close on any potential deals in the healthcare and financial services sectors that may be of interest.";
        this.userB="Robert Lozano";
        this.dateB="01/25/2023";
        this.tag1B="Payroll & Benefits Deals";
        this.tag2B="Robert Lozano";
        this.tag3B="Samantha Lee";
        this.tagIcon1B="custom:custom20";
        this.tagIcon2B="standard:user";
        this.tagIcon3B="standard:user";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=true;

       }
       else if(recordsID=="0018c00002KHLpBAAX"){
       
        this.heading="Email: Checking in";
        this.notes="From: lmurphy@cirruscapitals.com<br />To: cpowers@hl.com<br /><br />Chris,Just left you a voicemail. I was hoping to get an update for Project Friday BPO deal we’d discussed back in April Let me know if you have a few minutes to catch up today. Thanks, Robert";
        this.user="Robert Lozano";
        this.date="12/05/2022";
        this.tag1="Chris Powers";
        this.tagIcon1="standard:contact";
        this.isPills1=true;
        

        this.headingB="Discuss BPO Opportunities";
        this.notesB="Had a productive call with the HL team. The objective was two folds:<br /><br />HL to present their view of the market<br />Explain to them what we were looking for in the BPO space<br /><br />This is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention.<br /><br />We also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market.<br /><br />The meeting ran over – most likely they will schedule a follow up next month";
        this.userB="Robert Lozano";
        this.dateB="01/04/2023";
        this.tag1B="Polyzen";
        this.tag2B="Fuze";
        this.tag3B="TLK Group";
        this.tag4B="Talkdesk";
        this.tag5B="ResultsCX";
        this.tag6B="Eric Siegert";
        this.tag7B="Chris Powers";
        this.tag8B="Todd Carter";
        this.tagIcon1B="standard:account";
        this.tagIcon2B="standard:account";
        this.tagIcon3B="standard:account";
        this.tagIcon4B="standard:account";
        this.tagIcon5B="standard:account";
        this.tagIcon6B="standard:contact";
        this.tagIcon7B="standard:contact";
        this.tagIcon8B="standard:contact";
        this.isPills1B=true;
        this.isPills2B=true;
        this.isPills3B=true;
        this.isPills4B=true;
        this.isPills5B=true;
        this.isPills6B=true;
        this.isPills7B=true;
        this.isPills8B=true;

        this.headingA="BPO Connect";
        this.notesA="Spoke to Chris. He's recovered from a bad back which he injured while skiiing. Chris mentioned he's been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.";
        this.userA="Robert Lozano";
        this.dateA="01/05/2023";
        this.tag1A="TLK Group";
        this.tag2A="Chris Powers";
        this.tag3A="Danny Gross";
        this.tagIcon1A="standard:account";
        this.tagIcon2A="standard:contact";
        this.tagIcon3A="standard:contact";
        this.isPills1A=true;
        this.isPills2A=true;
        this.isPills3A=true;

       }
       else if(recordsID=='a0p8c000007szbXAAQ') {
            this.headingA="Saudi Arabia\'s Public Investment investment update";
            this.notesA="Lunch with Sadhak and Majet. They indicated that they're looking to expand their investment in Consumer good in North America and Europe.<br>Going to share additional details of our Private Equity III flagship fund and Europen Buyout III.";
            this.userA="Robert Lozano";
            this.dateA="03/08/2023";
            this.tag1A="Sadhak Bindal";
            this.tag2A="Majed AlAssaf";
            this.tag3A="Michael Callahan";
            this.tag4A="Saudi Arabia's Public Investment";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:contact";
            this.tagIcon4A="standard:account";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=true;
            this.isPills4A=true;
            

            this.headingB="Catchup & Investment discussion";
            this.notesB="Zoom call with Reid Spears. Been a while since we last connected. Started off with some small talk then transitioned to new investments. Reid said they have a larger allocation to private equity fund and co-invest.<br>They indated they're happy for EU and US multi-strategy. Consumer Retail and Technology is of interest for Credit strategy.";
            this.userB="Robert Lozano";
            this.dateB="03/08/2023";
            this.tag1B="Reid Spears";
            this.tag2B="Praveen Joynathsing";
            this.tag3B="George Kaiser Family Foundation";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:contact";
            this.tagIcon3B="standard:account";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;

            this.heading="Quarterly Catchup with Calstrs";
            this.notes="Meeting with Margot & Tiffany Black\<br> Christine and I met with Margot and Tiffany at their office in West Sacramento. First time meeting them after a few email exchanges and Zoom calls.<br><br> Margot said their allocations to Private Equity Fund will be increased from $1250mn to $2000mn with a 12-month timeframe to commit all the funds.<br><br> Margot indicate that their appetite for Co-Investments has increased, they're main interest is in manufacturing, retail, real estate and transportation.<br><br> Additional funds might become available as they're looking to exit a few underperforming fund managers within the next 2 years, or earlier if they offload their fund investments earlier to another LP.<br> They want to hear about our next flagship fund as they've heard good things from other family office, they wouldn't share who.";
            this.user="Robert Lozano";
            this.date="03/08/2023";
            this.tag1="Margot Wirth";
            this.tag2="Tiffany Black";
            this.tag3="California State Teachers' Retirement System";
            this.tag4="Cambridge Associates";
            this.tag5="Cirrus IR Fund IV";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:contact";
            this.tagIcon3="standard:account";
            this.tagIcon4="standard:account";
            this.tagIcon5="custom:custom20";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=true;
            this.isPills5=true;
        }
        else if(recordsID=='a0F8c00000jfUxkEAE') {
            this.headingA="Due Diligence and Legal Compliance Review for Potential Investment";
            this.notesA="In this meeting, you'd be discussing with your legal team the potential legal implications and considerations of investing in Cerner Corporation. This would involve a thorough review of Cerner's legal standing, ongoing lawsuits, compliance with industry regulations, intellectual property rights, and the legal aspects of the deal structure. The main goal of this meeting would be to ensure that the proposed investment doesn't expose your firm to unacceptable legal risks. Your contact for this meeting would be the head of the Legal department - typically the General Counsel or Chief Legal Officer. They would be responsible for overseeing this legal due diligence and advising you on any potential legal issues.";
            this.userA="Robert Lozano";
            this.dateA="01/05/2023";
            this.tag1A="Lisa Lippe";
            this.tag2A="Robert Lozano";
            this.tag3A="Project Whitetail";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:user";
            this.tagIcon3A="custom:custom47";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=true;
            

            this.headingB="Financial Analysis and Valuation";
            this.notesB="The main goal of this meeting would be to understand the potential financial return on this acquisition and to ensure it aligns with your firm's financial objectives. Your contact for this meeting would be the head of the Finance department - typically the Chief Financial Officer or the Director of Corporate Finance. They would be responsible for overseeing this financial analysis and advising you on the potential financial implications of the deal.";
            this.userB="Robert Lozano";
            this.dateB="01/20/2023";
            this.tag1B="Robert Smith";
            this.tag2B="Sarah Robertson";
            this.tag3B="Tom lee";
            this.tag4B="Lisa Chen";
            this.tag5B="Project Whitetail";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:contact";
            this.tagIcon3B="standard:account";
            this.tagIcon4B="standard:account";
            this.tagIcon5B="custom:custom47";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;
            this.isPills4B=true;
            this.isPills5B=true;

            this.heading="IT Systems Integration and Cybersecurity Assessment";
            this.notes="Implications of integrating Intuitive Surgical's IT systems with your own, if applicable. This includes an assessment of the technology and software used, data management systems, and how these can be harmonized with your existing IT infrastructure. Also, the team would assess the cybersecurity measures in place at Intuitive Surgical to understand any potential risks. Your main contact for this meeting would likely be the head of the IT department - possibly the Chief Information Officer or Director of Information Technology. They would oversee this IT due diligence process and guide you on how the integration process might look and what resources would be required.";
            this.user="Robert Lozano";
            this.date="12/05/2022";
            this.tag1="Chris Powers";
            this.tag2="Project Whitetail";
            this.tagIcon1="standard:contact";
            this.tagIcon2="custom:custom47";
            this.isPills1=true;
            this.isPills2=true;
        }
        else if(recordsID=='0018c00002q9yZTAAY') {
            this.headingA="Meeting with Cambridge";
            this.notesA="Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio";
            this.userA="Margot Wirth, Tiffany Black";
            this.dateA="03/08/2023";
            this.tag1A="One Equity Partners";
            this.tag2A="Catalyst Partners";
            this.tag3A="Brillio Technologies";
            this.tag4A="Cambridge Associates";
            this.tag5A="OEP Growth Fund VII";
            this.tag6A="Vista Equity Buyout III";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:contact";
            this.tagIcon4A="standard:contact";
            this.tagIcon5A="standard:contact";
            this.tagIcon6A="standard:contact";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=true;
            this.isPills4A=true;
            this.isPills5A=true;
            this.isPills6A=true;
            

            this.headingB="Discuss Fund Performance";
            this.notesB="Had a productive call with Margot and Tiffany. We discussed our possible commitment to OEP Growth Fund VII. Margot mentioned that Fund VII was going to be in line with Fund VI, which was a big market success. While they ended up raising just over a billion dollars for Fund VI, they are planning on a $2 billion raise with this new fund. The focus is likely to be emerging markets with investments in renewables, technology and healthcare.\nWe then discussed our commitment in Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished uploading the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month";
            this.userB="Christine Wilkinson, Robert Lozano";
            this.dateB="07/01/2023";
            this.tag1B="One Equity Partners";
            this.tagIcon1B="standard:contact";
            this.isPills1B=true;
            this.tag2B="Cambridge Associates ";
            this.tagIcon2B="standard:contact";
            this.isPills2B=true;
            this.tag3B="Margot Wirth";
            this.tagIcon3B="standard:contact";
            this.isPillsB=true;
            this.tag4B="Tiffany Black";
            this.tagIcon4B="standard:contact";
            this.isPills4B=true;

            this.heading="Co-Investment Opportunity";
            this.notes="Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities: - Senture - Aksia - Fund IV\nWe told them that we definitely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Margot mentioned that they will be looking at ESG investments soon";
            this.user="Christine Wilkinson, Robert Lozano";
            this.date="06/14/2023";
            this.tag1="One Equity Partners";
            this.tagIcon1="standard:contact";
            this.isPills1=true;
            this.tag2="Cambridge Associates ";
            this.tagIcon2="standard:contact";
            this.isPills2=true;
            this.tag3="Chris Powers";
            this.tagIcon3="standard:contact";
            this.isPills3=true;
        }
        else if(recordsID=='0018c00002q9yYMAAY') {
            this.headingA="Sofinnova Fund Launch Initial Discussion";
            this.notesA="Explored potential strategies for Sofinnova's upcoming fund launch. MVision suggested timeline and tactics.";
            this.userA="Mounir Guen, Svein Høgset, Sofinnova Investments Representative";
            this.dateA="05/02/2023";
           
            

            this.headingB="EQT Fundraising Review";
            this.notesB="Discussed EQT's past fundraising performance and potential enhancements for the next fund cycle.";
            this.userB="Anne-Gael Carlton";
            this.dateB="12/02/2023";

            this.heading="NewVest Fund Strategy Brainstorming";
            this.notes="Worked on refining NewVest's fundraising approach. Shared insights from other successful campaigns.";
            this.user="Michaela Neeb, NewVest Representative";
            this.date="19/02/2023";
        }
        else if(recordsID=='0018c00002q9ybyAAA') {
            this.headingA="Quarterly Catchup with Calstrs";
            this.notesA="";
            this.userA="Leonardo Meza";
            this.dateA="03/08/2023";
           
            

            this.headingB="Cirrus : Cambridge Connect";
            this.notesB="Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us.\n\nShe also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM";
            this.userB="Leonardo Meza";
            this.dateB="12/10/2022";
            this.tag1B="Tiffany Black";
            this.tag2B="Cambridge Associates";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:account";
            this.isPills1B=true;
            this.isPills2B=true;

            this.heading="Email: Agenda for our meeting next week";
            this.notes="From: rfisher@cirruscapitals.com\nTo: Tiffany Black [mailto:tblack@cambridgeassociates.com]\n\nHi Tiffany,\n\nIn advance of our meeting next week, I am sending you a brief agenda of the topics we would like to cover:\n• Our perspective / outlook for 2023\n• New investment strategies\n• Discussion on common clients\n\nLook forward to meeting you!\n\nRegards,\n\nLauren";
            this.user="Leonardo Meza";
            this.date="12/01/2022";
            this.tag1="Tiffany Black";
            this.tagIcon1="standard:contact";
            this.isPills1=true;
        }
        else if(recordsID=='0038c00003M3Cy9AAF') {
            this.headingA="Quarterly Performance Review with Cambridge Associates";
            this.notesA="Margot met with Cambridge Associates for a detailed review of the last quarter's performance and projections.";
            this.userA="Margot Wirth, Robert Lozano";
            this.dateA="06/06/2023";
            this.tag1A="Cambridge Associates";
            this.tagIcon1A="standard:contact";
            this.isPills1A=true;
           
            this.headingB="Polyzen Co-investment Meeting";
            this.notesB="Margot had an introductory meeting with representatives from Polyzen to discuss co-investment opportunities.";
            this.userB="Margot Wirth, Christine Wilkinson";
            this.dateB="06/12/2022";
            this.tag1B="Polyzen";
            this.tagIcon1B="standard:contact";
            this.isPills1B=true;

            this.heading="MVision's Due Diligence Overview";
            this.notes="Margot collaborated with MVision, focusing on due diligence processes and potential risks in the current investment landscape.";
            this.user="Margot Wirth, Mark Stanley";
            this.date="06/26/2023";
            this.tag1="Mvision";
            this.tagIcon1="standard:contact";
            this.isPills1=true;
        }
        else if(recordsID=='0018c00002rOXsnAAG') {
            this.headingA="Catchup with Calstrs";
            this.notesA="Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio";
            this.userA="Margot Wirth, Robert Lozano";
            this.dateA="9/15/2023";
           
            this.headingB="Conference Meet";
            this.notesB="Attended the annual New York Technology Investments conference last week. There were over a hundred institutional investors in attendance including several pension funds. Had a chance to connect with several of our peers including Steve Harvey from Calstrs, and Monica Wellhome from TIAA. We talked about setting up an informal quarterly meeting to exchange ideas, trends, feedback etc.";
            this.userB="Margot Wirth, Christine Wilkinson";
            this.dateB="3/1/2023";

            this.heading="Calstrs Catchup";
            this.notes="Met with John and Steve to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.";
            this.date="2/24/2023";
        }

        else if(recordsID=='a0p8c00000BnQ2LAAV') {
            this.headingA="Introduction: Jason <> Chris";
            this.notesA="Met with Chris from Brillio. He is a tech entrepreneur and an industry veteran. He founded Brillio in 2005 and has been its CEO for the past 5 years. A good candidate for our OTC conference and someone we need to be in periodic communication with.";
            this.userA="Robert Lozano";
            this.dateA="09/15/2023";
           
            this.headingB="Follow Up Discussion with Steve";
            this.notesB="Catch up call with Steve. Steve mentioned that they are looking for international expansion next year. I told him about the Emerging Markets Conference that we had sponsored. I also told him to contact me once their plans are firmed up so I could provided the appropriate introductions";
            this.userB="Robert Lozano";
            this.dateB="08/01/2023";

            this.heading="Emerging Markets Conference";
            this.notes="Met with John and Raj at the Emerging Markets conference. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.";
            this.user="Robert Lozano";
            this.date="06/24/2023";
        }

        else if(recordsID=='a0p8c00000BnT8oAAF') {
            this.headingA="RAAY Global Investment Update";
            this.notesA="Lunch with Sadhak and Majet. They indicated that they’re looking to expand their investment in Consumer goods in the South Asian market. They will be a good candidate for our upcoming Mid Market fund. We agreed to follow up in a couple of months with more details of our fund";
            this.userA="Leonardo Meza";
            this.dateA="03/08/2023";
            this.tag1A="Sadhak Bindal";
            this.tag2A="Majed AlAssaf";
            this.tag3A="Michael Callahan";
            this.tag4A="Saudi Arabia's Public Investment";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:contact";
            this.tagIcon4A="standard:account";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=true;
            this.isPills4A=true;
           
            

            this.headingB="Catchup and Investment Discussion";
            this.notesB="Zoom call with Reid. Started of with some general catchup and then transitioned to new investments. Reid said that they have a larger allocation for alternative assets for this year. In addition they are also interested in direct investment opportunities";
            this.userB="Leonardo Meza";
            this.dateB="03/08/2023";
            this.tag1B="Reid Spears";
            this.tag2B="Praveen Joynathsing";
            this.tag3B="George Kaiser Family Foundation";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:contact";
            this.tagIcon3B="standard:contact";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;

            this.heading="Quarterly catchup with Calstrs";
            this.notes="Sonali and I met with Margot and Tiffany at their office in Mumbai. This was the first in-person meeting with them (previous discussions had been over Zoom). Margot mentioned that their allocation to Private Equity investments will be increased to $200 million and they are looking to commit to most of that amount this year";
            this.user="Leonardo Meza";
            this.date="03/08/2023";
            this.tag1="Margot Wirth";
            this.tag2="Tiffany Black";
            this.tag3="California State Teachers' Retirement System";
            this.tag4="Cambridge Associates";
            this.tag5="Cirrus IR Fund IV";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:contact";
            this.tagIcon3="standard:account";
            this.tagIcon4="standard:account";
            this.tagIcon5="custom:custom34";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=true;
            this.isPills5=true;
        }

        else if(recordsID=='a0F8c00000jfUxmEAE' || recordsID=='a0F8c00000ldVWcEAM') {
            this.headingA="Call Peter Walter";
            this.notesA="";
            this.userA="Robert Lozano";
            this.dateA="02/01/2023";
            this.tag1A="";
            this.tag2A="";
            this.tag3A="";
            this.tag4A="";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:contact";
            this.tagIcon4A="standard:account";
            this.isPills1A=false;
            this.isPills2A=false;
            this.isPills3A=false;
            this.isPills4A=false;   

            this.headingB="Intelligence Briefing on Prospective Deal within the Payroll and Benefits Industry";
            this.notesB="In a strategic shift, the meeting opened with Peter Walter presenting fresh intelligence on a burgeoning opportunity within the payroll and benefits industry itself. \"Senture is not just a player; it's a game-changer,\" Peter began, capturing the team's interest. He delved into how this enterprise is leveraging AI-driven analytics to revolutionize payroll processing and benefits allocation, setting new industry benchmarks. The innovation wasn't just in technology but also in their business model, offering modular solutions adaptable to businesses of varying scales, a flexibility yet unseen by competitors. The deal team leaned in, intrigued by the prospect of investing in a domain they understood, but which was being transformed as they watched.\nPeter then shared critical market analysis, revealing that while the global payroll and benefits industry is expected to grow exponentially, companies harnessing artificial intelligence and data analytics remain the minority, creating a window for significant market capture. Moreover, he disclosed recent chatter about potential regulatory changes favoring transparent and tech-forward payroll systems, information not yet public but verified by his reliable sources. This company, with its cutting-edge approach, not only stands to benefit from these shifts but could also define industry standards moving forward. Energized by the insider insights and the company's strategic positioning, the deal team began outlining due diligence parameters, focusing on technological prowess, scalability, and potential market share, fully aware that this deal could set them at the forefront of an industry-wide evolution.";
            this.userB="Robert Lozano";
            this.dateB="08/05/2022";
            this.tag1B="Christine Wilkinson";
            this.tag2B="Robert Lozano";
            this.tag3B="Peter Walter";
            this.tagIcon1B="custom:custom20";
            this.tagIcon2B="standard:user";
            this.tagIcon3B="standard:contact";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=true;

            this.heading="Terry Shaw <> Cirrus Capital";
            this.notes="In a recent briefing with Terry Shaw from The Planet Group, he presented groundbreaking intelligence on \"Project Screens\" within the payroll and benefits sector.\n\nUnlike Peter Walter's focus on AI-driven analytics, Terry shifted our attention towards the integration of blockchain technology in ensuring tamper-proof transaction records and benefits allocation. He elaborated on how the industry is pushing the boundaries by using decentralized ledgers to ensure transparency and security in payroll processing. Furthermore, he highlighted the immense potential for cost-saving, reducing fraudulent claims, and ensuring real-time benefits allocation.\n\nTerry emphasized that this decentralized approach is not just a technological shift but is also likely to change the regulatory landscape and company-client trust dynamics. He concluded by mentioning that while the initial adoption curve might be slow due to the novelty of the technology, early adopters and investors could be poised for a significant advantage in the market.";
            this.user="Robert Lozano";
            this.date="08/05/2022";
            this.tag1="Christine Wilkinson";
            this.tag2="Terry Shaw";
            this.tag3="Senture";
            this.tag4="Project Screens";
            this.tagIcon1="custom:user";
            this.tagIcon2="standard:user";
            this.tagIcon3="standard:account";
            this.tagIcon4="standard:account";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=true;
            
        }


        else if(recordsID=='001Ka00003zXfdAIAS') {
            this.headingA="Introductory Discussion – Sterling Solutions Capital Raise & Market Insights";
            this.notesA="Met with Chris Power from Houlihan Lokey to discuss his advisory role with Sterling Solutions, where he’s supporting Ryan Cooper and Brittany Jordan on a potential growth round. Sterling is building a next-gen social platform focused on small, high-trust digital communities — intentionally moving away from algorithmic feeds in favor of design-led, curated experiences.\n\nChris highlighted that the founding team has strong product and technical backgrounds and is seeing promising engagement metrics from early beta cohorts. The company is exploring a capital raise and looking to partner with investors who align with their long-term product vision.\n\nToward the end of the meeting, Chris mentioned he’s also speaking with Shiv Rao, CEO of Abridge, about a potential capital raise to support expansion. While Abridge operates in healthcare, he noted strategic similarities to Sterling — both are product-first, trust-centric, and led by visionary founders.";
            this.userA="Robert Lozano";
            this.dateA="04/05/2025";
            this.tag1A="Christine Wilkinson";
            this.tag2A="Chris Powers";
            this.tag3A="Sterling Solutions";
            this.tag4A="Ryan Cooper";
            this.tag5A="Houlihan Lokey";
            this.tagIcon1A="standard:contact";
            this.tagIcon2A="standard:contact";
            this.tagIcon3A="standard:account";
            this.tagIcon4A="standard:account";
            this.tagIcon5A="standard:account";
            this.isPills1A=true;
            this.isPills2A=true;
            this.isPills3A=true;
            this.isPills4A=true;  
            this.isPills5A=true;   

            this.headingB="Intro Call – Cirrus Capital & Sterling Solutions";
            this.notesB="Connected with Ryan Cooper, Co-Founder of Sterling Solutions, to introduce Cirrus Capital and explore potential alignment. Ryan appreciated the outreach and shared that Sterling has seen strong early traction in closed beta with highly engaged community cohorts. The platform is designed to prioritize trust, design, and intentionality in digital interactions — a clear departure from traditional engagement-maximizing social platforms.\n\nSterling is currently in the early stages of evaluating capital needs for its next phase of growth. Ryan mentioned that they’re planning to hire an investment banker to guide the process and are open to conversations with long-term partners aligned with their mission.\n\nHe was receptive to continuing the conversation and suggested staying in touch over the coming weeks as their fundraising plans take shape.";
            this.userB="Robert Lozano";
            this.dateB="04/05/2025";
            this.tag1B="Christine Wilkinson";
            this.tag2B="Ryan Cooper";
            this.tag3B="";
            this.tagIcon1B="standard:contact";
            this.tagIcon2B="standard:contact";
            this.tagIcon3B="standard:account";
            this.isPills1B=true;
            this.isPills2B=true;
            this.isPills3B=false;

            this.heading="RE: Impressed by Sterling Solutions Cirrus Capital Intro";
            this.notes="Hi Christine,\n\nThanks for the thoughtful note appreciate you reaching out and the kind words about what we're building at Sterling. We've been heads down scaling the platform and have seen strong early traction within our beta communities.\n\nWe're actually in the early stages of evaluating capital needs for our next phase of growth, and we're planning to bring on an investment banker to help us navigate that process.\n\nHappy to set up a time to connect it would be great to learn more about Cirrus Capital and how you approach partnerships. Let me know what works for you next week.\n\nBest,\nRyan\nCEO";
            this.user="Robert Lozano";
            this.date="03/29/2025";
            this.tag1="Christine Wilkinson";
            this.tag2="Ryan Cooper";
            this.tag3="Sterling Solutions";
            this.tag4="";
            this.tagIcon1="standard:contact";
            this.tagIcon2="standard:contact";
            this.tagIcon3="standard:account";
            this.tagIcon4="standard:account";
            this.isPills1=true;
            this.isPills2=true;
            this.isPills3=true;
            this.isPills4=false;
            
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
    //Code commented by raju on dated 13-11-2024 for hide the file at the bottom
    // filesDisplayclick(event){
    //     this.filesDisplay = true;
    //  }

     
    
     renderedCallback(){
         const style = document.createElement('style');
         style.innerText = `.arrowBtn .slds-button__icon{
            height: 30px;
            width: 30px;
         }
        .clsForButtonSize .slds-button__icon {
            width: 1.1rem !important;
            height: 1.1rem !important;
         }
        .clsDelete button.slds-button_icon-brand{
            background-color: #c23934 !important;
            border: 1px solid #c23934 !important;
         }
         .clsDelete button.slds-button_icon-brand:hover{
            background-color: #a61a14 !important;
            border: 1px solid #a61a14 !important;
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