import { LightningElement, track, api } from 'lwc';

export default class ViewMeetingCallEmailPop extends LightningElement {
    @track isModalOpenview = false;
    @track filesDisplay = false;
    @api
     openModal(recordsID) {
         // to open modal set isModalOpen tarck value as true
         console.log("recordId=======>",recordsID);
         this.isModalOpenview = true;
         this.recordid=recordsID;
         this.iconName="standard:call";
         this.iconTextName="Call";
         this.subject="BPO Connect";
         this.date="1/5/2023"
         this.note="Spoke to Chris. He's recovered from a bad back which he injured while skiiing. Chris mentioned he's been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month."
         this.user="Robert Lozano";
         this.tag="Danny Gross";
         this.tag2="TLK Group";
         this.tag3="Chris Powers";
         this.iconTag1="standard:contact",
         this.iconTag2="standard:account",
         this.iconTag3="standard:contact",
         this.isPills1 = true,
         this.isPills2 = true,
         this.isPills3 = true,
         this.isPills4 = false,
         this.isPills5 = false,
         this.isPills6 = false

         //  setTimeout(() => {
 
        //      let sectmodal = this.template.querySelector(".slds-modal");
        //      let bodyClose = sectmodal.closest('body');
        //      bodyClose.style.overflow = "hidden";
        //      console.log(bodyClose,'bodyClose');
 
        //  }, 0);
     }

     @api
     openModal_EsgEnergy(recordsID){
         this.isModalOpenview = true;
         this.recordid=recordsID;
         this.iconName="standard:date_input";
         this.iconTextName="Meeting";
         this.subject="Meeting with Jim";
         this.date="01/24/2023"
         this.note="Met with Jim over Lunch last week. This was part of my periodic catchup since Jim is well connected in the industry and also an active board member on several high tech firms.\nOne of the things Jim mentioned was that there is a high likelihood of Senture looking to do a transaction this year. My takeaway was that they are in early stages of their internal discussions. This is the right time for us to figure out a plan."
         this.user="Christine Wilkinson";
         this.tag="Jim Tribe";
         this.tag2="Project Mozart";
         this.tag3="Peter";
         this.iconTag1="standard:contact",
         this.iconTag2="custom:custom47",
         this.iconTag3="standard:contact",
         this.isPills1 = true,
         this.isPills2 = false,
         this.isPills3 = false
     }
     
     @api
     openModal_techExper(recordsID){
         this.isModalOpenview = true;
         this.recordid=recordsID;
         this.iconName="standard:date_input";
         this.iconTextName="Meeting";
         this.subject="Tech Expert";
         this.date="04/05/2022"
         this.note="Call with Peter Walter, an expert we had engaged with for this deal. Peter thinks it's a game changer with the technology. Peter he knows few of the Senior management from his past and thinks they're on a winner based on private conversations. Expert is going to reach out to see if he can setup an intro."
         this.user="Christine Wilkinson";
         this.tag="Christine Wilkinson";
         this.tag2="Project Mozart";
         this.tag3="Peter";
         this.iconTag1="standard:user",
         this.iconTag2="custom:custom47",
         this.iconTag3="standard:contact",
         this.isPills1 = true,
         this.isPills2 = true,
         this.isPills3 = true
     }

     @api
     openModal_WilliamBlair(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="William Blair / Cirrus Capital Connect";
      this.date="01/25/2023"
      this.note="• Discussed recent management changes at Senture, potential impact on M&A strategy \n• Jane mentioned that Senture has been approached by potential buyers in the past, but no deal has materialized \n• Robert expressed interest in exploring a potential acquisition of Senture and requested more information on the company's financials and growth prospects \n• Jane agreed to set up a call with Senture's management team and facilitate an introduction for Robert \n• Robert requested that William Blair provide an initial valuation range for Senture based on current market conditions \nNext steps: \n• William Blair to schedule an introductory call with Senture's management team \n• William Blair to provide an initial valuation range for Senture within the next week \n• Robert to review initial valuation range and determine next steps for pursuing a potential acquisition of Senture."
      this.user="Robert Lozano";
      this.tag="William Blair";
      this.tag2="Senture";
      this.tag3="Lisa Lippe";
      this.tag4="Robert Lozano";
      this.iconTag1="standard:account",
      this.iconTag2="standard:account",
      this.iconTag3="standard:user",
      this.iconTag4="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true
     }

