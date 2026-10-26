import { api, LightningElement, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class ConnectionsPopupES extends NavigationMixin(LightningElement) {
    @track isInternal = true;
    @track isexrnal =false;
    @track Connectionvalue = 'Internal';
    @api timeRefname='';
    @api recordId;
    get optionsInternalExternal() {
        return [
            { label: 'Internal', value: 'Internal' },
            { label: 'External', value: 'External' },
        ];
    }
    handleInternal(event) {
        this.value = event.detail.value;
        if (this.value == "External") {
            this.isexrnal = true;
            this.isInternal = false
        }
        else if(this.value == "Internal")
        {
            this.isInternal = true;
            this.isexrnal = false;
        }
    }
    
    columnsInternal = [
        { label: 'Team Members', fieldName: 'nameUrl',type: 'url', hideDefaultActions: true,  sortable: false,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'name', }, target: '_blank', tooltip: {fieldName: 'name'}}},

        { label: 'Title', fieldName: 'role', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},
 
        { label: 'Last Interaction Date', fieldName: 'interactiondateURL',initialWidth:160, type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactiondateTypeDate',},variant:'base' ,name:'interactiondateTypeDate', tooltip: {fieldName: 'interactiondateTypeDate'}}},

        { label: 'Interaction  Notes', fieldName: 'interactionnameTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionnameType',},variant:'base' ,name:'interactionnameType', tooltip: {fieldName: 'interactionnameType'}}},

        { label: 'Funds',iconName:'utility:user_role',initialWidth: 60, fieldName: 'dealuser', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'dealuser', }, variant: 'base',name:'deals'}},

        { label: 'Meetings and Calls',iconName:'utility:event',initialWidth: 60, fieldName: 'MeetingsCalls', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'calls'} },

        { label: 'Emails',iconName:'utility:email',initialWidth: 60, fieldName: 'emails', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'emails', }, variant: 'base',name:'emails'} },
    ];

    connectedCallback(){

        if(this.recordId='0018c00002q9yZTAAY') {
            if(this.timeRefname=='Harry Keiley') {
                this.headerText = 'Connections of Harry Keiley' 
                this.dataInternal = [
                    {nameUrl: 'www.google.com', name: 'Robert Lozano', role: 'Director', dealuser: '2', MeetingsCalls: '3',  emails: '4',interactionnameTypeUrl: 'www.google.com',interactionnameType: 'Spoke to Harry and Margot about their overall investment objectives for next year. Harry mentioned that they are looking to diversify their current allocation within alternatives. The focus will be more towards sustainability – renewables, hydropower as well the automotive sector, especially EVs',interactiondateType:'10/22/2022',interactiondateURL:'www.google.com'},  

                    {nameUrl: 'www.google.com', name: 'Christine Wilkinson', role: 'Partner', dealuser: '0', MeetingsCalls: '4',  emails: '4',interactionnameTypeUrl: 'www.google.com',interactionnameType: 'From: Keiley, Harry [mailto:hkeiley@calstrs.com] To: cwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday. As discussed, we have an investment committee meeting in December for which I do need the breakdown of our investments and their performance for the past five years. Once we are able to review that material I will let you know if we need any additional information. Thanks, Harry',interactiondateType:'08/12/2022',interactiondateURL:'www.google.com'} 
                ];
                this.dataExternal = [
                    {
                        name: 'Tiffany Black',nameUrl: 'www.google.com',legalName: 'Cambridge Associates',role: 'Managing Partner',deal: '1',mc: '2',email: '2',dynamicIcon: '',interactiondateType:'10/05/2022',interactiondateURL:'www.google.com',interactionnameType: 'From: lmurphy@cirruscapitals.com To: tiffany.black@cambridgeassociates.com;hkeiley@calstrs.com Hi Tiffany & Harry I was hoping to find time for a brief catch up call this week or next.Interested to hear how things have been on your end and latest with respect to Calstsr\’s investment plans as we head into 2023. I\’d love an opportunity to present our outlook about the global markets, as well as our plans for next year I look forward to catching up.Best,Lauren',interactionnameTypeUrl: 'www.google.com',
                    }
                ];
            }
        }
    }
    dataInternal = [
        {nameUrl: 'www.google.com', name: 'Robert Lozano', role: 'Director', dealuser: '2', MeetingsCalls: '2',  emails: '3', interactionnameType: 'Spoke to Scott and Eric about their acquisition of GCA Altium. Scott said he\'ll share more information as they integrate GCA better with Houlihan Lokey. Scott said Houlihan Lokey will be hiring two new partners within the business services group, Matthew Hudson and Spencer Lippman. Mr Hudson will be located in Baltimore and Mr Lippman in Houston',interactiondateTypeDate:'07/22/2022',interactiondateURL:'www.google.com'},
        {nameUrl: 'www.google.com', name: 'Christine Wilkinson', role: 'Partner', dealuser: '4', MeetingsCalls: '1',  emails: '1', interactionnameType: 'From: Siegert, Eric [mailto:esiegert@HL.com] To: \ncwilkinson@cirruscapitalng.com Subject: Follow Up Christine, Good catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the DRS Services USA Teaser and NDA. Let me know if you have any questions / comments on the NDA and I look forward to catching up soon. Best, Eric',interactiondateTypeDate:'06/12/2022',interactiondateURL:'www.google.com'},        
        
];
columnsExternal = [
    { type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base',name:'download', title:'Add Contact'}},

    { label: 'People', fieldName: 'nameUrl', hideDefaultActions: true, type: 'url', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'name', }, target: '_blank', tooltip: {fieldName: 'name'}} },

    { label: 'Legal Name', fieldName: 'nameUrl', hideDefaultActions: true, type: 'url', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'legalNameType', }, target: '_blank', tooltip: {fieldName: 'name'}} },

    { label: 'Title', fieldName: 'role', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Last Interaction Date', fieldName: 'interactiondateURL',initialWidth:160,  type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,name:'interactionnameType', tooltip: {fieldName: 'interactiondateType'}}},

    { label: 'Interaction  Notes', fieldName: 'interactionnameTypeUrl',type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionnameType',},variant:'base' ,name:'interactionnameType', tooltip: {fieldName: 'interactionnameType'}}},

    { label: 'Funds',iconName:'utility:user_role',initialWidth: 60, fieldName: 'deal', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'dealuser'}},

    { label: 'Meetings and Calls', iconName:'utility:event',initialWidth: 60, fieldName: 'mc', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'mc', }, variant: 'base',name:'call'} },

    { label: 'Emails', iconName:'utility:email',initialWidth: 61, fieldName: 'email', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'email', }, variant: 'base',name:'email'} },
];
	
	
	dataExternal = [
    {
        name: 'Erin Gruber',
        nameUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Contact/0038c000039BjeIAAS/view',
        legalNameType: 'Axinn',
        legalNameUrl: 'www.google.com',
        role: 'Managing Partner',
        deal: 3,
        mc: 0,
        email: 2,
        dynamicIcon: 'utility:',
        lastInteractionDate:'10/05/2022',
        interactiondateURL:'www.google.com',
        //interactionnameTypeUrl: 'www.google.com',
        interactionnameType: 'From: lmurphy@cirruscapitals.com \nTo: erin.gruber@axinn.com; eseigert@hl.com \n\nHi Erin & Eric \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. We advised on multiple transactions in the space over 2022 including American Techlab & TLK Group, would be great to share what we learnt and see how we align. \n\nI look forward to catching up. \n\nBest, \nRobert',
    },
    {
        name: 'Brian Wintr',
        nameUrl: 'www.google.com',
        legalNameType: 'Senture',
        legalNameUrl: 'www.google.com',
        role: 'Chief Financial Officer',
        deal: 1,
        mc: 1,
        email: 1,
        dynamicIcon: 'utility:',
        lastInteractionDate:'03/25/2022',
        interactiondateURL:'www.google.com',
        //interactionnameTypeUrl: 'www.google.com',
        interactionnameType: 'Call with Brian and Eric about Project Screen \n\nKey Takeaways: \nEric has a long history with Brian (they went to the same college). Brian was open to sharing detailed financials for the past 2 years',
    },

];


