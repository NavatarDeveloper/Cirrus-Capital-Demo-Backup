import { LightningElement, track, api } from 'lwc';
import standardClpDoc from '@salesforce/resourceUrl/standardClpDoc';
import { helper } from './viewMeetingCallEmailPopCarousalHelper.js';
import pdfFile from '@salesforce/resourceUrl/projectMetis';

export default class ViewMeetingCallEmailPopCarousalRE extends LightningElement {
    standardClpDoc_file = standardClpDoc;
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;
    interactionType = '';
    summaryText = '';
    icon1 = 'Email';
    icon2 = 'call';
    icon3 = 'Email';
    icon4 = 'Call';

    @api
     openModal(text) {
         // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;
        
        if(this.recordId=='a0p8c000007rmmsAAAe') {
            this.headingTextSlide1='Updates from Elon Musk';
            this.descriptionTextSlide1='Elon said he meet with Donal CEO of CleanBay Renewables. Elon shared the following intel about CleanBay:\n - CleanBay created utility-scale bioconversion facilities intended to fully recycle litter waste and produce clean power.\n - CleanBay looking to expand the offering to new parts of the state then expand to other states with the goal to head internationally.\n - CleanBay management team have indicated that they’re busy for the next 6 month then considering strategic investment interests Elon said he will share more information as he continues to engage with CleanBay management team Elon said he had a meeting last week with Waterford Services, they making waves in the Energy Storage space with new technology and offerings. Waterford’s strategic plan will be to expand their offerings through inorganic growth over the next 2 years.\n\nNothing will happen here for a while but will keep us posted. Elon also mentioned few other companies that he’ll be engaging with soon, Inprova Group and Cloudity. Elon said he will share more information in our next meeting.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Elon Musk",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "ESG -Energy",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "CleanBay Renewables",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Houlihan Lokey",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Waterford Services",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Inprova Group",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cloudity",
                }
            ]
            this.dateSlide1='01/30/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Jefferies Update';
            this.descriptionTextSlide2='Great call with Simon Brown.\n\nI share we’re looking to make additional investments in Energy space with platform and add-ons.\n\nWe spoke freely about what’s been going on in the energy.\n\nSimon shared he has good number of connections.\n\nSimon said he can provide introductions to the following companies:\nSenture\nAccusite Surgical\nWaterford Services';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Simon Brown",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "ESG - Energy",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Jefferies",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: " Accusite Surgical",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Waterford Services",
                }
            ]
            this.dateSlide2='01/30/2023';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Lisa Update';
            this.descriptionTextSlide3='Lisa said she\'s now focusing on AI and no longer focusing on Energy sector.\n\nLisa said she has a few AI opportunities which she would love to share. Lisa named the following: Nvidia, OpenAI, ARM Holdings';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lisa Lippe",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "ESG - Energy",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "William Blair & Company",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Nvidia",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "OpenAI",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "ARM Holdings",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Meeting with Houlihan Lokey regarding potential merger';
            this.descriptionTextSlide4='The purpose of the meeting was to discuss the potential purchase of Senture.\nRobert Lozano expressed interest in exploring the possibility of a pruchase and asked for more information about Senture\’s financials, market position, and growth prospects.\nChris Powers provided an overview of Senture’s financials, highlighting its strong revenue growth and profitability.\nChristine asked about the potential synergies between the two other companies and whether the merger would create value for shareholders.\nBob Johnson explained that there were several areas where the companies could achieve synergies, including cost savings and cross-selling opportunities.\nThe parties agreed to continue discussions and exchange more detailed financial information before making any final decisions.\nChris Powers thanked Roberto and Christine for their time and reiterated his firm\'s commitment to working towards a successful merger.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Houlihan Lokey",
                }
            ]
            this.dateSlide4='03/30/2023';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='003Ka000040FPRvIAO') {
            this.headingTextSlide1='Off-Market Logistics Portfolio';
            this.descriptionTextSlide1='Shared early look at an off-market Southeast logistics portfolio with initial sizing and timing.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide1='02/01/2026';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Email';
            this.icon1 = 'standard:email';

            this.headingTextSlide2='Year-End Market Review';
            this.descriptionTextSlide2='AI notes: Reviewed 2025 logistics transaction volume and expected Q1 2026 launches.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide2='18/12/2025';
            this.iconNameSlide2='Meeting';
            this.assignedto2 ='Robert Lozano';
            this.icon2 = 'standard:date_input';

            this.headingTextSlide3='Holiday Check-In';
            this.descriptionTextSlide3='Personal note referencing multiple logistics assets expected post-holidays.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide3='05/12/2025';
            this.iconNameSlide3='Email';
            this.assignedto3 ='Robert Lozano';
            this.icon3 = 'standard:email';

            this.headingTextSlide4='Live Deal – Project Rosario';
            this.descriptionTextSlide4='AI notes: Updated underwriting assumptions and exit timing for logistics portfolio.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide4='27/11/2025';
            this.iconNameSlide4='Meeting';
            this.assignedto4 ='Robert Lozano';
            this.icon4 = 'standard:date_input';
        }
        else if(this.recordId=='001Ka00004Z53PFIAZ') {
            this.headingTextSlide1='Off-Market Logistics Portfolio';
            this.descriptionTextSlide1='Early look at an off-market Southeast logistics portfolio. Initial sizing and timing discussed.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide1='02/01/2026';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Email';
            this.icon1 = 'standard:email';

            this.headingTextSlide2='Year-End Logistics Market Review';
            this.descriptionTextSlide2='AI notes: Discussed logistics transaction volume and assets expected to trade in early 2026.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Doug Harmon",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide2='18/12/2025';
            this.iconNameSlide2='Meeting';
            this.assignedto2 ='Robert Lozano';
            this.icon2 = 'standard:date_input';

            this.headingTextSlide3='Buyer Appetite Check';
            this.descriptionTextSlide3='Quick call on sponsor appetite for logistics platforms vs single assets.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Adam Spies",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide3='12/12/2025';
            this.iconNameSlide3='Call';
            this.assignedto3 ='Robert Lozano';
            this.icon3 = 'standard:call';

            this.headingTextSlide4='Holiday Check-In';
            this.descriptionTextSlide4='Personal note; Darcy mentioned several Southeast logistics assets expected post-holidays.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                }
            ]
            this.dateSlide4='05/12/2025';
            this.iconNameSlide4='Email';
            this.assignedto4 ='Robert Lozano';
            this.icon4 = 'standard:email';
        }
        else if(this.recordId=='a0FKa00000Et3SYMAZ') {
            this.headingTextSlide1='CBRE Kickoff – Project Real Estate';
            this.descriptionTextSlide1='Reviewed logistics market backdrop and initial positioning for Project Real Estate. CBRE outlined early buyer appetite and proposed pre-marketing approach.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Santos",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Real Estate",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Industrial Logistics",
                },
            ]
            this.dateSlide1='01/18/2026';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';
            this.icon1 = 'standard:date_input';

            this.headingTextSlide2='Quick Check-In – Buyer Feedback';
            this.descriptionTextSlide2='CBRE shared early buyer feedback on pricing sensitivity and deal size preferences.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Real Estate",
                }
            ]
            this.dateSlide2='01/14/2026';
            this.iconNameSlide2='Call';
            this.assignedto2 ='Robert Lozano';
            this.icon2 = 'standard:call';

            this.headingTextSlide3='Re: Project Real Estate – Timing & Materials';
            this.descriptionTextSlide3='CBRE confirmed draft teaser timeline and next steps for initial outreach.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Darcy Stacom",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Southeast Logistics Holdings",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Real Estate",
                }
            ]
            this.dateSlide3='01/10/2026';
            this.iconNameSlide3='Email';
            this.assignedto3 ='Robert Lozano';
            this.icon3 = 'standard:email';

            this.headingTextSlide4='Internal IC Prep – Project Real Estate';
            this.descriptionTextSlide4='Internal discussion on target returns, underwriting assumptions, and competitive positioning ahead of broker follow-ups.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Santos",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Richard Fisher",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Real Estate",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "PERE Market Outlook",
                }
            ]
            this.dateSlide4='05/12/2025';
            this.iconNameSlide4='Meeting';
            this.assignedto4 ='Robert Lozano';
            this.icon4 = 'standard:date_input';
        }
        else if(this.recordId=='0018c00002rOXsnAAG') {
            this.headingTextSlide1='Catchup with Calstrs';
            this.descriptionTextSlide1='Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\n There was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio';
            this.pillsSlide1 = [
                
            ]
            this.dateSlide1='09/15/2023';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Conference Meet';
            this.descriptionTextSlide2='Attended the annual New York Technology Investments conference last week. There were over a hundred institutional investors in attendance including several pension funds. Had a chance to connect with several of our peers including Steve Harvey from Calstrs, and Monica Wellhome from TIAA. We talked about setting up an informal quarterly meeting to exchange ideas, trends, feedback etc.';
            this.pillsSlide2 = [ ]
            this.dateSlide2='03/01/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Calstrs Catchup';
            this.descriptionTextSlide3='Met with John and Steve to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.';
            this.pillsSlide3 = []
            this.dateSlide3='02/24/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Touchbase';
            this.descriptionTextSlide4='Had a call with Steve for our quarterly touchbase. It was a short conversation. Steve mentioned that they are looking to expand in Asia and wanted to know if we could introduce them to any advisors there. I mentioned that I’ll check internally and get back to him';
            this.pillsSlide4 = []
            this.dateSlide4='05/11/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000BV0buAAD' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c00000CCw5NAAT') {
            this.headingTextSlide1='Renewables Discussion with OEP';
            this.descriptionTextSlide1='Detailed conversation about the rising interest in renewables and upcoming fund strategies related to the green sector.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Alice Williams",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                }
            ]
            this.dateSlide1='01/30/2023';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='MVision\'s Perspective on Renewables Funds';
            this.descriptionTextSlide2='MVision shared insights on the fundraising landscape for renewables, and potential collaborations.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "James Thompson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "MVision",
                }
            ]
            this.dateSlide2='01/30/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='European Market Trends';
            this.descriptionTextSlide3='Understanding the major shifts in the European private equity landscape post-pandemic.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Benjamin Clarke",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Advent International",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Tech Investments Update';
            this.descriptionTextSlide4='Explored the latest tech-driven opportunities and funds targeting the sector.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Rachel Gray",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Silver Lake",
                }
            ]
            this.dateSlide4='03/30/2023';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p8c00000Bd96VAAR' || this.recordId=='a0p8c00000Bd96eAAB') {
            this.headingTextSlide1='Updates from Chris Powers';
            this.descriptionTextSlide1='The team engaged in detailed discussions on digital health, focusing on synergy opportunities across several key players, including Akouos, GenSight Biologics, @Orchard Therapeutics, and @Freeline Therapeutics.\n\n Opportunities were identified for collaboration on data-driven healthcare solutions and patient-centric approaches, particularly in the areas of remote patient monitoring and advanced diagnostics.\n\n Each company’s unique platform was evaluated for alignment with Purespring\'s strategy to enhance genetic therapies targeting rare diseases. The discussions underscored potential for deeper partnerships, with each firm bringing a complementary technology focus that could advance joint therapeutic goals.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Alice Williams",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sarah Thompson",
                }
            ]
            this.dateSlide1='01/04/2023';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Jefferies Update';
            this.descriptionTextSlide2='The gene therapy alignment meeting reviewed potential for joint development. Insights on overlapping research areas and complementary capabilities were discussed to advance therapeutic options for genetic diseases.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "James Thompson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "MVision",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Dr. Mark Ellio",
                }
            ]
            this.dateSlide2='01/30/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Lisa Update';
            this.descriptionTextSlide3='Expansion strategies for healthtech were discussed with a focus on regulatory landscapes and market entry in Europe. This session emphasized partnerships with local healthcare providers to ensure smoother integration.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Benjamin Clarke",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Advent International",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Emma Rogers",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Meeting with Houlihan Lokey regarding potential merger';
            this.descriptionTextSlide4='Evaluated AI-driven diagnostics, assessing potential collaborations in predictive health analytics. The meeting underscored the need for high integration with existing clinical data platforms.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Rachel Gray",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Silver Lake",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "James Peterson",
                }
            ]
            this.dateSlide4='03/30/2023';
            this.iconNameSlide4='Meeting';
        }


        else if(this.recordId=='a0p8c00000Bd96UAAR') {
            this.headingTextSlide1='Exploring synergies with key digital health players';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Adam Pritchard",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Akouos",
                }
            ]
            this.dateSlide1='10/08/2024';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Gene therapy alignment discussion';
            this.descriptionTextSlide2='';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Daniel O'Day",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "GenSight Biologics",
                }
            ]
            this.dateSlide2='10/14/2024';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Market expansion opportunities in healthtech';
            this.descriptionTextSlide3='';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Tom Lydon",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Vivet Therapeutics",
                }
            ]
            this.dateSlide3='09/02/2024';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Evaluating AI-driven diagnostics in biotech';
            this.descriptionTextSlide4='';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "John DiMaggio",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Nightstar Therapeutics",
                }
            ]
            this.dateSlide4='07/27/2024';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p8c00000Bd96ZAAR') {
            this.headingTextSlide1='Therapeutic focus areas';
            this.descriptionTextSlide1='Purespring consulted with Navigant to ensure regulatory compliance for our acquisitions, a key aspect as we grow.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michelle Chandler",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Oliver Walker",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Healthcare",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Due Diligence",
                }
            ]
            this.dateSlide1='09/01/2024';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Email';

            this.headingTextSlide2='Competitive landscape overview';
            this.descriptionTextSlide2='Engaging with MeiraGTx, Purespring sees potential in aligning our efforts toward genetic disease treatments.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Daniel O'Day",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Hogan Lovells",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Medtech",
                }
            ]
            this.dateSlide2='05/22/2024';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Portfolio assessment';
            this.descriptionTextSlide3='Purespring consulted with Hogan Lovells to ensure regulatory compliance for our acquisitions, a key aspect as we grow.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michelle Chandler",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Nicolas Weiss",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Gene Therapy",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Regulatory Compliance",
                }
            ]
            this.dateSlide3='04/02/2024';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Market expansion insights';
            this.descriptionTextSlide4='Engaging with Akouos, Purespring sees potential in aligning our efforts toward genetic disease treatments.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Helen Finch",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Rocket Pharmaceuticals",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Medtech",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Co-investment",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Healthcare",
                }
            ]
            this.dateSlide4='07/05/2024';
            this.iconNameSlide4='Call';
        }

        else if(this.recordId=='a0p8c00000BufaWAAR') {
            this.headingTextSlide1='Meeting with OEP Global';
            this.descriptionTextSlide1='Met with Margot and Alice from OEP to discuss their upcoming OEP Growth VII Fund. The primary focus for the fund is to focus on investing in south-east asia and latam. This is part of their strategy to diversify into emerging markets. They have been expanding their team and recently opened offices in Singapore and Caracas';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Alice Williams",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "OEP Growth VII",
                }
            ]
            this.dateSlide1='09/11/2023';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discussion on Renewables Funds';
            this.descriptionTextSlide2='MVision shared insights on the fundraising landscape for renewables, and potential collaborations. There is increased interest within GPs for investments in latam and other emerging markets. The recent decade has seen a lot of new startups focused on green technology';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "James Thompson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "MVision",
                }
            ]
            this.dateSlide2='06/30/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Tech Investments Update';
            this.descriptionTextSlide3='Explored the latest tech-driven opportunities and funds targeting the sector. Silver Lake and Vista Equity are both expanding their investments in technology. They are creating core platforms as well as add-on investments to their portfolio. The scope if global but there are lost of attractive deals in the emerging markets regions';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Rachel Gray",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Silver Lake",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Partners",
                }
            ]
            this.dateSlide3='04/22/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Growth Potential in LATAM';
            this.descriptionTextSlide4='Met with Mercer to discuss growth sectors in Latin America and potential funds focusing on the region. According to Mercer, there are lots of managers planning to launch new funds in 2024 focused on the Latam region. A big reason for this push is the emergence of many startups in the past decade that have now reached stability. Bain, Vista, Silver Lake, OEP are some of the managers who are looking to expand';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Stevens",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "MVision, Bain Capital",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Silver Lake",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Partners",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                }
            ]
            this.dateSlide4='01/05/2023';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p8c00000BVGeZAAX') {
            this.headingTextSlide1='Meeting with Cambridge';
            this.descriptionTextSlide1='Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Catalyst Partners",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Brillio Technologies",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "OEP Growth Fund VII",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Buyout III",
                }
            ]
            this.dateSlide1='09/11/2023';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discuss Market Trends';
            this.descriptionTextSlide2='Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "John Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Raj Singh",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Mercer Consulting",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Partners",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Catalyst Partners",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                }
            ]
            this.dateSlide2='06/24/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Performance Review';
            this.descriptionTextSlide3='Meeting with OEP to discuss the performance of their portfolio. They are seeing mixed returns so far as the economy struggles to come out of the pandemic. We had a side bar on how some of the other funds like Vista seem to be doing much better';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Harry Keiley",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Partners",
                }
            ]
            this.dateSlide3='11/08/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Quarterly Catchup';
            this.descriptionTextSlide4='Jack and Liz came to our office for our quarterly meeting. Vista is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Stevens",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Partners",
                }
            ]
            this.dateSlide4='05/01/2023';
            this.iconNameSlide4='Meeting';
        }


        else if(this.recordId=='a0p8c000007rmmsAAA' || this.recordId == 'a0p8c00000COVh8AAH') {
            this.headingTextSlide1='Renewables Focus Discussion';
            this.descriptionTextSlide1='Had an insightful conversation with Jessica Smith and David Reynolds from Mercer. They emphasized the ongoing transition and focus towards renewables within the investment community. Many General Partners (GPs) such as One Equity Partners, Advent International, Warburg Pincus, Vista Equity Partners, Bain Capital, Silver Lake, Apax Partners, and several others are actively launching or showcasing interest in renewables funds. Mercer indicated a pronounced uptick in this arena and highlighted that they are in active collaboration with several Limited Partners (LPs) to navigate these emerging opportunities.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Jessica Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "David Reynolds",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Mercer",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Renewables",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Advent International",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Warburg Pincus",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Partners",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Bain Capital",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Apax Partners",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Limited Partners",
                },
                {
                    id: '12',
                    pillsIcon: 'standard:account',
                    pillsLabel: "General Partners",
                },
                {
                    id: '13',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Jessica Smith",
                },
                {
                    id: '14',
                    pillsIcon: 'standard:account',
                    pillsLabel: "David Reynolds",
                }
            ]
            this.dateSlide1='09/02/2023';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='MVision\'s Perspective on Renewables Funds';
            this.descriptionTextSlide2='MVision shared insights on the fundraising landscape for renewables, and potential collaborations.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "James Thompson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "MVision",
                }
            ]
            this.dateSlide2='01/30/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='European Market Trends';
            this.descriptionTextSlide3='Understanding the major shifts in the European private equity landscape post-pandemic.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Benjamin Clarke",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Advent International",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Tech Investments Update';
            this.descriptionTextSlide4='Explored the latest tech-driven opportunities and funds targeting the sector.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Rachel Gray",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Silver Lake",
                }
            ]
            this.dateSlide4='03/30/2023';
            this.iconNameSlide4='Meeting';
        }


        else if(this.recordId=='a0p8c000007sgM2AAI') {
            this.headingTextSlide1='Renewables Focus Discussion';
            this.descriptionTextSlide1='Had an insightful conversation with Jessica Smith and David Reynolds from Mercer. They emphasized the ongoing transition and focus towards renewables within the investment community. Many General Partners (GPs) such as One Equity Partners, Advent International, Warburg Pincus, Vista Equity Partners, Bain Capital, Silver Lake, Apax Partners, and several others are actively launching or showcasing interest in renewables funds. Mercer indicated a pronounced uptick in this arena and highlighted that they are in active collaboration with several Limited Partners (LPs) to navigate these emerging opportunities.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Jessica Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "David Reynolds",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Mercer",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Renewables",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Advent International",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Warburg Pincus",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Partners",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Bain Capital",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Apax Partners",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Limited Partners",
                },
                {
                    id: '12',
                    pillsIcon: 'standard:account',
                    pillsLabel: "General Partners",
                },
                {
                    id: '13',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Jessica Smith",
                },
                {
                    id: '14',
                    pillsIcon: 'standard:account',
                    pillsLabel: "David Reynolds",
                }
            ]
            this.dateSlide1='09/02/2023';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='MVision\'s Perspective on Renewables Funds';
            this.descriptionTextSlide2='MVision shared insights on the fundraising landscape for renewables, and potential collaborations.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "James Thompson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "MVision",
                }
            ]
            this.dateSlide2='01/30/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='European Market Trends';
            this.descriptionTextSlide3='Understanding the major shifts in the European private equity landscape post-pandemic.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Benjamin Clarke",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Advent International",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Tech Investments Update';
            this.descriptionTextSlide4='Explored the latest tech-driven opportunities and funds targeting the sector.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Rachel Gray",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Silver Lake",
                }
            ]
            this.dateSlide4='03/30/2023';
            this.iconNameSlide4='Meeting';
        }



        else if(this.recordId=='a0p8c000007rmmsAAA' ) {
            this.headingTextSlide1='Renewables Discussion with OEP';
            this.descriptionTextSlide1='Detailed conversation about the rising interest in renewables and upcoming fund strategies related to the green sector.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Alice Williams",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                }
            ]
            this.dateSlide1='01/30/2023';
            this.assignedto='Alice Jonas';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='MVision\'s Perspective on Renewables Funds';
            this.descriptionTextSlide2='MVision shared insights on the fundraising landscape for renewables, and potential collaborations.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "James Thompson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "MVision",
                }
            ]
            this.dateSlide2='01/30/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='European Market Trends';
            this.descriptionTextSlide3='Understanding the major shifts in the European private equity landscape post-pandemic.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Benjamin Clarke",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Advent International",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Tech Investments Update';
            this.descriptionTextSlide4='Explored the latest tech-driven opportunities and funds targeting the sector.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Rachel Gray",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Silver Lake",
                }
            ]
            this.dateSlide4='03/30/2023';
            this.iconNameSlide4='Meeting';
        }


        else if(this.recordId=='a0p8c000007rkt5AAA') { 
            this.headingTextSlide1='Project Capitol - Stifel / Cirrus Capital';
            this.descriptionTextSlide1='Meeting with Stifel discussing Bryant Business Solutions. Company evaluated but decided to decline due to limited growth potential and misaligned investment criteria.\nAgreed to stay close on any potential deals in the healthcare and financial services sectors that may be of interest.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Samantha Lee",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]
            this.dateSlide1='01/25/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Peter Walker Consultant Briefing Project Rhythm';
            this.descriptionTextSlide2='The meeting commenced with Peter Walter painting a comprehensive picture of the target company\'s market stance, underscoring its impressive CAGR of 18% over the past five years. However, attention was quickly drawn to the firm\'s critical bottleneck: operational inefficiencies and high labour costs compared to its competitors. This system\'s inefficiencies are not just operational but also have broader implications, contributing to a staggering employee turnover rate that eclipses industry standards by 30%.\nMoving to industry-wide trends, the Peter Walker illustrated through data-rich presentations how contemporaries are gaining competitive edges by adopting advanced, flexible operating models. These adaptations, as observed in case studies, have led to reductions in overhead costs by up to 25% and notable upticks in employee satisfaction metrics. An opportunity was identified by the deal team: modernizing the operational systems could offer dual advantages of cost optimization and value proposition enhancement in employee retention. The consultant concluded with a strategic call to action, suggesting that revamping the payroll and benefits systems could ultimately bolster EBITDA margins, thereby elevating the company\'s market position post-acquisition. The team, now energized, brainstormed preliminary strategies, keenly aware of the potential for significant operational improvements and the ripple effect on the firm\'s market valuation.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Peter Walter",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Payroll & Benefits Deals",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Rhythm",
                }
            ]
            this.dateSlide2='01/20/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Deloitte / Cirrus Capital Payroll discussions';
            this.descriptionTextSlide3='Key Takeaways:\n• Deloitte has identified a trend in the Payroll space where clients are increasingly seeking providers that can offer end-to-end solutions rather than just specific services. This has led to some consolidation in the industry as larger providers acquire smaller ones to expand their capabilities.\n• Jane highlighted that there is significant competition in the Payroll space, particularly from providers based in India and the Philippines. These providers offer lower costs but may not have the same level of expertise as providers based in the US.\n• John asked about potential risks associated with investing in the Payroll space. Jane mentioned that one risk to consider is the potential for data breaches or security incidents. It\'s important for investors to conduct thorough due diligence on the providers\' security protocols and data protection measures.\n• Jane also mentioned that the Payroll market is expected to continue to grow, driven by increased demand for legal services and the desire for cost savings. However, she cautioned that the market may become saturated over time, and investors should be mindful of the potential for price erosion.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Jane Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]
            this.dateSlide3='12/26/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Payroll Connect';
            this.descriptionTextSlide4='Spoke to Chris. He\'s recovered from a bad back which he injured while skiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other Payroll companies. Will connect again in a month.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Danny Gross",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "TLK Group",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]
            this.dateSlide4='08/26/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0p8c000007rl23AAA') {
            this.headingTextSlide1='William Blair / Cirrus Capital Connect';
            this.descriptionTextSlide1='• Discussed recent management changes at Senture, potential impact on M&A strategy \n• Jane mentioned that Senture has been approached by potential buyers in the past, but no deal has materialized \n• Robert expressed interest in exploring a potential acquisition of Senture and requested more information on the company\'s financials and growth prospects\n• Jane agreed to set up a call with Senture\'s management team and facilitate an introduction for Robert\n• Robert requested that William Blair provide an initial valuation range for Senture based on current market conditions\n\nNext steps:\n• William Blair to schedule an introductory call with Senture\'s management team\n• William Blair to provide an initial valuation range for Senture within the next week\n• Robert to review initial valuation range and determine next steps for pursuing a potential acquisition of Senture.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lisa Lippe",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "William Blair",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                }
            ]
            this.dateSlide1='01/05/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Industry Expert';
            this.descriptionTextSlide2='• Robert introduced his firm\'s interest in cybersecurity, specifically in the BPO sector.\n• Tom provided an overview of Convergys Corporation\'s business and recent cybersecurity initiatives.\n• Lisa shared financial information on Convergys Corporation, including revenue and EBITDA margins, and expressed interest in exploring potential partnerships and joint ventures in cybersecurity.\n• Tom discussed expected industry consolidation and a greater focus on cloud-based solutions.\n• Robert inquired about potential synergies between Convergys Corporation and Senture.\n• The group discussed potential areas for collaboration and agreed to stay in touch.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sarah Robertson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tom lee",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lisa Chen",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                }
            ]
            this.dateSlide2='01/20/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Market Update';
            this.descriptionTextSlide3='Attendees:\n• Robert Smith (CEO, Acme Corp)\n• Sarah Robertson\n\nDiscussion:\n• Sarah introduced herself and provided background on her firm\'s interest in the cybersecurity space, particularly in the BPO sector.\n• Robert noted that Acme Corp had previously evaluated acquiring Senture and was impressed with their strong reputation in the outsourcing and data management services sector.\n• Sarah asked about Robert\'s overall view of the cybersecurity space and potential future trends. Robert noted that he expected increased demand for cloud-based solutions and increased focus on data privacy and protection.\n• Sarah asked for Robert\'s opinion on Senture\'s current market positioning and potential for growth. Robert noted that Senture had a strong track record of providing high-quality services to clients and that he believed there were opportunities for the company to expand its offerings and customer base.\n• The group discussed potential areas for collaboration and agreed to stay in touch.\n\nNext Steps:\n• Sarah will follow up with Robert to discuss potential collaboration opportunities further.\n• Robert will provide additional information on Acme Corp\'s cybersecurity initiatives and potential areas for partnership';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                }
            ]
            this.dateSlide3='12/05/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Consultant Insights';
            this.descriptionTextSlide4='Robert has over 25 years of experience in the BPO sector, having started his career as a consultant at a global management consulting firm, where he specialized in process optimization and outsourcing strategies. He later transitioned to an operational role, joining a major outsourcing company where he held various positions, including COO and eventually CEO. During his time in the industry, Robert oversaw the successful acquisition and integration of several companies and managed large-scale operations across multiple geographies. He also established a reputation as an industry thought leader, frequently speaking at conferences and contributing to publications on outsourcing and BPO best practices.Robert provided feedback on Senture\'s innovative approach to technology, drawing on his extensive experience in the BPO sector. He noted that Senture had a strong reputation in the outsourcing industry, and recommended that Sarah speak to a few key players in the space.\n\nRobert recommended speaking with:\n• Jane Lee, at William Blair who specializes in BPO deals. She has advised on several notable transactions in the space and has a deep network of industry contacts.\n• Tom Baker, the CEO of iQor. Tom has a strong understanding of the BPO market and is a respected figure in the industry. He may be able to provide additional insights on Senture\'s competitive landscape.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Laurn Murphy",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sarah Robertson",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                }
            ]
            this.dateSlide4='08/26/2022';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p8c00000BSToxAAH') {
            this.headingTextSlide1='Due Diligence and Legal Compliance Review for Potential Investment';
            this.descriptionTextSlide1='In this meeting, you\'d be discussing with your legal team the potential legal implications and considerations of investing in Cerner Corporation. This would involve a thorough review of Cerner\'s legal standing, ongoing lawsuits, compliance with industry regulations, intellectual property rights, and the legal aspects of the deal structure.\n\nThe main goal of this meeting would be to ensure that the proposed investment doesn\'t expose your firm to unacceptable legal risks. Your contact for this meeting would be the head of the Legal department - typically the General Counsel or Chief Legal Officer. They would be responsible for overseeing this legal due diligence and advising you on any potential legal issues.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lisa Lippe",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                }
            ]
            this.dateSlide1='01/05/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Financial Analysis and Valuation';
            this.descriptionTextSlide2='The main goal of this meeting would be to understand the potential financial return on this acquisition and to ensure it aligns with your firm\'s financial objectives. Your contact for this meeting would be the head of the Finance department - typically the Chief Financial Officer or the Director of Corporate Finance. They would be responsible for overseeing this financial analysis and advising you on the potential financial implications of the deal.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sarah Robertson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tom lee",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lisa Chen",
                }
            ]
            this.dateSlide2='01/20/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='IT Systems Integration and Cybersecurity Assessment';
            this.descriptionTextSlide3='Implications of integrating Intuitive Surgical\'s IT systems with your own, if applicable. This includes an assessment of the technology and software used, data management systems, and how these can be harmonized with your existing IT infrastructure. Also, the team would assess the cybersecurity measures in place at Intuitive Surgical to understand any potential risks.\n\nYour main contact for this meeting would likely be the head of the IT department - possibly the Chief Information Officer or Director of Information Technology. They would oversee this IT due diligence process and guide you on how the integration process might look and what resources would be required.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                }
            ]
            this.dateSlide3='12/05/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Talent Management and Culture Compatibility Assessment';
            this.descriptionTextSlide4='Understanding the key talent, leadership team, compensation structures, and other employee-related aspects. HR would also review the cultural compatibility between your company and Illumina to foresee any potential integration challenges.\n\nThe key contact for this meeting would likely be the head of HR - usually the Chief Human Resources Officer or Director of Human Resources. They would be responsible for overseeing this HR due diligence process and advising on the potential HR implications of the investment.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Laurn Murphy",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sarah Robertson",
                }
            ]
            this.dateSlide4='08/26/2022';
            this.iconNameSlide4='Meeting';
        }

        // BridgeWater Associates strts here
         else if(this.recordId=='0018c00002rOVKUAA4') {
            this.headingTextSlide1='Macroeconomic Outlook';
            this.descriptionTextSlide1='Bridgewater shared views on inflationary pressures and potential Fed moves. JPM Portco team discussed alignment with portfolio strategy.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Anna Ruiz",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Daniel Chen",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Bridgewater",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "CalSTRS",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "GIC",
                },
                 {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Macro",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Portfolio Strategy",
                }
            ]
            this.dateSlide1='03/12/2025';
            // this.assignedto='Allianz, Bridgewater, CalSTRS, GIC, Macro, Portfolio Strategy';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Follow-Up: Macro Strategy';
            this.descriptionTextSlide2='Anna followed up with Daniel on supporting materials from the macro discussion.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Anna Ruiz",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Daniel Chen",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "APG Asset Management",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Bridgewater",
                },
                 {
                    id: '5',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Future Fund",
                }
            ]
            this.dateSlide2='03/18/2025';
            this.iconNameSlide2='Email';
            // this.assignedto2 = 'APG Asset Management, Bridgewater, Future Fund';

            this.headingTextSlide3='Quantitative Research Overview';
            this.descriptionTextSlide3='Bridgewater showcased new machine learning models for alpha generation. JPM research team provided feedback on integration potential.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sean Park",
                },

                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Priya Nair",
                },
                 {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "AI",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Bridgewater",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "CalSTRS",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge",
                },
                 {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Mercer",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Norges Bank",
                },
                 {
                    id: '9',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Ontario Teachersâ€™ Pension Plan",
                }, {
                    id: '10',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Quant",
                }
            ]
            this.dateSlide3='04/05/2025';
            // this.assignedto3 = 'AI, Bridgewater, CalSTRS, Cambridge, Mercer, Norges Bank, Ontario Teachersâ€™ Pension Plan, Quant';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Quant Model Documentation';
            this.descriptionTextSlide4='Sean requested further documentation and code snippets from Priya.';
            this.pillsSlide4 = [
               {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sean Park",
                },

                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Priya Nair",
                },
                   {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz Capital Partners",
                },

                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Bridgewater",
                }
            ]
            this.dateSlide4='04/07/2025';
            // this.assignedto4 = 'Allianz Capital Partners, Bridgewater';
            this.iconNameSlide4='Email';
        }
        // BridgeWater Associates ends here

        else if(this.recordId=='0018c00002KHLpBAAX') {
            helper.Id0018c00002KHLpBAAX(this);
        }
       

        else if(this.recordId=='0038c00002noffhAAA' || this.recordId=='0018c00002fv1h2AAA') {
            this.headingTextSlide1='BPO Connect';
            this.descriptionTextSlide1='Spoke to Chris. He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Danny Gross",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "TLK Group",
                }
            ]
            this.dateSlide1='01/05/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Call';

            this.headingTextSlide2='Discuss BPO Opportunities';
            this.descriptionTextSlide2='Had a productive call with the HL team. The objective was two folds:\n\nHL to present their view of the market\nExplain to them what we were looking for in the BPO space\n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention.\n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market.\n\nThe meeting ran over – most likely they will schedule a follow up next month';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Eric Siegert",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Todd Carter",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Polyzen",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Fuze",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "TLK Group",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Talkdesk",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "ResultsCX",
                }
            ]
            this.dateSlide2='01/04/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Email: Checking in';
            this.descriptionTextSlide3='From: lmurphy@cirruscapitals.com\nTo: cpowers@hl.com\n\nChris,Just left you a voicemail. I was hoping to get an update for Project Friday BPO deal we\’d discussed back in April Let me know if you have a few minutes to catch up today. Thanks, Robert';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                }
            ]
            this.dateSlide3='12/05/2022';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Email: New opportunity/situation';
            this.descriptionTextSlide4='From: cpowers@HL.com To: Christine, hope all is well. We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you. Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached. Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties. Thanks, and look forward to connecting. Best, Chris Powers, Director';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Lifeszie",
                }
            ]
            this.dateSlide4='10/15/2022';
            this.iconNameSlide4='Email';
        }
        else if(this.recordId=='a0p3t00000VlvRnAAJ') {
            this.headingTextSlide1='Lunch with Matt O\'Leary';
            this.descriptionTextSlide1='Matt O\'Leary for lunch in Beverly Hills\nGreat catch up. He is in town to meet with Mattel\nGave him latest update on our new fund and spoke about our focus on renewables and energy';
            this.pillsSlide1 = []
            this.dateSlide1='01/03/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discuss Fund IV and Fund III';
            this.descriptionTextSlide2='Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n• We discussed Cirrus IR Fund III performance\n• We then discussed their possible commitment to Cirrus IR Fund IV\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they\'ve finished reviewing the first set of documents. Margot they they\'re getting close to their allocation limits for private equity and needs to decide how much they can commit.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:acount',
                    pillsLabel: "California State Teachers' Retirement System",
                }
            ]
            this.dateSlide2='01/10/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Year End Discussion';
            this.descriptionTextSlide3='Met with Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Aksia",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Fund IV",
                }
            ]
            this.dateSlide3='11/08/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Tracy: George Catchup';
            this.descriptionTextSlide4='Met with Tracy to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. She was quite interested in the kind of companies we are targeting, especially in energy and renewables. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tracy Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "George Cole",
                }
            ]
            this.dateSlide4='09/15/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0p3t00000ZKlH7AAL') { 
            this.headingTextSlide1='Saudi Arabia\'s Public Investment update';
            this.descriptionTextSlide1='Lunch with Sadhak and Majet. They indicated that they\'re looking to expand their investment in Consumer good in North America and Europe.\n\nGoing to share additional details of our Private Equity III flagship fund and Europen Buyout III.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sadhak Bindal",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Majed AlAssaf",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Callahan",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Saudi Arabia's Public Investment",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Catchup & Investment discussion';
            this.descriptionTextSlide2='Zoom call with Reid Spears. Been a while since we last connected. Started off with some small talk then transitioned to new investments. Reid said they have a larger allocation to private equity fund and co-invest.\n\nThey indated they\'re happy for EU and US multi-strategy. Consumer Retail and Technology is of interest for Credit strategy.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Reid Spears",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Praveen Joynathsing",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "George Kaiser Family Foundation",
                }
            ]
            this.dateSlide2='03/08/2023';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Quarterly Catchup with Calstrs';
            this.descriptionTextSlide3='Meeting with Margot & Tiffany Black\nChristine and I met with Margot and Tiffany at their office in West Sacramento. First time meeting them after a few email exchanges and Zoom calls.\n\nMargot said their allocations to Private Equity Fund will be increased from $1250mn to $2000mn with a 12-month timeframe to commit all the funds.\n\nMargot indicate that their appetite for Co-Investments has increased, they\'re main interest is in manufacturing, retail, real estate and transportation.\n\nAdditional funds might become available as they\'re looking to exit a few underperforming fund managers within the next 2 years, or earlier if they offload their fund investments earlier to another LP.\nThey want to hear about our next flagship fund as they\'ve heard good things from other family office, they wouldn’t share who.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide3='03/08/2023';
            this.iconNameSlide3='Call';

            this.headingTextSlide4='Handrymon / Cirrus IR introduction call';
            this.descriptionTextSlide4='Had a good introductory call with Jerome Flagstaff from Hardymon Family, who is the main point of contact.\n\nThe products of interest to him are Europe, GP secondaries, Infra, Life Sciences, and Liquid Loans. However, there is interest for Cirrus IR Fund IV.\n\nJermone indicated that they\'re starting to look for additional returns by doing Co-Investments in Tech companies.\n\nThere is also no interest for Real Estate, for the same reason.\n They use Cambridge as an advisor and have a joint investment program in PE together with the Compagnia di San Paolo (managed by Fondaco, Davide Tinelli).\nTo follow up, meeting in Milan at the end of June.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Jerome Flagstaff",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Fondaco",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Davide Tinelli",
                }
            ]
            this.dateSlide4='11/08/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0p8c000007szbXAAQ') { 
            this.headingTextSlide1='Saudi Arabia\'s Public Investment update';
            this.descriptionTextSlide1='Lunch with Sadhak and Majet. They indicated that they\'re looking to expand their investment in Consumer good in North America and Europe.\n\nGoing to share additional details of our Private Equity III flagship fund and Europen Buyout III.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sadhak Bindal",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Majed AlAssaf",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Callahan",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Saudi Arabia's Public Investment",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Catchup & Investment discussion';
            this.descriptionTextSlide2='Zoom call with Reid Spears. Been a while since we last connected. Started off with some small talk then transitioned to new investments. Reid said they have a larger allocation to private equity fund and co-invest.\n\nThey indated they\'re happy for EU and US multi-strategy. Consumer Retail and Technology is of interest for Credit strategy.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Reid Spears",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Praveen Joynathsing",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "George Kaiser Family Foundation",
                }
            ]
            this.dateSlide2='03/08/2023';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Quarterly Catchup with Calstrs';
            this.descriptionTextSlide3='Meeting with Margot & Tiffany Black\nChristine and I met with Margot and Tiffany at their office in West Sacramento. First time meeting them after a few email exchanges and Zoom calls.\n\nMargot said their allocations to Private Equity Fund will be increased from $1250mn to $2000mn with a 12-month timeframe to commit all the funds.\n\nMargot indicate that their appetite for Co-Investments has increased, they\'re main interest is in manufacturing, retail, real estate and transportation.\n\nAdditional funds might become available as they\'re looking to exit a few underperforming fund managers within the next 2 years, or earlier if they offload their fund investments earlier to another LP.\nThey want to hear about our next flagship fund as they\'ve heard good things from other family office, they wouldn’t share who.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide3='03/08/2023';
            this.iconNameSlide3='Call';

            this.headingTextSlide4='Handrymon / Cirrus IR introduction call';
            this.descriptionTextSlide4='Had a good introductory call with Jerome Flagstaff from Hardymon Family, who is the main point of contact.\n\nThe products of interest to him are Europe, GP secondaries, Infra, Life Sciences, and Liquid Loans. However, there is interest for Cirrus IR Fund IV.\n\nJermone indicated that they\'re starting to look for additional returns by doing Co-Investments in Tech companies.\n\nThere is also no interest for Real Estate, for the same reason.\n They use Cambridge as an advisor and have a joint investment program in PE together with the Compagnia di San Paolo (managed by Fondaco, Davide Tinelli).\nTo follow up, meeting in Milan at the end of June.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Jerome Flagstaff",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Fondaco",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Davide Tinelli",
                }
            ]
            this.dateSlide4='11/08/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0F8c00000o4SAKEA2'){
            this.doctypeppt='doctype:ppt';
            this.ImageTitle = 'OEP Growth Fund VII – Due Diligence';

            this.headingTextSlide1='Meeting with Cambridge';
            this.descriptionTextSlide1='Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio';
            this.pillsSlide1 = []
            this.dateSlide1='09/15/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Due Diligence Support';
            this.descriptionTextSlide2='The purpose of the call was to discuss observations from the due diligence work that was going on. Met with the project team from Cambridge. They shared their draft document with us. Preliminary findings highlighted a couple of high risk areas with relation to geo-political issues';
            this.pillsSlide2 = []
            this.dateSlide2='06/08/2022';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Investment Terms Review';
            this.descriptionTextSlide3='Met with Margot from OEP to discuss the investment terms. We had red-lined their standard terms and sent it over to them a few weeks back. Margot highlighted areas that they were fine with and also some where there was pushback. She said that their lawyers would be reaching out to our separately to discuss the details';
            this.pillsSlide3 = []
            this.dateSlide3='05/01/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Due Diligence Scope';
            this.descriptionTextSlide4='Had a discussion with the Cambridge project team to agree on the scope of the diligence work. We shared all the documents that had been received. Cambridge introduced their team to us, to be led by Jeff Graham.';
            this.pillsSlide4 = []
            this.dateSlide4='04/05/2023';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0B8c00001AZWVsEAP') { 
            this.headingTextSlide1='Meeting with Cambridge';
            this.descriptionTextSlide1='Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.';
            this.pillsSlide1 = []
            this.dateSlide1='09/15/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Due Diligence Support with MVision';
            this.descriptionTextSlide2='MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.';
            this.pillsSlide2 = []
            this.dateSlide2='06/08/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Strategic Insights by Cambridge Associates';
            this.descriptionTextSlide3='Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners\' investment strategies.';
            this.pillsSlide3 = []
            this.dateSlide3='06/15/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Investment Terms Negotiation';
            this.descriptionTextSlide4='Richard had a comprehensive session with One Equity Partners\' Investor Relations to negotiate the terms of fund participation.';
            this.pillsSlide4 = []
            this.dateSlide4='06/23/2023';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0F8c00000jfUxkEAE') { 
            this.headingTextSlide1='Due Diligence and Legal Compliance Review for Potential Investment';
            this.descriptionTextSlide1='In this meeting, you\'d be discussing with your legal team the potential legal implications and considerations of investing in Cerner Corporation. This would involve a thorough review of Cerner\'s legal standing, ongoing lawsuits, compliance with industry regulations, intellectual property rights, and the legal aspects of the deal structure. The main goal of this meeting would be to ensure that the proposed investment doesn\'t expose your firm to unacceptable legal risks. Your contact for this meeting would be the head of the Legal department - typically the General Counsel or Chief Legal Officer. They would be responsible for overseeing this legal due diligence and advising you on any potential legal issues.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lisa Lippe",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Whitetail",
                }
            ]
            this.dateSlide1='01/05/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Financial Analysis and Valuation';
            this.descriptionTextSlide2='The main goal of this meeting would be to understand the potential financial return on this acquisition and to ensure it aligns with your firm\'s financial objectives. Your contact for this meeting would be the head of the Finance department - typically the Chief Financial Officer or the Director of Corporate Finance. They would be responsible for overseeing this financial analysis and advising you on the potential financial implications of the deal.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sarah Robertson",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tom lee",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lisa Chen",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Whitetail",
                }
            ]
            this.dateSlide2='01/20/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='IT Systems Integration and Cybersecurity Assessment';
            this.descriptionTextSlide3='Implications of integrating Intuitive Surgical\'s IT systems with your own, if applicable. This includes an assessment of the technology and software used, data management systems, and how these can be harmonized with your existing IT infrastructure. Also, the team would assess the cybersecurity measures in place at Intuitive Surgical to understand any potential risks. Your main contact for this meeting would likely be the head of the IT department - possibly the Chief Information Officer or Director of Information Technology. They would oversee this IT due diligence process and guide you on how the integration process might look and what resources would be required.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Whitetail",
                }
            ]
            this.dateSlide3='12/05/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Talent Management and Culture Compatibility Assessment';
            this.descriptionTextSlide4='Understanding the key talent, leadership team, compensation structures, and other employee-related aspects. HR would also review the cultural compatibility between your company and Illumina to foresee any potential integration challenges. The key contact for this meeting would likely be the head of HR - usually the Chief Human Resources Officer or Director of Human Resources. They would be responsible for overseeing this HR due diligence process and advising on the potential HR implications of the investment.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Laurn Murphy",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:contact',
                    pillsLabel: "Sarah Robertson",
                }
            ]
            this.dateSlide4='08/26/2022';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='0018c00002q9yZTAAY' || this.recordId=='0018c00002rOVGEAA4') {
            this.headingTextSlide1='Meeting with Cambridge';
            this.descriptionTextSlide1='Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\n\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\n\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Catalyst Partners",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Brillio Technologies",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "OEP Growth Fund VII",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Vista Equity Buyout III",
                }
            ]
            this.dateSlide1='09/15/2023';
            this.assignedto='Christine Wilkinson, Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discuss Fund Performance';
            this.descriptionTextSlide2='Had a productive call with Margot and Tiffany. We discussed our possible commitment to OEP Growth Fund VII. Margot mentioned that Fund VII was going to be in line with Fund VI, which was a big market success. While they ended up raising just over a billion dollars for Fund VI, they are planning on a $2 billion raise with this new fund. The focus is likely to be emerging markets with investments in renewables, technology and healthcare.\n\n We then discussed our commitment in Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished uploading the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide2='07/01/2023';
            this.assignedto2='Christine Wilkinson, Robert Lozano';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Co-Investment Opportunity';
            this.descriptionTextSlide3='Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities: - Senture - Aksia - Fund IV\n\nWe told them that we definitely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Margot mentioned that they will be looking at ESG investments soon';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Chris Powers",
                },
                
            ]
            this.dateSlide3='04/24/2023';
            this.assignedto3='Christine Wilkinson, Robert Lozano';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Catch Up Call';
            this.descriptionTextSlide4='Had a periodic catchup call with the One Equity Partners team. The objective was two folds:\n• Discussed their two of their Portfolio companies\n• They provided an update on types of companies they’re looking for in the BPO Space\nThe team gave us an update on two of their portfolio companies.\n@ACI Worldwide is experiencing difficulties with new market entrances, not looking to sell for 2 years.\n@Ernest Health is seeing positive market response after strengthening their market offering, growth numbers have exceeded expectations. Thinking about kicking off formal sale process in 12 months, expecting to start looking for a seller within 6 months.\nWe then discussed that they’re about to close out two companies, TLK and ResultsCX, and plan to merge them. They’re already found some other interesting companies, @Fuze and @Polyzen, they think CX can be enhanced by technology automation.\nThe meeting ran over – most likely they will schedule a follow up next month';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity P+artners",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Chris Powers",
                },
            ]
            this.dateSlide4='03/22/2023';
            this.assignedto4='Christine Wilkinson, Robert Lozano';
            this.iconNameSlide4='Meeting';
        }
        
        else if(this.recordId=='0018c00002q9yYMAAY') {
            this.headingTextSlide1='Quarterly Catchup with Calstrs';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Cirrus : Cambridge Connect';
            this.descriptionTextSlide2='Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us.\n\nShe also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide2='12/10/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Email: Agenda for our meeting next week';
            this.descriptionTextSlide3='From: rfisher@cirruscapitals.com\nTo: Tiffany Black [mailto:tblack@cambridgeassociates.com]\n\nHi Tiffany,\n\nIn advance of our meeting next week, I am sending you a brief agenda of the topics we would like to cover:\n•	Our perspective / outlook for 2023\n•	New investment strategies\n•	Discussion on common clients\n\nLook forward to meeting you!\n\nRegards,\n\n.Lauren';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide3='12/01/2022';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Quarterly Catchup with Haines';
            this.descriptionTextSlide4='Met with Robert to discuss our overall performance. Kevin from Cambridge also joined the meeting. Spent the first half of the meeting discussing our portfolio and investment pipeline. Robert mentioned that they would be open to some direct investment opportunities next year';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Sinclair",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Kevin Strong",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Haines Family Trust",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide4='08/10/2022';
            this.iconNameSlide4='Meeting';
        }
        

        else if(this.recordId=='0018c00002rOTLNAA4') {
            this.headingTextSlide1='Meeting with Cambridge';
            this.descriptionTextSlide1='Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published. Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year. There was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio';
            this.pillsSlide1 = [
                
            ]
            this.dateSlide1='09/15/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Project Review';
            this.descriptionTextSlide2='Met with Steve to go over the status of their project. Steve mentioned that they expect to share an interim report by middle of the month. He will set up time for us to review their results. The final report is likely to be provide by end of August. They have finished their initial evaluation of all the funds we had provided to them.';
            this.pillsSlide2 = [
                
            ]
            this.dateSlide2='06/01/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Quarterly Catchup';
            this.descriptionTextSlide3='Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.';
            this.pillsSlide3 = [
                
            ]
            this.dateSlide3='04/24/2023';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Quarterly Catchup';
            this.descriptionTextSlide4='Steve came to our office for our quarterly meeting. Cambridge is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.';
            this.pillsSlide4 = [
                
            ]
            this.dateSlide4='02/01/2023';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='0018c00002q9ybyAAA') {
            this.headingTextSlide1='Quarterly Catchup with Calstrs';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Cirrus : Cambridge Connect';
            this.descriptionTextSlide2='Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us.\n\nShe also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide2='12/10/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Email: Agenda for our meeting next week';
            this.descriptionTextSlide3='From: rfisher@cirruscapitals.com\nTo: Tiffany Black [mailto:tblack@cambridgeassociates.com]\n\nHi Tiffany,\n\nIn advance of our meeting next week, I am sending you a brief agenda of the topics we would like to cover:\n•	Our perspective / outlook for 2023\n•	New investment strategies\n•	Discussion on common clients\n\nLook forward to meeting you!\n\nRegards,\n\n.Lauren';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide3='12/01/2022';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Quarterly Catchup with Haines';
            this.descriptionTextSlide4='Met with Robert to discuss our overall performance. Kevin from Cambridge also joined the meeting. Spent the first half of the meeting discussing our portfolio and investment pipeline. Robert mentioned that they would be open to some direct investment opportunities next year';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Sinclair",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Kevin Strong",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Haines Family Trust",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide4='08/10/2022';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p8c00000BnQ2LAAV') {
            this.headingTextSlide1='Introduction: Jason <> Chris';
            this.descriptionTextSlide1='Met with Chris from Brillio. He is a tech entrepreneur and an industry veteran. He founded Brillio in 2005 and has been its CEO for the past 5 years. A good candidate for our OTC conference and someone we need to be in periodic communication with.';
            
            this.dateSlide1='09/15/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Follow Up Discussion with Steve';
            this.descriptionTextSlide2='Catch up call with Steve. Steve mentioned that they are looking for international expansion next year. I told him about the Emerging Markets Conference that we had sponsored. I also told him to contact me once their plans are firmed up so I could provided the appropriate introductions';
            this.dateSlide2='08/01/2023';
            this.assignedto2='Robert Lozano';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Emerging Markets Conference';
            this.descriptionTextSlide3='Met with John and Raj at the Emerging Markets conference. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.';
            this.dateSlide3='06/24/2023';
            this.assignedto3='Robert Lozano';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Margaret <> Jason Catch-Up';
            this.descriptionTextSlide4='Had a call with Margaret as a follow up to our earlier conversation. Erin had introduced the two of us earlier this year. She was looking for advice and opinion on AI – they are considering whether to invest in AI technology (most likely through an acquisition)';
            this.dateSlide4='06/01/2023';
            this.assignedto4='Robert Lozano';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p8c00000BnT8oAAF') {
            this.headingTextSlide1='RAAY Global Investment Update';
            this.descriptionTextSlide1='Lunch with Sadhak and Majet. They indicated that they’re looking to expand their investment in Consumer goods in the South Asian market. They will be a good candidate for our upcoming Mid Market fund. We agreed to follow up in a couple of months with more details of our fund';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sadhak Bindal",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Majed AlAssaf",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Callahan",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Saudi Arabia's Public Investment",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG - Energy",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Catchup and Investment Discussion';
            this.descriptionTextSlide2='Zoom call with Reid. Started of with some general catchup and then transitioned to new investments. Reid said that they have a larger allocation for alternative assets for this year. In addition they are also interested in direct investment opportunities';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Reid Spears",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Praveen Joynathsing",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:acount',
                    pillsLabel: "George Kaiser Family Foundation",
                }
            ]
            this.dateSlide2='03/08/2023';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Quarterly catchup with Calstrs';
            this.descriptionTextSlide3='Sonali and I met with Margot and Tiffany at their office in Mumbai. This was the first in-person meeting with them (previous discussions had been over Zoom). Margot mentioned that their allocation to Private Equity investments will be increased to $200 million and they are looking to commit to most of that amount this year';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide3='03/08/2023';
            this.iconNameSlide3='Call';

            this.headingTextSlide4='Premji Invest / Cirrus Introductory Call';
            this.descriptionTextSlide4='Had a good introductory call with Jerome, our main point of contact at Premji Invest. We gave a background about our firm, our investment philosophy, fund performance and some of the funds we have launched specifically for the India market. Jerome mentioned that while they had primarily been focused on co-investments in the past, they are now actively looking to invest into private equity funds';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Teddy Hall",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Gunar",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Babara",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Anette",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Fondaco",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Davide Tinelli",
                }
            ]
            this.dateSlide4='11/08/2022';
            this.iconNameSlide4='Meeting';
        }

        //Vista Cirrus Lp OEP
        else if(this.recordId=='0018c00002rOSRTAA4') {
            this.headingTextSlide1='Meeting with Cambridge';
            this.descriptionTextSlide1='Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\n Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide1='09/15/2023';
            this.assignedto='Tiffany Black, Chris Powers';
            this.iconNameSlide1='Meeting';
            this.tag1A = 'One Equity Partners';

            this.headingTextSlide2='Performance Review';
            this.descriptionTextSlide2='Met with Jack and Liz to go over their fund performance. They have been aggressively acquiring companies for the first half of this year. Jack mentioned that there are some good deals in the pipeline that they are very optimistic about. Some of these are distressed assets, struggling through the pandemic, but have strong core fundamentals';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide2='07/01/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Discuss Market Trends';
            this.descriptionTextSlide3='Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide3='06/24/2023';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Quarterly Catchup';
            this.descriptionTextSlide4='Jack and Liz came to our office for our quarterly meeting. Vista is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Sinclair",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Kevin Strong",
                },
            ]
            this.dateSlide4='05/01/2023';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0F8c00000jfUxmEAE') {
            this.headingTextSlide1='Call Peter Walter';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
               
            ]
            this.dateSlide1='02/01/2023';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';
            this.tag1A = 'One Equity Partners';

            this.headingTextSlide2='Intelligence Briefing on Prospective Deal within the Payroll and Benefits Industry ';
            this.descriptionTextSlide2='In a strategic shift, the meeting opened with Peter Walter presenting fresh intelligence on a burgeoning opportunity within the payroll and benefits industry itself. "Senture is not just a player; it\'s a game-changer,\" Peter began, capturing the team\'s interest. He delved into how this enterprise is leveraging AI-driven analytics to revolutionize payroll processing and benefits allocation, setting new industry benchmarks. The innovation wasn\'t just in technology but also in their business model, offering modular solutions adaptable to businesses of varying scales, a flexibility yet unseen by competitors. The deal team leaned in, intrigued by the prospect of investing in a domain they understood, but which was being transformed as they watched. Peter then shared critical market analysis, revealing that while the global payroll and benefits industry is expected to grow exponentially, companies harnessing artificial intelligence and data analytics remain the minority, creating a window for significant market capture. Moreover, he disclosed recent chatter about potential regulatory changes favoring transparent and tech-forward payroll systems, information not yet public but verified by his reliable sources. This company, with its cutting-edge approach, not only stands to benefit from these shifts but could also define industry standards moving forward. Energized by the insider insights and the company\'s strategic positioning, the deal team began outlining due diligence parameters, focusing on technological prowess, scalability, and potential market share, fully aware that this deal could set them at the forefront of an industry-wide evolution.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Peter Walker",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Project Screens",
                }
            ]
            this.dateSlide2='08/05/2022';
            this.iconNameSlide2='Meeting';


            this.headingTextSlide3='Terry Shaw <> Cirrus Capital';
            this.descriptionTextSlide3='In a recent briefing with Terry Shaw from The Planet Group, he presented groundbreaking intelligence on "Project Screens" within the payroll and benefits sector.\n\nUnlike Peter Walter\'s focus on AI-driven analytics, Terry shifted our attention towards the integration of blockchain technology in ensuring tamper-proof transaction records and benefits allocation. He elaborated on how the industry is pushing the boundaries by using decentralized ledgers to ensure transparency and security in payroll processing. Furthermore, he highlighted the immense potential for cost-saving, reducing fraudulent claims, and ensuring real-time benefits allocation.\n\nTerry emphasized that this decentralized approach is not just a technological shift but is also likely to change the regulatory landscape and company-client trust dynamics. He concluded by mentioning that while the initial adoption curve might be slow due to the novelty of the technology, early adopters and investors could be poised for a significant advantage in the market.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Terry Shaw",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Project Screens",
                }
            ]
            this.dateSlide3='08/05/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Management Meeting';
            this.descriptionTextSlide4='Management Meeting Key takeaways: On-site management meeting Strong financials and market growth New product and services launching in the next two quarters Management team has strong experience in the space Peter was impressed with their technology stack and has ideas how it could expand to enhance Customer experience';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "John Barnefield",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Brian Wint",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christopher Deaton",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Nessler",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Screens",
                }
            ]
            this.dateSlide4='07/20/2022';
            this.iconNameSlide4='Meeting';          
        }

        else if(this.recordId=='001Ka00003zXfFmIAK') {
            this.headingTextSlide1='Abridge + Cirrus Capital – Potential Partnership Discussion';
            this.descriptionTextSlide1='Hi Shiv,\n\nWe’ve been following Abridge’s progress closely and are truly impressed by your innovative use of AI to streamline clinical documentation and improve physician workflows. At Cirrus Capital, we focus on supporting founder-led companies in healthcare IT and believe there could be strong alignment between our investment approach and Abridge’s vision.\n\n	I’d love to find time for a brief introductory conversation and explore whether it makes sense to stay in touch going forward.\n\nWarm regards,\n\nChristine Wilkinson\n\nCirrus Capital';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Shiv Rao",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Abridge",
                }
            ]
            this.dateSlide1='03/26/2025';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';
            this.tag1A = 'One Equity Partners';

            this.headingTextSlide2='Attempted Introductory Call – Cirrus Capital x Abridge';
            this.descriptionTextSlide2='Attempted to connect with Shiv Rao by phone to introduce Cirrus Capital and express interest in Abridge’s growth in the healthcare AI space. Left a voicemail referencing our experience partnering with founder-led companies. No response received as of now.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Shiv Rao",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Abridge",
                }
            ]
            this.dateSlide2='03/25/2025';
            this.iconNameSlide2='Meeting';


            this.headingTextSlide3='LinkedIn Connect Request to Shiv Rao – Abridge';
            this.descriptionTextSlide3='Sent a LinkedIn request to Shiv Rao with the following message: “Shiv – Impressed by what you’re building at Abridge. Cirrus Capital supports founder-led healthcare companies and would love to connect when the time is right.” No connection yet.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Shiv Rao",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Abridge",
                }
            ]
            this.dateSlide3='03/24/2025';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='';
            this.descriptionTextSlide4='';
            this.pillsSlide4 = [
                
            ]
            this.dateSlide4='03/24/2025';
            this.iconNameSlide4='Meeting';          
        }

        else if(this.recordId=='001Ka00003zXfdAIAS') {
            this.headingTextSlide1='Introductory Discussion – Sterling Solutions Capital Raise & Market Insights';
            this.descriptionTextSlide1='Met with Chris Power from Houlihan Lokey to discuss his advisory role with Sterling Solutions, where he’s supporting Ryan Cooper and Brittany Jordan on a potential growth round. Sterling is building a next-gen social platform focused on small, high-trust digital communities — intentionally moving away from algorithmic feeds in favor of design-led, curated experiences.\n\nChris highlighted that the founding team has strong product and technical backgrounds and is seeing promising engagement metrics from early beta cohorts. The company is exploring a capital raise and looking to partner with investors who align with their long-term product vision.\n\nToward the end of the meeting, Chris mentioned he’s also speaking with Shiv Rao, CEO of Abridge, about a potential capital raise to support expansion. While Abridge operates in healthcare, he noted strategic similarities to Sterling — both are product-first, trust-centric, and led by visionary founders.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sterling Solutions",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Ryan Cooper",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Houlihan Lokey",
                }
            ]
            this.dateSlide1='04/05/2025';
            this.assignedto='Robert Lozano';
            this.iconNameSlide1='Meeting';
            this.tag1A = 'One Equity Partners';

            this.headingTextSlide2='Intro Call – Cirrus Capital & Sterling Solutions';
            this.descriptionTextSlide2='Connected with Ryan Cooper, Co-Founder of Sterling Solutions, to introduce Cirrus Capital and explore potential alignment. Ryan appreciated the outreach and shared that Sterling has seen strong early traction in closed beta with highly engaged community cohorts. The platform is designed to prioritize trust, design, and intentionality in digital interactions — a clear departure from traditional engagement-maximizing social platforms.\n\nSterling is currently in the early stages of evaluating capital needs for its next phase of growth. Ryan mentioned that they’re planning to hire an investment banker to guide the process and are open to conversations with long-term partners aligned with their mission.\n\nHe was receptive to continuing the conversation and suggested staying in touch over the coming weeks as their fundraising plans take shape.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Ryan Cooper",
                }
            ]
            this.dateSlide2='04/05/2025';
            this.iconNameSlide2='Meeting';


            this.headingTextSlide3='RE: Impressed by Sterling Solutions Cirrus Capital Intro';
            this.descriptionTextSlide3='Hi Christine,\n\nThanks for the thoughtful note appreciate you reaching out and the kind words about what we\'re building at Sterling. We\'ve been heads down scaling the platform and have seen strong early traction within our beta communities.\n\nWe\'re actually in the early stages of evaluating capital needs for our next phase of growth, and we\'re planning to bring on an investment banker to help us navigate that process.\n\nHappy to set up a time to connect it would be great to learn more about Cirrus Capital and how you approach partnerships. Let me know what works for you next week.\n\nBest,\nRyan\nCEO';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Ryan Cooper",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sterling Solutions",
                }
            ]
            this.dateSlide3='03/13/2025';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Impressed by Sterling Solutions â€“ Cirrus Capital Intro';
            this.descriptionTextSlide4='Hi Ryan,\n\nI\'ve been following Sterling Solutions and was impressed by the platforms emphasis on curated, high-trust digital communities. It\'s clear that the team is building something differentiated and intentional at a time when trust and design are more important than ever.\n\nAt Cirrus Capital, we back founder-led businesses redefining legacy markets through thoughtful product and user-first innovation.I\'d  welcome the chance to introduce our firm and learn more about your plans for 2025. Would you be open to a short call?\n\nBest regards,\nChristine Wilkinson\nCirrus Capital';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Ryan Cooper",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sterling Solutions",
                }
            ]
            this.dateSlide4='03/28/2025';
            this.iconNameSlide4='Meeting';          
        }

        else if(this.recordId=='a0F8c00000ldVWcEAM') {
            helper.ida0F8c00000ldVWcEAM(this);  
        }

     }

     closeModal() {
         this.isModalOpenview = false;

        /* for caousel reset*/
        this.currentindexno = 0; 
        this.i = 0;
        this.getdisabled = false;
        this.prevdisableButton = false;
        this.currentindex = 0;
       
         /* for caousel reset*/  
    }
    @track baseURL;

    redirecttopage(){
        this.baseURL = window.location.origin + this.standardClpDoc_file; 
        window.open(this.baseURL, '_blank');
    }

    redirecttopagepdf(){
        window.open(pdfFile, '_self'); 
    }

    handleFilesChange(event){
        const filesCount = event.target.files;
        if(filesCount.length>0){
            this.filesDisplay = true;
        }
    }
    
    handleNoteClickTaskview(event){ 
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
         if (items.length -2 < this.i) {
             this.getdisabled = true;
            
         }
         console.log(">>> A N ", this.i);
         if(items.length-1  >= this.i){ // value is true 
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
         console.log('Previous Slide',this.i);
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
    //Code commented by raju on 13-11-2024 for hide the file at the bottom
    // filesDisplayclick(event){        
    //     this.filesDisplay = !this.filesDisplay;
    //  }
    
     renderedCallback(){
         const style = document.createElement('style');
         style.innerText = `.arrowBtn .slds-button__icon{
            height: 30px;
            width: 30px;
         }
        .clsDelete button.slds-button_icon-brand{
            background-color: #c23934 !important;
            border: 1px solid #c23934 !important;
         }
         .clsDelete button.slds-button_icon-brand:hover{
            background-color: #a61a14 !important;
            border: 1px solid #a61a14 !important;
         }
        .clsForButtonSize .slds-button__icon {
            width: 1.1rem !important;
            height: 1.1rem !important;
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