     @api
     openModal_IndustryExpert(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Industry Expert";
      this.date="01/20/2023"
      this.note="• Robert introduced his firm's interest in cybersecurity, specifically in the BPO sector.\n• Tom provided an overview of Convergys Corporation's business and recent cybersecurity initiatives.\n• Lisa shared financial information on Convergys Corporation, including revenue and EBITDA margins, and expressed interest in exploring potential partnerships and joint ventures in cybersecurity.\n• Tom discussed expected industry consolidation and a greater focus on cloud-based solutions.\n• Robert inquired about potential synergies between Convergys Corporation and Senture.\n• The group discussed potential areas for collaboration and agreed to stay in touch."
      this.user="Robert Lozano";
      this.tag="Senture";
      this.tag2="Robert Smith";
      this.tag3="Sarah Robertson";
      this.tag4="Tom lee";
      this.tag5="Lisa Chen";
      this.iconTag1="standard:account",
      this.iconTag2="standard:user",
      this.iconTag3="standard:user",
      this.iconTag4="standard:user",
      this.iconTag5="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true,
      this.isPills5 = true
     }

     @api
     openModal_MarketUpdate(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Market Update";
      this.date="01/20/2023"
      this.note="Attendees: \n• Robert Smith (CEO, Acme Corp) \n• Sarah Robertson \nDiscussion: \n• Sarah introduced herself and provided background on her firm's interest in the cybersecurity space, particularly in the BPO sector.\n• Robert noted that Acme Corp had previously evaluated acquiring Senture and was impressed with their strong reputation in the outsourcing and data management services sector.\n• Sarah asked about Robert's overall view of the cybersecurity space and potential future trends. Robert noted that he expected increased demand for cloud-based solutions and increased focus on data privacy and protection.\n• Sarah asked for Robert's opinion on Senture's current market positioning and potential for growth. Robert noted that Senture had a strong track record of providing high-quality services to clients and that he believed there were opportunities for the company to expand its offerings and customer base.\n• The group discussed potential areas for collaboration and agreed to stay in touch.\nNext Steps:\n• Sarah will follow up with Robert to discuss potential collaboration opportunities further.\n• Robert will provide additional information on Acme Corp's cybersecurity initiatives and potential areas for partnership."
      this.user="Robert Lozano";
      this.tag="Senture";
      this.tag2="Robert Smith";
      this.tag3="Sarah Robertson";
      this.tag4="Christine Wilkinson";
      this.iconTag1="standard:account",
      this.iconTag2="standard:user",
      this.iconTag3="standard:user",
      this.iconTag4="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true
     }

     @api
     openModal_ConsultantInsights(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Consultant Insights";
      this.date="08/26/2022"
      this.note="Robert has over 25 years of experience in the BPO sector, having started his career as a consultant at a global management consulting firm, where he specialized in process optimization and outsourcing strategies. He later transitioned to an operational role, joining a major outsourcing company where he held various positions, including COO and eventually CEO. During his time in the industry, Robert oversaw the successful acquisition and integration of several companies and managed large-scale operations across multiple geographies. He also established a reputation as an industry thought leader, frequently speaking at conferences and contributing to publications on outsourcing and BPO best practices.Robert provided feedback on Senture's innovative approach to technology, drawing on his extensive experience in the BPO sector. He noted that Senture had a strong reputation in the outsourcing industry, and recommended that Sarah speak to a few key players in the space. Robert recommended speaking with: \n• Jane Lee, at William Blair who specializes in BPO deals. She has advised on several notable transactions in the space and has a deep network of industry contacts. \n• Tom Baker, the CEO of iQor. Tom has a strong understanding of the BPO market and is a respected figure in the industry. He may be able to provide additional insights on Senture's competitive landscape."
      this.user="Robert Lozano";
      this.tag="Senture";
      this.tag2="Robert Smith";
      this.tag3="Laurn Murphy";
      this.tag4="Sarah Robertson";
      this.iconTag1="standard:account",
      this.iconTag2="standard:user",
      this.iconTag3="standard:user",
      this.iconTag4="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true
     }

