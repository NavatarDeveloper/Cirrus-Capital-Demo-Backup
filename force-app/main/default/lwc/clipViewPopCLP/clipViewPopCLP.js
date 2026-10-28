import { LightningElement,track,api,wire } from 'lwc';
import { NavigationMixin } from "lightning/navigation";
import * as EXODUS from 'c/cirrusExodusPointData';
import { publish, MessageContext } from 'lightning/messageService'; //Added by Anshika Ahuja
import messagingChannel from "@salesforce/messageChannel/EditUtilityBarChannel__c"; //Added by Anshika Ahuja

export default class ClipViewPopCLP extends NavigationMixin(LightningElement) {
   @api recordId;
    @track isModalOpenview = false;
    @track isClipViewData = false;
    @track isProjectMozartClip = false;
    @track isClipHomeTheme = false;
    @track isAssessmentHarryKeiley = false;
    @track mySlideV;
    
    @wire(MessageContext) messageContext;
    @api
     openModal(text) {
         // to open modal set isModalOpen tarck value as true
         this.isModalOpenview = true;
        //  setTimeout(() => {
        //      let sectmodal = this.template.querySelector(".slds-modal");
        //      let bodyClose = sectmodal.closest('body');
        //      bodyClose.style.overflow = "hidden";
        //      console.log(bodyClose,'bodyClose');
 
        //  }, 0);
     }

     isPills = false;
     isPills2 = false;
     isPills3 = false;
     isPills4 = false;
     isPills5 = false;

