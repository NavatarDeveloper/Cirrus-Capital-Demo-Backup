import { LightningElement,track,api } from 'lwc';

export default class IdeaTeam_HF extends LightningElement {
    chckBoxAdvisorexter = true;
    chckBoxAdvisorinter = true;
    interexterbtn = true;
    cancelRemove = false;
    cancelRemoveinter = false;
    addDisableexter = true; 
    @api recordId;

    showCheckexter(){
        this.chckBoxAdvisorexter = false;
        this.cancelRemove = true;
        this.interexterbtn = false;
        this.addDisableexter = false;
        this.selectedColumnextr = this.columnsexternonedit;

    }
    showCheckinter(){
        this.chckBoxAdvisorinter = false;
        this.cancelRemoveinter = true;
        this.addDisableinter = false;
        this.interexterbtn = false;
        this.selectedColumninter = this.columnsinternonedit;
    }
    hidechecketr(){
        this.chckBoxAdvisorexter = true;
        this.addDisableexter = true;
        this.cancelRemove = false;
        this.interexterbtn = true;
        this.selectedColumnextr = this.columnsexter;
    }
    hidecheckintr(){
        this.addDisableinter = true;
        this.chckBoxAdvisorinter = true;
        this.cancelRemoveinter = false;
        this.interexterbtn = true;
        this.selectedColumninter = this.columnsinter;
    }

    valueinterexter = 'External';
    exterTable = true;
    interTable = false;
    datainter = [];
    dataexter = [];
    externalAdd = true;
    internalAdd = false;
    

    get optionsInterExter() {
        return [
            
            { label: 'Internal', value: 'Internal'},
            { label: 'External', value: 'External'},
        ];
    }


    handleReferencedinterexter(event){
        this.valueinterexter = event.detail.value;
        if(this.valueinterexter=='External'){
            this.exterTable = true;
            this.interTable = false;
            this.externalAdd = true;
            this.internalAdd = false;
        }
        else if(this.valueinterexter=='Internal'){
            this.exterTable = false;
            this.interTable = true;
            this.externalAdd = false;
            this.internalAdd = true;
        }
    }


    clrChange(event){
        const evt = event.currentTarget;
        evt.classList.add('bgWhite');
    }
    handleNewContact(){
        this.publishEvent('navpeII__Pipeline__c.New_Deal_Contact');  
    }

    handleNewDealTeamMember(){
        this.publishEvent('navpeII__Pipeline__c.New_Team_Member'); 
    }

    connectedCallback(){

        this.selectedColumnextr = this.columnsexter;
        this.selectedColumninter = this.columnsinter;

        if(this.recordId=='a1Z8c00000K28zmEAB'){
            this.datainter = [
                {ContactsReferencesType:'Eric Davison', title:'Director', role:'Finance'},
                {ContactsReferencesType:'Shawn Travis', title:'Sales Manager', role:'Marketing'}
            ]
        }
        
    }


   


    columnsexter = [   
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}}, 

        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferencesType' }, target: '_blank', tooltip: {fieldName: 'ContactsReferencesType'}}},
        
        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},
        
        { label: 'Role', fieldName: 'role', type: 'text',editable: true, hideDefaultActions: true, sortable: false},

        { label: 'Title', fieldName: 'title', type: 'text',  hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' ,class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },    

        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];

    
    @track selectedColumnextr =  [];

    columnsexternonedit = [   
        { type: 'button',  fixedWidth: 30,hideDefaultActions: true,typeAttributes: {iconName: { fieldName: 'dynamicIcon'}, variant: 'base', name:'connections', title: 'Connections'}}, 

        { label: 'Name', fieldName: 'ContactsReferencesUrl', hideDefaultActions: true,type: 'url', sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferences', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},

        { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'firm', }, target: '_blank', tooltip: {fieldName: 'firm'}}},
        
        { label: 'Title', fieldName: 'title', type: 'text',  hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: false, hideDefaultActions: true, sortable: false},

        { label: 'Deals',iconName:'utility:user_role',hideDefaultActions: true, initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center' ,class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        { label: 'Meetings and Calls',iconName:'utility:event',hideDefaultActions: true, initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'}, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}} },    

        { label: 'Emails',iconName:'utility:email', fixedWidth: 62, hideDefaultActions: true, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center', class:'text-black-btn'},  sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}} },        
    ];

    columnsinter = [    
        //{ label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'url', hideDefaultActions: true, sortable: false,typeAttributes: {label: {fieldName: 'ContactsReferencesType', }, target: '_blank', tooltip: {fieldName: 'ContactsReferences'}}},
        
        { label: 'Name', fieldName: 'title', type: 'ContactsReferencesType', hideDefaultActions: true, sortable: false},
        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: true, hideDefaultActions: true, sortable: false},

        // { label: 'Deals',iconName:'utility:user_role', initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        // { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}}},
        
        // { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}}},        
    ];

    columnsinternonedit = [    
        { label: 'Name', fieldName: 'ContactsReferencesUrl', type: 'button', hideDefaultActions: true, sortable: false, typeAttributes: { label: {fieldName: 'ContactsReferences', }, tooltip: {fieldName: 'ContactsReferences'},variant: 'base', }, cellAttributes:{ class: 'text-black cusor_text'}},
        
        { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true, sortable: false},

        { label: 'Role', fieldName: 'role', type: 'text',editable: false, hideDefaultActions: true, sortable: false},

        // { label: 'Deals',iconName:'utility:user_role', initialWidth: 62, fieldName: 'dealUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn' }, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'deal', }, variant: 'base',name:'deal', tooltip: {fieldName: 'deal'}}},

        // { label: 'Meetings and Calls',iconName:'utility:event', initialWidth: 62, iconSize:'medium', fieldName: 'MeetingsCallsUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'MeetingsCalls', }, variant: 'base',name:'call', tooltip: {fieldName: 'MeetingsCalls'}}},
        
        // { label: 'Emails',iconName:'utility:email', fixedWidth: 62, fieldName: 'eamilUrl', type: 'button', cellAttributes: { alignment: 'center',class:'text-black-btn'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'eamil', }, variant: 'base',name:'email', tooltip: {fieldName: 'eamil'}}},        
    ];


}