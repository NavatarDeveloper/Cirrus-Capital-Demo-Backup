import { LightningElement, track, api, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { publish, MessageContext } from "lightning/messageService";
import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";


export default class Security_insight_HF extends NavigationMixin(LightningElement) {
    @track hasRendered = true;

    @track data = [];
    @track data3 = [];
    @track data_company = [];
    @track data_people = [];
    @track data_Deal = [];
    @track data_theme = [];
    @track data_clip = [];
    addDisableexter = true;

    @api recordId;
    @wire(MessageContext)
    messageContext;
    publishEvent(actionName) {
        const messaage = {
            quickActionName: actionName
          };
          //4. Publishing the message 

          publish(this.messageContext, ICON_CHANNEL, messaage);

    }

    valueinterexter = 'funds_PrivateEquity';
    valueInstitution = 'myFunds';
    value = 'Firms';
    companyData = true;
    peopleData = false;
    dealsData = false;
    themesData = false;
    clipsData = false;
    openModal = false;
    isViewAllPopupOpen=false;    
    fundsData = false;
    isDealHeading = true;
    isFundSourceTab = false;
    isWithoutTab = false;
    isAddDealIcon_Company = true;
    isAddDealIcon_firm = true;
    isAddDealIcon_Institution = true;
    isAddDealIcon_Institution_n = true;
    isAddDealIcon_Lender = true;
    isAddDealIcon_Advisor = true;
    isAddDealIcon_PrivateEquity = true;
    isInstitutionRecord = false;
    isMyFunds = true;
    isCoInvestiment = false;
    isFundCoInvestmentBtn = false;
    isFundCoInvestmentBtnCirrusLP = false;
    isFundTabPopup = true;
    isSourcedTabPopup = false;
    isHulian=false;
    NoCenterMsg='No Deals'
    data_company = [];
    Filtervalue = [];
    isAdvisorTable = false;
    isIntraction = false;
    isIntractionCard = true;
    isPrimerBroker1 = false;
    isAllRecordTypeVisbileTable = false;
    isDealHeadingextra = false;
    isTransactions = false;
    isFundraising = true;

    
/* for interaction cards subject popup end */    
    connectedCallback(){

        //START This needs to deleted from HF - 22-04-2024
        if(this.recordId == '0018c00002TNXjcAAH'){
            this.isAddDealIcon_Company = false;
        }
        //End This needs to deleted from HF - 22-04-2024

        /*else if(this.recordId == '0015C00000rUNsxQAG'){
            this.fundsData = true;
        }*/

        
        //This is HF - Tagged Section
        else if (this.recordId == 'a1Y8c00000FfQuOEAV') {
            this.isIntractionCard=true;
            this.isAllRecordTypeVisbileTable = false;
            this.data_company = [                
                { entityType: 'American Century Investments', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Sculptor Capital Management', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Morgan Stanley', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Hollow Brook Wealth Management', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Credit Suisse', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
                { entityType: 'Brookfield Oaktree Holdings', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];

            //data table : Contacts (33)0
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint', role: 'Chief Financial Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'd.gross@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Deaton', role: 'Chief Executive Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Nessler', role: 'Chairman', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert King', role: 'Head of Product Engineering', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
            ];

            this.data = [
            ];

            this.data_Deal = [
                {entityType: 'Diamondback Energy Inc.', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
                {entityType: 'WarnerMedia Holdings Inc.', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
                {entityType: 'Petroleos Mexicanos', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
                {entityType: 'MGM Resorts Intl', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
                {entityType: 'Viacom Inc.', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com'},
                {entityType: 'Ford Mtr Co', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
                {entityType: 'First Energy Corp', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
            ];
            this.data_people = [
                { entityType: 'Lindsay McCracken', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com' },
                { entityType: 'Srini Chennuri', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com' },
                { entityType: 'Darren Wilson', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Ryan Patrick', entityTypeUrl: 'www.google.com', tier: '5', tierUrl: 'www.google.com' },
            ];


            this.data_theme = [
                // {entityType: 'ESG – Energy', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'www.google.com'},
                // {entityType: 'Senture – Early Look', entityTypeUrl: 'www.google.com'}
            ];

            this.data_clip = [
                // {entityType: 'Senture - Advisor Intelligence', entityTypeUrl: 'www.google.com', briefType: 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.'},
                // {entityType: 'Senture - Competitor Summary', entityTypeUrl: 'www.google.com', briefType: 'Details notes about Senture\'s competitors'},
                // {entityType: 'Senture - M&A Synergies', entityTypeUrl: 'www.google.com', briefType: 'M&A Market analysis covering opperational, market, talent, and cost synergies.'},
                // {entityType: 'PortCo Intel - Senture', entityTypeUrl: 'www.google.com', briefType: 'PortCo insights about Senture'},
                // {entityType: 'Expert & Consultants - Senture', entityTypeUrl: 'www.google.com', briefType: 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting'},
            ];

            this.transactionsData = [
                {date:'05/06/2024',sellerType:'Goldman Sachs Group', sellerUrl:'www.google.com', salespersonType:'Lindsay McCracken', salespersonUrl:'www.google.com', typeType:'Buy', quantityType:'100000', amountType:'$25.00', transactionAmount:'$2,500,000.00'},
                {date:'05/05/2024',sellerType:'Goldman Sachs Group', sellerUrl:'www.google.com', salespersonType:'Lindsay McCracken', salespersonUrl:'www.google.com', typeType:'Buy', quantityType:'35000', amountType:'$44.35', transactionAmount:'$1,552,250.00'},
                {date:'05/04/2024',sellerType:'Morgan Stanley', sellerUrl:'www.google.com', salespersonType:'Jeff Swartz', salespersonUrl:'www.google.com', typeType:'Buy', quantityType:'19000', amountType:'$120.00', transactionAmount:'$2,280,000.00'},
                {date:'05/01/2024',sellerType:'Goldman Sachs Group', sellerUrl:'www.google.com', salespersonType:'Lindsay McCracken', salespersonUrl:'www.google.com', typeType:'Buy', quantityType:'250000', amountType:'$20.00', transactionAmount:'$5,000,000.00'},
                {date:'05/12/2024',sellerType:'Goldman Sachs Group', sellerUrl:'www.google.com', salespersonType:'John Pappano', salespersonUrl:'www.google.com', typeType:'Buy', quantityType:'45500', amountType:'$10.00', transactionAmount:'$455,000.00'},
                {date:'05/13/2024',sellerType:'Goldman Sachs Group', sellerUrl:'www.google.com', salespersonType:'John Pappano', salespersonUrl:'www.google.com', typeType:'Buy', quantityType:'2300', amountType:'$25.00', transactionAmount:'$57,500.00'},
                {date:'05/14/2024',sellerType:'Morgan Stanley', sellerUrl:'www.google.com', salespersonType:'Sidney Felter', salespersonUrl:'www.google.com', typeType:'Buy', quantityType:'19000', amountType:'$44.35', transactionAmount:'$842,650.00'},
            ]


          

        }

        //This is HF - Tagged Section
        else if (this.recordId == 'a1Y8c00000EcDQSEA3') {
            this.data_company = [                
                { entityType: 'Allianz', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c0000340jL6AAI/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'Goldman Sachs', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c000031nka7AAA/view', tier: '5', tierUrl: 'www.google.com' },
                { entityType: 'TIAA', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com' },
                { entityType: 'Barclays', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
                { entityType: 'Dartmouth College Endowment', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'California State Teachers’ Retirement System', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            ];  
            
            this.data_Deal = [
                {entityType: 'SPCRED AA CLO', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Cirrus Fund IV', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Cirrus Fund III', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'JPCRED AAA CLO', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
                {entityType: 'ASPN BBB CLO', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},

            ];

            this.data_theme = [
                {entityType: 'Renewables Energy', entityTypeUrl: 'www.google.com'},
                {entityType: 'Top AAA Credit Products', entityTypeUrl: 'www.google.com'},
                
    
            ];

            this.fundraisingData = [
                {titleType: 'New Jersey Health Care Employers Pension Plan-BCRED AAA CLO', investor:'New Jersey Health Care Employers Pension Plan',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Initial Q&A',likelyamount:'50',  expectedDate: '11/12/2022', noteUrl: "www.google.com", Notes:'Had a meeting with Harry and Ralph. Their focus is on direct real estate investments. Ralph just joined the firm a couple of months back. Harry mentioned that their plan for this year is to invest about $100 million with us. They want to diversify these investments across multiple real estate types. Based on our conversation we discussed BCRED AAA CLO as well as the commercial space at 196-206 Union Street. Both these are investments that fit within their criteria. We also discussed how we could help them create a portfolio basket for this year. As a follow up we will be sending them ppms for these investments as well as set up a meeting next month to go over our strategy',  detailedNotes:'', nextStep:'',},

                {titleType: 'Matthew Levine-BCRED AAA CLO', investor:'Matthew Levine',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Data Room Access',likelyamount:'50',  expectedDate: '11/12/2022', noteUrl: "www.google.com", Notes:'Meeting with John Stamos, Greg Jones & Garrett Smith. The meeting concluded on a positive note, with both parties expressing interest in moving forward with the due diligence process. The investor was provided with comprehensive information to support their decision-making, and further communication is scheduled to ensure all queries are addressed', detailedNotes:'', nextStep:'' },

                {titleType: 'West Palm Beach Police Pension Fund-BCRED AAA CLO ', investor:'West Palm Beach Police Pension Fund',investorUrl:'www.google.com',titleUrl:'google.com', status: 'NDA Signed',likelyamount:'50',  expectedDate: '08/15/2023', noteUrl: "www.google.com", Notes:'Met with Julia and her team. They discussed their short-term and long-term investment goals, emphasizing the desire to diversify their portfolio and maximize returns. We presented our portfolio of opportunities we currently have in the market, including Grove Park', detailedNotes:'', nextStep:''},

                {titleType: 'Allianz-BCRED AAA CLO ', investor:'Allianz',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Initial Q&A',likelyamount:'40',  expectedDate: '08/15/2023', noteUrl: "www.google.com", Notes:'Held a Q&A session with Allianz to discuss the potential of BCRED AAA CLO. Emphasized the strategic location and development plans. Agreed to provide additional financial projections and ESG impact reports. Planning a site visit to further engagement.', detailedNotes:'', nextStep:''},

                {titleType: 'Allianz-BCRED AAA CLO ', investor:'Allianz',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Declined',likelyamount:'40',  expectedDate: '12/28/2022', noteUrl: "www.google.com", Notes:'Allianz passed on BCRED AAA CLO as they have already committed to a competing property. The decision was influenced by the desire to mitigate key person risks associated with new ventures.', detailedNotes:'', nextStep:''},

                {titleType: 'I.A.T.S.E. Local No. 33 Pension Trust Fund-BCRED AAA CLO ', investor:'I.A.T.S.E. Local No. 33 Pension Trust Fund',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Prospect',likelyamount:'40',  expectedDate: '07/04/2023', noteUrl: "www.google.com", Notes:'Call with Tom Kaplan to discuss their interest real estate investments. Tom told us that their plan for this year is to invest about $6 million with us for BCRED AAA CLO. There are interested in looking at additional investments also', detailedNotes:'', nextStep:''},

                {titleType: 'Philadelphia Board of Pensions and Retirement-BCRED AAA CLO', investor:'Philadelphia Board of Pensions and Retirement',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Negotiating',likelyamount:'30',  expectedDate: '06/18/2023', noteUrl: "www.google.com", Notes:'Detailed discussion on the investor\s current property portfolio, including types of properties, locations, and performance. They are likely to proceed with this investment', detailedNotes:'', nextStep:''},

                {titleType: 'New Jersey Health Care Employers Pension Plan-BCRED AAA CLO', investor:'New Jersey Health Care Employers Pension Plan',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Initial Q&A',likelyamount:'100',  expectedDate: '06/12/2023', noteUrl: "www.google.com", Notes:'Co-signed agreement received', detailedNotes:'', nextStep:'' },

                {titleType: 'Pennsylvania Public School Employees Retirement System-BCRED AAA CLO', investor:'Pennsylvania Public School Employees Retirement',investorUrl:'www.google.com',titleUrl:'google.com', status: 'NDA Signed',likelyamount:'20',  expectedDate: '07/04/2023', noteUrl: "www.google.com", Notes:'NDA reviewed and signed, preparing PPM', detailedNotes:'', nextStep:''},

               
                
            ]



        }

        if(this.recordId=='a1Y8c00000EcDQTEA3') {
            this.data_company = [
                {entityType: 'Cambridge Associates', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002clcS4AAI/view', tier: '8', tierUrl: 'www.google.com'},
                {entityType: 'California State Teachers\' Retirement System', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002dRdeQAAS/view', tier: '4', tierUrl: 'www.google.com'},
                {entityType: 'Dartmouth College Endowment', entityTypeUrl: 'www.google.com', tier: '4', tierUrl: 'www.google.com'},
                {entityType: 'Maryland State Retirement and Pension Fund', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Lehigh University Endowment', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Kentucky Public Pension Authority', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'New Mexico State Investment Council', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
                {entityType: 'Mercer Consulting', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
            ];
            this.data_people = [
                {entityType: 'Tiffany Black', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t00004A7Kc8AAF/view', tier: '4', tierUrl: 'www.google.com'},
                {entityType: 'Margot Wirth', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Contact/0033t000048tdppAAA/view', tier: '4', tierUrl: 'www.google.com'},
                {entityType: 'John Stones', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com'},
                {entityType: 'Maggie Smalls', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
            ];
            this.data_Deal = [

            ];
            this.data_theme = [
                {entityType: 'Investor Committee Meeting Q1 2024', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Theme__c/a0p3t00000gnnvzAAA/view'},
                {entityType: 'ESG - Energy', entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Theme__c/a0p3t00000VlvRnAAJ/view'},
                
    
            ];
            this.data_clip = [];

            this.fundraisingData = [
                {titleType: 'Cirrus IR Fund IV - Calstrs', investor:'Calstrs',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Data Room Access',likelyamount:'50',  expectedDate: '11/12/2022', noteUrl: "www.google.com", Notes:'Data Room access provided and follow up meeting will be scheduled for next week',  detailedNotes:'', nextStep:'',},

                {titleType: 'Cirrus IR Fund IV - Dartmouth College Endowment', investor:'Dartmouth College Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Sent PPM',likelyamount:'50',  expectedDate: '11/12/2022', noteUrl: "www.google.com", Notes:'PPM sent but no response, will follow up in two days', detailedNotes:'', nextStep:'' },

                {titleType: 'Cirrus IR Fund IV - Kentucky Public Pensions Authority', investor:'Kentucky Public Pensions Authority',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Sent PPM',likelyamount:'50',  expectedDate: '08/15/2023', noteUrl: "www.google.com", Notes:'Meeting setup for Wednesday', detailedNotes:'', nextStep:''},

                {titleType: 'Cirrus IR Fund IV - Los Angeles City Employees\' Retirement System', investor:'Los Angeles City Employees\' Retirement System',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Data Room Access',likelyamount:'40',  expectedDate: '08/15/2023', noteUrl: "www.google.com", Notes:'Data room access provided, monitoring access', detailedNotes:'', nextStep:''},

                {titleType: 'Cirrus IR Fund IV - Oklahoma State Regents for Higher Education Endowment', investor:'Oklahoma State Regents for Higher Education Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Data Room Access',likelyamount:'40',  expectedDate: '12/28/2022', noteUrl: "www.google.com", Notes:'Additional Data Room Access requested, processing now', detailedNotes:'', nextStep:''},

                {titleType: 'Cirrus IR Fund IV - Lehigh University Endowment', investor:'Lehigh University Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Committed',likelyamount:'40',  expectedDate: '07/04/2023', noteUrl: "www.google.com", Notes:'Commitment finalised of $40 million', detailedNotes:'', nextStep:''},

                {titleType: 'Cirrus IR Fund IV - New Mexico State Investment Council', investor:'New Mexico State Investment Council',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Committed',likelyamount:'30',  expectedDate: '06/18/2023', noteUrl: "www.google.com", Notes:'Agreement signed', detailedNotes:'', nextStep:''},

                {titleType: 'Cirrus IR Fund IV - El Paso Firemen & Policemen\'s Pension Fund', investor:'El Paso Firemen & Policemen\'s Pension Fund',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Committed',likelyamount:'100',  expectedDate: '06/12/2023', noteUrl: "www.google.com", Notes:'Co-signed agreement received', detailedNotes:'', nextStep:'' },

                {titleType: 'Cirrus IR Fund IV - Rollins College Endowment', investor:'Rollins College Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'NDA Signed',likelyamount:'20',  expectedDate: '07/04/2023', noteUrl: "www.google.com", Notes:'NDA reviewed and signed, preparing PPM', detailedNotes:'', nextStep:''},

                {titleType: 'Cirrus IR Fund IV - Samford University Endowment', investor:'Samford University Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'NDA Signed',likelyamount:'90',  expectedDate: '01/24/2023', noteUrl: "www.google.com", Notes:'PPM will be sent tomorrow', detailedNotes:'', nextStep:'' },

                {titleType: 'Cirrus IR Fund IV - Southern Methodist University Endowment', investor:'Southern Methodist University Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Negotiating',likelyamount:'50',  expectedDate: '11/12/2022', noteUrl: "www.google.com", Notes:'Meeting scheduled for Monday', detailedNotes:'', nextStep:'' },

                {titleType: 'Cirrus IR Fund IV - Texas Tech University System Endowment', investor:'Texas Tech University System Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'NDA Signed',likelyamount:'20',  expectedDate: '07/30/2023', noteUrl: "www.google.com", Notes:'NDA reviewed and signed, preparing PPM', detailedNotes:'', nextStep:'' },

                {titleType: 'Cirrus IR Fund IV - University of Pittsburgh Endowment', investor:'University of Pittsburgh Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'NDA Signed',likelyamount:'30',  expectedDate: '06/18/2023', noteUrl: "www.google.com", Notes:'NDA reviewed and signed, preparing PPM', detailedNotes:'', nextStep:'' },

                {titleType: 'Cirrus IR Fund IV - Employees Retirement System of Texas', investor:'Employees Retirement System of Texas',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Committed',likelyamount:'40',  expectedDate: '01/24/2023', noteUrl: "www.google.com", Notes:'Co-signed agreement received', detailedNotes:'', nextStep:'' },

                {titleType: 'Cirrus IR Fund IV - Old Dominion University Endowment', investor:'Old Dominion University Endowment',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Committed',likelyamount:'10',  expectedDate: '06/18/2023', noteUrl: "www.google.com", Notes:'Co-signed agreement received', detailedNotes:'', nextStep:''  },

                {titleType: 'Cirrus IR Fund IV - Nevada System of Higher Education Endowment', investor:'Nevada System of Higher Education Endowmentm',investorUrl:'www.google.com',titleUrl:'google.com', status: 'Committed',likelyamount:'30',  expectedDate: '07/30/2023', Notes:'', detailedNotes:'', nextStep:'' },
                
            ]
        }
        
              

        //This is HF - Tagged Section
        else if (this.recordId == 'a1Y8c00000G6HvzEAF') {
            this.isIntractionCard=true;
            this.isAllRecordTypeVisbileTable = false;
            this.data_company = [                
                { entityType: 'Houlihan Lokey', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KHLpBAAX/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'William Blair & Company', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c00002KH2zhAAD/view', tier: '1', tierUrl: 'www.google.com' },
            ];

            //data table : Contacts (33)0
            this.data3 = [
                { dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Brian Wint', role: 'Chief Financial Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'd.gross@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Christopher Deaton', role: 'Chief Executive Officer', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'j.tippett@tlkgroup.com', eamil: '1', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Michael Nessler', role: 'Chairman', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '4', },
                { downloadIcon: 'utility:download', dynamicIcon: 'utility:people', ContactsReferencesUrl: 'www.google.com', ContactsReferences: 'Robert King', role: 'Head of Product Engineering', dealUrl: 'www.google.com', deal: '0', MeetingsCallsUrl: 'www.google.com', MeetingsCalls: '0', eamilUrl: 'b.steele@tlkgroup.com', eamil: '1', },
            ];

            this.data = [
            ];

            this.data_Deal = [
            ];
            this.data_people = [
                { entityType: 'Chris Powers', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c00002noffhAAA/view', tier: '2', tierUrl: 'www.google.com' },
                { entityType: 'Maggie Almeda', entityTypeUrl: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Contact/0038c00002x8KlsAAE/view', tier: '1', tierUrl: 'www.google.com' },
            ];

            this.data_theme = [
                {entityType: 'ESG – Energy', entityTypeUrl: 'www.google.com'},
                {entityType: 'Payroll & Benefits Deals - $25 to $100mn', entityTypeUrl: 'www.google.com'},
                {entityType: 'Senture – Early Look', entityTypeUrl: 'www.google.com'}
            ];

            this.data_clip = [
                {entityType: 'Senture - Advisor Intelligence', entityTypeUrl: 'www.google.com', briefType: 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.'},
                {entityType: 'Senture - Competitor Summary', entityTypeUrl: 'www.google.com', briefType: 'Details notes about Senture\'s competitors'},
                {entityType: 'Senture - M&A Synergies', entityTypeUrl: 'www.google.com', briefType: 'M&A Market analysis covering opperational, market, talent, and cost synergies.'},
                {entityType: 'PortCo Intel - Senture', entityTypeUrl: 'www.google.com', briefType: 'PortCo insights about Senture'},
                {entityType: 'Expert & Consultants - Senture', entityTypeUrl: 'www.google.com', briefType: 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting'},
            ];
        }

        
        

        
    
        

    }
  
    chckBoxshow(){
        this.chckBoxdel = false;
        this.cancelRemove = true;
        this.addDisableexter = false;
        this.selectedColumnextr = this.columnsexternonedit;
        
    }

    hidechecketr(){
        this.chckBoxdel = true;
        this.cancelRemove = false;
        this.addDisableexter = true;
        this.selectedColumnextr = this.columnsexter;
    }
   
    //Quick Note
    open_quickNoteModal() {
        this.openModal = true;
    }
    close_quickNoteModal() {
        this.openModal = false;
    }

    showHideNotification(event){
        const element = this.template.querySelector('[data-id="showHideToggle_Id"]');
        element.classList.toggle('slds-hide');
    }

    openFilterDiv(event){
        this.template.querySelector(".filterDiv").classList.toggle('show_hide');
    }
    closeFilter(event){
        this.template.querySelector(".filterDiv").classList.remove('show_hide');
    }
    
    get options() {
        return [
            { label: 'Firms', value: 'Firms'},
            { label: 'People', value: 'People' },
            { label: 'Products', value: 'Products' },
            { label: 'Themes', value: 'Themes' },
            { label: 'Clips', value: 'Clips' },
        ];        
    }

    get options_ins() {
        return [
            { label: 'Firms', value: 'Firms'},
            { label: 'People', value: 'People' },
            { label: 'Funds', value: 'Funds' },
            { label: 'Themes', value: 'Themes' },
            { label: 'Clips', value: 'Clips' },
        ];        
    }
    

    handleReferenced(event){

        this.value = event.detail.value;
        if(this.value=='Firms')
        {
            this.companyData = true;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='People'){
            this.companyData = false;
            this.peopleData = true;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='Products'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = true;
            this.themesData = false;
            this.clipsData = false;
        }
    
        else if(this.value=='Themes'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = true;
            this.clipsData = false;
        }
        else if(this.value=='Clips'){
            this.companyData = false;
            this.peopleData = false;
            this.dealsData = false;
            this.themesData = false;
            this.clipsData = true;
        }

    }

    handleReferenced_ins(event){

        this.value = event.detail.value;
        if(this.value=='Firms')
        {
            this.companyData = true;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='People'){
            this.companyData = false;
            this.peopleData = true;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = false;
        }
        else if(this.value=='Funds'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = true;
            this.themesData = false;
            this.clipsData = false;
        }
    
        else if(this.value=='Themes'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = true;
            this.clipsData = false;
        }
        else if(this.value=='Clips'){
            this.companyData = false;
            this.peopleData = false;
            this.fundsData = false;
            this.themesData = false;
            this.clipsData = true;
        }

    }

    

    column_company = [
        { label: 'Firms', fieldName: 'entityTypeUrl', type: 'url',  hideDefaultActions: true, 
        typeAttributes: {
            label: {
                fieldName: 'entityType', 
            }, 
            target: '_self', 
            tooltip: {
                fieldName: 'entityType'
            }}
        },

        {
            label: 'Times Referenced',iconName:'utility:number_input',
            type: 'button',
            initialWidth: 100,
            typeAttributes: {
                label: {fieldName: 'tier'},
                variant: 'base',
                name:'tier',
                tooltip: {fieldName: 'tier'}
            },
            cellAttributes: { alignment: 'center'}
        }
    ];

    handleRowActionsRedirect(event){
        console.log('Row Name', event.detail.row.entityType)
        if (event.detail.row.entityType == 'ESG – Energy'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rmmsAAA',
                    actionName: 'view'
                }
            });
        } else if (event.detail.row.entityType == 'Payroll & Benefits Deals - $25 to $100mn'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rkt5AAA',
                    actionName: 'view'
                }
            });
        } else if (event.detail.row.entityType == 'Senture – Early Look'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007rl23AAA',
                    actionName: 'view'
                }
            });
        }
    }

 

    handleRowActions(event) {
        // console.log('event.detail.action.tier', event.detail.action.tier)
        if(event.detail.action.name === 'tier') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
                    timeRefname:event.detail.row.entityType,
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            });
            /*.then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });*/ 
        }
        else if(event.detail.action.name==='people') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            });
            /*.then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });*/ 
        }
        else if(event.detail.action.name==='deal') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreen",
                attributes: {
                    propertyValue: "100",
                    recordId:this.recordId,
                    interaction:false,
                    timeRef:true,
                }
            };
        
            var encodedCompDef = btoa(JSON.stringify(compDefinition));
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                attributes: {
                    url: '/one/one.app#' + encodedCompDef
                }
            });
            /*.then(generatedUrl => {
                window.open(generatedUrl,  "_blank");
            });*/
        }

        if(event.detail.action.name==='clipName') {
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_clips(this.recordId);
        }
        
    }
    
   
    /* change phase 2*/
    handlePillsClick(){
        const objChild = this.template.querySelector('c-all-Interaction-Pop');
        objChild.openModal2('All Interactions With Name of Company');
    }

    


   
    column_people = [
        { label: 'People', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100, fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'people', tooltip: {fieldName: 'tier'}} },
        
    ];

   
    column_Deal = [
        { label: 'Products', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
    ];


    //data table : Fund
    data_fund = [
        {entityType: 'Project Cue', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'}, 
        {entityType: 'Project Barca', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', tier: '7', tierUrl: 'www.google.com'},
    ];
    column_fund = [
        { label: 'Funds', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
    ];

    data_theme = [
        {entityType: 'Project Cue', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com'}, 
        {entityType: 'Project Barca', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com'},
        {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com'},
        {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com'},
        {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com'},
        {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com'},
        {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com'},
    ];
    column_theme = [
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'button', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'theme', target: '_blank', tooltip: {fieldName: 'entityType'}}},
    ];

    data_clip = [
        {entityType: 'Project Cue', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'}, 
        {entityType: 'Project Barca', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Nexus', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Project Alpha', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Dorwart', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Rhiel Madsen', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Jaxson Press', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Martin Curtis', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Kaiya Saris', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Cooper Bator', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Davis Botosh', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Zain Workman', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
        {entityType: 'Justin Culhane', entityTypeUrl: 'www.google.com', briefType: 'Brief Summary'},
    ];
    column_clip = [
        { label: 'Clips', fieldName: 'entityTypeUrl', type: 'button', initialWidth:200, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, name: 'clipName', target: '_blank', variant: 'base', tooltip: {fieldName: 'entityType'}}},
        { label: 'Summary', fieldName: 'briefType',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'briefType' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'briefType' }, title: { fieldName: 'briefType' }},cellAttributes:{ class: 'text-black'}},
    ];

    column_transactions = [
        { label: 'Date', fieldName: 'date', type: 'text',initialWidth: 95, hideDefaultActions: true, sortable: false},
        { label: 'Seller', fieldName: 'sellerUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'sellerType', }, target: '_self', tooltip: {fieldName: 'sellerType'}}},
        { label: 'Salesperson', fieldName: 'salespersonUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'salespersonType', }, target: '_self', tooltip: {fieldName: 'salespersonType'}}},
        { label: 'Type', fieldName: 'typeType', type: 'text', initialWidth: 95, hideDefaultActions: true, sortable: false},
        { label: 'Quantity', fieldName: 'quantityType', type: 'text', initialWidth: 95, hideDefaultActions: true, sortable: false},
        { label: 'Amount', fieldName: 'amountType', type: 'text', initialWidth: 95, hideDefaultActions: true, sortable: false},
        { label: 'Transaction Amount', fieldName: 'transactionAmount', type: 'text', hideDefaultActions: true, sortable: false}
    ]

    column_fundraising = [
        {label:'', hideDefaultActions: true, fixedWidth:32},

        { label: 'Fundraising  Name', initialWidth:140, fieldName: 'titleUrl', type: 'url', typeAttributes:{label: {fieldName: 'titleType', }, target: '_blank', tooltip: {fieldName: 'titleType'}}, hideDefaultActions: true,  sortable: false},

        { label: 'Investor', fieldName: 'investorUrl', type: 'url', typeAttributes:{label: {fieldName: 'investor', }, target: '_blank', tooltip: {fieldName: 'investor'}}, hideDefaultActions: true,  sortable: false},

        { label: 'Stage', fieldName: 'status', initialWidth:150, type: 'text', hideDefaultActions: true, editable: true, sortable: false},
        
        { label: 'Likely Amount', fieldName: 'likelyamount',initialWidth:100, type: 'text', hideDefaultActions: true, editable: true, sortable: false},

        { label: 'Expected Date',initialWidth:130, fieldName: 'expectedDate', type: 'text', hideDefaultActions: true, editable: true, sortable: false},

        { label: 'Summary Notes', fieldName: 'noteUrl', type: 'url', hideDefaultActions: true, editable: true, sortable: false, typeAttributes:{label: {fieldName: 'Notes'}, tooltip: {fieldName: 'Notes'}}},
    ]

    

    
    columns3 = [
        {type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'downloadIcon'}, variant: 'base',name:'download', title: 'Add Contact'}},

        { type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}},
        // { label: 'Name', fieldName: 'ContactsReferences', type: 'button',hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', },variant: 'base',name:'connections',iconName: { fieldName: 'dynamicIcon'}, tooltip: {fieldName: 'ContactsReferences'}}},
        
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_self', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Title', fieldName: 'roleUrl', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Deals',iconName:'utility:user_role', initialWidth: 60, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 60, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },
        
        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];
    
    columns = [
        { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},

        { label: 'Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Highest Stage', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
   ];
   
   data_myFund = [
    {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', investment: '100000', date: '4/13/2022'},
];

columns_myFund = [
    { label: 'Fundraisings Name', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},

    { label: 'Status', fieldName: 'status',type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Investment Amount', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
];

data_coinsvestment = [
    {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', investment: '100000', date: '4/13/2022'},
];

columns_coinsvestment = [
    { label: 'Company', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},

    { label: 'Status', fieldName: 'status',initialWidth: 135,type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Investment Amount', fieldName: 'investment', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'investment' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'investment' }, title: { fieldName: 'investment' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
];

   handleContactRow(event){
    if(event.detail.action.name==='deal') {
        // const objChild = this.template.querySelector('c-contact-Deallist-Popup');
        // objChild.openModal();
        var compDefinition = {
            componentDef: "c:contactDeallistPopup",
            attributes: {
                propertyValue: "100",
                recordId: this.recordId
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        }); */



    }
    else if(event.detail.action.name==='call'){
        // const objChild = this.template.querySelector('c-view-All-Popup-Screen');
        // objChild.openModal('Meetings and Calls With Madelyn Passaquindici');
        var compDefinition = {
            componentDef: "c:viewMeetingPopUp",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                interaction:false,
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/ 
    }
    else if(event.detail.action.name==='email'){
        // const objChild = this.template.querySelector('c-view-All');
        // objChild.openModal('Emails With Madelyn Passaquindici');
        var compDefinition = {
            componentDef: "c:viewAll",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                timeRefname: event.detail.row.ContactsReferences
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/
    }
    else if(event.detail.action.name==='download'){
        // const objChild = this.template.querySelector('c-new-Contact-Popup');
        // objChild.openModal();
        this.publishEvent('Account.New_Contact');  
    }
    else if(event.detail.action.name==='connections'){
        // const objChild = this.template.querySelector('c-connections-Popup');
        // objChild.openModal();
        var compDefinition = {
            componentDef: "c:connectionsPopup",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                timeRefname: event.detail.row.ContactsReferences
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/
    }
    

   }

   handleRedirect(){
    this[NavigationMixin.Navigate]({
        type: 'standard__recordPage',
        attributes: {
            recordId: recordId, // pass the record id here.
            actionName: 'edit',
        },
    });    
    }

    handleNewContact(){
        // this[NavigationMixin.Navigate]({             
        //     type: 'standard__objectPage',            
        //     attributes: {                
        //         objectApiName: 'Contact',                
        //         actionName: 'new'}
        //     });    
        this.publishEvent('Account.New_Contact');  
        };   
    
        handleNewDeal_comp(){
        // this[NavigationMixin.Navigate]({            
        //     type: 'standard__objectPage',            
        //     attributes: {                
        //         objectApiName: 'navpeII__Pipeline__c',                
        //         actionName: 'new'}
        //     });
        this.publishEvent('Account.New_Sourced_Deal');     

        }

        handleNewDeal_firm(){ 
            this.publishEvent('Account.New_Sourced_Deal');   
         }

         handleNewDeal_Lender(){    
            this.publishEvent('Account.New_Financing1');   
         }

         handleNewDeal_Institution(){    
            this.publishEvent('Account.New_Fundraising');   
         }

         handleNewDeal_Advisor(){
            this.publishEvent('Account.New_Affiliation');
         }

         handleNewDeal_PrivateEquity(){
            this.publishEvent('Account.New_Deal');
         }
         
         handleNewDeal_PrivateEquity_SourcedFirm(){
            this.publishEvent('Account.New_Sourced_Deal');
         }

         get optionsInterExter() {
            return [
                { label: 'Funds', value: 'funds_PrivateEquity'},
                { label: 'Sourced', value: 'sourced_PrivateEquity'},
            ];
        }

        get optionsInstitution() {
            return [
                { label: 'Funds', value: 'myFunds'},
                { label: 'Co-Investments', value: 'coInsvestments'},
            ];
        }

        get optionsInstitution1() {
            return [
                { label: 'Funds', value: 'myFunds'},
                { label: 'Direct', value: 'direct'},
            ];
        }

        handleReferencedinterexter(event){
            this.valueinterexter = event.detail.value;
            if(this.valueinterexter == 'funds_PrivateEquity'){
                this.isFundTabPopup = true;
                this.isSourcedTabPopup = false;
            }
            else{
                this.isFundTabPopup = false;
                this.isSourcedTabPopup = true;
            }           
        }

        handleReferencedInstituion(event){
            this.valueInstitution = event.detail.value; 
            if(this.valueInstitution == 'myFunds'){
                this.isMyFunds = true;
                this.isCoInvestiment = false;
                this.isAddDealIcon_Institution = false;
                this.isAddDealIcon_Institution_n = true;
            }
            else{
                this.isMyFunds = false;
                this.isCoInvestiment = true;
                this.isAddDealIcon_Institution_n = false;
                this.isAddDealIcon_Institution = true;
            }
        }
        addfundraisingpop = false;
        handleNecwDeal_Institution_lwc(){
            this.addfundraisingpop = true;
        }
        addfundraisingpopCo = false;
        handleNecwDeal_Institution_lwc_co(){
            this.addfundraisingpopCo = true;
        }
        closeExport(){
            this.addfundraisingpop = false;
            this.addfundraisingpopCo = false;
        }

        valuesorting = 'Date';
        get optionsforsorting() {
            return [
                { label: 'Date', value: 'Date' },
                { label: 'Stage', value: 'Stage' },
         
            ];
        }
        get optionsforsortingDeal() {
            return [
                { label: 'Date', value: 'Date' },
                { label: 'Stage', value: 'Stage' },
                { label: 'Highest Stage', value: 'Highest Stage' },
            ];
        }
        get optionsforsortingInstitution() {
            return [
                { label: 'Date', value: 'Date' },
                { label: 'Status', value: 'Status' },
            
            ];
        }
        handleChangesorting(event) {
            this.value = event.detail.value;
        }
        lookalert(){
            alert("Take dropdown UI code from phase1, from customlookuplwc,check in Dev Org");
        }
   //This fuction used for styling
   renderedCallback() {
   

    const style = document.createElement('style');
    style.innerText = `.tabhead span.slds-truncate {
        display:block !important;
    }
    .text-black button.slds-button{
        color:#000 !important;
        white-space: nowrap;
        text-overflow: ellipsis;
        max-width: 100%;
        display: block;
        overflow: hidden;
        cursor : text;
    }
    
    .slds-button:active{
        border:none;
    }
    .tabcont .slds-scrollable_y{
        overflow-y: auto !important;
    }
    .slds-th__action{
        background: #f3f3f3 !important;
    }
    .radioBtnsInterExter span.slds-radio_faux{
        white-space: nowrap;
    }
    @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
        .slds-table_header-fixed_container.slds-scrollable_x{
            overflow-x: hidden;
        }
    }
    .radioBtnsInterExter .slds-form-element__label{
        display:none;
    }
    .radioBtnsInterExter .slds-radio_button__label{
        background: #787878;
        color: #fff;
    }
    .radioBtns .slds-form-element__label{
        display:none;
    }
    .logcallbtn .slds-icon{
        fill:#0176d3;
    }
    .addMinus .slds-icon{
        fill: #0176d3;
    }
   
    .bg-color-blue .slds-icon{
        fill:#fff;
    }
    .bg-blu-icon svg.slds-icon.slds-icon_xx-small{
        position: relative;
        bottom: 5px;
        right: 3px;
        width: 14px;
        height: 14px;
    }
    .shadowremovedatatable .slds-th__action {
        background: #f3f3f3 !important;
        box-shadow: none;
    }
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action,
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
    .shadowremovedatatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
    .shadowremovedatatable .slds-is-resizable .slds-th__action:focus,
    .shadowremovedatatable .slds-is-resizable .slds-th__action:focus:hover,
    .shadowremovedatatable .slds-table th:focus,
    .shadowremovedatatable .slds-table th.slds-has-focus,
    .shadowremovedatatable .slds-table [role="gridcell"]:focus,
    .shadowremovedatatable .slds-table [role="gridcell"].slds-has-focus,
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th,
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        box-shadow: none !important;
    }
    .shadowremovedatatable .slds-th__action:focus,
    .slds-th__action:hover,
    .shadowremovedatatable .slds-table tr:hover {
        box-shadow: none !important;
    }
    .shadowremovedatatable .slds-th__action {
        background: #f3f3f3 !important;
    }
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th {
        background: none !important;
    }
    .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
        background: none !important;
    }
    .shadowremovedatatable .slds-button:focus {
        box-shadow: none;
    }
    .shadowremovedatatable .slds-button:active {
        border: none;
    }
    .shadowremovedatatable .slds-text-link:hover button.slds-button:hover,
    .shadowremovedatatable .slds-text-link:focus button.slds-button:focus {
        text-decoration: none !important;
    }
    .truncate_text_themes .slds-truncate {
        padding-right: 14px;
    }
    .sortedbycss .slds-combobox__input{
        border: none;
        background: none;
        padding-top: 1px;
        color:#0176d3;
    }
    .sortedbycss .slds-combobox__input:focus, .slds-combobox__input.slds-has-focus{
        box-shadow: none;
    }
    .sortedbycss label.slds-form-element__label{
        display: none;
    }
    .sortedbycss .slds-icon-utility-down .slds-icon{
        fill:#0176d3;
    }
    .sortedbycss .slds-combobox__input-value{
        color:#0176d3;
        padding-left:5px;
        padding-right:25px;
    }
    .info .slds-icon:hover {
        fill: #355d96;
    }
    .sortedbycss span.slds-truncate{
        font-size:12px;
    }
    .sortedbycss .slds-dropdown_fluid{
        min-width: 7rem !important;
        max-width: 100% !important;
        width: 100% !important;
        z-index:9;
    }
    .sortedbycss .slds-listbox__option{
        padding: 0.5px 10px;
    }
    .slds-popover.slds-popover_tooltip.slds-nubbin_bottom-left{background-color: #16325c !important;}
    .sortedbycss .slds-listbox__option-icon{
        display:none;
    }
    @media (max-width: 1512px) {
        .sortedbycss .slds-combobox__input{
            border: none;
            background: none;
            padding-top: 1px;
            color:#0176d3;
            padding-left: 3px;
            padding-right: 25px;
        }
    }
    @media (max-width: 64em) {
    .slds-radio_button .slds-radio_faux, .slds-radio_button .slds-radio--faux, .slds-radio--button .slds-radio_faux, .slds-radio--button .slds-radio--faux{
        padding-left: 8px;
        padding-right: 8px;
        }
    }
       `;
    this.template.querySelector('.main-Container')?.appendChild(style);
    
    console.log(this.isRendered);
    
    let datatableHeader = document.createElement('style');
    let iconColor = document.createElement('style');
    let cardHeadingColor = document.createElement('style');
    let DealDataTableBox = document.createElement('style');
    let cardFooter = document.createElement('style');
    let tableRowHeight = document.createElement('style');
    // let tableHeaderColumnCenter = document.createElement('style');
    let tableHeaderColumnCenterReference = document.createElement('style');
    let buttonGroup = document.createElement('style');
    let tableBckNone = document.createElement('style');
    // let borderNone = document.createElement('style');
    let rowBackgrounHover = document.createElement('style');
    // let addBtn = document.createElement('style');
    let removeFocusCell = document.createElement('style');
    let showUnderlineTableCell = document.createElement('style');
    let showTootil_hide_slds_truncate = document.createElement('style');
    // let addMinusBtns = document.createElement('style');
    
    // addMinusBtns.innerText = `.addMinus .slds-button{
    //     height:30px;
    //     width:30px;
    //     border: none;
        
    // }`
    showUnderlineTableCell.innerText = '.dealDataTable table tr th .slds-button:hover {text-decoration: underline !important}';
    // addBtn.innerText = `.cls_butonSize1 .slds-button{white-space: nowrap !important; padding: 0px 10px 2px !important;}
    //     .cls_butonSize1 lightning-primitive-icon{
    //         display:flex;
    //     }`;

    // borderNone.innerText = `.cur_point_div .slds-card{    
    //         -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
    //         box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
    //     }`;

    tableBckNone.innerText = `.contactDataTable .slds-th__action:hover, .dealDataTable .slds-th__action:hover, .companyTable .slds-th__action:hover, .dealTable .slds-th__action:hover, .peopleTable .slds-th__action:hover, .viewallScreen .slds-th__action:hover, .tableHeader .slds-th__action:hover{
            background:none !important;
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }
        .companyTable .slds-table, .dealTable .slds-table, .dealTable1 .slds-table, .peopleTable .slds-table{
           background: #f3f3f3;
        }
    .slds-table_header-fixed_container{
            background:#fff !important;
        }
    .slds-table tbody tr{
        height:40px !important;
    }    
    @media only screen and (max-width:1550px) and (min-width:1480){
        .slds-scrollable_x{
            overflow-x:hidden !important;
       }
   }
   `;

    rowBackgrounHover.innerText = `.contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .contactDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .companyTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .dealTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .peopleTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
        background: none !important;
    }`;
    
    buttonGroup.innerText = `.radioBtns .slds-button.slds-radio_button{
        width:20%;
        display:inline-flex;
        }
        .radioBtns .slds-radio_faux{
            padding: 0px 7px !important;
            width: 100%;
            display: inline-block;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .radioBtns .slds-radio_button-group{
            width:100%;
            border:none !important;
        }
        .radioBtns .slds-radio_button__label{
            display: inline-block;
            width: 100%;
            background: #787878;
            color: #fff;
        }
        @media (max-width: 72em) {
            .radioBtns .slds-button.slds-radio_button{
                width: initial;
                display: grid;
                grid-auto-columns: auto;
            }
            .radioBtns .slds-radio_faux{
                padding: 0px 0.51em 0px 0.51em !important;
                font-size: 12px;
            }
            .radioBtnsInterExter .slds-radio_faux{
                padding: 0px 14px !important;
            }
            
        }`;

    removeFocusCell.innerText = `
    .slds-table .slds-button:active{
        box-shadow:none !important;
        background:none !important;}`;   

    showTootil_hide_slds_truncate.innerText = '.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .contactDataTable table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}';
    
    datatableHeader.innerText = `.slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}
    ds-has-focus.slds-is-resizable .slds-th__action, .slds-has-focus.slds-is-resizable .slds-th__action:focus, .slds-has-focus.slds-is-resizable .slds-th__action:hover, .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover, .slds-is-resizable .slds-th__action:focus, .slds-is-resizable .slds-th__action:focus:hover{box-shadow:none !important;background:none !important}
    .slds-button:focus {box-shadow:none !important;}`;

    iconColor.innerText = '.contactDataTable td .slds-icon, .tabDataTable .slds-icon{fill: #0070D2}';   

    cardHeadingColor.innerText = '.slds-card__body .slds-text-align_left{fill: #0070D2}';

    DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{ height:41px;}';

    // cardFooter.innerText = '.slds-card__footer p{font-size: 14px; color: #006DCC}';

    // tableHeaderColumnCenter.innerText = '.contactDataTable .slds-grid_vertical-align-center, .tabDataTable .slds-grid_vertical-align-center{display: flex; align-items: center; justify-content: center;}';

    tableHeaderColumnCenterReference.innerText = `.slds-grid_vertical-align-center{display: flex;justify-content: center;}`;
    
    // this.template.querySelector('.addMinus').appendChild(addMinusBtns); 
    // this.template.querySelector('lightning-button').appendChild(addBtn);
    this.template.querySelector('lightning-datatable').appendChild(showUnderlineTableCell);
    this.template.querySelector('lightning-datatable').appendChild(tableBckNone);       
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroup);
    this.template.querySelector('lightning-datatable').appendChild(datatableHeader);
    this.template.querySelector('lightning-datatable').appendChild(iconColor);
    this.template.querySelector('lightning-datatable').appendChild(cardHeadingColor);
    this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox);
    // this.template.querySelector('lightning-card').appendChild(cardFooter);
    // this.template.querySelector('lightning-card').appendChild(tableHeaderColumnCenter);
    // this.template.querySelector('lightning-card').appendChild(borderNone);
    this.template.querySelector('.iconC').appendChild(tableHeaderColumnCenterReference);
    this.template.querySelector('lightning-datatable').appendChild(rowBackgrounHover);
    this.template.querySelector('lightning-datatable').appendChild(removeFocusCell);
    this.template.querySelector('lightning-datatable').appendChild(showTootil_hide_slds_truncate);
    
    
} 
}
//nikita 10 - 22 - 4:38