     @api
     openModal_clips(text){

        this.recordId = text;
        this.isModalOpenview = false;
        this.isClipViewData = true;
        if(this.recordId=='0018c00002q9yZTAAY'){

         this.headingTextnew = 'Assessment - Harry Keiley';
         this.summaryText = '';
         this.notes = 'Harry Keiley, a key member of the investment committee at One Equity Partners, has played a pivotal role in steering the firm’s strategic direction and enhancing its investment portfolio. This internal analysis highlights Keiley\'s significant contributions, emphasizing his keen market insights, strategic decision-making abilities, and effective leadership within the committee.\n\nUnder his guidance, One Equity Partners has successfully navigated market volatilities, identifying and capitalizing on high-value investment opportunities that align with the firm\'s long-term vision and risk management criteria. Keiley\'s expertise in sector-specific trends, particularly in technology and healthcare, has been instrumental in shaping the firm\'s investment approach, resulting in robust fund performance and superior returns for investors.\n\nHis commitment to fostering a culture of excellence and innovation within the team has further solidified One Equity Partners\' position in the market, promising continued growth and success in the competitive private equity landscape.\n\nHarry will be launching his next fund in 2025. Harry has already shared early thoughts about the fund after successfully out performing the market and other funds.'
         this.date = '30/11/2023';
         this.tag1 = "One Equity Partners";
         this.tag2 ="Harry Keiley";
         this.tag5 = "2025 Fund Watchlist";
         this.iconTag = "standard:account";
         this.iconTag2 = "standard:contact";
         this.iconTag5 = "custom:custom34";
 
         this.isPills = true;
         this.isPills2 = true;
         this.isPills3 = false;
         this.isPills4 = false;
         this.isPills5 = true;
      }

      else if(this.recordId==EXODUS.EXODUS_ID){
         // ExodusPoint (CD-230): clip picked by name (2nd argument)
         const c = EXODUS.clipViewer(arguments[1]);
         const t = c.tags;
         this.headingTextnew = c.heading;
         this.summaryText = c.summary;
         this.notes = c.notes;
         this.date = c.date;
         this.tag1 = t[0] ? t[0].label : '';
         this.iconTag = t[0] ? t[0].icon : '';
         this.isPills = !!t[0];
         this.tag2 = t[1] ? t[1].label : '';
         this.iconTag2 = t[1] ? t[1].icon : '';
         this.isPills2 = !!t[1];
         this.tag3 = t[2] ? t[2].label : '';
         this.iconTag3 = t[2] ? t[2].icon : '';
         this.isPills3 = !!t[2];
         this.tag4 = t[3] ? t[3].label : '';
         this.iconTag4 = t[3] ? t[3].icon : '';
         this.isPills4 = !!t[3];
         this.tag5 = t[4] ? t[4].label : '';
         this.iconTag5 = t[4] ? t[4].icon : '';
         this.isPills5 = !!t[4];
         this.tag6 = t[5] ? t[5].label : '';
         this.iconTag6 = t[5] ? t[5].icon : '';
         this.isPills6 = !!t[5];
         this.tag7 = t[6] ? t[6].label : '';
         this.iconTag7 = t[6] ? t[6].icon : '';
         this.isPills7 = !!t[6];
         this.tag8 = t[7] ? t[7].label : '';
         this.iconTag8 = t[7] ? t[7].icon : '';
         this.isPills8 = !!t[7];
         this.tag9 = t[8] ? t[8].label : '';
         this.iconTag9 = t[8] ? t[8].icon : '';
         this.isPills9 = !!t[8];
         this.tag10 = t[9] ? t[9].label : '';
         this.iconTag10 = t[9] ? t[9].icon : '';
         this.isPills10 = !!t[9];
         this.tag11 = t[10] ? t[10].label : '';
         this.iconTag11 = t[10] ? t[10].icon : '';
         this.isPills11 = !!t[10];
      }

      else if(this.recordId=='0018c00002rOVLBAA4'){

         this.headingTextnew = 'Survey Highlights: Citadel 2024 Performance';
         this.summaryText = 'Overview of Citadel’s 2024 performance metrics and key focus areas derived from survey data.';
         this.notes = '1. Citadel achieved a 12% ROI in 2024, outperforming its peer group average.2. Investments in AI-driven projects and renewables were key contributors.3. Plans for 2025 include increased allocations in healthcare AI and European expansion.'
         this.date = '01/24/2025';
         this.tag1 = "Survey Results";
         this.tag2 ="AI Investments";
         this.tag3 = "Renewable Energy";
         this.tag4 = "Citadel";
         this.iconTag = "standard:account";
         this.iconTag2 = "standard:account";
         this.iconTag3 = "custom:custom20";
         this.iconTag4 = "standard:account";

         this.isPills = true;
         this.isPills2 = true;
         this.isPills3 = true;
         this.isPills4 = true;
         this.isPills5 = false;
      }

         else if(this.recordId=='a0p8c00000CCjV4AAL'){

            this.headingTextnew = 'John Doe - Blackstone’s Debt Revolution';
            this.summaryText = '';
            this.notes = 'John Doe, a senior partner specializing in debt strategies at Blackstone, has been pivotal in transforming the firm\'s approach to debt investments over the last five years. Under his leadership, Blackstone has not only diversified its debt portfolio but also significantly outperformed its benchmarks. The firm\'s focus has shifted towards opportunistic debt investments, leveraging market dislocations to secure high-yield returns. Doe’s strategy involves a mix of direct lending, distressed debt, and structured credit to mitigate risk while maximizing returns. This holistic approach has resulted in remarkable gains, particularly in sectors like technology and healthcare, which have shown resilience and growth even in fluctuating markets. Doe’s vision for integrating advanced risk assessment tools has further solidified Blackstone\'s position as a leader in the debt market, promising continued success in the coming years.'
            this.date = '15/11/2023';
            this.tag1 = "GSO Capital Partners";
            this.tag2 ="Senior Partner";
            this.tag3 = "Debt Strategies";
            this.tag4 = "Performance Analysis";
            this.iconTag = "standard:account";
            this.iconTag2 = "standard:account";
            this.iconTag3 = "standard:account";
            this.iconTag4 = "standard:account";
   
            this.isPills = true;
            this.isPills2 = true;
            this.isPills3 = true;
            this.isPills4 = true;
            this.isPills5 = false;
         }

         else if(this.recordId=='a0p8c00000CCjV4AAL'){

            this.headingTextnew = 'John Doe - Blackstone’s Debt Revolution';
            this.summaryText = '';
            this.notes = 'John Doe, a senior partner specializing in debt strategies at Blackstone, has been pivotal in transforming the firm\'s approach to debt investments over the last five years. Under his leadership, Blackstone has not only diversified its debt portfolio but also significantly outperformed its benchmarks. The firm\'s focus has shifted towards opportunistic debt investments, leveraging market dislocations to secure high-yield returns. Doe’s strategy involves a mix of direct lending, distressed debt, and structured credit to mitigate risk while maximizing returns. This holistic approach has resulted in remarkable gains, particularly in sectors like technology and healthcare, which have shown resilience and growth even in fluctuating markets. Doe’s vision for integrating advanced risk assessment tools has further solidified Blackstone\'s position as a leader in the debt market, promising continued success in the coming years.'
            this.date = '15/11/2023';
            this.tag1 = "GSO Capital Partners";
            this.tag2 ="Senior Partner";
            this.tag3 = "Debt Strategies";
            this.tag4 = "Performance Analysis";
            this.iconTag = "standard:account";
            this.iconTag2 = "standard:account";
            this.iconTag3 = "standard:account";
            this.iconTag4 = "standard:account";
   
            this.isPills = true;
            this.isPills2 = true;
            this.isPills3 = true;
            this.isPills4 = true;
            this.isPills5 = false;
         }

         else if(this.recordId=='a0p8c00000CCjV5AAL'){

            this.headingTextnew = 'Blackstone Group – Next-Gen Technology Fund';
            this.summaryText = '';
            this.notes = 'Emily Carter, a prominent fund manager at Blackstone, is at the helm of the upcoming Future Tech Fund, set to launch in 2025. This fund aims to capitalize on next-generation technologies, including AI, quantum computing, and biotech innovations. During the presentation, Carter outlined the fund\'s strategy to partner with cutting-edge tech startups and established companies driving technological advancements. She emphasized Blackstone\'s commitment to leading the digital transformation across industries, leveraging the firm\'s extensive network and resources to foster innovation and drive significant returns for investors.'
            this.date = '01/12/2023';
            this.tag1 = "Future Tech Fund";
            this.tag2 ="Blackstone";
            this.tag3 = "Technology";
            this.tag4 = "Performance Analysis";
            this.iconTag = "standard:account";
            this.iconTag2 = "standard:account";
            this.iconTag3 = "standard:account";
            this.iconTag4 = "standard:account";
    
            this.isPills = true;
            this.isPills2 = true;
            this.isPills3 = true;
            this.isPills4 = true;
            this.isPills5 = false;
         }

         else if(this.recordId=='a0p8c00000CCjX5AAL'){

            this.headingTextnew = 'Alex Turner - Pioneering Emerging Market Co-Investments';
            this.summaryText = '';
            this.notes = 'Alex Turner, a senior partner at Blackstone, spearheads the firm\'s co-investment strategy in emerging markets, focusing on sectors poised for explosive growth, such as fintech and renewable energy. The presentation detailed Blackstone\'s approach to identifying high-potential companies and structuring co-investment deals that align with investor goals for risk-adjusted returns. Turner highlighted the success of recent ventures, showcasing Blackstone\'s ability to leverage its global network and expertise to support portfolio company growth, while also offering strategic exits to maximize investor gains. The note emphasized the importance of local market understanding and partnership with local firms to mitigate risks associated with emerging markets.'
            this.date = '15/11/2023';
            this.tag1 = "Blackstone Energy Partners";
            this.tag2 ="Emerging Markets";
            this.tag3 = "Co-Investments";
            this.iconTag = "standard:account";
            this.iconTag2 = "standard:account";
            this.iconTag3 = "standard:account";
    
            this.isPills = true;
            this.isPills2 = true;
            this.isPills3 = true;
            this.isPills4 = false;
            this.isPills5 = false;
         }

         else if(this.recordId=='a0p8c00000Bd8ZtAAJ'){

            this.headingTextnew = 'Allianz Liquidity';
            this.summaryText = '';
            this.notes = 'At SuperReturns, Lauren Murphy met with Allianz to discuss acquiring LP positions. The conversation also touched on potential future fundraising involvement. Allianz is focused on liquidity needs for their existing portfolio.'
            this.date = '10/14/2024';
            this.tag1 = "Lauren Murphy";
            this.tag2 ="Emerging Markets";
            this.tag3 = "Co-Investments";
            this.iconTag = "standard:user";
            this.iconTag2 = "standard:account";
            this.iconTag3 = "standard:account";
    
            this.isPills = true;
            this.isPills2 = false;
            this.isPills3 = false;
            this.isPills4 = false;
            this.isPills5 = false;
         }


     }

     

     
     
     

   

