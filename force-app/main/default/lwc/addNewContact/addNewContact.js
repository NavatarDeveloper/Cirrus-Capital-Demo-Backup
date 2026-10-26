import { LightningElement, track } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';

export default class AddNewContact extends LightningElement {

    connectedCallback() {
        // this.isDealRecord=true;
        let listOfAccountsPara = [];
        this.createRowpara(listOfAccountsPara);
        this.listOfAccountsPara = listOfAccountsPara;
    }

    closeModal() {
        this.dispatchEvent(new CloseActionScreenEvent());  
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
   
    @track listOfAccountsPara;

   
    data_Intermediatory = [
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon',FirmType:'Test', Meetings: "7", Date: "02-11-2022"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon',FirmType:'Test', Meetings: "7", Date: "02-11-2022"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon',FirmType:'Test', Meetings: "4", Date: "02-11-2022"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon',FirmType:'Test', Meetings: "8", Date: "02-11-2022"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon',FirmType:'Test', Meetings: "2", Date: "02-11-2022"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon',FirmType:'Test', Meetings: "3", Date: "02-11-2022"}, 
    ];

    data_Intermediatory1 = [
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon', roleType: "Managing Director"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon', roleType: "Managing Director"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon', roleType: "Managing Director"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon', roleType: "Managing Director"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon', roleType: "Managing Director"},
        {entityType: 'Chris Powers', entityTypeUrl: 'www.google.conm',Title:'Director',Firm:'Hallcon', roleType: "Managing Director"}, 
    ];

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

    data_Intermediatory1 = [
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
        { label: 'Name', fieldName: 'entityType',type: 'text', initialWidth:250, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}}, 
        { label: 'Title', fieldName: 'Title',type: 'text',  typeAttributes: {label: {fieldName: 'Title', }, target: '_blank', tooltip: {fieldName: 'Title'}}},  
        { label: 'Firm', fieldName: 'Firm',type: 'text',  typeAttributes: {label: {fieldName: 'Firm', }, target: '_blank', tooltip: {fieldName: 'Firm'}}},  
        { label: 'Role', fieldName: 'roleType',type: 'text', typeAttributes: {label: {fieldName: 'roleType', }, target: '_blank', tooltip: {fieldName: 'roleType'}}, editable: true},  
    ];
    

   
    renderedCallback(){



        console.log(this.isRendered);

        let popupSize = document.createElement('style');



        popupSize.innerText = `.uiModal--medium .modal-container {max-width: 900px !important;}
                                .quick-actions-panel{overflow-y:hidden !important}
                                .listdiv .slds-modal__content{
                                    max-height: 500px !important;
                                }
                                .modal-container .slds-modal__container {width: 100% !important}`;

            this.template.querySelector('.listdiv').appendChild(popupSize);              

    }

    

}