     @api
     openModal_MeetingwithHoulihanLokey(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Meeting with Houlihan Lokey regarding potential merger";
      this.date="03/30/2023"
      this.note="•	The purpose of the meeting was to discuss the potential purchase of Senture.\n•	Robert Lozano expressed interest in exploring the possibility of a pruchase and asked for more information about Senture’s financials, market position, and growth prospects.\n•	Chris Powers provided an overview of Senture’s financials, highlighting its strong revenue growth and profitability.\n•	Christine asked about the potential synergies between the two other companies and whether the merger would create value for shareholders.\n•	Bob Johnson explained that there were several areas where the companies could achieve synergies, including cost savings and cross-selling opportunities.\n•	The parties agreed to continue discussions and exchange more detailed financial information before making any final decisions.\n•	Chris Powers thanked Roberto and Christine for their time and reiterated his firm's commitment to working towards a successful merger."
      this.user="Robert Lozano";
      this.tag="Senture";
      this.tag2="Houlihan Lokey";
      this.tag3="Chris Powers";
      this.tag4="Robert Lozano";
      this.tag5="Christine Wilkinson";
      this.tag4="Sarah Robertson";
      this.iconTag1="standard:account",
      this.iconTag2="standard:account",
      this.iconTag3="standard:contact",
      this.iconTag4="standard:contact",
      this.iconTag5="standard:contact",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true,
      this.isPills5 = true,
      this.isPills6 = false,
      this.isPills7 = false,
      this.isPills8 = false
     }

     @api
     openModal_EnergyConnect(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Energy Connect";
      this.date="01/05/2023"
      this.note="Spoke to Chris. He's recovered from a bad back which he injured while skiing. Chris mentioned he's been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other Energy companies. Will connect again in a month."
      this.user="Robert Lozano";
      this.tag="TLK Group";
      this.tag2="Chris Powers";
      this.tag3="Danny Gross";
      this.iconTag1="standard:account",
      this.iconTag2="standard:contact",
      this.iconTag3="standard:contact",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = false,
      this.isPills5 = false,
      this.isPills6 = false,
      this.isPills7 = false,
      this.isPills8 = false
     }

     @api
     openModal_DiscussEnergyOpportunities(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Discuss Energy Opportunities";
      this.date="01/04/2023"
      this.note="Had a productive call with the HL team. The objective was two folds: HL to present their view of the market Explain to them what we were looking for in the Energy space This is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. We also discussed the intersection of Energy services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. The meeting ran over – most likely they will schedule a follow up next month"
      this.user="Robert Lozano";
      this.tag="Polyzen ";
      this.tag2="Eric Siegert";
      this.tag3="Chris Powers";
      this.tag4="Todd Carter";
      this.tag5="Fuze";
      this.tag6="TLK Group";
      this.tag7="Talkdesk";
      this.tag8="ResultsCX";
      this.iconTag1="standard:account",
      this.iconTag2="standard:contact",
      this.iconTag3="standard:contact",
      this.iconTag4="standard:contact",
      this.iconTag5="standard:account",
      this.iconTag6="standard:account",
      this.iconTag7="standard:account",
      this.iconTag8="standard:account",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true,
      this.isPills5 = true,
      this.isPills6 = true,
      this.isPills7 = true,
      this.isPills8 = true
     }

   @api 
   openModal_EmailCheckingIn(recordsID) {
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:email";
      this.iconTextName="Email";
      this.subject="Email: Checking in";
      this.date="12/05/2022"
      this.note="From: lmurphy@cirruscapitals.com To: cpowers@hl.com Chris,Just left you a voicemail. I was hoping to get an update for Project Friday Energy deal we’d discussed back in April Let me know if you have a few minutes to catch up today. Thanks, Robert"
      this.user="Robert Lozano";
      this.tag="Polyzen ";
      this.tag2="Chris Powers";
      this.iconTag1="standard:account",
      this.iconTag2="standard:contact",
      this.isPills1 = false,
      this.isPills2 = true
      this.isPills3 = false,
      this.isPills4 = false,
      this.isPills5 = false,
      this.isPills6 = false,
      this.isPills7 = false,
      this.isPills8 = false
   }

