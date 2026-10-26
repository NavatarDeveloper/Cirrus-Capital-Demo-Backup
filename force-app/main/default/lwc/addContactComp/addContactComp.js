import { api, LightningElement, track } from 'lwc';

export default class AddContact_Comp extends LightningElement {

    isAddTo = false;
    isAdd = false;
    isAddToDeal=false;
    isDealRecord= false;
    isCreate=false;
    isConfirm=false;
    isAddContact=false;


    connectedCallback() {
        // this.isDealRecord=true;
        let listOfAccountsPara = [];
        this.createRowpara(listOfAccountsPara);
        this.listOfAccountsPara = listOfAccountsPara;
    }

    createRow(listOfAccounts) {
        let accountObject = {};
        if(listOfAccounts.length > 0) {
            accountObject.index = listOfAccounts[listOfAccounts.length - 1].index + 1;
        } else {
            accountObject.index = 1;
        }
        if( accountObject.index == 1){
             accountObject.hideBtn = false;
        }else{
            accountObject.hideBtn = true;
        }
        listOfAccounts.push(accountObject);
    }
    createRowpara(listOfAccountsPara) {
        let accountObjectp = {};
        if(listOfAccountsPara.length > 0) {
            accountObjectp.index = listOfAccountsPara[listOfAccountsPara.length - 1].index + 1;
        } else {
            accountObjectp.index = 1;
        }
        if( accountObjectp.index == 1){
            accountObjectp.hideBtnpara = false;
        }else{
            accountObjectp.hideBtnpara = true;
        }
        listOfAccountsPara.push(accountObjectp);
    }
    addNewRow() {
        this.createRow(this.listOfAccounts);
    }
    addNewRowpara() {
        this.createRowpara(this.listOfAccountsPara);
    }
    removeRow(event) {
        let bgWhite = event.target.closest('.dnone')
        bgWhite.classList.add('d_none');
    }

    isFilter=false;
    handleFilter(){
        this.isFilter=true;

    }
    
    closeFilter(){
        this.isFilter=false;
    }

    closeDealCreateRecord(){
        this.isDealRecord=false;
        // this.isConfirm=true;
    }

    closeAddToDeal(){
        this.isAddToDeal = false;
    }

    @track listOfAccountsPara;

    createValue = 'Theme';

    get options() {
        return [
            { label: 'Theme', value: 'Theme' },
            { label: 'Deal', value: 'Deal' },
        ];
    }

    get options1() {
        return [
            { label: 'Name', value: 'Name' },
            { label: 'Title', value: 'Title' },
            { label: 'Firm', value: 'Firm' },
            { label: 'Firm Type', value: 'Firm Type' },
            //{ label: 'Sector', value: 'Sector' },
            //{ label: 'Region', value: 'Region' },
        ];
    }

    value = 'Contains';
    get optionsOperator() {
        return [
            { label: 'Contains', value: 'Contains' },
            { label: 'Equal', value: 'Equal' },
            { label: 'Not Equal', value: 'Not Equal' },
            { label: 'Greater', value: 'Greater' },
            { label: 'Smaller', value: 'Smaller' },
        ];
    }

    get recordOptions() {
        return [
            { label: 'All Consultants', value: 'allConsultants' },
            { label: 'All Company', value: 'allCompany' },
            { label: 'All Institution', value: 'allInstitution' },
            { label: 'All Limited Partner', value: 'allAllLimitedPartner' },
            { label: 'All Service Provider', value: 'allAllServiceProvider' },
        ];
    }


    handelRadioSelect(event){
        const selectedOption = event.detail.value;
        this.createValue=selectedOption;
    }

    handleYes(){
        
        this.isConfirm=false;
        this.isAddContact=true;
    }
    
    handleClick(){
        
        this.isAddContact=false;
    }

    handleNo(){
        this.isConfirm=false;
    }
    onCloseContact(){
        this.isAddContact=false;
    }