     @api
     openModal_ProjectMozartclips(text){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isAssessmentHarryKeiley = false;
        this.isProjectMozartClip = true;


        this.headingText = 'Evaluation Highlights';
        this.summaryText = 'Key areas that need to be evaluated for deals in this sector';
        this.notes = ''
        this.date = '02/06/2022';
        this.tag1 = "Project Mozart";
        this.tag5 = "Peter Walter";
        this.iconTag = "custom:custom47";
        this.iconTag5 = "standard:contact";

        this.isPills = true;
        this.isPills2 = false;
        this.isPills3 = false;
        this.isPills4 = false;
        this.isPills5 = true;

     }

     

     @api
     openModal_Homeclips(text){

        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Renewables Q&A';
        this.summaryText = 'List of open questions that we need help on';
        this.notes = '1.	Does anyone have knowledge about the regulation that congress passed last year about privacy in the CX industry? <br/>2.	What are some conferences / events our team should attend? <br/>3.	Besides Peter Walter, are there any other experts we know in this sector? <br/>4.	Is there any application of AI technology (powerful prediction capabilities of AI) in this sector?'
        this.date = '01/04/2023';
        this.tag1 = "ESG – Energy";
        this.tag2 = "Christine Wilkinson";
        this.tag3 = "Robert Lozano";
        this.tag4 = "Michele Chandler";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";
        this.iconTag3 = "standard:user";
        this.iconTag4 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
        this.isPills4 = true;
        this.isPills5 = false;
        this.isPills6 = false;
        this.isPills7 = false;
        this.isPills8 = false;
        this.isPills9 = false;
        this.isPills10 = false;
        this.isPills11 = false;
     }

     @api
     openModal_SummaryKeyConversationswithInvestmentBanks(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Summary of Key Conversations with Investment Banks';
        this.summaryText = 'Sector intel from various Investment banks';
        this.notes = 'Houlihan Lokey – Jonathan talked to them last week, he is taking point on two opportunities they are working on. <br> Mizuho – No one in our team seems to have talked to them in 12 months. Who should be covering? <br>Raymond James – We have a meeting coming up with them next month. Team researching items for the meeting <br>Stephens – We have a lot going on with them that we need to coordinate. Rick, Scott, and Lisa and engaged with different bankers. Will consolidate notes from all conversations.'
        this.date = '04/10/2022';
        this.tag1 = "ESG – Energy";
        this.tag2 = "Christine Wilkinson";
        this.tag3 = "Robert Lozano";
        this.tag4 = "Michele Chandler";
        this.tag5 = "Houlihan Lokey";
        this.tag6 = "Raymond James";
        this.tag6 = "Stephens";
        this.tag7 = "Mizuho";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";
        this.iconTag3 = "standard:user";
        this.iconTag4 = "standard:user";
        this.iconTag5 = "standard:account";
        this.iconTag6 = "standard:user";
        this.iconTag7 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
        this.isPills4 = true;
        this.isPills5 = true;
        this.isPills6 = true;
        this.isPills7 = true;
        this.isPills8 = false;
        this.isPills9 = false;
        this.isPills10 = false;
        this.isPills11 = false;
     }

     @api
     openModal_AsiaPacificPetroleumConference2022Singapore(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Asia Pacific Petroleum Conference 2022, Singapore';
        this.summaryText = 'Internal Notes From Asia Pacific Petroleum Conference 2022';
        this.notes = 'Saudi Aramco raised its multi-billion dollar investment in China by finalizing and upgrading a planned joint venture in northeast China and acquiring an expanded stake in a privately controlled petrochemical group. Aramco agreed to acquire a 10% stake in privately controlled Rongsheng Petrochemical Co Ltd for about $3.6 billion.<br>From Deloitte report:<br>By practicing capital discipline and focusing on cash flow generation and payout, the global upstream industry is projected to generate its highest-ever free cash flows of $1.4 trillion by the end of 2022 (at an assumed annual Brent oil price of $106 per barrel). Now all eyes are on upstream companies to see if they will continue to prioritize shareholder payouts or increase their hydrocarbon reinvestment rate, driven by the urgency to provide affordable energy to the world.<br>Supportive policies, in combination with higher O&G cash flows in 2022, have enabled O&G companies to increase investment in clean energy. While this investment is expected to continue increasing, several factors could influence the pace of investment or shift the clean energy focus over the next 12 months.'
        this.date = '11/15/2022';
        this.tag1 = "ESG – Energy";
        this.tag2 = "Christine Wilkinson";
        this.tag3 = "Robert Lozano";
        this.tag4 = "Michele Chandler";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
        this.isPills4 = true;
     }

