import { LightningElement, track, api } from 'lwc';

export default class AllInteractionViewPopLK extends LightningElement {
    @track isModalOpenview = false;
    @track mySlideV;
    @track filesDisplay = false;
    @api recordId;
    topHeadingText='';
    isPills1=false;
    ispill2 = false;
    ispill3 = false;
    ispill4 = false;
    ispill5 = false;
    isTiago=false;
    isdefault=false;
    isBrillio=false;
    isAccusiteSurgical=false;
    @api displayCaraosal;//Added by LK on 2024-02-28 for M&A Urgent Demo Task
    //Added by LK on 2024-02-27 for M&A Urgent Demo Task

    iconName = 'standard:date_input';
    headingIconText = 'Meeting';
    headerText = 'Project Gem CIM discussion';
    detailsText = '';
    userName = 'Lauren Murphy';
    date = '3/10/2024';
    pills = [
        {
            id: '1',
            pillsIcon: 'custom:custom62',
            pillsLabel: "Talkdesk",
        },
        {
            id: '2',
            pillsIcon: 'standard:account',
            pillsLabel: "Blackstone",
        },
        {
            id: '3',
            pillsIcon: 'custom:custom16',
            pillsLabel: "Blackstone-Project Gem",
        }
    ]

    @api openModal4(){
        //Blackstone > M&A Deals > Active tab
        if(this.recordId === 'a0D8a00002FJr1z'){
            this.iconName = 'standard:event';
            this.headingIconText = 'Meeting';
            this.headerText = 'Project Screens CIM discussion';
            this.detailsText = '';
            this.userName = 'Lauren Murphy';
            this.date = '3/10/2024';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom62',
                    pillsLabel: "Talkdesk",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom16',
                    pillsLabel: "Blackstone-Project Screens",
                }
            ];
        } /*else if(this.recordId === 'a0D8a00002Hc0qQ'){
            this.iconName = 'standard:task';
            this.headingIconText = 'Dummy Heading Icon Text 2';
            this.headerText = 'Dummy Heading Text 2';
            this.detailsText = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et.';
            this.userName = 'Dummy User Name 2';
            this.date = '02/27/2024';
        } */ else if(this.recordId === 'a0D8a00002Hc0qR'){
            this.iconName = 'standard:event';
            this.headingIconText = 'Meeting'
            this.headerText = 'LOI Review';
            this.detailsText = '';
            this.userName = 'Lauren Murphy';
            this.date = '2/02/2024';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom62',
                    pillsLabel: "Project Radial",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom16',
                    pillsLabel: "Blackstone-Project Radial",
                }
            ];
        }

        //Blackstone > M&A Deals > Closed tab
        /*if(this.recordId === 'a0D8a00002Hc0r3'){
            this.iconName = 'standard:task';
            this.headingIconText = 'Dummy Heading Icon Text 1'
            this.headerText = 'Dummy Heading Text 1';
            this.detailsText = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et.'
            this.userName = 'Dummy User Name 1';
            this.date = '02/27/2024';
        } else if(this.recordId === 'a0D8a00002Hc0r8'){
            this.iconName = 'standard:task';
            this.headingIconText = 'Dummy Heading Icon Text 2'
            this.headerText = 'Dummy Heading Text 2';
            this.detailsText = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et.'
            this.userName = 'Dummy User Name 2';
            this.date = '02/27/2024';
        } else if(this.recordId === 'a0D8a00002Hc0rN'){
            this.iconName = 'standard:task';
            this.headingIconText = 'Dummy Heading Icon Text 3'
            this.headerText = 'Dummy Heading Text 3';
            this.detailsText = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et.'
            this.userName = 'Dummy User Name 3';
            this.date = '02/27/2024';
        }

        //Blackstone > M&A Deals > Declined tab
        if(this.recordId === 'a0D8a00002Hc0qP'){
            this.iconName = 'standard:task';
            this.headingIconText = 'Dummy Heading Icon Text 1'
            this.headerText = 'Dummy Heading Text 1';
            this.detailsText = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et.'
            this.userName = 'Dummy User Name 1';
            this.date = '02/27/2024';
        } else if(this.recordId === 'a0D8a00002Hc0qU'){
            this.iconName = 'standard:task';
            this.headingIconText = 'Dummy Heading Icon Text 2'
            this.headerText = 'Dummy Heading Text 2';
            this.detailsText = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et.'
            this.userName = 'Dummy User Name 2';
            this.date = '02/27/2024';
        } else if(this.recordId === 'a0D8a00002Hc0qZ'){
            this.iconName = 'standard:task';
            this.headingIconText = 'Dummy Heading Icon Text 3'
            this.headerText = 'Dummy Heading Text 3';
            this.detailsText = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et.'
            this.userName = 'Dummy User Name 3';
            this.date = '02/27/2024';
        }*/

        //Project Screens > Buyers > Active tab
        if(this.recordId === 'a0D8a00001jvV0a'){
            this.iconName = 'standard:event';
            this.headingIconText = 'Meeting';
            this.headerText = 'IOI Discussion';
            this.detailsText = '';
            this.userName = 'Lauren Murphy';
            this.date = '2/02/2024';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Everstone Capital",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom62',
                    pillsLabel: "Project Screens",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom16',
                    pillsLabel: "Everstones Capital-Project Screens"
                }
            ];
        } else if(this.recordId === 'a0D8a00001jvWFD'){
            this.iconName = 'standard:event';
            this.headingIconText = 'Meeting';
            this.headerText = 'Management Meeting Debrief';
            this.detailsText = '';
            this.userName = 'Lauren Murphy';
            this.date = '3/10/2024';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom62',
                    pillsLabel: "Project Screens",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "One Equity Partners",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom16',
                    pillsLabel: "One Equity Partners-Project Screens"
                }
            ];
        }

        //Pipeline Tab > Opportunities tab
        if(this.recordId === 'a0C8a00000vStiX'){
            this.iconName = 'standard:event';
            this.headingIconText = 'Meeting';
            this.headerText = 'Tax Due Diligence';
            this.detailsText = '';
            this.userName = 'Lauren Murphy';
            this.date = '2/02/2024';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom62',
                    pillsLabel: "Project Radial",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom16',
                    pillsLabel: "Blackstone-Project Radial"
                }
            ];
        } else if(this.recordId === 'a0C8a00001CX28T'){
            this.iconName = 'standard:event';
            this.headingIconText = 'Meeting';
            this.headerText = 'Letter of engagement review';
            this.detailsText = '';
            this.userName = 'Lauren Murphy';
            this.date = '3/10/2024';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Talkdesk",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom16',
                    pillsLabel: "Blackstone-Project Screens"
                }
            ];
        }

        this.isModalOpenview = true;
        this.isdefault = true;
    }

    @api
     openModal3() {
         // to open modal set isModalOpen tarck value as true
         this.isModalOpenview = true;
        //  setTimeout(() => {
 
        //      let sectmodal = this.template.querySelector(".slds-modal");
        //      let bodyClose = sectmodal.closest('body');
        //      bodyClose.style.overflow = "hidden";
        //      console.log(bodyClose,'bodyClose');
 
        //  }, 0);
        if(this.recordId=='0038a0000381WLJAA2') {
            this.isTiago=true;
            this.isdefault=false;
            // this.topHeadingText = 'Meeting'
            // this.HeaderText='Growth Discussions';
            // this.Notes='Mr. Day from Fuze doesn’t see TalkDesk as a competitor, but more as a complimentary offering. \n\nMr. Day is now on the verge of needing a capital injection but is open to a potential merger given his ambitions for the company \n\nMr. Day also mentions that he has spoken with a couple of growth equity players, Spectrum Equity and Great Hill Partners. He was particularly impressed by the credentials of Mr. Jensen from Spectrum Equity.';
            // this.assignTo='';
            // this.pill1='TalkDesk';
            // this.pill2='Fuze';
            // this.pill3='Spectrum Equity';
            // this.pill4='Great Hill Partners';
            // this.pill5='Peter Jensen';
            // this.ispill2 = true;
            // this.ispill3 = true;
            // this.ispill4 = true;
            // this.ispill5 = true;
            // this.Date='08/08/2022';
            // //this.ispill4=false;
        }    
        else if(this.recordId=='0018a000027BI6NAAW' || this.recordId=='a0C8a00000vStiYEAS') {
                this.isBrillio=true;
                this.isdefault=false;
        } 
        else if(this.recordId=='0018a000026cSEAAA2' || this.recordId=='0018a000026cafOAAQ') {
            this.isBrillio=true;
            this.isdefault=false;
        }
        else {
                this.isdefault=true;
        }
     }

     @api
     openModal() {
        // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;
        //  setTimeout(() => {
 
        //      let sectmodal = this.template.querySelector(".slds-modal");
        //      let bodyClose = sectmodal.closest('body');
        //      bodyClose.style.overflow = "hidden";
        //      console.log(bodyClose,'bodyClose');
 
        //  }, 0);
        if(this.recordId=='a0O8a00000kwvZVEAY') {
            this.iconName = "standard:date_input"
            this.headingIconText = 'Meeting'
            this.headerText = 'Meeting with One Equity Partners regarding potential merger';
            this.detailsText = 'The purpose of the meeting was to discuss the potential purchase of Senture.\nRobert Lozano expressed interest in exploring the possibility of a pruchase and asked for more information about Senture’s financials, market position, and growth prospects.\nChris Powers provided an overview of Senture’s financials, highlighting its strong revenue growth and profitability.\nChristine asked about the potential synergies between the two other companies and whether the merger would create value for shareholders.\nBob Johnson explained that there were several areas where the companies could achieve synergies, including cost savings and cross-selling opportunities.\nThe parties agreed to continue discussions and exchange more detailed financial information before making any final decisions.\nChris Powers thanked Roberto and Christine for their time and reiterated his firm\'s commitment to working towards a successful merger.'
            this.userName = 'Mark Stanley';
            this.date = '03/30/2023';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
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
                    pillsLabel: "One Equity Partners",
                }
            ]

            this.iconName2 = "standard:date_input"
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Energy Connect';
            this.detailsTextSlide2 = 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other Energy companies. Will connect again in a month.'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/05/2023';
            this.pillsSlide2 = [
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
                    pillsIcon: 'standard:contact',
                    pillsLabel: "TLK Group",
                }
            ]

            this.iconName3 = "standard:date_input"
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Discuss Energy Opportunities';
            this.detailsTextSlide3 = 'Had a productive call with the HL team. The objective was two folds: HL to present their view of the market Explain to them what we were looking for in the Energy space This is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. We also discussed the intersection of Energy services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. The meeting ran over – most likely they will schedule a follow up next month'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '01/04/2023';
            this.pillsSlide3 = [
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
        }
        else if(this.recordId=='a0O8a00000l5BIpEAM') {
            this.iconName = "standard:date_input"
            this.headingIconText = 'Meeting'
            this.headerText = 'Updates from Elon Musk';
            this.detailsText = 'Lauren said he meet with Elon Musk CEO of CleanBay Renewables.\n\nElon shared the following intel about CleanBay:\n- CleanBay created utility-scale bioconversion facilities intended to fully recycle litter waste and produce clean power.\n- CleanBay looking to expand the offering to new parts of the state then expand to other states with the goal to head internationally.\n- CleanBay management team have indicated that they’re busy for the next 6 month then considering strategic investment interests Elon said he will share more information as he continues to engage with CleanBay management team Elon said he had a meeting last week with Waterford Services, they making waves in the Energy Storage space with new technology and offerings. Waterford’s strategic plan will be to expand their offerings through inorganic growth over the next 2 years.\n\nNothing will happen here for a while but will keep us posted. Elon also mentioned few other companies that he’ll be engaging with soon, Inprova Group and Cloudity.\n\nElon said he will share more information in our next meeting.'
            this.userName = 'Mark Stanley';
            this.date = '03/30/2023';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Elon Musk",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG -Energy",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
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

            this.iconName2 = "standard:date_input"
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Meeting with One Equity Partners regarding potential merger';
            this.detailsTextSlide2 = 'The purpose of the meeting was to discuss the potential purchase of Senture.\nRobert Lozano expressed interest in exploring the possibility of a pruchase and asked for more information about Senture’s financials, market position, and growth prospects.\nChris Powers provided an overview of Senture’s financials, highlighting its strong revenue growth and profitability.\nChristine asked about the potential synergies between the two other companies and whether the merger would create value for shareholders.\nBob Johnson explained that there were several areas where the companies could achieve synergies, including cost savings and cross-selling opportunities.\nThe parties agreed to continue discussions and exchange more detailed financial information before making any final decisions.\nChris Powers thanked Roberto and Christine for their time and reiterated his firm\'s commitment to working towards a successful merger.'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '03/30/2023';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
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
                    pillsLabel: "One Equity Partners",
                }
            ]

            this.iconName3 = "standard:date_input"
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Energy Connect';
            this.detailsTextSlide3 = 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other Energy companies. Will connect again in a month.'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '01/05/2023';
            this.pillsSlide3 = [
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
        }
        else if(this.recordId=='a0O8a00000iPLI4EAO') {
            this.iconName = "standard:date_input"
            this.headingIconText = 'Meeting'
            this.headerText = 'Updates from Elon Musk';
            this.detailsText = 'Lauren said he meet with Elon Musk CEO of CleanBay Renewables.\n\nElon shared the following intel about CleanBay:\n- CleanBay created utility-scale bioconversion facilities intended to fully recycle litter waste and produce clean power.\n- CleanBay looking to expand the offering to new parts of the state then expand to other states with the goal to head internationally.\n- CleanBay management team have indicated that they’re busy for the next 6 month then considering strategic investment interests Elon said he will share more information as he continues to engage with CleanBay management team Elon said he had a meeting last week with Waterford Services, they making waves in the Energy Storage space with new technology and offerings. Waterford’s strategic plan will be to expand their offerings through inorganic growth over the next 2 years.\n\nNothing will happen here for a while but will keep us posted. Elon also mentioned few other companies that he’ll be engaging with soon, Inprova Group and Cloudity.\n\nElon said he will share more information in our next meeting.'
            this.userName = 'Mark Stanley';
            this.date = '03/30/2023';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Elon Musk",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG -Energy",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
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

            this.iconName2 = "standard:date_input"
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Meeting with One Equity Partners regarding potential merger';
            this.detailsTextSlide2 = 'The purpose of the meeting was to discuss the potential purchase of Senture.\nRobert Lozano expressed interest in exploring the possibility of a pruchase and asked for more information about Senture’s financials, market position, and growth prospects.\nChris Powers provided an overview of Senture’s financials, highlighting its strong revenue growth and profitability.\nChristine asked about the potential synergies between the two other companies and whether the merger would create value for shareholders.\nBob Johnson explained that there were several areas where the companies could achieve synergies, including cost savings and cross-selling opportunities.\nThe parties agreed to continue discussions and exchange more detailed financial information before making any final decisions.\nChris Powers thanked Roberto and Christine for their time and reiterated his firm\'s commitment to working towards a successful merger.'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '03/30/2023';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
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
                    pillsLabel: "One Equity Partners",
                }
            ]

            this.iconName3 = "standard:date_input"
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Energy Connect';
            this.detailsTextSlide3 = 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other Energy companies. Will connect again in a month.'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '01/05/2023';
            this.pillsSlide3 = [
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
        } else if(this.recordId=='a0O8a00000kqGH1EAM' || this.recordId=='a0O8a00000qKTm3EAG') {
            this.iconName = "standard:date_input"
            this.headingIconText = 'Meeting'
            this.headerText = 'William Blair / Cirrus Capital Connect';
            this.detailsText = '• Discussed recent management changes at Senture, potential impact on M&A strategy\n• Jane mentioned that Senture has been approached by potential buyers in the past, but no deal has materialized\n• Robert expressed interest in exploring a potential acquisition of Senture and requested more information on the company\'s financials and growth prospects\n• Jane agreed to set up a call with Senture\'s management team and facilitate an introduction for Robert\n• Robert requested that William Blair provide an initial valuation range for Senture based on current market conditions\n\n Next steps:\n• William Blair to schedule an introductory call with Senture\'s management team\n• William Blair to provide an initial valuation range for Senture within the next week\n• Robert to review initial valuation range and determine next steps for pursuing a potential acquisition of Senture.'
            this.userName = 'Mark Stanley';
            this.date = '01/05/2023';
            this.pills = [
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
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                }
            ]

            this.iconName2 = "standard:date_input"
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Industry Expert';
            this.detailsTextSlide2 = '• Robert introduced his firm\'s interest in cybersecurity, specifically in the BPO sector.\n•Tom provided an overview of Convergys Corporation\'s business and recent cybersecurity initiatives.\n• Lisa shared financial information on Convergys Corporation, including revenue and EBITDA margins, and expressed interest in exploring potential partnerships and joint ventures in cybersecurity.\n• Tom discussed expected industry consolidation and a greater focus on cloud-based solutions.\n• Robert inquired about potential synergies between Convergys Corporation and Senture.\n• The group discussed potential areas for collaboration and agreed to stay in touch.'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/20/2023';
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

            this.iconName3 = "standard:date_input"
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Market Update';
            this.detailsTextSlide3 = 'Attendees:\n• Robert Smith (CEO, Acme Corp)\n• Sarah Robertson\n\nDiscussion:\n• Sarah introduced herself and provided background on her firm\'s interest in the cybersecurity space, particularly in the BPO sector.\n• Robert noted that Acme Corp had previously evaluated acquiring Senture and was impressed with their strong reputation in the outsourcing and data management services sector.\n• Sarah asked about Robert\'s overall view of the cybersecurity space and potential future trends. Robert noted that he expected increased demand for cloud-based solutions and increased focus on data privacy and protection.\n• Sarah asked for Robert\'s opinion on Senture\'s current market positioning and potential for growth. Robert noted that Senture had a strong track record of providing high-quality services to clients and that he believed there were opportunities for the company to expand its offerings and customer base.\n• The group discussed potential areas for collaboration and agreed to stay in touch.\n\nNext Steps:\n• Sarah will follow up with Robert to discuss potential collaboration opportunities further.\n• Robert will provide additional information on Acme Corp\'s cybersecurity initiatives and potential areas for partnership'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '12/05/2022';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Chris Powers", 
                }
            ]
        } else if(this.recordId=='a0O8a00000krjzCEAQ') {
            this.iconName = "standard:date_input"
            this.headingIconText = 'Meeting'
            this.headerText = 'Project Capitol - Stifel / Cirrus Capital';
            this.detailsText = 'Meeting with Stifel discussing Bryant Business Solutions. Company evaluated but decided to decline due to limited growth potential and misaligned investment criteria.\nAgreed to stay close on any potential deals in the healthcare and financial services sectors that may be of interest.'
            this.userName = 'Mark Stanley';
            this.date = '01/25/2023';
            this.pills = [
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
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]

            this.iconName2 = "standard:date_input"
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'KIA Update for Project Cue';
            this.detailsTextSlide2 = 'The management team at KAI Partners discussed their growth potential and how they planned to use investment funds to expand their business.\nHowever, we raised concerns about the high levels of debt that the company had taken on in the past and asked for more details about their plans to address this issue. While the management team presented some growth strategies to increase revenue, we were not fully convinced by their answers.'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/20/2023';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Ryan Hatcher",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]

            this.iconName3 = "standard:date_input"
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Deloitte / Cirrus Capital Payroll discussions';
            this.detailsTextSlide3 = 'Key Takeaways:\n• Deloitte has identified a trend in the Payroll space where clients are increasingly seeking providers that can offer end-to-end solutions rather than just specific services. This has led to some consolidation in the industry as larger providers acquire smaller ones to expand their capabilities.\n• Jane highlighted that there is significant competition in the Payroll space, particularly from providers based in India and the Philippines. These providers offer lower costs but may not have the same level of expertise as providers based in the US.\n• John asked about potential risks associated with investing in the Payroll space. Jane mentioned that one risk to consider is the potential for data breaches or security incidents. It\'s important for investors to conduct thorough due diligence on the providers\' security protocols and data protection measures.\n• Jane also mentioned that the Payroll market is expected to continue to grow, driven by increased demand for legal services and the desire for cost savings. However, she cautioned that the market may become saturated over time, and investors should be mindful of the potential for price erosion.'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '12/26/2022';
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
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]
        } 
        else if(this.recordId=='0038a000031GMQZAA4') {
            this.iconName = "standard:date_input"
            this.headingIconText = 'Meeting'
            this.headerText = 'Breakfast meeting';
            this.detailsText = 'Breakfast meeting Matt and Greg\nMatt and Greg indicated they\'re not seeing good value in the relationship, as the past few deals we sent were not good companies. They want to start seeing better companies.'
            this.userName = 'Mark Stanley';
            this.date = '08/08/2022';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Greg Brown",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Matthew O'Leary",
                }
            ]

            this.iconName2 = "standard:date_input"
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Dinner';
            this.detailsTextSlide2 = 'Dinner with Greg @ Providence\nGreg indicated that they\'re looking to evolve their business services investment and to reachout in a few weeks for more information.\nHe hinted that they\'re looking to get more specialised and focused'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '10/05/2022';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Greg Brown",
                }
            ]

            this.iconName3 = "standard:call"
            this.headingIconTextSlide3 = 'Call'
            this.headerTextSlide3 = 'Call';
            this.detailsTextSlide3 = 'Called Greg but left voice mail'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '23/04/2022';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Greg Brown", 
                }
            ]
        }
        else if(this.recordId=='a0C8a00000vSu8fEAC') {
            this.iconName = "standard:date_input"
            this.headingIconText = 'Meeting'
            this.headerText = 'Weekly Deal Update';
            this.detailsText = 'Meet with Tiago to provide update on the Mandate Execution. Tiago said he was happy with the progress and indicate that their corp dev team will provide additional due diligence document via the data room tomorrow.'
            this.userName = 'Mark Stanley';
            this.date = '08/08/2022';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiago Paiva",
                }
            ]

            this.iconName2 = "standard:email"
            this.headingIconTextSlide2 = 'Email'
            this.headerTextSlide2 = 'Due Diligence Documents';
            this.detailsTextSlide2 = 'FROM: lmurphy@cirruscapitals.com\nTO: jbutler@courtsquare.com, cbloise@courtsquare.com\nSubject: Due Diligence Documents\nHi Chris and Jon,\n\nWe will be meeting with TalkDesk team to find out if and when they will provide the due diligence documents that you requirest.\n\nIll keep you posted\n\nLauren Murphy\nPartner\nCirrus Capitals'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/08/2022';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christopher Bloise",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Jonathan Butler",
                }
            ]

            this.iconName3 = "standard:date_input"
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'New Thesis';
            this.detailsTextSlide3 = 'Carter said they\'ve recently purcahsed a Business Service company and they\'re looking at Call Center Add-Ons.\nCartner mentioned a company call TalkDesk that develops call center cloud software that he believes will disrupt the market by enhancing their offering'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '07/27/2022';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Carter Pennington", 
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "TalkDesk", 
                }
            ]
        }
        else if(this.recordId=='a0O8a00000nEwvgEAC') {
            this.iconName = 'standard:email'
            this.headingIconText = 'Email'
            this.headerText = 'Project Screens CIM';
            this.detailsText = 'Hi Jeremy,\nThanks for keeping us in mind for this deal. However, after reviewing the CIM we don’t think this is a good fit for us and we would like to pull out of this process.\n\nSeparately, we are actively seeking investments in the Energy sector especially Hydorpower, Solar, Wind and any companies focusing on the renewables space. Please let me know if there is something you have for us\n\nThanks\nGreg Brown'
            this.userName = 'Robert Lozano';
            this.date = '09/10/2023';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Greg Brown",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Screens",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Blackstone",
                }
            ]

            this.iconName2 = 'standard:date_input'
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'BPO Connect';
            this.detailsTextSlide2 = 'Spoke to Greg. He\'s recovered from a bad back which he injured while skiing. Greg mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Greg thinks there are good synergies with other BPO companies. Will connect again in a month.'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/05/2023';
            this.pillsSlide2 = [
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

            this.iconName3 = 'standard:date_input'
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Discuss PortCo Companies and BPO Space';
            this.detailsTextSlide3 = 'Had a productive call with the One Equity Partners team. The objective was two folds:\n\n• We discussed their two of their Portfolio companies\n• They provided an update on types of companies they’re looking for in the BPO Space\nThe team gave us an update on two of their portfolio companies.\n@ACI Worldwide is experiencing difficulties with new market entrances, not looking to sell for 2 years.\n@Ernest Health is seeing positive market response after strengthening their market offering, growth numbers have exceeded expectations. Thinking about kicking off formal sale process in 12 months, expecting to start looking for a seller within 6 months.\nWe then discussed that they\’re about to close out two companies, TLK and ResultsCX, and plan to merge them. They\’re already found some other interesting companies, @Fuze and @Polyzen, they think CX can be enhanced by technology automation.\nThe meeting ran over – most likely they will schedule a follow up next month'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '01/04/2023';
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
                }
            ]
        }/* else if(this.recordId=='0018a00002Lu1H3AAJ'){

        }*/

        
        else if(this.recordId=='a0C8a00000wTdj6EAC') {
            this.iconName = 'standard:date_input'
            this.headingIconText = 'Meeting'
            this.headerText = 'Preliminary Sell-Side Discussion with Brillio';
            this.detailsText = 'Face-to-face meeting held with Arjun Nair (Brillio\'s CFO) at Brillio\'s headquarters in India. Robert Lozano and Mark Stanley presented an overview of potential sell-side strategies. Open dialogue about market positioning';
            this.userName = 'Arjun Nair';
            this.date = '08/08/2022';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Brillio Technologies",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Project Eros",
                },
            ]

            this.iconName2 = 'standard:date_input'
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Sell-Side Valuation Clarifications';
            this.detailsTextSlide2 = 'Video call between Christine Wilkinson and Arjun Nair. Clarification regarding Brillio\'s tech assets and valuations was discussed';
            this.userNameSlide2 = 'Arjun Nair';
            this.dateSlide2 = '01/08/2022';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Brillio Technologies",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Project Eros",
                },
            ]

            this.iconName3 = 'standard:date_input'
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Negotiation Round with Brillio';
            this.detailsTextSlide3 = 'Richard Fisher and Mark Stanley met with Brillio\'s executive team in a face-to-face meeting. Terms of potential deals and key players in the acquisition were discussed';
            this.userNameSlide3 = 'Lakshmi Patel';
            this.dateSlide3 = '07/27/2023';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Brillio Technologies",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Project Eros",
                },
            ]

            this.iconName4 = 'standard:date_input'
            this.headingIconTextSlide4 = 'Meeting'
            this.headerTextSlide4 = 'Finalizing Sell-Side Terms';
            this.detailsTextSlide4 = 'Email correspondence between Michele Chandler and Arjun Nair. Confirmation of finalized terms and next steps. Agreement to proceed';
            this.userNameSlide4 = 'Arjun Nair';
            this.dateSlide4 = '07/27/2023';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Brillio Technologies",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Project Eros",
                },
            ]
        }

        else if(this.recordId=='a0C8a00000yVm6pEAC'){
            this.iconName = 'standard:date_input'
            this.headingIconText = 'Meeting'
            this.headerText = 'Introduction to Financial Restructuring Project with MediaKind';
            this.detailsText = 'Face-to-face meeting at MediaKind\'s Toronto office with their CFO, Alan Tremblay. Christine Wilkinson and Robert Lozano provided an outline of the restructuring process and its potential benefits'
            this.userName = 'Mark Stanley';
            this.date = '08/08/2022';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Alan Tremblay",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "MediaKind",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]

            this.iconName2 = 'standard:date_input'
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Reviewing MediaKind\'s Financials';
            this.detailsTextSlide2 = 'Video call spearheaded by Richard Fisher with Alan Tremblay to dive deep into MediaKind\'s financial strengths and areas of concern'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/08/2022';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Alan Tremblay",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "MediaKind",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]

            this.iconName3 = 'standard:date_input'
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Challenges & Opportunities in Restructuring';
            this.detailsTextSlide3 = 'Mark Stanley and Michele Chandler met face-to-face with MediaKind\'s financial team to discuss potential challenges and the opportunities that come with the restructuring'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '07/27/2022';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Jennifer Holmes",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "MediaKind",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]
        }

        else if(this.recordId=='a0C8a00000yVm6kEAC'){
            this.iconName = 'standard:date_input'
            this.headingIconText = 'Meeting'
            this.headerText = 'Kick-Off Meeting: USNR Diligence Project';
            this.detailsText = 'Robert Lozano and Mark Stanley held a face-to-face meeting at USNR\'s US headquarters with its COO, Stephen Black. The purpose, scope, and methodology of the diligence process were outlined.'
            this.userName = 'Mark Stanley';
            this.date = '08/08/2022';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Stephen Black",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "USNR",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]

            this.iconName2 = 'standard:date_input'
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Clarification on USNR\'s Operational Insights';
            this.detailsTextSlide2 = 'Video call where Christine Wilkinson and Richard Fisher sought clarity on certain operational facets of USNR to refine the diligence process'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/08/2022';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Stephen Black",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "USNR",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]

            this.iconName3 = 'standard:date_input'
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Presentation of Preliminary Diligence Findings';
            this.detailsTextSlide3 = 'Michele Chandler and Robert Lozano presented the initial findings of the diligence process in a face-to-face meeting, highlighting key insights and areas of interest'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '07/27/2022';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Stephen Black",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "USNR",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]
        }

        else if(this.recordId=='a0C8a00000yVm6uEAC'){
            this.iconName = 'standard:date_input'
            this.headingIconText = 'Meeting'
            this.headerText = 'Rosboro Audit Wrap-Up & Final Report';
            this.detailsText = 'Christine Wilkinson emailed Pierre Dubois and Emilie Leroux the finalized audit report, highlighting key findings and recommendations. A follow-up meeting was proposed to discuss the report in-depth'
            this.userName = 'Mark Stanley';
            this.date = '08/08/2022';
            this.pills = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Pierre Dubois",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Rosboro Company",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]

            this.iconName2 = 'standard:date_input'
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Rosboro Audit: Feedback & Recommendations Session';
            this.detailsTextSlide2 = 'Mark Stanley and Michele Chandler met with the executive team of Rosboro in a face-to-face meeting in Paris. They shared feedback on the financial practices observed and suggested improvements for more streamlined operations'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/08/2022';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Emilie Leroux",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Rosboro Company",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]

            this.iconName3 = 'standard:date_input'
            this.headingIconTextSlide3 = 'Meeting'
            this.headerTextSlide3 = 'Review of Rosboro\'s Financial Documents';
            this.detailsTextSlide3 = 'Richard Fisher led a video call with Pierre Dubois and his team to discuss the preliminary findings and gather more data for the audit, ensuring that all relevant financial documents were accessible'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '07/27/2022';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Pierre Dubois",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Blackstone",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Rosboro Company",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom47',
                    pillsLabel: "Project Eros",
                }
            ]
        }

        else {
            this.iconName = 'standard:call'
            this.headingIconText = 'Call'
            this.headerText = 'BPO Connect';
            this.detailsText = 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.'
            this.userName = 'Mark Stanley';
            this.date = '01/05/2023';
            this.pills = [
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

            this.iconName2 = 'standard:date_input'
            this.headingIconTextSlide2 = 'Meeting'
            this.headerTextSlide2 = 'Discuss PortCo Companies and BPO Space';
            this.detailsTextSlide2 = 'Had a productive call with the One Equity Partners team. The objective was two folds:\n\n• We discussed their two of their Portfolio companies\n• They provided an update on types of companies they’re looking for in the BPO Space\nThe team gave us an update on two of their portfolio companies.\n@ACI Worldwide is experiencing difficulties with new market entrances, not looking to sell for 2 years.\n@Ernest Health is seeing positive market response after strengthening their market offering, growth numbers have exceeded expectations. Thinking about kicking off formal sale process in 12 months, expecting to start looking for a seller within 6 months.\nWe then discussed that they\’re about to close out two companies, TLK and ResultsCX, and plan to merge them. They\’re already found some other interesting companies, @Fuze and @Polyzen, they think CX can be enhanced by technology automation.\nThe meeting ran over – most likely they will schedule a follow up next month'
            this.userNameSlide2 = 'Mark Stanley';
            this.dateSlide2 = '01/04/2023';
            this.pillsSlide2 = [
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

            this.iconName3 = 'standard:email'
            this.headingIconTextSlide3 = 'Email'
            this.headerTextSlide3 = 'Email: RE: Catching Up';
            this.detailsTextSlide3 = 'From: rfisher@cirruscapitals.com\nTo: moleary@oep.com\nGreat. Tomorrow at 1pm ET works well. Will send invite now.\nLook forward to connecting.\nPartner\nCirrus Capitals\nO: 310.228.9579 |M: 650.464.0793\nrfisher@cirruscapitals.com mailto:rfisher@cirruscapitals.com | www.cirruscapitals.com\nFrom: Matthew O\'Leary [mailto:moleary@oep.com]\nSent: Tuesday, October 31, 2017 12:55 PM\nTo: Fisher, Richard rfisher@cirruscapitals.com\nSubject: RE: Catching Up\nHi Richard, good to hear from you. I am free tomorrow before 130pm ET or Thursday afternoon ET. Let me know if any of these times work for you. Look forward to catching up.\n\nRegards,\nMatt'
            this.userNameSlide3 = 'Mark Stanley';
            this.dateSlide3 = '12/05/2022';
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
                }
            ]
        }

        if(this.recordId=='0018a000027BI6NAAW' || this.recordId=='a0C8a00000vStiYEAS') {
            this.isBrillio=true;
            this.isdefault=false;
        }
        else if(this.recordId=='0018a000026cSEAAA2' || this.recordId=='0018a000026cafOAAQ') {
            this.isBrillio=true;
            this.isdefault=false;
        }
        else {
            this.isdefault=true;
        }

     }

     @api
     openModal_carosal(id) {
        this.isModalOpenview = true;
        if(this.recordId=='0018a000027BI6NAAW' || this.recordId=='a0C8a00000vStiYEAS') {
            this.isBrillio=true;
            this.isdefault=false;
        }
        else if(this.recordId=='0018a000026cSEAAA2' || this.recordId=='0018a000026cafOAAQ') {
            this.isBrillio=true;
            this.isdefault=false;
        }
        else {
            this.isdefault=true;
        }
     }


     @api openModal1(){
        this.isModalOpenview = true;
        if(this.recordID=='0038a0000381WLJAA2') {
                this.isTiago=true;
                this.isdefault=false;
                // this.topHeadingText = 'Meeting'
                // this.HeaderText='Growth DiscussionsInitial Meeting';
                // this.Notes='Mr. Brown indicates a new competitor, Fuze, is providing some challenges to their future growth. He indicates that Fuze has new technology that could disrupt the market. \nWe mention a deal we closed with Serenova (Project Eros), where we advised a similar sector TalkDesk., we mentioned Great Hill Partners. bought the asset and were now looking for potential add-ons in this space. \nMr. Brown said he was interested in keeping up to date on anything we saw as interesting in this space. He isn’t looking to sell the business for at least another 12 months.';
                // this.assignTo='';
                // this.pill1='Fuze';
                // this.pill2='TalkDesk';
                // this.pill3='Serenova';
                // this.pill4='Great Hill Partners';
                // this.pill5='Project Eros';
                // this.ispill2 = true;
                // this.ispill3 = true;
                // this.ispill4 = true;
                // this.ispill5 = true;
                // this.Date='04/04/2022';
                //this.ispill4=false;
        } 
        else if(this.recordID=='0018a000027BI6NAAW' || this.recordId=='a0C8a00000vStiYEAS') {
            this.isBrillio=true;
            this.isdefault=false;
        } 
        else if(this.recordId=='0018a000026cSEAAA2' || this.recordId=='0018a000026cafOAAQ') {
            this.isBrillio=true;
            this.isdefault=false;
        }
        else {
            this.isdefault=true;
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
        this.prevdisableButton = true;
        this.currentindex = 0;
       
         /* for caousel reset*/  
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