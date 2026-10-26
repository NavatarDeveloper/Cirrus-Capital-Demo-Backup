import { LightningElement, track, api } from 'lwc';

export default class ClipViewPopCarouselNew extends LightningElement {
    @api recordId;
    @track isModalOpenview = false;
    @track isModalOpenviewThreeSlider = false;
    @track isModalOpenviewTwoSlider = false;
    @track mySlideV
    @track filesDisplay = false;
    iconStandard = "standard:event";
    iconTitle = "Meeting";
    i = 0;

    firstSlide = false;
    secoundSlide = false;
    thirdSlide = false;
    forthSlide = false;
    fifthSlide = false;
    currentSlide = 0;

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
    openModelClipNew(slideNumber) {
        this.setCurrentSlide(slideNumber);
        this.i=slideNumber;
        this.isModalOpenview = true;
        if(this.recordId == 'a0O8a00000krjzCEAQ') {
            this.headingTextSlide1='Bryant Business Solutions (CIM Decline)';
            this.summaryText1='Intel we can use when researching for the next buyer list why they declined the company';
            this.descriptionTextSlide1='After reviewing the Confidential Information Memorandum (CIM), we decided to decline the investment opportunity due to the following reasons:\n• Lack of scalability: Although ABC Business Services has a solid customer base and a track record of steady revenue growth, we determined that the company\'s business model lacked the scalability necessary to support significant expansion.\n• Misalignment with investment criteria: Our investment strategy at the time was focused on larger companies with the potential for significant growth and a clear path to exit within 3-5 years. ABC Business Services did not align with this criteria.\nDespite these factors, we believe that ABC Business Services has the potential to be a successful business in the long term. However, based on our investment strategy and objectives, we have decided to pass on this opportunity.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Bryant Business Solutions",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]
            this.dateSlide1='03/30/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Project Photon Buyer Meeting Summary';
            this.summaryText2='Intel we should ensure this intel is re-used for our next Mandate.';
            this.descriptionTextSlide2='Concise overview of buyer interactions for Project Photon, detailing their backgrounds, interests in Deacom\'s ERP software, and key investment insights.\nAres Management Corporation: A global alternative investment manager specializing in credit, private equity, real estate, and infrastructure asset classes. Founded in 1997 and headquartered in Los Angeles, CA, they focus on alternative strategies across various sectors.\n\nKKR & Co. Inc.: An American global investment company managing multiple alternative asset classes, including private equity, energy, infrastructure, real estate, credit, and hedge funds. They specialize in direct and fund of fund investments, acquisitions, leveraged buyouts, and management buyouts.\n\nArdian: A France-based, independent private equity investment company, one of the largest European-headquartered private equity funds. They manage or advise $156bn of assets globally, specializing in private equity, real assets, and credit.\n\nJMI Equity: A growth equity firm focused on investing in software companies. Founded in 1992, JMI Equity has completed more than 180 investments and 115 exits, typically investing between $25 million to $250 million.\n\nLLR Partners: A lower middle market private equity firm investing in technology and healthcare businesses. Founded in 1999, LLR Partners has raised more than $5 billion across six funds, focusing on high-impact growth initiatives.\n\nCPP Investments: Also known as the Canada Pension Plan Investment Board, this global investment management organization manages funds for the Canada Pension Plan. Established in 1997, they operate independently from the Canadian government and focus on pension plans, capital financing, and asset management.\n\nWarburg Pincus LLC: A global private equity firm based in New York City, focusing on growth investments across consumer, energy transition, sustainability, financial services, healthcare, industrial and business services, real estate, and technology sectors.\n\nAEA Investors: A private equity firm founded in 1968, headquartered in New York, and investing in b2b, commercial products, services, healthcare, and technology sectors globally.\n\nHarvest Partners: Established in 1981, this private equity firm focuses on leveraged buyout and growth capital investments in middle-market industrial, business services, consumer, and retail companies.\n\nWind Point Partners: A private equity investment firm that partners with top caliber executives to acquire well-positioned middle-market businesses, focusing on consumer products, industrial products, and business services.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Ares Management Corporation",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "KKR & Co. Inc.",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Ardian",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "JMI Equity",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "LLR Partners",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "CPP Investments",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "AEA Investors",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Harvest Partners",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Wind Point Partners",
                },
                {
                    id: '10',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Photon",
                },
                {
                    id: '11',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals - $25 to $100mn",
                }
            ]
            this.dateSlide2='02/10/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Private Equity Insights';
            this.summaryText3='Private equity firms show varied interest in our payroll projects, with KKR and Ardian keen on Eros and Photon, while others like Ares and CPP seek more data, and firms like JMI, LLR, Warburg, and AEA exercise caution and request further analysis.';
            this.descriptionTextSlide3='Following a series of pitches for our current payroll deals, we\'ve seen varied levels of interest and engagement from the roster of prominent private equity investors. Each firm provided insightful feedback and indicated their investment appetite as follows:\n\nAres Management showed substantial interest in Project Laguna, attracted by the stability and projected growth in the regional market. They have requested additional data on long-term customer retention strategies before progressing to the next phase of discussions.\n\nKKR expressed enthusiasm for Project Eros in India, citing the country\'s robust economic trajectory and their desire to increase their footprint in Asia. They\'ve signaled readiness for preliminary due diligence, pending clarification on regulatory compliances specific to the Indian market.\n\nArdian took a strong position on Project Photon in Brazil, attracted by the potential for scalable solutions in emerging markets. Their feedback pointed to the necessity for a clear path to technological adaptability in the dynamic Brazilian regulatory environment.\n\nJMI Equity indicated a cautious interest in Project Screens. They have asked for a deeper analysis of the competitive landscape and the technological edge of the project over existing solutions.\n\nLLR Partners had a more reserved approach, seeking further information on the revenue models of Project Laguna. They are keen to understand the customer acquisition cost and lifetime value before any serious consideration.\n\nCPP Investments has been meticulously analyzing Project Eros, seeking extensive details on the market penetration strategies and local partnerships. Their strategy leans toward a strong local presence and sustainable growth models.\n\nWarburg Pincus was intrigued by Project Photon\'s innovative approach but has reservations about the current political and economic volatility in Brazil. They recommend a wait-and-see approach, with an emphasis on risk mitigation.\n\nFinally, AEA Investors are still evaluating the merits and risks associated with Projects Screens and Laguna. They are particularly focused on the integration capabilities of these projects with existing tech ecosystems.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eos – India",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Photon – Brazil",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Screens",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Laguna",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Ares Management",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "KKR",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Ardian",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "JMI Equity",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:account',
                    pillsLabel: "LLR Partners",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:account',
                    pillsLabel: "CPP Investments",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Warburg Pincus",
                },
                {
                    id: '12',
                    pillsIcon: 'standard:account',
                    pillsLabel: "AEA Investors",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Trend in the Payroll';
            this.summaryText4='Trend in the Payroll';
            this.descriptionTextSlide4='After evaluating several deals in the business services space over the past couple of years, and analyzing notes from our calls with Deloitte, we have identified a trend that is worth considering. The trend we have noticed is that many small and mid-sized business services companies are struggling to keep up with larger players in the industry, particularly in the areas of technology and innovation.\nSome of the companies we evaluated or ran due diligence on that exhibit this trend include:\n1. Acme Business Services - A small BPO company that specializes in accounting and finance outsourcing. While Acme had a solid customer base, its technology was outdated and unable to keep up with the larger players in the market.\n2. XYZ Consulting - A mid-sized consulting firm that offered a range of business services. Despite its strong reputation and expertise, XYZ Consulting was struggling to stay competitive due to its lack of investment in technology and innovation.\n3. Summit Solutions - A small technology consulting firm that specialized in data management and analytics. Summit Solutions had a niche market but was unable to expand its offerings beyond its core competencies due to a lack of investment in R&D.\nOverall, the trend we have spotted in the business services space is that smaller companies are finding it difficult to compete with larger players in the industry. To stay competitive, smaller companies will need to invest more in technology and innovation to differentiate themselves and provide more value to their clients.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Leonardo Meza",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                }
            ]
            this.dateSlide4='01/20/2023';
            this.iconNameSlide4='Meeting';

            this.headingTextSlide5='Expert Insights';
            this.summaryText5='Summary of Payroll experts on recent market changes';
            this.descriptionTextSlide5='Between 2018-22 there has been a growing trend of companies outsourcing legal services to third-party providers in order to reduce costs and improve efficiency. As a result, there has been a proliferation of LPO providers offering a range of services, from document review to contract management.\nBased on due diligence calls with LPO providers and discussions with experts in the industry, it appears that the market is becoming increasingly crowded, with new entrants entering the space and established players expanding their offerings. In addition, there is a growing trend towards consolidation, as larger providers seek to acquire smaller players in order to gain a competitive advantage.\nAs with the broader business services space, technology is also playing an increasingly important role in the LPO industry. Many providers are investing in artificial intelligence and other advanced technologies to streamline their processes and enhance the value they provide to clients.\nOverall, it appears that the LPO industry is experiencing a similar trend of fragmentation and consolidation as the broader business services space, driven in large part by the ongoing shift towards outsourcing and the growing role of technology in the industry.\nThe consultants at Deloitte have also pointed out that this trend is driven by the need for LPO companies to differentiate themselves in an increasingly crowded market. By offering specialized services, LPO companies can provide greater value to clients and distinguish themselves from competitors.\nSome of the LPO companies we have assessed that are following this trend include:\n• Acme LPO, which specializes in IP (intellectual property) law\n• Smith LPO, which focuses on employment law\n• Johnson LPO, which provides services in the area of healthcare law';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Richard Fisher",
                }
            ]
            this.dateSlide5='01/15/2023';
            this.iconNameSlide5='Meeting';

        }
        
        else if(this.recordId == 'a0O8a00000kqGH1EAM') {
            this.headingTextSlide1='Advisor Intelligence';
            this.summaryText1='William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.';
            this.descriptionTextSlide1='Houlihan Lokey: Houlihan Lokey has a strong relationship with Senture, having previously worked on debt financing transactions. The bank believes that Senture is in a strong financial position and is well-positioned for growth. However, the bank\'s limited experience in the BPO sector may limit its ability to fully understand Senture\'s unique value proposition.\nWilliam Blair & Company: William Blair & Company has a close relationship with Senture\'s management team and has previously advised the company on strategic initiatives. The bank is well-versed in the BPO sector and has a deep understanding of Senture\'s competitive landscape. However, the bank may be too closely tied to Senture\'s management team to provide an objective perspective on potential buyers.\nPiper Sandler: Piper Sandler has a solid understanding of the BPO sector and has previously advised on sell-side transactions in the space. The bank has a good working relationship with Senture and has a strong understanding of the company\'s financials. However, the bank\'s lack of experience with cybersecurity solutions may limit its ability to fully understand Senture\'s value proposition.\nLincoln International: Lincoln International has extensive experience in the BPO sector and has advised on numerous M&A transactions in the space. The bank has a good understanding of Senture\'s competitive landscape and is well-positioned to identify potential buyers. However, the bank\'s limited relationship with Senture may hinder its ability to win the mandate.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Houlihan Lokey",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "William Blair",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Piper Sandler",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Lincoln International",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide1='03/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Competitor Summary';
            this.summaryText2='Details notes about Senture\'s competitors';
            this.descriptionTextSlide2='Convergys Corporation: Convergys is a global provider of customer management services, including customer service, technical support, and sales. The company has a presence in over 30 countries and serves clients in a variety of industries.\nEXL Service Holdings, Inc.: EXL is a provider of business process outsourcing services, including finance and accounting outsourcing, operations management, and customer service. The company serves clients in a variety of industries, including healthcare, insurance, and banking.\niQor Holdings Inc.: iQor is a provider of business process outsourcing services, including customer care, collections, and technical support. The company has a presence in over 18 countries and serves clients in a variety of industries.\nSutherland Global Services Inc.: Sutherland is a global provider of business process outsourcing services, including customer care, finance and accounting, and supply chain management. The company has a presence in over 20 countries and serves clients in a variety of industries.\nSykes Enterprises, Incorporated: Sykes is a global provider of customer contact management solutions and services, including customer care, technical support, and sales. The company has a presence in over 20 countries and serves clients in a variety of industries.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Convergys Corporation",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "EXL Service Holdings",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "iQor Goldings Inc.",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sutherland Global Services Inc.",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sykes Enterprises",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Incorporated",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='M&A Synergies';
            this.summaryText3='M&A Market analysis covering opperational, market, talent, and cost synergies.';
            this.descriptionTextSlide3='Operational Synergies: Senture, Convergys, EXL Service Holdings, iQor, Sutherland Global Services, and Sykes Enterprises may have potential operational synergies related to shared processes, technologies, and best practices. For example, if Senture and Convergys both use similar software platforms for managing customer data, there may be opportunities to integrate those platforms and streamline processes across both companies.\nMarket Synergies: Senture and its competitors may have complementary strengths in different geographic regions, industry verticals, or service offerings. For example, there may be opportunities for market synergies if Senture and iQor have expertise in different areas of data management, or if Sykes Enterprises has a strong presence in a specific industry vertical that Senture can leverage.\nCost Synergies: Senture and its competitors may be able to achieve cost synergies related to economies of scale, shared infrastructure, or streamlined operations. For example, if Senture and Sutherland Global Services both have call centers in different locations, there may be opportunities to consolidate those call centers and reduce overhead costs.\nTalent Synergies: Given that the outsourcing and data management services sector is highly dependent on skilled employees, there may be opportunities for Senture and its competitors to share talent, expertise, and resources. For example, if Senture and EXL Service Holdings both have specialized teams in different areas of data management, there may be opportunities to combine those teams and offer a broader range of services to clients.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Convergys Corporation",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "EXL Service Holdings",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "iQor Goldings Inc.",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sutherland Global Services Inc.",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sykes Enterprises",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Incorporated",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide3='12/22/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Senture Analysis';
            this.summaryText4='PortCo insights about Senture';
            this.descriptionTextSlide4='Positive Feedback:\nJohn Smith, CEO of Acme Corp, previously evaluated acquiring Senture and noted that they had a strong reputation in the outsourcing and data management services sector.\nEmily Johnson, COO of TwitchTV Inc, recently outsourced some data management services to Senture and was impressed with the quality of work and level of service.\nTechnology and Innovation:\nMichael Chen, CTO of Innovate LLC, noted that Senture had a strong focus on technology and innovation, which could be a valuable asset in a potential acquisition.\nCultural Fit:\nSarah Lee, HR Director of Talent Solutions Group, expressed concerns about potential cultural differences between their company and Senture, and suggested that cultural fit would be an important consideration in any acquisition.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "John Smith",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Acme Corp",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Emily Johnson",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "TwitchTV",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Michael Chen",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sara Lee Talent Solutions Group",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide4='03/20/2022';
            this.iconNameSlide4='Meeting';

            this.headingTextSlide5='Expert Analysis';
            this.summaryText5='Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting';
            this.descriptionTextSlide5='Market and Industry:\n• McKinsey & Company, a consulting firm, reported that the outsourcing and data management services industry is expected to continue to grow at a steady pace, which presents a favorable market for Senture.\n• John Smith, a well-known figure in the BPO sector, provided feedback on Senture\'s innovative approach to technology, drawing on his extensive experience in the industry. John has over 25 years of experience in the BPO sector, having previously worked as the CEO of a major outsourcing company before transitioning to consulting.\nFinancials:\n• PwC Consulting provided analysis on Senture\'s financials, which indicate a stable and well-managed business with steady revenue growth over the past few years and a healthy profit margin.\nPotential Risks:\n• Deloitte Consulting highlighted the potential risks associated with Senture\'s focus on technology and innovation, which could require ongoing investments and lead to increased costs if not managed properly.\n• BPO Strategies noted the highly competitive nature of the outsourcing and data management services industry, and the risk of losing clients to larger players or new entrants in the market.\nOverall, based on the feedback from these consulting firms and industry experts, Senture appears to be a stable and well-managed business with a strong reputation in the industry. John Smith\'s endorsement of Senture\'s innovative approach to technology reinforces the potential strength of this aspect of the business.\nThe potential risks highlighted by Deloitte Consulting and BPO Strategies would need to be carefully managed, but do not appear to be insurmountable. I believe that Senture could be a strong acquisition target for the right buyer, and further due diligence and analysis would be necessary to fully evaluate their potential.';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture, McKinsey & Company",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "John Smith",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "PwC Consulting",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Deloitte Consulting",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "BPO Stategies",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide5='03/15/2021';
            this.iconNameSlide5='Meeting';

        } 

     }

     @api
     openModal_clipThreeSlide(slideNumber) {
        this.setCurrentSlide(slideNumber);
        this.i=slideNumber;
        this.isModalOpenview = false;
        this.isModalOpenviewThreeSlider = true;
        if(this.recordId == 'a0O8a00000qKTm3EAG') {
            this.headingTextSlide1='Market Sizing Summary';
            this.summaryText1='Market size for Accusite';
            this.descriptionTextSlide1='Market Size and Growth:\n•	The global medical devices market was valued at $456.9 billion in 2023 and is projected to reach $612.7 billion by 2028, growing at a CAGR of 6.1%.\n•	Accusite operates within this robust market, focusing on niche areas of high demand and technological need.\n\nMarket Segmentation:\n•	The market is segmented into various categories such as diagnostic equipment, surgical instruments, patient monitoring devices, therapeutic equipment, and more.\n•	Accusite has a diversified product portfolio that caters to multiple segments, ensuring resilience to market fluctuations.\n\nTrends and Drivers:\n•	Technological Advancements: Innovations such as IoT integration, AI-driven diagnostics, and minimally invasive procedures are driving market growth.\n•	Aging Population: As the global population ages, there is an increased need for medical devices for chronic disease management and geriatric care.\n•	Regulatory Environment: Stringent regulations regarding product safety and efficacy are shaping the market landscape, favoring companies with strong compliance records';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Accusite Surgical",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Richard Fisher",
                }
            ]
            this.dateSlide1='02/15/2024';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Key Project Participants';
            this.summaryText2='Summary of the various vendors we are working with on the project';
            this.descriptionTextSlide2='These are the key client / vendors we are working with on this project:\n\nAccusite: We are working with their executive management team only on an ad hoc basis. They get involved only for specific questions about their business. The people who we have worked with thus far are:\n•	Caleb Marsh, CEO\n•	Brandon Dixon, CFO\n•	Mary Tomey, EVP – Sales\n\nPWC: PwC has been engaged by Blackstone as the auditor for this engagement. We are working with their team on a daily basis. Our main contacts are:\n•	Mahesh Joshi, Partner\n•	Sam Cooke, Director\n\nCravath Swaine & Moore: Cravath is the legal counsel on this project. We have worked with their team on previous engagements also and know them quite well. Our key contacts are:\n•	Dimitri Tolkin, Managing Partner\n•	Roxanne Wilson, Principal';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Accusite Surgical",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "PwC",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cravath Swaine & Moore",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Caleb Marsh",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Brandon Dixon",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Mary Tomey",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Mahesh Joshi",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sam Cooke",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Dimitri Tolkin",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Roxanne Wilson",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '12',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Richard Fisher",
                }
            ]
            this.dateSlide2='01/10/2024';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Financial Performance';
            this.summaryText3='Summary of the financial performance';
            this.descriptionTextSlide3='1.	Revenue and Growth Trends:\n•	Accusite has demonstrated consistent revenue growth over the past five years, with a CAGR of 12%.\n•	In the fiscal year 2023, the company reported total revenues of $635 million, representing an 18% increase from the previous year.\n\n2.	Profitability and Margins:\n•	Gross margins have remained healthy, averaging around 38% over the last three years.\n•	EBITDA margins have shown improvement, reaching 18% in the latest fiscal year.\n\n3.	Debt and Liquidity:\n•	The company maintains a prudent debt-to-equity ratio of 1.23, indicating a manageable level of leverage.\n•	Liquidity position is strong, with a current ratio of 1.7, reflecting the ability to meet short-term obligations.';
            this.pillsSlide3 = [
                
            ]
            this.dateSlide3='02/10/2024';
            this.iconNameSlide3='Meeting';


        }         

     }

     @api
     openModal_clipTwoSlide(slideNumber) {
        this.setCurrentSlide(slideNumber);
        this.i=slideNumber;
        this.isModalOpenviewTwoSlider = true;
        if(this.recordId == 'a0O8a00000qLoPuEAK') {
            this.headingTextSlide1='Project Scope';
            this.summaryText1='Summary of the areas that we analyzed for Voxys';
            this.descriptionTextSlide1='In this project we evaluated the Voxys technology in the following areas:\n•	Natural Language Understanding – the ability for the technology to process customer questions\n•	Automated Responses – the ability to automatically generate responses to common questions\n•	Chatbots & Virtual Assistants – the use of these technologies to engage with customers real-time\n•	Enhanced Customer Engagement – interactive sessions that obtain insights and feedback that can be reused\n•	Multilingual Support – the ability to provide services in multiple languages\n•	Omnichannel Support – integrated supports across multiple channels and platforms';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Voxys",
                }
            ]
            this.dateSlide1='10/01/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Project Summary';
            this.summaryText2='Summary of our activities in the project';
            this.descriptionTextSlide2='The engagement was from July 2023 to September 2023. Most of the work was done remotely but we did have periodic trips to their contact centers in Dallas and Nashville\n\nOur main point of contact was Martin Williams, their CTO. As part of this project we did the following:\n•	Reviewed documentation of their existing infrastructure in their contact center\n•	Discussed the overall customer strategy with the leadership team and what the business achieved to gain through that strategy\n•	Conducted interviews with key executives about issues they see today and plans to address them\n•	Site visits to observe the agents using the existing technology\n•	Review of the online and messaging tools currently being utilized\n•	Reviewed their budget and investments plans for the next 5 years\n•	Provided a detailed assessment of their current state as well as recommendations for improving their use of generative ai\n•	Created an executive summary for the leadership team';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Voxys",
                }
            ]
            this.dateSlide2='10/02/2024';
            this.iconNameSlide2='Meeting';

        }         

     }

     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpenview = false;
         this.isModalOpenviewThreeSlider = false;
         this.isModalOpenviewTwoSlider = false;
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