     @api 
     openModal_MeetingPrepResearchforCleanChoiceCEO(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Meeting Prep Research for CleanChoice CEO';
        this.summaryText = 'Collated intelligence about hydro from past meeting intel with Rick Rozman, John Harper and KPMG';
        this.notes = 'From the meeting with Rick Rozman:<br>Long-sizzling interest in green hydrogen ignited with the IRA’s enactment in August 2022. The law’s $3 per kilogram tax credit for eligible “clean” hydrogen could make it price-competitive with higher carbon “gray” hydrogen in much of the country. While challenges such as lack of infrastructure still make hydrogen uneconomic for some uses, new IRA-driven economics could open avenues for renewable energy developers and producers to benefit in 2023.<br>From our Cyber expert, John Harper:<br>One sign that the renewable energy industry is maturing is that it’s increasingly the target of cyberattacks. Cyber threats are expected to rise in 2023 and beyond as the clean energy transition progresses, focusing on both utility-scale and distributed renewable energy resources. Utilities and renewable developers are also expected to continue staffing up cybersecurity departments amid a growing gap in qualified cybersecurity talent.<br>From KPMG:<br>By mid-2022, the US offshore wind project development pipeline had grown to more than 40 gigawatts (GW) of potential generating capacity across 12 states. Currently, just 42 megawatts (MW) of capacity is operational, about 1 GW is under construction, and almost 19 GW is in the permitting phase. A further 20 GW is in the siting and planning phases and will likely take many more years to develop. So, the next few years could be critical for addressing challenges to unlock that growth.'
        this.date = '02/10/2023';
        this.tag1 = "ESG – Energy";
        this.tag2 = "Christine Wilkinson";
        this.tag3 = "Robert Lozano";
        this.tag4 = "Michele Chandler";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";
        this.iconTag3 = "standard:user";
        this.iconTag4 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
        this.isPills4 = true;
        this.isPills5 = false;
        this.isPills6 = false;
        this.isPills7 = false;
        this.isPills8 = false;
        this.isPills9 = false;
        this.isPills10 = false;
        this.isPills11 = false;
     }


     @api
     openModal_Challengestherenewablesindustry(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Challenges in the renewables industry';
        this.summaryText = 'The renewables industry, which includes solar, wind, hydro, geothermal, and biomass energy, is facing several challenges that are hindering its growth and development.';
        this.notes = '1. Cost: While the cost of renewable energy technologies has decreased significantly over the years, it still remains a challenge for the industry to compete with conventional energy sources like coal and natural gas. This is especially true for large-scale renewable energy projects.<br>2. Intermittency: Renewable energy sources like wind and solar are intermittent, meaning they can only generate electricity when the wind is blowing or the sun is shining. This makes it difficult to rely solely on renewable energy sources for electricity.<br>3. Storage: Energy storage technologies like batteries are still expensive and not yet efficient enough to store large amounts of renewable energy for long periods of time. This limits the ability of renewables to provide electricity during periods of high demand or when the wind isn\'t blowing or the sun isn\'t shining.<br>4. Grid infrastructure: The existing electricity grid infrastructure was not designed to accommodate large amounts of intermittent renewable energy sources. Upgrades to the grid are needed to accommodate the integration of renewable energy sources into the grid.<br>5. Policy and regulatory barriers: Policy and regulatory barriers can create obstacles for the development and deployment of renewable energy technologies. This includes policies that favor conventional energy sources over renewables, as well as regulations that make it difficult for renewable energy projects to obtain financing or permits.<br>6. Public perception: Finally, there are still some misconceptions and negative perceptions about renewable energy technologies among the public. This can create resistance to the development of renewable energy projects in certain communities'
        this.date = '03/30/2023';
        this.tag1 = "ESG – Energy";
        this.tag2 = "Christine Wilkinson";
        this.tag3 = "Robert Lozano";
        this.tag4 = "Michele Chandler";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";
        this.iconTag3 = "standard:user";
        this.iconTag4 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
        this.isPills4 = true;
        this.isPills5 = false;
        this.isPills6 = false;
        this.isPills7 = false;
        this.isPills8 = false;
        this.isPills9 = false;
        this.isPills10 = false;
        this.isPills11 = false;
     }

     @api
     openModal_BryantBusinessSolutions(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Bryant Business Solutions (CIM Decline)';
        this.summaryText = 'Intel we can use when researching for the next buyer list why they declined the company';
        this.notes = 'After reviewing the Confidential Information Memorandum (CIM), we decided to decline the investment opportunity due to the following reasons:<br/>• Lack of scalability: Although ABC Business Services has a solid customer base and a track record of steady revenue growth, we determined that the company\'s business model lacked the scalability necessary to support significant expansion.<br/>• Misalignment with investment criteria: Our investment strategy at the time was focused on larger companies with the potential for significant growth and a clear path to exit within 3-5 years. ABC Business Services did not align with this criteria.<br/>Despite these factors, we believe that ABC Business Services has the potential to be a successful business in the long term. However, based on our investment strategy and objectives, we have decided to pass on this opportunity.'
        this.date = '03/30/2023';
        this.tag1 = "Bryant Business Solutions";
        this.tag2 = "Christine Wilkinson";
        this.tag3 = "Payroll & Benefits Deals";
        this.iconTag = "standard:user";
        this.iconTag2 = "standard:user";
        this.iconTag3 = "custom:custom20";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
     }