     @api
     openModal_mm1(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Updates from Chris Powers";
      this.date="01/30/2023"
      this.note="Chris said he meet with Donal CEO of CleanBay Renewables. Chris shared the following intel about CleanBay:\n - CleanBay created utility-scale bioconversion facilities intended to fully recycle litter waste and produce clean power.\n - CleanBay looking to expand the offering to new parts of the state then expand to other states with the goal to head internationally.\n - CleanBay management team have indicated that they’re busy for the next 6 month then considering strategic investment interests\nChris said he will share more information as he continues to engage with CleanBay management team\n\nChris said he had a meeting last week with Waterford Services, they making waves in the Energy Storage space with new technology and offerings. Waterford\’s strategic plan will be to expand their offerings through inorganic growth over the next 2 years. Nothing will happen here for a while but will keep us posted.\n\nChris also mentioned few other companies that he’ll be engaging with soon, Inprova Group and Cloudity.\n\nChris said he will share more information in our next meeting."
      this.user="Robert Lozano";
      this.tag="Lauren Murphy";
      this.tag2="Chris Powers";
      this.tag3="ESG -Energy";
      this.tag4="CleanBay Renewables";
      this.tag5="Houlihan Lokey";
      this.tag6="Waterford Services";
      this.tag7="Inprova Group";
      this.tag8="Cloudity";
      this.iconTag1="standard:contact",
      this.iconTag2="standard:contact",
      this.iconTag3="custom:custom20",
      this.iconTag4="custom:custom20",
      this.iconTag5="standard:account",
      this.iconTag6="standard:account",
      this.iconTag7="standard:account",
      this.iconTag8="standard:account",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true,
      this.isPills5 = true,
      this.isPills6 = true,
      this.isPills7 = true,
      this.isPills8 = true
     }
     isPills1 = false;
     isPills2 = false;
     isPills3 = false;
     isPills4 = false;
     isPills5 = false;
     isPills6 = false;
     

     @api
     openModal_BPOTechExpert(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Intelligence Briefing on Prospective Deal within the Payroll and Benefits Industry";
      this.date="08/05/2022"
      this.note="In a strategic shift, the meeting opened with Peter Walter presenting fresh intelligence on a burgeoning opportunity within the payroll and benefits industry itself. \"Senture is not just a player; it's a game-changer,\" Peter began, capturing the team's interest. He delved into how this enterprise is leveraging AI-driven analytics to revolutionize payroll processing and benefits allocation, setting new industry benchmarks. The innovation wasn't just in technology but also in their business model, offering modular solutions adaptable to businesses of varying scales, a flexibility yet unseen by competitors. The deal team leaned in, intrigued by the prospect of investing in a domain they understood, but which was being transformed as they watched.\nPeter then shared critical market analysis, revealing that while the global payroll and benefits industry is expected to grow exponentially, companies harnessing artificial intelligence and data analytics remain the minority, creating a window for significant market capture. Moreover, he disclosed recent chatter about potential regulatory changes favoring transparent and tech-forward payroll systems, information not yet public but verified by his reliable sources. This company, with its cutting-edge approach, not only stands to benefit from these shifts but could also define industry standards moving forward. Energized by the insider insights and the company's strategic positioning, the deal team began outlining due diligence parameters, focusing on technological prowess, scalability, and potential market share, fully aware that this deal could set them at the forefront of an industry-wide evolution."
      this.user="Robert Lozano";
      this.tag="Christine Wilkinson";
      this.tag2="Robert Lozano";
      this.tag3="Peter Walter";
      this.tag4="Senture";
      this.tag5="Project Screens";
      this.isPills6=false;
      this.iconTag1="standard:user",
      this.iconTag2="standard:user",
      this.iconTag3="standard:contact",
      this.iconTag4="standard:account",
      this.iconTag5="custom:custom47",
      this.isPills1 = true;
      this.isPills2 = true;
      this.isPills3 = true;
      this.isPills4 = true;
      this.isPills5 = true;
     }

