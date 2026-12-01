import { LightningElement, wire, track, api } from 'lwc';
import { CurrentPageReference } from'lightning/navigation';
import { NavigationMixin } from 'lightning/navigation';
import * as D from 'c/global_searchRenewablesWMData';
import Capstone_Partners_BPO	 from '@salesforce/resourceUrl/Capstone_Partners_BPO';

export default class Global_searchWM extends  NavigationMixin(LightningElement) {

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
    isCredits = false;
    isFundInvestments = false;
    
    resultText='Advisor';
    AddAllPop = false;
    // currentPageReference = 'null'
    // @ track isExpandCollapseSectionadvance = false;
    @api propertyValue 
    @api advanceSearch = false;
    // addSpecficRecordRow = false;
    mainSearch = true;
    get noAdvanceSearch() {
        return !this.advanceSearch;
    }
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
        
        this.resultText='Funds';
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

    data = D.data;
    columns = D.columns;
    column_privateEquity = D.column_privateEquity;
    companyColumns = D.companyColumns;
    column_HedgeFunds = D.column_HedgeFunds;
    columns_CreditInvestments = D.columns_CreditInvestments;
    column_PrimeBrokers = D.column_PrimeBrokers;
    column_PlacementAgents = D.column_PlacementAgents;
    columns_FundInvestments = D.columns_FundInvestments;
    columns_DirectInvestments = D.columns_DirectInvestments;
    columns_RealEstateInvestments = D.columns_RealEstateInvestments;
    columns_ExternalFunds = D.columns_ExternalFunds;
    PrivateEquityDataMain = D.PrivateEquityDataMain;
    companyDataResult = D.companyDataResult;
    companyDataResultMain = D.companyDataResultMain;
    HedgeFundsMainData = D.HedgeFundsMainData;
    PrimeBrokersMainData = D.PrimeBrokersMainData;
    PlacementAgentsMainData = D.PlacementAgentsMainData;
    privateEquityData = D.privateEquityData;
    HedgeFundsData = D.HedgeFundsData;
    CreditData = D.CreditData;
    PrimeBrokersData = D.PrimeBrokersData;
    PlacementAgentsData = D.PlacementAgentsData;
    FundInvestmentsData = D.FundInvestmentsData;
    FundInvestmentsMainData = D.FundInvestmentsMainData;
    DirectInvestmentsData = D.DirectInvestmentsData;
    DirectInvestmentsDataMain = D.DirectInvestmentsDataMain;
    RealEstateInvestmentsData = D.RealEstateInvestmentsData;
    RealEstateInvestmentsDataMain = D.RealEstateInvestmentsDataMain;
    ExternalFundsData = D.ExternalFundsData;
    ExternalFundsDataMain = D.ExternalFundsDataMain;
    data_clipsMain = D.data_clipsMain;
    data_clips = D.data_clips;
    column_clips = D.column_clips;
    data_filesMain = D.data_filesMain;
    data_files = D.data_files;
    column_files = D.column_files;
    data_contact = D.data_contact;
    data_contactmain = D.data_contactmain;
    columns_contact = D.columns_contact;
    data_interaction = D.data_interaction;
    data_Interactionsmain = D.data_Interactionsmain;
    column_interaction = D.column_interaction;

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