     @api
     openModal_BDOUSA(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'BDO USA (Management Meeting Decline)';
        this.summaryText = 'Intel we should ensure this intel is re-used for our next Mandate.';
        this.notes = 'We have decided to decline the investment opportunity. Despite the company\'s strong reputation in the accounting industry and its impressive portfolio of clients, we ultimately determined that it did not meet our investment criteria.<br>While BDO USA, LLP has a solid track record of financial performance and a well-respected brand, we found that its growth potential was limited by its focus on traditional accounting services. Additionally, we identified concerns about the company\'s ability to adapt to emerging trends in the industry, including the increasing demand for digital services and the impact of regulatory changes.<br>After carefully evaluating the CIM and conducting discussions with the management team, we concluded that the potential return on investment did not outweigh the risks associated with the investment. As a result, we have decided to decline the opportunity and will continue to search for investment opportunities that align with our investment strategy and criteria.'
        this.date = '02/10/2023';
        this.tag1 = "BOD USA";
        this.tag2 = "Robert Lozano";
        this.tag3 = "Payroll & Benefits Deals";
        this.iconTag = "standard:user";
        this.iconTag2 = "standard:user";
        this.iconTag3 = "custom:custom20";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
     }

     @api
     openModal_KAIPartners(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'KAI Partners (Dropped after IOI)';
        this.summaryText = 'Critical information about their risk profile';
        this.notes = 'Deal Summary:<br>• Submitted an IOI for KAI Partners, a small private company in the US business services sector.<br>• Conducted additional due diligence and engaged in negotiations with the company.<br>• Decided to drop out of the deal due to concerns about the company\'s high levels of debt and limited growth potential in its current market.<br>• Noted potential for improvement in the company\'s operational efficiency and potential expansion into new markets.<br>• Continued to monitor the company\'s performance and explore other potential targets in the business services sector.'
        this.date = '02/02/2023';
        this.tag1 = "KAI Partners";
        this.tag2 = "Payroll & Benefits Deals";
        this.tag3 = "Lauren Murphy";
        this.iconTag = "standard:user";
        this.iconTag2 = "custom:custom20";
        this.iconTag3 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
        this.isPills3 = true;
     }

     @api
     openModal_SentureAdvisorIntelligence(){
      this.isModalOpenview = false;
      this.isClipViewData = false;
      this.isProjectMozartClip = false;
      this.isAssessmentHarryKeiley = false;
      this.isClipHomeTheme = true;

      this.headingText = 'Advisor Intelligence';
      this.summaryText = 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.';
      this.notes = 'Houlihan Lokey: Houlihan Lokey has a strong relationship with Senture, having previously worked on debt financing transactions. The bank believes that Senture is in a strong financial position and is well-positioned for growth. However, the bank\'s limited experience in the BPO sector may limit its ability to fully understand Senture\'s unique value proposition.<br />William Blair & Company: William Blair & Company has a close relationship with Senture\'s management team and has previously advised the company on strategic initiatives. The bank is well-versed in the BPO sector and has a deep understanding of Senture\'s competitive landscape. However, the bank may be too closely tied to Senture\'s management team to provide an objective perspective on potential buyers.<br />Piper Sandler: Piper Sandler has a solid understanding of the BPO sector and has previously advised on sell-side transactions in the space. The bank has a good working relationship with Senture and has a strong understanding of the company\'s financials. However, the bank\'s lack of experience with cybersecurity solutions may limit its ability to fully understand Senture\'s value proposition.<br />Lincoln International: Lincoln International has extensive experience in the BPO sector and has advised on numerous M&A transactions in the space. The bank has a good understanding of Senture\'s competitive landscape and is well-positioned to identify potential buyers. However, the bank\'s limited relationship with Senture may hinder its ability to win the mandate.'
      this.date = '03/24/2023';
      this.tag1 = "Early Opportunity - Senture";
      this.tag2 = "Houlihan Lokey";
      this.tag3 = "William Blair";
      this.tag4 = "Piper Sandler";
      this.tag5 = "Lincoln International";
      this.tag6 = "Senture";
      this.tag7 = "Christine Wilkinson";
      this.tag8 = "Robert Lozano";
      this.tag9 = "Michele Chandler";
      this.iconTag = "standard:account";
      this.iconTag2 = "standard:account";
      this.iconTag3 = "standard:account";
      this.iconTag4 = "standard:account";
      this.iconTag5 = "standard:account";
      this.iconTag6 = "standard:account";
      this.iconTag7 = "standard:user";
      this.iconTag8 = "standard:user";
      this.iconTag9 = "standard:user";

      this.isPills = true;
      this.isPills2 = true;
      this.isPills3 = true;
      this.isPills4 = true;
      this.isPills5 = true;
      this.isPills6 = true;
      this.isPills7 = true;
      this.isPills8 = true;
      this.isPills9 = true;
      this.isPills10 = false;
      this.isPills10 = false;
     }

