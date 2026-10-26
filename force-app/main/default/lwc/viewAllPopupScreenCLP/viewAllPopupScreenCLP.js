import { api, LightningElement, track } from 'lwc';
import ESGAllInteraction from '@salesforce/resourceUrl/ESGAllInteraction';
import ESGSentureEarlyLookIntractionViewAll from '@salesforce/resourceUrl/ESGSentureEarlyLookIntractionViewAll';
import PayrollBenefitAllInteraction from '@salesforce/resourceUrl/PayrollBenefitAllInteraction';
import ESGEnergyNewAllInteraction from '@salesforce/resourceUrl/ESGEnergyNewAllInteraction';
import ESGEnergyInteraction from '@salesforce/resourceUrl/ESGEnergyInteraction';
import TechEnabledSCOAllInteractions from '@salesforce/resourceUrl/TechEnabledSCOAllInteractions';
import CorpDevInvestmentOpportunityViewAll from '@salesforce/resourceUrl/CorpDevInvestmentOpportunityViewAll';
import ProjectWhitetailAllInteractions from '@salesforce/resourceUrl/ProjectWhitetailAllInteractions';
import AllianzAllInteractionJSONData from '@salesforce/resourceUrl/AllianzAllInteractionJSONData';
import ESGEnergyNewAllInteractionCLP from '@salesforce/resourceUrl/ESGEnergyNewAllInteractionCLP';
import ESGEnergyNewAllInteractionCLP2 from '@salesforce/resourceUrl/ESGEnergyNewAllInteractionCLP2';
import ESGEnergyNewAllInteractionCLP3 from '@salesforce/resourceUrl/ESGEnergyNewAllInteractionCLP3';
import EMAllInteraction from '@salesforce/resourceUrl/EMAllInteraction';
import LPFllInteraction from '@salesforce/resourceUrl/LPFllInteraction';
import OTCAllIntraction from '@salesforce/resourceUrl/OTCAllIntraction';
import RIAAllIntraction from '@salesforce/resourceUrl/RIAAllIntraction';
import SI2025AllInteraction from '@salesforce/resourceUrl/SI2025AllInteraction';
import SRPFHAllInteractionCLP from '@salesforce/resourceUrl/SRPFHAllInteractionCLP';





export default class ViewAllPopupScreenCLP extends LightningElement {

    @api recordId;
    @api interaction=false;
    @api timeRef=false; 
    @api tier=false; 
    @api timeRefname='';
    @api propertyValue='';
    @track data = [];

    headerText='';
    popoverFilterCheckbox = false;
    get checkBoxOptions() {
        return [
            { label: 'Email', value: 'option1' },
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
        ];
    }
  
