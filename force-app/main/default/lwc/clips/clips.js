import { LightningElement,wire } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';

export default class Clips extends LightningElement {
    popoverFilterCheckbox = false;
    urlId2;
    popoverFilterCheckbox = false;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
       if (currentPageReference) {
          console.log(JSON.stringify(currentPageReference));
          this.urlId2 = currentPageReference.attributes.attributes?.isModalOpen;
          console.log(this.urlId2 ,"urlcheck");
       } 
    }

    get checkBoxOptions() {
        return [
            { label: 'Email', value: 'option1' },
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
        ];
    }

    data = [
        {  Details: 'PortCo insights about Senture', date: '03/20/2022', nameName: 'PortCo Intel Senture',  tags:'www.google.com',tagName:'Early Opportunity - Senture, Senture, John Smith, Acme Corp, Emily Johnson, TwitchTV, Michael Chen, Innovate LLC, Sara Lee Talent Solutions Group, Christine Wilkinson, Robert Lozano, Michele Chandler',createdby: ''},
        {  Details: 'M&A Market analysis covering opperational, market, talent, and cost synergies.', date: '12/22/2022', nameName: 'Senture M&A Synergies',  tags:'www.google.com',tagName:'Early Opportunity - Senture, Senture, Convergys Corporation, EXL Service Holdings, iQor Goldings Inc., Sutherland Global Services Inc., Sykes Enterprises, Incorporated, Christine Wilkinson, Robert Lozano, Michele Chandler',createdby: 'Robert Lorenzo '},
        {  Details: 'Internal Notes From Asia Pacific Petroleum Conference 2022', date: '11/15/2022', nameName: 'Asia Pacific Petroleum Conference 2022, Singapore',  tags:'www.google.com',tagName:'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano',createdby: 'Robert Lorenzo '},
        {  Details: 'The renewables industry, which includes solar, wind, hydro, geothermal, and biomass energy, is facing several challenges that are hindering its growth and development.', date: '03/30/2023', nameName: 'Challenges in the renewables industry',  tags:'www.google.com',tagName:'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano',createdby: 'Robert Lorenzo '},
        {  Details: 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.', date: '03/24/2023', nameName: 'Senture Advisor Intelligence',  tags:'www.google.com',tagName:'Early Opportunity - Senture, Houlihan Lokey, William Blair, Piper Sandler, Lincoln International, Senture, Christine Wilkinson, Robert Lozano, Michele Chandler',createdby: 'Lauren Murphy'},
        {  Details: 'Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting', date: '03/15/2021', nameName: 'Expert & Consultants Senture',  tags:'www.google.com',tagName:'Early Opportunity - Senture, Senture, McKinsey & Company, John Smith, PwC Consulting, Deloitte Consulting, BPO Stategies, Christine Wilkinson, Robert Lozano, Michele Chandler',createdby: 'Christine Wilkinson '},
        {  Details: 'Collated intelligence about hydro from past meeting intel with Rick Rozman, John Harper and KPMG', date: '02/10/2023', nameName: 'Meeting Prep Research for CleanChoice CEO',  tags:'www.google.com',tagName:'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano',createdby: 'Lauren Murphy'},
        {  Details: 'Details notes about Senture\'s competitors', date: '01/05/2023', nameName: 'Senture Competitor Summary',  tags:'www.google.com',tagName:'Early Opportunity - Senture, Senture, Convergys Corporation, EXL Service Holdings, iQor Goldings Inc., Sutherland Global Services Inc., Sykes Enterprises, Incorporated, Christine Wilkinson, Robert Lozano, Michele Chandler',createdby: 'Lauren Murphy'},
        {  Details: 'Sector intel from various Investment banks', date: '04/10/2022', nameName: 'Summary of Key Conversations with Investment Banks',  tags:'www.google.com',tagName:'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano, Houlihan Lokey, Raymond James, Stephens, Mizuho',createdby: ''},        
        {  Details: 'Call with Pierre Nanterme about Business Services, BPO and Customer experience (CX) industry and sectors. Pierre thinks the space is primed for change with Technology, specifically AI technology.', date: '08/08/2022', nameName: 'Call with Business Services Expert',  tags:'www.google.com',tagName:'Project Screens; Pierre Nanterme',createdby: 'Robert Lorenzo'},
        { nameName: 'TalkDesk Initial meeting', date: '01/08/2022', Details: 'Summary of the relationship and news about TalkDesk and their C-level team',  tags:'www.google.com',tagName:'Tiago Paiva, TalkDesk',createdby: 'Christine Wilkinson '},
        { nameName: 'Houlihan Lokey', date: '25/07/2022', Details: 'Houlihan Lokey been sending bad deals, we should connect with them to discuss our goals',  tags:'www.google.com',tagName:'Houlihan Lokey',createdby: 'Robert Lorenzo'},
        { nameName: 'Brendan Ryan', date: '25/07/2022', Details: 'Brendan Ryan requested a meeting so preparing summary of our relationship',  tags:'www.google.com',tagName:'Raymond James, Brendan Ryan',createdby: 'Christine Wilkinson'},
        { nameName: 'Andrew Jessen', date: '06/06/2022', Details: 'Management Meeting Preperationg for Project Gulf. Summary of previous Management meeting notes',  tags:'www.google.com',tagName:'William Blair, Andrew Jessen, Project Gulf',createdby: 'Robert Lorenzo'},
        { nameName: 'Renewables Q&A ', date: '01/04/2022', Details: 'List of open questions that we need help on',  tags:'www.google.com',tagName:'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano',createdby: 'Christine Wilkinson '},
        { nameName: 'BPO Cold calling', date: '10/03/2022', Details: 'Contact details for executives to cold call',  tags:'www.google.com',tagName:'BPO Services',createdby: 'Robert Lorenzo'},

       
    ];
    columns = [
        // { label: 'Type', initialWidth: 50, hideDefaultActions: true, type: 'text', sortable: false, cellAttributes: { iconName: { fieldName: 'dynamicIcon' } } },
    
        { label: 'Date', fieldName: 'date', type: 'text', initialWidth: 110, sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left' }},
    
        { label: 'Name', fieldName: 'name',initialWidth: 300, type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' }},cellAttributes:{ class: 'text_underline'}},
    
        { label: 'Summary', fieldName: 'Details', wrapText: true, type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'Details' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Tags', fieldName: 'tagName', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'tagName', }, name:'tagged',variant: 'base',  tooltip: { fieldName: 'tagName' }},cellAttributes:{ class: 'text_underline'}},

        { label: 'Created By', fieldName: 'createdby',initialWidth: 160, wrapText: true, type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'createdby' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'createdby' }, title: { fieldName: 'createdby' }},cellAttributes:{ class: 'text-black'}},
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
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal();
        }
        else if (event.detail.action.name === 'tagged') {
            const objChild = this.template.querySelector('c-all-Interaction-Pop');;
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
            console.log(this.urlId2, "@urlid2");
            if(this.urlId2){
                setTimeout(() => {
                    const objChild = this.template.querySelector('c-clip-View-Pop');
                    objChild.openModal();
                },500);
                
            }
    }
    /* edit pop overlap*/
    handleNotePopup() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-email-lwc');
        objChild.openModal(this.recordId);
    }

    // @api isEmail;
    // handleNotePopup(event) {
    //     this.isModalOpen = false;
    //     // this.isEmail = event.detail.isEmail;
    //     if(this.isEmail == true){
    //         const objChild = this.template.querySelector('c-send-Email-Popup');
    //         objChild.openModal(this.recordId);

    //     }
    //     else{
    //         const objChild = this.template.querySelector('c-add-Notes-Popup');
    //         objChild.openModal(this.recordId);
    // }
    // }
    renderedCallback() {
        console.log(this.isRendered);
        let lineClamp = document.createElement('style');
        let SubjectlineClamp = document.createElement('style');
        lineClamp.innerText = '.viewallScreen .slds-hyphenate {display: -webkit-box;-webkit-box-orient: vertical;overflow: hidden;text-overflow: ellipsis;-webkit-line-clamp: 2;white-space: pre-line;word-wrap: break-word;hyphens: auto; }';
        SubjectlineClamp.innerText = '.viewallScreen .slds-truncate {display: -webkit-box;-webkit-box-orient: vertical;overflow: hidden;text-overflow: ellipsis;-webkit-line-clamp: 2;white-space: pre-line;word-wrap: break-word;hyphens: auto; max-width: 100%;}';
        // this.template.querySelector('lightning-datatable').appendChild(lineClamp);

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
        .flexipageHeader {
            display: none !important;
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
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
          box-shadow: none !important;
        } 
        .viewallScreen .slds-th__action:focus, .slds-th__action:hover,
        .viewallScreen .slds-table tr:hover{
          box-shadow: none !important;
        } 
        .viewallScreen .slds-th__action{
            background: #f3f3f3 !important;
        }
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>th{
            background: none !important;
        }
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }
        .viewallScreen .slds-button:focus{
            box-shadow: none;
        }
        .viewallScreen .button.slds-button:active, .viewallScreen .slds-button:active{
            border: none;
        }
        .viewallScreen .button.slds-button{
            border: none;
        }
        .text_underline button.slds-button:hover{
            text-decoration : underline;
        }
        td.text-black{
            height: 41px;
        }`;
        
        const style = document.createElement('style');
        style.innerText = `.text-black button.slds-button{
            color:#000 !important;
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
            cursor : text;
            border: none;
        }`;

        try {
            this.template.querySelector('lightning-datatable').appendChild(butnText);
            this.template.querySelector('lightning-datatable').appendChild(lineClamp);
            this.template.querySelector('lightning-datatable').appendChild(SubjectlineClamp);
            this.template.querySelector('.main-Container-clip')?.appendChild(style);
        }
        catch (err) {
            console.log("sss", err)
        }
        
    }
}