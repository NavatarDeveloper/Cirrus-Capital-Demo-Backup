import { LightningElement, wire, track, api } from 'lwc';
import { CurrentPageReference } from'lightning/navigation';
import { NavigationMixin } from 'lightning/navigation';
import Capstone_Partners_BPO	 from '@salesforce/resourceUrl/Capstone_Partners_BPO';

export default class Global_searchCLP extends  NavigationMixin(LightningElement) {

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

    isPrivateEquity = false; 
    isHedgeFunds = false;
    isPrimeBrokers = false;
    isPlacementAgents = false;
    isExternalFunds = false;
    isDirectInvestments = false;
    isRealEstateInvestments = false;
    isClips = false;
    isFiles = false;
    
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
    

    onAllClick(){
        this.isDeafultGrid = true;
        this.isCredits = false;
        this.isCompanyTable=false;
        this.resultText='All'; 
        this.isDataTableInteractions = false;
        this.isPrivateEquity = false;  
        this.isHedgeFunds = false;
        this.isPrimeBrokers = false;
        this.isPlacementAgents = false;
        this.isDataTableContactClick = false;
        this.isFundInvestments = false;
        this.isExternalFunds = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        this.isDeafultGrid = true; 
        isDataTableInteractions  
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);        
    }

    onInteractionsClick(){
        const element = this.template.querySelector('[data-id="interactions_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Interactions';  
        this.isDataTableInteractions = true;
        this.isCredits = false;
        this.isFundInvestments = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isDataTableContactClick = false;
        this.isExternalFunds = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    //Commented through doc 27-01-2025
    onPrivateEquityClcik(){
        const element = this.template.querySelector('[data-id="PrivateEquity_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Private Equity';
        this.isPrivateEquity = true;
        this.isCredits = false;
        this.isFundInvestments = false;
        this.isPlacementAgents = false;  
        this.isHedgeFunds = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isDataTableContactClick = false;
        this.isExternalFunds = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }


    onHedgeFundsClcik(){
        const element = this.template.querySelector('[data-id="HedgeFunds_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Hedge Funds';
        this.isHedgeFunds = true;
        this.isCredits = false;
        this.isFundInvestments = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isExternalFunds = false;
        this.isDataTableContactClick = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    
    onPrimeBrokersClcik(){
        const element = this.template.querySelector('[data-id="PrimeBrokers_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Prime Brokers';
        this.isPrimeBrokers = true;
        this.isCredits = false;
        this.isFundInvestments = false;
        this.isPlacementAgents = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isExternalFunds = false;
        this.isDataTableContactClick = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    
    onPlacementAgentsClcik(){
        const element = this.template.querySelector('[data-id="PlacementAgents_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Placement Agents';
        this.isPlacementAgents = true;
        this.isCredits = false;
        this.isFundInvestments = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isExternalFunds = false;
        this.isDataTableContactClick = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    

    onContactClick(){
        const element = this.template.querySelector('[data-id="contact_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Contacts';
        this.isDataTableContactClick = true;
        this.isCredits = false;
        this.isFundInvestments = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isExternalFunds = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onFundInvestmentsClcik(){
        const element = this.template.querySelector('[data-id="FundInvestments_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Fund Investments';
        this.isFundInvestments = true;
        this.isCredits = false;
        this.isDataTableContactClick = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isExternalFunds = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onExternalFundsClcik(){
        const element = this.template.querySelector('[data-id="ExternalFunds_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='External Funds';
        this.isExternalFunds = true;
        this.isCredits = false;
        this.isFundInvestments = false;
        this.isDataTableContactClick = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    
    onDirectInvestmentsClick(){
        const element = this.template.querySelector('[data-id="DirectInvestments_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Direct Investments';
        this.isDirectInvestments = true;
        this.isCredits = false;
        this.isExternalFunds = false;
        this.isFundInvestments = false;
        this.isDataTableContactClick = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onrealEstateInvestmentsClcik(){
        const element = this.template.querySelector('[data-id="realEstateInvestments_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Real Estate Investments';
        this.isRealEstateInvestments = true;
        this.isCredits = false;
        this.isDirectInvestments = false;
        this.isExternalFunds = false;
        this.isFundInvestments = false;
        this.isDataTableContactClick = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isClips = false;
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onClipsClick(){
        const element = this.template.querySelector('[data-id="clips_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Clips';
        this.isClips = true;
        this.isCredits = false;
        this.isRealEstateInvestments = false;
        this.isDirectInvestments = false;
        this.isExternalFunds = false;
        this.isFundInvestments = false;
        this.isDataTableContactClick = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isFiles = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onFilesClick(){
        const element = this.template.querySelector('[data-id="Files_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Files';
        this.isFiles = true;
        this.isCredits = false;
        this.isClips = false;
        this.isRealEstateInvestments = false;
        this.isDirectInvestments = false;
        this.isExternalFunds = false;
        this.isFundInvestments = false;
        this.isDataTableContactClick = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onCompanyClcik(){
        const element = this.template.querySelector('[data-id="company_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Files';
        this.isCompanyTable = true;
        this.isCredits = false;
        this.isClips = false;
        this.isRealEstateInvestments = false;
        this.isDirectInvestments = false;
        this.isExternalFunds = false;
        this.isFundInvestments = false;
        this.isDataTableContactClick = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isHedgeFunds = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onCreditClcik(){
        const element = this.template.querySelector('[data-id="HedgeFunds_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.resultText='Hedge Funds';
        this.isCredits = true;
        this.isHedgeFunds = false;
        this.isFundInvestments = false;
        this.isPlacementAgents = false;
        this.isPrimeBrokers = false;
        this.isPrivateEquity = false;  
        this.isDataTableInteractions = false; 
        this.isDeafultGrid = false; 
        this.isPreviewIamge = false;
        this.isExternalFunds = false;
        this.isDataTableContactClick = false;
        this.isDirectInvestments = false;
        this.isRealEstateInvestments = false;
        this.isClips = false;
        this.isFiles = false;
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

    column_privateEquity= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];

    companyColumns= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];

    column_HedgeFunds= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];

     columns_CreditInvestments = [
        { label: 'Deal Name', fieldName: 'entityType',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'url',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    column_PrimeBrokers= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];

    column_PlacementAgents= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},      
    ];

    columns_FundInvestments = [
        { label: 'Deal Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm',initialWidth:300, fieldName: 'StageUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'stageName', }, target: '_blank', tooltip: {fieldName: 'stageName'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},   
    ];

    columns_DirectInvestments = [
        { label: 'Deal Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Stage',initialWidth:300, fieldName: 'StageUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'stageName', }, target: '_blank', tooltip: {fieldName: 'stageName'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},   
    ];

    columns_RealEstateInvestments = [
        { label: 'Deal Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Stage',initialWidth:300, fieldName: 'StageUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'stageName', }, target: '_blank', tooltip: {fieldName: 'stageName'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},   
    ];

    columns_ExternalFunds = [
        { label: 'Fund Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Fund Manager',initialWidth:300, fieldName: 'FundManagerUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'FundManager', }, target: '_blank', tooltip: {fieldName: 'FundManager'}}},
        { label: 'Vintage', fieldName: 'Vintage',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'Vintage' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'Vintage' }, title: { fieldName: 'Vintage' }},cellAttributes:{ class: 'text-black detail-text'}},   
        { label: 'Strategy', fieldName: 'Strategy',hideDefaultActions: true,  fieldName: 'Strategy',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'Strategy' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'Strategy' }, title: { fieldName: 'Strategy' }},cellAttributes:{ class: 'text-black detail-text'}},   
    ];

 //Data Table
    PrivateEquityDataMain = [
        {entityType: 'One Equity Partners',entityTypeUrl: 'www.google.com', description: 'A private equity firm that specializes in proprietary and on-market transactions in the mid-to-large cap segments.',},
        {entityType: 'Blackstone',entityTypeUrl: 'www.google.com', description: 'One of the world\'s leading investment firms with a primary focus on private equity, real estate, hedge funds, and credit.',},
        {entityType: 'EQT',entityTypeUrl: 'www.google.com', description: 'A global investment organization that invests in private capital, real assets, and credit, with a thematic approach to investing.',},
        {entityType: 'Landmark Partners',entityTypeUrl: 'www.google.com', description: 'Known for secondary funds, Landmark Partners specializes in the acquisition of interests in mature, private equity funds.',},
        {entityType: 'Sofinnova Investments',entityTypeUrl: 'www.google.com', description: 'A clinical-stage biopharmaceutical investment firm with a primary focus on therapeutics and drug development.',},
        {entityType: 'NewVest',entityTypeUrl: 'www.google.com', description: 'A fictional firm (based on our prior conversations); possibly a newer firm in the private equity space.',},
        {entityType: 'Creador',entityTypeUrl: 'www.google.com', description: 'Focuses on long-term investments in growth-oriented businesses in South-East Asia, particularly India and Indonesia.',},

    ];

    companyDataResult = [
        {entityType: 'One Equity Partners',entityTypeUrl: 'www.google.com', description: 'Founded in 2001, One Equity Partners is a private equity firm based in New York, New York. The firm prefers to invest in the industrial, healthcare technology, and technology services sectors.',},
        {entityType: 'Vista Equity Partners',entityTypeUrl: 'www.google.com', description: 'Vista Equity Partners, founded in 2000 by Robert F. Smith, is a leading global investment firm that focuses on enterprise software, data, and technology-enabled businesses. With more than $73 billion in assets under management as of 2021, the firm is recognized for its meticulous approach to investing, with an emphasis on operational excellence and growth strategies tailored to the companies it acquires. Through its deep industry expertise, Vista seeks to drive long-term, sustainable growth for its portfolio companies, which span a diverse range of industries and sectors. Headquartered in Austin, Texas, with additional offices across North America, Europe, and Asia, Vista has built a reputation for its leadership in both the private equity space and the broader technology industry.',},
        {entityType: 'Apex Partners',entityTypeUrl: 'www.google.com', description: 'Apex Partners is a boutique investment banking firm providing a range of financial advisory services. The firm provides services in the areas of mergers and acquisitions, management buyouts, strategic alternatives reviews, dividend recapitalization, corporate recovery, divestitures, and buy-side representations. Apex caters to the business services, energy, infrastructure, food and beverage, healthcare, manufacturing, and distribution sectors.',},
        {entityType: 'Blackstone',entityTypeUrl: 'www.google.com', description: 'Founded in 1985, The Blackstone Group is a private equity firm based in New York, New York. The firm seeks to invest in both established and growth-oriented businesses across the globe. The firm also seeks to invest in real estate, public debt and equity, infrastructure, life sciences, growth equity, opportunistic, non-investment grade credit, real assets and secondary funds on a global basis.',},
        {entityType: 'Carlyle Group',entityTypeUrl: 'www.google.com', description: 'Founded in 1987, The Carlyle Group is a private equity firm based in Washington, District of Columbia. The firm seeks to invest through means of buyouts and growth capital. The firm prefers to invest in the aerospace, government services, commercial products, consumer, media, retail, financial services, healthcare, infrastructure, industrial, technology, and transportation sectors.',},

    ];

    companyDataResultMain = [
        {entityType: 'One Equity Partners',entityTypeUrl: 'www.google.com', description: 'Founded in 2001, One Equity Partners is a private equity firm based in New York, New York. The firm prefers to invest in the industrial, healthcare technology, and technology services sectors.',},
        {entityType: 'Vista Equity Partners',entityTypeUrl: 'www.google.com', description: 'Vista Equity Partners, founded in 2000 by Robert F. Smith, is a leading global investment firm that focuses on enterprise software, data, and technology-enabled businesses. With more than $73 billion in assets under management as of 2021, the firm is recognized for its meticulous approach to investing, with an emphasis on operational excellence and growth strategies tailored to the companies it acquires. Through its deep industry expertise, Vista seeks to drive long-term, sustainable growth for its portfolio companies, which span a diverse range of industries and sectors. Headquartered in Austin, Texas, with additional offices across North America, Europe, and Asia, Vista has built a reputation for its leadership in both the private equity space and the broader technology industry.',},
        {entityType: 'Apex Partners',entityTypeUrl: 'www.google.com', description: 'Apex Partners is a boutique investment banking firm providing a range of financial advisory services. The firm provides services in the areas of mergers and acquisitions, management buyouts, strategic alternatives reviews, dividend recapitalization, corporate recovery, divestitures, and buy-side representations. Apex caters to the business services, energy, infrastructure, food and beverage, healthcare, manufacturing, and distribution sectors.',},
        {entityType: 'Blackstone',entityTypeUrl: 'www.google.com', description: 'Founded in 1985, The Blackstone Group is a private equity firm based in New York, New York. The firm seeks to invest in both established and growth-oriented businesses across the globe. The firm also seeks to invest in real estate, public debt and equity, infrastructure, life sciences, growth equity, opportunistic, non-investment grade credit, real assets and secondary funds on a global basis.',},
        {entityType: 'Carlyle Group',entityTypeUrl: 'www.google.com', description: 'Founded in 1987, The Carlyle Group is a private equity firm based in Washington, District of Columbia. The firm seeks to invest through means of buyouts and growth capital. The firm prefers to invest in the aerospace, government services, commercial products, consumer, media, retail, financial services, healthcare, infrastructure, industrial, technology, and transportation sectors.',},
    ];

    HedgeFundsMainData = [
        {entityType: 'Meridian Capital Partners',entityTypeUrl: 'www.google.com', description: 'Global macro hedge fund focused on developed markets. Known for its rigorous quantitative models and risk management.',},
        {entityType: 'Cerulean Asset Management',entityTypeUrl: 'www.google.com', description: 'Equity long/short strategy with a focus on technology, media, and telecommunications sectors in North America and Europe.',},
        {entityType: 'HavenRock Strategies',entityTypeUrl: 'www.google.com', description: 'Fixed income arbitrage fund with an emphasis on corporate credit and structured products.',},
        {entityType: 'Pine Grove Capital',entityTypeUrl: 'www.google.com', description: 'Event-driven fund that capitalizes on mergers, spin-offs, and other corporate events in the US.',},
        {entityType: 'Equinox Alpha Group',entityTypeUrl: 'www.google.com', description: 'Managed futures strategy, using both algorithmic and discretionary trading techniques across commodities and equities.',},
        {entityType: 'Vista Point Capital',entityTypeUrl: 'www.google.com', description: 'Multi-strategy hedge fund with a primary focus on emerging markets, specifically in Asia and South America.',},
        {entityType: 'Nimbus Wealth Management',entityTypeUrl: 'www.google.com', description: 'Volatility arbitrage strategy leveraging options and derivatives in major indices and large-cap stocks.',},
        {entityType: 'Solaris Investment Group',entityTypeUrl: 'www.google.com', description: 'Market neutral fund, emphasizing on pair trading within the same sectors to neutralize market exposure.',},
        {entityType: 'Altura Capital Partners',entityTypeUrl: 'www.google.com', description: 'Convertible bond arbitrage strategy, primarily focused on mid-cap companies in Europe.',},
        {entityType: 'Borealis Capital',entityTypeUrl: 'www.google.com', description: 'Commodities trading advisor with a focus on energy markets, using both fundamental and technical analysis.',},
        
        
        
        // {entityType: 'Meridian Capital Partners',entityTypeUrl: 'www.google.com', description: 'Global macro hedge fund focused on developed markets. Known for its rigorous quantitative models and risk management.',},
        // {entityType: 'Cerulean Asset Management',entityTypeUrl: 'www.google.com', description: 'Equity long/short strategy with a focus on technology, media, and telecommunications sectors in North America and Europe.',},
        // {entityType: 'HavenRock Strategies',entityTypeUrl: 'www.google.com', description: 'Fixed income arbitrage fund with an emphasis on corporate credit and structured products.',},
        // {entityType: 'Pine Grove Capital',entityTypeUrl: 'www.google.com', description: 'Event-driven fund that capitalizes on mergers, spin-offs, and other corporate events in the US.',},
        // {entityType: 'Equinox Alpha Group',entityTypeUrl: 'www.google.com', description: 'Managed futures strategy, using both algorithmic and discretionary trading techniques across commodities and equities.',},
        // {entityType: 'Vista Point Capital',entityTypeUrl: 'www.google.com', description: 'Multi-strategy hedge fund with a primary focus on emerging markets, specifically in Asia and South America.',},
        // {entityType: 'Nimbus Wealth Management',entityTypeUrl: 'www.google.com', description: 'Volatility arbitrage strategy leveraging options and derivatives in major indices and large-cap stocks.',},
        // {entityType: 'Solaris Investment Group',entityTypeUrl: 'www.google.com', description: 'Market neutral fund, emphasizing on pair trading within the same sectors to neutralize market exposure.',},
        // {entityType: 'Altura Capital Partners',entityTypeUrl: 'www.google.com', description: 'Convertible bond arbitrage strategy, primarily focused on mid-cap companies in Europe.',},
        // {entityType: 'Borealis Capital',entityTypeUrl: 'www.google.com', description: 'Commodities trading advisor with a focus on energy markets, using both fundamental and technical analysis.',},       

    ];

    PrimeBrokersMainData = [
        {entityType: 'Morgan Stanley',entityTypeUrl: 'www.google.com', description: 'A leading global financial services firm offering wealth management, investment banking, and prime brokerage services.',},
            {entityType: 'Goldman Sachs',entityTypeUrl: 'www.google.com', description: 'Globally renowned investment bank with a strong prime brokerage unit focused on servicing hedge funds.',},
            {entityType: 'J.P. Morgan',entityTypeUrl: 'www.google.com', description: 'One of the world\'s leading financial institutions, offering a comprehensive suite of prime brokerage services.',},
            {entityType: 'Credit Suisse',entityTypeUrl: 'www.google.com', description: 'Swiss-based global bank recognized for its prime services and innovative solutions for hedge fund clients.',},
            {entityType: 'Deutsche Bank',entityTypeUrl: 'www.google.com', description: 'Global banking and financial services company with a significant presence in prime brokerage.',},
            {entityType: 'UBS',entityTypeUrl: 'www.google.com', description: 'Swiss global financial services company known for its wealth management and prime brokerage services.',},
            {entityType: 'Barclays',entityTypeUrl: 'www.google.com', description: 'British multinational bank offering a range of financial services, including a strong prime brokerage unit.',},
            {entityType: 'Citigroup',entityTypeUrl: 'www.google.com', description: 'American multinational investment bank with a dedicated prime finance division catering to hedge funds.',},
            {entityType: 'Bank of America Merrill Lynch',entityTypeUrl: 'www.google.com', description: 'Offers an array of prime brokerage solutions, leveraging its global reach and capabilities.',},
            {entityType: 'BNP Paribas',entityTypeUrl: 'www.google.com', description: 'Leading European bank with a robust prime brokerage platform focused on providing solutions to hedge funds.',},

    ];

    PlacementAgentsMainData = [
            {entityType: 'MVision',entityTypeUrl: 'www.google.com', description: 'Global private equity advisory firm focused on raising capital for private equity, real estate, and infrastructure.',},
            {entityType: 'Campbell Lutyens',entityTypeUrl: 'www.google.com', description: 'Leading independent alternative asset advisory firm specialized in private equity, infrastructure, and private debt.',},
            {entityType: 'First Avenue',entityTypeUrl: 'www.google.com', description: 'A global advisory and capital placement business dedicated to private funds and private companies.',},
            {entityType: 'Lazard',entityTypeUrl: 'www.google.com', description: 'Global investment bank offering financial advisory services, including fund placement for alternative investments.',},
            {entityType: 'UBS Private Funds Group',entityTypeUrl: 'www.google.com', description: 'A dedicated team within UBS focused on raising capital for private funds across multiple asset classes.',},
            {entityType: 'Credit Suisse Private Fund Group',entityTypeUrl: 'www.google.com', description: 'One of the world\'s largest placement agents, covering a range of alternative asset classes.',},
            {entityType: 'Probitas Partners',entityTypeUrl: 'www.google.com', description: 'Global advisory firm focused on raising capital for alternative investments.',},
            {entityType: 'Greenhill Cogent',entityTypeUrl: 'www.google.com', description: 'Advisory firm dedicated to the secondary market advisory for alternative assets, including private equity.',},
            {entityType: 'Evercore Private Funds Group',entityTypeUrl: 'www.google.com', description: 'Specializes in origination, structuring, and fundraising services for investment managers.',},
            {entityType: 'Atlantic-Pacific Capital',entityTypeUrl: 'www.google.com', description: 'One of the largest privately-owned global placement and advisory firms dedicated to alternative investments.',},
        
    ];

    privateEquityData = [
            {entityType: 'One Equity Partners',entityTypeUrl: 'www.google.com', description: 'A private equity firm that specializes in proprietary and on-market transactions in the mid-to-large cap segments.',},
            {entityType: 'Blackstone',entityTypeUrl: 'www.google.com', description: 'One of the world\'s leading investment firms with a primary focus on private equity, real estate, hedge funds, and credit.',},
            {entityType: 'EQT',entityTypeUrl: 'www.google.com', description: 'A global investment organization that invests in private capital, real assets, and credit, with a thematic approach to investing.',},
            {entityType: 'Landmark Partners',entityTypeUrl: 'www.google.com', description: 'Known for secondary funds, Landmark Partners specializes in the acquisition of interests in mature, private equity funds.',},
            {entityType: 'Sofinnova Investments',entityTypeUrl: 'www.google.com', description: 'A clinical-stage biopharmaceutical investment firm with a primary focus on therapeutics and drug development.',},
        ];

    HedgeFundsData = [
        {entityType: 'Meridian Capital Partners',entityTypeUrl: 'www.google.com', description: 'Global macro hedge fund focused on developed markets. Known for its rigorous quantitative models and risk management.',},
        {entityType: 'Cerulean Asset Management',entityTypeUrl: 'www.google.com', description: 'Equity long/short strategy with a focus on technology, media, and telecommunications sectors in North America and Europe.',},
        {entityType: 'HavenRock Strategies',entityTypeUrl: 'www.google.com', description: 'Fixed income arbitrage fund with an emphasis on corporate credit and structured products.',},
        {entityType: 'Pine Grove Capital',entityTypeUrl: 'www.google.com', description: 'Event-driven fund that capitalizes on mergers, spin-offs, and other corporate events in the US.',},
        {entityType: 'Equinox Alpha Group',entityTypeUrl: 'www.google.com', description: 'Managed futures strategy, using both algorithmic and discretionary trading techniques across commodities and equities.',},
    ];

    CreditData = [
        {
            "lognoteIcon":"utility:new_direct_message",
            "entityType":"OEP - GreenTech Advancement Fund",
            "firmNameUrl":"www.google.com",
            "entityTypeUrl":"www.google.com",
            "firmNameType":"One Equity Partners",
            "entityfirmNameUrlTypeUrl":"www.google.com",
            "stage":"Initial Review",
            "description":"The fund focuses predominantly on solar and wind energy startups across North America, with particular attention to the integration of AI in optimizing energy storage solutions.",
            "lognote":"Log Notes",
            "interactiondateType":"03/30/2023",
            "addToThemeDateType": ""
        },
        {
            "lognoteIcon":"utility:new_direct_message",
            "entityType":"Advent International - SolarWave Investment Series",
            "firmNameUrl":"www.google.com",
            "entityTypeUrl":"www.google.com",
            "firmNameType":"Advent International",
            "entityfirmNameUrlTypeUrl":"www.google.com",
            "stage":"Management Meeting",
            "description":"This fund has been at the forefront of investing in emerging solar technologies in the Asia-Pacific region. It particularly emphasizes on decentralized solar grids for rural electrification.",
            "lognote":"Log Notes",
            "interactiondateType":"02/10/2023",
            "addToThemeDateType": ""
        },
        {
            "lognoteIcon":"utility:new_direct_message",
            "entityType":"Warburg Pincus - HydroFlow Ventures",
            "firmNameUrl":"www.google.com",
            "entityTypeUrl":"www.google.com",
            "firmNameType":"Warburg Pincus",
            "entityfirmNameUrlTypeUrl":"www.google.com",
            "stage":"Term Sheet",
            "description":"With a primary aim at small to medium-scale hydroelectric projects across Europe, this fund explores both conventional and pumped storage mechanisms, ensuring minimal ecological impact.",
            "lognote":"Log Notes",
            "interactiondateType":"11/15/2022",
            "addToThemeDateType": ""
        },
        {
            "lognoteIcon":"utility:new_direct_message",
            "entityType":"Bain Capital - EcoPower Capital",
            "firmNameUrl":"www.google.com",
            "entityTypeUrl":"www.google.com",
            "firmNameType":"Bain Capital",
            "entityfirmNameUrlTypeUrl":"www.google.com",
            "stage":"IC Approved",
            "description":"Dedicated to power storage and energy efficiency solutions, this fund seeks to leverage advanced battery technologies and smart grid systems, targeting both residential and commercial applications in emerging markets.",
            "lognote":"Log Notes",
            "interactiondateType":"04/10/2022",
            "addToThemeDateType": ""
        },
        {
            "lognoteIcon":"utility:new_direct_message",
            "entityType":"Silver Lake - WindFrontier Innovations",
            "firmNameUrl":"www.google.com",
            "entityTypeUrl":"www.google.com",
            "firmNameType":"Silver Lake",
            "entityfirmNameUrlTypeUrl":"www.google.com",
            "stage":"Closed",
            "description":"Taking a lead in offshore wind energy projects, this fund is heavily invested in the North Sea and East Asia coastlines. It has collaborated with leading tech firms to innovate in turbine designs and maximize output.",
            "lognote":"Log Notes",
            "interactiondateType":"01/04/2022",
            "addToThemeDateType": ""
        }
    ];

    PrimeBrokersData = [
            {entityType: 'Morgan Stanley',entityTypeUrl: 'www.google.com', description: 'A leading global financial services firm offering wealth management, investment banking, and prime brokerage services.',},
            {entityType: 'Goldman Sachs',entityTypeUrl: 'www.google.com', description: 'Globally renowned investment bank with a strong prime brokerage unit focused on servicing hedge funds.',},
            {entityType: 'J.P. Morgan',entityTypeUrl: 'www.google.com', description: 'One of the world\'s leading financial institutions, offering a comprehensive suite of prime brokerage services.',},
            {entityType: 'Credit Suisse',entityTypeUrl: 'www.google.com', description: 'Swiss-based global bank recognized for its prime services and innovative solutions for hedge fund clients.',},
            {entityType: 'Deutsche Bank',entityTypeUrl: 'www.google.com', description: 'Global banking and financial services company with a significant presence in prime brokerage.',},
        ];

        PlacementAgentsData = [
            {entityType: 'MVision',entityTypeUrl: 'www.google.com', description: 'Global private equity advisory firm focused on raising capital for private equity, real estate, and infrastructure.',},
            {entityType: 'Campbell Lutyens',entityTypeUrl: 'www.google.com', description: 'Leading independent alternative asset advisory firm specialized in private equity, infrastructure, and private debt.',},
            {entityType: 'First Avenue',entityTypeUrl: 'www.google.com', description: 'A global advisory and capital placement business dedicated to private funds and private companies.',},
            {entityType: 'Lazard',entityTypeUrl: 'www.google.com', description: 'Global investment bank offering financial advisory services, including fund placement for alternative investments.',},
            {entityType: 'UBS Private Funds Group',entityTypeUrl: 'www.google.com', description: 'A dedicated team within UBS focused on raising capital for private funds across multiple asset classes.',},
        ];

        FundInvestmentsData = [
            // {entityType: 'Project Tornado', entityTypeUrl: 'www.google.com',stageName: 'NDA Signed', StageUrl: 'stage', description: 'Our investment committee is currently in the early stages of evaluating Landmark Partners\' forthcoming private equity fund. The initial attraction lies in Landmark\'s distinctive secondary market strategies, which could offer diversification benefits to our portfolio. The discussions are in their infancy, with more detailed diligence sessions scheduled over the coming weeks',},
            // {entityType: 'Project Prepa', entityTypeUrl: 'www.google.com',stageName: 'Management Meeting', StageUrl: 'stage', description: 'Our investment team has initiated preliminary discussions with One Equity Partners concerning their upcoming private equity fund. As we venture into early-stage talks, the attraction is One Equity Partners\' consistent outperformance in the mid-market sector. While the exact terms are yet to be delineated, our initial engagement suggests promising prospects. We anticipate a further deep dive into the fund\'s strategy, its targeted sectors, and potential returns',},
            // {entityType: 'Project Juno', entityTypeUrl: 'www.google.com',stageName: 'Declined', StageUrl: 'stage', description: 'After thorough evaluation and multiple discussions, our team has decided to pass on the opportunity to invest in EQT\'s latest private equity fund. While EQT\'s historical performance and market reputation remain strong, the proposed terms of the investment and alignment with our current portfolio strategy did not meet our criteria. We remain open to future discussions and potential engagements with EQT',},
            // {entityType: 'Project Algonquin', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'We\'re pleased to confirm our investment commitment to Sofinnova Investments\' latest private equity fund. This decision came after a comprehensive analysis of Sofinnova\'s track record in the life sciences sector and its potential to deliver robust returns. The terms have been finalized, and we anticipate this collaboration to be fruitful, given Sofinnova\'s consistent performance in the venture and growth equity space',},
            // {entityType: 'Project Boost', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'We\'ve successfully closed our investment in One Equity Partners\' recent private equity fund, marking another milestone in our longstanding relationship. This commitment reinforces our belief in One Equity Partners\' strategy and their adeptness in navigating the complexities of the private equity landscape. With this collaboration, we anticipate tapping into new growth opportunities and further strengthening our portfolio\'s performance',},

           {
                "entityType": "Project Tornado",
                "entityTypeUrl": "www.google.com",
                "stageName": "NDA Signed",
                "StageUrl": "www.google.com",
                "description": "Our investment committee is currently in the early stages of evaluating Landmark Partners' forthcoming private equity fund. The initial attraction lies in Landmark's distinctive secondary market strategies, which could offer diversification benefits to our portfolio. The discussions are in their infancy, with more detailed diligence sessions scheduled over the coming weeks"
               },
               {
                "entityType": "Project Prepa",
                "entityTypeUrl": "www.google.com",
                "stageName": "Management Meeting",
                "StageUrl": "www.google.com",
                "description": "Our investment team has initiated preliminary discussions with One Equity Partners concerning their upcoming private equity fund. As we venture into early-stage talks, the attraction is One Equity Partners' consistent outperformance in the mid-market sector. While the exact terms are yet to be delineated, our initial engagement suggests promising prospects. We anticipate a further deep dive into the fund's strategy, its targeted sectors, and potential returns"
               },
               {
                "entityType": "Project Juno",
                "entityTypeUrl": "www.google.com",
                "stageName": "Declined",
                "StageUrl": "www.google.com",
                "description": "After thorough evaluation and multiple discussions, our team has decided to pass on the opportunity to invest in EQT's latest private equity fund. While EQT's historical performance and market reputation remain strong, the proposed terms of the investment and alignment with our current portfolio strategy did not meet our criteria. We remain open to future discussions and potential engagements with EQT"
               },
               {
                "entityType": "Project Algonquin",
                "entityTypeUrl": "www.google.com",
                "stageName": "Closed",
                "StageUrl": "www.google.com",
                "description": "We're pleased to confirm our investment commitment to Sofinnova Investments' latest private equity fund. This decision came after a comprehensive analysis of Sofinnova's track record in the life sciences sector and its potential to deliver robust returns. The terms have been finalized, and we anticipate this collaboration to be fruitful, given Sofinnova's consistent performance in the venture and growth equity space"
               },
               {
                "entityType": "Project Boost",
                "entityTypeUrl": "www.google.com",
                "stageName": "Closed",
                "StageUrl": "www.google.com",
                "description": "We've successfully closed our investment in One Equity Partners' recent private equity fund, marking another milestone in our longstanding relationship. This commitment reinforces our belief in One Equity Partners' strategy and their adeptness in navigating the complexities of the private equity landscape. With this collaboration, we anticipate tapping into new growth opportunities and further strengthening our portfolio's performance"
               }
               
        ];

        FundInvestmentsMainData = [
            // {entityType: 'Project Tornado', entityTypeUrl: 'www.google.com',stageName: 'NDA Signed', StageUrl: 'stage', description: 'Our investment committee is currently in the early stages of evaluating Landmark Partners\' forthcoming private equity fund. The initial attraction lies in Landmark\'s distinctive secondary market strategies, which could offer diversification benefits to our portfolio. The discussions are in their infancy, with more detailed diligence sessions scheduled over the coming weeks',},
            // {entityType: 'Project Prepa', entityTypeUrl: 'www.google.com',stageName: 'Management Meeting', StageUrl: 'stage', description: 'Our investment team has initiated preliminary discussions with One Equity Partners concerning their upcoming private equity fund. As we venture into early-stage talks, the attraction is One Equity Partners\' consistent outperformance in the mid-market sector. While the exact terms are yet to be delineated, our initial engagement suggests promising prospects. We anticipate a further deep dive into the fund\'s strategy, its targeted sectors, and potential returns',},
            // {entityType: 'Project Juno', entityTypeUrl: 'www.google.com',stageName: 'Declined', StageUrl: 'stage', description: 'After thorough evaluation and multiple discussions, our team has decided to pass on the opportunity to invest in EQT\'s latest private equity fund. While EQT\'s historical performance and market reputation remain strong, the proposed terms of the investment and alignment with our current portfolio strategy did not meet our criteria. We remain open to future discussions and potential engagements with EQT',},
            // {entityType: 'Project Algonquin', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'We\'re pleased to confirm our investment commitment to Sofinnova Investments\' latest private equity fund. This decision came after a comprehensive analysis of Sofinnova\'s track record in the life sciences sector and its potential to deliver robust returns. The terms have been finalized, and we anticipate this collaboration to be fruitful, given Sofinnova\'s consistent performance in the venture and growth equity space',},
            // {entityType: 'Project Boost', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'We\'ve successfully closed our investment in One Equity Partners\' recent private equity fund, marking another milestone in our longstanding relationship. This commitment reinforces our belief in One Equity Partners\' strategy and their adeptness in navigating the complexities of the private equity landscape. With this collaboration, we anticipate tapping into new growth opportunities and further strengthening our portfolio\'s performance',},
            
             {
                "entityType": "Project Tornado",
                "entityTypeUrl": "www.google.com",
                "stageName": "NDA Signed",
                "StageUrl": "www.google.com",
                "description": "Our investment committee is currently in the early stages of evaluating Landmark Partners' forthcoming private equity fund. The initial attraction lies in Landmark's distinctive secondary market strategies, which could offer diversification benefits to our portfolio. The discussions are in their infancy, with more detailed diligence sessions scheduled over the coming weeks"
               },
               {
                "entityType": "Project Prepa",
                "entityTypeUrl": "www.google.com",
                "stageName": "Management Meeting",
                "StageUrl": "www.google.com",
                "description": "Our investment team has initiated preliminary discussions with One Equity Partners concerning their upcoming private equity fund. As we venture into early-stage talks, the attraction is One Equity Partners' consistent outperformance in the mid-market sector. While the exact terms are yet to be delineated, our initial engagement suggests promising prospects. We anticipate a further deep dive into the fund's strategy, its targeted sectors, and potential returns"
               },
               {
                "entityType": "Project Juno",
                "entityTypeUrl": "www.google.com",
                "stageName": "Declined",
                "StageUrl": "www.google.com",
                "description": "After thorough evaluation and multiple discussions, our team has decided to pass on the opportunity to invest in EQT's latest private equity fund. While EQT's historical performance and market reputation remain strong, the proposed terms of the investment and alignment with our current portfolio strategy did not meet our criteria. We remain open to future discussions and potential engagements with EQT"
               },
               {
                "entityType": "Project Algonquin",
                "entityTypeUrl": "www.google.com",
                "stageName": "Closed",
                "StageUrl": "www.google.com",
                "description": "We're pleased to confirm our investment commitment to Sofinnova Investments' latest private equity fund. This decision came after a comprehensive analysis of Sofinnova's track record in the life sciences sector and its potential to deliver robust returns. The terms have been finalized, and we anticipate this collaboration to be fruitful, given Sofinnova's consistent performance in the venture and growth equity space"
               },
               {
                "entityType": "Project Boost",
                "entityTypeUrl": "www.google.com",
                "stageName": "Closed",
                "StageUrl": "www.google.com",
                "description": "We've successfully closed our investment in One Equity Partners' recent private equity fund, marking another milestone in our longstanding relationship. This commitment reinforces our belief in One Equity Partners' strategy and their adeptness in navigating the complexities of the private equity landscape. With this collaboration, we anticipate tapping into new growth opportunities and further strengthening our portfolio's performance"
               }
        ];

        DirectInvestmentsData = [
            {entityType: 'Project Zr', entityTypeUrl: 'www.google.com',stageName: 'NDA Signed', StageUrl: 'stage', description: 'Our investment team had preliminary discussions with One Equity Partners regarding a potential co-investment opportunity in Brillio Technologies. One Equity Partners sees Brillio as a promising addition to their tech portfolio, given its steady growth in the IT and digital solutions sector. The initial valuations appear favorable, and the next steps would involve a deeper dive into Brillio\'s financials and potential growth trajectory.',},
            {entityType: 'Project Okay', entityTypeUrl: 'www.google.com',stageName: 'Management Meeting', StageUrl: 'stage', description: 'MediaKind, a global leader in media technology and services, has attracted the attention of EQT. Preliminary evaluations suggest a solid strategic fit between EQT\'s vision for digital transformation and MediaKind\'s capabilities. Initial talks have been positive, and a due diligence phase is slated to commence soon. Our team should be prepared for possible collaborative investment discussions with EQT',},
            {entityType: 'Project Spock', entityTypeUrl: 'www.google.com',stageName: 'Declined', StageUrl: 'stage', description: 'One Equity Partners is keen on exploring an investment in Senture, recognizing the potential for substantial growth in the business process outsourcing sector. They believe Senture\'s comprehensive solutions can cater to a broader market with the right financial backing and strategic guidance. We\'ve been approached for a potential partnership in this deal, warranting our team\'s thorough analysis and positioning',},
            {entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'Landmark Partners has been actively scouting the timber and wood product manufacturing sectors, identifying Rosboro Company as a potential investment target. Given Rosboro\'s expansive operations and market reputation, the initial evaluations present a compelling investment thesis. Our team should coordinate with Landmark to understand the possible synergies and co-investment structures',},
            {entityType: 'Project Grady', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'NewVest has expressed interest in diversifying into machinery and equipment manufacturing, particularly within the wood processing industry. USNR, with its comprehensive product line and global footprint, appears to be a prime candidate. Initial discussions with NewVest suggest they\'re looking for co-investors to structure the deal. Our internal team should prepare a comprehensive analysis of USNR\'s market position and potential returns.',},
            
        ];

        DirectInvestmentsDataMain = [
            {entityType: 'Project Zr', entityTypeUrl: 'www.google.com',stageName: 'NDA Signed', StageUrl: 'stage', description: 'Our investment team had preliminary discussions with One Equity Partners regarding a potential co-investment opportunity in Brillio Technologies. One Equity Partners sees Brillio as a promising addition to their tech portfolio, given its steady growth in the IT and digital solutions sector. The initial valuations appear favorable, and the next steps would involve a deeper dive into Brillio\'s financials and potential growth trajectory.',},
            {entityType: 'Project Okay', entityTypeUrl: 'www.google.com',stageName: 'Management Meeting', StageUrl: 'stage', description: 'MediaKind, a global leader in media technology and services, has attracted the attention of EQT. Preliminary evaluations suggest a solid strategic fit between EQT\'s vision for digital transformation and MediaKind\'s capabilities. Initial talks have been positive, and a due diligence phase is slated to commence soon. Our team should be prepared for possible collaborative investment discussions with EQT',},
            {entityType: 'Project Spock', entityTypeUrl: 'www.google.com',stageName: 'Declined', StageUrl: 'stage', description: 'One Equity Partners is keen on exploring an investment in Senture, recognizing the potential for substantial growth in the business process outsourcing sector. They believe Senture\'s comprehensive solutions can cater to a broader market with the right financial backing and strategic guidance. We\'ve been approached for a potential partnership in this deal, warranting our team\'s thorough analysis and positioning',},
            {entityType: 'Project Odyssey', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'Landmark Partners has been actively scouting the timber and wood product manufacturing sectors, identifying Rosboro Company as a potential investment target. Given Rosboro\'s expansive operations and market reputation, the initial evaluations present a compelling investment thesis. Our team should coordinate with Landmark to understand the possible synergies and co-investment structures',},
            {entityType: 'Project Grady', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'NewVest has expressed interest in diversifying into machinery and equipment manufacturing, particularly within the wood processing industry. USNR, with its comprehensive product line and global footprint, appears to be a prime candidate. Initial discussions with NewVest suggest they\'re looking for co-investors to structure the deal. Our internal team should prepare a comprehensive analysis of USNR\'s market position and potential returns.',},
            
        ];

        RealEstateInvestmentsData = [
            {entityType: 'Project Kelly', entityTypeUrl: 'www.google.com',stageName: 'NDA Signed', StageUrl: 'stage', description: 'Our investment team has commenced preliminary discussions concerning One Equity Partners\' newly proposed real estate fund focusing on urban residential assets. These early-stage engagements are fueled by One Equity Partners\' past successes in the real estate sector. While terms remain in the ideation phase, we\'re drawn to the potential of tapping into flourishing urban markets with their strategic vision. Detailed reviews of targeted geographies and returns are on the horizon',},
            {entityType: 'Project Hickory', entityTypeUrl: 'www.google.com',stageName: 'Management Meeting', StageUrl: 'stage', description: 'Currently, we\'re in the initial phases of considering an investment in Landmark\'s Real Estate Fund VIII. Landmark\'s reputation for pioneering secondary market real estate strategies piques our interest. Early discussions revolve around the fund\'s primary focus areas, expected yields, and term lengths. We anticipate a series of deeper due diligence meetings in the coming month',},
            {entityType: 'Project Spinnaker', entityTypeUrl: 'www.google.com',stageName: 'Declined', StageUrl: 'stage', description: 'Following a comprehensive review process and several deliberative sessions, we\'ve opted not to pursue an investment in Blackstone Real Estate Partners IX. Despite Blackstone\'s strong track record in the real estate arena, specific investment terms and a few overlapping strategies with our existing real estate portfolio led to our decision. We continue to value our relationship with Blackstone and remain open to future possibilities',},
            {entityType: 'Project Shelf', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'We\'re excited to announce our secured commitment to EQT\'s Real Estate Fund II. This decision was shaped by EQT\'s impressive forays into European commercial real estate and their knack for identifying undervalued assets. With the terms agreed upon and paperwork finalized, we foresee this collaboration as a step toward enhanced diversification and robust returns in our real estate portfolio.',},
            {entityType: 'Project Rampart', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'Marking a renewed collaboration, we\'ve finalized our investment in One Equity Partners\' Real Estate Fund II. This commitment reflects our continued trust in One Equity Partners\' adeptness in real estate investments. We anticipate this fund, which emphasizes mixed-use properties in emerging markets, to significantly contribute to our real estate portfolio\'s overall growth',},
            
        ];

        RealEstateInvestmentsDataMain = [
            {entityType: 'Project Kelly', entityTypeUrl: 'www.google.com',stageName: 'NDA Signed', StageUrl: 'stage', description: 'Our investment team has commenced preliminary discussions concerning One Equity Partners\' newly proposed real estate fund focusing on urban residential assets. These early-stage engagements are fueled by One Equity Partners\' past successes in the real estate sector. While terms remain in the ideation phase, we\'re drawn to the potential of tapping into flourishing urban markets with their strategic vision. Detailed reviews of targeted geographies and returns are on the horizon',},
            {entityType: 'Project Hickory', entityTypeUrl: 'www.google.com',stageName: 'Management Meeting', StageUrl: 'stage', description: 'Currently, we\'re in the initial phases of considering an investment in Landmark\'s Real Estate Fund VIII. Landmark\'s reputation for pioneering secondary market real estate strategies piques our interest. Early discussions revolve around the fund\'s primary focus areas, expected yields, and term lengths. We anticipate a series of deeper due diligence meetings in the coming month',},
            {entityType: 'Project Spinnaker', entityTypeUrl: 'www.google.com',stageName: 'Declined', StageUrl: 'stage', description: 'Following a comprehensive review process and several deliberative sessions, we\'ve opted not to pursue an investment in Blackstone Real Estate Partners IX. Despite Blackstone\'s strong track record in the real estate arena, specific investment terms and a few overlapping strategies with our existing real estate portfolio led to our decision. We continue to value our relationship with Blackstone and remain open to future possibilities',},
            {entityType: 'Project Shelf', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'We\'re excited to announce our secured commitment to EQT\'s Real Estate Fund II. This decision was shaped by EQT\'s impressive forays into European commercial real estate and their knack for identifying undervalued assets. With the terms agreed upon and paperwork finalized, we foresee this collaboration as a step toward enhanced diversification and robust returns in our real estate portfolio.',},
            {entityType: 'Project Rampart', entityTypeUrl: 'www.google.com',stageName: 'Closed', StageUrl: 'stage', description: 'Marking a renewed collaboration, we\'ve finalized our investment in One Equity Partners\' Real Estate Fund II. This commitment reflects our continued trust in One Equity Partners\' adeptness in real estate investments. We anticipate this fund, which emphasizes mixed-use properties in emerging markets, to significantly contribute to our real estate portfolio\'s overall growth',},
            
        ];


        ExternalFundsData = [
            {entityType: 'Sofinnova HealthQuest Capital III', entityTypeUrl: 'www.google.com',FundManager: 'Sofinnova Investments', FundManagerUrl: 'stage', Vintage: '2021', Strategy: 'Buyout' },
            {entityType: 'Blackstone Real Estate Partners IX', entityTypeUrl: 'www.google.com',FundManager: 'Blackstone', FundManagerUrl: 'stage', Vintage: '2019', Strategy: 'Real Estate' },
            {entityType: 'One Equity Partners VII', entityTypeUrl: 'www.google.com',FundManager: 'One Equity Partners', FundManagerUrl: 'stage', Vintage: '2020', Strategy: 'Buyout' },
            {entityType: 'Sofinnova Tech Partners III', entityTypeUrl: 'www.google.com',FundManager: 'Sofinnova Investments', FundManagerUrl: 'stage', Vintage: '2020', Strategy: 'Buyout' },
            {entityType: 'EQT IX', entityTypeUrl: 'www.google.com',FundManager: 'EQT', FundManagerUrl: 'stage', Vintage: '2020', Strategy: 'Buyout' },
            
        ];

        ExternalFundsDataMain = [
            {entityType: 'Sofinnova HealthQuest Capital III', entityTypeUrl: 'www.google.com',FundManager: 'Sofinnova Investments', FundManagerUrl: 'stage', Vintage: '2021', Strategy: 'Buyout' },
            {entityType: 'Blackstone Real Estate Partners IX', entityTypeUrl: 'www.google.com',FundManager: 'Blackstone', FundManagerUrl: 'stage', Vintage: '2019', Strategy: 'Real Estate' },
            {entityType: 'One Equity Partners VII', entityTypeUrl: 'www.google.com',FundManager: 'One Equity Partners', FundManagerUrl: 'stage', Vintage: '2020', Strategy: 'Buyout' },
            {entityType: 'Sofinnova Tech Partners III', entityTypeUrl: 'www.google.com',FundManager: 'Sofinnova Investments', FundManagerUrl: 'stage', Vintage: '2020', Strategy: 'Buyout' },
            {entityType: 'EQT IX', entityTypeUrl: 'www.google.com',FundManager: 'EQT', FundManagerUrl: 'stage', Vintage: '2020', Strategy: 'Buyout' },
            {entityType: 'EQT Infrastructure V', entityTypeUrl: 'www.google.com',FundManager: 'EQT', FundManagerUrl: 'stage', Vintage: '2020', Strategy: 'Buyout' },
            {entityType: 'Blackstone Capital Partners VIII', entityTypeUrl: 'www.google.com',FundManager: 'Blackstone', FundManagerUrl: 'stage', Vintage: '2019', Strategy: 'Buyout' },
            {entityType: 'Blackstone Tactical Opportunities Fund III', entityTypeUrl: 'www.google.com',FundManager: 'Blackstone', FundManagerUrl: 'stage', Vintage: '2019', Strategy: 'Buyout' },
            {entityType: 'Creador IV', entityTypeUrl: 'www.google.com',FundManager: 'Creador', FundManagerUrl: 'stage', Vintage: '2019', Strategy: 'Buyout' },
            {entityType: 'Sofinnova Venture Partners X', entityTypeUrl: 'www.google.com',FundManager: 'Sofinnova Investments', FundManagerUrl: 'stage', Vintage: '2018', Strategy: 'Buyout' },
            {entityType: 'EQT VIII', entityTypeUrl: 'www.google.com',FundManager: 'EQT', FundManagerUrl: 'stage', Vintage: '2018', Strategy: 'Buyout' },
            {entityType: 'Landmark Real Estate Partners VIII', entityTypeUrl: 'www.google.com',FundManager: 'Landmark Partners', FundManagerUrl: 'stage', Vintage: '2018', Strategy: 'Buyout' },
            {entityType: 'Landmark Equity Partners XVI', entityTypeUrl: 'www.google.com',FundManager: 'Landmark Partners', FundManagerUrl: 'stage', Vintage: '2016', Strategy: 'Buyout' },
            {entityType: 'Creador III', entityTypeUrl: 'www.google.com',FundManager: 'Creador', FundManagerUrl: 'stage', Vintage: '2016', Strategy: 'Buyout' },
            {entityType: 'Blackstone Capital Partners VII', entityTypeUrl: 'www.google.com',FundManager: 'Blackstone', FundManagerUrl: 'stage', Vintage: '2015', Strategy: 'Buyout' },
            {entityType: 'One Equity Partners VI', entityTypeUrl: 'www.google.com',FundManager: 'One Equity Partners', FundManagerUrl: 'stage', Vintage: '2015', Strategy: 'Buyout' },

            
        ];
       
    



    data_clipsMain = [
        {entityType: 'Renewables Take Center Stage at One Equity Partners',entityTypeUrl: 'www.google.com', description: 'OEP\'s latest PE fund focuses on renewables, driving significant interest from institutional investors.s',},
        {entityType: 'Morgan Stanley Prime Brokers Target Renewable Energy Sectors',entityTypeUrl: 'www.google.com', description: 'The prime broker segment of Morgan Stanley shows increasing interest in hedge funds dealing with renewable energy investments.',},
        {entityType: 'MVision\'s Green Vision: Placement for Renewables',entityTypeUrl: 'www.google.com', description: 'MVision, as a leading placement agent, is steering large investments towards renewables-focused private equity funds.',},
        {entityType: 'Blackstone\'s Renewable Revolution in Real Estate',entityTypeUrl: 'www.google.com', description: 'Blackstone\'s recent real estate ventures prominently feature eco-friendly buildings powered by renewables.',},
        {entityType: 'Bridgewater Associates Hedge Against Climate Change',entityTypeUrl: 'www.google.com', description: 'Bridgewater Associates increases their bet on renewables to counter potential market volatility due to climate change concerns.',},

    ];

    data_clips = [
        {entityType: 'Renewables Take Center Stage at One Equity Partners',entityTypeUrl: 'www.google.com', description: 'OEP\'s latest PE fund focuses on renewables, driving significant interest from institutional investors.s',},
        {entityType: 'Morgan Stanley Prime Brokers Target Renewable Energy Sectors',entityTypeUrl: 'www.google.com', description: 'The prime broker segment of Morgan Stanley shows increasing interest in hedge funds dealing with renewable energy investments.',},
        {entityType: 'MVision\'s Green Vision: Placement for Renewables',entityTypeUrl: 'www.google.com', description: 'MVision, as a leading placement agent, is steering large investments towards renewables-focused private equity funds.',},
        {entityType: 'Blackstone\'s Renewable Revolution in Real Estate',entityTypeUrl: 'www.google.com', description: 'Blackstone\'s recent real estate ventures prominently feature eco-friendly buildings powered by renewables.',},
        {entityType: 'Bridgewater Associates Hedge Against Climate Change',entityTypeUrl: 'www.google.com', description: 'Bridgewater Associates increases their bet on renewables to counter potential market volatility due to climate change concerns.',},

    ];

    column_clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'button',initialWidth:400, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Summary', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];

    
    data_filesMain = [
        //{entityType: 'OEP_Renewables_Investment_2023.pdf',entityTypeUrl: this.OEP_Renewables_Investment_2023.pdf},
        {entityType: 'OEP_Renewables_Investment_2023.pdf',entityTypeUrl: ''},
        {entityType: 'MStanley_RenewablePrimeBrokerage_Report.pdf',entityTypeUrl: ''},
        {entityType: 'MVision_RenewablesPlacementGuide_2022.pdf',entityTypeUrl: ''},
        {entityType: 'Blackstone_RE_RenewableInitiatives_2022.pdf',entityTypeUrl: ''},
        {entityType: 'Bridgewater_RenewablesStrategyOutline.pdf',entityTypeUrl: ''},

    ];

    data_files = [
        {entityType: 'OEP_Renewables_Investment_2023.pdf',entityTypeUrl: ''},
        {entityType: 'MStanley_RenewablePrimeBrokerage_Report.pdf',entityTypeUrl: ''},
        {entityType: 'MVision_RenewablesPlacementGuide_2022.pdf',entityTypeUrl: ''},
        {entityType: 'Blackstone_RE_RenewableInitiatives_2022.pdf',entityTypeUrl: ''},
        {entityType: 'Bridgewater_RenewablesStrategyOutline.pdf',entityTypeUrl: ''},
    ];

    column_files = [
        { label: 'Name', fieldName: 'entityTypeUrl',hideDefaultActions: true , fixedWidth: 1920, type: 'button', cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        //{ label: 'Brief Summary', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
    ];
    
   

    //Data Table
    data_contact = [
        {entityType: 'Margot Wirth', entityTypeUrl: 'www.google.com',firmName: 'One Equity Partners', fieldName: 'stage', description: 'A trailblazing Senior Partner with over 25 years in the PE scene. Margot spearheaded several successful deals across North America and is known for her insightful market analyses. She enjoys mentoring young talent in the firm.',},
        {entityType: 'Samuel Trent', entityTypeUrl: 'www.google.com',firmName: 'One Equity Partners', fieldName: 'stage', description: 'Samuel, as the Head of Investor Relations, is the bridge between OEP and its vast network of global investors. A gourmet coffee enthusiast, he’s known for hosting engaging coffee-tasting sessions during investor meetings.',},
        {entityType: 'Amanda Robinson', entityTypeUrl: 'www.google.com',firmName: 'MVision', fieldName: 'stage', description: 'A seasoned Senior Partner with a talent for establishing long-term global client relationships. Amanda, a triathlete, often compares the endurance needed in sports to the persistence required in global outreach.',},
        {entityType: 'Oliver Greene', entityTypeUrl: 'www.google.com',firmName: 'MVision', fieldName: 'stage', description: 'Oliver\'s expertise as the Director of Investor Relations is enhanced by his multilingual abilities, helping the firm forge connections in Europe. He\'s a regular at global finance summits and enjoys skydiving in his free time.',},
        {entityType: 'James Allerton', entityTypeUrl: 'www.google.com',firmName: 'Morgan Stanley', fieldName: 'stage', description: 'As a Senior Director in Prime Brokerage Services, James has an impeccable knack for identifying lucrative investment routes. When he’s not analyzing market trends, he\'s off racing vintage cars.',},
    ];

   //Data Table main
   data_contactmain = [
    {entityType: 'Margot Wirth', entityTypeUrl: 'www.google.com',firmName: 'One Equity Partners', fieldName: 'stage', description: 'A trailblazing Senior Partner with over 25 years in the PE scene. Margot spearheaded several successful deals across North America and is known for her insightful market analyses. She enjoys mentoring young talent in the firm.',},
    {entityType: 'Samuel Trent', entityTypeUrl: 'www.google.com',firmName: 'One Equity Partners', fieldName: 'stage', description: 'Samuel, as the Head of Investor Relations, is the bridge between OEP and its vast network of global investors. A gourmet coffee enthusiast, he’s known for hosting engaging coffee-tasting sessions during investor meetings.',},
    {entityType: 'Amanda Robinson', entityTypeUrl: 'www.google.com',firmName: 'MVision', fieldName: 'stage', description: 'A seasoned Senior Partner with a talent for establishing long-term global client relationships. Amanda, a triathlete, often compares the endurance needed in sports to the persistence required in global outreach.',},
    {entityType: 'Oliver Greene', entityTypeUrl: 'www.google.com',firmName: 'MVision', fieldName: 'stage', description: 'Oliver\'s expertise as the Director of Investor Relations is enhanced by his multilingual abilities, helping the firm forge connections in Europe. He\'s a regular at global finance summits and enjoys skydiving in his free time.',},
    {entityType: 'James Allerton', entityTypeUrl: 'www.google.com',firmName: 'Morgan Stanley', fieldName: 'stage', description: 'As a Senior Director in Prime Brokerage Services, James has an impeccable knack for identifying lucrative investment routes. When he’s not analyzing market trends, he\'s off racing vintage cars.',},
    {entityType: 'Christine Nichols', entityTypeUrl: 'www.google.com',firmName: 'Morgan Stanley', fieldName: 'stage', description: 'The go-to expert for all things related to hedge funds, Christine has been the linchpin in many of Morgan Stanley\'s successful ventures. An avid traveler, she draws inspiration from diverse global markets.',},
    {entityType: 'Jason Black', entityTypeUrl: 'www.google.com',firmName: 'Blackstone', fieldName: 'stage', description: 'A charismatic Senior Partner known for his strategic acumen, Jason has orchestrated some of the most notable deals in Blackstone\'s history. He\'s also an ardent supporter of green initiatives within the firm.',},
    {entityType: 'Miranda Foster', entityTypeUrl: 'www.google.com',firmName: 'Blackstone', fieldName: 'stage', description: 'Miranda, the cordial face of Blackstone\'s IR, skillfully manages investor expectations and inquiries. A talented pianist, she often entertains at corporate events, blending business with passion.',},
    {entityType: 'Harry Smith', entityTypeUrl: 'www.google.com',firmName: 'Bridgewater Associates', fieldName: 'stage', description: 'Harry\'s strategic prowess as a Senior Partner is evident in his ability to foresee market shifts. His vast experience in global macro strategies is sought after during international conventions. Harry\'s also a wine connoisseur.',},
    {entityType: 'Alicia Stevens', entityTypeUrl: 'www.google.com',firmName: 'Bridgewater Associates', description: 'With her depth of knowledge and personable nature, Alicia as the Head of IR effortlessly bridges the gap between Bridgewater and its stakeholders. She\'s also a dedicated marathon runner.',},
    {entityType: 'William Harrington', entityTypeUrl: 'www.google.com',firmName: 'Campbell Lutyens', description: 'William\'s insights into the North American market have set new benchmarks in PE. Outside the boardroom, he’s a known patron of the arts, often drawing parallels between art and finance.',},
    {entityType: 'Eliza Martin', entityTypeUrl: 'www.google.com',firmName: 'Campbell Lutyens', description: 'Eliza\'s role as the Director of IR for Europe is enhanced by her passion for travel and understanding of European cultures. She’s also an advocate for sustainable investing.',},
    {entityType: 'Jacob Lane', entityTypeUrl: 'www.google.com',firmName: 'UBS Private Funds Group', description: 'Jacob’s vast experience as a Senior Advisor shines through in his intuitive grasp of alternative investments. A history buff, he draws lessons from the past to inform future investments.',},
    {entityType: 'Rebecca Teller', entityTypeUrl: 'www.google.com',firmName: 'UBS Private Funds Group', description: 'Leading IR with a meticulous approach, Rebecca\'s rapport with global outreach initiatives is unparalleled. She\'s also known to advocate for women in finance.',},
    {entityType: 'Michael Rowan', entityTypeUrl: 'www.google.com',firmName: 'Credit Suisse Private Fund Group', description: 'With a reputation for turning challenges into opportunities, Michael\'s expertise in private equity is revered. Outside of work, he\'s an avid sailor, finding solace in the seas.',},
    {entityType: 'Jessica Drummond', entityTypeUrl: 'www.google.com',firmName: 'Credit Suisse Private Fund Group', description: 'As an IR Manager, Jessica\'s approach is rooted in transparency and trust. She\'s also a certified yoga instructor, often leading wellness sessions at company retreats.',},
    {entityType: 'Thomas Wright', entityTypeUrl: 'www.google.com',firmName: 'Greenhill Cogent', description: 'A principal advisor with a golden touch, Thomas has a reputation for turning potential risks into assets. In his downtime, he explores underwater worlds as a certified scuba diver.',},
    {entityType: 'Carla Monroe', entityTypeUrl: 'www.google.com',firmName: 'Greenhill Cogent', description: 'Carla\'s brilliance in investor relations stems from her innate ability to understand and cater to diverse investor needs. She’s also passionate about wildlife conservation.',},
   
];

    columns_contact = [
    { label: 'Contacts Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
    { label: 'Firm Name',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmName', }, target: '_blank', tooltip: {fieldName: 'firmName'}}},
    { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},   
];

    

     //Data Table
    data_interaction = [
        {entityType: 'Project Tarvos', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'Thank you for sending over Project Tarvos. We are interested in the Renewables space so the timing is right. My colleague Sammy will follow up shortly with nda. We look forward to reviewing further.',},
        {entityType: 'Email:RE: A new sale mandate', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'From: pohara@xmscapital.com \nTo: srosenthal@cirruscapital.com \nCc: rlozano@cirruscapital.com,csalamasick@xmscapital.com,jim@xmscapital.com \n\nSammy and Robert, \n\nThank you for your continued interest in Project Odys sey.  I have attached a process letter outlining next steps and timing for submission of indications of interest (November 17, 2017). The technology automation market is seeing plenty of interest and Project Odyssey is geared towards expanding it in the CX sector. Please feel free to reach out to us in advance if we can be at all helpful. \n\nBest regards, \n\nPatrick O’Hara \nXMS Capital Partners \nOffice: (312)-262-5650 \nCell: (904)-434-7257 \n\npohara@xmscapital.com <mailto:pohara@xmscapital.com> \n\nFrom: Patrick O\'Hara \nSent: Monday, October 09, 2017 5:26 PM \nTo: \'Rosenthal, Samuel',},
        {entityType: 'Email:RE: Meeting next week', entityTypeUrl: 'www.google.com', date: '11/03/22', description: 'From: mstorkman@SagentAdvisors.com \n\nTo: jOnwuegbusi@cirruscapital.com,rlozano@cirruscapital.com,czanotti@cirruscapital.com \n\nCc: tbaldwin@SagentAdvisors.com,squinn@SagentAdvisors.com \n\nJoe and Team, \n\nJust wanted to follow-up with you related to Systems Control / Project Superior and our conversation earlier this month related to the Company.  Attached here is a letter outlining instructions and timing for submitting an indication of interest, if that would be of interest for your team as you continue your evaluation of the opportunity. \n\nThere are also some additional updates related to the Company, its recent financial performance and performance of the backlog looking ahead into 2018, which we could discuss with you if there’s a convenient time that we could connect.  Is there potentially a time this Friday that would work for us to have a brief call?  Feel free to let us know when you have a chance.  We’ll look forward to continuing our conversation. \n\nBest,',},
        {entityType: 'Project Abril', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'Discussed where we were coming out on Project Abril, verbally gave range of low to mid 400\'s, he highly encouraged us to put down in writing.\nGoing to submit offer at 425-450mm',},
        {entityType: 'Email: Connect', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'From: rlozano@cirruscapital.com \n\nTo: dan_fox@discovery.com \nDan, \n\nHope you have been well. \nI wanted to reach back out as I realized we have not had a chance to connect in quite some time. \n\nWas hoping to find time for a quick call this week or next. \n\nInterested to hear how things have been going on your end and latest with respect to m&a plans as we approach 2018. \n\nI also want to give you the update on our latest activity and fund raise. \n\nLook forward to connecting. \n\nBest, \nRobert \n\nRobert Stone \nSenior Vice President \nCirrus Capital \n360 N. Crescent Drive |Beverly Hills, CA 90210 \nO: 310.228.9579 |M: 650.464.0793 \nrlozano@cirruscapital.com <mailto:rlozano@cirruscapital.com>  | www.cirruscapital.com <http://www.cirruscapital.com/>',},
    ];

   data_Interactionsmain  = [
    {entityType: 'Project Tarvos', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'Thank you for sending over Project Tarvos. We are interested in the Renewable space so the timing is right. My colleague Sammy will follow up shortly with nda. We look forward to reviewing further.',},
        {entityType: 'Email:RE: A new sale mandate', entityTypeUrl: 'www.google.com', date: '11/08/22', description: 'From: pohara@xmscapital.com \nTo: srosenthal@cirruscapital.com \nCc: rlozano@cirruscapital.com,csalamasick@xmscapital.com,jim@xmscapital.com \n\nSammy and Robert, \n\nThank you for your continued interest in Project Odys sey.  I have attached a process letter outlining next steps and timing for submission of indications of interest (November 17, 2017). The technology automation market is seeing plenty of interest and Project Odyssey is geared towards expanding it in the CX sector. Please feel free to reach out to us in advance if we can be at all helpful. \n\nBest regards, \n\nPatrick O’Hara \nXMS Capital Partners \nOffice: (312)-262-5650 \nCell: (904)-434-7257 \n\npohara@xmscapital.com <mailto:pohara@xmscapital.com> \n\nFrom: Patrick O\'Hara \nSent: Monday, October 09, 2017 5:26 PM \nTo: \'Rosenthal, Samuel',},
        {entityType: 'Email:RE: Meeting next week', entityTypeUrl: 'www.google.com', date: '11/03/22', description: 'From: mstorkman@SagentAdvisors.com \n\nTo: jOnwuegbusi@cirruscapital.com,rlozano@cirruscapital.com,czanotti@cirruscapital.com \n\nCc: tbaldwin@SagentAdvisors.com,squinn@SagentAdvisors.com \n\nJoe and Team, \n\nJust wanted to follow-up with you related to Systems Control / Project Superior and our conversation earlier this month related to the Company.  Attached here is a letter outlining instructions and timing for submitting an indication of interest, if that would be of interest for your team as you continue your evaluation of the opportunity. \n\nThere are also some additional updates related to the Company, its recent financial performance and performance of the backlog looking ahead into 2018, which we could discuss with you if there’s a convenient time that we could connect.  Is there potentially a time this Friday that would work for us to have a brief call?  Feel free to let us know when you have a chance.  We’ll look forward to continuing our conversation. \n\nBest,',},
        {entityType: 'Project Abril', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'Discussed where we were coming out on Project Abril, verbally gave range of low to mid 400\'s, he highly encouraged us to put down in writing.\nGoing to submit offer at 425-450mm',},
        {entityType: 'Email: Connect', entityTypeUrl: 'www.google.com', date: '09/20/22', description: 'From: rlozano@cirruscapital.com \n\nTo: dan_fox@discovery.com \nDan, \n\nHope you have been well. \nI wanted to reach back out as I realized we have not had a chance to connect in quite some time. \n\nWas hoping to find time for a quick call this week or next. \n\nInterested to hear how things have been going on your end and latest with respect to m&a plans as we approach 2018. \n\nI also want to give you the update on our latest activity and fund raise. \n\nLook forward to connecting. \n\nBest, \nRobert \n\nRobert Stone \nSenior Vice President \nCirrus Capital \n360 N. Crescent Drive |Beverly Hills, CA 90210 \nO: 310.228.9579 |M: 650.464.0793 \nrlozano@cirruscapital.com <mailto:rlozano@cirruscapital.com>  | www.cirruscapital.com <http://www.cirruscapital.com/>',},
    ];    

       column_interaction = [
        { label: 'Date',initialWidth:110, fieldName: 'date',hideDefaultActions: true, type: 'text'},

        { label: 'Subject',initialWidth:350, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}}, 

        { label: 'Comments', fieldName: 'description', hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'text', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }}}, 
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
        { label: 'Tier', value: 'Tier' },
        { label: 'Strategy Focus', value: 'StrategyPreferences' },
        { label: 'Industries Focus', value: 'IndustriesPreferences' },
        { label: 'Geographic Focus', value: 'GeographicPreferences' },
        { label: 'Co-Investment Focus', value: 'Co-InvestmentPreferences' },
        { label: 'Buyout Fund Focus', value: 'BuyoutFundPreferences' },
        { label: 'Typical Investment', value: 'TypicalInvestmentMin' },
        { label: 'Typical Investment', value: 'TypicalInvestmentMax' },
    ];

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
        this.isAddTo = false;
    }

    redirectToAddToTheme(){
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

    onHnadleCreate(){
        this.isCreateRecord = true;
    }
    closeCreateRecord(){
        this.isCreateRecord = false;
    }

    redirectToRecordPage(){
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