import { LightningElement, track, api,wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
/* for add icon standard popup */
import { publish, MessageContext } from "lightning/messageService";
import ICON_CHANNEL from "@salesforce/messageChannel/lwcChannel__c";
/* for add icon standard popup */
const columnsInternal = [
    { label: 'People', fieldName: 'name', hideDefaultActions: true, type: 'url', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular slds-is-sorted_asc' }, typeAttributes: {label: {fieldName: 'name'},  target: '_blank', tooltip: {fieldName: 'name'} } },

    { label: 'Title', fieldName: 'role',  type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},

    { label: 'Deals',iconName:'utility:user_role',initialWidth: 60, fieldName: 'deal', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal'} },

    { label: 'Meetings',iconName:'utility:event',initialWidth: 60, fieldName: 'mc', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'mc', }, variant: 'base',name:'call'} },

    { label: 'Emails',iconName:'utility:email',initialWidth: 62, fieldName: 'email', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'email', }, variant: 'base',name:'email'} },
];
const columnsExternal = [
    { type: 'button', hideDefaultActions: true, fixedWidth: 32,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base',name:'download', title:'Add Contact'}},

    { label: 'People', fieldName: 'name', hideDefaultActions: true, type: 'url', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular slds-is-sorted_asc' }, typeAttributes: {label: {fieldName: 'name'},  target: '_blank', tooltip: {fieldName: 'name'} } },
    { label: 'Legal Name', fieldName: 'name', hideDefaultActions: true, type: 'url', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular slds-is-sorted_asc' }, typeAttributes: {label: {fieldName: 'name'},  target: '_blank', tooltip: {fieldName: 'name'} } },

    { label: 'Title', fieldName: 'role',  type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'role' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'role' }, title: { fieldName: 'role' }},cellAttributes:{ class: 'text-black'}},
    
    { label: 'Deals',iconName:'utility:user_role',initialWidth: 60, fieldName: 'deal', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal'} },

    { label: 'Meetings', iconName:'utility:event',initialWidth: 60, fieldName: 'mc', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'mc', }, variant: 'base',name:'call'} },
    
    { label: 'Emails', iconName:'utility:email',initialWidth: 62, fieldName: 'email', hideDefaultActions: true, type: 'button', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text-black-btn',alignment: 'center'  },typeAttributes: {label: {fieldName: 'email', }, variant: 'base',name:'email'} },
];

export default class Contact_insight_HF extends NavigationMixin(LightningElement) {
    @track hasRendered = true;
    @api recordId;
/* for add icon standard popup */
    @wire(MessageContext)
    messageContext;
    publishEvent(actionName) {
        const messaage = {
            quickActionName: actionName
          };
          //4. Publishing the message 

          publish(this.messageContext, ICON_CHANNEL, messaage);

    }
   /* for add icon standard popup */ 
    value = 'Firms';
    companyData = true;
    peopleData = false;
    dealsData = false;
    themesData = false;
    clipsData = false;
    openModal = false;
    isAdvisorTable = false;
    isIntractionCard = false;
    isViewAllPopupOpen=false;
    @track Connectionvalue = 'Internal';
    @track isInternal = true;
    data_company = [];
    Filtervalue = [];
    data_theme = [];
    data_clip = [];

    get optionsFilter() {
        return [
            { label: 'Email', value: 'email' },
            { label: 'Meetings', value: 'meetings' },
            { label: 'Calls', value: 'calls' },
        ];
    }
    valuesorting = 'Date';
    get optionsforsorting() {
        return [
            { label: 'Date', value: 'Date' },
            { label: 'Stage', value: 'Stage' },
            { label: 'Highest Stage', value: 'Higheststage' },
        ];
    }
    handleChangesorting(event) {
        this.value = event.detail.value;
    }
    /*phase 2 */
    clrChange(event){
        const evt = event.currentTarget;
        evt.classList.add('bgWhite');
    }

    handleNewDeal(){
        this.publishEvent('Contact.New_Deal_Contact');
        }
    
    handleNewDealTeam(){
        this.publishEvent('Contact.New_Sourced_Deal');
                    
    }
        
/*phase 2 */
/* for interaction cards subject popup*/
taskViewpopup(){
    const objChild = this.template.querySelector('c-view-Tasks-Pop');
    objChild.openModal();
}

callViewpopup(){
    const objChild = this.template.querySelector('c-view-Call-Popup');
    objChild.openModal();
}

meetingCallEmailViewpopup(){
    const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
    objChild.openModal();
}
/* for interaction cards subject popup end */ 
connectedCallback(){      
 //This is not HF CODE - 22-04-2024
    
    if(this.recordId=='0038c00003WG2n4AAD'){
        this.isIntractionCard = true;

        this.data_company = [
            {entityType: 'American Century Investments', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Account/0018c000031nkZHAAY/view', tier: '2', tierUrl: 'www.google.com'},
            {entityType: 'Sculptor Capital Management', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com'},
            {entityType: 'Credit Suisse', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            {entityType: 'Brookfield Oaktree Holdings', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},
            
        ];

        this.data_people = [
            {entityType: 'Danny Gross', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com'},            
        ];

        this.data_Deal = [
            { entityType: 'BCRED AAA CLO', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Products__c/a1Y8c00000EcDQSEA3/view', tier: '5', tierUrl: 'www.google.com' },
            { entityType: 'SPCRED AA CLO', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
            { entityType: 'JPCRED AAA CLO', entityTypeUrl: 'www.google.com', tier: '3', tierUrl: 'www.google.com' },
            { entityType: 'ASPN BBB CLO', entityTypeUrl: 'www.google.com', tier: '2', tierUrl: 'www.google.com' },
            { entityType: 'VSTQ AAA CLO', entityTypeUrl: 'www.google.com', tier: '1', tierUrl: 'www.google.com' },
            
        ];


        this.data_theme = [
            {entityType: 'Renewables Energy', entityTypeUrl: 'https://cirruscapital.lightning.force.com/lightning/r/Theme__c/a0p8c00000C01yMAAR/view'},
           
        ];
        this.data_clip = [
            {entityType: 'Renewables Energy Market Overview', entityTypeUrl: 'www.google.com', briefType: 'Get a comprehensive view of the renewables energy market.'},
            {entityType: 'Quantitative Analysis in Renewables Energy', entityTypeUrl: 'www.google.com', briefType: 'Harness the power of data-driven insights for renewables energy investments.'},
        ];

        this.dataInternal = [
            {
                name: 'Eric Davison',
                role: 'Director',
                deal: 1,
                mc: 2,
                email: 18,
            },
            {
                name: 'Shawn Travis',
                role: 'Sales Manager',
                deal: 0,
                mc: 1,
                email: 10,
            },
            
            
        ];

    }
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

    column_company = [
        { label: 'Firms', fieldName: 'entityTypeUrl', type: 'url',  hideDefaultActions: true, 
        typeAttributes: {
            label: {
                fieldName: 'entityType', 
            }, 
            target: '_blank', 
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
                tooltip: {fieldName: 'tier'},
                target: '_blank'
            },
            cellAttributes: { alignment: 'center'},
        }
    ];

    handleRowActions(event) {
        if(event.detail.action.name==='tier') {
            var compDefinition = {
                componentDef: "c:viewAllPopupScreenHF",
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
            const entityTypeName = event.detail.row.entityType;
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_clips(this.recordId,entityTypeName);
        }
        
    }
    
    
    column_people = [
        { label: 'People', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100, fieldName: 'tierUrl', type: 'button',cellAttributes: { alignment: 'center', class: 'text-black-btn'}, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'people', tooltip: {fieldName: 'tier'}} },
        
    ];

    
    column_Deal = [
        { label: 'Products', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Times Referenced',iconName:'utility:number_input', initialWidth: 100,fieldName: 'tierUrl', type: 'button', cellAttributes: { alignment: 'center', class: 'text-black-btn'}, hideDefaultActions: true, typeAttributes: {label: {fieldName: 'tier', }, variant: 'base',name:'deal', tooltip: {fieldName: 'tier'}} }, 
    ];

    data_theme = [
        {entityType: 'Project CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject CueProject Cue', entityTypeUrl: 'www.google.com'},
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
        { label: 'Themes', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}, cellAttributes:{class:'truncate_text_themes'}},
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


    data = [
        {dealName: 'Project Cue', dealUrl: 'www.google.com', status: 'Closed', date: '4/13/2022'},
    ];
    columns = [
        { label: 'Deal', fieldName: 'dealUrl', type: 'url', hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'dealName', },  variant: 'base',name:'call', tooltip: {fieldName: 'dealName'}}},

        { label: 'Stage', fieldName: 'status',initialWidth: 135,  type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'status' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'status' }, title: { fieldName: 'status' }},cellAttributes:{ class: 'text-black'}},
        
        { label: 'Highest Stage', fieldName: 'highestStage',initialWidth: 135,  type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'highestStage' }, target: '_blank',variant: 'base',name:'detail', tooltip: { fieldName: 'highestStage' }, title: { fieldName: 'highestStage' }},cellAttributes:{ class: 'text-black'}},

        { label: 'Date', fieldName: 'date', type: 'text',fixedWidth: 95, hideDefaultActions: true, sortable: false},
   ];

   handleContactRow(event){
    if(event.detail.action.name==='deal') {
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
        });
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
        });
        /*.then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });*/
    }
    else if(event.detail.action.name==='download'){
        const objChild = this.template.querySelector('c-new-Contact-Popup');
        objChild.openModal();
    }
    // else if(event.detail.action.name==='connections'){
    //     const objChild = this.template.querySelector('c-connections-Popup');
    //     objChild.openModal();
    // }
   }

    //data table : Company
    data_company = [];
    Filtervalue = [];

    columnsInternal = columnsInternal;
    columnsExternal = columnsExternal;
    get optionsFilter() {
        return [
            { label: 'Email', value: 'email' },
            { label: 'Meetings', value: 'meetings' },
            { label: 'Calls', value: 'calls' },
        ];
    }
    get optionsInternalExternal() {
        return [
            { label: 'Internal', value: 'Internal' },
            { label: 'External', value: 'External' },
        ];
    }
    handleInternal(event) {
        this.Connectionvalue = event.detail.value;
        if (this.Connectionvalue == "External") {
            this.isInternal = false;
        }
        else
        {
            this.isInternal = true;
        }
    }


    

   //This fuction used for styling
   renderedCallback() {
   

    const style = document.createElement('style');
    style.innerText = `.tabhead span.slds-truncate {
        display: block !important;
    }
    .text-black button.slds-button {
        color: #000 !important;
        white-space: nowrap;
        text-overflow: ellipsis;
        max-width: 100%;
        display: block;
        overflow: hidden;
        cursor: text;
    }
    .text-black-btn,
    .text-black-btn .slds-text-link:hover,
    .text-black-btn .slds-text-link:focus {
        text-decoration: none !important;
    }
    .slds-button:active {
        border: none;
    }
    .tabcont .slds-scrollable_y {
        overflow-y: auto !important;
    }
    .slds-th__action {
        background: #f3f3f3 !important;
    }
    .border-rght .slds-th__action {
        border-right: 1px solid #aeaeae;
    }
    .radioBtnsInterExter .slds-form-element__label {
        display: none;
    }
    .radioBtns .slds-form-element__label {
        display: none;
    }
    .radioBtns .slds-radio_button__label {
        background: #787878;
        color: #fff;
    }
    .logcallbtn .slds-icon {
        fill: #0176d3;
    }
    .bg-color-blue .slds-icon {
        fill: #fff;
    }
    .addMinus .slds-icon {
        fill: #0176d3;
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
    .ht-connection .slds-table_header-fixed_container.slds-scrollable_x {
        height: 629px !important;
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
    .sortedbycss .slds-listbox__option-icon{
        display:none;
    }
    .shadowremovedatatable .slds-button {
        display: inherit !important;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        max-width: 100%;
    }
    @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
        .slds-table_header-fixed_container.slds-scrollable_x {
            overflow-x: hidden;
        }}
        `;
        
    this.template.querySelector('.main-Container')?.appendChild(style);
  
    let datatableHeader = document.createElement('style');
    let iconColor = document.createElement('style');
    let cardHeadingColor = document.createElement('style');
    let DealDataTableBox = document.createElement('style'); 
    let tableHeaderColumnCenterReference = document.createElement('style');
    let buttonGroup = document.createElement('style');
    let tableBckNone = document.createElement('style');
    let rowBackgrounHover = document.createElement('style');
    let showUnderlineTableCell = document.createElement('style');
    let showTootil_hide_slds_truncate = document.createElement('style');
    let addMinusBtns = document.createElement('style');
    let buttonGroupz = document.createElement('style');

    buttonGroupz.innerText = `.radioBtnsInterExter .slds-button.slds-radio_button{width:100%;display:inline-flex;}
    .radioBtnsInterExter .slds-radio_faux{
        padding: 0px 35px;
        width: 100%;
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .radioBtnsInterExter .slds-radio_button__label{
       display: inline-block; width: 100%; background: #787878;
       color: #fff;
    }`;
    addMinusBtns.innerText = `.addMinus .slds-button{
        height:30px;
        width:30px;
        border: none;
    }`

    showUnderlineTableCell.innerText = '.dealDataTable table tr th .slds-button:hover {text-decoration: underline !important}';

    tableBckNone.innerText = `.companyTable .slds-table, .dealTable .slds-table, .dealTable1 .slds-table, .peopleTable .slds-table{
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
    }`;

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
        @media (max-width: 64em) {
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

    showTootil_hide_slds_truncate.innerText = '.companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .peopleTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .dealTable table tr th:nth-child(2) .slds-th__action .slds-truncate, .contactDataTable table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}';
    
    datatableHeader.innerText = `.slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}`;

    iconColor.innerText = '.contactDataTable td .slds-icon, .tabDataTable .slds-icon{fill: #0070D2}';   

    cardHeadingColor.innerText = '.slds-card__body .slds-text-align_left{fill: #0070D2}';

    DealDataTableBox.innerText = '.dealDataTable .slds-table td:last-child{color: inherit; height:40px;}';

    tableHeaderColumnCenterReference.innerText = `.slds-grid_vertical-align-center{display: flex;justify-content: center;}`;
    
   //this.template.querySelector('.addMinus').appendChild(addMinusBtns);
    this.template.querySelector('lightning-datatable').appendChild(showUnderlineTableCell);
    this.template.querySelector('lightning-datatable').appendChild(tableBckNone);        
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroup);
    this.template.querySelector('lightning-datatable').appendChild(datatableHeader);
    this.template.querySelector('lightning-datatable').appendChild(iconColor);
    this.template.querySelector('lightning-datatable').appendChild(cardHeadingColor);
    this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox);
    this.template.querySelector('.iconC').appendChild(tableHeaderColumnCenterReference);
    this.template.querySelector('lightning-datatable').appendChild(rowBackgrounHover);
    this.template.querySelector('lightning-datatable').appendChild(showTootil_hide_slds_truncate);
    this.template.querySelector('lightning-radio-group').appendChild(buttonGroupz);   
    console.log(this.isRendered);
} 
}
//nikita 10 - 22 - 4:38

// jagriti 11 -  nov