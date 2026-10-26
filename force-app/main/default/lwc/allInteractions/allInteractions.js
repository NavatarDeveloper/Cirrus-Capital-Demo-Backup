import { LightningElement,track,wire,api } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';

export default class AllInteractions extends LightningElement {
    urlId;
    recId;  //Added by LK on 2024-02-27 for M&A Urgent Demo Task
    renderModal4 = true;//Added by LK on 2024-02-27 for M&A Urgent Demo Task
    popoverFilterCheckbox = false;
    @track suggestedTagpop = false;
    @api propertyValue //added by tushant for modal pop-up click to yes button then show modal addNoteMeetingCallEmailpop 29-12-2022
    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
       if (currentPageReference) {
          console.log(JSON.stringify(currentPageReference));
          this.urlId = currentPageReference.attributes.attributes?.isModalOpen;
          console.log(this.urlId ,"urlcheck");
          this.suggestedTagpop = this.urlId;
        //   if(this.suggestedTagpop ==undefined || this.suggestedTagpop == false) {
        //     alert('here')
        //     this.openSuggestedTagComponent();

        //   }
            //Added by LK on 2024-02-27 for M&A Urgent Demo Task
            if(currentPageReference.state.hasOwnProperty('c__recordId')){
                this.recId = currentPageReference.state.c__recordId;
            }
        }
    }

    // openSuggestedTagComponent() {
    //     alert('open tage')
    //     const objChild = this.template.querySelector('c-suggested-Tag-Notification');
    //     objChild.openModal();
    // }

    get checkBoxOptions() {
        return [
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
            { label: 'Email', value: 'option1' },
            { label: 'Tasks', value: 'option4' },
        ];
    }
  
    data = [
        /*{dynamicIcon: 'utility:date_input',  Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 1',participants:'Davis Bergson',tags: 'Xylo Printers, Houlihan Lokey'},
        {dynamicIcon: 'utility:date_input', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 2',participants:'Davis Bergson',tags: 'Xylo Printers, Houlihan Lokey'},
        { dynamicIcon: 'utility:date_input', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 3',participants:'Davis Bergson',tags: 'Xylo Printers, Houlihan Lokey'},
        {dynamicIcon: 'utility:date_input',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 4',participants:'Davis Bergson',tags: 'Xylo Printers, Houlihan Lokey'},*/
        { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Chris Powers,Danny Gross', Tags: ' TLK Group', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Eric Siegert, Chris Powers, Todd Carter', Tags: 'Polyzen, Fuze, TLK Group, Talkdesk, ResultsCX', peopleuser: ''},
        { dynamicIcon: 'utility:email', Details: 'From: lmurphy@cirruscapitals.com To: cpowers@hl.com Chris, Just left you a voicemail. I was hoping to get an update for Project Friday BPO deal we’d discussed back in April Let me know if you have a few minutes to catch up today. Thanks, Robert', date: '12/05/2022', nameName: 'Email: Checking in', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYs7EAE/view', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: Christine, hope all is well. We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you. Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached. Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties. Thanks, and look forward to connecting. Best, Chris Powers, Director', date: '10/15/2022', nameName: 'Email: New opportunity/situation', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Lifeszie', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:date_input', Details: 'Call with Peter Walter about Senture \n\nKey Takeaways: \nPeter thinks it\'s a game changer with the technology. \n\nPeter he knows few of the Senior management from his past and thinks they\'re on a winner based on private conversations. \n\nExpert is going to reach out to see if he can setup an intro.', date: '08/05/2022', nameName: 'BPO Tech Expert', subject: 'www.google.com', Participants: 'Christine Wilkinson, Robert Lozano, Peter Walter', Tags: 'Senture, Project Screens', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:date_input', Details: 'Spoke to Scott and Eric about their acquisition of GCA Altium. Scott said he\'ll share more information as they integrate GCA better with Houlihan Lokey. Scott said Houlihan Lokey will be hiring two new partners within the business services group, Matthew Hudson and Spencer Lippman. Mr Hudson will be located in Baltimore and Mr Lippman in Houston', date: '07/22/2022', nameName: 'Business Service & GCA Altium News', subject: 'www.google.com', Participants: 'Scott Adelson; Eric Siegert', Tags: 'GCA Altium', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:date_input', Details: 'Management Meeting Key takeaways: \n- On-site management meeting \n- Strong financials and market growth \n- New product and services launching in the next two quarters \n- Management team has strong experience in the space \n- Peter was impressed with their technology stack and has ideas how it could expand to enhance Customer experience', date: '07/20/2022', nameName: 'Management Meeting', subject: 'www.google.com', Participants: 'John Barnefield, Brian Wint, Christopher Deaton, Michael Nessler', Tags: 'Senture, Project Screens', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: 'From: Nicholas Sbrocchi \nTo: Christine Wilkinson \nCC: Todd Noffke \nSubject: Project Screens – CIM & Process document \n\nHi Christine, \n\nThank you for executing the NDA. \n\nPlease find attached the Confidential Information Memorandum (CIM) and Process Letter, which provides a detailed overview of the opportunity and sets out timing and next steps for the sale. \n\nYou will note that the due date for Non-Binding Indicative Offers is 15th July 2022. \nBest, \nNicholas Sbrocchi', date: '06/16/22', nameName: 'Project Screens – CIM & Process document', subject: 'www.google.com', Participants: 'Nicholas Sbrocchi, Christine Wilkinson, Todd Noffke', Tags: 'Project Screens', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: 'From: Christine Wilkinson \nTo: Nicholas Sbrocchi \nCC: Todd Noffke \nHi Nicholas, \n\nPlease find attached signed NDA from us, please send the CIM and any other relevant material. \n\nBest, \nChristine Wilkinson \n\nFrom: Nicholas Sbrocchi To: Christine Wilkinson \nCC: Todd Noffke \nSubject: Project Screens \nHi Christine, \n\nMy client is a highly profitable call center operator supplying services to government agencies, commercial customers, and large system integrators. \n\n The company has grown at about 32 percent per year since inception in 2003; ’21 revenues were about $94 million with $15 million in EBITDA. \n\nLet me know if you\'re interested in learning more. \n\nBest, \nNicholas Sbrocchi', date: '06/15/22', nameName: 'RE: Project Screens', subject: 'www.google.com', Participants: 'Nicholas Sbrocchi, Christine Wilkinson, Todd Noffke', Tags: 'Project Screens', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: '"From: Nicholas Sbrocchi To: cwilkinson@cirruscapitalng.com \nCC: Todd Noffke \nSubject: Project Screens \nHi Christine, \n\nMy client is a highly profitable call center operator supplying services to government agencies, commercial customers, and large system integrators. \n\nThe company has grown at about 32 percent per year since inception in 2003; ’21 revenues were about $94 million with $15 million in EBITDA. \n\nLet me know if you\'re interested in learning more. \n\nBest, \nNicholas Sbrocchi', date: '06/10/22', nameName: 'Project Screens', subject: 'www.google.com', Participants: 'Nicholas Sbrocchi, Christine Wilkinson, Todd Noffke', Tags: 'Project Screens', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: 'From: cpowers@HL.com To: cwilkinson@cirruscapitalng.com Subject: Cirrus Capital - Catching Up Body: Hi Christine, Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA. Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome. We realized it has been quite some time since we last connected and wanted to reach out. It would be great to update you on our latest activity over lunch or dinner, ill be in LA   Best, Chris Powers', date: '06/03/2022', nameName: 'Email: RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Todd Carter', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:call', Details: 'Called Chris but left voice mail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com To: cpowers@HL.com Confirming receipt, will be back to you shortly – thanks Chin. Best, Christina Wilkinson Christine Wilkinson Partner, Cirrus Capital From: Powers, Chris [mailto:cpowers@HL.com]  To: cwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA.  Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. Best, Chris Powers Director Houlihan Lokey', date: '12/12/2021', nameName: 'Email:Re: Follow up', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Finaccess Group ', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: 'From: Siegert, Eric [mailto:esiegert@HL.com] To: cwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. Best, Eric', date: '12/12/2021', nameName: 'Email:Follow Up', subject: 'www.google.com', Participants: 'Eric Siegert', Tags: 'DRS Services USA', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:date_input', Details: 'Meet with Chris,  he\'s working on a few pitches and will share more information before the year is out.', date: '07/11/2021', nameName: 'Meeting in Vegas', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Finaccess Group', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com To: cpowers@HL.com Hey Chris, Just let you know that I won’t be making it to NYC. Best, Christine Wilkinson Partner, Cirrus Capital From: Powers, Chris [mailto:cpowers@HL.com] To: cwilkinson@cirruscapitalng.com Subject: NYC Christine, Will you be in NYC for the 2022 Business Services Conference? Best, Chris Powers Director Houlihan Lokey', date: '02/10/2021', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
        
        
    ];
    columns = [
        { label: 'Type', initialWidth: 50, hideDefaultActions: true, type: 'text', sortable: false, cellAttributes: { iconName: { fieldName: 'dynamicIcon' } } },
    
        { label: 'Date', fieldName: 'date', type: 'button', initialWidth: 110, sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left'}, typeAttributes: {label: { fieldName: 'date', },  variant: 'base', tooltip: { fieldName: 'date' }, title: { fieldName: 'date' }},cellAttributes:{class:'text-decor-date text-truncate'}},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' , }},cellAttributes:{ class: 'text-decor-subject text-truncate text-decor'}},
    
        { label: 'Details', fieldName: 'Details', type: 'text', initialWidth: 450, wrapText: true, hideDefaultActions: true, sortable: false, typeAttributes: {label: { fieldName: 'Details', },  variant: 'base', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-decor-details text-truncate'}},
    
        { label: 'Participants', fieldName: 'Participants', type: 'button',hideDefaultActions: true, variant: 'base',typeAttributes: {label: {fieldName: 'Participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'Participants'}}, cellAttributes:{ class: 'text-decor-participants text-truncate text-decor'} },
        
        { label: 'Tags', fieldName: 'Tags',hideDefaultActions: true, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'Tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'Tags'}}, cellAttributes:{ class: 'text-decor-tags text-truncate text-decor'} },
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
    onSuggestedClick(){
        this.suggestedTagpop = true;
        const objChild = this.template.querySelector('c-suggested-Tag-Notification');
        objChild.openModal();
    }
    handleRowActions(event) {
        //alert(JSON.stringify(event.detail.action ) +  event.detail.action.name);
        if (event.detail.action.name === 'callname') {
            const objChild = this.template.querySelector('c-all-interaction-View-Pop');
            objChild.displayCaraosal = true;//Added by LK on 2024-02-28 for M&A Urgent Demo Task
            objChild.openModal();
        }
        // else if (event.detail.action.name === 'references') {
        //     const objChild = this.template.querySelector('c-references-List');
        //     objChild.openModal();
        // }
        else if(event.detail.action.name === 'participanttag') {
            const objChild = this.template.querySelector('c-all-Interaction-Pop');
            objChild.openModal();
        }

    }
    connectedCallback(){
        console.log("propertyValue=========>",this.propertyValue);
        let parentThis = this;
        this.template.addEventListener('click',function(e){              
                console.log(parentThis.popoverFilterCheckbox)
                if(!e.target.closest(".myfilter") && parentThis.popoverFilterCheckbox ){
                    parentThis.closepopoverHandleClick()
                    console.log('check2')    
                }          
            });   
            console.log(this.urlId, "@urlid");
            if(this.urlId){
                setTimeout(() => {
                    const objChild = this.template.querySelector('c-all-interaction-View-Pop');
                    objChild.openModal();
                },500);
            }
            //added by tushant for modal pop-up click to yes button then show modal addNoteMeetingCallEmailpop 29-12-2022
            if(this.propertyValue == '500'){
                setTimeout(() => {
                    const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop2');
                    objChild.openModal();
                },100);
            }
             //added by tushant for modal pop-up click to yes button then show modal addNoteMeetingCallEmailpop 29-12-2022
           
    }

    /*popups overlapping sol*/
    handleNoteClick() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }
    renderedCallback() {
        //Added by LK on 2024-02-27 for M&A Urgent Demo Task
        if(this.recId != null && this.renderModal4){
            const objChild = this.template.querySelector('c-all-interaction-view-pop-l-k');
            if(objChild != null){
                objChild.recordId = this.recId;
                objChild.displayCaraosal = false;
                objChild.openModal4();
                this.renderModal4 = false;
            }
        }
        console.log(this.isRendered);

        let lineClamp = document.createElement('style');
        let SubjectlineClamp = document.createElement('style');
        let butnText = document.createElement('style');  

        butnText.innerText = `/*.text-truncate button.slds-button {
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
        }*/

        
        .text-inherit-color button.slds-button{
            color: inherit !important;
            border: none;
        }
        
        .text-decor-subject, .text-decor-participants button.slds-button, .text-decor-tags button.slds-button  {
            color: #0176d3 !important
            border: none;
        }
        
        .text-decor:hover,
        .text-decor:focus {
            text-decoration: underline !important;
            color: #4772ae !important;
        }
        
        .text-decor-details button.slds-button,
        .text-decor-date button.slds-button {
            color: #181818 !important;
            border: none;
            cursor: text;
        }
        /*.all_interaction .slds-button {
            text-align: left;
            line-height: 18px;
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
        }*/
        .flexipageHeader {
            display: none !important;
        }
        .all_interaction .slds-table_bordered tbody td, .slds-table_bordered tbody th, .slds-table--bordered tbody td, .slds-table--bordered tbody th{
            height: 41px !important;
        }
        .detail-text button.slds-button{
            cursor:text;
        }
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action,
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .all_interaction .slds-is-resizable .slds-th__action:focus,
        .all_interaction .slds-is-resizable .slds-th__action:focus:hover,
        .all_interaction .slds-table th:focus,
        .all_interaction .slds-table th.slds-has-focus,
        .all_interaction .slds-table [role="gridcell"]:focus,
        .all_interaction .slds-table [role="gridcell"].slds-has-focus,
        .all_interaction .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .all_interaction .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
        .all_interaction .slds-button:focus, .slds-th__action:focus, .slds-th__action:hover,
        .all_interaction .slds-table tr:hover{
            box-shadow: none !important;
            background: none;
        }
        } 
        .all_interaction .slds-th__action:focus, .slds-th__action:hover{
            background: #f3f3f3 !important; 
        }
        .all_interaction .slds-button:active{
            border:none;
        }`;
            
        this.template.querySelector('lightning-datatable').appendChild(butnText);
        this.template.querySelector('lightning-datatable').appendChild(lineClamp);         
        this.template.querySelector('lightning-datatable').appendChild(SubjectlineClamp);
        
        

    }
}