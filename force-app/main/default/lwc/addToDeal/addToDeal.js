import { api, LightningElement, track } from 'lwc';
import { CloseActionScreenEvent } from "lightning/actions"; 

export default class AddToDeal extends LightningElement {
    isAddTo = false;
    isAdd = false;
    isAddToDeal=false;
    isDealRecord= false;
    isCreate=false;
    isConfirm=false;
    isAddContact=false;


    connectedCallback() {
        this.isAddToDeal=true;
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
        this.dispatchEvent(new CloseActionScreenEvent());
        // this.isConfirm=true;
    }

    closeAddToDeal(){
        this.isAddToDeal = false;
        this.dispatchEvent(new CloseActionScreenEvent());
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
            { label: 'Firm Name', value: 'Firm Name' },
            { label: 'LTM Revenue', value: 'LTM Revenue' },
            { label: 'LTM EBITDA', value: 'LTM EBITDA' },
            { label: 'Industry', value: 'Industry' },
            { label: 'Sector', value: 'Sector' },
            { label: 'Region', value: 'Region' },
        ];
    }
    get optionsOperator() {
        return [
            { label: 'Equal', value: 'Equal' },
            { label: 'Not Equal', value: 'Not Equal' },
            { label: 'Greater', value: 'Greater' },
            { label: 'Smaller', value: 'Smaller' },
        ];
    }

    get recordOptions() {
        return [
            { label: 'Opportunity', value: 'Opportunity' },
            { label: 'Advisory', value: 'Advisory' },
            { label: 'Capital Raise', value: 'Capital Raise' },
            { label: 'Sell-side Deal', value: 'Sell-side Deal' },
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

    handleNo(){
        this.isConfirm=false;
        this.dispatchEvent(new CloseActionScreenEvent());
    }
    onCloseContact(){
        this.isAddContact=false;
        this.dispatchEvent(new CloseActionScreenEvent());
    }

    data_Intermediatory = [
        {entityType: 'Kenan Basha- Partner', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Ares Management',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'09/30/2022',Meetings:'3'},
        {entityType: 'Matt Cwiertnia', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Ares Management',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'09/19/2022',Meetings:'2'},
        {entityType: 'Kevin Cox', entityTypeUrl: 'www.google.conm',Title:'Principal ',Firm:'Ares Management',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'09/01/2022',Meetings:'4'},
        {entityType: 'Doug Campbell', entityTypeUrl: 'www.google.conm',Title:'Partner ',Firm:'Harvest Partners',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'08/15/2022',Meetings:'2'},
        {entityType: 'Stephen Carlson', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Harvest Partners',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'08/15/2022',Meetings:'1'},
        {entityType: 'Stephen Fessler', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Harvest Partners',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'07/26/2022',Meetings:'5'}, 
        {entityType: 'Michael Pollan', entityTypeUrl: 'www.google.conm',Title:'Partner',Firm:'Omnes Capital',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'04/18/2022',Meetings:'2'}, 
        {entityType: 'Etienne Chemel', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Omnes Capital',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'04/01/2022',Meetings:'1'}, 
    ];

    data_Contact = [
        {entityType: 'Matthew J. Coles', entityTypeUrl: 'www.google.conm',Title:'Principal',Firm:'The Carlye Group',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'09/30/22',Meetings:'5'},
        {entityType: 'James F Burr', entityTypeUrl: 'www.google.conm',Title:'Managing Director',Firm:'The Carlye Group',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'09/19/22',Meetings:'4'},
        {entityType: 'Constantin Boye', entityTypeUrl: 'www.google.conm',Title:'Director ',Firm:'The Carlye Group',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'09/01/22',Meetings:'2'},
        {entityType: 'Timothy Franks-Partner ', entityTypeUrl: 'www.google.conm',Title:'Partner ',Firm:'Kohlberg Kravis Roberts ',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'08/15/22',Meetings:'3'},
        {entityType: 'Saul Kopelowitz', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Kohlberg Kravis Roberts ',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'08/15/22',Meetings:'6'},
        {entityType: 'Bradley Brown', entityTypeUrl: 'www.google.conm',Title:'Managing Director',Firm:'Kohlberg Kravis Roberts ',FirmType:'Financial Sponsor',Email:'tbattersby@HL.com',Date:'08/15/22',Meetings:'4'}, 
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
        { label: 'Name', fieldName: 'entityType',type: 'text', initialWidth:250, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        
        { label: 'Title', fieldName: 'Title',type: 'text',  typeAttributes: {label: {fieldName: 'Title', }, target: '_blank', tooltip: {fieldName: 'Title'}}},  
        
        { label: 'Firm', fieldName: 'Firm',type: 'text',  typeAttributes: {label: {fieldName: 'Firm', }, target: '_blank', tooltip: {fieldName: 'Firm'}}},  
        
        { label: 'Role', fieldName: 'FirmType',type: 'text', typeAttributes: {label: {fieldName: 'FirmType', }, target: '_blank', tooltip: {fieldName: 'FirmType'}}},  
        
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
        { label: 'Select Targets for the Deal',type:'text', fieldName: 'allCategoriers', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
        
    ];
     
    dataCatogry = [
        {
            id:1,
            allCategoriers: 'All Consultants',
            
        },
        {
            id:2,
            allCategoriers: 'All Company',
            
        },
        {
            id:3,
            allCategoriers: 'All Institution',
            
        },
        {
            id:4,
            allCategoriers: 'All Limited Partner',
            
        },
        {
            id:5,
            allCategoriers: 'All Service Provider',
            
        },
    ];
    selectedRows=[1,2,3,4,5];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }

    renderedCallback(){
        console.log(this.isRendered);
        let popupSize = document.createElement('style');
        popupSize.innerText = `.modal-container .slds-modal__container {width: 100% !important}`;

            this.template.querySelector('.listdiv').appendChild(popupSize);  
    }


   




}