     @api
     openModal_SentureMnASynergies(){
      this.isModalOpenview = false;
      this.isClipViewData = false;
      this.isProjectMozartClip = false;
      this.isAssessmentHarryKeiley = false;
      this.isClipHomeTheme = true;

      this.headingText = 'M&A Synergies';
      this.summaryText = 'M&A Market analysis covering opperational, market, talent, and cost synergies.';
      this.notes = 'Operational Synergies: Senture, Convergys, EXL Service Holdings, iQor, Sutherland Global Services, and Sykes Enterprises may have potential operational synergies related to shared processes, technologies, and best practices. For example, if Senture and Convergys both use similar software platforms for managing customer data, there may be opportunities to integrate those platforms and streamline processes across both companies.<br />Market Synergies: Senture and its competitors may have complementary strengths in different geographic regions, industry verticals, or service offerings. For example, there may be opportunities for market synergies if Senture and iQor have expertise in different areas of data management, or if Sykes Enterprises has a strong presence in a specific industry vertical that Senture can leverage.<br />Cost Synergies: Senture and its competitors may be able to achieve cost synergies related to economies of scale, shared infrastructure, or streamlined operations. For example, if Senture and Sutherland Global Services both have call centers in different locations, there may be opportunities to consolidate those call centers and reduce overhead costs.<br />Talent Synergies: Given that the outsourcing and data management services sector is highly dependent on skilled employees, there may be opportunities for Senture and its competitors to share talent, expertise, and resources. For example, if Senture and EXL Service Holdings both have specialized teams in different areas of data management, there may be opportunities to combine those teams and offer a broader range of services to clients.'
      this.date = '12/22/2022';
      this.tag1 = "Early Opportunity - Senture";
      this.tag2 = "Senture";
      this.tag3 = "Convergys Corporation";
      this.tag4 = "EXL Service Holdings";
      this.tag5 = "iQor Goldings Inc.";
      this.tag6 = "Sutherland Global Services Inc.";
      this.tag7 = "Sykes Enterprises";
      this.tag8 = "Incorporated";
      this.tag9 = "Christine Wilkinson";
      this.tag10 = "Robert Lozano";
      this.tag11 = "Michele Chandler";

      this.iconTag = "standard:account";
      this.iconTag2 = "standard:account";
      this.iconTag3 = "standard:account";
      this.iconTag4 = "standard:account";
      this.iconTag5 = "standard:account";
      this.iconTag6 = "standard:account";
      this.iconTag7 = "standard:account";
      this.iconTag8 = "standard:account";
      this.iconTag9 = "standard:user";
      this.iconTag10 = "standard:user";
      this.iconTag11 = "standard:user";

      this.isPills = true;
      this.isPills2 = true;
      this.isPills3 = true;
      this.isPills4 = true;
      this.isPills5 = true;
      this.isPills6 = true;
      this.isPills7 = true;
      this.isPills8 = true;
      this.isPills9 = true;
      this.isPills10 = false;
      this.isPills11 = false;
     }

     @api
     openModal_PortCoIntelSenture(){
      this.isModalOpenview = false;
      this.isClipViewData = false;
      this.isProjectMozartClip = false;
      this.isAssessmentHarryKeiley = false;
      this.isClipHomeTheme = true;
      this.headingText = 'Senture Analysis';
      this.summaryText = 'PortCo insights about Senture';
      this.notes = 'Positive Feedback:<br />John Smith, CEO of Acme Corp, previously evaluated acquiring Senture and noted that they had a strong reputation in the outsourcing and data management services sector.<br />Emily Johnson, COO of TwitchTV Inc, recently outsourced some data management services to Senture and was impressed with the quality of work and level of service.<br />Technology and Innovation:<br />Michael Chen, CTO of Innovate LLC, noted that Senture had a strong focus on technology and innovation, which could be a valuable asset in a potential acquisition.<br />Cultural Fit:<br />Sarah Lee, HR Director of Talent Solutions Group, expressed concerns about potential cultural differences between their company and Senture, and suggested that cultural fit would be an important consideration in any acquisition.'
      this.date = '03/20/2022';
      this.tag1 = "Early Opportunity - Senture";
      this.tag2 = "Senture";
      this.tag3 = "John Smith";
      this.tag4 = "Acme Corp";
      this.tag5 = "Emily Johnson";
      this.tag6 = "TwitchTV";
      this.tag7 = "Michael Chen";
      this.tag8 = "Sara Lee Talent Solutions Group";
      this.tag9 = "Christine Wilkinson";
      this.tag10 = "Robert Lozano";
      this.tag11 = "Michele Chandler";

      this.iconTag = "standard:account";
      this.iconTag2 = "standard:account";
      this.iconTag3 = "standard:account";
      this.iconTag4 = "standard:account";
      this.iconTag5 = "standard:account";
      this.iconTag6 = "standard:account";
      this.iconTag7 = "standard:account";
      this.iconTag8 = "standard:account";
      this.iconTag9 = "standard:user";
      this.iconTag10 = "standard:user";
      this.iconTag11 = "standard:user";

      this.isPills = true;
      this.isPills2 = true;
      this.isPills3 = true;
      this.isPills4 = true;
      this.isPills5 = true;
      this.isPills6 = true;
      this.isPills7 = true;
      this.isPills8 = true;
      this.isPills9 = true;
      this.isPills10 = true;
      this.isPills11 = true;

     }