     @api 
     openModal_CallWithPeterWalter(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:task";
      this.iconTextName="Task";
      this.subject="Call Peter Walter";
      this.date="02/01/2023"
      this.note=""
      this.user="Robert Lozano";
      this.isPills1 = false;
      this.isPills2 = false;
      this.isPills3 = false;

     }

     @api
     openModal_mm(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Management Meeting";
      this.date="07/20/2022"
      this.note="Management Meeting Key takeaways: On-site management meeting Strong financials and market growth New product and services launching in the next two quarters Management team has strong experience in the space Peter was impressed with their technology stack and has ideas how it could expand to enhance Customer experience"
      this.user="Robert Lozano";
      this.tag="John Barnefield";
      this.tag2="Brian Wint";
      this.tag3="Christopher Deaton";
      this.tag4="Michael Nessler";
      this.tag5="Senture";
      this.tag6="Project Screens";
      this.isPills6=true;
      this.iconTag1="standard:contact",
      this.iconTag2="standard:contact",
      this.iconTag3="standard:contact",
      this.iconTag4="standard:contact",
      this.iconTag5="standard:account",
      this.iconTag6="custom:custom47"
     }

     @api
     openModal_clips(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Management Meeting";
      this.date="07/20/2022"
      this.note="Management Meeting Key takeaways: On-site management meeting Strong financials and market growth New product and services launching in the next two quarters Management team has strong experience in the space Peter was impressed with their technology stack and has ideas how it could expand to enhance Customer experience"
      this.user="Robert Lozano";
      this.tag="John Barnefield";
      this.tag2="Brian Wint";
      this.tag3="Christopher Deaton";
      this.tag4="Michael Nessler";
      this.tag5="Senture";
      this.tag6="Project Screens";
      this.isPills6=true;
      this.iconTag1="standard:contact",
      this.iconTag2="standard:contact",
      this.iconTag3="standard:contact",
      this.iconTag4="standard:contact",
      this.iconTag5="standard:account",
      this.iconTag6="custom:custom47"
     }

     @api
     openModal_ProjectCapitol(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Project Capitol - Stifel / Cirrus Capital";
      this.date="01/25/2023"
      this.note="Meeting with Stifel discussing Bryant Business Solutions. Company evaluated but decided to decline due to limited growth potential and misaligned investment criteria.\nAgreed to stay close on any potential deals in the healthcare and financial services sectors that may be of interest."
      this.user="Robert Lozano";
      this.tag="Payroll & Benefits Deals";
      this.tag2="Robert Lozano";
      this.tag3="Samantha Lee";
      this.iconTag1="custom:custom20",
      this.iconTag2="standard:user",
      this.iconTag3="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true
     }

     @api
     openModal_kiaUpdateProjectCue(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="KIA Update for Project Cue";
      this.date="01/20/2023"
      this.note="The management team at KAI Partners discussed their growth potential and how they planned to use investment funds to expand their business.\nHowever, we raised concerns about the high levels of debt that the company had taken on in the past and asked for more details about their plans to address this issue. While the management team presented some growth strategies to increase revenue, we were not fully convinced by their answers."
      this.user="Robert Lozano";
      this.tag="Payroll & Benefits Deals";
      this.tag2="Robert Lozano";
      this.tag3="Ryan Hatcher";
      this.iconTag1="custom:custom20",
      this.iconTag2="standard:user",
      this.iconTag3="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true
     }