    myData2 = [
       
        {dynamicIcon: 'utility:email', date: '01/08/21', nameName: 'Senture', details: 'From: tbattersby@HL.com To: cwilkinson@cirruscapitals.com Christine, hope all is well. I want to let you know that I\'ve been talking to a BPO company, Senture. The talks are getting serious where I think the company will be on the market soon. Give me a call if you want to chat about Senture Best, Tom Battersby Director',  participants:'Tom Battersby',tags: 'Senture'},
       
     ];
       columns = [ 
        // { label: 'Type', initialWidth: 50, hideDefaultActions: true, type: 'text', sortable: false, cellAttributes: {alignment: 'center', iconName: { fieldName: 'dynamicIcon' }}},
        { label: 'Type', type: 'text',initialWidth: 50, cellAttributes: { alignment: 'center' ,iconName: {fieldName: 'dynamicIcon'}}, hideDefaultActions: true,  }, 
    
        { label: 'Date', fieldName: 'date', type: 'text', initialWidth: 110, sortable: false,wrapText: true,hideDefaultActions: false,class: { fieldName: 'slds-border_left' }},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' } } },

        { label: 'Details', fieldName: 'Details',wrapText: true,hideDefaultActions: false, initialWidth: 450,type: 'text', typeAttributes: { label: { fieldName: 'Details' }, target: '_blank',name:'Details', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-black detail-text'}},
    
        { label: 'Participants', fieldName: 'Participants', type: 'button',wrapText: true,hideDefaultActions: false, variant: 'base',typeAttributes: {label: {fieldName: 'Participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'Participants'}}},
        
        { label: 'Tags', fieldName: 'Tags',wrapText: true,hideDefaultActions: false, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'Tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'Tags'}}},
    ];

    
    isClickOutside() {
        var modal = document.getElementById('id01');

        // When the user clicks anywhere outside of the modal, close it
        window.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    /*Today*/
    popoverHandleClick() {
       
        setTimeout(() => {
            this.popoverFilterCheckbox = true;
        } );
    }

    closepopoverHandleClick() {
        this.popoverFilterCheckbox = false;
        
    }
    oncloseFilterOutside(event){
        console.log('Close 1111111-------');
        this.popoverFilterCheckbox = false;
    }

    handleRowActions(event) {
        //alert(JSON.stringify(event.detail.action ) +  event.detail.action.name);
        if (event.detail.action.name === 'callname') {
            const objChild = this.template.querySelector('c-all-Interaction-View-Pop-C-L-P');
            objChild.openModal(this.recordId);
        }
        else if (event.detail.action.name === 'references') {
            const objChild = this.template.querySelector('c-references-List');
            objChild.openModal();
        }
        else if(event.detail.action.name === 'participanttag') {
            const objChild = this.template.querySelector('c-all-Interaction-Pop');
            objChild.openModal();
        }

    }

    handleCheck(event){
        let i;
        let checkboxes = this.template.querySelectorAll('[data-id="checkbox"]')
        for(i=0; i<checkboxes.length; i++) {
            checkboxes[i].checked = event.target.checked;
        }
       
    }
    connectedCallback(){
        let parentThis = this;
        this.template.addEventListener('click',function(e){              
                console.log(parentThis.popoverFilterCheckbox)
                if(!e.target.closest(".myfilter") && parentThis.popoverFilterCheckbox ){
                    parentThis.closepopoverHandleClick()
                    console.log('check2')    
                }          
            }); 
            if(this.interaction==true)
            {
                if(this.recordId=='0018c00002rOSRTAA4') {
                    this.headerText = 'All Interactions With Margot Wirth';
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.There was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Jack and Liz to go over their fund performance. They have been aggressively acquiring companies for the first half of this year. Jack mentioned that there are some good deals in the pipeline that they are very optimistic about. Some of these are distressed assets, struggling through the pandemic, but have strong core fundamentals.', date: '07/01/2023', nameName: 'Performance Review', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.', date: '06/24/2023', nameName: 'Discuss Market Trends', subject: 'www.google.com', Participants: '',Tags:"", peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Jack and Liz came to our office for our quarterly meeting. Vista is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.', date: '05/01/2023', nameName: 'Quarterly Catchup', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                else if(this.recordId=='0038c00003M3Cy9AAF') {
                    this.headerText = 'All Interactions With Margot Wirth';
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Margot met with Cambridge Associates for a detailed review of the last quarter\'s performance and projections.', date: '06/06/2023', nameName: 'Quarterly Performance Review with Cambridge Associates', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano', Tags: 'Cambridge Associates', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot had an introductory meeting with representatives from Polyzen to discuss co-investment opportunities.', date: '06/12/2023', nameName: 'Polyzen Co-investment Meeting', subject: 'www.google.com', Participants: 'Margot Wirth, Christine Wilkinson', Tags: 'Polyzen', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot collaborated with MVision, focusing on due diligence processes and potential risks in the current investment landscape.', date: '06/26/2022', nameName: 'MVision\'s Due Diligence Overview', subject: 'www.google.com', Participants: 'Margot Wirth, Mark Stanley',Tags:"Mvision", peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot held a strategic phone call with Senture to understand their perspective on upcoming co-investment projects.', date: '07/10/2022', nameName: 'Senture Investment Strategy Call', subject: 'www.google.com', Participants: 'Margot Wirth, Michele Chandler',Tags:'Senture', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot met with Aksia to delve deeper into fintech co-investment opportunities, evaluating the technology landscape.', date: '07/18/2023', nameName: 'Aksia\'s Fintech Co-investment Review', subject: 'www.google.com', Participants: 'Margot Wirth, Richard Fisher, Christopher Ailman', Tags: 'Aksia', peopleuser: 'click here to view all people' },
                    ];
                }
                else if(this.recordId=='0018c00002q9yZTAAY') {
                    this.headerText = 'All Interactions With One Equity Partners';
                    this.data = [
                        
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano', Tags: 'One Equity Partners, Catalyst Partners, Brillio Technologies,Cambridge Associates, OEP Growth Fund VII, Vista Equity Buyout III', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with Margot and Tiffany. We discussed our possible commitment to OEP Growth Fund VII. Margot mentioned that Fund VII was going to be in line with Fund VI, which was a big market success. While they ended up raising just over a billion dollars for Fund VI, they are planning on a $2 billion raise with this new fund. The focus is likely to be emerging markets with investments in renewables, technology and healthcare.\nWe then discussed our commitment in Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished uploading the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month', date: '07/01/2023', nameName: 'Discuss Fund Performance', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano', Tags: 'One Equity Partners, Cambridge Associates, Margot Wirth, Tiffany Black', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities: - Senture - Aksia - Fund IV \nWe told them that we definitely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Margot mentioned that they will be looking at ESG investments soon', date: '04/24/2023', nameName: 'Co-Investment Opportunity', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano',Tags:"One Equity Partners,  Margot Wirth, Chris Powers", peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'Had a periodic catchup call with the One Equity Partners team. The objective was two folds:\n• Discussed their two of their Portfolio companies\n• They provided an update on types of companies they’re looking for in the BPO Space\nThe team gave us an update on two of their portfolio companies.\n @ACI Worldwide is experiencing difficulties with new market entrances, not looking to sell for 2 years.\n @Ernest Health is seeing positive market response after strengthening their market offering, growth numbers have exceeded expectations. Thinking about kicking off formal sale process in 12 months, expecting to start looking for a seller within 6 months.\nWe then discussed that they’re about to close out two companies, TLK and ResultsCX, and plan to merge them. They’re already found some other interesting companies, @Fuze and @Polyzen, they think CX can be enhanced by technology automation.\nThe meeting ran over – most likely they will schedule a follow up next month', date: '03/22/2023', nameName: 'Catch Up Call', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano',Tags:'One Equity Partners,  Margot Wirth, Chris Powers', peopleuser: 'click here to view all people' },
                    ];
                }
                else if(this.recordId=='0038c00002noffhAAA')
                {
        
                    this.headerText = 'All Interactions With Chris Powers';
                    this.data = [
                        
                        { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. \n He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. \nWill connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYnWEAU/view', Participants: 'Chris Powers, Danny Gross', Tags: 'TLK Group', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'www.google.com', Participants: 'Eric Siegert; Chris Powers; Todd Carter', Tags: 'Polyzen, Fuze, TLK Group, Talkdesk, ResultsCX', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: lmurphy@cirruscapitals.com \n To: cpowers@hl.com \n Chris, Just left you a voicemail. \n I was hoping to get an update for Project Friday BPO deal we’d discussed back in April Let me know if you have a few minutes to catch up today. \n Thanks,\n Robert', date: '12/05/2022', nameName: 'Email: Checking in', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: Christine, \n  hope all is well. We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you. Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached. \n Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties.  \n Thanks, and look forward to connecting. \n  Best, \n  Chris Powers, Director', date: '10/15/2022', nameName: 'Email: New opportunity/situation', subject: 'www.google.com', Participants: 'Chris Powers',Tags:'Lifeszie', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: cwilkinson@cirruscapitalng.com  \n   Subject: Cirrus Capital - Catching Up  \n   Hi Christine,  \n    Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA.  \n    Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome. We realized it has been quite some time since we last connected and wanted to reach out. It would be great to update you on our latest activity over lunch or dinner, ill be in LA \n   Best, Chris Powers', date: '06/03/2022', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Todd Carter, Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Dinner with Chris @ Providence', date: '01/31/2022', nameName: 'Dinner', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:call', Details: 'Called Chris but left voice mail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com \nTo: cpowers@HL.com \nConfirming receipt, will be back to you shortly – thanks Chris. \n\n Best, \nChristina Wilkinson \nPartner, Cirrus Capital \nFrom: Powers, Chris [mailto:cpowers@HL.com] \nTo: cwilkinson@cirruscapitalng.com \nSubject: Follow Up \nChristine, \nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. \n\nBest, \nChris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Re: Follow up', subject: 'www.google.com', Participants: 'Chris Powers ', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
             
                        { dynamicIcon: 'utility:email', Details: 'From: Powers, Chris [mailto:cpowers@HL.com] \nTo: cwilkinson@cirruscapitalng.com \n\nSubject: Follow Up \n\nChristine, \nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. \n\nBest, \nChris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Follow Up', subject: 'www.google.com', Participants: 'Eric Siegert, Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Meet with Chris at Damian. He\'s working on a few pitches and will share more information before the year is out.', date: '07/11/2021', nameName: 'Meeting in Vegas', subject: 'www.google.com', Participants: 'Chris Powers ', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com \n To: cpowers@HL.com  \n Hey Chris,\n  Just let you know that I won’t be making it to NYC.  \n Best, \n  Christine Wilkinson  \n  Partner, Cirrus Capital  \n From: Powers, Chris [mailto:cpowers@HL.com]  \n To: cwilkinson@cirruscapitalng.com  \n Subject: NYC  \n Christine, Will you be in NYC for the 2022 Business Services Conference?  \n  Best,  \n Chris Powers Director Houlihan Lokey', date: '02/10/2021', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: Powers, Chris [mailto:cpowers@HL.com]  \n To: cwilkinson@cirruscapitalng.com   \n Subject: NYC \n Christine, Will you be in NYC for the 2022 Business Services Conference? \n Best,\n  Chris Powers Director Houlihan Lokey', date: '01/23/2021', nameName: 'Email: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com  \n To: cwilkinson@cirruscapitalng.com \n  Christine, \n  Hope all is well. Want to let you know we\'re pitching hard for Senture with the expected decision by end of the week, ill keep you posted. \n  Best,\n  Chris Powers Director', date: '12/04/2020', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Senture', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'BD discussion', date: '11/20/2020', nameName: 'Meeting', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:call', Details: 'Call with Chris', date: '09/22/2020', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }

                else if(this.recordId=='0018c0000341ax8AAA'){
                    this.data = [
                        {
                            "dynamicIcon": "utility:date_input",
                            "date": "01/20/2025",
                            "nameName": "Hedge Fund Portfolio Review",
                            "Details": "JPM met with Marcie Frost and team to review CalPERS' hedge fund portfolio. Focused on recent performance of recommended funds, including Citadel and Two Sigma. Discussed sector opportunities in AI and renewable energy for 2025.",
                            "subject": "www.google.com",
                            "Participants": "Marcie Frost, Robert Jones",
                            "Tags": "CalPERS, Hedge Fund Portfolio, Citadel, Two Sigma, AI, Renewable Energy"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "10/01/2025",
                            "nameName": "ESG Investment Strategy Update",
                            "Details": "Held a call with Jacob Henderson (CalPERS) to discuss the alignment of hedge fund strategies with CalPERS' ESG objectives. JPM highlighted Citadel’s renewable energy projects and shared insights from ESG-focused funds in emerging markets.",
                            "subject": "www.google.com",
                            "Participants": "Jacob Henderson, Christine Wilkinson",
                            "Tags": "CalPERS, ESG Investments, Citadel, Renewable Energy, Emerging Markets"
                           },
                           {
                            "dynamicIcon": "utility:email",
                            "date": "05/01/2025",
                            "nameName": "Follow-Up: Q4 Hedge Fund Performance",
                            "Details": "From: Robert Jones (JPM)To: Marcie Frost (CalPERS)Subject: Follow-Up: Q4 Hedge Fund PerformanceHi Marcie,Thank you for the meeting. Attached is the Q4 performance summary for recommended funds, including Citadel’s 12% ROI for 2024.Best regards,Robert",
                            "subject": "www.google.com",
                            "Participants": "Robert Jones, Marcie Frost",
                            "Tags": "CalPERS, Q4 Performance, Citadel, Hedge Funds"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "12/15/2024",
                            "nameName": "Private Equity & Hedge Fund Allocation",
                            "Details": "JPM presented an updated allocation plan to Marcie Frost and Jacob Henderson, focusing on balancing private equity and hedge fund investments. Discussed Citadel’s positioning as a strategic hedge fund for CalPERS’ portfolio diversification.",
                            "subject": "www.google.com",
                            "Participants": "Marcie Frost, Jacob Henderson",
                            "Tags": "CalPERS, Private Equity, Hedge Funds, Citadel"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "01/12/2024",
                            "nameName": "Annual Allocation Planning",
                            "Details": "Conference call to plan CalPERS’ annual fund allocation strategy. Focused on reallocating funds toward high-growth hedge funds like Citadel and exploring new opportunities in technology and ESG sectors.",
                            "subject": "www.google.com",
                            "Participants": "Jacob Henderson, Robert Jones",
                            "Tags": "CalPERS, Annual Planning, Citadel, Technology, ESG"
                           },
                           {
                            "dynamicIcon": "utility:email",
                            "date": "11/20/2024",
                            "nameName": "Introduction: New Hedge Fund Opportunities",
                            "Details": "From: Christine Wilkinson (JPM)To: Jacob Henderson (CalPERS)Subject: Introduction: New Hedge Fund OpportunitiesHi Jacob,I’d like to introduce you to a few new hedge fund opportunities, including Citadel’s emerging market strategy. Let’s connect to discuss further.Best regards,Christine",
                            "subject": "www.google.com",
                            "Participants": "Christine Wilkinson, Jacob Henderson",
                            "Tags": "CalPERS, New Opportunities, Citadel, Emerging Markets"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "11/15/2024",
                            "nameName": "ESG Trends Roundtable",
                            "Details": "Participated in a roundtable with Marcie Frost and other LPs to discuss ESG investment trends. JPM presented insights on hedge fund contributions to sustainability initiatives, citing Citadel’s renewable energy investments as an example.",
                            "subject": "www.google.com",
                            "Participants": "Marcie Frost, Christine Wilkinson",
                            "Tags": "CalPERS, ESG Trends, Sustainability, Citadel"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "01/11/2024",
                            "nameName": "Hedge Fund Risk Analysis",
                            "Details": "Discussed risk management strategies with Marcie Frost and JPM’s risk team. Analysed hedge fund exposure to macroeconomic volatility, highlighting Citadel’s performance stability during market downturns.",
                            "subject": "www.google.com",
                            "Participants": "Marcie Frost, JPM Risk Team",
                            "Tags": "CalPERS, Risk Management, Hedge Funds, Citadel"
                           },
                           {
                            "dynamicIcon": "Emaiutility:email",
                            "date": "10/20/2024",
                            "nameName": "Follow-Up: ESG Allocation Insights",
                            "Details": "From: Christine Wilkinson (JPM)To: Marcie Frost (CalPERS)Subject: Follow-Up: ESG Allocation InsightsHi Marcie,Here’s the ESG allocation report we discussed, including recommendations for funds like Citadel with strong sustainability metrics.Best regards,Christine",
                            "subject": "www.google.com",
                            "Participants": "Christine Wilkinson, Marcie Frost",
                            "Tags": "CalPERS, ESG Allocation, Citadel, Sustainability"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "01/10/2024",
                            "nameName": "Emerging Market Opportunities",
                            "Details": "JPM presented a report to Marcie Frost on investment opportunities in emerging markets. Discussed Citadel’s expanding footprint in these regions and its potential to complement CalPERS’ existing allocations.",
                            "subject": "www.google.com",
                            "Participants": "Marcie Frost, Robert Jones",
                            "Tags": "CalPERS, Emerging Markets, Citadel"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "09/15/2024",
                            "nameName": "LP Feedback Session",
                            "Details": "Held a feedback session with Jacob Henderson to gather insights on CalPERS’ experience with hedge funds in its portfolio. Citadel was highlighted for its strong reporting practices and transparency.",
                            "subject": "www.google.com",
                            "Participants": "Jacob Henderson, Robert Jones",
                            "Tags": "CalPERS, LP Feedback, Citadel, Transparency"
                           },
                           {
                            "dynamicIcon": "utility:email",
                            "date": "01/09/2024",
                            "nameName": "Follow-Up: Allocation Recommendations",
                            "Details": "From: Robert Jones (JPM)To: Jacob Henderson (CalPERS)Subject: Follow-Up: Allocation RecommendationsHi Jacob,Attached are the detailed recommendations for your hedge fund allocation strategy. Citadel remains a key focus due to its strong 2024 performance.Best regards,Robert",
                            "subject": "www.google.com",
                            "Participants": "Robert Jones, Jacob Henderson",
                            "Tags": "CalPERS, Allocation Strategy, Citadel"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "08/15/2024",
                            "nameName": "Quarterly Review: Hedge Fund Investments",
                            "Details": "JPM met with Marcie Frost to review quarterly performance of hedge funds in CalPERS’ portfolio. Citadel’s AI and healthcare investments were discussed as top-performing strategies.",
                            "subject": "www.google.com",
                            "Participants": "Marcie Frost, Christine Wilkinson",
                            "Tags": "CalPERS, Quarterly Review, Hedge Funds, Citadel"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "01/08/2024",
                            "nameName": "Hedge Fund Market Trends",
                            "Details": "Discussed hedge fund market trends with Jacob Henderson. JPM highlighted Citadel’s ability to adapt to macroeconomic changes, making it a resilient option for CalPERS’ portfolio.",
                            "subject": "www.google.com",
                            "Participants": "Jacob Henderson, Robert Jones",
                            "Tags": "CalPERS, Market Trends, Citadel"
                           },
                           {
                            "dynamicIcon": "utility:email",
                            "date": "07/20/2024",
                            "nameName": "Update: Citadel Performance Highlights",
                            "Details": "From: Robert Jones (JPM)To: Marcie Frost (CalPERS)Subject: Update: Citadel Performance HighlightsHi Marcie,Here’s a brief update on Citadel’s recent performance highlights, including its 12% ROI and emerging market strategies.Best regards,Robert",
                            "subject": "www.google.com",
                            "Participants": "Robert Jones, Marcie Frost",
                            "Tags": "CalPERS, Citadel Performance, Emerging Markets"
                           }
                    ]
                }

                else if(this.recordId=='0018c00002rOVLBAA4'){
                    this.headerText = 'All Interactions With Citadel'
                    this.data = [
                        {
                            "dynamicIcon": "utility:date_input",
                            "date": "01/15/2025",
                            "nameName": "Strategic Alignment Discussion",
                            "Details": "JPM met with Jonathan Carter to discuss Citadel’s positioning within JPM’s recommended hedge fund list. Topics included Citadel’s 21% ROI, risk-adjusted returns, and co-investment opportunities in AI and renewable energy sectors.",
                            "subject": "www.google.com",
                            "Participants": "Jonathan Carter, Lauren Murphy",
                            "Tags": "Citadel, CalPERS, AI Investments, Renewable Energy, Strategic Alignment"
                           },
                           {
                            "dynamicIcon": "utility:survey",
                            "date": "01/10/2025",
                            "nameName": "Q4 2024 Hedge Fund Benchmarking Survey",
                            "Details": "The following questions and Citadel's responses were logged from JPM’s Q4 2024 Hedge Fund Benchmarking Survey:\n\nSurvey Questions and Responses:\n1. What was the 1-year ROI for 2024?\n- Response: 12%\n2. What is the ESG impact metric for your portfolio (e.g., carbon reduction)?\n- Response: 30% reduction in carbon emissions since 2022\n3. What are the primary sectors of focus?\n- Response: AI, Renewable Energy, and Healthcare\n4. What is the Sharpe Ratio for the fund?\n- Response: 1.8\n5. What percentage of the portfolio is allocated to renewable energy projects?\n- Response: 40%\n6. What is the AUM of the fund?\n- Response: $45 billion\n7. What is the management fee (%)?\n- Response: 1.5%\n8. What is the performance fee (%)?\n- Response: 20%\n9. What is the geographic focus of the fund?\n- Response: North America and Asia\n10. How does the fund rank on JPM’s ESG scale?\n- Response: 85 (out of 100)",
                            "subject": "www.google.com",
                            "Participants": "Sophia Bennett, Lauren Murphy",
                            "Tags": "Citadel, Q4 2024 Survey, ESG Alignment, AI Investments, Renewable Energy"
                           },
                           {
                            "dynamicIcon": "utility:email",
                            "date": "05/01/2025",
                            "subject": "www.google.com",
                            "nameName": "Follow-Up: 2024 Performance Summary",
                            "Details": "",
                            "Participants": "Robert Jones, Jonathan Carter",
                            "Tags": "Citadel, 2024 ROI, AI Investments, Healthcare, LP Engagement",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "12/20/2024",
                            "subject": "www.google.com",
                            "nameName": "Survey Question:  What are the primary sectors of focus? ",
                            "Details": "Response: Healthcare",
                            "Participants": "Sophia Bennett",
                            "Tags": "Citadel, Macroeconomic Trends, Sector Risks, LP Advisory",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "10/12/2024",
                            "subject": "www.google.com",
                            "nameName": "LP Collaboration Planning",
                            "Details": "Discussion between Jonathan Carter and JPM on structuring a collaborative LP roundtable. Topics included key LP concerns, sector preferences, and fund transparency. Citadel agreed to co-host with a focus on AI and renewable energy themes.",
                            "Participants": "Jonathan Carter",
                            "Tags": "Citadel, LP Roundtable, AI Investments, Renewable Energy",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "11/30/2024",
                            "subject": "www.google.com",
                            "nameName": "Hedge Fund Benchmarking Workshop",
                            "Details": "Attended a workshop with Sophia Bennett to compare Citadel’s performance against other top hedge funds. Key areas discussed included risk-adjusted returns and sector allocation trends. JPM proposed creating a benchmarking report for LPs.",
                            "Participants": "Sophia Bennett",
                            "Tags": "Citadel, Hedge Fund Benchmarking, Sector Allocation, LP Reporting",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "11/20/2024",
                            "subject": "www.google.com",
                            "nameName": "Quarterly LP Update",
                            "Details": "Conference call between Jonathan Carter and JPM to review Citadel’s quarterly report for LPs. Topics included fund performance, key wins in renewable energy, and AI investments. JPM suggested including benchmarking data for the next report.",
                            "Participants": "Jonathan Carter",
                            "Tags": "Citadel, Quarterly Update, Renewable Energy, AI Investments",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:email",
                            "date": "11/15/2024",
                            "subject": "www.google.com",
                            "nameName": "Follow-Up: Co-Investment Opportunity",
                            "Details": "From: Robert Jones (JPM)To: Sophia Bennett (Citadel)Subject: Follow-Up: Co-Investment OpportunityHi Sophia,Following up on our discussion about co-investment opportunities in healthcare AI startups. Let’s connect next week to review potential firms.Best regards,Robert",
                            "Participants": "Robert Jones, Sophia Bennett",
                            "Tags": "Citadel, Co-Investment, Healthcare AI, LP Engagement",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "10/11/2024",
                            "subject": "www.google.com",
                            "nameName": "Technology Trends Roundtable",
                            "Details": "Participated in a roundtable discussion with Jonathan Carter on technology trends. Focused on the impact of generative AI on supply chain management and investment opportunities. Agreed to collaborate on a research paper for LPs.",
                            "Participants": "Jonathan Carter",
                            "Tags": "Citadel, Generative AI, Supply Chain, Technology Trends",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:call",
                            "date": "10/30/2024",
                            "subject": "www.google.com",
                            "nameName": "ESG Framework Review",
                            "Details": "Discussion with Sophia Bennett to refine Citadel’s ESG investment framework. JPM provided feedback on LP priorities, focusing on climate tech and social impact projects. Planned a joint LP presentation to showcase Citadel’s ESG initiatives.",
                            "Participants": "Sophia Bennett",
                            "Tags": "Citadel, ESG Investments, Climate Tech, Social Impact",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:date_input",
                            "date": "10/20/2024",
                            "subject": "www.google.com",
                            "nameName": "Emerging Markets Strategy",
                            "Details": "Held a strategy session with Jonathan Carter to discuss Citadel’s expansion into emerging markets. Topics included geopolitical risks, sector-specific opportunities, and LP preferences. Follow-up scheduled to finalize the strategy report.",
                            "Participants": "Jonathan Carter",
                            "Tags": "Citadel, Emerging Markets, Geopolitical Risks, Strategy Development",
                            "peopleuser": "click here to view all people"
                           },
                           {
                            "dynamicIcon": "utility:email",
                            "date": "10/10/2024",
                            "subject": "www.google.com",
                            "nameName": "Research Summary: Renewable Energy",
                            "Details": "From: Robert Jones (JPM)To: Jonathan Carter (Citadel)Subject: Research Summary: Renewable EnergyHi Jonathan,Attached is the research summary on renewable energy investments in emerging markets. Let me know if this aligns with Citadel’s goals for 2025.Best regards,Robert",
                            "Participants": "Robert Jones, Jonathan Carter",
                            "Tags": "Citadel, Renewable Energy, Emerging Markets, Research Summary",
                            "peopleuser": "click here to view all people"
                           }

                        
                    ];
                }
                
                else if(this.recordId=='0018c00002fv1h2AAA')
                {
        
                    this.headerText = 'All Interactions With Accusite Surgical';
                    this.data = [
                        
                        { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. \n He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. \nWill connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYnWEAU/view', Participants: 'Chris Powers, Danny Gross', Tags: 'TLK Group', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'www.google.com', Participants: 'Eric Siegert; Chris Powers; Todd Carter', Tags: 'Polyzen, Fuze, TLK Group, Talkdesk, ResultsCX', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: lmurphy@cirruscapitals.com \n To: cpowers@hl.com \n Chris, Just left you a voicemail. \n I was hoping to get an update for Project Friday BPO deal we’d discussed back in April Let me know if you have a few minutes to catch up today. \n Thanks,\n Robert', date: '12/05/2022', nameName: 'Email: Checking in', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: Christine, \n  hope all is well. We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you. Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached. \n Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties.  \n Thanks, and look forward to connecting. \n  Best, \n  Chris Powers, Director', date: '10/15/2022', nameName: 'Email: New opportunity/situation', subject: 'www.google.com', Participants: 'Chris Powers',Tags:'Lifeszie', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: cwilkinson@cirruscapitalng.com  \n   Subject: Cirrus Capital - Catching Up  \n   Hi Christine,  \n    Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA.  \n    Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome. We realized it has been quite some time since we last connected and wanted to reach out. It would be great to update you on our latest activity over lunch or dinner, ill be in LA \n   Best, Chris Powers', date: '06/03/2022', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Todd Carter, Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Dinner with Chris @ Providence', date: '01/31/2022', nameName: 'Dinner', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:call', Details: 'Called Chris but left voice mail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com \nTo: cpowers@HL.com \nConfirming receipt, will be back to you shortly – thanks Chris. \n\n Best, \nChristina Wilkinson \nPartner, Cirrus Capital \nFrom: Powers, Chris [mailto:cpowers@HL.com] \nTo: cwilkinson@cirruscapitalng.com \nSubject: Follow Up \nChristine, \nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. \n\nBest, \nChris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Re: Follow up', subject: 'www.google.com', Participants: 'Chris Powers ', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
             
                        { dynamicIcon: 'utility:email', Details: 'From: Powers, Chris [mailto:cpowers@HL.com] \nTo: cwilkinson@cirruscapitalng.com \n\nSubject: Follow Up \n\nChristine, \nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. \n\nBest, \nChris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Follow Up', subject: 'www.google.com', Participants: 'Eric Siegert, Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Meet with Chris at Damian. He\'s working on a few pitches and will share more information before the year is out.', date: '07/11/2021', nameName: 'Meeting in Vegas', subject: 'www.google.com', Participants: 'Chris Powers ', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com \n To: cpowers@HL.com  \n Hey Chris,\n  Just let you know that I won’t be making it to NYC.  \n Best, \n  Christine Wilkinson  \n  Partner, Cirrus Capital  \n From: Powers, Chris [mailto:cpowers@HL.com]  \n To: cwilkinson@cirruscapitalng.com  \n Subject: NYC  \n Christine, Will you be in NYC for the 2022 Business Services Conference?  \n  Best,  \n Chris Powers Director Houlihan Lokey', date: '02/10/2021', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: Powers, Chris [mailto:cpowers@HL.com]  \n To: cwilkinson@cirruscapitalng.com   \n Subject: NYC \n Christine, Will you be in NYC for the 2022 Business Services Conference? \n Best,\n  Chris Powers Director Houlihan Lokey', date: '01/23/2021', nameName: 'Email: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com  \n To: cwilkinson@cirruscapitalng.com \n  Christine, \n  Hope all is well. Want to let you know we\'re pitching hard for Senture with the expected decision by end of the week, ill keep you posted. \n  Best,\n  Chris Powers Director', date: '12/04/2020', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Senture', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'BD discussion', date: '11/20/2020', nameName: 'Meeting', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:call', Details: 'Call with Chris', date: '09/22/2020', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                } 

                else if(this.recordId=='0038c000039BjeIAAS')
                {
        
                    this.headerText = 'All Interactions With Erin Gruber';
                    this.data = [
                        
                        { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. \n He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. \nWill connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYnWEAU/view', Participants: 'Chris Powers, Danny Gross', Tags: 'TLK Group', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'www.google.com', Participants: 'Eric Siegert; Chris Powers; Todd Carter', Tags: 'Polyzen, Fuze, TLK Group, Talkdesk, ResultsCX', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: lmurphy@cirruscapitals.com \n To: cpowers@hl.com \n Chris, Just left you a voicemail. \n I was hoping to get an update for Project Friday BPO deal we’d discussed back in April Let me know if you have a few minutes to catch up today. \n Thanks,\n Robert', date: '12/05/2022', nameName: 'Email: Checking in', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: Christine, \n  hope all is well. We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you. Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached. \n Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties.  \n Thanks, and look forward to connecting. \n  Best, \n  Chris Powers, Director', date: '10/15/2022', nameName: 'Email: New opportunity/situation', subject: 'www.google.com', Participants: 'Chris Powers',Tags:'Lifeszie', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: cwilkinson@cirruscapitalng.com  \n   Subject: Cirrus Capital - Catching Up  \n   Hi Christine,  \n    Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA.  \n    Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome. We realized it has been quite some time since we last connected and wanted to reach out. It would be great to update you on our latest activity over lunch or dinner, ill be in LA \n   Best, Chris Powers', date: '06/03/2022', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Todd Carter, Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Dinner with Chris @ Providence', date: '01/31/2022', nameName: 'Dinner', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:call', Details: 'Called Chris but left voice mail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com \nTo: cpowers@HL.com \nConfirming receipt, will be back to you shortly – thanks Chris. \n\n Best, \nChristina Wilkinson \nPartner, Cirrus Capital \nFrom: Powers, Chris [mailto:cpowers@HL.com] \nTo: cwilkinson@cirruscapitalng.com \nSubject: Follow Up \nChristine, \nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. \n\nBest, \nChris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Re: Follow up', subject: 'www.google.com', Participants: 'Chris Powers ', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
             
                        { dynamicIcon: 'utility:email', Details: 'From: Powers, Chris [mailto:cpowers@HL.com] \nTo: cwilkinson@cirruscapitalng.com \n\nSubject: Follow Up \n\nChristine, \nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. \n\nBest, \nChris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Follow Up', subject: 'www.google.com', Participants: 'Eric Siegert, Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Meet with Chris at Damian. He\'s working on a few pitches and will share more information before the year is out.', date: '07/11/2021', nameName: 'Meeting in Vegas', subject: 'www.google.com', Participants: 'Chris Powers ', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com \n To: cpowers@HL.com  \n Hey Chris,\n  Just let you know that I won’t be making it to NYC.  \n Best, \n  Christine Wilkinson  \n  Partner, Cirrus Capital  \n From: Powers, Chris [mailto:cpowers@HL.com]  \n To: cwilkinson@cirruscapitalng.com  \n Subject: NYC  \n Christine, Will you be in NYC for the 2022 Business Services Conference?  \n  Best,  \n Chris Powers Director Houlihan Lokey', date: '02/10/2021', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: Powers, Chris [mailto:cpowers@HL.com]  \n To: cwilkinson@cirruscapitalng.com   \n Subject: NYC \n Christine, Will you be in NYC for the 2022 Business Services Conference? \n Best,\n  Chris Powers Director Houlihan Lokey', date: '01/23/2021', nameName: 'Email: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com  \n To: cwilkinson@cirruscapitalng.com \n  Christine, \n  Hope all is well. Want to let you know we\'re pitching hard for Senture with the expected decision by end of the week, ill keep you posted. \n  Best,\n  Chris Powers Director', date: '12/04/2020', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Senture', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'BD discussion', date: '11/20/2020', nameName: 'Meeting', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:call', Details: 'Call with Chris', date: '09/22/2020', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                else if(this.recordId=='0018c00002rOXsnAAG')
                {
        
                    this.headerText = 'All Interactions With CalSTRS';
                    this.data = [
                        { dynamicIcon: 'utility:call', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published. \n Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year. \nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio.', date: '09/15/2023', nameName: 'Catchup with Calstrs', subject: 'ww.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Attended the annual New York Technology Investments conference last week. There were over a hundred institutional investors in attendance including several pension funds. Had a chance to connect with several of our peers including Steve Harvey from Calstrs, and Monica Wellhome from TIAA. We talked about setting up an informal quarterly meeting to exchange ideas, trends, feedback etc.', date: '01/04/2023', nameName: 'Conference Meet', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Met with John and Steve to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.', date: '02/24/2023', nameName: 'Calstrs Catchup', subject: 'www.google.com', Participants: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Had a call with Steve for our quarterly touchbase. It was a short conversation. Steve mentioned that they are looking to expand in Asia and wanted to know if we could introduce them to any advisors there. I mentioned that I’ll check internally and get back to him', date: '05/11/2022', nameName: 'Touchbase', subject: 'www.google.com', Participants: '',Tags:'', peopleuser: 'click here to view all people' },
                    ];
                }

                else if(this.recordId=='a0p8c000007rl23AAA'){
                    this.headerText = 'All Interactions With Senture - Early Look';
                    fetch(ESGSentureEarlyLookIntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c00000BSToxAAH'){
                    this.headerText = 'All Interactions With Corp Dev Investment Opportunity';
                    fetch(CorpDevInvestmentOpportunityViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }
                else if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId == 'a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000BV0buAAD' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId == 'a0p8c00000CCjV5AAL' || this.recordId == 'a0p8c00000CCjX5AAL') {
                    this.headerText = 'All Interactions With ESG – Energy.';
                    fetch(ESGEnergyNewAllInteractionCLP)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                

                else if(this.recordId == 'a0p8c00000BufaWAAR') {
                    this.headerText = 'All Interactions With Emerging Markets';
                    fetch(EMAllInteraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c00000BVGeZAAX' || this.recordId == 'a0p8c00000CCjV4AAL') {
                    this.headerText = 'All Interactions With Large PE Funds (over $1bn)';
                    fetch(LPFllInteraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c00000Bd8ZtAAJ') {
                    this.headerText = 'All Interactions With SuperReturn International 2025';
                    fetch(SI2025AllInteraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c00000BnQ2LAAVNot') { //This id changed by raju 06-10-2023
                    this.headerText = 'All Interactions With OTC Event';
                    fetch(OTCAllIntraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c00000BnT8oAAF') {
                    this.headerText = 'All Interactions With Region Insights - Asia';
                    fetch(RIAAllIntraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                

                else if(this.recordId == 'a0p8c000007sgM2AAI') {
                    this.headerText = 'All Interactions With ESG – Energy.';
                    fetch(ESGEnergyNewAllInteractionCLP2)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c000007rmmsAAA') {
                    this.headerText = 'All Interactions With ESG Energy';
                    fetch(ESGEnergyNewAllInteractionCLP3)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c00000Bd9oGAAR') {
                    this.headerText = 'All Interactions With Survey Response – Primary Focus Healthcare';
                    fetch(SRPFHAllInteractionCLP)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0pKa00000bguEWIAY') {
                    this.headerText = 'All Interactions With Long Only Equity';
                    fetch(SRPFHAllInteractionCLP)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c000007rkt5AAA') {
                    this.headerText = 'All Interactions With Payroll & Benefits Deals - $25 to $100mn';
                    fetch(PayrollBenefitAllInteraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c000007szbXAAQ') {
                    this.headerText = 'All Interactions With Tech-Enabled Services Co-Investment Opportunities';
                    fetch(TechEnabledSCOAllInteractions)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0F8c00000jfUxkEAE') {
                    this.headerText = 'All Interactions With Project Whitetail';
                    fetch(ProjectWhitetailAllInteractions)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                

                else if(this.recordId=='0018c00002fv1h2AAA') {
                    if(this.timeRefname=='SJ Partners' || this.timeRefname=='Houlihan Lokey' || this.timeRefname=='Catalyst Partners') {
                        this.headerText = 'All Interaction';
                        this.data = [
                            { dynamicIcon: 'utility:date_input', Details: 'We presented our views about the medical devices and long term care sectors. Mary had a lot of questions about the trends and disrupters. I mentioned that Accusite is getting ready for a capital raise but Mary was not interested. Apparently they had evaluated Accusite last year and felt it was too small.. Will follow up with another meeting to cover other players in the market in more detail', date: '07/10/2021', nameName: 'Quarterly Meeting with SJ Partners', subject: 'www.google.com', Participants: 'Mary DeSalle, Emma Covington', Tags: 'SJ Partners, Accusite Surgical, Houlihan Lokey', peopleuser: 'click here to view all people' }, 
                            { dynamicIcon: 'utility:call', Details: 'Had my regular touchpoint with Emma. He mentioned that they are about to bring Accusite to the market and was wondering if we knew any buyer who could be a good fit. I told him that I will check with my network.\n\nIt might be worth bringing up with SJ Partners next month', date: '06/29/2021', nameName: 'Cirrus-Houlihan Meeting', subject: 'www.google.com', Participants: 'Emma Covington', Tags: 'Houlihan Lokey, Accusite Surgical, SJ Partners', peopleuser: 'click here to view all people' }, 
                        ]
                    } else if(this.timeRefname=='One Equity Partners') {
                        this.headerText = 'All Interaction'
                        this.data = [
                            { dynamicIcon: 'utility:date_input', Details: 'Had a good meeting with Caleb in their office. He mentioned that they will potentially be looking to raise capital in the next half. They have been focused on improving their technology and operations this year and Caleb feels that it will give them a big edge in the marketplace.\n\nThey could be a good match for Catalyst. We can also bring it up with Greg Brown in our meeting next quarter since One Equity Partners have been looking to expand their footprint in the medical devices space ', date: '10/05/2022', nameName: 'Catch Up Discussion', subject: 'www.google.com', Participants: 'Caleb March, Greg Brown', Tags: 'Accusite Surgical, Catalyst Investors, One Equity Partners', peopleuser: 'click here to view all people' }, 
                        ]
                    }
                }
                else if(this.recordId=='0018c00002KHLpBAAX'){
                    this.headerText = 'All Interactions With Houlihan Lokey'
                    this.data = [
                        { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Chris Powers,Danny Gross', Tags: ' TLK Group', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Eric Siegert, Chris Powers, Todd Carter', Tags: 'Polyzen, Fuze, TLK Group, Talkdesk, ResultsCX', peopleuser: ''},
                        { dynamicIcon: 'utility:email', Details: 'From: lmurphy@cirruscapitals.com \nTo: cpowers@hl.com \n\nChris,Just left you a voicemail. I was hoping to get an update for Project Friday BPO deal we’d discussed back in April Let me know if you have a few minutes to catch up today. Thanks, Robert', date: '12/05/2022', nameName: 'Email: Checking in', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYs7EAE/view', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: Christine, hope all is well. We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you. Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached. Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties. Thanks, and look forward to connecting. Best, Chris Powers, Director', date: '10/15/2022', nameName: 'Email: New opportunity/situation', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Lifeszie', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Spoke to Scott and Eric about their acquisition of GCA Altium. Scott said he\'ll share more information as they integrate GCA better with Houlihan Lokey. Scott said Houlihan Lokey will be hiring two new partners within the business services group, Matthew Hudson and Spencer Lippman. Mr Hudson will be located in Baltimore and Mr Lippman in Houston', date: '07/22/2022', nameName: 'Business Service & GCA Altium News', subject: 'www.google.com', Participants: 'Scott Adelson; Eric Siegert', Tags: 'GCA Altium', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: cwilkinson@cirruscapitalng.com Subject: Cirrus Capital - Catching Up Body: Hi Christine, Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA. Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome. We realized it has been quite some time since we last connected and wanted to reach out. It would be great to update you on our latest activity over lunch or dinner, ill be in LA   Best, Chris Powers', date: '06/03/2022', nameName: 'Email: RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Todd Carter', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:call', Details: 'Called Chris but left voice mail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com To: cpowers@HL.com Confirming receipt, will be back to you shortly – thanks Chin. Best, Christina Wilkinson Christine Wilkinson Partner, Cirrus Capital From: Powers, Chris [mailto:cpowers@HL.com]  To: cwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA.  Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. Best, Chris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Re: Follow up', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Finaccess Group ', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: Siegert, Eric [mailto:esiegert@HL.com] To: cwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. Best, Eric', date: '12/12/2021', nameName: 'Email:Follow Up', subject: 'www.google.com', Participants: 'Eric Siegert', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Meet with Chris,  he\'s working on a few pitches and will share more information before the year is out.', date: '07/11/2021', nameName: 'Meeting in Vegas', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com To: cpowers@HL.com Hey Chris, Just let you know that I won’t be making it to NYC. Best, Christine Wilkinson Partner, Cirrus Capital From: Powers, Chris [mailto:cpowers@HL.com] To: cwilkinson@cirruscapitalng.com Subject: NYC Christine, Will you be in NYC for the 2022 Business Services Conference? Best, Chris Powers Director Houlihan Lokey', date: '02/10/2021', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },

                    ];
                }

                


               

                
              

                else if(this.recordId=='0018c00002q9yYMAAY'){
                    this.headerText='All Interactions With Cambridge Associates';
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Explored potential strategies for Sofinnova\'s upcoming fund launch. MVision suggested timeline and tactics.', date: '05/02/2023', nameName: 'Sofinnova Fund Launch Initial Discussion', subject: 'www.google.com', participants: 'Mounir Guen, Svein Høgset, Sofinnova Investments Representative', tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Discussed EQT\'s past fundraising performance and potential enhancements for the next fund cycle.', date: '12/02/2023', nameName: 'EQT Fundraising Review', subject: 'www.google.com', Participants: 'Anne-Gael Carlton', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Worked on refining NewVest\'s fundraising approach. Shared insights from other successful campaigns.', date: '19/02/2023', nameName: 'NewVest Fund Strategy Brainstorming', subject: 'www.google.com', Participants: 'Michaela Neeb, NewVest Representative', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Explored potential secondary market strategies for Landmark. MVision presented case studies.', date: '26/02/2023', nameName: 'Landmark Partners Strategy Re-evaluation', subject: 'www.google.com', Participants: 'Steve Mack, Landmark Partners Representative', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'MVision proposed areas in Asia-Pacific where Creador might consider expanding in its next fund.', date: '05/03/2023', nameName: 'Creador Fund Expansion Proposal', subject: 'www.google.com', Participants: 'Svein Høgset, Creador Representative', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Developed a comprehensive marketing and outreach strategy for Sofinnova\'s new fund to potential LPs.', date: '12/03/2023', nameName: 'Sofinnova Marketing and Outreach', subject: 'www.google.com', Participants: 'Mounir Guen, Sofinnova Investments Representative', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Reviewed sectors EQT has been successful in and potential new sectors to explore for investments.', date: '19/03/2023', nameName: 'EQT Sector Focus Discussion', subject: 'www.google.com', Participants: 'Anne-Gael Carlton, EQT Representative', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Discussed best practices to engage and retain LPs for NewVest\'s upcoming funds.', date: '26/03/2023', nameName: 'NewVest LP Engagement Tactics', subject: 'www.google.com', Participants: 'Michaela Neeb, NewVest Representative', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Explored various secondary deal structures Landmark might consider. MVision shared industry trends.', date: '02/04/2023', nameName: 'Landmark Secondary Opportunities', subject: 'www.google.com', Participants: 'Steve Mack, Landmark Partners Representative', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Strategized on best approaches to reach out to APAC-based LPs for Creador\'s new fund.', date: '09/04/2023', nameName: 'Creador Asia-Pacific LP Outreach', subject: 'www.google.com', Participants: 'Svein Høgset', Tags: '', peopleuser: 'click here to view all people' },
                    ]
                }

                else if(this.recordId=='0018c00002q9ybyAAA') {
                    this.headerText='All Interactions With Cambridge Associates';
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: '', date: '03/08/2023', nameName: 'Quarterly Catchup with Calstrs', subject: 'www.google.com', participants: 'Margot Wirth, Tiffany Black', tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us.\n\n She also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM', date: '12/10/2022', nameName: 'Cirrus : Cambridge Connect', subject: 'www.google.com', Participants: 'Tiffany Black', Tags: 'Cambridge Associates', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: rfisher@cirruscapitals.com\nTo: Tiffany Black [mailto:tblack@cambridgeassociates.com]\n\nHi Tiffany,\n\nIn advance of our meeting next week, I am sending you a brief agenda of the topics we would like to cover:\n•	Our perspective / outlook for 2023\n•	New investment strategies\n•	Discussion on common clients\n\nLook forward to meeting you!\n\nRegards,\n\nLauren', date: '12/01/2022', nameName: 'Email: Agenda for our meeting next week', subject: 'www.google.com', Participants: 'Tiffany Black', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Robert to discuss our overall performance. Kevin from Cambridge also joined the meeting. Spent the first half of the meeting discussing our portfolio and investment pipeline. Robert mentioned that they would be open to some direct investment opportunities next year', date: '08/10/2022', nameName: 'Quarterly Catchup with Haines', subject: 'www.google.com', Participants: 'Robert Sinclair, Kevin Strong', Tags: 'Haines Family Trust, Cambridge Associates', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon', date: '08/08/2022', nameName: 'Investment Opportunities Follow Up', subject: 'www.google.com', Participants: 'Margot Wirth, Michael Yager, Tiffany Black', Tags: 'California State Teachers\' Retirement System, Senture, Cambridge Associates, Aksia, ESG Energy', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:call', Details: 'Presented the Senture opportunity to Michael and Tiffany. They mentioned that the renewables sector is of interest to them. They had read up the documents we had shares and had specific questions about the investment horizon, covenents, management fees etc. While we answered many of the questions, we also told them that we will set up a followup meeting in a few week with all the closing documents', date: '07/20/2022', nameName: 'Investment Opportunities', subject: 'www.google.com', Participants: 'Michael Yager, Tiffany Black', Tags: 'California State Teachers\' Retirement System, Senture', peopleuser: 'click here to view all people' },
                    ]
                }

                

                else if(this.recordId=='0018c00002j9AfwAAE'){
                    
                    this.headerText = 'All Interactions With Houlihan Lokey'
                    this.data = [
                        { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Chris Powers,Danny Gross', Tags: ' TLK Group', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: lmurphy@cirruscapitals.com \nTo: cpowers@hl.com \n\nChris,Just left you a voicemail. I was hoping to get an update for Project Friday BPO deal we’d discussed back in April Let me know if you have a few minutes to catch up today. Thanks, Robert', date: '12/05/2022', nameName: 'Email: Checking in', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYs7EAE/view', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: Christine, hope all is well. We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you. Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached. Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties. Thanks, and look forward to connecting. Best, Chris Powers, Director', date: '10/15/2022', nameName: 'Email: New opportunity/situation', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Lifeszie', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com To: cpowers@HL.com Confirming receipt, will be back to you shortly – thanks Chin. Best, Christina Wilkinson Christine Wilkinson Partner, Cirrus Capital From: Powers, Chris [mailto:cpowers@HL.com]  To: cwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA.  Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. Best, Chris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Re: Follow up', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Finaccess Group ', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Meet with Chris,  he\'s working on a few pitches and will share more information before the year is out.', date: '07/11/2021', nameName: 'Meeting in Vegas', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com To: cpowers@HL.com Hey Chris, Just let you know that I won’t be making it to NYC. Best, Christine Wilkinson Partner, Cirrus Capital From: Powers, Chris [mailto:cpowers@HL.com] To: cwilkinson@cirruscapitalng.com Subject: NYC Christine, Will you be in NYC for the 2022 Business Services Conference? Best, Chris Powers Director Houlihan Lokey', date: '02/10/2021', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },

                    ];
                }

                else if(this.recordId=='0018c00002j9AfxAAE'){
                    
                    this.headerText = 'All Interactions With Houlihan Lokey'
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Eric Siegert, Chris Powers, Todd Carter', Tags: 'Polyzen, Fuze, TLK Group, Talkdesk, ResultsCX', peopleuser: ''},
                        { dynamicIcon: 'utility:date_input', Details: 'Spoke to Scott and Eric about their acquisition of GCA Altium. Scott said he\'ll share more information as they integrate GCA better with Houlihan Lokey. Scott said Houlihan Lokey will be hiring two new partners within the business services group, Matthew Hudson and Spencer Lippman. Mr Hudson will be located in Baltimore and Mr Lippman in Houston', date: '07/22/2022', nameName: 'Business Service & GCA Altium News', subject: 'www.google.com', Participants: 'Scott Adelson; Eric Siegert', Tags: 'GCA Altium', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: cwilkinson@cirruscapitalng.com Subject: Cirrus Capital - Catching Up Body: Hi Christine, Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA. Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome. We realized it has been quite some time since we last connected and wanted to reach out. It would be great to update you on our latest activity over lunch or dinner, ill be in LA   Best, Chris Powers', date: '06/03/2022', nameName: 'Email: RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Todd Carter', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:call', Details: 'Called Chris but left voice mail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: Siegert, Eric [mailto:esiegert@HL.com] To: cwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. Best, Eric', date: '12/12/2021', nameName: 'Email:Follow Up', subject: 'www.google.com', Participants: 'Eric Siegert', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com To: cpowers@HL.com Hey Chris, Just let you know that I won’t be making it to NYC. Best, Christine Wilkinson Partner, Cirrus Capital From: Powers, Chris [mailto:cpowers@HL.com] To: cwilkinson@cirruscapitalng.com Subject: NYC Christine, Will you be in NYC for the 2022 Business Services Conference? Best, Chris Powers Director Houlihan Lokey', date: '02/10/2021', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },

                    ];
                }

                else if(this.recordId=='a0F8c00000jfUxmEAE'){
                    this.headerText = 'All Interactions With Project Screens'
                    this.data = [
                        
                    { dynamicIcon: 'utility:task', Details: '', date: '02/01/2023', nameName: 'Call Peter Walter', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },                    
                    { dynamicIcon: 'utility:date_input', Details: 'In a strategic shift, the meeting opened with Peter Walter presenting fresh intelligence on a burgeoning opportunity within the payroll and benefits industry itself. "Senture is not just a player; it\'s a game-changer," Peter began, capturing the team\'s interest. He delved into how this enterprise is leveraging AI-driven analytics to revolutionize payroll processing and benefits allocation, setting new industry benchmarks. The innovation wasn\'t just in technology but also in their business model, offering modular solutions adaptable to businesses of varying scales, a flexibility yet unseen by competitors. The deal team leaned in, intrigued by the prospect of investing in a domain they understood, but which was being transformed as they watched.\nPeter then shared critical market analysis, revealing that while the global payroll and benefits industry is expected to grow exponentially, companies harnessing artificial intelligence and data analytics remain the minority, creating a window for significant market capture. Moreover, he disclosed recent chatter about potential regulatory changes favoring transparent and tech-forward payroll systems, information not yet public but verified by his reliable sources. This company, with its cutting-edge approach, not only stands to benefit from these shifts but could also define industry standards moving forward. Energized by the insider insights and the company\'s strategic positioning, the deal team began outlining due diligence parameters, focusing on technological prowess, scalability, and potential market share, fully aware that this deal could set them at the forefront of an industry-wide evolution.', date: '08/05/2022', nameName: 'Intelligence Briefing on Prospective Deal within the Payroll and Benefits Industry', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano, Peter Walter', Tags: 'Senture, Project Screens', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'In a recent briefing with Terry Shaw from The Planet Group, he presented groundbreaking intelligence on "Project Screens" within the payroll and benefits sector.\n\nUnlike Peter Walter\'s focus on AI-driven analytics, Terry shifted our attention towards the integration of blockchain technology in ensuring tamper-proof transaction records and benefits allocation. He elaborated on how the industry is pushing the boundaries by using decentralized ledgers to ensure transparency and security in payroll processing. Furthermore, he highlighted the immense potential for cost-saving, reducing fraudulent claims, and ensuring real-time benefits allocation.\n\nTerry emphasized that this decentralized approach is not just a technological shift but is also likely to change the regulatory landscape and company-client trust dynamics. He concluded by mentioning that while the initial adoption curve might be slow due to the novelty of the technology, early adopters and investors could be poised for a significant advantage in the market.', date: '08/05/2022', nameName: 'Terry Shaw <> Cirrus Capital', subject: 'www.google.com', Participants: 'Christine Wilkinson, Terry Shaw', Tags: 'Senture, Project Screens', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Management Meeting Key takeaways: \n- On-site management meeting \n- Strong financials and market growth \n- New product and services launching in the next two quarters \n- Management team has strong experience in the space \n- Peter was impressed with their technology stack and has ideas how it could expand to enhance Customer experience', date: '07/20/2022', nameName: 'Management Meeting', subject: 'www.google.com', Participants: 'John Barnefield, Brian Wint, Christopher Deaton, Michael Nessler', Tags: 'Senture, Project Screens', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:email', Details: 'From: Nicholas Sbrocchi \nTo: Christine Wilkinson \nCC: Todd Noffke \nSubject: Project Screens – CIM & Process document \n\nHi Christine, \n\nThank you for executing the NDA. \n\nPlease find attached the Confidential Information Memorandum (CIM) and Process Letter, which provides a detailed overview of the opportunity and sets out timing and next steps for the sale. \n\nYou will note that the due date for Non-Binding Indicative Offers is 15th July 2022. \nBest, \nNicholas Sbrocchi', date: '06/16/2022', nameName: 'Project Screens – CIM & Process document', subject: 'www.google.com', Participants: 'Nicholas Sbrocchi, Christine Wilkinson, Todd Noffke', Tags: 'Project Screens', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:email', Details: 'From: Christine Wilkinson \nTo: Nicholas Sbrocchi \nCC: Todd Noffke \nHi Nicholas, \n\nPlease find attached signed NDA from us, please send the CIM and any other relevant material. \n\nBest, \nChristine Wilkinson \n\nFrom: Nicholas Sbrocchi To: Christine Wilkinson \nCC: Todd Noffke \nSubject: Project Screens \nHi Christine, \n\nMy client is a highly profitable call center operator supplying services to government agencies, commercial customers, and large system integrators. \n\n The company has grown at about 32 percent per year since inception in 2003; ’21 revenues were about $94 million with $15 million in EBITDA. \n\nLet me know if you\'re interested in learning more. \n\nBest, \nNicholas Sbrocchi', date: '06/15/2022', nameName: 'RE: Project Screens', subject: 'www.google.com', Participants: 'Nicholas Sbrocchi, Christine Wilkinson, Todd Noffke', Tags: 'Project Screens', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:email', Details: '"From: Nicholas Sbrocchi To: cwilkinson@cirruscapitalng.com \nCC: Todd Noffke \nSubject: Project Screens \nHi Christine, \n\nMy client is a highly profitable call center operator supplying services to government agencies, commercial customers, and large system integrators. \n\nThe company has grown at about 32 percent per year since inception in 2003; ’21 revenues were about $94 million with $15 million in EBITDA. \n\nLet me know if you\'re interested in learning more. \n\nBest, \nNicholas Sbrocchi', date: '06/10/2022', nameName: 'Project Screens', subject: 'www.google.com', Participants: 'Nicholas Sbrocchi, Christine Wilkinson, Todd Noffke', Tags: 'Project Screens', peopleuser: 'click here to view all people' },
        
                    ];
                }

                //a0F8c00000o4SAKEA2 - CLP
                else if(this.recordId=='a0F8c00000o4SAKEA2'){
                    this.headerText = 'All Interactions With Fund Deal 1'
                    this.data = [
                    { dynamicIcon: 'utility:task', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },

                    { dynamicIcon: 'utility:call', Details: 'The purpose of the call was to discuss observations from the due diligence work that was going on. Met with the project team from Cambridge. They shared their draft document with us. Preliminary findings highlighted a couple of high risk areas with relation to geo-political issues', date: '06/08/2023', nameName: 'Due Diligence Support', subject: 'www.google.com', Participants: 'Margot Wirth, Harry Keiley, Vic Kotecha', Tags: '', peopleuser: 'click here to view all people' },

                    { dynamicIcon: 'utility:date_input', Details: 'Met with Margot from OEP to discuss the investment terms. We had red-lined their standard terms and sent it over to them a few weeks back. Margot highlighted areas that they were fine with and also some where there was pushback. She said that their lawyers would be reaching out to our separately to discuss the details', date: '05/01/2023', nameName: 'Investment Terms Review', subject: 'www.google.com', Participants: 'Christine Wilkinson, Mark Stanley, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },

                    { dynamicIcon: 'utility:date_input', Details: 'Had a discussion with the Cambridge project team to agree on the scope of the diligence work. We shared all the documents that had been received. Cambridge introduced their team to us, to be led by Jeff Graham.', date: '04/05/2023', nameName: 'Due Diligence Scope', subject: 'www.google.com', Participants: 'Richard Fisher, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                else if(this.recordId=='a0B8c00001AZWVsEAP'){
                    this.headerText = 'All Interactions With Fund Deal 1'
                    this.data = [
                    { dynamicIcon: 'utility:task', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },

                    { dynamicIcon: 'utility:date_input', Details: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.', date: '06/08/2023', nameName: 'Due Diligence Support with MVision', subject: 'www.google.com', Participants: 'Margot Wirth, Harry Keiley, Vic Kotecha', Tags: '', peopleuser: 'click here to view all people' },

                    { dynamicIcon: 'utility:date_input', Details: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners investment strategies.', date: '06/15/2023', nameName: 'Strategic Insights by Cambridge Associates', subject: 'www.google.com', Participants: 'Christine Wilkinson, Mark Stanley, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },

                    { dynamicIcon: 'utility:date_input', Details: 'Richard had a comprehensive session with One Equity Partners Investor Relations to negotiate the terms of fund participation.', date: '06/23/2022', nameName: 'Investment Terms Negotiation', subject: 'www.google.com', Participants: 'Richard Fisher, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },

                    { dynamicIcon: 'utility:date_input', Details: 'Michele and Margot had a final review of the fund\'s terms, structure, and potential before making a commitment decision.', date: '06/30/2023', nameName: 'Final Review & Commitment Discussion', subject: 'www.google.com', Participants: 'Michele Chandler, Margot Wirth, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }

                //a0F8c00000o4V3eEAE - CLP
                else if(this.recordId=='a0F8c00000o4V3eEAE'){
                    this.headerText = 'All Interactions With Hedge Fund I'
                    this.data = [
                    { dynamicIcon: 'utility:task', Details: 'Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.', date: '06/04/2023', nameName: 'Fund Introduction with One Equity Partners', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.', date: '06/08/2023', nameName: 'Due Diligence Support with MVision', subject: 'www.google.com', Participants: 'Margot Wirth, Harry Keiley, Vic Kotecha', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners investment strategies.', date: '06/15/2023', nameName: 'Strategic Insights by Cambridge Associates', subject: 'www.google.com', Participants: 'Christine Wilkinson, Mark Stanley, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Richard had a comprehensive session with One Equity Partners Investor Relations to negotiate the terms of fund participation.', date: '06/23/2022', nameName: 'Investment Terms Negotiation', subject: 'www.google.com', Participants: 'Richard Fisher, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Michele and Margot had a final review of the fund\'s terms, structure, and potential before making a commitment decision.', date: '06/30/2023', nameName: 'Final Review & Commitment Discussion', subject: 'www.google.com', Participants: 'Michele Chandler, Margot Wirth, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                //0018c00002rOTLNAA4 - CLP
                else if(this.recordId=='0018c00002rOTLNAA4') {
                    this.headerText='All Interactions With Cambridge Associates';
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\n\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\n\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'www.google.com', participants: '', tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Steve to go over the status of their project. Steve mentioned that they expect to share an interim report by middle of the month. He will set up time for us to review their results. The final report is likely to be provide by end of August. They have finished their initial evaluation of all the funds we had provided to them.', date: '06/01/2023', nameName: 'Project Reviewt', subject: 'www.google.com', participants: '', tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.', date: '04/24/2023', nameName: 'Quarterly Catchup', subject: 'www.google.com', participants: '', tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Steve came to our office for our quarterly meeting. Cambridge is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.', date: '08/10/2022', nameName: 'Quarterly Catchup ', subject: 'www.google.com', participants: '', tags: '', peopleuser: 'click here to view all people' },        
                    ]
                }
                //a0F8c00000o4SAKEA2 - CLP
                else if(this.recordId=='a0F8c00000o4VZYEA2'){
                    this.headerText = 'All Interactions With Credit 1'
                    this.data = [
                    { dynamicIcon: 'utility:task', Details: 'Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.', date: '06/04/2023', nameName: 'Fund Introduction with One Equity Partners', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.', date: '06/08/2023', nameName: 'Due Diligence Support with MVision', subject: 'www.google.com', Participants: 'Margot Wirth, Harry Keiley, Vic Kotecha', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners investment strategies.', date: '06/15/2023', nameName: 'Strategic Insights by Cambridge Associates', subject: 'www.google.com', Participants: 'Christine Wilkinson, Mark Stanley, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Richard had a comprehensive session with One Equity Partners Investor Relations to negotiate the terms of fund participation.', date: '06/23/2022', nameName: 'Investment Terms Negotiation', subject: 'www.google.com', Participants: 'Richard Fisher, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Michele and Margot had a final review of the fund\'s terms, structure, and potential before making a commitment decision.', date: '06/30/2023', nameName: 'Final Review & Commitment Discussion', subject: 'www.google.com', Participants: 'Michele Chandler, Margot Wirth, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                //a0F8c00000o4SAPEA2 - CLP
                else if(this.recordId=='a0F8c00000o4SAPEA2'){
                    this.headerText = 'All Interactions With Direct Deal 1'
                    this.data = [
                    { dynamicIcon: 'utility:task', Details: 'Margot Wirth and Robert Lozano had an initial discussion with One Equity Partners to explore the potential of co-investing in Senture.', date: '07/01/2023', nameName: 'Introductory Meeting on Senture Co-Investment', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Christine Wilkinson and Harry Keiley delved deeper into Senture\'s unique selling points and its place in the market.', date: '07/05/2023', nameName: 'Senture\'s Business Model and Value Proposition', subject: 'www.google.com', Participants: 'Christine Wilkinson, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Cambridge Associates shared their insights and findings on the due diligence conducted on Senture.', date: '07/10/2023', nameName: 'Due Diligence with Cambridge Associates', subject: 'www.google.com', Participants: 'Mark Stanley, Margot Wirth, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:email', Details: 'Richard Fisher met with Harry Keiley to hash out the specific terms of the co-investment in Senture.', date: '07/16/2023', nameName: 'Investment Terms and Conditions Discussion', subject: 'www.google.com', Participants: 'Richard Fisher, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:email', Details: 'Michele Chandler, Margot Wirth, and Harry Keiley convened to finalize the co-investment agreement and sign off on the deal.', date: '07/24/2023', nameName: 'Final Review & Agreement Signature', subject: 'www.google.com', Participants: 'Michele Chandler, Margot Wirth, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                else if(this.recordId=='a0p8c000006BHWyAAO'){
                    this.headerText = ''
                    this.data = [
                        { dynamicIcon: 'utility:meeting', Details: 'From: rlozano@cirruscapitals.com \nTo: dcollinger@ssi.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \n\nrelatively flexible that day - please suggest a time that works for you. \n\nThank you, \n\nDel \n\nRobert Lozano \nPartner, Cirrus Capital', date: '01/12/22', nameName: 'Cirrus Capital Follow up', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:meeting', Details: 'From: lmurphy@cirruscapitals.com \nTo: dstreiler@accusitesurgical.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', date: '20/11/22', nameName: 'Cirrus Capital Follow up', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:meeting', Details: 'Thank you for your continued interest in Project Odyssey.  I have attached a process letter outlining next steps and timing for submission of indications of interest.  Please feel free to reach out to us in advance if we can be at all helpful.', date: '20/11/22', nameName: 'Project Odyssey', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:meeting', Details: 'Great to be in touch. \n\nGlad to hear how about the past connectivity and look forward to keeping that going. Yes, as Sash will attest we also know how to treat our Moelis friends well and some fun outings are in order. \n\nA meeting in person next week would be great. Happy to host you at office, or do lunch in Beverly Hills.', date: '20/11/22', nameName: 'Touch Base', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:meeting', Details: 'From: rlozano@cirruscapitals.com \nTo: dcollinger@ssi.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \nrelatively flexible that day - please suggest a time that works for you. \n\nThank you, \nDel \n\nRobert Lozano \n\nPartner, Cirrus Capital', date: '15/11/22', nameName: 'Cirrus Capital Meeting', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:meeting', Details: 'From: lmurphy@cirruscapitals.com \nTo: dstreiler@accusitesurgical.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', date: '15/11/22', nameName: 'Cirrus Capital Meeting', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:call', Details: 'From: lmurphy@cirruscapitals.com \n To: tpaiva@bridgebuscon.com \nTiago, \n\nDo you have time next week to discuss a divestiture opportunity from TalkDesk? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', date: '15/11/22', nameName: 'Call', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:call', Details: 'From: lmurphy@cirruscapitals.com \nTo: jeffrey.milton@paygroup.co.uk \n Hi Jeffrey, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nI look forward to catching up. \n\nBest, \nLauren ', date: '15/11/22', nameName: 'Call', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: '', Tags: '', peopleuser: 'click here to view all people' }, 
                    ];
                }
            }

            // else if(this.recordId=='0018c00002rOVLBAA4'){
            //     this.headerText = 'All Interactions With Citadel'
            //     this.data = [
            //         {
            //             "dynamicIcon": "utility:date_input",
            //             "date": "01/15/2025",
            //             "nameName": "Strategic Alignment Discussion",
            //             "Details": "JPM met with Jonathan Carter to discuss Citadel’s positioning within JPM’s recommended hedge fund list. Topics included Citadel’s 21% ROI, risk-adjusted returns, and co-investment opportunities in AI and renewable energy sectors.",
            //             "subject": "www.google.com",
            //             "Participants": "Jonathan Carter, Lauren Murphy",
            //             "Tags": "Citadel, CalPERS, AI Investments, Renewable Energy, Strategic Alignment"
            //            },
            //            {
            //             "dynamicIcon": "utility:survey",
            //             "date": "01/10/2025",
            //             "nameName": "Q4 2024 Hedge Fund Benchmarking Survey",
            //             "Details": "The following questions and Citadel's responses were logged from JPM’s Q4 2024 Hedge Fund Benchmarking Survey:\n\nSurvey Questions and Responses:\n1. What was the 1-year ROI for 2024?\n- Response: 12%\n2. What is the ESG impact metric for your portfolio (e.g., carbon reduction)?\n- Response: 30% reduction in carbon emissions since 2022\n3. What are the primary sectors of focus?\n- Response: AI, Renewable Energy, and Healthcare\n4. What is the Sharpe Ratio for the fund?\n- Response: 1.8\n5. What percentage of the portfolio is allocated to renewable energy projects?\n- Response: 40%\n6. What is the AUM of the fund?\n- Response: $45 billion\n7. What is the management fee (%)?\n- Response: 1.5%\n8. What is the performance fee (%)?\n- Response: 20%\n9. What is the geographic focus of the fund?\n- Response: North America and Asia\n10. How does the fund rank on JPM’s ESG scale?\n- Response: 85 (out of 100)",
            //             "subject": "www.google.com",
            //             "Participants": "Sophia Bennett, Lauren Murphy",
            //             "Tags": "Citadel, Q4 2024 Survey, ESG Alignment, AI Investments, Renewable Energy"
            //            },
            //            {
            //             "dynamicIcon": "utility:email",
            //             "date": "05/01/2025",
            //             "subject": "www.google.com",
            //             "nameName": "Follow-Up: 2024 Performance Summary",
            //             "Details": "From: Robert Jones (JPM)To: Jonathan Carter (Citadel)Subject: Follow-Up: 2024 Performance SummaryHi Jonathan,Thank you for sharing Citadel’s 2024 performance highlights. Your 12% ROI is impressive, particularly in AI and healthcare sectors. Let’s connect next week to discuss how we can position Citadel for LPs seeking exposure to high-growth funds.Best regards,Robert",
            //             "Participants": "Robert Jones, Jonathan Carter",
            //             "Tags": "Citadel, 2024 ROI, AI Investments, Healthcare, LP Engagement",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:date_input",
            //             "date": "12/20/2024",
            //             "subject": "www.google.com",
            //             "nameName": "Market Volatility Insights",
            //             "Details": "Convened a meeting with Sophia Bennett and JPM’s strategy team to discuss macroeconomic trends and Citadel’s investment approach in 2025. Citadel shared proprietary research on sector-specific risks, which JPM plans to leverage for LP advisory reports.",
            //             "Participants": "Sophia Bennett",
            //             "Tags": "Citadel, Macroeconomic Trends, Sector Risks, LP Advisory",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:call",
            //             "date": "10/12/2024",
            //             "subject": "www.google.com",
            //             "nameName": "LP Collaboration Planning",
            //             "Details": "Discussion between Jonathan Carter and JPM on structuring a collaborative LP roundtable. Topics included key LP concerns, sector preferences, and fund transparency. Citadel agreed to co-host with a focus on AI and renewable energy themes.",
            //             "Participants": "Jonathan Carter",
            //             "Tags": "Citadel, LP Roundtable, AI Investments, Renewable Energy",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:date_input",
            //             "date": "11/30/2024",
            //             "subject": "www.google.com",
            //             "nameName": "Hedge Fund Benchmarking Workshop",
            //             "Details": "Attended a workshop with Sophia Bennett to compare Citadel’s performance against other top hedge funds. Key areas discussed included risk-adjusted returns and sector allocation trends. JPM proposed creating a benchmarking report for LPs.",
            //             "Participants": "Sophia Bennett",
            //             "Tags": "Citadel, Hedge Fund Benchmarking, Sector Allocation, LP Reporting",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:call",
            //             "date": "11/20/2024",
            //             "subject": "www.google.com",
            //             "nameName": "Quarterly LP Update",
            //             "Details": "Conference call between Jonathan Carter and JPM to review Citadel’s quarterly report for LPs. Topics included fund performance, key wins in renewable energy, and AI investments. JPM suggested including benchmarking data for the next report.",
            //             "Participants": "Jonathan Carter",
            //             "Tags": "Citadel, Quarterly Update, Renewable Energy, AI Investments",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:email",
            //             "date": "11/15/2024",
            //             "subject": "www.google.com",
            //             "nameName": "Follow-Up: Co-Investment Opportunity",
            //             "Details": "From: Robert Jones (JPM)To: Sophia Bennett (Citadel)Subject: Follow-Up: Co-Investment OpportunityHi Sophia,Following up on our discussion about co-investment opportunities in healthcare AI startups. Let’s connect next week to review potential firms.Best regards,Robert",
            //             "Participants": "Robert Jones, Sophia Bennett",
            //             "Tags": "Citadel, Co-Investment, Healthcare AI, LP Engagement",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:date_input",
            //             "date": "10/11/2024",
            //             "subject": "www.google.com",
            //             "nameName": "Technology Trends Roundtable",
            //             "Details": "Participated in a roundtable discussion with Jonathan Carter on technology trends. Focused on the impact of generative AI on supply chain management and investment opportunities. Agreed to collaborate on a research paper for LPs.",
            //             "Participants": "Jonathan Carter",
            //             "Tags": "Citadel, Generative AI, Supply Chain, Technology Trends",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:call",
            //             "date": "10/30/2024",
            //             "subject": "www.google.com",
            //             "nameName": "ESG Framework Review",
            //             "Details": "Discussion with Sophia Bennett to refine Citadel’s ESG investment framework. JPM provided feedback on LP priorities, focusing on climate tech and social impact projects. Planned a joint LP presentation to showcase Citadel’s ESG initiatives.",
            //             "Participants": "Sophia Bennett",
            //             "Tags": "Citadel, ESG Investments, Climate Tech, Social Impact",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:date_input",
            //             "date": "10/20/2024",
            //             "subject": "www.google.com",
            //             "nameName": "Emerging Markets Strategy",
            //             "Details": "Held a strategy session with Jonathan Carter to discuss Citadel’s expansion into emerging markets. Topics included geopolitical risks, sector-specific opportunities, and LP preferences. Follow-up scheduled to finalize the strategy report.",
            //             "Participants": "Jonathan Carter",
            //             "Tags": "Citadel, Emerging Markets, Geopolitical Risks, Strategy Development",
            //             "peopleuser": "click here to view all people"
            //            },
            //            {
            //             "dynamicIcon": "utility:email",
            //             "date": "10/10/2024",
            //             "subject": "www.google.com",
            //             "nameName": "Research Summary: Renewable Energy",
            //             "Details": "From: Robert Jones (JPM)To: Jonathan Carter (Citadel)Subject: Research Summary: Renewable EnergyHi Jonathan,Attached is the research summary on renewable energy investments in emerging markets. Let me know if this aligns with Citadel’s goals for 2025.Best regards,Robert",
            //             "Participants": "Robert Jones, Jonathan Carter",
            //             "Tags": "Citadel, Renewable Energy, Emerging Markets, Research Summary",
            //             "peopleuser": "click here to view all people"
            //            }

                    
            //     ];
            // }
            else if(this.timeRef==true){
                if(this.recordId=='0018c00002q9yZTAAY') {
                    if(this.timeRefname=='5'){
                        this.headerText = 'All Interactions With One Equity Partners';
                        this.data=[
                            { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '03/08/2023', nameName: 'Meeting with Cambridge', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Margot Wirth, Tiffany Black', Tags: 'One Equity Partners, Catalyst Partners, Brillio Technologies, Cambridge Associates, OEP Growth Fund VII, Vista Equity Buyout III ', peopleuser: 'click here to view all people'},
                        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with Margot at Allianz team Main discussion points: \n• We discussed Cirrus IR Fund III performance \n• We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector. We then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they\’ve finished reviewing the first set of documents. Margot they they\’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month', date: '01/10/2022', nameName: 'Discuss Fund IV and Fund III', subject: 'www.google.com', Participants: 'Margot Wirth, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates', peopleuser: 'click here to view all people' },

                        { dynamicIcon: 'utility:date_input', Details: 'From: rfisher@cirruscapitals.com To: Margot Wirth [mailto:mwirth@allianz.com] Great. Tomorrow at 1pm ET works well. Will send invite now. Look forward to connecting. Richard Fisher Partner Cirrus Capitals O: 310.228.9579 |M: 650.464.0793 rfisher@cirruscapitals.com <mailto:rfisher@cirruscapitals.com> | www.cirruscapitals.com From: Margot Wirth [mailto:mwirth@Allianz.com] Sent: Tuesday, October 31, 2017 12:55 PM To: Fisher, Richard <rfisher@cirruscapitals.com> Subject: RE: Catching Up Hi Margot, Good to hear from you. I am free tomorrow before 130pm ET or Thursday afternoon ET. Let me know if any of these times work for you. Look forward to catching up. Regards, Margot', date: '08/08/2022', nameName: 'Quarterly Performance', subject: 'www.google.com', Participants: 'Margot Wirth, Michael Yager, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates ', peopleuser: 'click here to view all people' },

                        { dynamicIcon: 'utility:email', Details: 'Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities: - Senture - Aksia - Fund IV They defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon', date: '08/08/2022', nameName: 'Quarterly Catchup Call ', subject: 'www.google.com', Participants: 'Margot Wirth, Michael Yager, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates ', peopleuser: 'click here to view all people' },

                        { dynamicIcon: 'utility:email', Details: 'Presented the Senture opportunity to Michael and Tiffany. They mentioned that the renewables sector is of interest to them. They had read up the documents we had shares and had specific questions about the investment horizon, covenents, management fees etc. While we answered many of the questions, we also told them that we will set up a followup meeting in a few week with all the closing documents', date: '07/20/2022', nameName: 'Investment Opportunities', subject: 'www.google.com', Participants: 'Michael Yager, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates', peopleuser: 'click here to view all people' },
                        ]
                    }
                    else if(this.timeRefname=='3'){
                        this.headerText = 'All Interactions With One Equity Partners';
                        this.data=[
                            { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\n\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\n\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Tiffany Black, Chris Powers', Tags: 'One Equity Partners, Catalyst Partners, Brillio Technologies, Cambridge Associates, OEP Growth Fund VII, Vista Equity Buyout III', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.', date: '06/24/2023', nameName: 'Discuss Market Trends', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'John Powers, Raj Singh', Tags: 'Mercer Consulting, Vista Equity Partners, Catalyst Partners, One Equity Partners', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Meeting with OEP to discuss the performance of their portfolio. They are seeing mixed returns so far as the economy struggles to come out of the pandemic. We had a side bar on how some of the other funds like Vista seem to be doing much better', date: '11/8/2022', nameName: 'Performance Review', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Margot Wirth, Harry Keiley', Tags: 'One Equity Partners, Vista Equity Partners', peopleuser: 'click here to view all people' },
                        ]
                    }

                    
                    
                }

                else if(this.recordId=='0018c00002rOVLBAA4'){
                    if(this.timeRefname=='6'){
                        this.headerText = 'All Interactions With CalPERS';
                        this.data=[
                            {
                                "dynamicIcon": "utility:date_input",
                                "date": "01/15/2025",
                                "nameName": "Strategic Alignment Discussion",
                                "Details": "Met with Jonathan Carter (Citadel) and Marcie Frost (CalPERS) to discuss CalPERS’ strategic objectives for 2025. Citadel showcased its AI-driven investments and renewable energy portfolio. Agreed to explore a potential allocation to Citadel’s flagship fund.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Marcie Frost",
                                "Tags": "Citadel, CalPERS, AI Investments, Renewable Energy, Strategic Alignment"
                               },
                               {
                                "dynamicIcon": "utility:survey",
                                "date": "01/10/2025",
                                "nameName": "Performance Benchmarking",
                                "Details": "Held a call between Sophia Bennett (Citadel) and Marcie Frost (CalPERS) to discuss Citadel’s 2024 performance metrics. CalPERS expressed interest in understanding Citadel’s approach to risk-adjusted returns. Follow-up planned to share a detailed performance report.",
                                "subject": "www.google.com",
                                "Participants": "Sophia Bennett, Marcie Frost",
                                "Tags": "Citadel, CalPERS, Performance Benchmarking, Risk-Adjusted Returns"
                               },
                               {
                                "dynamicIcon": "utility:email",
                                "date": "05/01/2025",
                                "nameName": "Follow-Up: ESG Strategy",
                                "Details": "From: Sophia Bennett (Citadel)To: Marcie Frost (CalPERS)Subject: Follow-Up: ESG StrategyHi Marcie,Thank you for the productive discussion on ESG initiatives. Attached is an overview of Citadel’s ESG-focused projects. Let me know if you'd like to discuss further.Best regards,Sophia",
                                "subject": "www.google.com",
                                "Participants": "Sophia Bennett, Marcie Frost",
                                "Tags": "Citadel, CalPERS, ESG Investments, Renewable Energy, Follow-Up"
                               },
                               {
                                "dynamicIcon": "utility:date_input",
                                "date": "12/20/2024",
                                "nameName": "Emerging Markets Roundtable",
                                "Details": "Participated in a roundtable with Jonathan Carter (Citadel) and Marcie Frost (CalPERS) to discuss investment opportunities in emerging markets. Citadel presented insights into its renewable energy projects in Asia. CalPERS shared its priorities for geographic diversification.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Marcie Frost",
                                "Tags": "Citadel, CalPERS, Emerging Markets, Renewable Energy, Geographic Diversification"
                               },
                               {
                                "dynamicIcon": "utility:call",
                                "date": "10/12/2024",
                                "nameName": "Co-Investment Opportunities",
                                "Details": "Discussed potential co-investment opportunities between Citadel and CalPERS. Focused on collaborative projects in healthcare AI and renewable energy. Agreed to structure a detailed proposal for joint initiatives targeting emerging markets.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Marcie Frost",
                                "Tags": "Citadel, CalPERS, Co-Investment, Healthcare AI, Renewable Energy"
                               },
                               {
                                "dynamicIcon": "utility:email",
                                "date": "01/12/2024",
                                "nameName": "Introduction to Citadel’s Capabilities",
                                "Details": "From: Jonathan Carter (Citadel)To: Marcie Frost (CalPERS)Subject: Introduction to Citadel’s CapabilitiesHi Marcie,It was great connecting at the recent LP roundtable. I wanted to share an overview of Citadel’s flagship fund and performance highlights. Looking forward to your feedback.Best regards,Jonathan",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Marcie Frost",
                                "Tags": "Citadel, CalPERS, Introduction, Fund Overview, Performance Highlights"
                               }
                        ]
                    }

                    else if(this.timeRefname=='12'){
                        this.headerText = 'Interactions';
                        this.data=[
                            {
                                "dynamicIcon": "utility:date_input",
                                "date": "02/15/2025",
                                "nameName": "Citadel's AI Investment Strategy Review",
                                "Details": "JPM met with Jonathan Carter (Citadel) to discuss Citadel’s AI-driven investment strategies. Topics included recent deployments in quantitative trading models, expansion into AI-enhanced portfolio management, and new data partnerships.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Lauren Murphy",
                                "Tags": "Citadel, AI Investments, Quant Trading, Portfolio Management"
                               },
                               {
                                "dynamicIcon": "utility:survey",
                                "date": "10/02/2025",
                                "nameName": "Q1 2025 Hedge Fund Benchmarking Survey",
                                "Details": "Citadel responded to JPM’s latest benchmarking survey: ROI 14%, ESG impact metric 25% carbon reduction since 2022, primary sectors AI, Renewable Energy, Fixed Income, Sharpe Ratio 1.9, AUM $48B, management fee 1.4%, performance fee 18%.",
                                "subject": "www.google.com",
                                "Participants": "Sophia Bennett, Lauren Murphy",
                                "Tags": "Citadel, Q1 2025 Survey, ESG, AI, Fixed Income"
                               },
                               {
                                "dynamicIcon": "utility:email",
                                "date": "05/02/2025",
                                "nameName": "Follow-Up: Quantitative Trading Developments",
                                "Details": "From: Lauren Murphy (JPM) - To: Sophia Bennett (Citadel) - Subject: Follow-Up: Quantitative Trading Developments - Hi Sophia, Thank you for the discussion on Citadel’s new quant trading models. Attached is a brief on JPM’s analysis of similar strategies. Let’s discuss next steps in the coming weeks. Best, Lauren",
                                "subject": "www.google.com",
                                "Participants": "Lauren Murphy, Sophia Bennett",
                                "Tags": "Citadel, Quant Trading, Follow-Up, AI Strategy"
                               },
                               {
                                "dynamicIcon": "utility:date_input",
                                "date": "01/25/2025",
                                "nameName": "Fixed Income Strategy and ESG Integration",
                                "Details": "Citadel provided insights on fixed income arbitrage opportunities and their increased exposure to sustainable bonds. The discussion highlighted emerging market sovereign debt and opportunities in carbon credit-backed securities.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Lauren Murphy",
                                "Tags": "Citadel, Fixed Income, ESG Investments, Carbon Credits"
                               },
                               {
                                "dynamicIcon": "utility:call",
                                "date": "01/15/2025",
                                "nameName": "Co-Investment in Renewable Energy",
                                "Details": "Discussed potential co-investments in offshore wind and hydrogen projects between Citadel and JPM LPs. JPM is reviewing feasibility for structured deals.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Lauren Murphy",
                                "Tags": "Citadel, Renewable Energy, Co-Investment, ESG"
                               },
                               {
                                "dynamicIcon": "utility:email",
                                "date": "10/01/2025",
                                "nameName": "Introduction to Citadel’s ESG Framework",
                                "Details": "From: Jonathan Carter (Citadel) - To: Lauren Murphy (JPM) - Subject: Introduction to Citadel’s ESG Framework - Hi Lauren, Great to connect last week. Here’s a breakdown of our new ESG-aligned funds and sustainability strategy. Looking forward to your thoughts. Best, Jonathan",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Lauren Murphy",
                                "Tags": "Citadel, ESG Investments, Sustainability Strategy"
                               },
                               {
                                "dynamicIcon": "utility:date_input",
                                "date": "12/20/2024",
                                "nameName": "AI & Systematic Trading Strategy Review",
                                "Details": "Discussion focused on machine learning-driven trade execution models and algorithmic arbitrage in high-frequency trading. JPM is exploring potential knowledge-sharing opportunities.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Lauren Murphy",
                                "Tags": "Citadel, AI Investments, Systematic Trading, High-Frequency Trading"
                               },
                               {
                                "dynamicIcon": "utility:survey",
                                "date": "12/15/2024",
                                "nameName": "Q4 2024 Hedge Fund Performance Review",
                                "Details": "Citadel reported a Sharpe Ratio of 1.85, with a focus on AI-driven portfolio adjustments, ESG compliance, and regional allocations.",
                                "subject": "www.google.com",
                                "Participants": "Sophia Bennett, Lauren Murphy",
                                "Tags": "Citadel, Q4 2024 Survey, Performance Metrics, ESG Alignment"
                               },
                               {
                                "dynamicIcon": "utility:call",
                                "date": "10/12/2024",
                                "nameName": "Emerging Market Debt Opportunities",
                                "Details": "Citadel provided insights into Asian sovereign bonds and private credit structures JPM is considering for LP allocations.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Lauren Murphy",
                                "Tags": "Citadel, Fixed Income, Emerging Markets, Private Credit"
                               },
                               {
                                "dynamicIcon": "utility:email",
                                "date": "05/12/2024",
                                "nameName": "AI Trading Strategy Overview",
                                "Details": "From: Sophia Bennett (Citadel) - To: Lauren Murphy (JPM) - Subject: AI Trading Strategy Overview - Hi Lauren, Attached is a summary of Citadel’s AI-powered risk models. Let me know if you’d like to set up a deeper dive session. Best, Sophia",
                                "subject": "www.google.com",
                                "Participants": "Sophia Bennett, Lauren Murphy",
                                "Tags": "Citadel, AI Investments, Trading Models"
                               },
                               {
                                "dynamicIcon": "utility:date_input",
                                "date": "11/20/2024",
                                "nameName": "Annual Strategy Meeting – Citadel & JPM",
                                "Details": "Annual discussion on Citadel’s fund performance, risk exposure, and upcoming market trends. Special focus on energy transition and digital assets.",
                                "subject": "www.google.com",
                                "Participants": "Jonathan Carter, Lauren Murphy",
                                "Tags": "Citadel, Annual Review, Risk Management, Market Trends"
                               },
                               {
                                "dynamicIcon": "utility:survey",
                                "date": "10/11/2024",
                                "nameName": "Hedge Fund Liquidity & Risk Survey",
                                "Details": "Citadel’s response highlighted market liquidity strategies and counterparty risk mitigation policies.",
                                "subject": "www.google.com",
                                "Participants": "Sophia Bennett, Lauren Murphy",
                                "Tags": "Citadel, Liquidity Management, Risk Mitigation"
                               }
                        ]
                    }

                    }


                    else if(this.recordId=='0018c0000341ax8AAA'){
                        if(this.timeRefname=='6'){
                            this.headerText = 'Interactions'
                            this.data = [
                                {
                                    "dynamicIcon": "utility:date_input",
                                    "date": "01/15/2025",
                                    "nameName": "Strategic Alignment Discussion",
                                    "Details": "Met with Jonathan Carter (Citadel) and Marcie Frost (CalPERS) to discuss CalPERS’ strategic objectives for 2025. Citadel showcased its AI-driven investments and renewable energy portfolio. Agreed to explore a potential allocation to Citadel’s flagship fund.",
                                    "subject": "www.google.com",
                                    "Participants": "Jonathan Carter, Marcie Frost",
                                    "Tags": "Citadel, CalPERS, AI Investments, Renewable Energy, Strategic Alignment"
                                },
                                {
                                    "dynamicIcon": "utility:survey",
                                    "date": "01/10/2025",
                                    "nameName": "Performance Benchmarking",
                                    "Details": "Held a call between Sophia Bennett (Citadel) and Marcie Frost (CalPERS) to discuss Citadel’s 2024 performance metrics. CalPERS expressed interest in understanding Citadel’s approach to risk-adjusted returns. Follow-up planned to share a detailed performance report.",
                                    "subject": "www.google.com",
                                    "Participants": "Sophia Bennett, Marcie Frost",
                                    "Tags": "Citadel, CalPERS, Performance Benchmarking, Risk-Adjusted Returns"
                                },
                                {
                                    "dynamicIcon": "utility:email",
                                    "date": "05/01/2025",
                                    "nameName": "Follow-Up: ESG Strategy",
                                    "Details": "From: Sophia Bennett (Citadel)To: Marcie Frost (CalPERS)Subject: Follow-Up: ESG StrategyHi Marcie,Thank you for the productive discussion on ESG initiatives. Attached is an overview of Citadel’s ESG-focused projects. Let me know if you'd like to discuss further.Best regards,Sophia",
                                    "subject": "www.google.com",
                                    "Participants": "Sophia Bennett, Marcie Frost",
                                    "Tags": "Citadel, CalPERS, ESG Investments, Renewable Energy, Follow-Up"
                                },
                                {
                                    "dynamicIcon": "utility:date_input",
                                    "date": "12/20/2024",
                                    "nameName": "Emerging Markets Roundtable",
                                    "Details": "Participated in a roundtable with Jonathan Carter (Citadel) and Marcie Frost (CalPERS) to discuss investment opportunities in emerging markets. Citadel presented insights into its renewable energy projects in Asia. CalPERS shared its priorities for geographic diversification.",
                                    "subject": "www.google.com",
                                    "Participants": "Jonathan Carter, Marcie Frost",
                                    "Tags": "Citadel, CalPERS, Emerging Markets, Renewable Energy, Geographic Diversification"
                                },
                                {
                                    "dynamicIcon": "utility:call",
                                    "date": "10/12/2024",
                                    "nameName": "Co-Investment Opportunities",
                                    "Details": "Discussed potential co-investment opportunities between Citadel and CalPERS. Focused on collaborative projects in healthcare AI and renewable energy. Agreed to structure a detailed proposal for joint initiatives targeting emerging markets.",
                                    "subject": "www.google.com",
                                    "Participants": "Jonathan Carter, Marcie Frost",
                                    "Tags": "Citadel, CalPERS, Co-Investment, Healthcare AI, Renewable Energy"
                                },
                                {
                                    "dynamicIcon": "utility:email",
                                    "date": "01/12/2024",
                                    "nameName": "Introduction to Citadel’s Capabilities",
                                    "Details": "From: Jonathan Carter (Citadel)To: Marcie Frost (CalPERS)Subject: Introduction to Citadel’s CapabilitiesHi Marcie,It was great connecting at the recent LP roundtable. I wanted to share an overview of Citadel’s flagship fund and performance highlights. Looking forward to your feedback.Best regards,Jonathan",
                                    "subject": "www.google.com",
                                    "Participants": "Jonathan Carter, Marcie Frost",
                                    "Tags": "Citadel, CalPERS, Introduction, Fund Overview, Performance Highlights"
                                }
                            ]
                        }
                        }
                    

                

                else if(this.recordId=='0038c00002noffhAAA')
                    {
                        this.headerText='All Interactions With Bill Gosling Outsourcing';
                        this.data = [
                            { dynamicIcon: 'utility:date_input', Details: 'Spoke to Chris. \n He\'s recovered from a bad back which he injured while skiiing.\n  Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies.\n  Will connect again in a month.', date: '08/08/22', nameName: 'BPO Connect', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Danny Gross, TLK Group', peopleuser: 'click here to view all people' },
                        ];
                    }
                    else if(this.recordId=='0018c00002TNXjcAAH'){
                        this.headerText='Interaction Details';
                        this.data = [
                            { dynamicIcon: 'utility:date_input', Details: 'Met with Chris Powers and Todd Carter in our offices. The agenda was to discuss our interest in the CX AI space. Chris mentioned that they have been seeing increased activity in this area, especially in the last few years with the advent of more powerful AI technologies. He mentioned Senture, and GCS as two firms that might be of interest for us', date: '09/21/2022', nameName: 'CX Market', subject: 'https://cirruscapital.lightning.force.com/lightning/r/Task/00T8c00003xeYwdEAE/view', Participants: 'Todd Carter, Chris Powers', Tags: 'Senture, GCS', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Has a call with Todd Carter. He spoke about some of the changes going on within HL, as well as his shift to the customer experience sector. He was asking if we had heard about Senture, which seems to be one of the companies he is managing. He mentioned that he will set up a meeting this fall where he will present their outlook on this market', date: '05/02/2022', nameName: 'Catch Up', subject: 'https://cirruscapital.lightning.force.com/lightning/r/Task/00T8c00003xeYyAEAU/view', Participants: 'Todd Carter', Tags: 'Senture', peopleuser: 'click here to view all people' },
                        ];
                    }
                    else if(this.recordId=='0018c00002KHLpBAAX'){
                        if(this.timeRefname=='Senture'){
                            this.headerText='Senture Interactions';
                            this.data = [
                                { dynamicIcon: 'utility:date_input', Details: 'Met with Chris Powers and Todd Carter in our offices. The agenda was to discuss our interest in the CX AI space. Chris mentioned that they have been seeing increased activity in this area, especially in the last few years with the advent of more powerful AI technologies. He mentioned Senture, and GCS as two firms that might be of interest for us', date: '09/21/2022', nameName: 'CX Market', subject: 'https://cirruscapital.lightning.force.com/lightning/r/Task/00T8c00003xeYwdEAE/view', Participants: 'Todd Carter, Chris Powers', Tags: 'Senture, GCS', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:date_input', Details: 'Has a call with Todd Carter. He spoke about some of the changes going on within HL, as well as his shift to the customer experience sector. He was asking if we had heard about Senture, which seems to be one of the companies he is managing. He mentioned that he will set up a meeting this fall where he will present their outlook on this market', date: '05/02/2022', nameName: 'Catch Up', subject: 'https://cirruscapital.lightning.force.com/lightning/r/Task/00T8c00003xeYyAEAU/view', Participants: 'Todd Carter', Tags: 'Senture', peopleuser: 'click here to view all people' }
                            ];
                        }
                        else
                        {
                            this.headerText='Interaction Details';
                            this.data = [
                                { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com ]\nTo: cwilkinson@cirruscapitals.com \n\nThanks, Todd. \n\nChristine, as Tom noted, nothing going on with Stadion Money Management at this moment. Happy to connect on this and more generally in the coming week(s). \n\nI might have something else of interest, Bill Gosling Outsourcing, let me know when you’re free to connect. \nBest, \nChris', date: '10/21/2022', nameName: 'Re: Stadion Money Management', subject: 'www.google.com', Participants: 'Todd Carter, Chris Powers', Tags: 'Stadion Money Management, Bill Gosling Outsourcing', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:email', Details: 'From: tbattersby@HL.com \nTo: cwilkinson@cirruscapitals.com \n\nHi Christine, \n\nThanks for the note. Looping in my colleague, Chris Powers, who is closest to this opportunity. I will let him provide an update. \n\nBest, \nTodd', date: '10/20/2022', nameName: 'Re: Stadion Money Management', subject: 'www.google.com', Participants: 'Todd Carter, Chris Powers', Tags: 'Stadion Money Management', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitals.com \nTo: tbattersby@HL.com \nTodd, \n\nHope you had a good long weekend. \n\nBriefly, I understand you guys have the mandate for Stadion Money Management, the Crown Capital Partners owned portfolio company. Although early, wanted to make sure we stay in front of best person handling this process internally. \n\nThanks! \nChristine', date: '10/19/2022', nameName: 'Stadion Money Management', subject: 'www.google.com', Participants: 'Todd Carter', Tags: 'Stadion Money Management', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:date_input', Details: 'Todd and Chris visited our offices today to discuss what they are seeing the in the Wealth Management space. They will be sharing their presentation later next week. Their outlook about the market is quite bullish and they are seeing new disrupters entering in the past few years. They mentioned that some firms that we might want to keep an eye on are Stadion Money Management, Driscall Advisors and TrueTech Advisors', date: '03/10/2022', nameName: 'Market Outlook', subject: 'www.google.com', Participants: 'Todd Carter, Chris Powers', Tags: 'Stadion Money Management, Driscall Advisors, TrueTech Advisors', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:date_input', Details: 'Todd had blocked some time for us to catch up on the overall relationship. He mentioned that they are creating a team to focus on the Wealth Management space. This has come about after they had discussions with several firms like Stadion Money Management', date: '06/06/2021', nameName: 'CatchUp', subject: 'www.google.com', Participants: 'Todd Carter', Tags: 'Stadion Money Management', peopleuser: 'click here to view all people' },
                           
                            ];
                        }
                    }
                    else if(this.recordId=='a0F8c00000jfUxmEAE'){
                            this.headerText='Project Screens - Brian Cole Ref';
                            this.data = [
                                { dynamicIcon: 'utility:call', Details: 'Brian called to tell me he\'s finally made contact with Michael, took so long due to Michael traveling through Africa on Safari. They\'re planning to meet up over dinner when next time they\'re in the same city. Should be within a month. Will follow up soon.', date: '06/04/22', nameName: 'Senture Update', subject: 'www.google.com', Participants: 'Brian Cole, Michael Nessler', Tags: 'Robert W. Baird, Senture, Project Screen', peopleuser: 'click here to view all people' },
                            ];
                       
                    }
            }
            else if(this.tier==true)
            {
              
                    if(this.recordId=='a0F8c00000jfUxmEAE'){
                            this.headerText='Project Screens - Brian Cole Ref';
                            this.data = [
                                { dynamicIcon: 'utility:call', Details: 'Brian called to tell me he\'s finally made contact with Michael, took so long due to Michael traveling through Africa on Safari. They\'re planning to meet up over dinner when next time they\'re in the same city. Should be within a month. Will follow up soon.', date: '06/04/22', nameName: 'Senture Update', subject: 'www.google.com', Participants: 'Brian Cole, Michael Nessler', Tags: 'Robert W. Baird, Senture, Project Screen', peopleuser: 'click here to view all people' },
                            ];
                       
                    }
            }
            else{ 
                 if(this.recordId=='0018c00002KHLpBAAX')
                    {
                        this.headerText='Meetings and Calls With Houlihan Lokey';
                        this.data = [];
                    }
                    else if(this.recordId=='0018c00002TNXjcAAH'){
                        this.headerText='Meetings and Calls With Senture';
                        this.data = [
                            ];
                    }
                    else if(this.recordId=='0038c00002noffhAAA'){
                        this.headerText='Meetings and Calls With Chris Powers';
                        this.data = [];
                    }
                    else{
                        this.data = [
                       ];
                    }
            }
    }

    

    /*popups overlapping sol*/
    handleNoteClick() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }

    renderedCallback() {
        console.log(this.isRendered);
        const style = document.createElement('style');
        style.innerText = `{
            .tab-ht .slds-table td:last-child{
                color: #585858; 
                height:41px;
        }`;
        let lineClamp = document.createElement('style');
        let SubjectlineClamp = document.createElement('style');
        
        let butnText = document.createElement('style');     
        butnText.innerText = `.viewallScreen .slds-button {
               text-align: left;
               line-height: 18px;
               white-space: nowrap;
               text-overflow: ellipsis;
               max-width: 100%;
               display: block;
               overflow: hidden;
        }
        .viewallScreen .slds-table_bordered tbody td, .slds-table_bordered tbody th, .slds-table--bordered tbody td, .slds-table--bordered tbody th{
               height: 41px !important;
        }
        .text-black button.slds-button{
               color: inherit !important;
               white-space: nowrap;
               text-overflow: ellipsis;
               max-width: 100%;
               display: block;
               overflow: hidden;
               border: none;
        }
        .text_decor:hover{
            text-decoration : underline;
            color:#355d96;
        }
        .detail-text button.slds-button{
            cursor:text;
        }
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen .slds-is-resizable .slds-th__action:focus,
        .viewallScreen .slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen .slds-table th:focus,
        .viewallScreen .slds-table th.slds-has-focus,
        .viewallScreen .slds-table [role="gridcell"]:focus,
        .viewallScreen .slds-table [role="gridcell"].slds-has-focus,
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
        .viewallScreen .slds-button:focus, .slds-th__action:focus, .slds-th__action:hover,
        .viewallScreen .slds-table tr:hover{
              box-shadow: none !important;
        } 
        .viewallScreen .slds-th__action:focus, .slds-th__action:hover{
                background: #f3f3f3 !important; 
        }
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td,
        .viewallScreen .slds-table_header-fixed tbody tr td, .viewallScreen .slds-table_header-fixed tbody tr th, .viewallScreen .slds-table--header-fixed tbody tr td, .viewallScreen .slds-table--header-fixed tbody tr th{
            background: none !important;
        }
        .viewallScreen tr.slds-hint-parent, .viewallScreen tr.slds-hint-parent:hover{
            background: #fff !important; 
        }
        .viewallScreen .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
            box-shadow: none !important;   
        }
        .viewallScreen td.slds-text-body_regular:hover, .viewallScreen td.slds-text-body_regular:focus, .viewallScreen .slds-table tbody tr.slds-is-selected>td:hover, .slds-table tbody tr.slds-is-selected>th:hover{
            box-shadow: none !important;
        }
        .viewallScreen .slds-table th:focus, .viewallScreen .slds-table th.slds-has-focus, .viewallScreen .slds-table [role=gridcell]:focus, .viewallScreen .slds-table [role=gridcell].slds-has-focus, .viewallScreen .slds-has-focus .slds-th__action{
            box-shadow:none !important;
            background-color:#f3f3f3;
        }
        .viewallScreen span.slds-th__action, .viewallScreen span.slds-th__action:hover,.viewallScreen span.slds-th__action:focus ,.viewallScreen slds-th__action:focus, .viewallScreen .slds-th__action:hover{
            background-color:#f3f3f3;
        }
        .viewallScreen .slds-button:active{
            border:none;
        }
        `;
            this.template.querySelector('lightning-datatable').appendChild(butnText);
            this.template.querySelector('lightning-datatable').appendChild(lineClamp);
            this.template.querySelector('lightning-datatable').appendChild(SubjectlineClamp);
            this.template.querySelector('.main-Container-alltheme')?.appendChild(style);
    }

    
}