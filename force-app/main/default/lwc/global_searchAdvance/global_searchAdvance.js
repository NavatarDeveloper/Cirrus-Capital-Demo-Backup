import { LightningElement, wire, track, api } from 'lwc';
import { CurrentPageReference } from'lightning/navigation';
import { NavigationMixin } from 'lightning/navigation';
import Capstone_Partners_BPO	 from '@salesforce/resourceUrl/Capstone_Partners_BPO';
import InteractionJSONData	 from '@salesforce/resourceUrl/InteractionJSONData';
import PropertyJSONData	 from '@salesforce/resourceUrl/PropertyJSONData';
import IntermediatryJSONData	 from '@salesforce/resourceUrl/IntermediatryJSONData';
import ContactJSONData	 from '@salesforce/resourceUrl/ContactJSONData';
import CompanyJSONData	 from '@salesforce/resourceUrl/CompanyJSONData';

export default class Global_searchAdvance extends  NavigationMixin(LightningElement) {

    Capstone_Partners_BPO_url = Capstone_Partners_BPO;

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.state.recordId;
        }
    }

    @api recordId;

    isDeafultGrid = true;
    isDataTable = false;
    isPreviewIamge = false;
    isDataTableInstitution = false;
    isDataTableIntermediaryClick = false;
    isDataTableLenderClick = false;
    isDataTableLimitedParnterClick = false;
    isDataTablePortfolioClick = false;
    isDataTableContactClick = false;
    isDataTableDealClick = false;
    isDataTableInteractions = false;
    isDataTableonReferencedAccountsClick = false;
    isDataTableReferenceContactClick = false;    
    isCompanyTable=false;
    isConsultantTable=false;
    isDataTableClipClick = false;
    isDataTableThemeClick = false;
    isClipClick=false;
    isFilesClick=false;
    isDefaultPageResult=false;
    isResearchResult=false;
    
    resultText='Advisor';
    AddAllPop = false;
    // currentPageReference = 'null'
    // @ track isExpandCollapseSectionadvance = false;
    @api propertyValue 
    @api advanceSearch = false;
    // addSpecficRecordRow = false;
    mainSearch = true;
    @api mainSearchfromTheme;

    @track data_Interactionsmain = [];
    @track data_interaction = [];
    @track data_Propertymain = [];
    @track data_Property = [];
    @track data_Intermediatorymain = [];
    @track data_Intermediatory = [];
    @track data_contactmain = [];
    @track data_contact = [];
    @track companyDataMain = [];
    @track companyData = [];
    
 
    isSelected = false;
    handleClick() {
        this.isSelected = !this.isSelected;
    }
    navigateToThemespop(){
        this.isAddTo = true;
    }
    closealladdpop(){
        this.AddAllPop = false;
    }
    closeExport(){
        this.AddAllPop = false;
    }
    navigateToThemes(){
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: 'a0n5C000007zBCcQAM',
                objectApiName: 'Theme__c', // objectApiName is optional
                actionName: 'view'
            },
          
        });
    }
   
    /* add new rows for Search for specific records and Search by field parameters*/        
    @track listOfAccounts;
    @track listOfAccountsPara;
    connectedCallback() {
        this.initData();
        console.log("propertyValue", this.propertyValue);
        console.log("advanceSearch", this.advanceSearch);
        if(this.propertyValue == '300'){
            this.advanceSearch = true;
            this.mainSearchfromTheme = true;
            this.mainSearch = false;
        }

        fetch(InteractionJSONData) 
            .then((res) => res.json())
            .then((data) => {
                this.data_Interactionsmain = JSON.parse(JSON.stringify(data));
                this.data_interaction = this.data_Interactionsmain.slice(0, 5);
            });

            fetch(PropertyJSONData) 
            .then((res) => res.json())
            .then((data) => {
                this.data_Propertymain = JSON.parse(JSON.stringify(data));
                this.data_Property = this.data_Propertymain.slice(0, 5);
            });

        fetch(IntermediatryJSONData) 
            .then((res) => res.json())
            .then((data) => {
                this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
            });

        fetch(ContactJSONData) 
            .then((res) => res.json())
            .then((data) => {
                this.data_contactmain = JSON.parse(JSON.stringify(data));
                this.data_contact = this.data_contactmain.slice(0, 5);
            });

        fetch(CompanyJSONData) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
            });
    }
    initData() {
        let listOfAccounts = [];
        let listOfAccountsPara = [];
        this.createRow(listOfAccounts);
        this.createRowpara(listOfAccountsPara);
        this.listOfAccounts = listOfAccounts;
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
    /* add new rows for Search for specific records and Search by field parameters*/

    handleContactRow(event){
        //alert(event.detail.row.entityTypeUrl)
        if(event.detail.action.name==='clipName') {

            //entityTypeUrl
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_clips();
           
            //Url:this.Capstone_Partners_BPO_url
            //this.Capstone_Partners_BPO_url
        }
    }
    
    onCompanyClcik(){
        const element = this.template.querySelector('[data-id="company_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.isCompanyTable=true;
        this.resultText='Company';
        this.isDataTable = false;        
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isConsultantTable=false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false;    
        this.isPreviewIamge = false;
        this.isDataTableInteractions = false;  
        this.isDeafultGrid = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onConsultantClick(){
        const element = this.template.querySelector('[data-id="consultants_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.isConsultantTable=true;
        this.resultText='Consultants';
        this.isDataTable = false; 
        this.isCompanyTable=false;   
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false;    
        this.isPreviewIamge = false;
        this.isDataTableInteractions = false;  
        this.isDeafultGrid = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

   

    onAllClick(){
        this.isDeafultGrid = true;
        this.isCompanyTable=false;
        this.resultText='All';
        this.isDataTable = false;        
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false;    
        this.isConsultantTable=false;
        this.isDataTableInteractions = false;    
        this.isPreviewIamge = false;   
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false; 
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);        
    }

    onAccountClick(){
        this.isDataTable = false;   // for advisor table
        this.isPreviewIamge = true;
        this.resultText='Advisor';  
        this.isCompanyTable=false;   
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isConsultantTable=false;
        this.isDataTableInstitution = false;    
        this.isDataTableInteractions = false;      
        this.isDeafultGrid = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onInstitutionClick(){
        this.isDataTableInstitution = false;
        this.isPreviewIamge = true;
        this.resultText='Institution';  
        this.isDataTable = false;
        this.isCompanyTable=false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isConsultantTable=false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;     
        this.isDataTableInteractions = false;
        this.isDataTablePropertyClick = false;   
        this.isDeafultGrid = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    //On Property click start-
    onPropertyClick(){
        const element = this.template.querySelector('[data-id="property_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTablePropertyClick = true;
        this.isDataTableIntermediaryClick = false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = false;
        this.isDataTable = false; 
        this.isCompanyTable=false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false; 
        this.isDataTableInteractions = false; 
        this.isDataTableThemeClick = false;
        this.isConsultantTable=false;
        this.isDataTableClipClick = false;       
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    // On Property click ends-
    
    onIntermedediaryClick(){
        const element = this.template.querySelector('[data-id="intermdiary_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableIntermediaryClick = true;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = false;
        this.isDataTable = false; 
        this.isCompanyTable=false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isConsultantTable=false;
        this.isDataTableLenderClick = false; 
        this.isDataTableInteractions = false; 
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;       
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onLenderDataTableClick(){
        this.isPreviewIamge = true;
        this.resultText='Lender';  
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isCompanyTable=false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isConsultantTable=false;
        this.isDataTableInteractions = false;   
        this.isDataTableLimitedParnterClick = false; 
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;   
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onContactClick(){
        const element = this.template.querySelector('[data-id="contact_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableContactClick = true;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isConsultantTable=false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = false;
        this.isDataTable = false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;  
        this.isDataTableInteractions = false;   
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onDealClick(){
        const element = this.template.querySelector('[data-id="deal_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableDealClick = true;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;        
        this.isDataTableContactClick = false;
        this.isCompanyTable=false; 
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isConsultantTable=false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = false;
        this.isDataTable = false;  
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false; 
        this.isDataTableInteractions = false;        
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    
   
    onFundClick(){
        this.isPreviewIamge = true;
        this.resultText='Fund';       
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isConsultantTable=false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableInteractions = false;   
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    
    onEventClick(){
        this.isPreviewIamge = true;
        this.resultText='Event';      
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isConsultantTable=false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isDataTableInteractions = false; 
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false; 
        this.isDataTableFilesClick = false; 
        this.isDeafultGrid = false;
        this.isFilesClick=false;
        this.isClipClick=false;
    }
    onClipsClick(){
        const element = this.template.querySelector('[data-id="clips_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='clips';
        this.isDataTableClipClick = false;
        this.isClipClick=true;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isConsultantTable=false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = false;
        this.isDataTable = false;   
        this.isDataTableInteractions = false;       
        this.isDeafultGrid = false;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        //this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    
    onReferencedAccounts(){
        const element = this.template.querySelector('[data-id="referencedAccounts_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableDealClick = false;
        this.isCompanyTable=false; 
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isConsultantTable=false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = true;
        this.isDataTable = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableInteractions = false;   
        this.isDeafultGrid = false; //misssing
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);

    }

    onReferencedContacts(){
        
        const element = this.template.querySelector('[data-id="referencedContacts_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isConsultantTable=false;
        this.isPreviewIamge = true;
        this.isDataTable = false;   
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableInteractions = false;       
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }   

    onThemClcik(){
        const element = this.template.querySelector('[data-id="themes_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableClipClick = false;
        this.isDataTableThemeClick=false;
        this.resultText='theme';
        this.isDataTable = false;   
        this.isCompanyTable=false;     
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isConsultantTable=false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false;        
        this.isPreviewIamge = true;
        this.isDeafultGrid = false;
        this.isDataTableInteractions = false;   
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onTaskClick(){
        this.isPreviewIamge = true;
        this.resultText='Task';     
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isCompanyTable=false; 
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isConsultantTable=false;
        this.isDataTable = false; 
        this.isDataTableInteractions = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;   
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    onInteractionsClick(){
        const element = this.template.querySelector('[data-id="interactions_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        // this.isPreviewIamge = false;
        this.resultText='Interactions';  
        this.isDataTableInteractions = true;  
        this.isPreviewIamge = false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isCompanyTable=false; 
        this.isDataTablePortfolioClick = false;
        this.isConsultantTable=false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isDeafultGrid = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableFilesClick = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }


    onClipClicks(){
        const element = this.template.querySelector('[data-id="clips_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        // this.isPreviewIamge = false;
        this.resultText='Clips';  
        this.isClipClick=true;
        this.isDataTableInteractions = false;  
        this.isPreviewIamge = false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isCompanyTable=false; 
        this.isConsultantTable=false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isDeafultGrid = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableFilesClick = false;
        this.isFilesClick=false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onFilesClick(){
        const element = this.template.querySelector('[data-id="Files_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        // this.isPreviewIamge = false;
        this.resultText='Files';  
        this.isClipClick=false;
        this.isFilesClick=true;
        this.isDataTableInteractions = false;  
        this.isPreviewIamge = false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isCompanyTable=false; 
        this.isConsultantTable=false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTablePropertyClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isDeafultGrid = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableFilesClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    researchResult(){
        this.isDefaultPageResult = false;
        this.isResearchResult = true;
    }
    
    onRowClick(event){
        let objChild = this.template.querySelector('c-all-Interaction-Pop');
        console.log(objChild, "@@@@@@@@@@@@@@v")
        objChild.openModal();
        
    }

    data = [
        // {entityType: 'TLK Group', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        // {entityType: 'Corporate Call Centre', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing',},      
    ];

    columns = [
        { label: 'Account Name',intialwidth:70,fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url', intialwidth:30, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank',  tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];

    companyColumns= [
        { label: 'Account Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];

    consultantColumns= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];
 
       
    companyDataResult = [
            {entityType: 'Allianz',entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002dRdeQAAS/view', description: 'Allianz, a behemoth in the insurance and asset management domain, commands a prestigious position in the financial world, safeguarding assets with its robust investment acumen and a deep commitment to sustainable growth.',},
            {entityType: 'Calstrs',entityTypeUrl: 'www.google.com', description: 'Calstrs, California\'s esteemed teachers\' retirement fund, is a vanguard of educational pension management, stewarding the futures of those who shape minds with prudent and progressive investment strategies.',},
            {entityType: 'CGSH Partner Investments',entityTypeUrl: 'www.google.com', description: 'CGSH Partner Investments carves a niche in the investment sphere with a keen eye for high-stake opportunities, coupling financial sagacity with an intimate understanding of investor needs and market rhythms.',},
            {entityType: 'AXA Grou',entityTypeUrl: 'www.google.com', description: 'The AXA Group, a colossus straddling insurance and investment, thrives on innovation, delivering financial security with its forward-thinking approaches and unwavering commitment to customer empowerment.',},
            {entityType: 'Generali',entityTypeUrl: 'www.google.com', description: 'Generali stands as a testament to European financial heritage, merging centuries of fiduciary excellence with contemporary investment foresight, ensuring peace of mind for clients across the globe.',},
            
        ];
        
    companyDataResultMain = [
        {entityType: 'Allianz',entityTypeUrl: 'https://navatar48.lightning.force.com/lightning/r/Account/0013t00002dRdeQAAS/view', description: 'Allianz, a behemoth in the insurance and asset management domain, commands a prestigious position in the financial world, safeguarding assets with its robust investment acumen and a deep commitment to sustainable growth.',},
        {entityType: 'Calstrs',entityTypeUrl: 'www.google.com', description: 'Calstrs, California\'s esteemed teachers\' retirement fund, is a vanguard of educational pension management, stewarding the futures of those who shape minds with prudent and progressive investment strategies.',},
        {entityType: 'CGSH Partner Investments',entityTypeUrl: 'www.google.com', description: 'CGSH Partner Investments carves a niche in the investment sphere with a keen eye for high-stake opportunities, coupling financial sagacity with an intimate understanding of investor needs and market rhythms.',},
        {entityType: 'AXA Grou',entityTypeUrl: 'www.google.com', description: 'The AXA Group, a colossus straddling insurance and investment, thrives on innovation, delivering financial security with its forward-thinking approaches and unwavering commitment to customer empowerment.',},
        {entityType: 'Generali',entityTypeUrl: 'www.google.com', description: 'Generali stands as a testament to European financial heritage, merging centuries of fiduciary excellence with contemporary investment foresight, ensuring peace of mind for clients across the globe.',},
        
        ];

        consultantDataResult = [
            {entityType: 'Cambridge Associates',entityTypeUrl: 'www.google.com', description: 'A global investment firm, Cambridge Associates delivers comprehensive advisory services, research, and portfolio management to nonprofit institutions, private clients, and pension fiduciaries. With deep expertise across all asset classes, Cambridge Associates is known for its rigorous approach to helping clients design and manage long-term investment strategies.',},
            {entityType: 'Mercer Investments',entityTypeUrl: 'www.google.com', description: 'As a subsidiary of Marsh & McLennan Companies, Mercer Investments stands as a global leader in investment consulting. Mercer provides clients with advice and solutions in the realms of strategy, operations, and organization, focusing on investments, pensions, and health benefits to optimize the health, wealth, and performance of their most vital asset — their people.',},
            {entityType: 'Aon Hewitt Investment Consulting',entityTypeUrl: 'www.google.com', description: 'Aon Hewitt Investment Consulting offers trusted advisory and sophisticated solutions in investment consulting across various sectors, helping clients navigate market volatility and increase investment returns. They are recognized for their commitment to ensuring clients achieve financial security in a complex and ever-changing world.',},
            {entityType: 'Towers Watson',entityTypeUrl: 'www.google.com', description: 'Towers Watson, known for its merger with Willis Group, is a leading global advisory, broking, and solutions company that helps clients around the world turn risk into a path for growth. It provides services in employee benefits, talent management, rewards, and risk and capital management.',},
            {entityType: 'Russell Investments',entityTypeUrl: 'www.google.com', description: 'Russell Investments is a leading global investment solutions firm, providing multi-asset investing strategies to institutional and individual investors. With its unique approach to combining asset allocation, manager selection, portfolio implementation, and factor exposures, Russell Investments aims to improve financial security for people.',},
            
            ];

        consultantDataResultMain = [
            {entityType: 'Cambridge Associates',entityTypeUrl: 'www.google.com', description: 'A global investment firm, Cambridge Associates delivers comprehensive advisory services, research, and portfolio management to nonprofit institutions, private clients, and pension fiduciaries. With deep expertise across all asset classes, Cambridge Associates is known for its rigorous approach to helping clients design and manage long-term investment strategies.',},
            {entityType: 'Mercer Investments',entityTypeUrl: 'www.google.com', description: 'As a subsidiary of Marsh & McLennan Companies, Mercer Investments stands as a global leader in investment consulting. Mercer provides clients with advice and solutions in the realms of strategy, operations, and organization, focusing on investments, pensions, and health benefits to optimize the health, wealth, and performance of their most vital asset — their people.',},
            {entityType: 'Aon Hewitt Investment Consulting',entityTypeUrl: 'www.google.com', description: 'Aon Hewitt Investment Consulting offers trusted advisory and sophisticated solutions in investment consulting across various sectors, helping clients navigate market volatility and increase investment returns. They are recognized for their commitment to ensuring clients achieve financial security in a complex and ever-changing world.',},
            {entityType: 'Towers Watson',entityTypeUrl: 'www.google.com', description: 'Towers Watson, known for its merger with Willis Group, is a leading global advisory, broking, and solutions company that helps clients around the world turn risk into a path for growth. It provides services in employee benefits, talent management, rewards, and risk and capital management.',},
            {entityType: 'Russell Investments',entityTypeUrl: 'www.google.com', description: 'Russell Investments is a leading global investment solutions firm, providing multi-asset investing strategies to institutional and individual investors. With its unique approach to combining asset allocation, manager selection, portfolio implementation, and factor exposures, Russell Investments aims to improve financial security for people.',},
            
            ];

    data_instition = [
        // {entityType: 'TLK Group', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        // {entityType: 'Corporate Call Centre', description: 'Lorem Ipsum is simply dummy text of the printing',},
        // {entityType: 'L.E.K Consulting Point ', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',}, 
        // {entityType: 'Houlihan Lokey', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        // {entityType: 'Robert W. Baird', description: 'Lorem Ipsum is simply dummy text of the printing',},        
    ];

    columns_instition = [
        { label: 'Account Name',fieldName: 'entityType',type: 'url', hideDefaultActions: true,initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];

    columns_Property = [
        { label: 'Property Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];


    columns_Intermediatory = [
        { label: 'Account Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];

    data_clipsMain = [
        {entityType: 'Calstrs Summary Prep',entityTypeUrl: 'www.google.com', description: 'Preparation for a meeting to discuss the relationship and cover activity in BPO and CX sectors',},

    ];

    data_clips = [
        {entityType: 'Calstrs Summary Prep',entityTypeUrl: 'www.google.com', description: 'Preparation for a meeting to discuss the relationship and cover activity in BPO and CX sectors',},
    ];

    column_clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'button',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Summary', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];

    
    data_filesMain = [
        {entityType: '2022 Global Energy Analysis',entityTypeUrl: this.Capstone_Partners_BPO_url},

    ];

    data_files = [
        {entityType: '2022 Global Energy Analysis',entityTypeUrl: this.Capstone_Partners_BPO_url},
    ];

    column_files = [
        { label: 'Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, fixedWidth: 1920, type: 'url', cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        //{ label: 'Brief Summary', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];
    

    //Data Table
    data_Lender = [
        {entityType: 'TLK Group', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Corporate Call Centre', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing',},
        {entityType: 'L.E.K Consulting Point ', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',}, 
        {entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Robert W. Baird', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing',},        
   ];

    columns_Lender = [
        { label: 'Account Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url', initialWidth:600, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},         
    ];

    //Data Table
    data_LimitedPartner = [
        {entityType: 'TLK Group', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Corporate Call Centre', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing',},
        {entityType: 'L.E.K Consulting Point ', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',}, 
        {entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Robert W. Baird', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing',},        
    ];

    columns_LimitedPartner = [
        { label: 'Account Name', fieldName: 'entityTypeUrl', hideDefaultActions: true,type: 'url',initialWidth:300,  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'description', hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},       
    ];

    //Data Table
    data_portfolioCompany = [
        {entityType: 'TLK Group', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Corporate Call Centre', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing',},
        {entityType: 'L.E.K Consulting Point ', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',}, 
        {entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Robert W. Baird', entityTypeUrl: 'www.google.com', description: 'Lorem Ipsum is simply dummy text of the printing',},        
    ];

    columns_portfolioCompany = [
        { label: 'Account Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',initialWidth:300,  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},       
    ];

    

       columns_contact = [
        { label: 'Contacts Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Account Name',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmName', }, target: '_blank', tooltip: {fieldName: 'firmName'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},   
    ];

    //Data Table
    data_deal = [
        {entityType: 'Project Tarvos', entityTypeUrl: 'www.google.com', stage: 'Declined', description: 'Developer of customer engagement software intended to help businesses to enhance their customer experience. The company\'s platform helps to manage customer data and analyzes past customer behavior patterns to create predictions, enabling organizations to easily manage their customers on multiple communication channels and make better decisions.',},
        {entityType: 'Project Abril', entityTypeUrl: 'www.google.com', stage: 'Declined', description: 'Provider of life and health insurance underwriting services intended to save the time required for application procedures. The company\'s platform is focused on transforming underwriting for life and health insurers, retaining the same level of accuracy, whilst improving customer experience, enabling insurers to realize new revenue opportunities.',},
        {entityType: 'Project Echelon', entityTypeUrl: 'www.google.com', stage: 'Declined', description: 'Developer of a customer experience analytics platform designed to help brands identify and fix costly eCommerce revenue leaks. The company\'s platform helps to highlights issues that impact revenue and brand reputation by uniquely combining traditional analytics with inventory data and customer feedback, enabling clients to adjust campaigns in-flight to deliver better experiences that impact revenue and brand reputation.',},
           
    ];

     //Data Table
     data_dealmain = [
        {entityType: 'Project Tarvos', entityTypeUrl: 'www.google.com', stage: 'Declined', description: 'Developer of customer engagement software intended to help businesses to enhance their customer experience. The company\'s platform helps to manage customer data and analyzes past customer behavior patterns to create predictions, enabling organizations to easily manage their customers on multiple communication channels and make better decisions.',},
        {entityType: 'Project Abril', entityTypeUrl: 'www.google.com', stage: 'Declined', description: 'Provider of life and health insurance underwriting services intended to save the time required for application procedures. The company\'s platform is focused on transforming underwriting for life and health insurers, retaining the same level of accuracy, whilst improving customer experience, enabling insurers to realize new revenue opportunities.',},
        {entityType: 'Project Echelon', entityTypeUrl: 'www.google.com', stage: 'Declined', description: 'Developer of a customer experience analytics platform designed to help brands identify and fix costly eCommerce revenue leaks. The company\'s platform helps to highlights issues that impact revenue and brand reputation by uniquely combining traditional analytics with inventory data and customer feedback, enabling clients to adjust campaigns in-flight to deliver better experiences that impact revenue and brand reputation.',},
        ];

    columns_deal = [
        { label: 'Deals Name',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Stage Pipeline',initialWidth:300, fieldName: 'stage',hideDefaultActions: true,  fieldName: 'stage',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'stage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'stage' }, title: { fieldName: 'stage' }},cellAttributes:{ class: 'text-black detail-text'}}, 

        { label: 'Description', fieldName: 'description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',name:'description', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},     
    ];

         

       column_interaction = [
        { label: 'Date',initialWidth:110, fieldName: 'date',hideDefaultActions: true, type: 'text'},

        { label: 'Subject',initialWidth:350, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}}, 

        { label: 'Comments', fieldName: 'description', hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',name: 'description', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'} }, 
    ];


    //Data Table
    data_fund = [
        {entityType: 'TLK Group', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Corporate Call Centre', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Lorem Ipsum is simply dummy text of the printing',},
        {entityType: 'L.E.K Consulting Point ', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',}, 
        {entityType: 'Houlihan Lokey', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        {entityType: 'Robert W. Baird', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Lorem Ipsum is simply dummy text of the printing',},        
    ];

    columns_fund = [
        { label: 'Fund Name', fieldName: 'entityTypeUrl', type: 'url',hideDefaultActions: true ,typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}} 
    ];

     //Data Table
     data_referencedAccountsmain = [
        {referencesname: 'TLK Group', entityType: 'Chris Pandya Meeting', entityTypeUrl: 'www.google.com',},
        {referencesname: 'USA 800', entityType: 'Chris Pandya Meeting', entityTypeUrl: 'www.google.com',},
        {referencesname: 'ResultsCX', entityType: 'Chris Pandya Meeting', entityTypeUrl: 'www.google.com',}, 
        {referencesname: 'TLK Group', entityType: 'TLK Group & ResultsCX Partnership', entityTypeUrl: 'www.google.com',},
        {referencesname: 'ResultsCX', entityType: 'TLK Group & ResultsCX Partnership', entityTypeUrl: 'www.google.com',}, 
        {referencesname: 'Talkdesk', entityType: 'Project Cue and other Ideas', entityTypeUrl: 'www.google.com',},
        {referencesname: 'Device Bits', entityType: 'Project Cue and other Ideas', entityTypeUrl: 'www.google.com',},
        {referencesname: 'Kustomer', entityType: 'Project Cue and other Ideas', entityTypeUrl: 'www.google.com',},
        {referencesname: 'Corporate Call Center', entityType: 'Project Cue and other Ideas', entityTypeUrl: 'www.google.com',},  

    ];

    //Data Table
    data_referencedAccounts = [
        {referencesname: 'TLK Group', entityType: 'Chris Pandya Meeting', entityTypeUrl: 'www.google.com',},
        {referencesname: 'USA 800', entityType: 'Chris Pandya Meeting', entityTypeUrl: 'www.google.com',},
        {referencesname: 'ResultsCX', entityType: 'Chris Pandya Meeting', entityTypeUrl: 'www.google.com',}, 
        {referencesname: 'TLK Group', entityType: 'TLK Group & ResultsCX Partnership', entityTypeUrl: 'www.google.com',},
        {referencesname: 'ResultsCX', entityType: 'TLK Group & ResultsCX Partnership', entityTypeUrl: 'www.google.com',}, 
   ];

    columns_referencedAccounts = [
        { label: 'Subject', fieldName: 'entityTypeUrl',type: 'url', hideDefaultActions: true,initialWidth:200, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}}, 

        { label: 'Comments', fieldName: 'description',hideDefaultActions: true ,fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}}, 

        { label: 'Participants', fieldName: 'people', type: 'button',  hideDefaultActions: true,variant: 'base',typeAttributes: {label: {fieldName: 'people', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'people'}}},

        { label: 'Tags', fieldName: 'referencesname',  hideDefaultActions: true, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'referencesname', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'referencesname'}}},
           
    ];

     //Data Table
    data_ReferencedContact = [
        {entityType: 'Call', entityTypeUrl: 'www.google.com', stage: 'Closed', referencesname: 'Chris Saridakis',},
        {entityType: 'Management Meeting', entityTypeUrl: 'www.google.com', stage: 'Closed', referencesname: 'Jay Catlin',},
        {entityType: 'Email: Follow-up', entityTypeUrl: 'www.google.com', stage: 'Closed', referencesname: 'Ellen Morgan',},         
    ];

    columns_ReferencedContact = [
        { label: 'Subject', fieldName: 'entityTypeUrl',type: 'url', hideDefaultActions: true,initialWidth:200, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},  

        { label: 'Comments', fieldName: 'description',hideDefaultActions: true ,fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}}, 

        { label: 'Participants', fieldName: 'people', type: 'button',hideDefaultActions: true,variant: 'base',typeAttributes: {label: {fieldName: 'people', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'people'}}},

        { label: 'Tags', fieldName: 'referencesname', type: 'button',hideDefaultActions: true,variant: 'base',typeAttributes: {label: {fieldName: 'referencesname', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'referencesname'}}},   
    ];
  


    isExpandCollapseLink(){
        this.advanceSearch = true;
        }
    

   
    closeAdvance(){
        this.advanceSearch = false;
    }
    value1 = 'Last Interaction Date';

    get options1() {
        return [
            { label: 'Last Interaction Date', value: 'LastInteractionDate' },
            { label: 'Tier', value: 'Tier' },
            { label: 'Strategy Preferences', value: 'Strategy Preferences' },
            { label: 'Industries Preferences', value: 'Industries Preferences' },
            { label: 'Geographic Preferences', value: 'Geographic Preferences' },
            { label: 'Co-Investment Preferences', value: 'Co-Investment Preferences' },
            { label: 'Buyout Fund Preferences', value: 'Buyout Fund Preferences' },
            { label: 'Typical Investment (Curr mn – min)', value: 'Typical Investment (Curr mn – min)' },
            { label: 'Typical Investment (Curr mn – Max)', value: 'Typical Investment (Curr mn – Max)' },
            
        ];
    }

    @track fieldOptions =  [
        { label: 'Last Interaction Date', value: 'LastInteractionDate' },
        { label: 'Tier', value: 'Tier' },
        { label: 'Strategy Preferences', value: 'Strategy Preferences' },
        { label: 'Industries Preferences', value: 'Industries Preferences' },
        { label: 'Geographic Preferences', value: 'Geographic Preferences' },
        { label: 'Co-Investment Preferences', value: 'Co-Investment Preferences' },
        { label: 'Buyout Fund Preferences', value: 'Buyout Fund Preferences' },
        { label: 'Typical Investment (Curr mn – min)', value: 'Typical Investment (Curr mn – min)' },
        { label: 'Typical Investment (Curr mn – Max)', value: 'Typical Investment (Curr mn – Max)' },
        
    ];;

    showFieldOption(){
        console.log('sldsIsOpenClass==');
        let sldsIsOpenClass = this.template.querySelector(".fieldOption");
        console.log('sldsIsOpenClass=='+sldsIsOpenClass);
        sldsIsOpenClass.classList.add("slds-is-open");
    }

    showThemeOption(){
        console.log('sldsIsOpenClass==');
        let sldsIsOpenClass = this.template.querySelector(".themeOption");
        console.log('sldsIsOpenClass=='+sldsIsOpenClass);
        sldsIsOpenClass.classList.add("slds-is-open");
    }

    hideFieldOption(){
        this.blurTimeout = setTimeout(() =>  {
           let sldsIsOpenClass = this.template.querySelector(".fieldOption");
           sldsIsOpenClass.classList.remove("slds-is-open");  
       }, 300); 
   }

   hideThemeOption(){
    this.blurTimeout = setTimeout(() =>  {

        let sldsIsOpenClass = this.template.querySelector(".themeOption");
        sldsIsOpenClass.classList.remove("slds-is-open");
    }, 300); 
   }
    
   selectTheme(event){
    this.value = event.currentTarget.dataset.id;
}

   selectField(event) {
        this.value1 = event.currentTarget.dataset.id;
    }

    @track themeOption = [
        { label: 'ESG – Energy', value: 'cx_ta' },
        //{ label: 'CS Technology Automations', value: 'bpo' },
        { label: 'Accounts Receivable Management (ARM)', value: 'arm' },
        { label: 'Legal Process Outsourcing (LPO)', value: 'lpo' },
        { label: 'Procurement/Group Purchasing Organizations (GPO)', value: 'gpo' },
        { label: 'Customer Experience Management (CX)', value: 'cx' },
        { label: 'Investor Committee Meeting Q1 2024', value: 'icmq' },
        
    ];

    handleChangeTheme(event){
        this.value = event.target.value;
        if(event.target.value == ''){
            this.themeOption = this.options_theme;
        }else{
            let temp = [];
            for(let opt of this.options_theme){
                if(opt.label.toLowerCase().startsWith(event.target.value.toLowerCase())){
                    temp.push(opt);
                }
            }
            this.themeOption = temp;
        }
        if(this.themeOption.length == 0){
            this.hideThemeOption();
        } 
    }

   handleChangeField(event){
    this.value1 = event.target.value;
    if(event.target.value == ''){
        this.fieldOptions = this.options1;
    }else{
        let temp = [];
        for(let opt of this.options1){
            if(opt.label.toLowerCase().startsWith(event.target.value.toLowerCase())){
                temp.push(opt);
            }
        }
        this.fieldOptions = temp;
    }
    if(this.fieldOptions.length == 0){
        this.hideSubjectOption();
    }
    
}
    value10='equals';
    get optionsOperator() {
        return [
            
            { label: 'equals', value: 'equals' },
            { label: 'not equal to', value: 'Not Equal' },
            { label: 'greater than', value: 'Greater' },
            { label: 'less than', value: 'lessthan' },
            { label: 'less or equal', value: 'lessthanequal' },
            { label: 'greater or equal', value: 'greaterorequal' },
        ];
    }
    

    myDropDownMethod(){
        const element = this.template.querySelector('[data-id="myDropDownBoxId"]');
        element.classList.add("slds-is-open");
    }

    onListClick(){
        const element = this.template.querySelector('[data-id="myDropDownBoxId"]'); 
        element.classList.remove("slds-is-open");
    }

    isAddTo = false;
    isAdd = false;
    isCreateRecord = false;
    isCreate=false;
    isExport = false;
    isRange = false;
    isDealRecord = false;
    openRangePop(){
        this.isRange = true;
    }
    closeRange(){
        this.isRange = false;
    }
    onHandleAddTo(){
        //this.isAddTo = true;
        this.isAdd = true;
        this.createValue = 'Theme';
    }

    closeAddTo(){
        this.isAddTo = false;

        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: 'a0p3t00000gnnvuAAA',
                actionName: 'view',
            },
        });
    }

    onHnadleCreate(){
        this.isCreate = true;
    }
    closeCreateRecord(){
        this.isCreateRecord = false;

        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: 'a0p3t00000eA1LjAAK',
                actionName: 'view',
            },
        });
    }

    

    onHandleExport(){
        this.isExport = true;
    }
    closeExport(){
        this.isExport = false;
    }

    closeDealCreateRecord(){
        this.isDealRecord=false;
        this.isConfirm=true;
    }

    nextDealCreateRecord(){
        this.isDealRecord=false;
    }

    closeCreate(){
        this.isCreate = false;
    }

    closeAdd(){
        this.isAdd=false;
    }

    createValue = 'Theme';

    get options() {
        return [
            { label: 'Theme', value: 'Theme' },
            { label: 'Fund', value: 'Fund' },
        ];
    }

    handleNext(){
        if(this.createValue=='Theme')
        {
            this.isCreate = false;
            this.isCreateRecord=true;

        }
        else{
            this.isCreate = false;
            // this.isDealRecord=true;
            const objChild = this.template.querySelector('c-add-Contact-Comp');
            objChild.handleNext();
        }
    }

    handleAddTarget(){
        const objChild = this.template.querySelector('c-add-Contact-Comp');
        objChild.handleAddNext();
    }

    handleAddNext(){
        if(this.createValue=='Theme')
        {
            this.isAdd = false;
            this.isAddTo=true;

        }
        else{
            this.isAdd = false;
            // this.isAddToDeal=true;
            const objChild = this.template.querySelector('c-add-Contact-Comp');
            objChild.handleAddNext();
        }
    }

    handelRadioSelect(event){
        const selectedOption = event.detail.value;
        this.createValue=selectedOption;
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
     itemCount='2';
     itemCount_addToTheme='7';
     columnsCatogry = [
        { label: 'All Categories',type:'text', fieldName: 'allCategoriers', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' } },
        
    ];

    value = '';

    get options_theme() {
        return [
            //{ label: 'CX & Technology Automation', value: 'cx_ta' },
            //{ label: 'CS Technology Automations', value: 'bpo' },
            { label: 'ESG – Energy', value: 'bpo' },
            { label: 'Accounts Receivable Management (ARM)', value: 'arm' },
            { label: 'Legal Process Outsourcing (LPO)', value: 'lpo' },
            { label: 'Procurement/Group Purchasing Organizations (GPO)', value: 'gpo' },
            { label: 'Customer Experience Management (CX)', value: 'cx' },
            { label: 'Investor Committee Meeting Q1 2024', value: 'icmq' },
        ];
    }
     
    dataCatogry = [
        /*{
            id:1,
            allCategoriers: 'All Categories',
            
        },
        {
            id:2,
            allCategoriers: 'Interactions',
            
        },*/
        {
            id:1,
            allCategoriers: 'Consultants',
            
        },
        {
            id:2,
            allCategoriers: 'Institutions',
            
        },
         /*{
            id:5,
            allCategoriers: 'Contacts',
            
        },
        {
            id:6,
            allCategoriers: 'Clips',
            
        },
        {
            id:7,
            allCategoriers: 'Files',
            
        }
       {
            id:9,
            allCategoriers: 'All Companies',
            
        },
        {
            id:10,
            allCategoriers: 'All Lenders',
            
        },
        {
            id:11,
            allCategoriers: 'All Institutions',
            
        },*/
    ];
    selectedRows=[1,2];

    dataCatogry_addToTheme = [
        {
            id:1,
            allCategoriers: 'Interactions',
            
        },

        {
            id:2,
            allCategoriers: 'Properties',
            
        },

        {
            id:3,
            allCategoriers: 'Consultants',
            
        },
        {
            id:4,
            allCategoriers: 'Institutions',
            
        },
        {
            id:5,
            allCategoriers: 'Contacts',
            
        },
        {
            id:6,
            allCategoriers: 'Clips',
            
        },
        {
            id:7,
            allCategoriers: 'Files',
            
        }
    ];
    selectedRows=[1,2,3,4,5,6,7];

    getSelectedRec() {
        var selectedRecords = this.template.querySelector("lightning-datatable").getSelectedRows();
        this.itemCount = selectedRecords.length;
    }

    exportvalue = 'Excel';
    get exportoptions() {
        return [
            { label: 'Excel', value: 'Excel' },
            { label: 'PDF', value: 'PDF' },
        ];
    }

    handleChange(event) {
        this.value = event.detail.value;
    }
    
    get rangeoptions() {
        return [
            { label: 'Account', value: 'Account' },
            { label: 'Contact', value: 'Contact' },
            { label: 'Deal', value: 'Deal' },
            { label: 'Fund', value: 'Fund' },
            { label: 'Fundraising', value: 'Fundraising' },
        ];
    }

    handleChangerange(event) {
        this.value = event.detail.value;
    }
    /* for dual list box */ 
    _selected = [];

    get optionsdualSelect() {
        return [
            { label: 'Account Number', value: 'a' },
            { label: 'Account Site', value: 'b' },
            { label: 'Active', value: 'c' },
            { label: 'Annual Revenue', value: 'd' },
            { label: 'Account Phone', value: 'e' },
            { label: 'Account Source', value: 'f' },
            { label: 'Company Keywords', value: 'g' },
            { label: 'Data.com Key', value: 'h' },
            { label: 'Deal Size(in mn)', value: 'i' },
        ];
    }

    get selected() {
        return this._selected.length ? this._selected : 'none';
    }
    /* for dual list box up to */ 
    handleChangedualSelect(e) {
        this._selected = e.detail.value;
    }
    valueSpecefic = 'Firm';

    get optionsSpecefic() {
        return [
            { label: 'Firm', value: 'Firm' },
            { label: 'Contact', value: 'Contact' },
            { label: 'Deal', value: 'Deal' },
            { label: 'Fund', value: 'Fund' },
            { label: 'Fundraising', value: 'Fundraising' },
            { label: 'Theme', value: 'Theme' },

            
            
        ];
    }

    handleChangeSpecefic(event) {
        this.value = event.detail.value;
    }
    //This fuction used for styling
    renderedCallback() {
        console.log(this.isRendered);
        this.isRendered = true;
        const style = document.createElement('style');
        style.innerText = `.tabhead span.slds-truncate {
                display:block !important;
            }
            

            .cls_slds_combobox .slds-listbox__option_entity {
                padding: 0.5rem 2rem !important;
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
            .power-btn button.slds-button{
                white-space: nowrap !important;
                text-overflow: ellipsis !important;
                max-width: 160px !important;
                display: block !important;
                overflow: hidden !important;
            }
            .slds-table_header-fixed_container.slds-scrollable_x {
                overflow-x: hidden;
            }
            @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
            .slds-table_header-fixed_container.slds-scrollable_x{
                overflow-x: hidden;
            }}
            
            .addMinus .slds-button{
                height:30px;
                width:30px;
                border: none;
            }
            .flexipageHeader {
                display: none !important;
            }
            .expandablebtn.slds-button:focus{
                box-shadow:none !important;
                outline:none;
                border:none;
            }
            .expandablebtn.slds-button{
                color:#181818;
            }
            .expandablebtn.slds-button:hover{
                color:#355d96;
            }
            .expandablebtn:hover .hovLink .slds-icon-text-default{
                fill:#355d96;
            }
            .textColor{
                height:40px;
            }
            .detail-text button.slds-button{
                cursor:text;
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
            .text-black{
                height: 41px;
            }
            .ht{
                height: 41px;
            }
            @media (max-width: 79em) {
                .slds-table_header-fixed_container.slds-scrollable_x {
                    overflow-x: hidden;
                }
            }
            @media only screen and (min-width: 40.063em) and (max-width: 60em) {
                .slds-table_header-fixed_container.slds-scrollable_x {
                    overflow-x: auto;
                }
            }
            .slds-popover.slds-popover_tooltip.slds-nubbin_bottom-left{background-color: #16325c !important;}
            .addMinus .slds-icon{
                fill: #0176d3;
            }`;

        try {
            this.template.querySelector('.main-Container-search2').appendChild(style);
        } catch (err) {
            console.log(err)
        }

        let cardStyle = document.createElement('style');
        let cardHeaderRemove = document.createElement('style');
        let cardBody = document.createElement('style');
        let dataTableRow = document.createElement('style');
        let navigation = document.createElement('style'); 
        

        cardStyle.innerText = '.clsCard .slds-card{border-top-left-radius: 0px; border-top-right-radius: 0px; border-top-width: 2px}';
        cardHeaderRemove.innerText = '.slds-card__header{display: none}';
        cardBody.innerText = '.slds-card__body{margin-top: 0; margin-bottom: 0}';
        dataTableRow.innerText = '.slds-table_bordered tbody tr {background: rgb(255, 255, 255)}';
        navigation.innerText='.removeHyperlink .slds-nav-vertical__action{text-decoration: none;padding: 10px 24px;}';
        //this.template.querySelector('lightning-vertical-navigation-item-badge').appendChild(navigation);
        this.isDataTable = false;

        let DealDataTableBox = document.createElement('style');
        DealDataTableBox.innerText = '.heightDataTable .slds-table td:last-child{color: #585858; height:40px;}';
        //this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox); 
        

    }

}