     @api
     openModal_DeloitteCirrusCapital(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Deloitte / Cirrus Capital Payroll discussions";
      this.date="12/26/2022"
      this.note="Key Takeaways:\n• Deloitte has identified a trend in the Payroll space where clients are increasingly seeking providers that can offer end-to-end solutions rather than just specific services. This has led to some consolidation in the industry as larger providers acquire smaller ones to expand their capabilities.\n• Jane highlighted that there is significant competition in the Payroll space, particularly from providers based in India and the Philippines. These providers offer lower costs but may not have the same level of expertise as providers based in the US.\n• John asked about potential risks associated with investing in the Payroll space. Jane mentioned that one risk to consider is the potential for data breaches or security incidents. It's important for investors to conduct thorough due diligence on the providers' security protocols and data protection measures.\n• Jane also mentioned that the Payroll market is expected to continue to grow, driven by increased demand for legal services and the desire for cost savings. However, she cautioned that the market may become saturated over time, and investors should be mindful of the potential for price erosion."
      this.user="Robert Lozano";
      this.tag="Payroll & Benefits Deals";
      this.tag2="Jane Smith";
      this.tag3="Robert Lozano";
      this.iconTag1="custom:custom20",
      this.iconTag2="standard:user",
      this.iconTag3="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true
     }

     @api
     openModal_IntelCleanBayRenewables(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Intel - CleanBay Renewables";
      this.date="01/30/2023"
      this.note="Donal outlined they’ve created utility-scale bioconversion facilities intended to fully recycle litter waste and produce clean power. They’re looking to expand the offering to new parts of the state then expand to other states with the goal to head internationally."
      this.user="Robert Lozano";
      this.tag="ESG -Energy";
      this.tag2="CleanBay Renewables";
      this.tag3="Lauren Murphy";
      this.tag4="Donal Buckley";
      this.iconTag1="custom:custom20",
      this.iconTag2="custom:custom20",
      this.iconTag3="standard:user",
      this.iconTag4="standard:user",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true
     }

     @api
     openModal_PayrollConnect(recordsID){
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Payroll Connect";
      this.date="08/26/2022"
      this.note="Spoke to Chris. He's recovered from a bad back which he injured while skiing. Chris mentioned he's been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other Payroll companies. Will connect again in a month."
      this.user="Robert Lozano";
      this.tag="TLK Group";
      this.tag2="Payroll & Benefits Deals";
      this.tag3="Chris Powers";
      this.tag4="Danny Gross";
      this.iconTag1="standard:account",
      this.iconTag2="custom:custom20",
      this.iconTag3="standard:contact",
      this.iconTag4="standard:contact",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true,
      this.isPills4 = true
     }

     @api
     openModal_xz(recordsID) {
     
      // to open modal set isModalOpen tarck value as true
      this.isModalOpenview = true;
      this.recordid=recordsID;
      this.iconName="standard:date_input";
      this.iconTextName="Meeting";
      this.subject="Discuss BPO Opportunities";
      this.note="";
      this.date="1/4/2023"; 	
      this.user="Robert Lozano";
      this.tag="Eric Siegert";
      this.tag2="Chris Powers";
      this.tag3="Todd Carter";
      this.iconTag1="standard:contact",
      this.iconTag2="standard:contact",
      this.iconTag3="standard:contact",
      this.isPills1 = true,
      this.isPills2 = true,
      this.isPills3 = true
     //  setTimeout(() => {

     //      let sectmodal = this.template.querySelector(".slds-modal");
     //      let bodyClose = sectmodal.closest('body');
     //      bodyClose.style.overflow = "hidden";
     //      console.log(bodyClose,'bodyClose');

     //  }, 0);
  }

      @api
      openModal_BusinessServiceGCAAltiumNews(recordsID) {
         this.isModalOpenview = true;
         this.recordid=recordsID;
         this.iconName="standard:date_input";
         this.iconTextName="Meeting";
         this.subject="Business Service & GCA Altium News";
         this.note="Spoke to Scott and Eric about their acquisition of GCA Altium. Scott said he'll share more information as they integrate GCA better with Houlihan Lokey. Scott said Houlihan Lokey will be hiring two new partners within the business services group, Matthew Hudson and Spencer Lippman. Mr Hudson will be located in Baltimore and Mr Lippman in Houston";
         this.date="07/22/2022"; 	
         this.user="Robert Lozano";
         this.tag="GCA Altium";
         this.tag2="Scott Adelson";
         this.tag3="Eric Siegert";
         this.iconTag1="standard:contact",
         this.iconTag2="standard:contact",
         this.iconTag3="standard:contact",
         this.isPills1 = true,
         this.isPills2 = true,
         this.isPills3 = true
         
      }