handleRowActions(event) {
    if(event.detail.action.name==='dealusers') {
        // const objChild = this.template.querySelector('c-contact-Deallist-Popup');
        // objChild.openModal();
        var compDefinition = {
            componentDef: "c:contactDeallistPopup",
            attributes: {
                propertyValue: "100",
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
    else if(event.detail.action.name==='calls'){
        // const objChild = this.template.querySelector('c-view-All-Popup-Screen');
        // objChild.openModal('Meetings and Calls With Madelyn Passaquindici');
        var compDefinition = {
            componentDef: "c:viewMeetingPopUp",
            attributes: {
                propertyValue: "100",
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
    else if(event.detail.action.name==='emails'){
        // const objChild = this.template.querySelector('c-view-All');
        // objChild.openModal('Emails With Madelyn Passaquindici');
        var compDefinition = {
            componentDef: "c:viewAll",
            attributes: {
                propertyValue: "100",
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        })
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/ 
    }
    else  if(event.detail.action.name==='interactionnameType') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal();
        }
}

handleContactRow(event) {
    if(event.detail.action.name==='dealuser') {
        var compDefinition = {
            componentDef: "c:contactDeallistPopup",
            attributes: {
                propertyValue: "100",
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
    else if(event.detail.action.name==='call'){
        var compDefinition = {
            componentDef: "c:viewMeetingPopUp",
            attributes: {
                propertyValue: "100",
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        })
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/ 
    }
    else if(event.detail.action.name==='email'){
        var compDefinition = {
            componentDef: "c:viewAll",
            attributes: {
                propertyValue: "100",
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        })
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/ 
    }
    else  if(event.detail.action.name==='interactionnameType') {
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal();
    }
    // else if(event.detail.action.name==='download'){
    //     this.publishEvent('Account.New_Contact');  
    // }
    else if(event.detail.action.name==='download'){
        // const objChild = this.template.querySelector('c-new-Contact-Popup');
        // objChild.openModal();
        alert("Same popup will appear as it is on firm acuity page , Check form dev org");
    }
}
/*popups overlapping sol*/
handleNoteClick() {
    this.isModalOpen = false;
    const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
    objChild.openModal(this.recordId);
}
renderedCallback(){
    let showTootil_hide_slds_truncate = document.createElement('style');
    let tableBckNone = document.createElement('style');

    showTootil_hide_slds_truncate.innerText = `.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .contactnewDataTable table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}`;

    this.template.querySelector('lightning-datatable').appendChild(showTootil_hide_slds_truncate);
    const style = document.createElement('style');
    style.innerText = `.con-data-tble .slds-grid_vertical-align-center,
    .con-data-tble1 .slds-grid_vertical-align-center,
    .tabDataTable .slds-grid_vertical-align-center {
        display: flex;
        align-items: center;
        justify-content: center;
        }
        
        .textColor {
            color: rgb(1, 118, 211) !important;
        }

        /*.contactnewDataTable .slds-truncate{
            white-space: break-spaces !important;
        }*/

        .text-black-btn,
        .text-black-btn .slds-text-link:hover,
        .text-black-btn .slds-text-link:focus {
            text-decoration: none !important;
        }
        
        .con-data-tble1 table tr th:nth-child(1) .slds-th__action {
            border-right: 0px solid #ccc !important;
        }
        
        .con-data-tble1 table tr th:nth-child(8) .slds-th__action {
            border-right: 0px solid #ccc !important;
        }
        
        .radioBtnsInterExter .slds-radio_button__label {
            background: #787878;
            color: #fff;
        }
        
        .power-btn button.slds-button {
            white-space: nowrap !important;
            text-overflow: ellipsis !important;
            max-width: 100% !important;
            display: block !important;
            overflow: hidden !important;
            border: none;
            text-align: left;
            /*color: #000;*/
            line-height: 18px;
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

        .slds-has-focus.slds-is-resizable .slds-th__action,
        .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .slds-is-resizable .slds-th__action:focus,
        .slds-is-resizable .slds-th__action:focus:hover,
        .slds-table th:focus,
        .slds-table th.slds-has-focus,
        .slds-table [role="gridcell"]:focus,
        .slds-table [role="gridcell"].slds-has-focus,
        .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
          box-shadow: none !important;
        } 
        .slds-th__action:focus, .slds-th__action:hover,
        .slds-table tr:hover{
          box-shadow: none !important;
        } 
        .slds-th__action{
            background: #f3f3f3 !important;
        }
        .slds-table:not(.slds-no-row-hover) tbody tr:hover>th{
            background: none !important;
        }
        .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }
        .slds-button:focus{
            box-shadow: none;
        }
        .viewallScreen .button.slds-button:active, .viewallScreen .button.slds-button{
            border: none;
        }
        .slds-has-focus{
            -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
            box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
        }
   
   `;
    this.template.querySelector('.main-Container').appendChild(style);

    tableBckNone.innerText = `.contactnewDataTable span.slds-th__action{
        -webkit-box-shadow: #dddbda 0 -1px 0 inset, #dddbda 0 1px 0 inset !important;
        box-shadow: #dddbda0d 0 -1px 0 inset, #dddbda08 0 1px 0 inset !important;
    }`;

    this.template.querySelector('lightning-datatable').appendChild(tableBckNone);  
}}
// nikita 10 - 22 - 4:38