    data_Intermediatory = [
        {entityType: 'Kenan Basha- Partner', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Ares Management',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Matt Cwiertnia', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Ares Management',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Kevin Cox', entityTypeUrl: 'www.google.conm',Title:'Principal',Firm:'Ares Management',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Doug Campbell', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Harvest Partners',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Stephen Carlson', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Harvest Partners',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Stephen Fessler', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Harvest Partners',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'}, 
        {entityType: 'Michael Pollan', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Omnes Capital',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'}, 
        {entityType: 'Etienne Chemel', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Omnes Capital',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'}, 
    ];

    data_reviewList = [
        {entityType: 'Matthew J. Coles', entityTypeUrl: 'www.google.conm',Title:'Principal',Firm:'The Carlye Group',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'James F Burr', entityTypeUrl: 'www.google.conm',Title:'Managing Director',Firm:'The Carlye Group',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Constantin Boye', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'The Carlye Group',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Timothy Franks-Partner', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Kohlberg Kravis Roberts',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Saul Kopelowitz', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Kohlberg Kravis Roberts',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'},
        {entityType: 'Bradley Brown', entityTypeUrl: 'www.google.conm',Title:'Managing Director',Firm:'Kohlberg Kravis Roberts',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'22/10/2022',Meetings:'5'}, 
        
    ];

    columns_Contacts = [
        { label: 'Name', fieldName: 'entityType',type: 'text', initialWidth:250, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        
        { label: 'Title', fieldName: 'Title',type: 'text',  typeAttributes: {label: {fieldName: 'Title', }, target: '_blank', tooltip: {fieldName: 'Title'}}},  
        
        { label: 'Firm', fieldName: 'Firm',type: 'text',  typeAttributes: {label: {fieldName: 'Firm', }, target: '_blank', tooltip: {fieldName: 'Firm'}}},  
        
        { label: 'Firm Type', fieldName: 'FirmType',type: 'text', typeAttributes: {label: {fieldName: 'FirmType', }, target: '_blank', tooltip: {fieldName: 'FirmType'}}},  
        
        // { label: 'Meetings', fieldName: 'Meetings',type: 'text', typeAttributes: {label: {fieldName: 'Meetings', }, target: '_blank', tooltip: {fieldName: 'Meetings'}}},  
        
        { label: '',iconName:'utility:event', initialWidth: 35, iconSize:'medium', fieldName: 'Meetings', type: 'button', cellAttributes: { alignment: 'center'}, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'Meetings', }, variant: 'base',name:'call', tooltip: {fieldName: 'Meetings'}} },

        { label: 'Last Interaction Date', fieldName: 'Date',type: 'text', typeAttributes: {label: {fieldName: 'Date', }, target: '_blank', tooltip: {fieldName: 'Date'}}},  
        
    ];

    columns_ContactList = [
        { label: 'Name', fieldName: 'entityType', type: 'text', initialWidth:250, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        
        { label: 'Title', fieldName: 'Title', type: 'text',  typeAttributes: {label: {fieldName: 'Title', }, target: '_blank', tooltip: {fieldName: 'Title'}}},  
        
        { label: 'Firm', fieldName: 'Firm', type: 'text',  typeAttributes: {label: {fieldName: 'Firm', }, target: '_blank', tooltip: {fieldName: 'Firm'}}},  
        
        { label: 'Role', fieldName: 'Role', editable: true,type: 'text', typeAttributes: {label: {fieldName: 'Role', }, target: '_blank', tooltip: {fieldName: 'Role'}}},  
        
    ];

    handelCreate(){
        this.isDealRecord=false;
        this.isAddToDeal = false;
        this.isConfirm=true;
    }

    @api
    handleNext(){
       
            this.isCreate = false;
            this.isDealRecord=true;
        
    }

    @api
    handleAddNext(){
        
            this.isAdd = false;
            this.isAddToDeal=true;
        
    }

    isCollapse = true;
    isExpand = false;
    isExpandCollapseBox = false;   
    isExpandadvance(){
        if(this.isCollapse === false){
         this.isCollapse = true;
         this.isExpand = false;
         this.isExpandCollapseBox = false;
        }
        else{
         this.isCollapse = false;
         this.isExpand = true;
         this.isExpandCollapseBox = true;
        }
     }

     columnsCatogry = [
        { label: 'Select Firm for the Fund',type:'text', fieldName: 'allCategoriers', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
        
    ];
     
    dataCatogry = [
        {
            id:1,
            allCategoriers: 'All Consultants',
            
        },
        /*{
            id:2,
            allCategoriers: 'All Company',
            
        },*/
        {
            id:2,
            allCategoriers: 'All Institution',
            
        },
        /*{
            id:4,
            allCategoriers: 'All Limited Partner',
            
        },
        {
            id:5,
            allCategoriers: 'All Service Provider',
            
        },*/
    ];
    selectedRows=[1,2];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }


}