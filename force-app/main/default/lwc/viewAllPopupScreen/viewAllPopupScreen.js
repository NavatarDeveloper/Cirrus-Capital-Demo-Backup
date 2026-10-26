import { api, LightningElement, track } from 'lwc';
import { helper } from './viewAllPopupScreenHelper.js';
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




export default class ViewAllPopupScreen extends LightningElement {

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
        { label: 'Type', type: 'text',initialWidth: 50, cellAttributes: { alignment: 'center' ,iconName: {fieldName: 'dynamicIcon'}}, hideDefaultActions: true,  }, 
    
        { label: 'Date', fieldName: 'date', type: 'text', initialWidth: 110, sortable: false,wrapText: true,hideDefaultActions: false,class: { fieldName: 'slds-border_left' }},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' } } },

        { label: 'Details', fieldName: 'Details',wrapText: true,hideDefaultActions: false, initialWidth: 450,type: 'text', typeAttributes: { label: { fieldName: 'Details' }, target: '_blank',name:'Details', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-black detail-text'}},
    
        { label: 'Participants', fieldName: 'Participants', type: 'button',wrapText: true,hideDefaultActions: false, variant: 'base',typeAttributes: {label: {fieldName: 'Participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'Participants'}}},
        
        { label: 'Tags', fieldName: 'Tags',wrapText: true,hideDefaultActions: false, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'Tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'Tags'}}},
    ];

    
    isClickOutside() {
        var modal = document.getElementById('id01');
        window.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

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
        if (event.detail.row.nameName === 'Growth Discussions') {
            const objChild = this.template.querySelector('c-all-Interaction-View-Pop');
            objChild.displayCaraosal = true;
            objChild.openModal3(this.recordId);
        }
        else if(event.detail.row.nameName === 'Initial Meeting') {
            const objChild = this.template.querySelector('c-all-Interaction-View-Pop');
            objChild.displayCaraosal = true;
            objChild.openModal1(this.recordId);
        }
        else if (event.detail.action.name === 'references') {
            const objChild = this.template.querySelector('c-references-List');
            objChild.openModal();
        }
        else if(event.detail.action.name === 'participanttag') {
            const objChild = this.template.querySelector('c-all-Interaction-Pop');
            objChild.openModal();
        }
        
        else if(event.detail.action.name === 'callname') {
            const objChild = this.template.querySelector('c-all-Interaction-View-Pop');
            objChild.displayCaraosal = true;
            objChild.openModal(this.recordId);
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
        this.isModalOpen = false;
        console.log('recid '+this.recordId);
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
                if(this.recordId=='0018c00002KH2p9AAD') {
                    this.headerText = 'All Interactions With Margot Wirth';
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.There was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Jack and Liz to go over their fund performance. They have been aggressively acquiring companies for the first half of this year. Jack mentioned that there are some good deals in the pipeline that they are very optimistic about. Some of these are distressed assets, struggling through the pandemic, but have strong core fundamentals.', date: '07/01/2023', nameName: 'Performance Review', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.', date: '06/24/2023', nameName: 'Discuss Market Trends', subject: 'www.google.com', Participants: '',Tags:"", peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Jack and Liz came to our office for our quarterly meeting. Vista is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.', date: '05/01/2023', nameName: 'Quarterly Catchup', subject: 'www.google.com', Participants: '', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                if(this.recordId=='0038c00003M3Cy9AAF') {
                    this.headerText = 'All Interactions With Margot Wirth';
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Margot met with Cambridge Associates for a detailed review of the last quarter\'s performance and projections.', date: '06/06/2023', nameName: 'Quarterly Performance Review with Cambridge Associates', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano', Tags: 'Cambridge Associates', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot had an introductory meeting with representatives from Polyzen to discuss co-investment opportunities.', date: '06/12/2023', nameName: 'Polyzen Co-investment Meeting', subject: 'www.google.com', Participants: 'Margot Wirth, Christine Wilkinson', Tags: 'Polyzen', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot collaborated with MVision, focusing on due diligence processes and potential risks in the current investment landscape.', date: '06/26/2022', nameName: 'MVision\'s Due Diligence Overview', subject: 'www.google.com', Participants: 'Margot Wirth, Mark Stanley',Tags:"Mvision", peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot held a strategic phone call with Senture to understand their perspective on upcoming co-investment projects.', date: '07/10/2022', nameName: 'Senture Investment Strategy Call', subject: 'www.google.com', Participants: 'Margot Wirth, Michele Chandler',Tags:'Senture', peopleuser: 'click here to view all people' },
            
                        { dynamicIcon: 'utility:date_input', Details: 'Margot met with Aksia to delve deeper into fintech co-investment opportunities, evaluating the technology landscape.', date: '07/18/2023', nameName: 'Aksia\'s Fintech Co-investment Review', subject: 'www.google.com', Participants: 'Margot Wirth, Richard Fisher, Christopher Ailman', Tags: 'Aksia', peopleuser: 'click here to view all people' },
                    ];
                }
                if(this.recordId=='0018c00002q9yZTAAY') {
                    this.headerText = 'All Interactions With One Equity Partners';
                    // this.data = [
                        
                    //     { dynamicIcon: 'utility:date_input', Details: 'lllMet with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano', Tags: 'One Equity Partners, Catalyst Partners, Brillio Technologies,Cambridge Associates, OEP Growth Fund VII, Vista Equity Buyout III', peopleuser: 'click here to view all people' },
            
                    //     { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with Margot and Tiffany. We discussed our possible commitment to OEP Growth Fund VII. Margot mentioned that Fund VII was going to be in line with Fund VI, which was a big market success. While they ended up raising just over a billion dollars for Fund VI, they are planning on a $2 billion raise with this new fund. The focus is likely to be emerging markets with investments in renewables, technology and healthcare.\nWe then discussed our commitment in Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished uploading the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month', date: '07/01/2023', nameName: 'Discuss Fund Performance', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano', Tags: 'One Equity Partners, Cambridge Associates, Margot Wirth, Tiffany Black', peopleuser: 'click here to view all people' },
            
                    //     { dynamicIcon: 'utility:email', Details: 'Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities: - Senture - Aksia - Fund IV \nWe told them that we definitely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Margot mentioned that they will be looking at ESG investments soon', date: '04/24/2023', nameName: 'Co-Investment Opportunity', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano',Tags:"One Equity Partners,  Margot Wirth, Chris Powers", peopleuser: 'click here to view all people' },
            
                    //     { dynamicIcon: 'utility:email', Details: 'Had a periodic catchup call with the One Equity Partners team. The objective was two folds:\n• Discussed their two of their Portfolio companies\n• They provided an update on types of companies they’re looking for in the BPO Space\nThe team gave us an update on two of their portfolio companies.\n @ACI Worldwide is experiencing difficulties with new market entrances, not looking to sell for 2 years.\n @Ernest Health is seeing positive market response after strengthening their market offering, growth numbers have exceeded expectations. Thinking about kicking off formal sale process in 12 months, expecting to start looking for a seller within 6 months.\nWe then discussed that they’re about to close out two companies, TLK and ResultsCX, and plan to merge them. They’re already found some other interesting companies, @Fuze and @Polyzen, they think CX can be enhanced by technology automation.\nThe meeting ran over – most likely they will schedule a follow up next month', date: '03/22/2023', nameName: 'Catch Up Call', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano',Tags:'One Equity Partners,  Margot Wirth, Chris Powers', peopleuser: 'click here to view all people' },
                    // ];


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
                if(this.recordId=='0038c00002noffhAAA')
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
                
                if(this.recordId=='0018c00002fv1h2AAA')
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
                else if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId == 'a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000BV0buAAD' || this.recordId=='a0p8c00000B7CcYAAV') {
                    this.headerText = 'All Interactions With ESG – Energy.';
                    helper.esgEnery(this);
                }

                else if(this.recordId=='a0p8c00000Bd96VAAR') {
                    this.headerText = 'All Interactions With Healthtech Investor Forum 2';
                    helper.healthtechInvestorForum2(this);
                }

                else if(this.recordId=='a0p8c00000Bd96eAAB') {
                    this.headerText = 'All Interactions With Healthtech Investor Forum 3';
                    helper.healthtechInvestorForum2(this);
                }

                else if(this.recordId=='a0p8c00000Bd96UAAR') {
                    this.headerText = 'All Interactions With Healthtech Investor Forum 1';
                    helper.healthtechInvestorForum1(this);
                }

                else if(this.recordId == 'a0p8c00000Bd96ZAAR') {
                    this.headerText = 'All Interactions With Purespring Therapeutics';
                    helper.purespringTherapeutics(this);
                }

                else if(this.recordId == 'a0p8c00000CCjX5AAL') {
                    this.headerText = 'Top Co-Investment Funds';
                    helper.TIFViewAll(this);
                }

                else if(this.recordId == 'a0p8c00000CCjV5AAL') {
                    this.headerText = '2025 Fund Watchlist';
                    helper.FWViewAll(this);
                }
                

                

                else if(this.recordId == 'a0p8c00000BufaWAAR') {
                    this.headerText = 'All Interactions With Emerging Markets';
                    fetch(EMAllInteraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c00000BVGeZAAX') {
                    this.headerText = 'All Interactions With Large PE Funds (over $1bn)';
                    fetch(LPFllInteraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId == 'a0p8c00000CCjV4AAL') {
                    this.headerText = 'Debt Fund Managers';
                    helper.DFMViewAll(this);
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

                else if(this.recordId == 'a0p8c000007rmmsAAA' || this.recordId == 'a0p8c00000COVh8AAH') {
                    this.headerText = 'All Interactions With ESG Energy';
                    fetch(ESGEnergyNewAllInteractionCLP3)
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
                else if(this.recordId=='001Ka00004WHPrTIAX'){
                    this.headerText = 'All Interactions With LPL Financial'
                    this.data = [
                        { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Jerald Gilbert,Danny Gross', Tags: ' TLK Group', peopleuser: 'click here to view all people' },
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


                 // Mutual Funds LPL Financial strts here

                 else if(this.recordId=='001Ka00004WHPrTIAX'){
                    this.headerText = 'All Interactions With LPL Financial'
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
                // Mutual Funds LPL Financial Ends here


                // Mutual Funds Jerald Gilbert starts here
                else if(this.recordId=='003Ka00003xx1QxIAI'){
                    this.headerText = 'All Interactions With Jerald Gilbert'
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
                // Mutual Funds Jerald Gilbert ends  here
                
                

                

                // BridgeWater Associates strts here
                else if(this.recordId=='0018c00002rOVKUAA4'){
                    this.headerText = 'All Interactions With Bridgewater Associates'
                    this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Bridgewater shared views on inflationary pressures and potential Fed moves. JPM Portco team discussed alignment with portfolio strategy.', date: '03/12/2025', nameName: 'Macroeconomic Outlook', subject: 'Macroeconomic Outlook', Participants: 'Anna Ruiz, Daniel Chen', Tags: 'Allianz, Bridgewater, CalSTRS, GIC, Macro, Portfolio Strategy', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Anna followed up with Daniel on supporting materials from the macro discussion.', date: '03/18/2025', nameName: 'Follow-Up: Macro Strategy', subject: 'Follow-Up: Macro Strategy', Participants: 'Anna Ruiz, Daniel Chen', Tags: 'APG Asset Management, Bridgewater, Future Fund', peopleuser: ''},
                        { dynamicIcon: 'utility:date_input', Details: 'Bridgewater showcased new machine learning models for alpha generation. JPM research team provided feedback on integration potential.', date: '04/05/2025', nameName: 'Quantitative Research Overview', subject: 'Quantitative Research Overview', Tags : 'AI, Bridgewater, CalSTRS, Cambridge, Mercer, Norges Bank, Ontario Teachersâ€™ Pension Plan, Quant', Participants: 'Sean Park, Priya Nair', peopleuser: '' },
                        { dynamicIcon: 'utility:email', Details: 'Sean requested further documentation and code snippets from Priya.', date: '04/07/2025', nameName: 'Quant Model Documentation', subject: 'Quant Model Documentation', Participants: 'Sean Park, Priya Nair', Tags: 'Allianz Capital Partners, Bridgewater', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Bridgewater and JPM compared frameworks for ESG exclusions and engagement metrics.', date: '04/11/2025', nameName: 'Business Service & GCA Altium News', subject: 'www.google.com', Participants: 'Leah Gold, Tom Hsu', Tags: 'Bridgewater, CalSTRS, ESG, Future Fund, GIC, Makena Capital, Ontario Teachersâ€™ Pension Plan', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Leah sent follow-up questions about Bridgewater\'s ESG data vendors.', date: '06/03/2022', nameName: 'ESG Data Sources Discussion', subject: 'ESG Data Sources Discussion', Participants: 'Leah Gold, Tom Hsu', peopleuser: 'click here to view all people',Tags:'APG Asset Management, Allianz Capital Partners, Bridgewater, Ontario Teachersâ€™ Pension Plan'},
                        { dynamicIcon: 'utility:date_input', Details: 'Reviewed Bridgewater\'s factor exposures across multi-asset portfolios and alignment with JPM fund mandates.', date: '04/21/2025', nameName: 'Portfolio Construction Alignment', subject: 'Portfolio Construction Alignment', Participants: 'Chris Powers', Tags: 'David Lim, Priya Nair', peopleuser: 'click here to view all people' , Tags:'Bridgewater, CalSTRS, Canadian Pension Plan (CPP), Future Fund, Makena Capital, Ontario Teachersâ€™ Pension Plan, Portfolio Construction'},
                        { dynamicIcon: 'utility:email', Details: 'David reviewed Bridgewater\'s portfolio-level risk metrics.', date: '04/25/2025', nameName: 'Construction Metrics Review', subject: 'Construction Metrics Review', Participants: 'David Lim, Priya Nair', Tags: 'Bridgewater', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'JPM shared anonymized LP sentiment regarding Bridgewater\'s approach. Mixed views on return volatility.', date: '05/02/2025', nameName: 'LP Feedback Loop on Bridgewater', subject: 'LP Feedback Loop on Bridgewater', Participants: 'Anna Ruiz, Richard Klein', Tags: 'Allianz Capital Partners, Bridgewater, CalSTRS, LP Feedback, Makena Capital, NZ Super Fund, Norges Bank', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Anna sent a summary of LP feedback to Richard.', date: '05/03/2025', nameName: 'Bridgewater Sentiment Notes', subject: 'Bridgewater Sentiment Notes', Participants: 'Anna Ruiz, Richard Klein', Tags: 'Bridgewater, Future Fund', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Discussion of JPM potentially acquiring a secondary position in Bridgewater Strategic Fund II.', date: '05/08/2025', nameName: 'Secondary Stake Opportunity', subject: 'Secondary Stake Opportunity', Participants: 'Michael Zhang, Elaine Wu', peopleuser: 'click here to view all people' ,Tags:'ABP, Bridgewater, CalSTRS, Cambridge Associates, Canadian Pension Plan (CPP), Future Fund, GIC, Makena Capital, Mercer, Secondaries'},

                        { dynamicIcon: 'utility:email', Details: 'Michael requested indicative terms for secondary purchase.', date: '05/10/2025', nameName: 'Term Sheet Request', subject: 'Term Sheet Request', Participants: 'Michael Zhang, Elaine Wu', Tags: 'Allianz Capital Partners, Bridgewater, Mercer, PGGM', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Bridgewater\'s approach to consultant ratings and recent conversations with Cambridge Associates and Mercer.', date: '05/12/2025', nameName: 'Consultant Deep Dive', subject: 'www.google.com', Participants: 'Anna Ruiz, Richard Klein', Tags: 'APG Asset Management, Bridgewater, CalSTRS, Cambridge, Cambridge Associates, Consultants, Makena Capital, Mercer, NZ Super Fund, Ontario Teachersâ€™ Pension Plan', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Sean shared notes from consultant feedback loop.', date: '05/17/2025', nameName: 'Cambridge/Mercer Meeting Notes', subject: 'Cambridge/Mercer Meeting Notes', Participants: 'Sean Park, Tom Hsu', Tags: 'Bridgewater, Consultants, GIC, Mercer, Norges Bank, Ontario Teachersâ€™ Pension Plan, PSP Investments', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Deep dive into AI-based risk models and early warning indicators developed by Bridgewater.', date: '05/20/2025', nameName: 'AI and Risk Management', subject: 'AI and Risk Management', Participants: 'Leah Gold, Priya Nair', Tags: 'AI, ATP, Allianz Capital Partners, Bridgewater, CalSTRS, Future Fund, Mercer, Risk', peopleuser: 'click here to view all people' },
                       




                    ];
                }
                // BridgeWater Associates ends here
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
                    helper.Ida0F8c00000jfUxmEAE(this);
                }

                else if(this.recordId=='a0FKa00000EqhWkMAJ' || this.recordId=='a0FKa00000L57XfMAJ'){
                    helper.Ida0FKa00000EqhWkMAJ(this);
                }

                else if(this.recordId=='a0F8c00000ldVWcEAM'){
                    helper.Ida0F8c00000ldVWcEAM(this)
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

                
                 else if(this.recordId=='001Ka00003zXfFmIAK'){
                    this.headerText = 'All Interactions With Abridge'
                        this.data = [
                        { dynamicIcon: 'utility:email', Details: 'Hi Shiv,\n\nWe’ve been following Abridge’s progress closely and are truly impressed by your innovative use of AI to streamline clinical documentation and improve physician workflows. At Cirrus Capital, we focus on supporting founder-led companies in healthcare IT and believe there could be strong alignment between our investment approach and Abridge’s vision.\n\n	I’d love to find time for a brief introductory conversation and explore whether it makes sense to stay in touch going forward.\n\nWarm regards,\n\nChristine Wilkinson\n\nCirrus Capital', date: '06/04/2023', nameName: 'Abridge + Cirrus Capital – Potential Partnership Discussion', subject: 'www.google.com', Participants: 'Shiv Rao', Tags: 'Abridge', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:call', Details: 'Attempted to connect with Shiv Rao by phone to introduce Cirrus Capital and express interest in Abridge’s growth in the healthcare AI space. Left a voicemail referencing our experience partnering with founder-led companies. No response received as of now.', date: '03/25/2025', nameName: 'Attempted Introductory Call – Cirrus Capital x Abridge', subject: 'www.google.com', Participants: 'Shiv Rao', Tags: 'Abridge', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Sent a LinkedIn request to Shiv Rao with the following message: “Shiv – Impressed by what you’re building at Abridge. Cirrus Capital supports founder-led healthcare companies and would love to connect when the time is right.” No connection yet.', date: '03/24/2025', nameName: 'LinkedIn Connect Request to Shiv Rao – Abridge', subject: 'www.google.com', Participants: 'Shiv Rao', Tags: 'Abridge', peopleuser: 'click here to view all people' },
                    ];                    
                    
                }

                else if(this.recordId=='001Ka00003zXfdAIAS'){
                    this.headerText = 'All Interactions with Sterling Solutions'
                        this.data = [
                        { dynamicIcon: 'utility:date_input', Details: 'Met with Chris Power from Houlihan Lokey to discuss his advisory role with Sterling Solutions, where he’s supporting Ryan Cooper and Brittany Jordan on a potential growth round. Sterling is building a next-gen social platform focused on small, high-trust digital communities — intentionally moving away from algorithmic feeds in favor of design-led, curated experiences.\n\nChris highlighted that the founding team has strong product and technical backgrounds and is seeing promising engagement metrics from early beta cohorts. The company is exploring a capital raise and looking to partner with investors who align with their long-term product vision.\n\nToward the end of the meeting, Chris mentioned he’s also speaking with Shiv Rao, CEO of Abridge, about a potential capital raise to support expansion. While Abridge operates in healthcare, he noted strategic similarities to Sterling — both are product-first, trust-centric, and led by visionary founders.', date: '04/05/2025', nameName: 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights', subject: 'www.google.com', Participants: 'Christine Wilkinson, Chris Powers', Tags: 'Sterling Solutions, Ryan Cooper, Houlihan Lokey', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:date_input', Details: 'Connected with Ryan Cooper, Co-Founder of Sterling Solutions, to introduce Cirrus Capital and explore potential alignment. Ryan appreciated the outreach and shared that Sterling has seen strong early traction in closed beta with highly engaged community cohorts. The platform is designed to prioritize trust, design, and intentionality in digital interactions — a clear departure from traditional engagement-maximizing social platforms.\n\nSterling is currently in the early stages of evaluating capital needs for its next phase of growth. Ryan mentioned that they’re planning to hire an investment banker to guide the process and are open to conversations with long-term partners aligned with their mission.\n\nHe was receptive to continuing the conversation and suggested staying in touch over the coming weeks as their fundraising plans take shape.', date: '04/05/20255', nameName: 'Intro Call – Cirrus Capital & Sterling Solutions', subject: 'www.google.com', Participants: 'Christine Wilkinson, Ryan Cooper', Tags: 'Sterling Solutions', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Hi Christine,\n\nThanks for the thoughtful note appreciate you reaching out and the kind words about what we\'re building at Sterling. We\'ve been heads down scaling the platform and have seen strong early traction within our beta communities.\n\nWe\'re actually in the early stages of evaluating capital needs for our next phase of growth, and we\'re planning to bring on an investment banker to help us navigate that process.\n\nHappy to set up a time to connect it would be great to learn more about Cirrus Capital and how you approach partnerships. Let me know what works for you next week.\n\nBest,\nRyan\nCEO', date: '03/29/2025', nameName: 'RE: Impressed by Sterling Solutions Cirrus Capital Intro', subject: 'www.google.com', Participants: 'Christine Wilkinson, Ryan Cooper', Tags: 'Sterling Solutions', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Hi Ryan,\n\nI\'ve been following Sterling Solutions and was impressed by the platform\'s emphasis on curated, high-trust digital communities. It\'s clear that the team is building something differentiated and intentional at a time when trust and design are more important than ever.\n\nAt Cirrus Capital, we back founder-led businesses redefining legacy markets through thoughtful product and user-first innovation.I\'d  welcome the chance to introduce our firm and learn more about your plans for 2025. Would you be open to a short call?\n\nBest regards,\nChristine Wilkinson\nCirrus Capital', date: '03/28/2025', nameName: 'Impressed by Sterling Solutions â€“ Cirrus Capital Intro', subject: 'www.google.com', Participants: 'Christine Wilkinson, Ryan Cooper', Tags: 'Sterling Solutions', peopleuser: 'click here to view all people' },
                        { dynamicIcon: 'utility:email', Details: 'Sent a connection request to Ryan Cooper. Message:\n\nHi Ryan, I\'m really impressed by what you and the team are building at Sterling Solutions. I\'m with Cirrus Capital, where we support founder-led companies reimagining legacy categories. Would love to connect and stay in touch as you continue scaling the platform.', date: '03/28/2025', nameName: 'LinkedIn Message Sent â€“ Cirrus Capital â†’ Sterling', subject: 'www.google.com', Participants: 'Christine Wilkinson, Ryan Cooper', Tags: 'Sterling Solutions', peopleuser: 'click here to view all people' },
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

                // Bridgewater alpha fund I_Cloned strts here
                 else if(this.recordId=='a0FKa00000KMTd7MAH'){
                    this.headerText = 'All Interactions With Hedge Fund I'
                    this.data = [
                    { dynamicIcon: 'utility:task', Details: 'Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.', date: '06/04/2023', nameName: 'Fund Introduction with One Equity Partners', subject: 'www.google.com', Participants: 'Margot Wirth, Robert Lozano, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.', date: '06/08/2023', nameName: 'Due Diligence Support with MVision', subject: 'www.google.com', Participants: 'Margot Wirth, Harry Keiley, Vic Kotecha', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners investment strategies.', date: '06/15/2023', nameName: 'Strategic Insights by Cambridge Associates', subject: 'www.google.com', Participants: 'Christine Wilkinson, Mark Stanley, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Richard had a comprehensive session with One Equity Partners Investor Relations to negotiate the terms of fund participation.', date: '06/23/2022', nameName: 'Investment Terms Negotiation', subject: 'www.google.com', Participants: 'Richard Fisher, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Michele and Margot had a final review of the fund\'s terms, structure, and potential before making a commitment decision.', date: '06/30/2023', nameName: 'Final Review & Commitment Discussion', subject: 'www.google.com', Participants: 'Michele Chandler, Margot Wirth, Harry Keiley', Tags: '', peopleuser: 'click here to view all people' },
                    ];
                }
                 // Bridgewater alpha fund I_Cloned ends  here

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
            else if(this.timeRef==true){
                if(this.recordId=='0018c00002q9yZTAAY') {
                    if(this.timeRefname=='5'){
                        this.headerText = 'All Interactions With One Equity Partners';
                        // this.data=[
                        //     { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '03/08/2023', nameName: 'Meeting with Cambridge', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Margot Wirth, Tiffany Black', Tags: 'One Equity Partners, Catalyst Partners, Brillio Technologies, Cambridge Associates, OEP Growth Fund VII, Vista Equity Buyout III ', peopleuser: 'click here to view all people'},
                        // { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with Margot at Allianz team Main discussion points: \n• We discussed Cirrus IR Fund III performance \n• We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector. We then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they\’ve finished reviewing the first set of documents. Margot they they\’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month', date: '01/10/2022', nameName: 'Discuss Fund IV and Fund III', subject: 'www.google.com', Participants: 'Margot Wirth, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:date_input', Details: 'From: rfisher@cirruscapitals.com To: Margot Wirth [mailto:mwirth@allianz.com] Great. Tomorrow at 1pm ET works well. Will send invite now. Look forward to connecting. Richard Fisher Partner Cirrus Capitals O: 310.228.9579 |M: 650.464.0793 rfisher@cirruscapitals.com <mailto:rfisher@cirruscapitals.com> | www.cirruscapitals.com From: Margot Wirth [mailto:mwirth@Allianz.com] Sent: Tuesday, October 31, 2017 12:55 PM To: Fisher, Richard <rfisher@cirruscapitals.com> Subject: RE: Catching Up Hi Margot, Good to hear from you. I am free tomorrow before 130pm ET or Thursday afternoon ET. Let me know if any of these times work for you. Look forward to catching up. Regards, Margot', date: '08/08/2022', nameName: 'Quarterly Performance', subject: 'www.google.com', Participants: 'Margot Wirth, Michael Yager, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates ', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:email', Details: 'Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities: - Senture - Aksia - Fund IV They defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon', date: '08/08/2022', nameName: 'Quarterly Catchup Call ', subject: 'www.google.com', Participants: 'Margot Wirth, Michael Yager, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates ', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:email', Details: 'Presented the Senture opportunity to Michael and Tiffany. They mentioned that the renewables sector is of interest to them. They had read up the documents we had shares and had specific questions about the investment horizon, covenents, management fees etc. While we answered many of the questions, we also told them that we will set up a followup meeting in a few week with all the closing documents', date: '07/20/2022', nameName: 'Investment Opportunities', subject: 'www.google.com', Participants: 'Michael Yager, Tiffany Black', Tags: 'One Equity Partners, Cambridge Associates', peopleuser: 'click here to view all people' },
                        // ]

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
                    else if(this.timeRefname=='3'){
                        this.headerText = 'All Interactions With One Equity Partners';
                        this.data=[
                            { dynamicIcon: 'utility:date_input', Details: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\n\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\n\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio', date: '09/15/2023', nameName: 'Meeting with Cambridge', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Tiffany Black, Chris Powers', Tags: 'One Equity Partners, Catalyst Partners, Brillio Technologies, Cambridge Associates, OEP Growth Fund VII, Vista Equity Buyout III', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.', date: '06/24/2023', nameName: 'Discuss Market Trends', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'John Powers, Raj Singh', Tags: 'Mercer Consulting, Vista Equity Partners, Catalyst Partners, One Equity Partners', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Meeting with OEP to discuss the performance of their portfolio. They are seeing mixed returns so far as the economy struggles to come out of the pandemic. We had a side bar on how some of the other funds like Vista seem to be doing much better', date: '11/8/2022', nameName: 'Performance Review', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Margot Wirth, Harry Keiley', Tags: 'One Equity Partners, Vista Equity Partners', peopleuser: 'click here to view all people' },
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
                    else if(this.recordId=='001Ka00004WHPrTIAX'){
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
                                { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com ]\nTo: cwilkinson@cirruscapitals.com \n\nThanks, Todd. \n\nChristine, as Tom noted, nothing going on with Stadion Money Management at this moment. Happy to connect on this and more generally in the coming week(s). \n\nI might have something else of interest, Bill Gosling Outsourcing, let me know when you’re free to connect. \nBest, \nChris', date: '10/21/2022', nameName: 'Re: Sterling Capital', subject: 'www.google.com', Participants: 'Todd Carter, Jerald Gilbert', Tags: 'Sterling Capital, Bill Gosling Outsourcing', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:email', Details: 'From: tbattersby@HL.com \nTo: cwilkinson@cirruscapitals.com \n\nHi Christine, \n\nThanks for the note. Looping in my colleague, Chris Powers, who is closest to this opportunity. I will let him provide an update. \n\nBest, \nTodd', date: '10/20/2022', nameName: 'Re: Sterling Capital', subject: 'www.google.com', Participants: 'Todd Carter, Jerald Gilbert', Tags: 'Sterling Capital', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitals.com \nTo: tbattersby@HL.com \nTodd, \n\nHope you had a good long weekend. \n\nBriefly, I understand you guys have the mandate for Stadion Money Management, the Crown Capital Partners owned portfolio company. Although early, wanted to make sure we stay in front of best person handling this process internally. \n\nThanks! \nChristine', date: '10/19/2022', nameName: 'Sterling Capital', subject: 'www.google.com', Participants: 'Todd Carter', Tags: 'Sterling Capital', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:date_input', Details: 'Todd and Chris visited our offices today to discuss what they are seeing the in the Wealth Management space. They will be sharing their presentation later next week. Their outlook about the market is quite bullish and they are seeing new disrupters entering in the past few years. They mentioned that some firms that we might want to keep an eye on are Stadion Money Management, Driscall Advisors and TrueTech Advisors', date: '03/10/2022', nameName: 'Market Outlook', subject: 'www.google.com', Participants: 'Todd Carter, Jerald Gilbert', Tags: 'Sterling Capital, Driscall Advisors, TrueTech Advisors', peopleuser: 'click here to view all people' },
                                { dynamicIcon: 'utility:date_input', Details: 'Todd had blocked some time for us to catch up on the overall relationship. He mentioned that they are creating a team to focus on the Wealth Management space. This has come about after they had discussions with several firms like Stadion Money Management', date: '06/06/2021', nameName: 'CatchUp', subject: 'www.google.com', Participants: 'Todd Carter', Tags: 'Sterling Capital', peopleuser: 'click here to view all people' },
                           
                            ];
                        }
                    }
                    else if(this.recordId=='001Ka00003zXfFmIAK'){
                        if(this.timeRefname=='Houlihan Lokey'){
                            this.headerText='Interactions';
                            this.data = [
                                { dynamicIcon: 'utility:date_input', Details: 'Met with Chris Power from Houlihan Lokey to discuss his advisory role with Sterling Solutions, where he’s supporting Ryan Cooper and Brittany Jordan on a potential growth round. Sterling is building a next-gen social platform focused on small, high-trust digital communities — intentionally moving away from algorithmic feeds in favor of design-led, curated experiences.\n\nChris highlighted that the founding team has strong product and technical backgrounds and is seeing promising engagement metrics from early beta cohorts. The company is exploring a capital raise and looking to partner with investors who align with their long-term product vision.\n\nToward the end of the meeting, Chris mentioned he’s also speaking with Shiv Rao, CEO of Abridge, about a potential capital raise to support expansion. While Abridge operates in healthcare, he noted strategic similarities to Sterling — both are product-first, trust-centric, and led by visionary founders.', date: '04/05/2025', nameName: 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights', subject: 'www.google.com', Participants: 'Christine Wilkinson, Chris Powers', Tags: 'Sterling Solutions, Ryan Cooper, Houlihan Lokey, Abridge, Shiv Rao', peopleuser: 'click here to view all people' },
                                
                            ];
                        }
                        else if(this.timeRefname=='Chris Powers'){
                            this.headerText='Interactions';
                            this.data = [
                                { dynamicIcon: 'utility:email', Details: 'Christine met with Vikram Bhaskaran (Co-Founder & CEO) and Arun Ranganathan (Co-Founder & CTO) for a follow-up discussion on capital planning. Vikram shared that Roon has formally decided to engage Chris Power from Houlihan Lokey to support their upcoming fundraising process. During the meeting, Chris also joined briefly and mentioned that he\'s been in active conversations with Shiv Rao, CEO of Abridge, regarding a similar process. Christine reiterated Cirrus Capital’s continued interest and proposed staying close to the process.', date: '03/27/2025', nameName: 'Strategic Update – Houlihan Lokey Mandate', subject: 'www.google.com', Participants: 'Vikram Bhaskaran, Arun Ranganathan', Tags: 'Roon, Houlihan Lokey, Chris Powers, Abridge', peopleuser: 'click here to view all people' },
                                
                            ];
                        }
                        else if(this.timeRefname=='Jefferies Financial Group'){
                            this.headerText='Interactions';
                            this.data = [
                                { dynamicIcon: 'utility:email', Details: 'Had a call with a senior banker at Jefferies focused on healthcare and software. During the conversation, they brought up Abridge as a company they’ve been tracking closely. Noted that CEO Shiv Rao is reportedly in early-stage conversations around expansion capital. Banker described Abridge as highly product-led with growing traction in ambient clinical documentation across large health systems.', date: '04/03/2025', nameName: 'Call – Jefferies Banker Mentioned Abridge', subject: 'www.google.com', Participants: 'Rohan Kulkarni', Tags: 'Abridge, Shiv Rao', peopleuser: 'click here to view all people' },
                                
                            ];
                        }
                    }

                    else if(this.recordId=='001Ka00003zXfdAIAS'){
                        if(this.timeRefname=='Houlihan Lokey'){
                            this.headerText='Interactions';
                            this.data = [
                                { dynamicIcon: 'utility:date_input', Details: 'Met with Chris Power from Houlihan Lokey to discuss his advisory role with Sterling Solutions, where he’s supporting Ryan Cooper and Brittany Jordan on a potential growth round. Sterling is building a next-gen social platform focused on small, high-trust digital communities — intentionally moving away from algorithmic feeds in favor of design-led, curated experiences.\n\nChris highlighted that the founding team has strong product and technical backgrounds and is seeing promising engagement metrics from early beta cohorts. The company is exploring a capital raise and looking to partner with investors who align with their long-term product vision.\n\nToward the end of the meeting, Chris mentioned he’s also speaking with Shiv Rao, CEO of Abridge, about a potential capital raise to support expansion. While Abridge operates in healthcare, he noted strategic similarities to Sterling — both are product-first, trust-centric, and led by visionary founders.', date: '04/05/2025', nameName: 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights', subject: 'www.google.com', Participants: 'Christine Wilkinson, Chris Powers', Tags: 'Sterling Solutions, Ryan Cooper, Houlihan Lokey, Abridge, Shiv Rao', peopleuser: 'click here to view all people' },
                                
                            ];
                        }
                        else if(this.timeRefname=='Chris Powers'){
                            this.headerText='Interactions';
                            this.data = [
                                { dynamicIcon: 'utility:email', Details: 'Christine met with Vikram Bhaskaran (Co-Founder & CEO) and Arun Ranganathan (Co-Founder & CTO) for a follow-up discussion on capital planning. Vikram shared that Roon has formally decided to engage Chris Power from Houlihan Lokey to support their upcoming fundraising process. During the meeting, Chris also joined briefly and mentioned that he\'s been in active conversations with Shiv Rao, CEO of Abridge, regarding a similar process. Christine reiterated Cirrus Capital’s continued interest and proposed staying close to the process.', date: '03/27/2025', nameName: 'Strategic Update – Houlihan Lokey Mandate', subject: 'www.google.com', Participants: 'Vikram Bhaskaran, Arun Ranganathan', Tags: 'Roon, Houlihan Lokey, Chris Powers, Abridge', peopleuser: 'click here to view all people' },
                                //{ dynamicIcon: 'utility:email', Details: 'Met with Chris Power from Houlihan Lokey to discuss his advisory role with Sterling Solutions, where he’s supporting Ryan Cooper and Brittany Jordan on a potential growth round. Sterling is building a next-gen social platform focused on small, high-trust digital communities — intentionally moving away from algorithmic feeds in favor of design-led, curated experiences.\n\nChris highlighted that the founding team has strong product and technical backgrounds and is seeing promising engagement metrics from early beta cohorts. The company is exploring a capital raise and looking to partner with investors who align with their long-term product vision.\n\nToward the end of the meeting, Chris mentioned he’s also speaking with Shiv Rao, CEO of Abridge, about a potential capital raise to support expansion. While Abridge operates in healthcare, he noted strategic similarities to Sterling — both are product-first, trust-centric, and led by visionary founders.', date: '04/05/2025', nameName: 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights', subject: 'www.google.com', Participants: 'Christine Wilkinson, Chris Powers', Tags: 'Sterling Solutions, Ryan Cooper, Houlihan Lokey, Abridge, Shiv Rao', peopleuser: 'click here to view all people' },
                                
                                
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