import { LightningElement, wire, track, api } from 'lwc';
import { CurrentPageReference } from'lightning/navigation';
import { NavigationMixin } from 'lightning/navigation';
import Capstone_Partners_BPO	 from '@salesforce/resourceUrl/Capstone_Partners_BPO';

export default class AdvancedGlobalSearch extends  NavigationMixin(LightningElement) {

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
    isDataTableClipClick = false;
    isDataTableThemeClick = false;
    isClipClick=false;
    isFilesClick=false;
    isDefaultPageResult=true;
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
        this.isDataTableInstitution = false;
        this.isDataTable = false;    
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
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;     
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
    
    onIntermedediaryClick(){
        const element = this.template.querySelector('[data-id="intermdiary_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableIntermediaryClick = true;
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
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isCompanyTable=false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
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

    onLimitedPartnerClick(){
        this.isPreviewIamge = true;
        this.resultText='Limited Partner';  
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;  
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

    onPortfolioCompanyClick(){
        this.isPreviewIamge = true;
        this.resultText='Portfolio Company'; 
        this.isDataTablePortfolioClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTableInstitution = false;
        this.isDataTable = false; 
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;   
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
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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

    onReferencedAccounts(){
        const element = this.template.querySelector('[data-id="referencedAccounts_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableonReferencedAccountsClick = true;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableDealClick = false;
        this.isCompanyTable=false; 
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = false;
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
    //isDataTableReferenceContactClick = false;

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
        this.isDataTableInstitution = false;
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

    onFundraisingClick(){
        this.isPreviewIamge = true;
        this.resultText='Fundraising';      
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isCompanyTable=false; 
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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
    /*onFilesClick(){
        const element = this.template.querySelector('[data-id="Files_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Files';
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isDataTablePortfolioClick = false;
        this.isCompanyTable=false; 
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
        this.isDataTableInstitution = false;
        this.isPreviewIamge = true;
        this.isDataTable = false;   
        this.isDataTableInteractions = false;       
        this.isDeafultGrid = false;
        this.isClipClick=false;
        this.isFilesClick=false;
        this.isDataTableThemeClick = false;

        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }*/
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
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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
        this.isDataTableInstitution = false;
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
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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
        this.isDataTableInstitution = false;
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
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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
        this.isDataTablePortfolioClick = false;
        this.isDataTableLimitedParnterClick = false;
        this.isDataTableLenderClick = false;
        this.isDataTableIntermediaryClick = false;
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
 //Data Table
    companyDataMain = [
        {entityType: 'Sequential Technology International',entityTypeUrl: 'www.google.com', description: 'Provider of consulting services intended for wireline/wireless telecommunication, broadband, cable/MSO and satellite service providers. The company focuses on simplifying complex internal processes for large enterprises through its business process outsourcing, software and IT consulting capabilities, thereby delivering innovation and savings to its customers.',},
        {entityType: 'Bilot',entityTypeUrl: 'www.google.com', description: 'Bilot PLC develops and implements cloud-based and intelligent business environments and agile applications tailored to its customer needs. Its solutions include software development, service and solution planning, project services, and maintenance. The company\'s solutions help large and medium-sized enterprises improve their customer acquisition, multi-channel sales, and digital customer service and to develop the associated data analytics.',},
        {entityType: 'Accusite Surgical',entityTypeUrl: 'www.google.com', description: 'Provider of equipment, supplies and support for cataract surgery in the United States The company offers a range of services including surgery equipment, inventory supplies, certified medical professionals, maintenance and repairs and patient education resources, enabling surgeons, ambulatory surgical centers and hospitals to have exactly what\'s needed, eliminating waste from expired and unused supplies.',},
        {entityType: 'SiteKick',entityTypeUrl: 'www.google.com', description: 'Developer of construction job site monitoring and reporting platform intended to effortlessly monitor and report on critical construction site activities. The company\'s platform offers site monitoring, visibility, manpower tracking, environmental monitoring with custom alerts and notifications and data collection and reporting, enabling clients to optimize construction processes and increase efficiency.',},
        {entityType: 'Bridge Business Consulting',entityTypeUrl: 'www.google.com', description: 'Provider of data and analytics services intended to serve various industries. The company provides professional consulting services specialized in data and analytics with a focus on data strategy, data engineering, analytics, AI and data management.',},
        {entityType: 'Keydabra',entityTypeUrl: 'www.google.com', description: 'Developer of a digital intelligence platform intended to utilize the data to help strengthen the customer experience. The company\'s platform measures and quantifies the digital experiences of each user and then express those experiences as an overall score, enabling clients to benchmark and compare engagement across consumer-facing industries, verticals, and platforms.',},
        {entityType: 'Elite-Medical',entityTypeUrl: 'www.google.com', description: 'Manufacturer of private-label medical devices intended to provide orthopedic instruments and implants to original equipment manufacturers. The company\'s manufacturing capabilities include multi-axis milling, turning, machining, metal finishing and specialty coatings, thereby enabling clients to plan, implement and optimize the manufacturing and delivery of medical devices.',},
        {entityType: 'LoudNClear',entityTypeUrl: 'www.google.com', description: 'Developer of customer engagement software intended to help businesses to enhance their customer experience. The company\'s platform helps to manage customer data and analyzes past customer behavior patterns to create predictions, enabling organizations to easily manage their customers on multiple communication channels and make better decisions.',},
        {entityType: 'PayGroup (Human Capital Services)',entityTypeUrl: 'www.google.com', description: 'PayGroup Ltd is a Software as a Service (SaaS) company that provides business process outsourcing and cloud-based human capital management solutions to multinational companies. It provides payroll outsourcing services. The group operates into three segments namely PayAsia, Astute and India. The company offers payroll consulting, implementation and process, compliance and compliance, lodgement, and human resource management services.',},
        {entityType: 'Qumata',entityTypeUrl: 'www.google.com', description: 'Provider of life and health insurance underwriting services intended to save the time required for application procedures. The company\'s platform is focused on transforming underwriting for life and health insurers, retaining the same level of accuracy, whilst improving customer experience, enabling insurers to realize new revenue opportunities.',},
        {entityType: 'Waterford Services',entityTypeUrl: 'www.google.com', description: 'Provider of janitorial services catering to commercial, retail, residential, community, educational, and government facilities. The company provides facilities maintenance, superintendent services, cims, cims-gb and commercial cleaning.',},
        {entityType: 'SimplicityDX',entityTypeUrl: 'www.google.com', description: 'Developer of a customer experience analytics platform designed to help brands identify and fix costly eCommerce revenue leaks. The company\'s platform helps to highlights issues that impact revenue and brand reputation by uniquely combining traditional analytics with inventory data and customer feedback, enabling clients to adjust campaigns in-flight to deliver better experiences that impact revenue and brand reputation.',},
        {entityType: 'Inprova Group',entityTypeUrl: 'www.google.com', description: 'Provider of professional procurement services intended to deliver major cost savings across a number of categories. The company\'s professional procurement services include outsourcing, strategy procurement, contract management and risk management and manages products and services through its purchasing and supply chain and processes, enabling social housing, independent healthcare organizations and education-related establishments to transform their procurement functions into one which is proactive, knowledgeable and aligned to the overall business strategy.',},
        {entityType: 'R Systems International',entityTypeUrl: 'www.google.com', description: 'R Systems International Ltd provides IT services and solutions. It is organized into two business segments, Information technology services and products and Business process outsourcing services. The company serves IT services and solutions to telecom and digital media, healthcare, manufacturing, government services and banking and finance industries.',},
        {entityType: 'Cloudity',entityTypeUrl: 'www.google.com', description: 'Operator of an international digital company intended to help organizations mature digitally to enhance the experiences they provide to customers and employees. The company offers solutions and advisory services to help businesses increase their sales, improve customer services and automate repetitive processes through customer relationship management and customer experience platforms, thereby supporting global companies navigating breakthrough digital transformations that reinvent the experiences of customers and employees.',},
        {entityType: 'TAG Holdings',entityTypeUrl: 'www.google.com', description: 'AGBA Group Holding Ltd formelry AGBA Acquisition Ltd is a blank check company.',},
        {entityType: 'Ipsos Retail Performance',entityTypeUrl: 'www.google.com', description: 'Provider of retail consulting services intended to focus on footfall, people counting and shopper behavior analysis. The company utilizes counting technologies such as infrared, thermal and stereo cameras as well as facial profiling, providing customers with analysis such as consumer trends and retail insights, enabling clients to improve their customer experience.',},
        {entityType: 'MomentumHR',entityTypeUrl: 'www.google.com', description: 'Provider of HR services to all sizes of businesses throughout the United States. The company specializes in payroll administration, workers\' compensation, employee benefits, and human resource solutions, enabling clients to recruit, hire and manage a highly productive workforce.',},
        {entityType: 'Where\'s The Food',entityTypeUrl: 'www.google.com', description: 'Provider of end-to-end food tech service catering to restaurants. The company offers custom mobile apps, pickups, curbside and delivery, contactless dine-in, \ndigital marketing and print marketing library service.',},
        {entityType: 'Pfizer',entityTypeUrl: 'www.google.com', description: 'Manufacturer of sterile injectables and oncology drug products based in Bentley, Australia.',},
        {entityType: 'American Iron & Alloys',entityTypeUrl: 'www.google.com', description: 'Provider of metal processing and finishing services intended to serve a variety of industries from fluid power to bearing manufacturing. The company specialises in iron and alloy processes and distributes continuous cast iron, bronze bar, tubing and other metal components, thereby serving customers high-quality, gray, ductile and austempered iron castings.',},
        {entityType: 'Faber Sindoori Management Services',entityTypeUrl: 'www.google.com', description: 'Provider of integrated facilities management services catering to healthcare and non-healthcare industries. The company provides bio-medical engineering, maintenance services, housekeeping services, computerized maintenance management information systems and facility engineering maintenance services.',},
        {entityType: 'Nexa Receptionists',entityTypeUrl: 'www.google.com', description: 'Provider of live agent messaging and telephone answering services to the legal, healthcare, commercial, technology, home services and professional services industries. The company offers live call answering, email monitoring, appointment scheduling and data entry services to small and medium-sized businesses as well as enterprise-level partners across the United States, enabling clients to increase revenue, cut costs and improve their brand image.',},
        {entityType: 'Scentisphere',entityTypeUrl: 'www.google.com', description: 'Provider of scent activation and marketing services intended to create and drive the emotional connection between consumers and brands. The company offers a broad range of fragrance and flavor sampling technologies catering to microencapsulation, fragrance development, scent advertising, print coatings and contract manufacturing, helping packaged goods, prestige and mass fragrance brands and their agency partners drive trial, conversion and sales.',},
        {entityType: 'Expression Systems',entityTypeUrl: 'www.google.com', description: 'Provider of cell culture media, reagents and contract services dedicated to supplying and servicing the baculovirus and bio-industrial markets with innovative media formulations. The company specializes in baculovirus host cell systems with an emphasis on insect cell culture and mammalian cell culture and complementary products, enabling structural biology researchers and biologics manufacturers to produce certain drug candidates, protein-based therapies, vaccines and gene therapies efficiently and cost-effectively.',},
        {entityType: 'GoodWest Industries',entityTypeUrl: 'www.google.com', description: 'Provider of contract manufacturing services of aseptic beverages and food service dispensing solutions intended for the beverage industry. The company\'s commercial-grade food dispensing machines primarily offers shelf-stable, bulk, bag-in-box coffee creamer and iced coffee dispensers, enabling consumer-preferred products.',},
        

    ];

    companyData = [
            {entityType: 'Sequential Technology International',entityTypeUrl: 'www.google.com', description: 'Provider of consulting services intended for wireline/wireless telecommunication, broadband, cable/MSO and satellite service providers. The company focuses on simplifying complex internal processes for large enterprises through its business process outsourcing, software and IT consulting capabilities, thereby delivering innovation and savings to its customers.',},
            {entityType: 'Bilot',entityTypeUrl: 'www.google.com', description: 'Bilot PLC develops and implements cloud-based and intelligent business environments and agile applications tailored to its customer needs. Its solutions include software development, service and solution planning, project services, and maintenance. The company\'s solutions help large and medium-sized enterprises improve their customer acquisition, multi-channel sales, and digital customer service and to develop the associated data analytics.',},
            {entityType: 'Accusite Surgical',entityTypeUrl: 'www.google.com', description: 'Provider of equipment, supplies and support for cataract surgery in the United States The company offers a range of services including surgery equipment, inventory supplies, certified medical professionals, maintenance and repairs and patient education resources, enabling surgeons, ambulatory surgical centers and hospitals to have exactly what\'s needed, eliminating waste from expired and unused supplies.',},
            {entityType: 'SiteKick',entityTypeUrl: 'www.google.com', description: 'Developer of construction job site monitoring and reporting platform intended to effortlessly monitor and report on critical construction site activities. The company\'s platform offers site monitoring, visibility, manpower tracking, environmental monitoring with custom alerts and notifications and data collection and reporting, enabling clients to optimize construction processes and increase efficiency.',},
            {entityType: 'Bridge Business Consulting',entityTypeUrl: 'www.google.com', description: 'Provider of data and analytics services intended to serve various industries. The company provides professional consulting services specialized in data and analytics with a focus on data strategy, data engineering, analytics, AI and data management.',},
        ];
       
    companyDataResult = [
            {entityType: 'Bilot',entityTypeUrl: 'www.google.com', description: 'Bilot PLC develops and implements cloud-based and intelligent business environments and agile applications tailored to its customer needs. Its solutions include software development, service and solution planning, project services, and maintenance. The company\'s solutions help large and medium-sized enterprises improve their customer acquisition, multi-channel sales, and digital customer service and to develop the associated data analytics.',},
            {entityType: 'SiteKick',entityTypeUrl: 'www.google.com', description: 'Developer of construction job site monitoring and reporting platform intended to effortlessly monitor and report on critical construction site activities. The company\'s platform offers site monitoring, visibility, manpower tracking, environmental monitoring with custom alerts and notifications and data collection and reporting, enabling clients to optimize construction processes and increase efficiency.',},
            {entityType: 'Keydabra',entityTypeUrl: 'www.google.com', description: 'Developer of a digital intelligence platform intended to utilize the data to help strengthen the customer experience. The company\'s platform measures and quantifies the digital experiences of each user and then express those experiences as an overall score, enabling clients to benchmark and compare engagement across consumer-facing industries, verticals, and platforms.',},
            {entityType: 'LoudNClear',entityTypeUrl: 'www.google.com', description: 'Developer of customer engagement software intended to help businesses to enhance their customer experience. The company\'s platform helps to manage customer data and analyzes past customer behavior patterns to create predictions, enabling organizations to easily manage their customers on multiple communication channels and make better decisions.',},
            {entityType: 'Qumata',entityTypeUrl: 'www.google.com', description: 'Provider of life and health insurance underwriting services intended to save the time required for application procedures. The company\'s platform is focused on transforming underwriting for life and health insurers, retaining the same level of accuracy, whilst improving customer experience, enabling insurers to realize new revenue opportunities.',},
            
        ];
        
    companyDataResultMain = [
            {entityType: 'Bilot',entityTypeUrl: 'www.google.com', description: 'Bilot PLC develops and implements cloud-based and intelligent business environments and agile applications tailored to its customer needs. Its solutions include software development, service and solution planning, project services, and maintenance. The company\'s solutions help large and medium-sized enterprises improve their customer acquisition, multi-channel sales, and digital customer service and to develop the associated data analytics.',},
            {entityType: 'SiteKick',entityTypeUrl: 'www.google.com', description: 'Developer of construction job site monitoring and reporting platform intended to effortlessly monitor and report on critical construction site activities. The company\'s platform offers site monitoring, visibility, manpower tracking, environmental monitoring with custom alerts and notifications and data collection and reporting, enabling clients to optimize construction processes and increase efficiency.',},
            {entityType: 'Keydabra',entityTypeUrl: 'www.google.com', description: 'Developer of a digital intelligence platform intended to utilize the data to help strengthen the customer experience. The company\'s platform measures and quantifies the digital experiences of each user and then express those experiences as an overall score, enabling clients to benchmark and compare engagement across consumer-facing industries, verticals, and platforms.',},
            {entityType: 'LoudNClear',entityTypeUrl: 'www.google.com', description: 'Developer of customer engagement software intended to help businesses to enhance their customer experience. The company\'s platform helps to manage customer data and analyzes past customer behavior patterns to create predictions, enabling organizations to easily manage their customers on multiple communication channels and make better decisions.',},
            {entityType: 'Qumata',entityTypeUrl: 'www.google.com', description: 'Provider of life and health insurance underwriting services intended to save the time required for application procedures. The company\'s platform is focused on transforming underwriting for life and health insurers, retaining the same level of accuracy, whilst improving customer experience, enabling insurers to realize new revenue opportunities.',},
            {entityType: 'SimplicityDX',entityTypeUrl: 'www.google.com', description: 'Developer of a customer experience analytics platform designed to help brands identify and fix costly eCommerce revenue leaks. The company\'s platform helps to highlights issues that impact revenue and brand reputation by uniquely combining traditional analytics with inventory data and customer feedback, enabling clients to adjust campaigns in-flight to deliver better experiences that impact revenue and brand reputation.',},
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

    //Data Table
    data_Intermediatorymain = [
        {entityType: 'The Goldman Sachs Group',entityTypeUrl: 'www.google.com', description: 'Founded in 1869, The Goldman Sachs Group is a global investment banking, securities, and investment management firm headquartered in New York City, New York. The firm provides advisory services in areas such as mergers and acquisitions, divestitures, corporate defense activities, restructurings, spin-offs, and underwriting services such as public offerings, convertible and exchangeable securities, investment-grade debt, high-yield debt, sovereign, emerging market debt, municipal debt, bank loans, asset-backed securities, and real estate-related securities.',},
        {entityType: 'Robert W. Baird & Co',entityTypeUrl: 'www.google.com', description: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.',},
        {entityType: 'William Blair & Company',entityTypeUrl: 'www.google.com', description: 'Established in 1935 William Blair & Company is a boutique investment banking firm based in Chicago, Illinois. The firm advisory services in the areas of mergers and acquisitions, corporate recapitalizations, fairness opinions, and leveraged buyout transactions. William Blair & Company caters to the consumer and retail. financial services, energy, healthcare, manufacturing, industrials, and technology sectors among others.',},
        {entityType: 'Benchmark International',entityTypeUrl: 'www.google.com', description: 'Founded in 2010, Benchmark International is an investment bank situated in Tampa, Florida. The firm specializes in offering services in the areas of mergers and acquisitions, company sales, exit and growth strategies, and valuations. The firm caters to industries, including wholesale, manufacturing, technology, agriculture, automotive, healthcare, energy, retail, professional services, and financial services. The firm\'s global offices provide business owners in the middle market and lower middle market with services on business exits.',},
        {entityType: 'Morgan Stanley',entityTypeUrl: 'www.google.com', description: 'Established in 1935, Morgan Stanley is an investment bank headquartered in New York City, New York. The service areas of the firm include investment banking, prime brokerage, research, institutional consulting, and private wealth management. Morgan Stanley also serves a diversified group of corporations, governments, financial institutions, and individuals.',},    
        {entityType: 'Generational Group',entityTypeUrl: 'www.google.com', description: 'Established in 1987, Generational Group is an investment banking firm based in Dallas, Texas. The firm services mergers, acquisitions, and strategic growth advisory and assists clients with exit planning education, business valuation, value enhancement strategies, and wealth management. The firm caters to clients in the automotive, consumer products, healthcare, technology, energy, business services, manufacturing, transportation, and retail industries. Generational Group is further subdivided into generational equity, generational capital markets, generational consulting group, generational wealth advisors, and generational deal force.',},    
        {entityType: 'Raymond James Financial',entityTypeUrl: 'www.google.com', description: 'Established in 1962, Raymond James Financial is an investment bank, headquartered in Saint Petersburg, Florida The firm provides financial services to individuals, corporations, and municipalities. The firm engages in providing both investment banking and wealth management advisory. Raymond James advises in areas such as mergers and acquisitions, European advisory, public offerings, activism response, contested situations, debt origination, and restructuring.',},    
        {entityType: 'BofA Securities',entityTypeUrl: 'www.google.com', description: 'Established in 1971, Bank of America Merrill Lynch is an American multinational investment banking division under the auspices of Bank of America, situated in New York City, New York. The firm provides advisory expertise integrated with support services for corporate banking, treasury, and debt and equity underwriting across all major industries.',},    
        {entityType: 'Citigroup',entityTypeUrl: 'www.google.com', description: 'Established in 1811, Citigroup is a global commercial bank headquartered in New York City, New York. The firm provides consumers, corporations, governments, and institutions with a broad range of financial products and services, including consumer banking and credit, corporate and investment banking, securities brokerage, transaction services, and wealth management. Citigroup serves as a partner to its clients by providing financial services that enable growth and economic progress.',},    
        {entityType: 'Canaccord Genuity',entityTypeUrl: 'www.google.com', description: 'Established in 1950, Canaccord Genuity is an independent investment bank headquartered in Toronto, Canada. The firm offers services in the areas of research, strategy, sales, trade, and identifying investment opportunities. The firm advises clients on debt, restructuring, capital markets, mergers and acquisitions, and financing transactions.',},    


    ];

    data_Intermediatory = [
        {entityType: 'The Goldman Sachs Group',entityTypeUrl: 'www.google.com', description: 'Founded in 1869, The Goldman Sachs Group is a global investment banking, securities, and investment management firm headquartered in New York City, New York. The firm provides advisory services in areas such as mergers and acquisitions, divestitures, corporate defense activities, restructurings, spin-offs, and underwriting services such as public offerings, convertible and exchangeable securities, investment-grade debt, high-yield debt, sovereign, emerging market debt, municipal debt, bank loans, asset-backed securities, and real estate-related securities.',},
        {entityType: 'Robert W. Baird & Co',entityTypeUrl: 'www.google.com', description: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.',},
        {entityType: 'William Blair & Company',entityTypeUrl: 'www.google.com', description: 'Established in 1935 William Blair & Company is a boutique investment banking firm based in Chicago, Illinois. The firm advisory services in the areas of mergers and acquisitions, corporate recapitalizations, fairness opinions, and leveraged buyout transactions. William Blair & Company caters to the consumer and retail. financial services, energy, healthcare, manufacturing, industrials, and technology sectors among others.',},
        {entityType: 'Benchmark International',entityTypeUrl: 'www.google.com', description: 'Founded in 2010, Benchmark International is an investment bank situated in Tampa, Florida. The firm specializes in offering services in the areas of mergers and acquisitions, company sales, exit and growth strategies, and valuations. The firm caters to industries, including wholesale, manufacturing, technology, agriculture, automotive, healthcare, energy, retail, professional services, and financial services. The firm\'s global offices provide business owners in the middle market and lower middle market with services on business exits.',},
        {entityType: 'Morgan Stanley',entityTypeUrl: 'www.google.com', description: 'Established in 1935, Morgan Stanley is an investment bank headquartered in New York City, New York. The service areas of the firm include investment banking, prime brokerage, research, institutional consulting, and private wealth management. Morgan Stanley also serves a diversified group of corporations, governments, financial institutions, and individuals.',},
    ];

    columns_Intermediatory = [
        { label: 'Account Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];

    data_clipsMain = [
        {entityType: 'Houlihan Lokey Summary Prep',entityTypeUrl: 'www.google.com', description: 'Preparation for a meeting to discuss the relationship and cover activity in BPO and CX sectors',},

    ];

    data_clips = [
        {entityType: 'Houlihan Lokey Summary Prep',entityTypeUrl: 'www.google.com', description: 'Preparation for a meeting to discuss the relationship and cover activity in BPO and CX sectors',},
    ];

    column_clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'button',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Summary', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];

    
    data_filesMain = [
        {entityType: 'BPO Industry Report',entityTypeUrl: this.Capstone_Partners_BPO_url},

    ];

    data_files = [
        {entityType: 'BPO Industry Report',entityTypeUrl: this.Capstone_Partners_BPO_url},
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

    //Data Table
    data_contact = [
        {entityType: 'Peter Walter', entityTypeUrl: 'www.google.com',firmName: 'L.E.K Consulting', fieldName: 'stage', description: 'Mr. Peter Walter serves as Managing Director & Partner at L.E.K. Consulting. Peter has more than 25 years of global consulting experience, with a focus on growth strategy development M&A and performance improvement for both corporate and investor clients. He leads L.E.K.\'s Agribusiness practice in the Americas and the Environmental Services practice, and he works across selected industrial markets, such as specialty chemicals, packaging and industrial/business services. Peter formerly led the firm\'s Southeast Asia practice for seven years and lived overseas in Asia for more than 12 years.',},
        {entityType: 'Tiago Paiva', entityTypeUrl: 'www.google.com',firmName: 'TalkDesk', fieldName: 'stage', description: 'Mr. Tiago Paiva is a Co-Founder and serves as Board Member, President and Chief Executive Officer at Talkdesk. Previously, he served as a Researcher at INESC-ID. Prior to this he served as a Developer at Procter & Gamble.',},
        {entityType: 'Mikko Marttinen', entityTypeUrl: 'www.google.com',firmName: 'Bilot', fieldName: 'stage', description: 'Mr. Mikko Marttinen serves as Chief Financial Officer & Investor Relations at Bilot (Finland). He is the member of the management team since 2020.',},
        {entityType: 'Thomas Wolfe', entityTypeUrl: 'www.google.com',firmName: 'SiteKick', fieldName: 'stage', description: 'Mr. Matthew Tanner is a Co-Founder and serves as Chief Executive Officer & Board Member at Keydabra.',},
        {entityType: 'Matthew Travis Tanner', entityTypeUrl: 'www.google.com',firmName: 'Keydabra', fieldName: 'stage', description: 'Mr. Avihu Yefet is a Co-Founder and serves as CPO at LoudNClear.',},
        
    ];

   //Data Table main
   data_contactmain = [
    {entityType: 'Peter Walter', entityTypeUrl: 'www.google.com',firmName: 'L.E.K Consulting', fieldName: 'stage', description: 'Mr. Peter Walter serves as Managing Director & Partner at L.E.K. Consulting. Peter has more than 25 years of global consulting experience, with a focus on growth strategy development M&A and performance improvement for both corporate and investor clients. He leads L.E.K.\'s Agribusiness practice in the Americas and the Environmental Services practice, and he works across selected industrial markets, such as specialty chemicals, packaging and industrial/business services. Peter formerly led the firm\'s Southeast Asia practice for seven years and lived overseas in Asia for more than 12 years.',},
    {entityType: 'Tiago Paiva', entityTypeUrl: 'www.google.com',firmName: 'TalkDesk', fieldName: 'stage', description: 'Mr. Tiago Paiva is a Co-Founder and serves as Board Member, President and Chief Executive Officer at Talkdesk. Previously, he served as a Researcher at INESC-ID. Prior to this he served as a Developer at Procter & Gamble.',},
    {entityType: 'Mikko Marttinen', entityTypeUrl: 'www.google.com',firmName: 'Bilot', fieldName: 'stage', description: 'Mr. Mikko Marttinen serves as Chief Financial Officer & Investor Relations at Bilot (Finland). He is the member of the management team since 2020.',},
    {entityType: 'Thomas Wolfe', entityTypeUrl: 'www.google.com',firmName: 'SiteKick', fieldName: 'stage', description: 'Mr. Matthew Tanner is a Co-Founder and serves as Chief Executive Officer & Board Member at Keydabra.',},
    {entityType: 'Matthew Travis Tanner', entityTypeUrl: 'www.google.com',firmName: 'Keydabra', fieldName: 'stage', description: 'Mr. Avihu Yefet is a Co-Founder and serves as CPO at LoudNClear.',},
    {entityType: 'Avihu Yefet', entityTypeUrl: 'www.google.com',firmName: 'LoudNClear', fieldName: 'stage', description: 'Mr. Luca Schnettler is a Co-Founder & serves as Chief Executive Officer & Board Member at Qumata. He started HealthyHealth back in April 2017 due to his vision of using digital means to innovate the insurance sector and help customers become healthy individuals.',},
    {entityType: 'Luca Schnettler', entityTypeUrl: 'www.google.com',firmName: 'Qumata', fieldName: 'stage', description: 'Ms. Ruth Peters serves as Chief Marketing Officer at SimplicityDX. She is an Angel Investor. She serves as Vice President, Marketing at Intent HQ. She was a founder and Sales and Marketing Director for the Content Management company VYRE. In this role, she went through the entire lifecycle from product creation, go to market strategy to sales, attracting and retaining some of the World\'s leading global brands along the way.',},
    {entityType: 'Ruth Peters', entityTypeUrl: 'www.google.com',firmName: 'SimplicityDX', fieldName: 'stage', description: 'Mr. Thomas Wolfe is a Co-Founder and serves as Chief Executive Officer at Sitekick. He has18 years of experience aiding businesses to leverage technology.',},
    {entityType: 'Shane Mahmood', entityTypeUrl: 'www.google.com',firmName: 'Allegiance Capital', fieldName: 'stage', description: 'Mr. Shane Mahmood serves as Managing Director at Allegiance Capital. He Mahmood served as Senior Vice President, Operations at Allegiance Capital. Before working with Allegiance Capital, Mr. Mahmood honorably served with the U.S. Army and was a finance student at Cameron University. While serving in the U.S. Army Shane was put into situations that required quick reaction and critical thinking to solve complex problems that plagued an embattled country.',},
    {entityType: 'Adam Tindel', entityTypeUrl: 'www.google.com',firmName: 'BlackArch Partners', fieldName: 'stage', description: 'Mr. Adam Tindel serves as Managing Director at BlackArch Partners. He was a Vice President at BlackArch Partners. He has more than a decade of experience in middle-market mergers, acquisitions and capital raising transactions and joined BlackArch in 2011 after earning his master\'s degree in business administration with distinction from the Kellogg School of Management at Northwestern University. He is a member of BlackArch\'s Distribution & Logistics and Automotive Aftermarket industry practice groups. Mr. Tindel also has diverse transaction experience across Business & Professional Services; Food, Beverage & Agribusiness; Energy; and Diversified Industrials.',},
    {entityType: 'Matthew Plooster', entityTypeUrl: 'www.google.com',firmName: 'Bridgepoint Investment Banking', fieldName: 'stage', description: 'Mr. Matthew Plooster is a Co-Founder and serves as Managing Director at Bridgepoint Investment Banking. He is also a Board Member of Core Mobile and KemPharm. Prior to co-founding Bridgepoint with Mr. Claypool, Mr. Plooster co-founded his prior firm\'s M&A and institutional corporate finance investment banking practice. In addition, Mr. Plooster previously worked in Morgan Stanley\'s Investment Banking Division in Chicago, and also in the Global Investment Banking Division at Deutsche Bank Securities in both Chicago and New York.',},
    {entityType: 'Bethany Seidler', entityTypeUrl: 'www.google.com',firmName: 'Clearsight Advisors', fieldName: 'stage', description: 'Ms. Bethany Seidler is a Co-Founder of Clearsight Advisors & serves as Director of Operations. She has over 15 years’ experience in the financial services industry. Prior to co-founding Clearsight, she worked with the other founders of the firm at Houlihan Lokey and Updated Capital where she assisted in logistical support for client engagements.',},
    {entityType: 'Thomas Jones', entityTypeUrl: 'www.google.com',firmName: 'Concord Financial Advisors', fieldName: 'stage', description: 'Mr. Thomas Jones is the Founder and serves as Managing Partner at Concord Financial Advisors. He has over 30 years of professional experience in corporate finance. His career began on Wall Street in 1986 in investment banking with Prudential Bache Capital Funding where he structured and arranged to finance Leveraged Buyouts and Mergers & Acquisitions. He worked for Prudential Capital in Chicago, focusing on middle-market private placements, ranging from $5 million to $50 million, in a variety of industries in the Midwestern United States.',},
    {entityType: 'Bo Briggs III', entityTypeUrl: 'www.google.com',firmName: 'Croft & Bender', fieldName: 'stage', description: 'Mr. Bo Briggs serves as Managing Director at Croft & Bender. His investment banking practice is focused on merger & acquisition and private debt and equity advisory services. Since joining Croft & Bender in 1998, he has completed numerous M&A and private capital transactions for middle market companies. His primary banking focus is on the business service, industrial and consumer industries, and his clients include private equity funds, public and private companies and family-owned businesses.',},
    {entityType: 'John McDonald III', entityTypeUrl: 'www.google.com',firmName: 'Hyde Park Capital', fieldName: 'stage', description: 'Mr. John McDonald serves as Co-Founder & Senior Managing Director at Hyde Park Capital. At Hyde Park, Mr. McDonald originates, executes and manages private equity and debt placements, mergers and acquisitions, fairness opinions and general financial advisory engagements. Prior to founding Hyde Park in January 2000, Mr. McDonald was a Managing Director of the Investment Banking Healthcare Technology/Life Sciences Group at Raymond James & Associates, Inc., where he worked as an investment banker in their corporate finance group for over 11 years.',},  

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

     //Data Table
    data_interaction = [
        {entityType: 'Project Tarvos', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'Thank you for sending over Project Tarvos. We are interested in the Renewables space so the timing is right. My colleague Sammy will follow up shortly with nda. We look forward to reviewing further.',},
        {entityType: 'Email:RE: A new sale mandate', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'From: pohara@xmscapital.com \nTo: srosenthal@cirruscapital.com \nCc: rlozano@cirruscapital.com,csalamasick@xmscapital.com,jim@xmscapital.com \n\nSammy and Robert, \n\nThank you for your continued interest in Project Odys sey.  I have attached a process letter outlining next steps and timing for submission of indications of interest (November 17, 2017). The technology automation market is seeing plenty of interest and Project Odyssey is geared towards expanding it in the CX sector. Please feel free to reach out to us in advance if we can be at all helpful. \n\nBest regards, \n\nPatrick O’Hara \nXMS Capital Partners \nOffice: (312)-262-5650 \nCell: (904)-434-7257 \n\npohara@xmscapital.com <mailto:pohara@xmscapital.com> \n\nFrom: Patrick O\'Hara \nSent: Monday, October 09, 2017 5:26 PM \nTo: \'Rosenthal, Samuel',},
        {entityType: 'Email:RE: Meeting next week', entityTypeUrl: 'www.google.com', date: '11/03/22', description: 'From: mstorkman@SagentAdvisors.com \n\nTo: jOnwuegbusi@cirruscapital.com,rlozano@cirruscapital.com,czanotti@cirruscapital.com \n\nCc: tbaldwin@SagentAdvisors.com,squinn@SagentAdvisors.com \n\nJoe and Team, \n\nJust wanted to follow-up with you related to Systems Control / Project Superior and our conversation earlier this month related to the Company.  Attached here is a letter outlining instructions and timing for submitting an indication of interest, if that would be of interest for your team as you continue your evaluation of the opportunity. \n\nThere are also some additional updates related to the Company, its recent financial performance and performance of the backlog looking ahead into 2018, which we could discuss with you if there’s a convenient time that we could connect.  Is there potentially a time this Friday that would work for us to have a brief call?  Feel free to let us know when you have a chance.  We’ll look forward to continuing our conversation. \n\nBest,',},
        {entityType: 'Project Abril', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'Discussed where we were coming out on Project Abril, verbally gave range of low to mid 400\'s, he highly encouraged us to put down in writing.\nGoing to submit offer at 425-450mm',},
        {entityType: 'Email: Nice Meeting You', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'From: rlozano@cirruscapital.com To: George.wilkinson@netaxis.com Hi George,\nI hope this message finds you well. It was a pleasure meeting you yesterday at the Business Roundtable. I thoroughly enjoyed our conversation and found our discussion about generative AI and its impact on our industry quite intriguing.\nAs I mentioned, we have a long track record of investing in companies that pioneers in technology. I’d be happy to share further details on our role and involvement with such companies.\nYou may also find out annual OTC conference useful. It is a great networking opportunity to connect with likeminded people in this space. It is normally held in January and I will send you an invite for that separately\nThanks\nRobert',},
    ];

   data_Interactionsmain  = [
    {entityType: 'Project Tarvos', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'Thank you for sending over Project Tarvos. We are interested in the Renewable space so the timing is right. My colleague Sammy will follow up shortly with nda. We look forward to reviewing further.',},
        {entityType: 'Email:RE: A new sale mandate', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'From: pohara@xmscapital.com \nTo: srosenthal@cirruscapital.com \nCc: rlozano@cirruscapital.com,csalamasick@xmscapital.com,jim@xmscapital.com \n\nSammy and Robert, \n\nThank you for your continued interest in Project Odys sey.  I have attached a process letter outlining next steps and timing for submission of indications of interest (November 17, 2017). The technology automation market is seeing plenty of interest and Project Odyssey is geared towards expanding it in the CX sector. Please feel free to reach out to us in advance if we can be at all helpful. \n\nBest regards, \n\nPatrick O’Hara \nXMS Capital Partners \nOffice: (312)-262-5650 \nCell: (904)-434-7257 \n\npohara@xmscapital.com <mailto:pohara@xmscapital.com> \n\nFrom: Patrick O\'Hara \nSent: Monday, October 09, 2017 5:26 PM \nTo: \'Rosenthal, Samuel',},
        {entityType: 'Email:RE: Meeting next week', entityTypeUrl: 'www.google.com', date: '11/03/22', description: 'From: mstorkman@SagentAdvisors.com \n\nTo: jOnwuegbusi@cirruscapital.com,rlozano@cirruscapital.com,czanotti@cirruscapital.com \n\nCc: tbaldwin@SagentAdvisors.com,squinn@SagentAdvisors.com \n\nJoe and Team, \n\nJust wanted to follow-up with you related to Systems Control / Project Superior and our conversation earlier this month related to the Company.  Attached here is a letter outlining instructions and timing for submitting an indication of interest, if that would be of interest for your team as you continue your evaluation of the opportunity. \n\nThere are also some additional updates related to the Company, its recent financial performance and performance of the backlog looking ahead into 2018, which we could discuss with you if there’s a convenient time that we could connect.  Is there potentially a time this Friday that would work for us to have a brief call?  Feel free to let us know when you have a chance.  We’ll look forward to continuing our conversation. \n\nBest,',},
        {entityType: 'Project Abril', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'Discussed where we were coming out on Project Abril, verbally gave range of low to mid 400\'s, he highly encouraged us to put down in writing.\nGoing to submit offer at 425-450mm',},
        {entityType: 'Email: Nice Meeting You', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'From: rlozano@cirruscapital.com To: George.wilkinson@netaxis.com Hi George,\nI hope this message finds you well. It was a pleasure meeting you yesterday at the Business Roundtable. I thoroughly enjoyed our conversation and found our discussion about generative AI and its impact on our industry quite intriguing.\nAs I mentioned, we have a long track record of investing in companies that pioneers in technology. I’d be happy to share further details on our role and involvement with such companies.\nYou may also find out annual OTC conference useful. It is a great networking opportunity to connect with likeminded people in this space. It is normally held in January and I will send you an invite for that separately\nThanks\nRobert',},
    ];    

       column_interaction = [
        { label: 'Date',initialWidth:110, fieldName: 'date',hideDefaultActions: true, type: 'text'},

        { label: 'Subject',initialWidth:350, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}}, 

        { label: 'Comments', fieldName: 'description', hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}}, 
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
    // isCollapse = true;
    // isExpand = false;
    // isExpandCollapseBox = false;

    isExpandCollapseLink(){
        this.advanceSearch = true;
        }
    

    // isExpandCollapseSection(){
    //    if(this.isCollapse === true){
    //     this.isCollapse = false;
    //     this.isExpand = true;
    //     this.isExpandCollapseBox = true;
    //    }
    //    else{
    //     this.isCollapse = true;
    //     this.isExpand = false;
    //     this.isExpandCollapseBox = false;
    //    }
    // }
    closeAdvance(){
        this.advanceSearch = false;
    }
    value1 = 'Last Interaction Date';

    get options1() {
        return [
            { label: 'Last Interaction Date', value: 'LastInteractionDate' },
            { label: 'Company Status', value: 'CompanyStatus' },
            { label: 'Deal Stage', value: 'DealStage' },
            { label: 'Industry', value: 'Industry' },
            { label: 'Tier', value: 'Tier' },
            { label: 'LTM Revenue', value: 'LTMRevenue' },
            { label: 'LTM EBITDA', value: 'LTMEBITDA' },
            { label: 'City', value: 'City' },
            { label: 'Country', value: 'Country' },
            { label: 'Entity Type', value: 'EntityType' },
            { label: 'Deal Size', value: 'DealSize' },
            { label: 'Theme Name', value: 'ThemeName' },
        ];
    }

    @track fieldOptions =  [
        { label: 'Last Interaction Date', value: 'LastInteractionDate' },
        { label: 'Company Status', value: 'CompanyStatus' },
        { label: 'Deal Stage', value: 'DealStage' },
        { label: 'Industry', value: 'Industry' },
        { label: 'Tier', value: 'Tier' },
        { label: 'LTM Revenue', value: 'LTMRevenue' },
        { label: 'LTM EBITDA', value: 'LTMEBITDA' },
        { label: 'City', value: 'City' },
        { label: 'Country', value: 'Country' },
        { label: 'Entity Type', value: 'EntityType' },
        { label: 'Deal Size', value: 'DealSize' },
        { label: 'Theme Name', value: 'ThemeName' },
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
            /*{ label: 'Equal', value: 'Equal' },
            { label: 'Not Equal', value: 'Not Equal' },
            { label: 'Greater', value: 'Greater' },
            { label: 'Smaller', value: 'Smaller' },*/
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
    isCreateRecord = false;
    isExport = false;
    isRange = false;
    openRangePop(){
        this.isRange = true;
    }
    closeRange(){
        this.isRange = false;
    }
    onHandleAddTo(){
        this.isAddTo = true;
    }

    closeAddTo(){
        //this.isAddTo = false;
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: 'a0p8c000007se6OAAQ',
                objectApiName: 'Theme__c',
                actionName: 'view'
            },
        });
    }

    onHnadleCreate(){
        this.isCreateRecord = true;
    }
    closeCreateRecord(){
        //this.isCreateRecord = false;
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: 'a0p8c000007se6OAAQ',
                objectApiName: 'Theme__c',
                actionName: 'view'
            },
        });
    }

    onHandleExport(){
        this.isExport = true;
    }
    closeExport(){
        this.isExport = false;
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
     itemCount='7';
     itemCount_addToTheme='1';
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
        ];
    }
     
    dataCatogry = [
        /*{
            id:1,
            allCategoriers: 'All Categories',
            
        },*/
        {
            id:2,
            allCategoriers: 'Interactions',
            
        },
        {
            id:3,
            allCategoriers: 'Companies',
            
        },
        {
            id:4,
            allCategoriers: 'Intermediaries',
            
        },
        {
            id:5,
            allCategoriers: 'Contacts',
            
        },
        {
            id:6,
            allCategoriers: 'Deals',
            
        },
        {
            id:7,
            allCategoriers: 'Clips',
            
        },
        {
            id:8,
            allCategoriers: 'Files',
            
        },
        /*{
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
    selectedRows=[1,2,3,4,5,6,7];

    dataCatogry_addToTheme = [
        {
            id:1,
            allCategoriers: 'Companies',
            
        },
    ];
    selectedRows=[1];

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
            .addMinus .slds-icon{
                fill: #0176d3;
            }`;

        try {
            this.template.querySelector('.main-Container-search').appendChild(style);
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
        this.template.querySelector('lightning-vertical-navigation-item-badge').appendChild(navigation);
        this.isDataTable = false;

        let DealDataTableBox = document.createElement('style');
        DealDataTableBox.innerText = '.heightDataTable .slds-table td:last-child{color: #585858; height:40px;}';
        this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox); 
        

    }

}