     @api
     openModal_ExpertConsultantsSenture(){

      this.isModalOpenview = false;
      this.isClipViewData = false;
      this.isProjectMozartClip = false;
      this.isAssessmentHarryKeiley = false;
      this.isClipHomeTheme = true;
      this.headingText = 'Expert Analysis';
      this.summaryText = 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting';
      this.notes = 'Market and Industry:<br />• McKinsey & Company, a consulting firm, reported that the outsourcing and data management services industry is expected to continue to grow at a steady pace, which presents a favorable market for Senture.<br />• John Smith, a well-known figure in the BPO sector, provided feedback on Senture\'s innovative approach to technology, drawing on his extensive experience in the industry. John has over 25 years of experience in the BPO sector, having previously worked as the CEO of a major outsourcing company before transitioning to consulting.<br />Financials:<br />• PwC Consulting provided analysis on Senture\'s financials, which indicate a stable and well-managed business with steady revenue growth over the past few years and a healthy profit margin.<br />Potential Risks:<br />• Deloitte Consulting highlighted the potential risks associated with Senture\'s focus on technology and innovation, which could require ongoing investments and lead to increased costs if not managed properly.<br />• BPO Strategies noted the highly competitive nature of the outsourcing and data management services industry, and the risk of losing clients to larger players or new entrants in the market.<br />Overall, based on the feedback from these consulting firms and industry experts, Senture appears to be a stable and well-managed business with a strong reputation in the industry. John Smith\'s endorsement of Senture\'s innovative approach to technology reinforces the potential strength of this aspect of the business.<br />The potential risks highlighted by Deloitte Consulting and BPO Strategies would need to be carefully managed, but do not appear to be insurmountable. I believe that Senture could be a strong acquisition target for the right buyer, and further due diligence and analysis would be necessary to fully evaluate their potential.'
      this.date = '03/15/2021';
      this.tag1 = "Early Opportunity - Senture";
      this.tag2 = "Senture, McKinsey & Company";
      this.tag3 = "John Smith";
      this.tag4 = "PwC Consulting";
      this.tag5 = "Deloitte Consulting";
      this.tag6 = "BPO Stategies";
      this.tag7 = "Christine Wilkinson";
      this.tag8 = "Robert Lozano";
      this.tag9 = "Michele Chandler";

      this.iconTag = "standard:account";
      this.iconTag2 = "standard:account";
      this.iconTag3 = "standard:account";
      this.iconTag4 = "standard:account";
      this.iconTag5 = "standard:account";
      this.iconTag6 = "standard:account";
      this.iconTag7 = "standard:user";
      this.iconTag8 = "standard:user";
      this.iconTag9 = "standard:user";

      this.isPills = true;
      this.isPills2 = true;
      this.isPills3 = true;
      this.isPills4 = true;
      this.isPills5 = true;
      this.isPills6 = true;
      this.isPills7 = true;
      this.isPills8 = true;
      this.isPills9 = true;
      this.isPills10 = false;
      this.isPills11 = false;

     }

     @api
     openModal_SentureCompetitorSummary(){
      this.isModalOpenview = false;
      this.isClipViewData = false;
      this.isProjectMozartClip = false;
      this.isAssessmentHarryKeiley = false;
      this.isClipHomeTheme = true;

      this.headingText = 'Competitor Summary';
      this.summaryText = 'Details notes about Senture\'s competitors';
      this.notes = 'Convergys Corporation: Convergys is a global provider of customer management services, including customer service, technical support, and sales. The company has a presence in over 30 countries and serves clients in a variety of industries.<br />EXL Service Holdings, Inc.: EXL is a provider of business process outsourcing services, including finance and accounting outsourcing, operations management, and customer service. The company serves clients in a variety of industries, including healthcare, insurance, and banking.<br />iQor Holdings Inc.: iQor is a provider of business process outsourcing services, including customer care, collections, and technical support. The company has a presence in over 18 countries and serves clients in a variety of industries.<br />Sutherland Global Services Inc.: Sutherland is a global provider of business process outsourcing services, including customer care, finance and accounting, and supply chain management. The company has a presence in over 20 countries and serves clients in a variety of industries.<br />Sykes Enterprises, Incorporated: Sykes is a global provider of customer contact management solutions and services, including customer care, technical support, and sales. The company has a presence in over 20 countries and serves clients in a variety of industries.'
      this.date = '01/05/2023';
      this.tag1 = "Early Opportunity - Senture";
      this.tag2 = "Senture";
      this.tag3 = "Convergys Corporation";
      this.tag4 = "EXL Service Holdings";
      this.tag5 = "iQor Goldings Inc.";
      this.tag6 = "Sutherland Global Services Inc.";
      this.tag7 = "Sykes Enterprises";
      this.tag8 = "Incorporated";
      this.tag9 = "Christine Wilkinson";
      this.tag10 = "Robert Lozano";
      this.tag11 = "Michele Chandler";
      this.iconTag = "standard:account";
      this.iconTag2 = "standard:account";
      this.iconTag3 = "standard:account";
      this.iconTag4 = "standard:account";
      this.iconTag5 = "standard:account";
      this.iconTag6 = "standard:account";
      this.iconTag7 = "standard:account";
      this.iconTag8 = "standard:account";
      this.iconTag9 = "standard:user";
      this.iconTag10 = "standard:user";
      this.iconTag11 = "standard:user";

      this.isPills = true;
      this.isPills2 = true;
      this.isPills3 = true;
      this.isPills4 = true;
      this.isPills5 = true;
      this.isPills6 = true;
      this.isPills7 = true;
      this.isPills8 = true;
      this.isPills9 = true;
      this.isPills10 = true;
      this.isPills11 = true;
     }