      @api
      openModal_EmailRECirrusCapital(recordsID) {
         this.isModalOpenview = true;
         this.recordid=recordsID;
         this.iconName="standard:date_input";
         this.iconTextName="Meeting";
         this.subject="Email: RE: Cirrus Capital - Catching Up";
         this.note="From: cpowers@HL.com To: cwilkinson@cirruscapitalng.com Subject: Cirrus Capital - Catching Up Body: Hi Christine, Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA. Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome. We realized it has been quite some time since we last connected and wanted to reach out. It would be great to update you on our latest activity over lunch or dinner, ill be in LA Best, Chris Powers";
         this.date="06/03/2022"; 	
         this.user="Robert Lozano";
         this.tag="Todd Carter";
         this.iconTag1="standard:contact",
         this.isPills1 = true,
         this.isPills2 = false,
         this.isPills3 = false
         
      }

      @api
      openModal_callPopup(recordsID) {
         this.isModalOpenview = true;
         this.recordid=recordsID;
         this.iconName="standard:date_input";
         this.iconTextName="Meeting";
         this.subject="Call";
         this.note="Called Chris but left voice mail";
         this.date="01/25/2022"; 	
         this.user="Robert Lozano";
         this.tag="DRS Services USA";
         this.tag2="Chris Powers";
         this.iconTag1="standard:contact",
         this.iconTag2="standard:contact",
         this.isPills1 = true,
         this.isPills2 = true,
         this.isPills3 = false
         
      }

      @api
      openModalDeloitte(recordsID) {
         this.isModalOpenview = true;
         this.recordid=recordsID;
         this.iconName="standard:date_input";
         this.iconTextName="Meeting";
         this.subject="Payroll and Benefits Sector Insights";
         this.note="John emphasized the growing trend towards automation, with many companies seeking out robust software solutions to streamline operations. He also touched upon the rising importance of data analytics in predicting employee benefits utilization and highlighted potential regulatory changes on the horizon that could reshape the industry. John concluded by suggesting a few key market players to watch, indicating that partnerships and mergers could be on the rise. The information he shared greatly enhances our understanding and positions us well for strategic decision-making in this domain.";
         this.date="03/08/2023"; 	
         this.user="Robert Lozano";
         this.tag="John Whitmore";
         this.tag2="Deloitte";
         this.tag3="Christine Wilkinson";
         this.iconTag1="standard:contact",
         this.iconTag2="standard:contact",
         this.iconTag3="standard:contact",
         this.isPills1 = true,
         this.isPills2 = true,
         this.isPills3 = true
         
      }

     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpenview = false;
        //  let sectmodal = this.template.querySelector(".slds-modal");
 
        //      let bodyClose = sectmodal.closest('body');
        //      bodyClose.style.overflow = "auto";
        //      console.log(bodyClose,'bodyClose');
     }
     filesDisplayclick(event){
        this.filesDisplay = true;
     }

     handleNoteClickTaskview(){
        // this.isModalOpenview = false;
        // const objChild = this.template.querySelector('c-add-Notes-Popup');
        // objChild.openModal();  
        this.isModalOpenview = false;
        // let sectmodal = this.template.querySelector(".slds-modal");

        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');

        let ev = new CustomEvent('childmethod', 
             {detail : this.isModalOpenview}
            );
        this.dispatchEvent(ev);
        // this.isModalOpenview = false;
     }
     redirecttopage(){
        window.open("https://www.google.com", '_blank'); 
     }
     
      renderedCallback(){
          const style = document.createElement('style');
          style.innerText = `.slds-pill{
            background: #f3f3f3;
          }.slds-pill__remove{display:none}`;
          try {
             this.template.querySelector('.main-Container').appendChild(style);
         } catch (err) {
             console.log(err)
         }
      }
}
// jagriti 11 -  nov