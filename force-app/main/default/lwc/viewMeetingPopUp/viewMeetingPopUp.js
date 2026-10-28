import { api, LightningElement, track } from 'lwc';
import * as CITADEL from 'c/jpmcCitadelData';
import * as EXODUS from 'c/cirrusExodusPointData';

export default class ViewMeetingPopUp extends LightningElement {

    @api recordId;
    @api interaction=false;
    @api timeRef=false;
    @api timeRefname='';
    headerText='';

    popoverFilterCheckbox = false;
    get checkBoxOptions() {
        return [
            { label: 'Email', value: 'option1' },
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
        ];
    }
  
    data = [
        {dynamicIcon: 'utility:date_input',  Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 1',Participants:'Davis Bergson',Tags: 'Xylo Printers, Houlihan Lokey'},

        {dynamicIcon: 'utility:date_input', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 2',Participants:'Davis Bergson',Tags: 'Xylo Printers, Houlihan Lokey'},

        { dynamicIcon: 'utility:date_input', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 3',Participants:'Davis Bergson',Tags: 'Xylo Printers, Houlihan Lokey'},

        {dynamicIcon: 'utility:date_input',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'BPO Connect check 4',Participants:'Davis Bergson',Tags: 'Xylo Printers, Houlihan Lokey'},

    ];
    columns = [
        { label: 'Type', initialWidth: 50, hideDefaultActions: true, type: 'text', sortable: false, cellAttributes: {alignment:'center', iconName: { fieldName: 'dynamicIcon' } } },
    
        { label: 'Date', fieldName: 'date', type: 'button', initialWidth: 110, sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left'}, typeAttributes: {label: { fieldName: 'date', },  variant: 'base', tooltip: { fieldName: 'date' }, title: { fieldName: 'date' }},cellAttributes:{class:'text-decor-date text-truncate'}},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' , }},cellAttributes:{ class: 'text-decor-subject text-truncate text-decor'}},
    
        { label: 'Details', fieldName: 'Details', type: 'text', initialWidth: 450, wrapText: true, hideDefaultActions: true, sortable: false, typeAttributes: {label: { fieldName: 'Details', },  variant: 'base', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-decor-details text-truncate'}},
    
        { label: 'Participants', fieldName: 'participants', type: 'button',hideDefaultActions: true, variant: 'base',typeAttributes: {label: {fieldName: 'participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'participants'}}, cellAttributes:{ class: 'text-decor-participants text-truncate text-decor'} },
        
        { label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'tags'}}, cellAttributes:{ class: 'text-decor-tags text-truncate text-decor'} },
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
    handleCheck(event){
        let i;
        let checkboxes = this.template.querySelectorAll('[data-id="checkbox"]')
        for(i=0; i<checkboxes.length; i++) {
            checkboxes[i].checked = event.target.checked;
        }
       
    }

    handleRowActions(event) {
        //alert(JSON.stringify(event.detail.action ) +  event.detail.action.name);
        if (event.detail.action.name === 'callname' && this.recordId == EXODUS.EXODUS_ID) {
            this.template.querySelector('c-all-Interaction-View-Pop-C-L-P').openModal(this.recordId, {subject: event.detail.row.nameName, subjects: this.data.map(r => r.nameName)});
        }
        else         if (event.detail.action.name === 'callname' && this.recordId == CITADEL.CITADEL_ID) {
            // JPMC v1q: open the viewer on the clicked row, arrows walk the rows listed
            this.template.querySelector('c-all-Interaction-View-Pop-C-L-P').openModal(this.recordId, {subject: event.detail.row.nameName, subjects: this.data.map(r => r.nameName)});
        }
        else if (event.detail.action.name === 'callname') {
            const objChild = this.template.querySelector('c-all-Interaction-View-Pop');
            objChild.openModal();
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
                if(this.recordId=='0038c00002noffhAAA')
                {
        
                this.headerText = 'All Interactions With Chris Powers';
                this.data = [
                    
                    { dynamicIcon: 'utility:date_input', Details: 'Spoke to Chris. \n He\'s recovered from a bad back which he injured while skiiing.\n Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies.\n Will connect again in a month.', date: '08/08/22', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYnWEAU/view', Participants: 'Chris Powers,Danny Gross; TLK Group', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'Chris, Just left you a voicemail.\n I was hoping to get an update for Project Friday BPO deal we’d discussed back in April\n Let me know if you have a few minutes to catch up today.\n Thanks, \n Christine', date: '10/05/22', nameName: 'Email:checking in', subject: 'www.google.com', Participants: 'Chris Powers', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: CPandya@HL.com To: \n Christine, hope all is well.  \n We are bringing a new deal to market in the UC / managed services sector, and I wanted to run it by you.  \n Project Friday is one of the leading provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys. Teaser and NDA attached.  \n Are you free to discuss the company and process this afternoon or on Monday? Timing is tight and we are trying to move quickly with a select group of parties. \n Thanks, and look forward to connecting. \n Best, \n Chris Powers \n Director', date: '23/04/22', nameName: 'Email: New opportunity/situation', subject: 'www.google.com', Participants: 'Chris Powers, Lifeszie', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: CPandya@HL.com To: cwilkinson@cirruscapitalng.com \n Subject: Platinum Equity - Catch Up Call \n  Body: Hi Christine, \n   Hope you are doing well and had a good ski trip to Aspen. I’m still dreaming about the dinner we had in download LA. \n   Congrats on the announced purchase of Norit Activated Carbon and Acquire Rosboro, both look like a great outcome.\n   We realized it has been quite some time since we last connected and wanted to reach out.\n    It would be great to update you on our latest activity over lunch or dinner, ill be in LA  \n   Best, \n    Chris Powers ', date: '10/03/22', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Project Friday', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:date_input', Details: 'Dinner with Chris @ Providence', date: '14/12/21', nameName: 'Dinner', subject: 'www.google.com', Participants: 'Chris Powers,Senture', Tags: 'Project Capitol, Project Jade', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:call', Details: 'Called Chris but left voice mail', date: '14/12/21', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers, DRS Services USA', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com   \n To: CPandya@HL.com \n Confirming receipt, will be back to you shortly – thanks Chris. \n  Best, \n Christina Wilkinson \n  Christine Wilkinson \n  Partner, Cirrus Capital \n From: Pandya, Chris [mailto:CPandya@HL.com]  \n To: cwilkinson@cirruscapitalng.com \n Subject: Follow Up \n  Christine, \n   Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. \n  Let me know if you have any questions / comments on the NDA and I look forward to catching up soon.\n  Best, \n  Chris Powers \n  Director \n  Houlihan Lokey', date: '14/12/21', nameName: 'Email:Re: Follow up', subject: 'www.google.com', Participants: 'Chris Powers,Finaccess Group ', Tags: 'Project Friday, Project Capitol', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: Pandya, Chris [mailto:CPandya@HL.com]   \n  To: cwilkinson@cirruscapitalng.com \n Subject: Follow Up  \n  Christine, \n   Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. \n  Let me know if you have any questions / comments on the NDA and I look forward to catching up soon.\n  Best,  \n  Chris Powers \n  Director \n  Houlihan Lokey', date: '14/12/21', nameName: 'Email:Follow Up', subject: 'www.google.com', Participants: 'Chris Powers, DRS Services USA', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'Spoke to Chris about DRS Services USA.', date: '15/11/21', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers, DRS Services USA', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:date_input', Details: 'Meet with Chris at Damian. He\'s working on a few pitches and will share more information before the year is out.', date: '02/11/21', nameName: 'Meeting in Vegas', subject: 'www.google.com', Participants: 'Chris Powers, FinaccessGroup ', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: cwilkinson@cirruscapitalng.com \n To: CPandya@HL.com \n Hey Chris \n Just let you know that I won’t be making it to NYC. \n  Best,\n  Christine Wilkinson \n  Partner, Cirrus Capital \n  From: Pandya, Chris [mailto:CPandya@HL.com]  \n  To: cwilkinson@cirruscapitalng.com  \n Subject: NYC   \n Christine, \n Will you be in NYC for the 2022 Business Services Conference? \n Best,\n Chris Powers\n  Director\n Houlihan Lokey', date: '28/10/21', nameName: 'Email: RE: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: Pandya, Chris [mailto:CPandya@HL.com]  \n  To: cwilkinson@cirruscapitalng.com\n  Subject: NYC \n  Christine, \n  Will you be in NYC for the 2022 Business Services Conference?\n  Best,  \n Chris Powers\n  Director \n  Houlihan Lokey', date: '11/10/21', nameName: 'Email: NYC', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: CPandya@HL.com To: \n Christine, hope all is well. \n Want to let  you know we\'re pitching hard for Senture with the expected decision by end of the week, ill keep you posted. \n Best, \n Chris Powers \n Director', date: '24/09/21', nameName: 'Email:RE: Cirrus Capital - Catching Up', subject: 'www.google.com', Participants: 'Chris Powers, Senture', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:date_input', Details: 'BD discussion', date: '04/09/21', nameName: 'Meeting', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:call', Details: 'Call with Chris', date: '24/08/21', nameName: 'Call', subject: 'www.google.com', Participants: 'Chris Powers', Tags: 'Project Jade, Project Nitro', peopleuser: 'click here to view all people' },
                ];
                }
                else if(this.recordId=='0018c00002KHLpBAAX'){
                    this.headerText = 'All Interactions With Houlihan Lokey Howard & Zukin'
                    this.data = [
                    { dynamicIcon: 'utility:date_input', Details: 'Spoke to Chris. He\'s recovered from a bad back which he injured while skiiing.Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. Will connect again in a month.', date: '08/08/22', nameName: 'BPO Connect', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYqVEAU/view', Participants: 'Danny Gross, TLK Group', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:email', Details: 'From: tbattersby@HL.com To: cwilkinson@cirruscapitals.com  \n Christine, hope all is well.  \n  I want to let you know that I\'ve been talking to a BPO company, Senture. The talks are getting serious where I think the company will be on the market soon. \n Give me a call if you want to chat about Senture  \n Best, \n Tom Battersby \n  Director', date: '01/08/22', nameName: 'EMAIL: Senture', subject: 'https://cirruscapital--poc2.sandbox.lightning.force.com/lightning/r/Task/00T8c00003xeYs7EAE/view', Participants: 'Tom Battersby, Senture', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:event', Details: 'Had Dinner with Todd where we spoke about Softbank wanting to off-load ARM Holdings after the failed NVIDIA Deal. They\'re looking to IPO or private sale.', date: '25/07/22', nameName: 'Dinner', subject: 'www.google.com', Participants: 'Todd Carter, Nvidia, ARM Holdings, Softbank', peopleuser: 'click here to view all people' },
        
                    { dynamicIcon: 'utility:call', Details: 'Spoke to Scott about their acquisition of GCA Altium. Scott said he\'ll share more information as they integrate GCA better with Houlihan Lokey.', date: '22/07/22', nameName: 'GCA Altium News', subject: 'www.google.com', Participants: 'Scott Adelson, GCA Altium', Tags: 'Project Friday', peopleuser: 'click here to view all people' },
                    ];
                }
                else{
                    this.data = [
                    ]; 
                }
                
            }
            
            else if(this.timeRef==true)
            {
                if(this.recordId=='0038c00002noffhAAA')
                    {
                        this.headerText='All Interactions With Senture';
                        this.data = [
                            { dynamicIcon: 'utility:date_input', Details: 'Spoke to Chris. \n He\'s recovered from a bad back which he injured while skiiing.\n  Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies.\n  Will connect again in a month.', date: '08/08/22', nameName: 'BPO Connect', subject: 'www.google.com', Participants: 'Chris Powers,Danny Gross,TLK Group', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol, Project Blackwell', peopleuser: 'click here to view all people' },
                        ];
                    }
                    
                    else if(this.recordId=='0018c00002TNXjcAAH'){
                        this.headerText='Brian Cole Interactions';
                        this.data = [
                            { dynamicIcon: 'utility:call', Details: 'Brian called to tell me he\'s finally made contact with Michael, took so long due to Michael traveling through Africa on Safari. They\'re planning to meet up over dinner when next time they\'re in the same city. Should be within a month. \n  Will follow up soon.', date: '06/04/22', nameName: 'Senture Update', subject: 'https://cirruscapital.lightning.force.com/lightning/r/Task/00T8c00003xeYwdEAE/view', Participants: 'Brian Cole, Michael Nessler, Robert W. Baird, Senture', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol, Project Blackwell', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:call', Details: 'Called Brian and he said he\'s trying to make contact with Michael, no luck yet.', date: '05/04/22', nameName: 'Senture follow-up', subject: 'https://cirruscapital.lightning.force.com/lightning/r/Task/00T8c00003xeYyAEAU/view', Participants: 'Brian Cole, Michael Nessler, Robert W. Baird, Senture', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol, Project Blackwell', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Spoke to Brian Cole about Senture. Brian know\'s Michael Nessler from his days playing Lacrosse, they played together for a few years. Brian will reachout to Michael.', date: '04/04/22', nameName: 'Lunch Meeting', subject: 'https://cirruscapital.lightning.force.com/lightning/r/00T8c00003xeZ1YEAU/view', Participants: 'Brian Cole, Michael Nessler, Robert W. Baird, Senture', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol, Project Blackwell', peopleuser: 'click here to view all people' },
                        ];
                    }
                    else if(this.recordId=='0018c00002KHLpBAAX'){
                        this.headerText='All Interactions With Senture';
                        this.data = [
                            { dynamicIcon: 'utility:email', Details: 'From: tbattersby@HL.com To: cwilkinson@cirruscapitals.com \n Christine, hope all is well. \n I want to let you know that I\'ve been talking to a BPO company, Senture. The talks are getting serious where I think the company will be on the market soon.\n Give me a call if you want to chat about Senture \n Best, \n Tom Battersby \n Director', date: '01/08/22', nameName: 'Senture', subject: 'www.google.com', Participants: 'Tom Battersby,Senture', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol, Project Blackwell', peopleuser: 'click here to view all people' },
                        ];
                    }
                    else{
                        this.data = [];
                    }
            }
            else if(this.recordId==EXODUS.EXODUS_ID && this.timeRefname) {
                // ExodusPoint (CD-230): Meetings with <contact>
                const name = decodeURIComponent(this.timeRefname);
                this.headerText='Meetings with '+name;
                this.data = EXODUS.contactMeetingRows(name);
                this.columns = this.columns.map(c => c.fieldName === 'Details' ? Object.assign({}, c, {wrapText: false}) : c);
            }
            else if(this.recordId==CITADEL.CITADEL_ID && this.timeRefname) {
                // JPMC v1q: Meetings with <contact> (meetings and calls only)
                const name = decodeURIComponent(this.timeRefname);
                this.headerText='Meetings with '+name;
                this.data = CITADEL.contactMeetingRows(name);
                // Details shown as clip text (single line, truncated)
                this.columns = this.columns.map(c => c.fieldName === 'Details' ? Object.assign({}, c, {wrapText: false}) : c);
            }
            else if(this.recordId=='0018c00002q9yZTAAY') {
                this.headerText='Meetings with Margot Wirth';
                this.data = [
                    { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n\n• We then discussed their possible commitment to Cirrus IR Fund IV\n\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n\nThe meeting ran over – most likely they will schedule a follow up next month', date: '01/10/2022', nameName: 'Discuss Fund IV and Fund III', subject: 'www.google.com', participants: 'Margot Wirth', tags: 'One Equity Partners, Cambridge Associates ', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:email', Details: 'From: rfisher@cirruscapitals.com\nTo: Margot Wirth [mailto:mwirth@calstrs.com]\nGreat. Tomorrow at 1pm ET works well. Will send invite now.\n\nLook forward to connecting.\n\nRichard Fisher\nPartner\n\nCirrus Capitals\n\nO: 310.228.9579 |M: 650.464.0793\n\nrfisher@cirruscapitals.com <mailto:rfisher@cirruscapitals.com> | www.cirruscapitals.com\n\nFrom: Margot Wirth [mailto:mwirth@calstrs.com]\nSent: Tuesday, October 31, 2017 12:55 PM\nTo: Fisher, Richard <rfisher@cirruscapitals.com>\nSubject: RE: Catching Up\n\nHi Margot,\n\nGood to hear from you. I am free tomorrow before 130pm ET or Thursday afternoon ET. Let me know if any of these times work for you. Look forward to catching up.\n\nRegards,\n\nMargot', date: '12/01/2022', nameName: 'Email: RE: Catching Up', subject: 'www.google.com', participants: 'Margot Wirth', tags: 'One Equity Partners', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Met with Margot to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. Margot was quite interested in the kind of companies we are targeting. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.\n\nMargot also mentioned that they are talking with Mercer Consulting to assist them with investments next year', date: '09/08/2022', nameName: 'Quarterly Catchup', subject: 'www.google.com', participants: 'Margot Wirth', tags: 'One Equity Partners', peopleuser: 'click here to view all people' },
                    { dynamicIcon: 'utility:date_input', Details: 'Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon', date: '08/08/2022', nameName: 'Investment Opportunities Follow Up', subject: 'www.google.com', participants: 'Margot Wirth, Michael Yager, Tiffany Black', tags: 'One Equity Partners', peopleuser: 'click here to view all people' },
                ];
            }
            else{
                if(this.recordId=='0018c00002KHLpBAAX')
                    {
                        this.headerText='Meetings with Chris Powers';
                        this.data = [
                            { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. \nHe\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. \nWill connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'www.google.com', participants: 'Chris Powers, Danny Gross', tags: 'TLK Group', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'www.google.com', participants: 'Eric Siegert, Chris Powers, Todd Carter', tags: '', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Dinner with Chris @ Providence', date: '01/31/2022', nameName: 'Dinner', subject: 'www.google.com', participants: 'Chris Powers', tags: '', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:call', Details: 'Called Chris but left a voicemail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', participants: 'Chris Powers', tags: '', peopleuser: 'click here to view all people' },
                       
                        ];
                    }
                    else if(this.recordId=='001Ka00004WHPrTIAX')
                    {
                        this.headerText='Meetings with Jerald Gilbert';
                        this.data = [
                            { dynamicIcon: 'utility:call', Details: 'Spoke to Chris. \nHe\'s recovered from a bad back which he injured while skiiing. Chris mentioned he\'s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other BPO companies. \nWill connect again in a month.', date: '01/05/2023', nameName: 'BPO Connect', subject: 'www.google.com', participants: 'Jerald Gilbert, Danny Gross', tags: 'TLK Group', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Had a productive call with the HL team. The objective was two folds: \n\nHL to present their view of the market \nExplain to them what we were looking for in the BPO space \n\nThis is a relatively new space for them (seems like they have been involved in the past two years). They had commissioned a market study last year and decided to invest more resources into this practice. Their technology practice seems to be leading this initiative, which is not surprising since several emerging players in this market are all technology based. They mentioned Polyzen and Fuze as two firms that have been attracting a lot of attention. \n\nWe also discussed the intersection of BPO services and the CX space. They suggested that Alex Wong at Results CX might be a good person to connect with. TLK and Talkdesk are two other firms that is looking to expand in the CX market. \n\nThe meeting ran over – most likely they will schedule a follow up next month"', date: '01/04/2023', nameName: 'Discuss BPO Opportunities', subject: 'www.google.com', participants: 'Eric Siegert, Jerald Gilbert, Todd Carter', tags: '', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:date_input', Details: 'Dinner with Chris @ Providence', date: '01/31/2022', nameName: 'Dinner', subject: 'www.google.com', participants: 'Jerald Gilbert', tags: '', peopleuser: 'click here to view all people' },
                            { dynamicIcon: 'utility:call', Details: 'Called Chris but left a voicemail', date: '01/25/2022', nameName: 'Call', subject: 'www.google.com', participants: 'Jerald Gilbert', tags: '', peopleuser: 'click here to view all people' },
                       
                        ];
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
                        // {
                        //     dynamicIcon: 'utility:date_input',
                        //     Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...',
                        //     date: '12/11/21',
                        //     Subject: 'Wilson Vaccaro',
                        //     user1: 'Brandon Bator',
                        //     user2: 'Brandon Bator'
                        // },
                        // { dynamicIcon: 'utility:date_input', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'Meeting with Chin Pandya to discuss Bill Gosling Outsourcing and Dave Rae and  Mark Fisher & Jennifer Muller', subject: 'www.google.com', user1: 'Tom Battersby, Mark Fisher, Christopher Crain, Scott Adelson', Tags: 'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro, Project Jade, Project Capitol, Project Blackwell', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:call', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'Wilson Vaccaro', subject: 'www.google.com', user1: 'Matteo Manfredi,  Scott Adelson,', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:call', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'Wilson Vaccaro', subject: 'www.google.com', Tags: 'Project Jade, Project Friday', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:date_input', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'Wilson Vaccaro', subject: 'www.google.com', user1: 'Davis Bergson, Matteo Manfredi', Tags: 'Project Concentration', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:call', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'Wilson Vaccaro', subject: 'www.google.com', user1: 'Mark Fisher, Scott Adelson', Tags: 'Project Jade, Project Odyssey', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:date_input', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'Wilson Vaccaro', subject: 'www.google.com', user1: 'Davis Bergson, Mark Fisher', Tags: 'Project Concentration, Project Rosario', peopleuser: 'click here to view all people' },

                        // { dynamicIcon: 'utility:call', Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...', date: '12/11/21', nameName: 'Wilson Vaccaro', subject: 'www.google.com', user1: 'Matteo Manfredi, Davis Bergson', Tags: 'Project Odyssey, Project Jade', peopleuser: 'click here to view all people' },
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
        // jagriti ui change 
        const style = document.createElement('style');
        style.innerText = `.text-truncate button.slds-button {
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
            border:none;
        }
        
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
        
        .viewallScreen-datatable .slds-truncate {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            -webkit-line-clamp: 1;
            white-space: pre-line;
            word-wrap: break-word;
            hyphens: auto;
            max-width: 100%;
        }
        
        .viewallScreen-datatable .slds-button {
            text-align: left;
            line-height: 18px;
        }
        
        .viewallScreen-datatable td {
            height: 41px;
        }
        .viewallScreen-datatable .slds-has-focus.slds-is-resizable .slds-th__action,
        .viewallScreen-datatable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .viewallScreen-datatable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .viewallScreen-datatable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen-datatable .slds-is-resizable .slds-th__action:focus,
        .viewallScreen-datatable .slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen-datatable .slds-table th:focus,
        .viewallScreen-datatable .slds-table th.slds-has-focus,
        .viewallScreen-datatable .slds-table [role="gridcell"]:focus,
        .viewallScreen-datatable .slds-table [role="gridcell"].slds-has-focus,
        .viewallScreen-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .viewallScreen-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
          box-shadow: none !important;
          background: none !important;
        } 
        .viewallScreen-datatable .slds-th__action:focus, .slds-th__action:hover,
        .viewallScreen-datatable .slds-table tr:hover{
          box-shadow: none !important;
        } 
        .viewallScreen-datatable .slds-th__action{
            background: #f3f3f3 !important;
        }
        .viewallScreen-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th{
            background: none !important;
        }
        .viewallScreen-datatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }
        .viewallScreen-datatable .slds-button:focus{
            box-shadow: none;
        }
       
    
        `;
        this.template.querySelector('.main-Container-viewmeeting').appendChild(style);
        // end----------------
        
}}