     @api
     openModal_TrendtheBusiness(){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Trend in the Payroll';
        this.summaryText = 'Analysis of Payroll sector';
        this.notes = 'After evaluating several deals in the business services space over the past couple of years, and analyzing notes from our calls with Deloitte, we have identified a trend that is worth considering. The trend we have noticed is that many small and mid-sized business services companies are struggling to keep up with larger players in the industry, particularly in the areas of technology and innovation.<br>Some of the companies we evaluated or ran due diligence on that exhibit this trend include:<br>1. Acme Business Services - A small BPO company that specializes in accounting and finance outsourcing. While Acme had a solid customer base, its technology was outdated and unable to keep up with the larger players in the market.<br>2. XYZ Consulting - A mid-sized consulting firm that offered a range of business services. Despite its strong reputation and expertise, XYZ Consulting was struggling to stay competitive due to its lack of investment in technology and innovation.<br>3. Summit Solutions - A small technology consulting firm that specialized in data management and analytics. Summit Solutions had a niche market but was unable to expand its offerings beyond its core competencies due to a lack of investment in R&D.<br>Overall, the trend we have spotted in the business services space is that smaller companies are finding it difficult to compete with larger players in the industry. To stay competitive, smaller companies will need to invest more in technology and innovation to differentiate themselves and provide more value to their clients.'
        this.date = '01/20/2023';
        this.tag1 = "Payroll & Benefits Deals";
        this.tag2 = "Leonardo Meza";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
     }

     @api
     openModal_TrendLegalProcessOutsourcing (){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Expert Insights';
        this.summaryText = 'Summary of Payroll experts on recent market changes';
        this.notes = 'Between 2018-22 there has been a growing trend of companies outsourcing legal services to third-party providers in order to reduce costs and improve efficiency. As a result, there has been a proliferation of LPO providers offering a range of services, from document review to contract management.<br>Based on due diligence calls with LPO providers and discussions with experts in the industry, it appears that the market is becoming increasingly crowded, with new entrants entering the space and established players expanding their offerings. In addition, there is a growing trend towards consolidation, as larger providers seek to acquire smaller players in order to gain a competitive advantage.<br>As with the broader business services space, technology is also playing an increasingly important role in the LPO industry. Many providers are investing in artificial intelligence and other advanced technologies to streamline their processes and enhance the value they provide to clients.<br>Overall, it appears that the LPO industry is experiencing a similar trend of fragmentation and consolidation as the broader business services space, driven in large part by the ongoing shift towards outsourcing and the growing role of technology in the industry.<br>\The consultants at Deloitte have also pointed out that this trend is driven by the need for LPO companies to differentiate themselves in an increasingly crowded market. By offering specialized services, LPO companies can provide greater value to clients and distinguish themselves from competitors.<br>Some of the LPO companies we have assessed that are following this trend include:<br>• Acme LPO, which specializes in IP (intellectual property) law<br>• Smith LPO, which focuses on employment law<br>• Johnson LPO, which provides services in the area of healthcare law'
        this.date = '01/15/2023';
        this.tag1 = "Payroll & Benefits Deals";
        this.tag2 = "Richard Fisher";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
     }

     @api
     openModal_RobAttendedLPOSummit (){
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isAssessmentHarryKeiley = false;
        this.isClipHomeTheme = true;

        this.headingText = 'Rob Attended LPO Summit';
        this.summaryText = 'LPO intel from the summit we can use when talking to prospective companies and buyers';
        this.notes = '• Attended LPO Summit and met with Acme Legal Solutions CEO John Smith and Jones LPO COO Mary Johnson<br>• Acme Legal Solutions is investing heavily in technology, specifically in natural language processing and machine learning, to improve their document review process<br>• Acme is expanding their service offerings to include more high-value work such as M&A due diligence and contract review<br>• Jones LPO is concerned about increasing competition in the market and is looking into diversifying their client base, exploring opportunities in the healthcare sector<br>• Attended a keynote session by technology startup LegalTech AI<br>• LegalTech AI CEO Sarah Lee discussed their AI platform for streamlining contract review and analysis<br>• Technology is transforming the legal industry beyond just LPO services.'
        this.date = '11/11/2022';
        this.tag1 = "Payroll & Benefits Deals";
        this.tag2 = "Robert Lozano";
        this.iconTag = "custom:custom20";
        this.iconTag2 = "standard:user";

        this.isPills = true;
        this.isPills2 = true;
     }

     closeModal() {
         // to close modal set isModalOpen tarck value as false
        this.isModalOpenview = false;
        this.isClipViewData = false;
        this.isProjectMozartClip = false;
        this.isClipHomeTheme = false;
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
        
        //  const objChild = this.template.querySelector('c-add-Notes-Popup');
        //  objChild.openModal();
        //  this.isModalOpenview = false;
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
        //  const objChild = this.template.querySelector('c-add-Notes-Popup');
        //  objChild.openModal();
        //  this.isModalOpenview = false;
        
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
        let ev = new CustomEvent('childmethod', 
             {detail : this.isModalOpenview}
            );
        this.dispatchEvent(ev);
     }

    // handlesendEmailClick() {
    //     this.isModalOpen = false;
    //     const objChild = this.template.querySelector('c-send-Email-Popup');
    //     objChild.openModal(this.recordId);
    // }

    // handlesendEmailClick() {
    //     this.isModalOpenview = false;
    //       let sectmodal = this.template.querySelector(".slds-modal");
  
    //      let bodyClose = sectmodal.closest('body');
    //      bodyClose.style.overflow = "auto";
    //      console.log(bodyClose,'bodyClose');
    //      /* for caousel reset*/
    //      this.currentindexno = 0; 
    //      this.i = 0;
    //      this.getdisabled = false;
    //      this.prevdisableButton = true;
    //      this.currentindex = 0;
    //      let ev = new CustomEvent('childmethod', 
    //           {isEmail : true}
    //          );
    //      this.dispatchEvent(ev);
    //  }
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